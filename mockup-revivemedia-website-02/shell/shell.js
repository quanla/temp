// Site chrome: header with the channel guide, mobile sheet, footer, and the page-head and closing-band helpers pages reuse.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html, pad2, live} = RV.util;
    const icon = RV.icon;
    const P = RV.parts;

    const NAV = [
        {id: "work", label: "Case Studies", href: "#/work"},
        {id: "difference", label: "The Revive Difference", href: "#/difference"},
        {id: "story", label: "Our Story", href: "#/story"},
        {id: "careers", label: "Careers", href: "#/careers"},
        {id: "blog", label: "Blog", href: "#/blog"},
    ];

    const logo = () => html`
        <a class="logo-x2v" href="#/" aria-label="Revive, home">
          <span class="mark">${icon("pulse")}</span>
          <span>revive</span>
        </a>`;

    const channelLink = (ch) => html`
        <li>
          <a class="ch ch-${ch.id}" href="#/channels/${ch.id}">
            <span class="n num">${pad2(ch.num)}</span>
            ${P.cap(ch.id)}
            <b>${ch.name}</b>
            <small>${ch.blurb}</small>
          </a>
        </li>`;

    const top = () => html`
        <header class="top-s3k" data-top>
          <div class="wrap bar">
            ${logo()}
            <nav class="nav" aria-label="Primary">
              <button type="button" class="link" data-guide-toggle data-nav="channels" aria-expanded="false" aria-controls="channel-guide">
                Channels${icon("chevron")}
              </button>
              ${NAV.map((n) => html`<a class="link" href="${n.href}" data-nav="${n.id}">${n.label}</a>`)}
            </nav>
            <div class="actions">
              <a class="link" href="#/contact" data-nav="contact">Contact us</a>
              <a class="btn is-primary is-small" href="#/demo">Book a demo</a>
              <button type="button" class="burger" data-sheet-toggle aria-expanded="false" aria-controls="nav-sheet" aria-label="Menu">
                ${icon("menu")}
              </button>
            </div>
          </div>

          <div class="guide" id="channel-guide" hidden>
            <div class="wrap inner">
              <div class="channels">
                <p class="label">Expertise · 8 channels on one desk</p>
                <ul>${RV.channels.map(channelLink)}</ul>
              </div>
              <div class="side">
                <p class="label">Vertical expertise</p>
                <ul>
                  ${RV.site.verticals.map((v) => html`<li><a href="${v.href}">${v.name}${icon("arrow")}</a></li>`)}
                </ul>
                <a class="tlink" href="#/channels">All channels${icon("arrow")}</a>
              </div>
            </div>
          </div>

          <div class="sheet" id="nav-sheet" hidden>
            <div class="wrap inner">
              <p class="label">Channels</p>
              <div class="chip-row">${RV.channels.map((ch) => P.channelChip(ch.id))}</div>
              <ul class="links">
                <li><a href="#/channels">All channels</a></li>
                ${RV.site.verticals.map((v) => html`<li><a href="${v.href}">${v.name}</a></li>`)}
                ${NAV.map((n) => html`<li><a href="${n.href}">${n.label}</a></li>`)}
              </ul>
              <div class="btn-row">
                <a class="btn is-primary" href="#/demo">Book a demo</a>
                <a class="btn" href="#/contact">Contact us</a>
              </div>
            </div>
          </div>
        </header>`;

    const bottom = () => html`
        <footer class="foot-w7n">
          <div class="wrap head">
            <p class="tagline">${RV.site.tagline}</p>
            ${P.mixbar(RV.channels.map((c) => c.id))}
          </div>
          <div class="wrap cols">
            <div class="brand">
              ${logo()}
              <p>Stay in the loop.<br>Follow <b>${RV.site.hashtag}</b></p>
              <a class="social" href="${RV.site.linkedin}" target="_blank" rel="noopener">${icon("linkedin")}LinkedIn</a>
            </div>
            <nav aria-label="Explore">
              <p class="label">Explore</p>
              <ul>
                <li><a href="#/difference">The Revive Difference</a></li>
                <li><a href="#/story">Our Story</a></li>
                <li><a href="#/work">Case Studies</a></li>
                <li><a href="#/careers">Careers</a></li>
                <li><a href="#/contact">Contact Us</a></li>
                <li><a href="#/blog">Blogs</a></li>
                <li><a href="${live("/privacy-policy")}" target="_blank" rel="noopener">Privacy Policy</a></li>
              </ul>
            </nav>
            <nav aria-label="Channels">
              <p class="label">Channels</p>
              <ul>
                ${RV.channels.map((ch) => html`<li><a href="#/channels/${ch.id}">${ch.name}</a></li>`)}
              </ul>
            </nav>
            <div class="touch">
              <p class="label">Get in touch</p>
              <a class="mail" href="mailto:${RV.site.email}">${RV.site.email}</a>
              <div class="btn-row">
                <a class="btn is-light is-small" href="#/demo">Book a demo</a>
                <a class="btn is-inverse is-small" href="#/contact">Contact us</a>
              </div>
            </div>
          </div>
          <div class="wrap base label">
            <span>${RV.site.copyright}</span>
            <span>Redesign mockup 02 · not the live site</span>
          </div>
        </footer>`;

    // ---------- helpers pages reuse ----------
    const pageHead = ({crumbs = [], eyebrow, kicker, title, lead, extra}) => html`
        <header class="page-head-b2r">
          <div class="wrap">
            <nav class="crumbs label" aria-label="Breadcrumb">
              <a href="#/">Home</a>
              ${crumbs.map((c) => (c.href ? html`<i>/</i><a href="${c.href}">${c.label}</a>` : html`<i>/</i><span aria-current="page">${c.label}</span>`))}
            </nav>
            ${eyebrow && html`<p class="eyebrow">${eyebrow}</p>`}
            ${kicker && html`<p class="kicker">${kicker}</p>`}
            <h1 class="h1">${title}</h1>
            ${lead && html`<p class="lead">${lead}</p>`}
            ${extra}
          </div>
        </header>`;

    // The closing band the live site puts at the foot of most pages.
    const closing = () => html`
        <section class="closing-y8v">
          <div class="wrap inner">
            <div>
              <h2 class="h2">${RV.lead.closing.title}</h2>
              <p class="lead">${RV.lead.closing.text}</p>
            </div>
            <div class="btn-row">
              <a class="btn is-primary" href="#/demo">Book a demo</a>
              <a class="btn" href="#/contact">Contact us</a>
            </div>
          </div>
        </section>`;

    // ---------- behaviour ----------
    const mount = () => {
        document.getElementById("shell-top").innerHTML = top();
        document.getElementById("shell-bottom").innerHTML = bottom();

        const header = document.querySelector("[data-top]");
        const panels = {
            guide: {toggle: header.querySelector("[data-guide-toggle]"), panel: header.querySelector(".guide")},
            sheet: {toggle: header.querySelector("[data-sheet-toggle]"), panel: header.querySelector(".sheet")},
        };
        const setOpen = (name, open) => {
            const {toggle, panel} = panels[name];
            panel.hidden = !open;
            toggle.setAttribute("aria-expanded", String(open));
        };
        const closeAll = () => Object.keys(panels).forEach((name) => setOpen(name, false));

        Object.entries(panels).forEach(([name, {toggle, panel}]) => {
            toggle.addEventListener("click", () => {
                const open = panel.hidden;
                closeAll();
                setOpen(name, open);
            });
        });
        document.addEventListener("click", (e) => {
            if (!header.contains(e.target) || e.target.closest("a")) closeAll();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeAll();
        });
        window.addEventListener("hashchange", closeAll);
    };

    const setActive = (section) => {
        document.querySelectorAll("[data-top] [data-nav]").forEach((el) => {
            if (el.dataset.nav === section) el.setAttribute("aria-current", "page");
            else el.removeAttribute("aria-current");
        });
    };

    RV.shell = {mount, setActive, pageHead, closing};
})();
