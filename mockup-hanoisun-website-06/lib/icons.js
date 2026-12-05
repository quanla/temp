// Line icons drawn on a 24px grid with the current text color. icon(name, size) returns an inline SVG string.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});

  const PATHS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    wind: '<path d="M3 8.5h10.5a3 3 0 1 0-3-3M3 12.5h15a3 3 0 1 1-3 3M3 16.5h7"/>',
    plug: '<path d="M9 2.5v5M15 2.5v5M6 7.5h12v3.5a6 6 0 0 1-12 0V7.5zM12 17v4.5"/>',
    bolt: '<path d="M13 2.5 4.5 14H11l-1 7.5L19.5 10H13l1-7.5z"/>',
    fan: '<circle cx="12" cy="12" r="1.6"/><path d="M12 10.4c-.4-3.4.6-6.9 3.6-6.9 2.2 0 3 2.3 1.6 4-1.2 1.5-3.2 2.4-5.2 2.9zM13.6 12c3.4-.4 6.9.6 6.9 3.6 0 2.2-2.3 3-4 1.6-1.5-1.2-2.4-3.2-2.9-5.2zM12 13.6c.4 3.4-.6 6.9-3.6 6.9-2.2 0-3-2.3-1.6-4 1.2-1.5 3.2-2.4 5.2-2.9zM10.4 12c-3.4.4-6.9-.6-6.9-3.6 0-2.2 2.3-3 4-1.6 1.5 1.2 2.4 3.2 2.9 5.2z"/>',
    flame: '<path d="M12 21.5c4 0 7-2.9 7-6.8 0-4.6-4.3-6.6-4.8-11.2-2.9 1.9-4.7 4.9-4.6 7.9-1.1-.7-1.9-2-2.1-3.6-2 2-2.5 4.4-2.5 6.9 0 3.9 3 6.8 7 6.8z"/>',
    panel: '<path d="M3 4h18v12H3zM3 8h18M3 12h18M9 4v12M15 4v12M12 16v4.5M8 20.5h8"/>',
    battery: '<rect x="2.5" y="7" width="16" height="10" rx="2"/><path d="M18.5 10.5h2.5v3h-2.5M6 10v4M9.5 10v4M13 10v4"/>',
    water: '<path d="M12 3s6.5 7.2 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10.2 12 3 12 3z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M2.8 20c0-3.4 2.8-6.2 6.2-6.2s6.2 2.8 6.2 6.2M15.5 4.9a3.2 3.2 0 0 1 0 6.2M17.6 14.2c2.1.8 3.6 3 3.6 5.8"/>',
    shield: '<path d="M12 2.8 19.5 6v5.6c0 4.8-3.2 8.2-7.5 9.6-4.3-1.4-7.5-4.8-7.5-9.6V6L12 2.8z"/><path d="m8.8 12 2.2 2.2 4.4-4.6"/>',
    ruler: '<path d="M3 16.5 16.5 3 21 7.5 7.5 21 3 16.5zM7 12.5l2 2M10 9.5l2 2M13 6.5l2 2"/>',
    arrow: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
    'up-right': '<path d="M7 17 17 7M8.5 7H17v8.5"/>',
    pin: '<path d="M12 21.5s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    phone: '<path d="M5 3.5h3.8l2 5-2.6 1.6a11.5 11.5 0 0 0 5.7 5.7l1.6-2.6 5 2v3.8a2 2 0 0 1-2.1 2A17 17 0 0 1 3 5.6a2 2 0 0 1 2-2.1z"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m4.5 12.5 4.8 4.8L19.5 7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    flag: '<path d="M5 21.5V3.5M5 4h12.5l-2.5 4.5 2.5 4.5H5"/>',
    mountain: '<path d="M2 20.5 9 8.5l3.6 5.6 2.6-3.6 6.8 10H2z"/><path d="m7.4 11.2 1.6 1.3 1.4-1.3"/>',
    backpack: '<path d="M6 10a6 6 0 0 1 12 0v10a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V10zM9 4.5V3h6v1.5"/><path d="M9 14h6v4H9zM6 13H4.5v5H6M18 13h1.5v5H18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    facebook: '<path d="M14 8.5h3V4.5h-3a4 4 0 0 0-4 4V11H7v4h3v7h4v-7h3l.8-4H14V8.5z"/>',
    route: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    shoe: '<path d="M2.5 16.5c0-3.3 1-6.2 2.6-8.5l3.4 2.1 2.2-1.1 1.3 2.3c2.9.9 6.4 1.9 8.5 3.1 1.2.7 1 2.6-.6 2.6H3.4a.9.9 0 0 1-.9-.5z"/><path d="M2.5 19.5h19M9.5 12.5l1.5-.6M11.6 14l1.5-.6"/>',
    medal: '<path d="M8 2.5h8l-2.5 6.5h-3L8 2.5z"/><circle cx="12" cy="15" r="6"/><path d="m12 12 .9 1.9 2.1.3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 14.2l2.1-.3L12 12z"/>',
    heart: '<path d="M3 12h3.5l2-4 3 8 2.5-6 1.5 2H21"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    bag: '<path d="M5 8h14l-1 12.5H6L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  };

  function icon(name, size = 20) {
    const body = PATHS[name] || PATHS.spark;
    return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
  }

  HS6.icon = icon;
})();
