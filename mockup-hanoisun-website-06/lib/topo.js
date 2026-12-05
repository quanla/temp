// A living topographic map drawn on a canvas: contour lines of a slowly drifting noise field, plus one hill that
// eases toward a target point (the pointer, or the sun while the pointer is away). Rings near the hill's summit
// are drawn in sun orange. The owner decides when it runs: start/stop/renderOnce, setTarget, resize, destroy.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});

  // Improved Perlin noise in three dimensions; the third one is time.
  function makeNoise(seed) {
    const rand = HS6.util.seeded(seed);
    const perm = Array.from({length: 256}, (_, i) => i);
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [perm[i], perm[j]] = [perm[j], perm[i]];
    }
    const p = new Uint8Array(512);
    for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
    const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
    const mix = (t, a, b) => a + t * (b - a);
    const grad = (hash, x, y, z) => {
      const h = hash & 15;
      const u = h < 8 ? x : y;
      const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
      return ((h & 1) ? -u : u) + ((h & 2) ? -v : v);
    };
    return (x, y, z) => {
      const X = Math.floor(x) & 255;
      const Y = Math.floor(y) & 255;
      const Z = Math.floor(z) & 255;
      x -= Math.floor(x);
      y -= Math.floor(y);
      z -= Math.floor(z);
      const u = fade(x);
      const v = fade(y);
      const w = fade(z);
      const A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z;
      const B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
      return mix(w,
        mix(v, mix(u, grad(p[AA], x, y, z), grad(p[BA], x - 1, y, z)), mix(u, grad(p[AB], x, y - 1, z), grad(p[BB], x - 1, y - 1, z))),
        mix(v, mix(u, grad(p[AA + 1], x, y, z - 1), grad(p[BA + 1], x - 1, y, z - 1)), mix(u, grad(p[AB + 1], x, y - 1, z - 1), grad(p[BB + 1], x - 1, y - 1, z - 1))));
    };
  }

  const DEFAULT_COLORS = {
    base: 'rgba(140, 207, 244, .12)',
    index: 'rgba(140, 207, 244, .3)',
    hot: 'rgba(248, 160, 34, .8)',
  };

  function createTopo(canvas, options = {}) {
    const ctx = canvas.getContext('2d');
    const noise = makeNoise(options.seed ?? 11);
    const colors = {...DEFAULT_COLORS, ...options.colors};
    const LO = -0.62;
    const STEP = 0.074;
    const LEVELS = 32;
    const HOT_FROM = 0.6;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let cell = 14;
    let cols = 0;
    let rows = 0;
    let field = new Float32Array(0);
    let time = options.time ?? 3.2;
    let raf = 0;
    let last = 0;
    const hill = {x: 0, y: 0, amp: 0, tx: 0, ty: 0, tamp: 0.75};

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      cell = w < 700 ? 16 : 13;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      cols = Math.ceil(w / cell) + 2;
      rows = Math.ceil(h / cell) + 2;
      field = new Float32Array(cols * rows);
    }

    function sample() {
      const s1 = 0.0038;
      const s2 = 0.0105;
      const radius = Math.max(150, Math.min(w, h) * 0.24);
      const spread = 2 * radius * radius;
      for (let j = 0; j < rows; j++) {
        const y = j * cell;
        const dy = y - hill.y;
        for (let i = 0; i < cols; i++) {
          const x = i * cell;
          const dx = x - hill.x;
          field[j * cols + i] =
            0.78 * noise(x * s1, y * s1, time) +
            0.3 * noise(x * s2 + 31.7, y * s2 + 7.3, time * 1.7) +
            hill.amp * Math.exp(-(dx * dx + dy * dy) / spread);
        }
      }
    }

    // Marching squares, visiting each cell once and only the contour levels that cross it.
    function draw() {
      const paths = {base: new Path2D(), index: new Path2D(), hot: new Path2D()};
      const pathFor = [];
      for (let k = 0; k < LEVELS; k++) {
        const level = LO + k * STEP;
        pathFor.push(level >= HOT_FROM ? paths.hot : k % 5 === 0 ? paths.index : paths.base);
      }
      for (let j = 0; j < rows - 1; j++) {
        const y0 = j * cell;
        const y1 = y0 + cell;
        for (let i = 0; i < cols - 1; i++) {
          const a = field[j * cols + i];
          const b = field[j * cols + i + 1];
          const c = field[(j + 1) * cols + i + 1];
          const d = field[(j + 1) * cols + i];
          const min = Math.min(a, b, c, d);
          const max = Math.max(a, b, c, d);
          const kFrom = Math.max(0, Math.ceil((min - LO) / STEP));
          const kTo = Math.min(LEVELS - 1, Math.floor((max - LO) / STEP));
          if (kFrom > kTo) continue;
          const x0 = i * cell;
          const x1 = x0 + cell;
          for (let k = kFrom; k <= kTo; k++) {
            const lv = LO + k * STEP;
            const idx = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0);
            if (idx === 0 || idx === 15) continue;
            const path = pathFor[k];
            const tx = x0 + ((lv - a) / (b - a)) * cell;
            const ry = y0 + ((lv - b) / (c - b)) * cell;
            const bx = x0 + ((lv - d) / (c - d)) * cell;
            const ly = y0 + ((lv - a) / (d - a)) * cell;
            switch (idx) {
              case 1: case 14: path.moveTo(x0, ly); path.lineTo(bx, y1); break;
              case 2: case 13: path.moveTo(bx, y1); path.lineTo(x1, ry); break;
              case 3: case 12: path.moveTo(x0, ly); path.lineTo(x1, ry); break;
              case 4: case 11: path.moveTo(tx, y0); path.lineTo(x1, ry); break;
              case 6: case 9: path.moveTo(tx, y0); path.lineTo(bx, y1); break;
              case 7: case 8: path.moveTo(x0, ly); path.lineTo(tx, y0); break;
              case 5: path.moveTo(tx, y0); path.lineTo(x1, ry); path.moveTo(x0, ly); path.lineTo(bx, y1); break;
              case 10: path.moveTo(x0, ly); path.lineTo(tx, y0); path.moveTo(bx, y1); path.lineTo(x1, ry); break;
            }
          }
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      ctx.lineWidth = 1;
      ctx.strokeStyle = colors.base;
      ctx.stroke(paths.base);
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = colors.index;
      ctx.stroke(paths.index);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = colors.hot;
      ctx.stroke(paths.hot);
    }

    function step(now) {
      raf = requestAnimationFrame(step);
      if (now - last < 33) return;
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0.033;
      last = now;
      time += dt * 0.045;
      hill.x += (hill.tx - hill.x) * 0.075;
      hill.y += (hill.ty - hill.y) * 0.075;
      hill.amp += (hill.tamp - hill.amp) * 0.05;
      sample();
      draw();
    }

    function setTarget(x, y, amp = hill.tamp, jump = false) {
      hill.tx = x;
      hill.ty = y;
      hill.tamp = amp;
      if (jump) {
        hill.x = x;
        hill.y = y;
        hill.amp = amp;
      }
    }

    function start() {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(step);
    }

    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    function renderOnce() {
      hill.x = hill.tx;
      hill.y = hill.ty;
      hill.amp = hill.tamp;
      sample();
      draw();
    }

    resize();
    return {start, stop, renderOnce, setTarget, resize, destroy: stop, size: () => ({w, h})};
  }

  HS6.topo = {createTopo};
})();
