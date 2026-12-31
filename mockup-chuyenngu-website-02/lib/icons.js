// Bộ icon nét mảnh dùng chung (viewBox 24, stroke theo currentColor).
(() => {
    const CN = (window.CN = window.CN || {});
    const {raw} = CN.util;

    const PATHS = {
        home: '<path d="M4 11.500l8-7 8 7M6.500 10v10h11V10"/>',
        news: '<path d="M4.500 5h11.500v14h-9.500a2 2 0 01-2-2zM16 9h3.500v8a2 2 0 01-2 2M8 9h4.500M8 12.500h4.500M8 16h3"/>',
        grid: '<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>',
        play: '<path d="M8.500 5.500v13l10.500-6.500z" fill="currentColor"/>',
        search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
        arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
        out: '<path d="M8 16L17 7M9 7h8v8"/>',
        down: '<path d="M6 9l6 6 6-6"/>',
        left: '<path d="M15 5l-7 7 7 7"/>',
        right: '<path d="M9 5l7 7-7 7"/>',
        close: '<path d="M6 6l12 12M18 6L6 18"/>',
        menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
        clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
        file: '<path d="M7 3.5h7l4 4V20a.5.5 0 01-.5.5h-10A.5.5 0 017 20z"/><path d="M14 3.5V8h4M9.5 12.5h5M9.5 16h5"/>',
        download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
        phone: '<path d="M6 3.5h3l1.5 4.5-2 1.5a12 12 0 006 6l1.5-2 4.5 1.5v3a2 2 0 01-2 2A16.5 16.5 0 014 5.500a2 2 0 012-2z"/>',
        mail: '<rect x="3" y="5.500" width="18" height="13" rx="2.500"/><path d="M3.5 7.500l8.5 6 8.5-6"/>',
        pin: '<path d="M12 21s6.500-5.800 6.500-11a6.500 6.500 0 10-13 0c0 5.200 6.500 11 6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
        users: '<circle cx="9" cy="8.500" r="3.200"/><path d="M3 19.500c.5-3.300 2.900-5 6-5s5.500 1.700 6 5M16 5.700a3.200 3.200 0 010 5.600M17.500 14.800c2 .6 3.200 2.200 3.500 4.700"/>',
        book: '<path d="M12 6.500C9.500 4.700 6.500 4.500 3.500 5.500v13c3-1 6-.8 8.500 1 2.500-1.800 5.500-2 8.500-1v-13c-3-1-6-.8-8.500 1zM12 6.500v13"/>',
        globe: '<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c2.500 2.500 3.500 5.300 3.500 8.500s-1 6-3.500 8.500c-2.500-2.500-3.500-5.300-3.500-8.500s1-6 3.500-8.500z"/>',
        award: '<circle cx="12" cy="9.500" r="5.500"/><path d="M8.500 14l-1.500 6.500 5-2.500 5 2.500-1.500-6.500"/>',
        flame: '<path d="M12 21c-3.600 0-6-2.500-6-5.800 0-2.700 1.800-4.300 3-6.200.9-1.500 1.200-3 1-5 3 1.500 4.800 4 5 6.500.8-.6 1.300-1.500 1.500-2.500 1.500 1.700 2.500 4 2.500 6.700 0 3.800-2.800 6.300-7 6.300z"/>',
        cap: '<path d="M2.500 9.500L12 5l9.500 4.500L12 14z"/><path d="M6.500 11.500v4.500c1.500 1.500 3.300 2.200 5.500 2.200s4-.7 5.500-2.200v-4.500M21.500 9.500v5"/>',
        compass: '<circle cx="12" cy="12" r="8.500"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',
        heart: '<path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0112 7.300 4.300 4.300 0 0119.500 10c0 5.400-7.500 10-7.500 10z"/>',
        desk: '<path d="M3.500 9h17M5.500 9v10M18.500 9v10M3.500 5.500h17V9h-17zM9 13h6v6H9z"/>',
        chart: '<path d="M4 20h16M7 16.500V11M12 16.500V6M17 16.500v-8"/>',
        check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
        spark: '<path d="M12 3.500l1.800 5.200 5.200 1.800-5.200 1.800L12 17.500l-1.800-5.200L5 10.500l5.200-1.800z"/><path d="M18.500 16.500l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    };

    const icon = (name, cls = "") =>
        raw(`<svg class="icon${cls ? " " + cls : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name] || ""}</svg>`);

    CN.icon = icon;
})();
