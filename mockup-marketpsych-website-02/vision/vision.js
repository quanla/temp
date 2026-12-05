// The vision statement as a full cobalt poster, with the founder's view and a slow pulse of the latest weeks.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html} = MP.util;

    const PULSE_WEEKS = 120;

    // The most recent weeks as bars: height from the mood value, each breathing on its own offset.
    const pulse = (weeks) => html`
      <div class="pulse" aria-hidden="true">
        ${weeks.slice(-PULSE_WEEKS).map((week, i) => html`<i style="--h:${Math.round(30 + ((week.value + 1) / 2) * 70)}%;--d:${((i * 137) % 2400) - 2400}ms"></i>`)}
      </div>`;

    const render = ({weeks}) => {
        const V = MP.content.vision;
        return html`
          <section class="vision-b6r on-cobalt" id="vision" data-section="vision">
            <div class="wrap">
              <p class="label"><span>Our vision</span><b>05 / 07</b></p>
              <h2 data-reveal>${V.statement[0]}<em>${V.statement[1]}</em></h2>
              <figure class="founder" data-reveal>
                <p><b>${V.who}</b> ${V.view}</p>
                <figcaption>${V.who} · ${V.role}</figcaption>
              </figure>
            </div>
            ${pulse(weeks)}
          </section>`;
    };

    MP.sections = MP.sections || {};
    MP.sections.vision = {render};
})();
