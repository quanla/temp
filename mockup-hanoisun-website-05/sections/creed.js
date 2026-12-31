// About CTH-E: the service promise lights up word by word as it scrolls past, the six-step solar process charges a
// battery, then the reasons to choose CTH-E and the company's values.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc, onFrame, clamp, reduced, pad2} = HS5.util;
  const {icon, motion} = HS5;
  const {site, services} = library;
  const {about, reasons} = site;

  // Splits the promise into word spans, marking the words that belong to the five service stages.
  function litWords(text, stages) {
    const marks = [];
    for (const stage of stages) {
      const at = text.toLowerCase().indexOf(stage.toLowerCase());
      if (at >= 0) marks.push([at, at + stage.length]);
    }
    let index = 0;
    return text.replace(/\S+/g, (word, offset) => {
      const hot = marks.some(([a, b]) => offset >= a && offset < b);
      return `<span class="w${hot ? ' hot' : ''}" data-w="${index++}">${esc(word)}</span>`;
    });
  }

  function render() {
    const steps = services.find((s) => s.id === 'dien-mat-troi').steps;
    return `<section class="creed-w5h" id="gioi-thieu" aria-labelledby="creed-title">
      <div class="wrap statement">
        <p class="eyebrow">Về CTH-E · ${esc(site.slogan)}</p>
        <h2 id="creed-title" class="sr-only">Cam kết dịch vụ của CTH-E</h2>
        <p class="lit">${litWords(about.standard, about.chain)}</p>
        <div class="model" data-reveal>
          <span class="badge">${icon('people', 22)}</span>
          <p>${esc(about.model)}</p>
        </div>
      </div>

      <div class="wrap process">
        <header>
          <div>
            <p class="eyebrow">Quy trình điện mặt trời</p>
            <h3 class="display" data-split>Sáu bước, sạc đầy niềm tin</h3>
          </div>
          <p class="pct" aria-hidden="true"><output data-pct>0</output>%</p>
        </header>
        <ol class="battery">
          ${steps.map((s, i) => `<li style="--n:${i}"><span class="fill" aria-hidden="true"></span><b>${pad2(i + 1)}</b><h4>${esc(s.t)}</h4><p>${esc(s.d)}</p></li>`).join('')}
        </ol>
      </div>

      <div class="wrap reasons">
        <h3 class="display" data-split>Tại sao chọn chúng tôi?</h3>
        <ul class="cards">
          ${reasons.map((r, i) => `<li class="card" data-reveal style="--d:${i}">
            <span class="ico">${icon(r.icon, 26)}</span>
            <h4>${esc(r.t)}</h4>
            <p>${esc(r.d)}</p>
          </li>`).join('')}
        </ul>
        <div class="values">
          ${about.values.map((v, i) => `<details ${i === 0 ? 'open' : ''}>
            <summary><span class="ico">${icon(v.icon, 20)}</span>${esc(v.t)}<span class="plus" aria-hidden="true">${icon('plus', 18)}</span></summary>
            <p>${esc(v.d)}</p>
          </details>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function mount(root) {
    const section = root.querySelector('.creed-w5h');
    const lit = section.querySelector('.lit');
    const words = [...lit.querySelectorAll('.w')];
    const battery = section.querySelector('.battery');
    const cells = [...battery.children];
    const pct = section.querySelector('[data-pct]');
    const cleanups = [motion.spotlight(section.querySelector('.cards'), '.card')];
    let litCount = -1;
    let shownPct = -1;

    const update = () => {
      // Words light from the first to the last while the paragraph moves from 85% to 35% of the viewport height.
      const lr = lit.getBoundingClientRect();
      const lp = reduced.matches ? 1 : clamp((innerHeight * 0.85 - lr.top) / (innerHeight * 0.5 + lr.height * 0.6), 0, 1);
      const count = Math.round(lp * words.length);
      if (count !== litCount) {
        litCount = count;
        words.forEach((w, i) => w.classList.toggle('on', i < count));
      }

      const br = battery.getBoundingClientRect();
      const bp = reduced.matches ? 1 : clamp((innerHeight * 0.8 - br.top) / (innerHeight * 0.55), 0, 1);
      cells.forEach((c, i) => {
        const f = clamp(bp * cells.length - i, 0, 1);
        c.style.setProperty('--f', f.toFixed(3));
        c.classList.toggle('is-full', f >= 1);
      });
      const shown = Math.round(bp * 100);
      if (shown !== shownPct) {
        shownPct = shown;
        pct.textContent = shown;
        battery.classList.toggle('is-charged', shown >= 100);
      }
    };
    cleanups.push(onFrame(update));
    return () => cleanups.forEach((fn) => fn());
  }

  HS5.creed = {render, mount};
})();
