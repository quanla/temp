// The course rail: a strip under the header that draws the whole page as a trail's elevation profile. A runner marks
// how far the visitor has scrolled, flags mark each checkpoint section ([data-cp]), and the readout shows the
// checkpoint, the km reached on a 42.195 km course, and the visitor's race time. It also writes each section's km mark.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {clamp, numberVi, onFrame, onResize} = HS6.util;
  const {race} = HS6;
  const KM = race.DISTANCE_KM;
  const W = 1000;
  const H = 40;

  // Trail height (0..1) at a point along the course (0..1): rolling hills, one long climb mid-course, a last kicker.
  function profile(t) {
    const h =
      0.22 +
      0.07 * Math.sin(t * 21 + 0.6) +
      0.04 * Math.sin(t * 53 + 1.9) +
      0.5 * Math.exp(-(((t - 0.47) / 0.15) ** 2)) +
      0.2 * Math.exp(-(((t - 0.83) / 0.06) ** 2)) -
      0.12 * t * t;
    return clamp(h, 0.06, 0.94);
  }
  const yAt = (t) => 1 - profile(t) * 0.9;

  const line = Array.from({length: 241}, (_, i) => {
    const t = i / 240;
    return `${i ? 'L' : 'M'}${(t * W).toFixed(1)} ${(yAt(t) * H).toFixed(2)}`;
  }).join('');
  const area = `${line}L${W} ${H}L0 ${H}Z`;

  const kmLabel = (km) => (km >= KM - 0.01 ? '42,195' : numberVi(km, 1));

  function render() {
    return `<div class="hs6-rail-c5w">
      <div class="track">
        <svg class="profile" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="hs6-rail-walk" x1="0" x2="1">
              <stop offset="0" stop-color="#ffd27a"/>
              <stop offset="1" stop-color="#f8a022"/>
            </linearGradient>
            <clipPath id="hs6-rail-clip"><rect data-walked x="0" y="0" width="0" height="${H}"/></clipPath>
          </defs>
          <path class="ground" d="${area}"/>
          <path class="walked" d="${area}" clip-path="url(#hs6-rail-clip)"/>
          <path class="ridge" d="${line}"/>
        </svg>
        <nav aria-label="Các trạm trên đường chạy"><ol class="flags" data-flags></ol></nav>
        <span class="runner" data-runner aria-hidden="true"></span>
      </div>
      <p class="readout" aria-live="off">
        <span class="here" data-here>Xuất phát</span>
        <span class="km"><b data-km>0,0</b> km</span>
        <span class="time">${HS6.icon('clock', 13)}<b data-time>00:00</b></span>
      </p>
    </div>`;
  }

  function mount(root, {main}) {
    const rail = root.querySelector('.hs6-rail-c5w');
    const walked = rail.querySelector('[data-walked]');
    const flagsEl = rail.querySelector('[data-flags]');
    const runner = rail.querySelector('[data-runner]');
    const here = rail.querySelector('[data-here]');
    const kmEl = rail.querySelector('[data-km]');
    const timeEl = rail.querySelector('[data-time]');
    const sections = [...main.querySelectorAll('[data-cp]')];
    let stops = [];
    let maxScroll = 1;

    // Where each checkpoint section starts, as a share of the whole scroll. The finish sits at the end of the course.
    function layout() {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      stops = sections.map((el, i) => {
        const last = i === sections.length - 1;
        const at = i === 0 ? 0 : clamp((el.getBoundingClientRect().top + scrollY - offset) / maxScroll, 0, 1);
        return {el, at, x: last ? 1 : at, tag: el.dataset.cp, label: el.dataset.cpLabel, id: el.id};
      });
      flagsEl.innerHTML = stops
        .map((s) => `<li style="--x:${(s.x * 100).toFixed(2)}%; --y:${(yAt(s.x) * 100).toFixed(1)}%">
          <a href="#${s.id}" aria-label="${s.tag}: ${s.label}, km ${kmLabel(s.x * KM)}"><span class="tag">${s.tag}</span><span class="name">${s.label}</span></a>
        </li>`)
        .join('');
      for (const s of stops) {
        const slot = s.el.querySelector('[data-cp-km]');
        if (slot) slot.textContent = `km ${kmLabel(s.x * KM)}`;
      }
      update();
    }

    function update() {
      // Within a couple of pixels of the bottom counts as the finish; fractional scroll positions never quite reach it.
      const p = scrollY >= maxScroll - 2 ? 1 : clamp(scrollY / maxScroll, 0, 1);
      walked.setAttribute('width', (p * W).toFixed(1));
      runner.style.left = `${p * 100}%`;
      runner.style.top = `${yAt(p) * 100}%`;
      kmEl.textContent = kmLabel(p * KM);
      // `at` is where the section starts; the finish flag is drawn at the end (`x`) but counts as reached at its section.
      let current = stops[0];
      for (const s of stops) if (s.at <= p + 0.004) current = s;
      if (current) {
        here.textContent = `${current.tag} · ${current.label}`;
        flagsEl.querySelectorAll('li').forEach((li, i) => {
          li.classList.toggle('is-passed', stops[i].x <= p + 0.004);
          li.classList.toggle('is-current', stops[i] === current);
        });
      }
      rail.classList.toggle('is-solid', scrollY > 30);
    }

    layout();
    const stopFrame = onFrame(update);
    const stopResize = onResize(layout);
    // Late images, fonts and expanding lists change the page height; keep the flags honest.
    const ro = new ResizeObserver(() => layout());
    ro.observe(main);
    const stopRace = race.subscribe((ms) => {
      timeEl.textContent = race.format(ms);
    });

    return () => {
      stopFrame();
      stopResize();
      stopRace();
      ro.disconnect();
    };
  }

  HS6.rail = {render, mount, profile};
})();
