// Where the sun is over Hà Nội right now, and roughly what a rooftop system makes from it on a clear day.
// Plain functions only: the hero decides when to call them and how to show the result.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const RAD = Math.PI / 180;
  const HANOI_OFFSET_H = 7; // Vietnam keeps UTC+7 all year.

  // Low-precision solar position (Astronomical Almanac), accurate to a fraction of a degree. Returns degrees.
  function altitude(date, lat, lng) {
    const n = date.getTime() / 86400000 + 2440587.5 - 2451545.0;
    const L = (280.46 + 0.9856474 * n) % 360;
    const g = ((357.528 + 0.9856003 * n) % 360) * RAD;
    const lambda = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
    const eps = (23.439 - 0.0000004 * n) * RAD;
    const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda));
    const dec = Math.asin(Math.sin(eps) * Math.sin(lambda));
    const gmst = (18.697374558 + 24.06570982441908 * n) % 24;
    const hourAngle = (gmst * 15 + lng) * RAD - ra;
    const sinAlt = Math.sin(lat * RAD) * Math.sin(dec) + Math.cos(lat * RAD) * Math.cos(dec) * Math.cos(hourAngle);
    return Math.asin(sinAlt) / RAD;
  }

  // Hours since local midnight in Hà Nội, and the UTC instant of that midnight.
  function localClock(date) {
    const shifted = new Date(date.getTime() + HANOI_OFFSET_H * 3600e3);
    const midnight = Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate()) - HANOI_OFFSET_H * 3600e3;
    return {hours: (date.getTime() - midnight) / 3600e3, midnight};
  }

  // Sunrise and sunset in local hours, found by stepping through the day a minute at a time (-0.833° allows for refraction).
  const dayCache = new Map();
  function daylight(date, lat, lng) {
    const {midnight} = localClock(date);
    const key = `${midnight}:${lat}:${lng}`;
    if (dayCache.has(key)) return dayCache.get(key);
    let rise = null;
    let set = null;
    let prev = altitude(new Date(midnight), lat, lng);
    for (let minute = 1; minute <= 1440; minute++) {
      const alt = altitude(new Date(midnight + minute * 60e3), lat, lng);
      if (prev < -0.833 && alt >= -0.833 && rise === null) rise = minute / 60;
      if (prev >= -0.833 && alt < -0.833 && rise !== null) set = minute / 60;
      prev = alt;
    }
    const result = {rise, set};
    dayCache.set(key, result);
    return result;
  }

  // Clear-sky global horizontal irradiance (Haurwitz model), W/m².
  function clearSkyGhi(altDeg) {
    const cosZ = Math.sin(altDeg * RAD);
    return cosZ <= 0 ? 0 : 1098 * cosZ * Math.exp(-0.057 / cosZ);
  }

  // Output of a system of `kwp` with a typical 0.8 performance ratio, panels laid near flat.
  const outputKw = (altDeg, kwp) => (kwp * clearSkyGhi(altDeg) * 0.8) / 1000;

  const hhmm = (hours) => {
    if (hours === null) return '--:--';
    const total = Math.round(hours * 60);
    return `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  };

  function snapshot(date, {lat, lng}, kwp = 10) {
    const alt = altitude(date, lat, lng);
    const {hours} = localClock(date);
    const {rise, set} = daylight(date, lat, lng);
    return {altitude: alt, hours, rise, set, ghi: clearSkyGhi(alt), kw: outputKw(alt, kwp), isDay: alt > -0.833};
  }

  HS6.sun = {altitude, daylight, clearSkyGhi, outputKw, snapshot, hhmm, localClock};
})();
