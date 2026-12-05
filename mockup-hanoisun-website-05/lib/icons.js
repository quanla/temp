// Stroke icons on a 24-unit grid. icon(name, size) returns inline SVG markup that inherits currentColor.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});

  const PATHS = {
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>',
    bolt: '<path d="M13.2 2 4.5 13.6h6.6L10.3 22l8.7-11.6h-6.6z"/>',
    fan: '<circle cx="12" cy="12" r="1.8"/><path d="M12 10.2c-.4-3.6.6-7.2 3.4-7.2 2.3 0 3.2 2.4 1.7 4.1-1.2 1.4-3 2.4-5.1 3.1zM13.8 12c3.6-.4 7.2.6 7.2 3.4 0 2.3-2.4 3.2-4.1 1.7-1.4-1.2-2.4-3-3.1-5.1zM12 13.8c.4 3.6-.6 7.2-3.4 7.2-2.3 0-3.2-2.4-1.7-4.1 1.2-1.4 3-2.4 5.1-3.1zM10.2 12c-3.6.4-7.2-.6-7.2-3.4 0-2.3 2.4-3.2 4.1-1.7 1.4 1.2 2.4 3 3.1 5.1z"/>',
    flame: '<path d="M12 22a7 7 0 0 0 7-7c0-3.6-2.4-6-3.8-8.6-.6 1.9-1.7 3.1-3 3.6C12.6 6.7 11.2 4 8.6 2c.2 3.8-3.6 6.6-3.6 11.2A7 7 0 0 0 12 22z"/><path d="M12 22a3 3 0 0 1-3-3c0-1.8 1.4-2.9 3-4.8 1.6 1.9 3 3 3 4.8a3 3 0 0 1-3 3z"/>',
    panel: '<path d="M3.5 4.5h17l-2 10.5h-13z"/><path d="M4.3 8h15.4M4.9 11.5h14.2M9.2 4.5 8.7 15M14.8 4.5l.5 10.5M12 15v4.5M8 19.5h8"/>',
    battery: '<rect x="2.5" y="7" width="16.5" height="10" rx="2.2"/><path d="M21.5 10.5v3M6.5 10v4M10.5 10v4"/>',
    water: '<path d="M12 2.8S5.5 9.9 5.5 14.6a6.5 6.5 0 0 0 13 0C18.5 9.9 12 2.8 12 2.8z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    spark: '<path d="M12 2.5l2 6.1 6.5 2-6.5 2.1-2 6.3-2-6.3-6.5-2.1 6.5-2z"/>',
    wind: '<path d="M3 8.5h10.5a3 3 0 1 0-3-3M3 12.5h15.5a3 3 0 1 1-3 3M3 16.5h6"/>',
    plug: '<path d="M9 2.5V8M15 2.5V8M6 8h12v3.2a6 6 0 0 1-12 0zM12 17.2v4.3"/>',
    people: '<circle cx="9" cy="8" r="3.4"/><path d="M2.6 20a6.4 6.4 0 0 1 12.8 0M15.8 4.7a3.4 3.4 0 0 1 0 6.6M18 14.2A5.6 5.6 0 0 1 21.4 20"/>',
    shield: '<path d="M12 2.5 4.5 5.4v5.8c0 4.9 3.3 8.6 7.5 10.3 4.2-1.7 7.5-5.4 7.5-10.3V5.4z"/><path d="m8.7 12 2.4 2.4 4.3-4.7"/>',
    ruler: '<path d="m3 16.8 13.8-13.8 4.2 4.2L7.2 21z"/><path d="m7 12.8 2 2M10 9.8l2 2M13 6.8l2 2"/>',
    arrow: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
    'up-right': '<path d="M7 17 17 7M8.5 7H17v8.5"/>',
    down: '<path d="M12 4.5v15M6 13.5l6 6 6-6"/>',
    phone: '<path d="M21.5 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.6 4.2 2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L7.6 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.2"/><path d="m21.5 7-9.5 6.2L2.5 7"/>',
    pin: '<path d="M12 21.8s7-6.1 7-11.8a7 7 0 0 0-14 0c0 5.7 7 11.8 7 11.8z"/><circle cx="12" cy="10" r="2.5"/>',
    facebook: '<path d="M15.5 3H13a3.8 3.8 0 0 0-3.8 3.8V9.5H7v3.2h2.2V21h3.3v-8.3H15l.5-3.2h-3V7.2c0-.6.4-1 1-1h2z"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>',
  };

  HS5.icon = (name, size = 20) =>
    `<svg class="i i-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${PATHS[name] || PATHS.spark}</svg>`;
})();
