// Inline SVG icons. RV.icon("arrow") returns markup that is safe to drop into html``.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html} = RV.util;

    const PATHS = {
        arrow: html`<path d="M5 12h14M13 6l6 6-6 6"/>`,
        out: html`<path d="M8 16L17 7M9 7h8v8"/>`,
        check: html`<path d="M5 12.5l4.5 4.5L19 7.5"/>`,
        chevron: html`<path d="M6 9l6 6 6-6"/>`,
        menu: html`<path d="M4 8h16M4 16h16"/>`,
        close: html`<path d="M6 6l12 12M18 6L6 18"/>`,
        plus: html`<path d="M12 5v14M5 12h14"/>`,
        clock: html`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
        pulse: html`<path d="M2 12h5l2.5-6 4 12 2.5-6h6"/>`,
    };
    const SOLID = {
        linkedin: html`<path d="M6.4 8.9H3.5V20h2.9zM5 4a1.7 1.7 0 100 3.4A1.7 1.7 0 005 4zm15.5 9.7c0-3.1-1.7-5-4.3-5-1.5 0-2.5.7-3 1.5V8.9h-2.8V20h2.9v-6c0-1.5.8-2.5 2.1-2.5s2 .9 2 2.5v6h3.1z"/>`,
    };

    RV.icon = (name) =>
        PATHS[name]
            ? html`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${PATHS[name]}</svg>`
            : html`<svg class="icon is-solid" viewBox="0 0 24 24" aria-hidden="true">${SOLID[name]}</svg>`;
})();
