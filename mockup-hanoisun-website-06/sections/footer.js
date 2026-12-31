// Footer: the course's elevation profile as a skyline, company details, the checkpoints and product categories.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {library, esc, products} = HS6.util;
  const {icon, rail} = HS6;
  const {site} = library;

  const CHECKPOINTS = [
    ['xuat-phat', 'Start', 'Xuất phát'],
    ['dich-vu', 'CP1', 'Dịch vụ'],
    ['lo-trinh', 'CP2', 'Lộ trình triển khai'],
    ['du-an', 'CP3', 'Dự án'],
    ['ve-chung-toi', 'CP4', 'Về chúng tôi'],
    ['trang-bi', 'CP5', 'Sản phẩm'],
    ['ve-dich', 'Finish', 'Liên hệ'],
  ];

  function skyline() {
    const W = 1440;
    const H = 110;
    const line = Array.from({length: 181}, (_, i) => {
      const t = i / 180;
      return `${i ? 'L' : 'M'}${(t * W).toFixed(1)} ${(H - rail.profile(t) * H * 0.95).toFixed(1)}`;
    }).join('');
    return `<svg class="skyline" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${line}L${W} ${H}L0 ${H}Z"/></svg>`;
  }

  function render() {
    const cats = site.productCats.filter((c) => products.some((p) => p.cat === c.id));
    return `<footer class="hs6-footer-u4d">
      ${skyline()}
      <div class="wrap cols">
        <div class="brand">
          <span class="logo"><img src="${esc(site.logo)}" alt="CTH-E Renewable Energy" width="104" height="72"></span>
          <p class="name">${esc(site.name)}</p>
          <p class="en">${esc(site.nameEn)}</p>
          <p class="slogan">${icon('sun', 16)} ${esc(site.tagline)} · ${esc(site.slogan)}</p>
        </div>
        <div>
          <h4>Liên hệ</h4>
          <ul class="contact">
            <li>${icon('pin', 17)}<span>${esc(site.address)}</span></li>
            <li>${icon('phone', 17)}<a href="tel:${esc(site.phone.tel)}">${esc(site.phone.display)}</a></li>
            <li>${icon('mail', 17)}<a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li>
            <li>${icon('facebook', 17)}<a href="${esc(site.facebook)}" target="_blank" rel="noopener">facebook.com/cthhanoi</a></li>
          </ul>
        </div>
        <div>
          <h4>Đường chạy</h4>
          <ul class="links">${CHECKPOINTS.map(([id, tag, label]) => `<li><a href="#${id}"><span>${tag}</span>${label}</a></li>`).join('')}</ul>
        </div>
        <div>
          <h4>Trang bị</h4>
          <ul class="links">${cats.map((c) => `<li><a href="#trang-bi">${icon(c.icon, 16)}${esc(c.label)}</a></li>`).join('')}</ul>
        </div>
      </div>
      <div class="wrap base">
        <p>© 2026 ${esc(site.name)}.</p>
        <p>Mockup 06 · Năng lượng cho chặng đường dài · nội dung và hình ảnh từ hanoisun.com</p>
      </div>
    </footer>`;
  }

  HS6.footer = {render};
})();
