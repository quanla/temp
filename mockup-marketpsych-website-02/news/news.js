// News and updates: the latest post large, with a sketch of its chart; the rest as a dated list.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, ext, parseDay, fmtDate, rng} = MP.util;
    const icon = MP.icon;

    const W = 480;
    const ROW = 54;
    const N = 48;

    const scaleY = (vals, top) => {
        const min = Math.min(...vals);
        const span = Math.max(...vals) - min || 1;
        return (v) => top + ROW - 6 - ((v - min) / span) * (ROW - 12);
    };
    const line = (vals, top) => {
        const y = scaleY(vals, top);
        return vals.map((v, i) => `${((i / (N - 1)) * W).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
    };

    // An illustrative sketch of the post's three stacked panels: price, a burst of mentions, sentiment rising.
    const sketch = (panels) => {
        const rand = rng(1026);
        let p = 0;
        let s = 0;
        const price = Array.from({length: N}, (_, i) => (p += (rand() - 0.5) * 0.8 + (i > 14 ? 0.22 : -0.1)));
        const mentions = Array.from({length: N}, (_, i) => Math.max(0.05, Math.exp(-(((i - 12) / 3.2) ** 2)) + rand() * 0.14));
        const sentiment = Array.from({length: N}, () => (s += (rand() - 0.5) * 0.5 + 0.12));
        const barW = W / N;
        return html`
          <figure class="sketch">
            <svg viewBox="0 0 ${W} ${ROW * 3}" preserveAspectRatio="none" aria-hidden="true">
              <polyline class="price" points="${line(price, 0)}"/>
              ${mentions.map((v, i) => html`<rect x="${(i * barW + 1).toFixed(1)}" y="${(ROW * 2 - 4 - v * (ROW - 12)).toFixed(1)}" width="${(barW - 2).toFixed(1)}" height="${(v * (ROW - 12)).toFixed(1)}"/>`)}
              <polyline class="sent" points="${line(sentiment, ROW * 2)}"/>
            </svg>
            <figcaption>${panels.map((panel) => html`<span>${panel}</span>`)}</figcaption>
          </figure>`;
    };

    const date = (post) => html`<time datetime="${post.date}">${fmtDate(parseDay(post.date))}</time>`;

    const render = () => {
        const [lead, ...rest] = MP.content.posts;
        return html`
          <section class="news-d7f on-paper-2" id="news" data-section="news">
            <div class="wrap">
              ${MP.ui.secHead({
                  n: "07",
                  label: "News & updates",
                  title: html`What’s happening at <em>MarketPsych.</em>`,
                  action: html`<a class="btn" ${ext(MP.site.blog)}>View all posts${icon("arrow")}</a>`,
              })}
              <div class="grid" data-reveal>
                <a class="lead on-ink" ${ext(lead.href)}>
                  ${sketch(lead.panels)}
                  <span class="meta">${date(lead)}<b>Latest</b></span>
                  <h3>${lead.title}</h3>
                  <p>${lead.text}</p>
                  <span class="go">Read more${icon("arrow")}</span>
                </a>
                <ol class="list">
                  ${rest.map(
                      (post) => html`
                      <li>
                        <a ${ext(post.href)}>
                          ${date(post)}
                          <h3>${post.title}</h3>
                          <p>${post.text}</p>
                          <span class="go">Read more${icon("arrow")}</span>
                        </a>
                      </li>`,
                  )}
                </ol>
              </div>
            </div>
          </section>`;
    };

    MP.sections = MP.sections || {};
    MP.sections.news = {render};
})();
