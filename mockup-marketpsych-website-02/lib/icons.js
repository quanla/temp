// Line icons and the brand mark, as inline SVG.
(() => {
    const MP = (window.MP = window.MP || {});
    const {raw} = MP.util;

    const PATHS = {
        arrow: '<path d="M3 10h13M11 5l5 5-5 5"/>',
        out: '<path d="M6 14l8-8M7.5 6H14v6.5"/>',
        search: '<circle cx="9" cy="9" r="5.5"/><path d="M13.2 13.2L17 17"/>',
        close: '<path d="M5 5l10 10M15 5L5 15"/>',
        play: '<path d="M7 4.5l9 5.5-9 5.5z" fill="currentColor" stroke="none"/>',
        check: '<path d="M4 10.5l4 4 8-9"/>',
        menu: '<path d="M3 6h14M3 10h14M3 14h14"/>',
        pen: '<path d="M4 16l1-4 8-8 3 3-8 8zM11.5 5.5l3 3"/>',
    };

    MP.icon = (name) =>
        raw(`<svg class="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">${PATHS[name]}</svg>`);

    // A ring of dots that shrink clockwise. Drawn for this mockup; swap in the real logo file at build time.
    MP.mark = () => {
        const dots = Array.from({length: 10}, (_, i) => {
            const angle = ((-90 + i * 36) * Math.PI) / 180;
            const r = 3.1 - i * 0.26;
            return `<circle cx="${(14 + 10 * Math.cos(angle)).toFixed(2)}" cy="${(14 + 10 * Math.sin(angle)).toFixed(2)}" r="${r.toFixed(2)}"/>`;
        }).join("");
        return raw(`<svg class="mark" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">${dots}</svg>`);
    };
})();
