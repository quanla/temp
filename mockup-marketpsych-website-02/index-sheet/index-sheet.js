// The index: one searchable sheet for all 28 products and solutions. It replaces the live site's two mega menus,
// and doubles as the menu on small screens.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, ext} = MP.util;
    const icon = MP.icon;

    const KINDS = [
        {id: "all", label: "Everything"},
        {id: "product", label: "Products"},
        {id: "solution", label: "Solutions"},
    ];

    const kindOf = (catalog, item) => catalog.groups.find((g) => g.id === item.group).kind;

    const count = (catalog, kind) => catalog.items.filter((item) => kind === "all" || kindOf(catalog, item) === kind).length;

    // Groups of the chosen kind, each with the items whose name, description or group matches every query word.
    const filterCatalog = (catalog, kind, query) => {
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        return catalog.groups
            .filter((group) => kind === "all" || group.kind === kind)
            .map((group) => ({
                group,
                items: catalog.items.filter((item) => {
                    if (item.group !== group.id) return false;
                    const hay = `${item.name} ${item.text} ${group.label} ${group.kind}`.toLowerCase();
                    return words.every((word) => hay.includes(word));
                }),
            }))
            .filter((row) => row.items.length);
    };

    const renderResults = (rows) =>
        rows.map(
            ({group, items}) => html`
            <section class="group">
              <h3 class="label"><span>${group.label}</span><b class="is-${group.kind}">${group.kind}</b></h3>
              <ul>
                ${items.map((item) => html`<li><a ${ext(item.href)}><b>${item.name}</b><span>${item.text}</span>${icon("out")}</a></li>`)}
              </ul>
            </section>`,
        );

    const statusText = (rows, query) => {
        const n = rows.reduce((sum, row) => sum + row.items.length, 0);
        const noun = n === 1 ? "entry" : "entries";
        return query.trim() ? `${n} ${noun} for “${query.trim()}”` : `${n} ${noun}`;
    };

    const render = (catalog) => html`
      <dialog class="idx-w3z" aria-label="Products and solutions index">
        <div class="in">
          <header class="top">
            <p class="label">Index</p>
            <button class="shut" type="button" data-close>Close<kbd>esc</kbd></button>
          </header>
          <label class="query">
            ${icon("search")}
            <input type="search" placeholder="Search the index" autocomplete="off" spellcheck="false" aria-label="Search products and solutions">
          </label>
          <div class="bar">
            <fieldset class="kinds">
              <legend class="label">Show</legend>
              ${KINDS.map(
                  (kind) => html`
                  <label>
                    <input type="radio" name="index-kind" value="${kind.id}">
                    <span>${kind.label}<b>${count(catalog, kind.id)}</b></span>
                  </label>`,
              )}
            </fieldset>
            <p class="status" role="status"></p>
          </div>
          <div class="results"></div>
          <div class="empty" hidden>
            <p>Nothing in the index matches that.</p>
            <button class="btn is-gold" type="button" data-open-contact="info">Ask us instead${icon("arrow")}</button>
          </div>
          <nav class="page" aria-label="On this page">
            <p class="label">On this page</p>
            <ul>
              ${MP.site.anchors.map((a) => html`<li><a href="${a.href}" data-close>${a.label}</a></li>`)}
            </ul>
            <a class="app" ${ext(MP.site.app)}>Data App${icon("out")}</a>
          </nav>
        </div>
      </dialog>`;

    const mount = (host, catalog) => {
        host.innerHTML = render(catalog);
        const dialog = host.firstElementChild;
        const input = dialog.querySelector(".query > input");
        const results = dialog.querySelector(".results");
        const empty = dialog.querySelector(".empty");
        const status = dialog.querySelector(".status");
        const radios = [...dialog.querySelectorAll(".kinds input")];
        const state = {kind: "all", query: ""};

        const paint = () => {
            const rows = filterCatalog(catalog, state.kind, state.query);
            results.innerHTML = renderResults(rows).join("");
            empty.hidden = rows.length > 0;
            status.textContent = statusText(rows, state.query);
            radios.forEach((radio) => {
                radio.checked = radio.value === state.kind;
            });
        };

        input.addEventListener("input", () => {
            state.query = input.value;
            paint();
        });
        // Enter opens the first match. Escape clears a query first; with nothing typed it closes the sheet.
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                const first = results.querySelector("a");
                if (first) first.click();
            } else if (e.key === "Escape" && state.query) {
                e.preventDefault();
                state.query = "";
                input.value = "";
                paint();
            }
        });
        dialog.querySelector(".kinds").addEventListener("change", (e) => {
            state.kind = e.target.value;
            paint();
        });
        // Close on the close button, on a same-page link, or on a click on the backdrop.
        dialog.addEventListener("click", (e) => {
            if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
        });

        return {
            open: (kind = "all") => {
                state.kind = kind;
                state.query = "";
                input.value = "";
                paint();
                if (!dialog.open) dialog.showModal();
                dialog.scrollTop = 0;
                input.focus();
            },
            close: () => dialog.close(),
        };
    };

    MP.indexSheet = {mount, count, filterCatalog};
})();
