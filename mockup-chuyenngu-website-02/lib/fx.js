// Hiệu ứng dùng chung: hiện dần khi cuộn tới và đếm số.
(() => {
    const CN = (window.CN = window.CN || {});

    const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // "1.400+" -> {pre: "", n: 1400, post: "+", dotted: true}; trả về null nếu không phải một con số đơn.
    const parseCount = (text) => {
        const m = /^(\D*)(\d[\d.]*)(\D*)$/.exec(text);
        if (!m) return null;
        return {pre: m[1], n: Number(m[2].replace(/\./g, "")), post: m[3], dotted: m[2].includes(".")};
    };
    const fmtCount = (n, dotted) => (dotted ? n.toLocaleString("de-DE") : String(n));

    const countUp = (el) => {
        const parts = parseCount(el.textContent.trim());
        if (!parts || calm()) return;
        // Năm (ví dụ 1969) chỉ chạy vài chục đơn vị cuối cho đỡ rối mắt.
        const from = parts.n > 1900 && parts.n < 2100 ? parts.n - 40 : 0;
        const started = performance.now();
        const step = (now) => {
            const k = Math.min(1, (now - started) / 1100);
            const eased = 1 - Math.pow(1 - k, 3);
            el.textContent = parts.pre + fmtCount(Math.round(from + (parts.n - from) * eased), parts.dotted) + parts.post;
            if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };

    // Theo dõi các phần tử [data-reveal] và [data-count] bên trong root. Trả về hàm dọn dẹp.
    const observe = (root) => {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    io.unobserve(el);
                    if (el.hasAttribute("data-reveal")) el.classList.add("is-in");
                    if (el.hasAttribute("data-count")) countUp(el);
                });
            },
            {rootMargin: "0px 0px -8% 0px", threshold: 0.08},
        );
        root.querySelectorAll("[data-reveal], [data-count]").forEach((el) => io.observe(el));
        return () => io.disconnect();
    };

    CN.fx = {observe, calm};
})();
