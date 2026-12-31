// Blog index: the featured story and the post list with a category filter. Posts open on the live site.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html, pad2, live} = RV.util;
    const icon = RV.icon;
    const S = RV.shell;

    // Categories in the order they first appear; posts the live site left uncategorised only show under "All".
    const categories = [...new Set(RV.blog.posts.map((p) => p.category).filter(Boolean))];
    const postsFor = (category) => (category ? RV.blog.posts.filter((p) => p.category === category) : RV.blog.posts);

    const list = (category) => {
        const posts = postsFor(category);
        return html`
        <div class="keys" role="group" aria-label="Filter posts by category">
          <button type="button" class="key" data-category="" aria-pressed="${String(!category)}">All<i class="num">${RV.blog.posts.length}</i></button>
          ${categories.map(
              (c) => html`<button type="button" class="key" data-category="${c}" aria-pressed="${String(c === category)}">${c}<i class="num">${postsFor(c).length}</i></button>`,
          )}
        </div>
        <ol class="posts">
          ${posts.map(
              (p, i) => html`
              <li>
                <a href="${live(p.path)}" target="_blank" rel="noopener">
                  <span class="label num">${pad2(i + 1)}</span>
                  <b>${p.title}</b>
                  <span class="label cat">${p.category || "Revive"}</span>
                  <span class="label time">${icon("clock")}${p.minutes} min read</span>
                  ${icon("out")}
                </a>
              </li>`,
          )}
        </ol>`;
    };

    const render = () => {
        const b = RV.blog;
        return html`
        <div class="blog-l7f">
          ${S.pageHead({
              crumbs: [{label: "Blog"}],
              eyebrow: RV.site.hashtag,
              title: b.title,
              lead: "Notes on Amazon Ads, Amazon Marketing Cloud and making ads data matter.",
          })}
          <section class="sec is-tight featured">
            <div class="wrap">
              <a class="feature" href="${live(b.featured.path)}" target="_blank" rel="noopener">
                <span class="label">Featured · ${b.featured.category}</span>
                <b>${b.featured.title}</b>
                <span class="text">${b.featured.text}</span>
                <span class="btn is-light">Read the story${icon("out")}</span>
              </a>
            </div>
          </section>
          <section class="sec is-tight more">
            <div class="wrap split">
              <div class="side">
                <h2 class="h2">${b.moreTitle}</h2>
                <p class="lead">Posts open on revivemedia.com.</p>
              </div>
              <div class="main" data-posts>${list("")}</div>
            </div>
          </section>
          ${S.closing()}
        </div>`;
    };

    const mount = (root) => {
        const slot = root.querySelector("[data-posts]");
        const onClick = (e) => {
            const key = e.target.closest("[data-category]");
            if (!key) return;
            const category = key.dataset.category;
            slot.innerHTML = list(category);
            slot.querySelector(`[data-category="${CSS.escape(category)}"]`).focus({preventScroll: true});
        };
        slot.addEventListener("click", onClick);
        return () => slot.removeEventListener("click", onClick);
    };

    RV.pages = RV.pages || {};
    RV.pages.blog = {title: "Blog", render, mount};
})();
