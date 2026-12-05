// The visitor's race clock. The hero fires the start gun after its countdown; the contact form stops the clock
// when the visitor "finishes". Subscribers get the elapsed milliseconds once a second while it runs.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {pad2} = HS6.util;
  const DISTANCE_KM = 42.195;

  let startedAt = 0;
  let stoppedAt = 0;
  let timer = 0;
  const subscribers = new Set();

  const elapsed = () => (!startedAt ? 0 : (stoppedAt || performance.now()) - startedAt);
  const emit = () => {
    const ms = elapsed();
    for (const fn of subscribers) fn(ms);
  };

  function start() {
    if (startedAt) return;
    startedAt = performance.now();
    timer = setInterval(emit, 1000);
    emit();
  }

  function stop() {
    if (!startedAt) start();
    if (!stoppedAt) {
      stoppedAt = performance.now();
      clearInterval(timer);
      emit();
    }
    return elapsed();
  }

  const subscribe = (fn) => {
    subscribers.add(fn);
    fn(elapsed());
    return () => subscribers.delete(fn);
  };

  const format = (ms) => {
    const s = Math.floor(ms / 1000);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return h ? `${h}:${pad2(m)}:${pad2(s % 60)}` : `${pad2(m)}:${pad2(s % 60)}`;
  };

  // Minutes and seconds per km over the full marathon distance.
  const pace = (ms) => {
    const perKm = Math.round(ms / 1000 / DISTANCE_KM);
    return `${Math.floor(perKm / 60)}:${pad2(perKm % 60)}`;
  };

  HS6.race = {start, stop, elapsed, subscribe, format, pace, DISTANCE_KM, isFinished: () => Boolean(stoppedAt)};
})();
