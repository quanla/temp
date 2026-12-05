// Bộ icon nét mảnh, vẽ trên lưới 24. HS.icon("sun") trả về <svg> đã escape sẵn.
(() => {
    const HS = (window.HS = window.HS || {});
    const {raw} = HS.util;

    const PATHS = {
        arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
        out: '<path d="M7 17 17 7M9 7h8v8"/>',
        down: '<path d="m6 9 6 6 6-6"/>',
        back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        minus: '<path d="M5 12h14"/>',
        check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
        close: '<path d="M6 6l12 12M18 6 6 18"/>',
        menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
        search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
        phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
        mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
        pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
        clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.500V12l3 2"/>',
        list: '<path d="M8 4h8a2 2 0 0 1 2 2v14l-3-2-3 2-3-2-3 2V6a2 2 0 0 1 2-2z"/><path d="M9 9h6M9 13h6"/>',
        trash: '<path d="M4 7h16M10 7V4h4v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
        play: '<path d="M8 5.500v13l11-6.500z" fill="currentColor"/>',
        pause: '<path d="M8 5v14M16 5v14"/>',
        now: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300 7 7M17 17l1.700 1.700M18.700 5.300 17 7M7 17l-1.700 1.700"/>',
        cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8 5.500 5.500 0 0 0-10.600-1A4.500 4.500 0 0 0 7 18z"/>',
        panel: '<path d="M5 5h14l2 12H3L5 5zM4 11h16M9.500 5 8.500 17M14.500 5l1 12M12 17v3M8.500 20h7"/>',
        bolt: '<path d="M13 2.500 5 13.500h6l-1 8 8-11h-6l1-8z"/>',
        fan: '<circle cx="12" cy="12" r="1.800"/><path d="M12 10.200C12 6 10 3.500 7.500 4.500s-1 4.800 2.800 6.200M13.800 12c4.200 0 6.700-2 5.700-4.500s-4.800-1-6.200 2.800M12 13.800c0 4.200 2 6.700 4.500 5.700s1-4.800-2.800-6.200M10.200 12C6 12 3.500 14 4.500 16.500s4.800 1 6.200-2.800"/>',
        flame: '<path d="M12 21a6.500 6.500 0 0 0 6.500-6.500c0-3-2-5-3-7.500-2 1-2.500 3-2.500 3s-1.500-3.500-.5-7.500C8.500 5 5.500 9 5.500 14.500A6.500 6.500 0 0 0 12 21z"/>',
        battery: '<rect x="3" y="8" width="16" height="9" rx="2"/><path d="M21 11v3M7 11v3M10.500 11v3"/>',
        home: '<path d="M4 11.500 12 5l8 6.500V20h-5.500v-5h-5v5H4z"/>',
        pylon: '<path d="M9 21 11 3h2l2 18M6 8h12M7.500 13h9M9.500 8l5 5M14.500 8l-5 5"/>',
        wind: '<path d="M12 21V11M12 11 6 4.500M12 11l8-2.500M12 11l-3 8"/><circle cx="12" cy="11" r="1.300"/>',
        plug: '<path d="M9 3v5M15 3v5M6.500 8h11v3a5.500 5.500 0 0 1-11 0zM12 16.500V21"/>',
        water: '<path d="M12 3.500c3 4 5.500 6.800 5.500 10a5.500 5.500 0 0 1-11 0c0-3.200 2.500-6 5.500-10z"/>',
        shield: '<path d="M12 3 5 6v5.500c0 4.300 2.900 7.700 7 9.500 4.100-1.800 7-5.200 7-9.500V6z"/><path d="m9 12 2.200 2.200L15 10.500"/>',
        people: '<circle cx="9" cy="9" r="3"/><path d="M3.500 19a5.500 5.500 0 0 1 11 0M16 6.500a3 3 0 0 1 0 5.500M17.500 14.500A5 5 0 0 1 21 19"/>',
        ruler: '<path d="m4 15 11-11 5 5L9 20zM8 11l2 2M11 8l2 2M14 5l2 2"/>',
        facebook: '<path d="M14 8.500V7a1.500 1.500 0 0 1 1.500-1.500H17V2.500h-2.500A4 4 0 0 0 10.500 6.500v2H8v3h2.500v10h3.500v-10H17l.5-3z"/>',
        file: '<path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/>',
        spark: '<path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',
    };

    HS.icon = (name, cls = "") =>
        raw(
            `<svg class="ico${cls ? ` ${cls}` : ""}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name] || ""}</svg>`,
        );
})();
