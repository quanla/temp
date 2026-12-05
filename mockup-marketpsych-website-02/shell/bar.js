// Top bar. Solutions, Products and Search all open the one searchable index instead of two mega menus.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, ext} = MP.util;
    const icon = MP.icon;

    const render = () => html`
      <header class="bar-n6q">
        <div class="in">
          <a class="brand" href="#top" aria-label="MarketPsych, back to top">${MP.mark()}<span>MarketPsych</span></a>
          <nav class="links" aria-label="Primary">
            <button type="button" data-open-index="solution">Solutions<small>${MP.indexSheet.count(MP.catalog, "solution")}</small></button>
            <button type="button" data-open-index="product">Products<small>${MP.indexSheet.count(MP.catalog, "product")}</small></button>
            <a href="#process">Process</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#news">News</a>
          </nav>
          <div class="tools">
            <button class="find" type="button" data-open-index="all" aria-label="Search products and solutions">
              ${icon("search")}
              <span>Search</span>
              <kbd>/</kbd>
            </button>
            <a class="app" ${ext(MP.site.app)}>Data App${icon("out")}</a>
            <button class="btn is-gold is-sm" type="button" data-open-contact="demo" aria-label="Request demo"><span class="long">Request</span>demo</button>
            <button class="menu" type="button" data-open-index="all" aria-label="Open the menu and index">${icon("menu")}</button>
          </div>
        </div>
      </header>`;

    // The bar is ink while it sits over `hero`, and white once the hero has scrolled away.
    const mount = (host, hero) => {
        host.innerHTML = render();
        const bar = host.firstElementChild;
        const barHeight = bar.getBoundingClientRect().height;
        const io = new IntersectionObserver(([entry]) => bar.classList.toggle("is-solid", !entry.isIntersecting), {
            rootMargin: `-${Math.round(barHeight)}px 0px 0px 0px`,
        });
        io.observe(hero);
    };

    MP.bar = {mount};
})();
