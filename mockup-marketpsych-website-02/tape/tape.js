// The mood tape: one stripe per week since the first day tracked. Move the pointer (or the arrow keys) to read a week.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, fmtDate, fmtNum, signed, clamp} = MP.util;

    const render = (weeks, daysTracked) => html`
      <div class="tape-z9h">
        <div class="wrap meta">
          <p class="label">Market mood · one stripe per week · ${fmtNum(daysTracked)} days tracked</p>
          <p class="scale"><span>Fear</span><i></i><span>Optimism</span></p>
        </div>
        <ol class="eras" aria-hidden="true">
          ${MP.mood.eraLabels(weeks).map((era) => html`<li style="--x:${era.x.toFixed(2)}%">${era.label}</li>`)}
        </ol>
        <div class="strip" tabindex="0" role="slider" aria-label="Week on the mood tape" aria-valuemin="0" aria-valuemax="${weeks.length - 1}">
          <div class="paint"></div>
          <div class="cursor">
            <p class="readout">
              <span class="when"></span>
              <span class="what"><i></i><b class="value"></b><span class="word"></span></span>
            </p>
          </div>
        </div>
        <ol class="axis" aria-hidden="true">
          ${MP.mood.yearTicks(weeks).map((tick) => html`<li style="--x:${tick.x.toFixed(2)}%">${tick.year}</li>`)}
        </ol>
        <p class="wrap note">Illustrative series for this mockup. A live build would draw the real MarketPsych sentiment index.</p>
      </div>`;

    const mount = (root, weeks) => {
        const strip = root.querySelector(".strip");
        const cursor = strip.querySelector(".cursor");
        const when = cursor.querySelector(".when");
        const value = cursor.querySelector(".value");
        const word = cursor.querySelector(".word");
        const last = weeks.length - 1;
        let index = last;

        const show = (next) => {
            index = clamp(next, 0, last);
            const week = weeks[index];
            const x = ((index + 0.5) / weeks.length) * 100;
            const date = fmtDate(new Date(week.time));
            const mood = MP.mood.word(week.value);
            root.style.setProperty("--x", `${x.toFixed(3)}%`);
            cursor.style.setProperty("--c", MP.mood.css(week.value));
            cursor.classList.toggle("is-flip", x > 62);
            when.textContent = index === last ? "This week" : `Week of ${date}`;
            value.textContent = signed(week.value);
            word.textContent = mood;
            strip.setAttribute("aria-valuenow", index);
            strip.setAttribute("aria-valuetext", `Week of ${date}: ${signed(week.value)}, ${mood}`);
        };

        const fromPointer = (e) => {
            const box = strip.getBoundingClientRect();
            show(Math.floor(((e.clientX - box.left) / box.width) * weeks.length));
        };

        const STEP = {ArrowLeft: -1, ArrowRight: 1, PageDown: -13, PageUp: 13};
        strip.addEventListener("pointermove", fromPointer);
        strip.addEventListener("pointerdown", fromPointer);
        strip.addEventListener("pointerleave", () => show(last));
        strip.addEventListener("keydown", (e) => {
            if (e.key === "Home") show(0);
            else if (e.key === "End") show(last);
            else if (STEP[e.key]) show(index + STEP[e.key] * (e.shiftKey ? 4 : 1));
            else return;
            e.preventDefault();
        });

        show(last);
    };

    MP.tape = {render, mount};
})();
