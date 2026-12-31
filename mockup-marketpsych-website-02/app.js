// Boot: build the mood series once, render the sections in order, then wire the two overlays.
// Any element can open an overlay by carrying data-open-index="all|product|solution" or data-open-contact="demo|info|support".
(() => {
    const MP = window.MP;
    const {todayUtc, daysSince, onceVisible} = MP.util;

    const ORDER = ["hero", "flow", "proof", "solutions", "products", "markets", "vision", "capabilities", "news", "closing"];

    const weeks = MP.mood.weeklySeries(MP.site.trackingSince, todayUtc());
    const ctx = {weeks, daysTracked: daysSince(MP.site.trackingSince)};
    document.body.style.setProperty("--tape-img", `url(${MP.mood.dataUrl(weeks)})`);

    const main = document.getElementById("main");
    main.innerHTML = ORDER.map((id) => MP.sections[id].render(ctx)).join("");
    document.getElementById("foot").innerHTML = MP.footer.render();
    ORDER.forEach((id) => {
        const section = MP.sections[id];
        if (section.mount) section.mount(main.querySelector(`[data-section="${id}"]`), ctx);
    });

    MP.bar.mount(document.getElementById("bar"), main.querySelector('[data-section="hero"]'));
    const index = MP.indexSheet.mount(document.getElementById("index-host"), MP.catalog);
    const contact = MP.contact.mount(document.getElementById("contact-host"));

    document.addEventListener("click", (e) => {
        const toIndex = e.target.closest("[data-open-index]");
        const toContact = e.target.closest("[data-open-contact]");
        if (toIndex) {
            contact.close();
            index.open(toIndex.dataset.openIndex);
        } else if (toContact) {
            index.close();
            contact.open(toContact.dataset.openContact);
        }
    });

    // "/" opens the index from anywhere, unless the visitor is typing or an overlay is already open.
    document.addEventListener("keydown", (e) => {
        if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
        if (e.target.closest("input, textarea, select, [contenteditable]") || document.querySelector("dialog[open]")) return;
        e.preventDefault();
        index.open("all");
    });

    document.body.classList.add("is-ready");
    onceVisible([...document.querySelectorAll("[data-reveal]")], (el) => el.classList.add("is-in"), "0px 0px -8% 0px");
})();
