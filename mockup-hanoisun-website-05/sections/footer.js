// Footer: company details, link columns and a giant wordmark lit by a light that follows the pointer.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc} = HS5.util;
  const {icon, motion} = HS5;
  const {site, services} = library;

  function render() {
    const cols = [
      ['Giải pháp', services.map((s) => [`#giai-phap`, s.name])],
      ['Sản phẩm', site.productCats.filter((c) => c.id !== 'khac').map((c) => ['#san-pham', c.label])],
      ['Công ty', [['#gioi-thieu', 'Giới thiệu'], ['#du-an', 'Dự án'], ['#tin-tuc', 'Tin tức'], ['#lien-he', 'Liên hệ']]],
    ];
    return `<footer class="foot-z2c">
      <div class="wrap top">
        <div class="who">
          <img src="${esc(site.logo)}" alt="${esc(site.short)}" width="120" height="80">
          <p><b>${esc(site.name)}</b><span>${esc(site.nameEn)}</span></p>
          <p class="addr">${icon('pin', 16)} ${esc(site.address)}</p>
          <p class="reach">
            <a href="tel:${site.phone.tel}">${icon('phone', 16)} ${esc(site.phone.display)}</a>
            <a href="mailto:${site.email}">${icon('mail', 16)} ${esc(site.email)}</a>
            <a href="${site.facebook}" target="_blank" rel="noopener">${icon('facebook', 16)} Facebook</a>
          </p>
        </div>
        ${cols.map(([title, links]) => `<nav aria-label="${title}"><h3>${title}</h3><ul>${links.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('')}</ul></nav>`).join('')}
      </div>
      <div class="mark" aria-hidden="true"><span>${esc(site.short)}</span></div>
      <div class="wrap bottom">
        <p>© 2026 ${esc(site.name)}</p>
        <p>Mockup thiết kế lại 05 · Nội dung từ <a href="${site.origin}" target="_blank" rel="noopener">hanoisun.com</a></p>
      </div>
    </footer>`;
  }

  function mount(root) {
    return motion.spotlight(root.querySelector('.foot-z2c'), '.mark');
  }

  HS5.footer = {render, mount};
})();
