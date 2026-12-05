// Capabilities as a spec sheet: four rows, each a claim on the left and its numbers on the right.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, fmtNum, onceVisible, reducedMotion} = MP.util;

    const COUNT_MS = 1300;

    const stat = (s, live) => {
        const value = s.live ? live[s.live] : s.value;
        const text = fmtNum(value, s.decimals || 0);
        // Digits take a full "ch" each; the separators are about half as wide.
        const width = text.replace(/[,.]/g, "").length + (text.length - text.replace(/[,.]/g, "").length) * 0.5;
        return html`
          <div>
            <dt>${s.label}</dt>
            <dd><span data-count="${value}" data-decimals="${s.decimals || 0}" style="--ch:${width}">${text}</span>${s.suffix ? html`<small>${s.suffix}</small>` : ""}</dd>
          </div>`;
    };

    const render = ({daysTracked}) => {
        const C = MP.content.capabilities;
        const live = {daysTracked};
        return html`
          <section class="caps-x2j on-paper" id="capabilities" data-section="capabilities">
            <div class="wrap">
              ${MP.ui.secHead({
                  n: "06",
                  label: "Our capabilities",
                  title: html`Built on three decades of structured <em>signal.</em>`,
                  aside: C.aside,
              })}
              ${C.groups.map(
                  (g) => html`
                  <article class="cap" data-reveal>
                    <header>
                      <p class="label">${g.label}</p>
                      <h3>${g.title}</h3>
                      <p class="text">${g.text}</p>
                    </header>
                    <div class="side">
                      <dl class="stats">${g.stats.map((s) => stat(s, live))}</dl>
                      <p class="foot">${g.foot}</p>
                    </div>
                  </article>`,
              )}
            </div>
          </section>`;
    };

    // Count from zero up to the number already printed in the element.
    const countUp = (el) => {
        const target = Number(el.dataset.count);
        const decimals = Number(el.dataset.decimals);
        const started = performance.now();
        const frame = (now) => {
            const k = Math.min(1, (now - started) / COUNT_MS);
            el.textContent = fmtNum(target * (1 - (1 - k) ** 3), decimals);
            if (k < 1) requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
    };

    const mount = (root) => {
        if (reducedMotion()) return;
        onceVisible([...root.querySelectorAll("[data-count]")], countUp);
    };

    MP.sections = MP.sections || {};
    MP.sections.capabilities = {render, mount};
})();
