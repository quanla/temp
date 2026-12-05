// Careers: values, life at Revive, team voices, perks, open roles and the newsletter sign-up.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html, pad2, live} = RV.util;
    const icon = RV.icon;
    const P = RV.parts;
    const S = RV.shell;

    // The first team key means "no filter"; the rest match a role's team by name.
    const rolesFor = (teamIndex) => {
        const {teams, roles} = RV.careers.openings;
        return teamIndex === 0 ? roles : roles.filter((r) => r.team === teams[teamIndex]);
    };

    const openings = (teamIndex) => {
        const o = RV.careers.openings;
        const roles = rolesFor(teamIndex);
        return html`
        <div class="keys" role="group" aria-label="Filter roles by team">
          ${o.teams.map(
              (t, i) => html`<button type="button" class="key" data-team="${i}" aria-pressed="${String(i === teamIndex)}">${t}<i class="num">${rolesFor(i).length}</i></button>`,
          )}
        </div>
        ${roles.length > 0
            ? html`
            <ul class="roles">
              ${roles.map(
                  (r) => html`
                  <li>
                    <a href="${live(r.path)}" target="_blank" rel="noopener">
                      <span class="label">${r.team}</span>
                      <b>${r.title}</b>
                      <span class="go">View role${icon("out")}</span>
                    </a>
                  </li>`,
              )}
            </ul>`
            : html`<p class="none">${o.empty}</p>`}`;
    };

    const render = () => {
        const c = RV.careers;
        return html`
        <div class="careers-q4b">
          ${S.pageHead({
              crumbs: [{label: "Careers"}],
              eyebrow: "Careers · Always remote",
              title: c.title,
              lead: c.lead,
              extra: html`<div class="btn-row"><button type="button" class="btn is-primary" data-jump="openings">See open roles</button></div>`,
          })}

          <section class="sec is-tight values">
            <div class="wrap">
              <div class="sec-head">
                <p class="eyebrow">${c.values.items.length} values</p>
                <h2 class="h2">${c.values.title}</h2>
                <p class="lead">${c.values.lead}</p>
              </div>
              ${P.tabs({
                  id: "values",
                  label: c.values.title,
                  items: c.values.items.map((v, i) => ({
                      key: pad2(i + 1),
                      name: v.name,
                      body: html`
                        <p class="label num">Value ${P.count(i + 1, c.values.items.length)}</p>
                        <p class="h2">${v.name}</p>
                        <p class="lead">${v.text}</p>`,
                  })),
              })}
            </div>
          </section>

          <section class="sec is-plate life">
            <div class="wrap">
              <div class="sec-head">
                <p class="eyebrow">${c.life.title}</p>
                <h2 class="h2">${c.life.lead}</h2>
              </div>
              <div class="cards">
                ${c.life.items.map(
                    (it) => html`
                    <article class="card">
                      <h3 class="h3">${it.name}</h3>
                      <p>${it.text}</p>
                    </article>`,
                )}
              </div>
              <a class="tlink" href="${RV.site.linkedin}" target="_blank" rel="noopener">${c.glimpse}${icon("out")}</a>
            </div>
          </section>

          <section class="sec is-lcd voices">
            <div class="wrap">
              <h2 class="h3">${c.voices.title}</h2>
              <div class="quotes">
                ${c.voices.items.map(
                    (v) => html`
                    <figure>
                      <p class="label">${v.topic}</p>
                      <blockquote>${v.quote}</blockquote>
                      <figcaption><b>${v.name}</b><span class="label">${v.role}</span></figcaption>
                    </figure>`,
                )}
              </div>
            </div>
          </section>

          <section class="sec is-tight perks">
            <div class="wrap split">
              <div class="side">
                <p class="eyebrow">${c.perks.items.length} perks</p>
                <h2 class="h2">${c.perks.title}</h2>
                <p class="lead">${c.perks.lead}</p>
              </div>
              <ul class="main">
                ${c.perks.items.map((p) => html`<li>${icon("check")}<span>${p}</span></li>`)}
              </ul>
            </div>
          </section>

          <section class="sec is-plate openings" data-section="openings">
            <div class="wrap split">
              <div class="side">
                <p class="eyebrow">Now hiring</p>
                <h2 class="h2">${c.openings.title}</h2>
                <p class="lead">${c.openings.lead}</p>
              </div>
              <div class="main" data-openings>${openings(0)}</div>
            </div>
          </section>

          <section class="sec is-tight loop">
            <div class="wrap band">
              <div>
                <h2 class="h2">${c.loop.title}</h2>
                <p class="lead">${c.loop.text}</p>
              </div>
              <form data-loop novalidate>
                <label>
                  <span class="label">Email</span>
                  <input type="email" name="email" autocomplete="email" placeholder="you@company.com" required>
                </label>
                <button type="submit" class="btn is-light">Subscribe</button>
                <p class="note label" role="status">Mockup form · nothing is sent</p>
              </form>
            </div>
          </section>

          ${S.closing()}
        </div>`;
    };

    const mount = (root) => {
        const slot = root.querySelector("[data-openings]");
        const unmountShared = P.mountAll(root);

        const onClick = (e) => {
            const jump = e.target.closest("[data-jump]");
            if (jump) {
                root.querySelector(`[data-section="${jump.dataset.jump}"]`).scrollIntoView({behavior: "smooth", block: "start"});
                return;
            }
            const key = e.target.closest("[data-team]");
            if (!key) return;
            slot.innerHTML = openings(Number(key.dataset.team));
            slot.querySelector(`[data-team="${key.dataset.team}"]`).focus({preventScroll: true});
        };
        const onSubmit = (e) => {
            const form = e.target.closest("[data-loop]");
            if (!form) return;
            e.preventDefault();
            const input = form.elements.email;
            const note = form.querySelector(".note");
            if (!input.checkValidity()) {
                note.textContent = "Please enter a valid email.";
                input.focus();
                return;
            }
            note.textContent = `Thanks. Updates will go to ${input.value.trim()} (mockup, nothing was sent).`;
            form.reset();
        };
        root.addEventListener("click", onClick);
        root.addEventListener("submit", onSubmit);
        return () => {
            unmountShared();
            root.removeEventListener("click", onClick);
            root.removeEventListener("submit", onSubmit);
        };
    };

    RV.pages = RV.pages || {};
    RV.pages.careers = {title: "Careers", render, mount};
})();
