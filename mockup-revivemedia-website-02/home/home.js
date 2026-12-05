// Home: hero with the mix desk, then problem → solution → who we help → why choose us → proof → demo.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html, pad2} = RV.util;
    const icon = RV.icon;
    const P = RV.parts;

    const hero = (h) => html`
        <section class="hero">
          <div class="wrap grid">
            <div class="copy">
              <p class="eyebrow">${h.eyebrow}</p>
              <h1 class="h1">${h.title}</h1>
              <p class="lead">
                ${h.lead[0]}<span class="every">${h.lead[1]}${P.mixbar(RV.channels.map((c) => c.id))}</span>${h.lead[2]}
              </p>
              <div class="btn-row">
                <a class="btn is-primary" href="#/demo">Book a demo</a>
                <a class="btn" href="#/contact">Contact us</a>
              </div>
              <ul class="partner label">${h.partner.map((p) => html`<li>${p}</li>`)}</ul>
            </div>
            ${RV.desk.render()}
          </div>
        </section>`;

    const rail = (items) => html`
        <section class="rail">
          <div class="wrap">
            <dl>${items.map((r) => html`<div><dt class="label">${r.label}</dt><dd class="num">${r.value}</dd></div>`)}</dl>
          </div>
        </section>`;

    const problem = (p) => html`
        <section class="sec problem">
          <div class="wrap grid">
            <div class="sec-head">
              <p class="eyebrow">${p.eyebrow}</p>
              <h2 class="h2">${p.title}</h2>
            </div>
            <ul class="faults">
              ${p.items.map(
                  (it) => html`
                  <li>
                    <i class="led"></i>
                    <h3 class="h3">${it.name}</h3>
                    <p>${it.text}</p>
                  </li>`,
              )}
            </ul>
          </div>
        </section>`;

    // Tiny product sketches for the three steps. They illustrate the copy; they are not screenshots.
    const DEMOS = {
        plan: (s) => html`
            <div class="demo is-plan" aria-hidden="true">
              <span class="prompt">Type your targeting criteria<i></i></span>
              ${s.planAudiences.map((a) => html`<span class="seg">${icon("check")}${a}</span>`)}
            </div>`,
        launch: (s) => html`
            <div class="demo is-launch" aria-hidden="true">
              ${s.launchChannels.map((c) => html`<span class="row"><b>${c}</b><i class="switch"></i></span>`)}
            </div>`,
        optimize: () => html`
            <div class="demo is-optimize" aria-hidden="true">
              <span class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
              <span class="cap label">Real-time</span>
            </div>`,
    };

    const solution = (s) => html`
        <section class="sec is-lcd solution">
          <div class="wrap">
            <div class="sec-head">
              <p class="eyebrow">${s.eyebrow}</p>
              <h2 class="h2">${s.title}</h2>
            </div>
            <ol class="chain">
              ${s.steps.map(
                  (step, i) => html`
                  <li>
                    <span class="label">Step ${pad2(i + 1)}</span>
                    ${DEMOS[step.id](s)}
                    <h3 class="h3">${step.name}</h3>
                    <p>${step.text}</p>
                  </li>`,
              )}
            </ol>
          </div>
        </section>`;

    const audiences = (a) => html`
        <section class="sec audiences">
          <div class="wrap">
            <div class="sec-head">
              <p class="eyebrow">${a.eyebrow}</p>
              <h2 class="h2">${a.title}</h2>
            </div>
            <ul class="tiles">
              ${a.items.map(
                  (it) => html`
                  <li>
                    <span class="label">For</span>
                    <h3>${it.name}</h3>
                    <p>${it.text}</p>
                  </li>`,
              )}
            </ul>
          </div>
        </section>`;

    const why = (w) => html`
        <section class="sec is-plate why">
          <div class="wrap">
            <div class="sec-head">
              <p class="eyebrow">${w.eyebrow}</p>
              <h2 class="h2">${w.title}</h2>
            </div>
            ${P.tabs({
                id: "why",
                label: w.eyebrow,
                items: w.items.map((it) => ({
                    key: it.key,
                    name: it.name,
                    body: html`
                      <p class="lead">${it.lead}</p>
                      <ul class="points">${it.points.map((pt) => html`<li>${icon("check")}<span>${pt}</span></li>`)}</ul>`,
                })),
            })}
          </div>
        </section>`;

    const start = (c) => html`
        <section class="start">
          <div class="wrap">
            <div class="band">
              <h2 class="h2">${c.title}</h2>
              <div class="btn-row">
                <a class="btn is-light" href="#/contact">Contact Us</a>
                <a class="btn is-primary" href="#/demo">Book a Demo</a>
              </div>
            </div>
          </div>
        </section>`;

    const voices = (t) => html`
        <section class="sec voices">
          <div class="wrap">
            <div class="sec-head">
              <p class="eyebrow">${t.eyebrow}</p>
              <h2 class="h2">${t.title}</h2>
            </div>
            <div class="quotes">
              ${t.items.map(
                  (q) => html`
                  <figure>
                    <blockquote>“${q.quote}”</blockquote>
                    <figcaption><b>${q.name}</b><span class="label">${q.role}</span></figcaption>
                  </figure>`,
              )}
            </div>
            <a class="tlink" href="#/work">See the results in our case studies${icon("arrow")}</a>
          </div>
        </section>`;

    const demo = (d) => html`
        <section class="sec is-plate demo" id="demo">
          <div class="wrap grid">
            <div class="pitch">
              <p class="eyebrow">20 minutes</p>
              <h2 class="h2">${d.title}</h2>
              <p class="lead">${d.lead}</p>
              <ul>${d.points.map((pt) => html`<li>${icon("check")}<span>${pt}</span></li>`)}</ul>
            </div>
            ${P.leadForm("demo")}
          </div>
        </section>`;

    const render = () => {
        const H = RV.home;
        return html`
        <div class="home-h4k">
          ${hero(H.hero)}
          ${rail(H.readouts)}
          ${problem(H.problem)}
          ${solution(H.solution)}
          ${audiences(H.audiences)}
          ${why(H.why)}
          ${start(H.cta)}
          ${voices(H.testimonials)}
          ${demo(RV.lead.demo)}
        </div>`;
    };

    const mount = (root) => {
        const cleanups = [RV.desk.mount(root), P.mountAll(root)];
        return () => cleanups.forEach((fn) => fn && fn());
    };

    RV.pages = RV.pages || {};
    RV.pages.home = {title: "", render, mount};
})();
