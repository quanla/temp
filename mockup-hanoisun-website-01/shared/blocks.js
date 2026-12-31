// Hiển thị nội dung dạng khối của bài viết và mô tả sản phẩm (data/posts.js, data/products.js).
// Khối: h (tiêu đề), p (đoạn), ul (danh sách), img (ảnh), tb (bảng), q (trích dẫn), vid (video).
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, rich, plain, up, fullSize} = HS.util;

    const isBoldOnly = (b) => b.t === "p" && /^\*\*[^*]+\*\*:?$/.test(b.x.trim());

    // Gom các khối đứng liền nhau cùng loại (ảnh, trích dẫn) thành một nhóm.
    const runs = (blocks) =>
        blocks.reduce((acc, b) => {
            const last = acc[acc.length - 1];
            if (last && last.t === b.t && (b.t === "img" || b.t === "q")) last.items.push(b);
            else acc.push({t: b.t, items: [b]});
            return acc;
        }, []);

    const figure = (b) => html`
        <figure>
          <a class="frame" data-zoom href="${up(fullSize(b.s))}" data-fallback="${up(b.s)}" data-alt="${b.a || b.c || ""}">
            <img src="${up(b.s)}" alt="${b.a || b.c || ""}" loading="lazy">
          </a>
          ${b.c && html`<figcaption>${b.c}</figcaption>`}
        </figure>`;

    const cell = (text) => text.split(" / ").map((part, i) => html`${i > 0 && html`<br>`}${rich(part)}`);

    const table = (b) => {
        const [head, ...rest] = b.r;
        const rows = b.h ? rest : b.r;
        const wide = Math.max(...b.r.map((r) => r.length)) > 2;
        return html`
            <div class="table-scroll${wide ? " is-wide" : ""}">
              <table>
                ${b.h && html`<thead><tr>${head.map((c) => html`<th scope="col">${cell(c)}</th>`)}</tr></thead>`}
                <tbody>
                  ${rows.map((r) =>
                      r.length === 1
                          ? html`<tr class="group"><th scope="colgroup" colspan="${Math.max(...b.r.map((x) => x.length))}">${cell(r[0])}</th></tr>`
                          : html`<tr><th scope="row">${cell(r[0])}</th>${r.slice(1).map((c) => html`<td>${cell(c)}</td>`)}</tr>`,
                  )}
                </tbody>
              </table>
            </div>`;
    };

    const one = (run) => {
        const b = run.items[0];
        if (run.t === "h") return b.l === 2 ? html`<h2>${b.x}</h2>` : html`<h3>${b.x}</h3>`;
        if (run.t === "p") return isBoldOnly(b) ? html`<h4>${plain(b.x)}</h4>` : html`<p>${rich(b.x)}</p>`;
        if (run.t === "ul") return html`<ul>${b.i.map((x) => html`<li>${rich(x)}</li>`)}</ul>`;
        if (run.t === "tb") return table(b);
        if (run.t === "q") return html`<blockquote>${run.items.map((q) => html`<p>${q.x}</p>`)}</blockquote>`;
        if (run.t === "vid") return html`<video controls preload="none" src="${up(b.s)}"></video>`;
        if (run.t === "img") return run.items.length === 1 ? figure(b) : html`<div class="gallery" data-count="${Math.min(run.items.length, 3)}">${run.items.map(figure)}</div>`;
        return "";
    };

    const render = (blocks) => html`<div class="prose-b6m">${runs(blocks).map(one)}</div>`;

    // Chia nội dung thành các mục theo tiêu đề (hoặc dòng chỉ có chữ đậm). Phần trước tiêu đề đầu tiên là phần mở đầu.
    const sections = (blocks) =>
        blocks.reduce(
            (acc, b) => {
                if (b.t === "h" || isBoldOnly(b)) acc.push({title: plain(b.x).replace(/:$/, ""), blocks: []});
                else acc[acc.length - 1].blocks.push(b);
                return acc;
            },
            [{title: "", blocks: []}],
        );

    const images = (blocks) => blocks.filter((b) => b.t === "img");

    HS.blocks = {render, sections, images};
})();
