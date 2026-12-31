// Phần đầu của các trang trong: đường dẫn, tiêu đề lớn, đoạn dẫn và vài con số.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html} = CN.util;

    // crumbs: [{label, href?}] tính từ sau "Trang chủ"; title có thể là html`...` để nhấn một phần bằng <em>.
    CN.pageHead = ({crumbs, title, lead, facts}) => html`
        <header class="page-head-m3x">
            ${CN.ribbons("head")}
            <div class="wrap">
                <p class="crumbs">
                    <a href="#/">Trang chủ</a>
                    ${crumbs.map((c) => html`<i>/</i>${c.href ? html`<a href="${c.href}">${c.label}</a>` : html`<span>${c.label}</span>`}`)}
                </p>
                <h1 class="t-xl">${title}</h1>
                ${lead && html`<p class="lead">${lead}</p>`}
                ${facts &&
                html`
                    <ul class="facts">
                        ${facts.map((f) => html`<li><b data-count>${f.n}</b><span>${f.t}</span></li>`)}
                    </ul>
                `}
            </div>
        </header>
    `;
})();
