// Hero: the tagline as a poster. "Information" is plain type; "Intelligence" is filled with the mood tape.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html} = MP.util;
    const icon = MP.icon;

    const render = ({weeks, daysTracked}) => html`
      <section class="hero-t2k on-ink" id="top" data-section="hero">
        <div class="wrap">
          <p class="label kicker"><i></i>${MP.content.hero.kicker}</p>
          <div class="lockup">
            <h1>
              <span class="a">Information</span>
              <span class="into"><span>into</span>${icon("arrow")}</span>
              <span class="b">Intelligence</span>
            </h1>
            <div class="pitch">
              <p class="lede">${MP.content.hero.lede}</p>
              <p class="actions">
                <button class="btn is-gold" type="button" data-open-contact="demo">Request demo${icon("arrow")}</button>
                <button class="btn" type="button" data-open-contact="info">Contact us</button>
              </p>
            </div>
          </div>
        </div>
        ${MP.tape.render(weeks, daysTracked)}
      </section>`;

    // Size the headline so its two words span the full width of their column.
    const fit = (h1) => {
        const words = [...h1.querySelectorAll(".a, .b")];
        h1.style.fontSize = "100px";
        const widest = Math.max(...words.map((el) => el.getBoundingClientRect().width));
        h1.style.fontSize = `${((h1.clientWidth / widest) * 100).toFixed(2)}px`;
    };

    const mount = (root, {weeks}) => {
        const h1 = root.querySelector("h1");
        let width = 0;
        const refit = () => {
            if (h1.clientWidth === width) return;
            width = h1.clientWidth;
            fit(h1);
        };
        refit();
        // The web font changes the letter widths once it arrives.
        document.fonts.ready.then(() => fit(h1));
        window.addEventListener("resize", refit);

        MP.tape.mount(root.querySelector(".tape-z9h"), weeks);
    };

    MP.sections = MP.sections || {};
    MP.sections.hero = {render, mount};
})();
