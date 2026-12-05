// Hero: a WebGL sun rising over an endless field of solar cells. The pointer sets the sun's height; the meter turns that
// height into the output of a 10 kWp system. Without WebGL the section falls back to a CSS sun.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc, clamp, lerp, reduced, finePointer, numberVi} = HS5.util;
  const {icon, motion} = HS5;
  const {site} = library;

  const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

  // Coordinates are in device pixels with y measured up from the bottom, as gl_FragCoord gives them.
  const FRAG = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  uniform vec2 uRes;
  uniform float uTime;
  uniform vec2 uSun;
  uniform float uR;
  uniform float uHz;
  uniform float uLift;
  uniform vec2 uMouse;
  uniform float uDpr;

  float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y);
  }
  float fbm(vec2 p){
    float v = 0., a = .5;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= .5; }
    return v;
  }

  void main(){
    vec2 fc = gl_FragCoord.xy;
    float t = uTime;
    float lift = uLift;
    vec3 sunCol = vec3(1., .6, .14);

    // Sky: deep navy before sunrise, the site's blue once the sun is high, warm near the horizon.
    float sy = clamp((fc.y - uHz) / (uRes.y - uHz), 0., 1.);
    vec3 top = mix(vec3(.012, .055, .11), vec3(.03, .2, .38), lift);
    vec3 mid = mix(vec3(.05, .13, .23), vec3(.07, .36, .6), lift);
    vec3 hor = mix(vec3(.82, .38, .14), vec3(.5, .74, .9), lift * lift);
    vec3 sky = mix(hor, mid, smoothstep(0., .32, sy));
    sky = mix(sky, top, smoothstep(.28, 1., sy));

    vec2 d = fc - uSun;
    float r = length(d);
    float rn = r / uR;
    vec2 dir = d / max(r, 1.);

    // Stars fade out as the sun climbs.
    vec2 cell = floor(fc / (3. * uDpr));
    float star = step(.9965, hash(cell)) * (.55 + .45 * sin(t * 1.7 + hash(cell + 3.) * 30.));
    sky += star * (1. - lift) * smoothstep(.15, .6, sy) * .9;

    // Corona: an irregular edge that drifts, and stretches toward the pointer.
    vec2 toMouse = uMouse - uSun;
    float pull = pow(max(dot(dir, normalize(toMouse + .001)), 0.), 8.) * .9;
    // rc clamps to the rim so the glow continues under the disc's antialiased edge instead of leaving a dark ring.
    float rc = max(rn, 1.);
    float n = fbm(dir * 2.6 + vec2(t * .05, -t * .04) + rc * .35);
    float corona = exp(-(rc - 1.) * mix(5.5, 1.9, n) / (1. + pull));
    float halo = exp(-(rc - 1.) * .75) * .32 + exp(-r / (uR * 5.)) * .25;
    vec3 col = sky + sunCol * (corona * (.55 + .45 * lift) + halo);

    // Sun disc: fine churning granulation, a hot pale core and a glowing rim that melts into the corona.
    if (rn < 1.02) {
      vec2 p = d / uR;
      float z = sqrt(max(1. - dot(p, p), 0.));
      vec2 sp = p / (z + .45);
      float g1 = fbm(sp * 6. + vec2(t * .05, -t * .035));
      float g2 = fbm(sp * 18. - vec2(t * .12, t * .07));
      float gran = (g1 * .55 + g2 * .45 - .5) * 1.7;
      float heat = .5 + .42 * pow(z, .6) + .22 * gran;
      vec3 disc = mix(vec3(.93, .36, .04), vec3(.973, .627, .133), smoothstep(.35, .7, heat));
      disc = mix(disc, vec3(1., .86, .5), smoothstep(.72, .95, heat));
      disc = mix(disc, vec3(1., .97, .86), smoothstep(.95, 1.12, heat));
      disc += sunCol * smoothstep(.8, 1., rn) * .45;
      float edge = smoothstep(1., 1. - 1.6 / uR, rn);
      col = mix(col, disc, edge);
    }

    // Below the horizon: rows of solar cells receding to the horizon, mirroring the sun.
    if (fc.y < uHz) {
      float depth = uHz - fc.y;
      float F = uRes.y * .5;
      float xw = (fc.x - uRes.x * .5) / depth;
      float zw = F / depth;
      vec2 uv = vec2(xw / .42, zw / .62 + t * .32);
      vec2 id = floor(uv);
      vec2 f = abs(fract(uv) - .5);
      float ax = 1.4 / (.42 * depth);
      float ay = 1.4 * F / (depth * depth * .62);
      float fade = 1. - smoothstep(.12, .45, max(ax, ay));
      float gap = max(smoothstep(.5 - .03 - ax, .5 - .03, f.x), smoothstep(.5 - .035 - ay, .5 - .035, f.y)) * fade;
      vec2 mf = abs(fract(uv / vec2(3., 2.)) - .5);
      float frame = max(smoothstep(.5 - .012 - ax / 3., .5 - .012, mf.x), smoothstep(.5 - .02 - ay / 2., .5 - .02, mf.y)) * fade;

      float shade = hash(id) * .035;
      vec3 cellCol = vec3(.03, .09, .2) + shade + vec3(.0, .03, .07) * (1. - f.y * 2.);
      cellCol = mix(cellCol, vec3(.09, .32, .5), lift * .35);
      vec3 gapCol = mix(vec3(.1, .3, .48), vec3(.24, .6, .86), lift);
      vec3 plane = mix(cellCol, gapCol * .55, gap);
      plane = mix(plane, vec3(.5, .66, .82), frame * .7);

      // Mirror image of the sun as a long, shimmering streak.
      vec2 m = vec2(uSun.x, 2. * uHz - uSun.y);
      vec2 rd = (fc - m) / vec2(uR * 1.05, uR * 2.7);
      float refl = exp(-dot(rd, rd) * 1.3);
      float wide = exp(-(rd.x * rd.x * .18 + rd.y * rd.y * .25));
      float shimmer = .55 + .45 * noise(vec2(fc.x * .03 / uDpr, (fc.y * .25 / uDpr) - t * 3.));
      plane += sunCol * (refl * 1.25 * shimmer + wide * .22) * (.45 + .55 * lift) * (1. - gap * .5);

      // Occasional cells flash as if catching a photon.
      float flash = step(.985, hash(id + floor(t * 1.5))) * fade;
      plane += sunCol * flash * .5 * (.4 + .6 * lift);

      float fog = exp(-depth / (uRes.y * .045));
      col = mix(plane, hor * 1.05, fog * .9);
    }

    // A warm line along the horizon, brightest under the sun.
    float hzGlow = exp(-abs(fc.y - uHz) / (2.5 * uDpr)) * (.25 + .75 * exp(-abs(fc.x - uSun.x) / (uR * 3.)));
    col += sunCol * hzGlow * .55;

    vec2 q = fc / uRes - .5;
    col *= 1. - dot(q, q) * .55;
    col += (hash(fc + t) - .5) / 255.;
    gl_FragColor = vec4(col, 1.);
  }`;

  function render() {
    return `<section class="sun-hero-r2k" id="top" aria-labelledby="hero-title">
      <canvas class="sky" aria-hidden="true"></canvas>
      <div class="sky-fallback" aria-hidden="true"><i></i></div>
      <div class="veil" aria-hidden="true"></div>
      <div class="body">
        <p class="kicker"><i></i>${esc(site.name.replace('Công ty cổ phần ', ''))}</p>
        <h1 id="hero-title" class="display">
          <span class="ln"><span>Kiến tạo</span></span>
          <span class="ln"><span>tương lai</span></span>
          <span class="ln"><span><em>xanh.</em></span></span>
        </h1>
        <p class="lede">${esc(site.pitch)}</p>
        <div class="actions">
          <a class="btn btn-sun" href="#lien-he" data-magnetic>Nhận tư vấn ${icon('arrow', 18)}</a>
          <a class="btn btn-glass" href="#du-an">Xem dự án</a>
        </div>
      </div>
      <aside class="meter" aria-label="Mô phỏng công suất hệ 10 kWp theo độ cao mặt trời">
        <header><span>Mô phỏng hệ 10&nbsp;kWp</span><i class="led"></i></header>
        <p class="readout"><output data-power>0,0</output><small>kW</small></p>
        <div class="gauge" aria-hidden="true"><i data-bar></i></div>
        <dl>
          <div><dt>Độ cao mặt trời</dt><dd data-elev>0°</dd></div>
          <div><dt>Bức xạ</dt><dd data-irr>0 W/m²</dd></div>
        </dl>
        <p class="hint">${icon('sun', 14)} <span data-hint>${finePointer.matches ? 'Rê chuột lên xuống để nâng hạ mặt trời' : 'Chạm và kéo để nâng hạ mặt trời'}</span></p>
      </aside>
      <a class="cue" href="#tam-pin"><span>Cuộn để xem bên trong tấm pin</span><i aria-hidden="true"></i></a>
    </section>`;
  }

  function createGl(canvas) {
    const gl = canvas.getContext('webgl', {antialias: false, alpha: false, powerPreference: 'high-performance'});
    if (!gl) return null;
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn(gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = {};
    for (const name of ['uRes', 'uTime', 'uSun', 'uR', 'uHz', 'uLift', 'uMouse', 'uDpr']) u[name] = gl.getUniformLocation(prog, name);
    return {gl, u};
  }

  function mount(root) {
    const section = root.querySelector('.sun-hero-r2k');
    const canvas = section.querySelector('canvas');
    const out = {
      power: section.querySelector('[data-power]'),
      bar: section.querySelector('[data-bar]'),
      elev: section.querySelector('[data-elev]'),
      irr: section.querySelector('[data-irr]'),
    };
    const cleanups = [];
    section.querySelectorAll('[data-magnetic]').forEach((el) => cleanups.push(motion.magnetic(el)));
    requestAnimationFrame(() => section.classList.add('is-ready'));

    const ctx = createGl(canvas);
    if (!ctx) section.classList.add('no-gl');

    // Pointer state, eased every frame. lift is 0 (sun on the horizon) to 1 (high noon-ish).
    const state = {lift: 0.62, liftTarget: 0.62, mx: 0.7, my: 0.4, mxTarget: 0.7, myTarget: 0.4, touched: false};
    let rise = reduced.matches ? 1 : 0;
    const started = performance.now();
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      const r = section.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, r.width > 1600 ? 1.25 : 1.5);
      w = Math.round(r.width * dpr);
      h = Math.round(r.height * dpr);
      canvas.width = w;
      canvas.height = h;
      ctx?.gl.viewport(0, 0, w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(section);
    resize();
    cleanups.push(() => ro.disconnect());

    const point = (clientX, clientY) => {
      const r = section.getBoundingClientRect();
      const x = clamp((clientX - r.left) / r.width, 0, 1);
      const y = clamp((clientY - r.top) / r.height, 0, 1);
      state.mxTarget = x;
      state.myTarget = y;
      state.liftTarget = clamp(1.08 - y * 1.25, 0.04, 1);
      state.touched = true;
      if (reduced.matches) draw(performance.now());
    };
    const onMove = (e) => point(e.clientX, e.clientY);
    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerdown', onMove);
    cleanups.push(() => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerdown', onMove);
    });

    let lastText = '';
    const updateMeter = () => {
      const elevation = 3 + state.lift * 72;
      const sin = Math.sin((elevation * Math.PI) / 180);
      const irradiance = 1000 * Math.pow(sin, 1.15) * rise;
      const power = 10 * (irradiance / 1000) * 0.85;
      const text = `${power.toFixed(1)}|${Math.round(elevation)}|${Math.round(irradiance / 10)}`;
      if (text === lastText) return;
      lastText = text;
      out.power.textContent = numberVi(power, 1);
      out.bar.style.transform = `scaleX(${(power / 8.5).toFixed(3)})`;
      out.elev.textContent = `${Math.round(elevation * rise)}°`;
      out.irr.textContent = `${numberVi(Math.round(irradiance / 10) * 10)} W/m²`;
    };

    const draw = (now) => {
      const time = ((now - started) / 1000) % 1000;
      if (!reduced.matches) {
        rise = clamp((now - started - 250) / 2600, 0, 1);
        // Without a pointer the sun breathes slowly up and down so the scene never sits still.
        if (!state.touched) state.liftTarget = 0.62 + Math.sin(time * 0.25) * 0.2;
      }
      const k = reduced.matches ? 1 : 0.06;
      state.lift = lerp(state.lift, state.liftTarget, k);
      state.mx = lerp(state.mx, state.mxTarget, k);
      state.my = lerp(state.my, state.myTarget, k);
      updateMeter();
      if (!ctx) return;

      const narrow = w / dpr < 760;
      const hz = h * (narrow ? 0.22 : 0.27);
      const R = narrow ? Math.min(w * 0.3, h * 0.17) : Math.min(w * 0.16, h * 0.25);
      const easedRise = 1 - Math.pow(1 - rise, 3);
      const maxLift = narrow ? 0.7 : 1.55;
      const sunY = hz - R * 1.15 + easedRise * (R * 0.85 + state.lift * R * maxLift);
      const sunX = (narrow ? w * 0.5 : w * 0.7) + (state.mx - 0.5) * w * 0.05;
      const {gl, u} = ctx;
      gl.uniform2f(u.uRes, w, h);
      gl.uniform1f(u.uTime, time);
      gl.uniform2f(u.uSun, sunX, sunY);
      gl.uniform1f(u.uR, R);
      gl.uniform1f(u.uHz, hz);
      gl.uniform1f(u.uLift, state.lift * easedRise);
      gl.uniform2f(u.uMouse, state.mx * w, (1 - state.my) * h);
      gl.uniform1f(u.uDpr, dpr);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    // Animate only while the hero is on screen and the tab is visible.
    let frame = 0;
    let visible = true;
    const loop = (now) => {
      draw(now);
      frame = visible && !document.hidden && !reduced.matches ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(section);
    const onVisibility = () => !document.hidden && visible && start();
    document.addEventListener('visibilitychange', onVisibility);
    cleanups.push(() => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(frame);
    });
    if (reduced.matches) requestAnimationFrame(draw);
    else start();

    return () => cleanups.forEach((fn) => fn());
  }

  HS5.hero = {render, mount};
})();
