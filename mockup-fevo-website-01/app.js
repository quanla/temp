(() => {
    const D = window.FEVO;
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
    const url = (path) => (path.startsWith("http") ? path : D.site + path);
    const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const rand = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const TAU = Math.PI * 2;
    const YELLOW = "#fad105";

    // ---------- markup helpers (pure) ----------
    const dropItem = (it) => `<li><a href="${url(it.href)}"><b>${esc(it.name)}</b><span>${esc(it.line)}</span></a></li>`;
    const linkItem = (it) => `<li><a href="${url(it.href)}">${esc(it.label)}</a></li>`;

    const lineupChip = (id, label, count, pressed) =>
        `<button class="chip" type="button" data-group="${id}" aria-pressed="${pressed}">${esc(label)}<b>${count}</b></button>`;
    const lineupName = (p) => `<li data-group="${p.group}">${esc(p.name)}</li>`;

    const stub = (t) => `
        <figure class="stub stub-${t.tone}">
            <blockquote><p>${esc(t.quote)}</p></blockquote>
            <figcaption>
                <span class="stub-name">${esc(t.name)}</span>
                ${t.role ? `<span>${esc(t.role)}</span>` : ""}
                <span>${esc(t.org)}</span>
            </figcaption>
        </figure>`;

    const caseTags = (c) => `
        <span class="tag ${c.tag === "Social" ? "tag-social" : "tag-campaigns"}">${esc(c.tag)}</span>
        ${c.stat ? `<span class="tag tag-stat">${esc(c.stat)}</span>` : ""}`;
    const caseUrl = (c) => url(`/case-studies/${c.slug}`);
    const caseFeature = (c) => `
        <a href="${caseUrl(c)}">
            <span class="case-top">${caseTags(c)}<span class="tag tag-stat">Latest</span></span>
            <span class="case-main">
                <span class="case-who d">${esc(c.who)}</span>
                <span class="case-title">${esc(c.title)}</span>
                <span class="case-more">Read more ${icon("arrow")}</span>
            </span>
        </a>`;
    const caseRow = (c) => `
        <li>
            <a href="${caseUrl(c)}">
                <span class="case-who">${esc(c.who)}</span>
                <span class="case-what">
                    <span class="case-title">${esc(c.title)}</span>
                    <span class="case-meta">${caseTags(c)}</span>
                </span>
                ${icon("ne")}
            </a>
        </li>`;

    const graphSvg = ({nodes, edges}) => {
        const at = Object.fromEntries(nodes.map((n) => [n.id, n]));
        const edge = ([a, b]) => `<line class="graph-edge" x1="${at[a].x}" y1="${at[a].y}" x2="${at[b].x}" y2="${at[b].y}"/>`;
        const node = (n) => `
            ${n.root ? `<circle class="graph-ring" cx="${n.x}" cy="${n.y}" r="${n.r + 5}"/>` : ""}
            <circle class="graph-node" cx="${n.x}" cy="${n.y}" r="${n.r}"/>
            <text class="graph-id ${n.root ? "graph-id-root" : ""}" x="${n.x}" y="${n.y}">${n.id}</text>
            <text class="graph-name" x="${n.x}" y="${n.y + n.r + 13}">${esc(n.name)}</text>
            ${n.n ? `<circle class="graph-badge" cx="${n.x + n.r * 0.78}" cy="${n.y - n.r * 0.78}" r="7"/><text class="graph-badge-n" x="${n.x + n.r * 0.78}" y="${n.y - n.r * 0.78}">${n.n}</text>` : ""}`;
        return `<svg viewBox="0 0 440 290" aria-hidden="true">${edges.map(edge).join("")}${nodes.map(node).join("")}</svg>`;
    };

    // Small venue map for the checkout screen: rings of seats around a diamond.
    const seatMapSvg = () => {
        const dots = [];
        for (let ring = 0; ring < 5; ring++) {
            const r = 30 + ring * 8.5;
            const n = 15 + ring * 5;
            for (let i = 0; i < n; i++) {
                const a = -Math.PI / 2 + (i / (n - 1) - 0.5) * 1.72 * Math.PI;
                const priced = (i * 7 + ring * 3) % 11 === 0;
                dots.push(`<circle cx="${(100 + r * Math.cos(a)).toFixed(1)}" cy="${(66 + r * 0.8 * Math.sin(a)).toFixed(1)}" r="${priced ? 3 : 2.2}" fill="${priced ? "#00a96b" : "#3f6fe8"}" opacity="${priced ? 1 : 0.5}"/>`);
            }
        }
        return `<svg viewBox="0 0 200 122" aria-hidden="true"><rect x="86" y="52" width="28" height="28" rx="3" transform="rotate(45 100 66)" fill="#2f8f46"/>${dots.join("")}</svg>`;
    };

    const statusBar = `<div class="scr-status"><span>9:41</span><i></i><span class="scr-sig"><b></b><b></b><b></b></span></div>`;
    const eventPill = `<div class="scr-event"><span class="scr-crest">FR</span><div><b>FEVO Rockets vs. Moonville</b><span>Sat, Jan 24 at 7pm</span></div>${icon("cart")}</div>`;
    const screens = {
        buy: () => `
            <div class="scr scr-buy">${statusBar}${eventPill}
                <div class="scr-chips"><span class="is-on">2 Tickets</span><span>Price</span><span>Accessible</span></div>
                <div class="scr-map">${seatMapSvg()}</div>
                <div class="scr-card">
                    <div class="scr-photo"></div>
                    <div class="scr-line"><span>Section 104</span><span>$109.38</span></div>
                    <div class="scr-tags"><span>Accessible</span><span>Rows 1-8</span><span>82 seats left</span><span>Food &amp; Beverage Package</span></div>
                </div>
                <div class="scr-cta"><span>Check out</span><b>$218.76</b></div>
                <div class="scr-url">${icon("lock")}gofevo.com</div>
            </div>`,
        share: () => `
            <div class="scr scr-share">${statusBar}
                <div class="scr-thread"><span class="av-stack"><span class="av">AS</span><span class="av">SC</span><span class="av">PP</span><span class="av">MM</span></span><span>The Squad</span></div>
                <div class="msg msg-me">Rockets vs. Moonville on Saturday. Who's in?</div>
                <div class="msg msg-me msg-link"><div class="msg-art">Rockets vs.<br>Moonville</div><b>Join my group</b><span>gofevo.com</span></div>
                <div class="msg msg-them"><i>Alonzo</i>I'm in. Grabbing two.</div>
                <div class="msg msg-them"><i>Samantha</i>Got mine! Sending it to Priya.</div>
                <div class="msg-note">4 friends joined your group</div>
                <div class="scr-compose">${icon("plus")}<span>Text Message</span></div>
            </div>`,
        earn: () => `
            <div class="scr scr-earn">${statusBar}${eventPill}
                <div class="scr-tabs"><span class="is-on">Rewards</span><span>Who's Going</span></div>
                <div class="reward is-done">${icon("check")}<div><b>Free drink voucher</b><span>Unlocked with 2 friends</span></div></div>
                <div class="reward is-now">${icon("gift")}<div><b>Team scarf</b><span>3 of 4 friends joined</span></div><span class="reward-bar"><i></i></span></div>
                <div class="reward is-locked">${icon("lock")}<div><b>Seat upgrade</b><span>Invite 6 friends</span></div></div>
                <div class="scr-seg"><span>My Network</span><span class="is-on">Leaderboard</span></div>
                <ol class="scr-board"><li><b>1</b><span>The Squad</span><i>12 tickets</i></li><li><b>2</b><span>Section 104 Regulars</span><i>9 tickets</i></li></ol>
                <div class="scr-cta"><span>Invite a friend</span>${icon("plus")}</div>
            </div>`,
        together: () => `
            <div class="scr scr-together">${statusBar}${eventPill}
                <div class="scr-tabs"><span>Rewards</span><span class="is-on">Who's Going</span></div>
                <div class="scr-seg"><span class="is-on">My Network</span><span>Leaderboard</span></div>
                <p class="scr-note">Invite friends. Grow your network. Compound the fun.</p>
                <p class="scr-crown">${icon("crown")}Inner Circle</p>
                <div class="scr-bubbles"><span class="b-1">RO</span><span class="b-2">AS</span><span class="b-3">MM</span><span class="b-4">SC</span><span class="b-5">PP</span><span class="b-6">LD</span></div>
                <div class="scr-seats"><b>Section 104 · Row 8</b><span>Seats 11–16, all together</span><i>6 going</i></div>
            </div>`,
    };

    // ---------- seat map: one buyer becomes a group ----------
    // Seats are laid out on half-ellipses around a pitch. A group starts at one seat, then
    // nearby seats fill in waves: friends first, then friends of friends.
    const createBowl = (wrap, canvas, {onUserGroup}) => {
        const ctx = canvas.getContext("2d");
        let W = 0, H = 0, dpr = 1, gap = 20, cell = 40;
        let seats = [], hash = new Map(), layer = null;
        let events = [], links = [], taken = 0, autoSeats = 0, userSeeds = [];
        let hover = null, clearAt = 0, nextAuto = 0, raf = 0, onScreen = true, autoMinX = 0;

        const key = (cx, cy) => `${cx},${cy}`;
        const near = (x, y, radius) => {
            const out = [];
            const span = Math.ceil(radius / cell);
            const cx = Math.floor(x / cell), cy = Math.floor(y / cell);
            for (let i = -span; i <= span; i++) {
                for (let j = -span; j <= span; j++) {
                    const bucket = hash.get(key(cx + i, cy + j));
                    if (!bucket) continue;
                    bucket.forEach((s) => {
                        const d = Math.hypot(s.x - x, s.y - y);
                        if (d <= radius) out.push({s, d});
                    });
                }
            }
            return out.sort((a, b) => a.d - b.d);
        };

        const layout = () => {
            const rect = wrap.getBoundingClientRect();
            W = Math.max(1, Math.round(rect.width));
            H = Math.max(1, Math.round(rect.height));
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = W * dpr;
            canvas.height = H * dpr;

            // Full-bleed behind the copy on wide screens, a centred block otherwise.
            const offset = getComputedStyle(wrap).position === "absolute";
            gap = offset ? clamp(W / 66, 16, 23) : clamp(W / 30, 11.5, 19);
            cell = gap * 2;
            const cx = offset ? W * 0.72 : W * 0.5;
            const cy = H + gap * 1.5;
            const squash = offset ? 0.78 : 0.82;
            const sectionArc = Math.PI / (offset ? 9 : 7);
            const reach = Math.hypot(Math.max(cx, W - cx), cy / squash) + gap;
            // Behind the copy the map stays quiet: no seats under the header, and groups form on the open side.
            const top = offset ? parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-h")) + 8 : -4;
            autoMinX = offset ? W * 0.52 : 0;

            seats = [];
            hash = new Map();
            for (let row = 0, r = gap * (offset ? 10 : 4.5); r < reach; row++, r += gap * 1.08) {
                if (row === 7) r += gap * 1.1; // walkway between the lower and upper bowl
                const n = Math.floor((Math.PI * r * Math.sqrt((1 + squash * squash) / 2)) / gap);
                const aisle = (gap * 1.2) / r;
                for (let i = 0; i < n; i++) {
                    const t = Math.PI * ((i + (row % 2 ? 0.5 : 0)) / n);
                    const inSection = t % sectionArc;
                    if (inSection < aisle || sectionArc - inSection < aisle) continue;
                    const x = cx - r * Math.cos(t);
                    const y = cy - r * squash * Math.sin(t);
                    if (x < -4 || x > W + 4 || y < top || y > H + 4) continue;
                    const seat = {x, y, row, on: false, taken: false, at: 0};
                    seats.push(seat);
                    const k = key(Math.floor(x / cell), Math.floor(y / cell));
                    if (!hash.has(k)) hash.set(k, []);
                    hash.get(k).push(seat);
                }
            }

            autoSeats = seats.filter((s) => s.x >= autoMinX).length;

            layer = document.createElement("canvas");
            layer.width = canvas.width;
            layer.height = canvas.height;
            const lctx = layer.getContext("2d");
            lctx.scale(dpr, dpr);
            lctx.fillStyle = "rgba(255,255,255,.25)";
            lctx.beginPath();
            seats.forEach((s) => {
                lctx.moveTo(s.x + gap * 0.11, s.y);
                lctx.arc(s.x, s.y, gap * 0.11, 0, TAU);
            });
            lctx.fill();

            events = [];
            links = [];
            userSeeds = [];
            taken = 0;
            clearAt = 0;
            hover = null;
        };

        // Decide who joins and when. Friends sit together, so nearby seats in the same row win.
        const plan = (seed, {size, direct, instant}, now) => {
            const group = {direct: 0, indirect: 0, pending: 0};
            const first = {seat: seed, parent: null, depth: 0, at: now, group, instant};
            const out = [first];
            seed.taken = true;
            let level = [first];
            for (let depth = 1; depth <= 3 && out.length < size; depth++) {
                const next = [];
                level.forEach((p) => {
                    const want = Math.min(depth === 1 ? direct : rand(0, 3), size - out.length);
                    if (want <= 0) return;
                    near(p.seat.x, p.seat.y, gap * 3.4)
                        .filter(({s}) => !s.taken)
                        .map(({s, d}) => ({s, score: d + (s.row === p.seat.row ? 0 : gap * 0.7) + Math.random() * gap}))
                        .sort((a, b) => a.score - b.score)
                        .slice(0, want)
                        .forEach(({s}, i) => {
                            s.taken = true;
                            const ev = {seat: s, parent: p.seat, depth, at: instant ? now : p.at + 380 + i * 190 + Math.random() * 170, group, instant};
                            out.push(ev);
                            next.push(ev);
                        });
                });
                level = next;
            }
            group.pending = out.length;
            return out;
        };

        const start = (seed, {user = false, instant = false} = {}) => {
            if (!seed || seed.taken) return;
            const now = performance.now();
            const size = user ? rand(18, 26) : rand(3, 15);
            const planned = plan(seed, {size, direct: user ? 6 : rand(2, 5), instant}, now);
            planned[0].group.user = user;
            taken += planned.length;
            events.push(...planned);
            if (user) userSeeds.push(seed);
        };

        const settle = (now) => {
            const due = events.filter((e) => e.at <= now);
            if (!due.length) return;
            events = events.filter((e) => e.at > now);
            due.forEach((e) => {
                e.seat.on = true;
                e.seat.at = e.instant ? -1e6 : now;
                if (e.parent && !e.instant) links.push({a: e.parent, b: e.seat, at: now});
                if (e.depth === 1) e.group.direct++;
                if (e.depth > 1) e.group.indirect++;
                e.group.pending--;
                if (e.group.user) onUserGroup(e.group);
            });
        };

        // Share of the seats on the side where groups form that are already spoken for.
        const fillRatio = () => taken / Math.max(1, autoSeats);
        const emptySeat = () => {
            const free = seats.filter((s) => !s.taken && s.x >= autoMinX);
            return free.length ? free[rand(0, free.length - 1)] : null;
        };

        const prefill = (ratio) => {
            for (let guard = 0; guard < 500 && fillRatio() < ratio; guard++) start(emptySeat(), {instant: true});
            settle(performance.now());
        };

        const reset = () => {
            seats.forEach((s) => { s.on = false; s.taken = false; });
            events = [];
            links = [];
            userSeeds = [];
            taken = 0;
            clearAt = 0;
            prefill(0.14);
        };

        const draw = (now) => {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, W, H);
            ctx.drawImage(layer, 0, 0, W, H);
            const fade = clearAt && now > clearAt ? Math.max(0, 1 - (now - clearAt) / 1400) : 1;
            const rOn = gap * 0.2;

            links = links.filter((l) => now - l.at < 900);
            ctx.lineWidth = 1.2;
            links.forEach((l) => {
                ctx.strokeStyle = `rgba(250,209,5,${(1 - (now - l.at) / 900) * 0.8 * fade})`;
                ctx.beginPath();
                ctx.moveTo(l.a.x, l.a.y);
                ctx.lineTo(l.b.x, l.b.y);
                ctx.stroke();
            });

            const fresh = [];
            ctx.globalAlpha = fade;
            ctx.fillStyle = YELLOW;
            ctx.beginPath();
            seats.forEach((s) => {
                if (!s.on) return;
                if (now - s.at < 460) fresh.push(s);
                ctx.moveTo(s.x + rOn, s.y);
                ctx.arc(s.x, s.y, rOn, 0, TAU);
            });
            ctx.fill();
            fresh.forEach((s) => {
                const k = (now - s.at) / 460;
                ctx.globalAlpha = fade * 0.4 * (1 - k);
                ctx.beginPath();
                ctx.arc(s.x, s.y, rOn * (1.4 + 3 * k), 0, TAU);
                ctx.fill();
            });

            ctx.globalAlpha = fade;
            ctx.lineWidth = 1.6;
            ctx.strokeStyle = "#fff";
            userSeeds.forEach((s) => {
                ctx.beginPath();
                ctx.arc(s.x, s.y, rOn + 4, 0, TAU);
                ctx.stroke();
            });
            if (hover && !hover.taken) {
                ctx.globalAlpha = 0.8;
                ctx.beginPath();
                ctx.arc(hover.x, hover.y, rOn + 3, 0, TAU);
                ctx.stroke();
            }
            ctx.globalAlpha = 1;
        };

        const tick = (now) => {
            raf = 0;
            settle(now);
            if (clearAt) {
                if (now > clearAt + 1400) reset();
            } else if (now >= nextAuto) {
                nextAuto = now + rand(900, 2100);
                if (fillRatio() > 0.62 && !events.length) clearAt = now + 1500;
                else start(emptySeat());
            }
            draw(now);
            run();
        };
        const run = () => {
            if (!raf && onScreen && !document.hidden && !reduceMotion.matches) raf = requestAnimationFrame(tick);
        };
        // Without motion there is no loop: settle everything at once and paint a still frame.
        const paintStill = () => {
            events.forEach((e) => { e.at = 0; e.instant = true; });
            settle(performance.now());
            draw(performance.now());
        };

        const rebuild = () => {
            layout();
            prefill(reduceMotion.matches ? 0.4 : 0.14);
            if (reduceMotion.matches) paintStill();
            else run();
        };

        const startUser = (seat) => {
            const target = seat && !seat.taken ? seat : emptySeat();
            if (!target) return;
            if (clearAt) reset();
            start(target, {user: true});
            if (reduceMotion.matches) paintStill();
            else run();
        };
        const seatAt = (e) => {
            const rect = canvas.getBoundingClientRect();
            const hit = near(e.clientX - rect.left, e.clientY - rect.top, gap * 2.4).find(({s}) => !s.taken);
            return hit ? hit.s : null;
        };

        canvas.addEventListener("click", (e) => startUser(seatAt(e)));
        canvas.addEventListener("pointermove", (e) => { hover = e.pointerType === "mouse" ? seatAt(e) : null; });
        canvas.addEventListener("pointerleave", () => { hover = null; });
        document.addEventListener("visibilitychange", run);
        new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; run(); }).observe(wrap);
        let resizeRaf = 0;
        new ResizeObserver(() => {
            cancelAnimationFrame(resizeRaf);
            resizeRaf = requestAnimationFrame(() => {
                const rect = wrap.getBoundingClientRect();
                if (Math.round(rect.width) !== W || Math.round(rect.height) !== H) rebuild();
            });
        }).observe(wrap);

        rebuild();
        return {startRandom: () => startUser(null)};
    };

    // ---------- page wiring ----------
    const initContent = () => {
        $("[data-products]").innerHTML = D.products.map(dropItem).join("");
        $("[data-solutions]").innerHTML = D.solutions.map(dropItem).join("");
        $("[data-sheet-links]").innerHTML = D.explore.map(linkItem).join("");
        $("[data-explore]").innerHTML = D.explore.map(linkItem).join("");
        $("[data-legal]").innerHTML = D.legal.map(linkItem).join("");
        $("[data-voices]").innerHTML = D.testimonials.map(stub).join("");
        $("[data-case-feature]").innerHTML = caseFeature(D.cases[0]);
        $("[data-case-list]").innerHTML = D.cases.slice(1).map(caseRow).join("");
        $("[data-graph]").innerHTML = graphSvg(D.graph);
        $$("[data-screen]").forEach((el) => { el.innerHTML = screens[el.dataset.screen](); });
    };

    const initHeader = () => {
        const bar = $("[data-bar]");
        const burger = $("[data-burger]");
        const sheet = $("#sheet");
        const drops = $$("[data-drop]");

        const setDrop = (drop, open) => {
            $(".nav-link", drop).setAttribute("aria-expanded", String(open));
            $(".drop", drop).hidden = !open;
        };
        const closeDrops = (except) => drops.forEach((d) => { if (d !== except) setDrop(d, false); });
        const setSheet = (open) => {
            sheet.hidden = !open;
            burger.setAttribute("aria-expanded", String(open));
            $("use", burger).setAttribute("href", open ? "#i-x" : "#i-menu");
            $("span", burger).textContent = open ? "Close" : "Menu";
            document.body.classList.toggle("is-locked", open);
            syncBar();
        };
        const syncBar = () => bar.classList.toggle("is-solid", window.scrollY > 24 || !sheet.hidden);

        drops.forEach((drop) => {
            $(".nav-link", drop).addEventListener("click", () => {
                const open = $(".nav-link", drop).getAttribute("aria-expanded") !== "true";
                closeDrops(drop);
                setDrop(drop, open);
            });
        });
        document.addEventListener("click", (e) => { if (!e.target.closest("[data-drop]")) closeDrops(); });
        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape") return;
            closeDrops();
            if (!sheet.hidden) setSheet(false);
        });
        burger.addEventListener("click", () => setSheet(sheet.hidden));
        sheet.addEventListener("click", (e) => { if (e.target.closest("a")) setSheet(false); });
        matchMedia("(min-width: 940px)").addEventListener("change", (e) => { if (e.matches) setSheet(false); });
        window.addEventListener("scroll", syncBar, {passive: true});
        syncBar();
    };

    const initHero = () => {
        const direct = $('[data-hud="direct"]');
        const indirect = $('[data-hud="indirect"]');
        const bowl = createBowl($("[data-bowl]"), $("[data-bowl] canvas"), {
            onUserGroup: (group) => {
                direct.textContent = group.direct;
                indirect.textContent = group.indirect;
            },
        });
        $("[data-hud-start]").addEventListener("click", bowl.startRandom);
    };

    const initStats = () => {
        const nums = $$("[data-count]");
        if (reduceMotion.matches) return;
        const show = (el, v) => { el.textContent = `${el.dataset.prefix || ""}${v}${el.dataset.suffix || ""}`; };
        const countUp = (el) => {
            const to = Number(el.dataset.count);
            const t0 = performance.now();
            const step = (now) => {
                const k = Math.min(1, (now - t0) / 1100);
                show(el, Math.round(to * (1 - Math.pow(1 - k, 3))));
                if (k < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        };
        const io = new IntersectionObserver((entries) => {
            entries.filter((e) => e.isIntersecting).forEach((e) => {
                io.unobserve(e.target);
                countUp(e.target);
            });
        }, {threshold: 0.6});
        nums.forEach((el) => { show(el, 0); io.observe(el); });
    };

    const initLineup = () => {
        const wall = $("[data-lineup]");
        const filter = $("[data-lineup-filter]");
        const countOf = (id) => D.partners.filter((p) => p.group === id).length;
        wall.innerHTML = D.partners.map(lineupName).join("");
        filter.innerHTML = lineupChip("all", "All", D.partners.length, true)
            + D.partnerGroups.map((g) => lineupChip(g.id, g.label, countOf(g.id), false)).join("");

        filter.addEventListener("click", (e) => {
            const chip = e.target.closest(".chip");
            if (!chip) return;
            const group = chip.dataset.group;
            $$(".chip", filter).forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
            wall.classList.toggle("is-filtered", group !== "all");
            $$("li", wall).forEach((li) => li.classList.toggle("is-hit", li.dataset.group === group));
        });
    };

    const initFlow = () => {
        const flow = $("[data-flow]");
        const steps = $$("[data-flow-step]", flow);
        const typed = $("[data-type]", flow);
        const counter = $("[data-type-count]", flow);
        const wide = matchMedia("(min-width: 940px)");
        let userDriven = false, inView = false, typing = 0;

        const typeTitle = () => {
            const text = typed.dataset.type;
            clearInterval(typing);
            if (reduceMotion.matches) return;
            let i = 0;
            const paint = () => {
                typed.textContent = text.slice(0, i);
                counter.textContent = `${i}/40`;
            };
            paint();
            typing = setInterval(() => {
                i++;
                paint();
                if (i >= text.length) clearInterval(typing);
            }, 55);
        };
        const setActive = (index) => {
            steps.forEach((step, i) => {
                step.classList.toggle("is-active", i === index);
                $(".flow-tab", step).setAttribute("aria-expanded", String(i === index));
            });
            if (index === 0) typeTitle();
        };
        const syncAuto = () => flow.classList.toggle("is-auto", inView && !userDriven && wide.matches && !reduceMotion.matches);

        steps.forEach((step, i) => {
            $(".flow-tab", step).addEventListener("click", () => {
                userDriven = true;
                syncAuto();
                setActive(i);
            });
        });
        // The progress bar on the active tab is the timer: when it fills, move on.
        flow.addEventListener("animationend", (e) => {
            if (e.animationName !== "flow-fill" || !flow.classList.contains("is-auto")) return;
            setActive((steps.findIndex((s) => s.classList.contains("is-active")) + 1) % steps.length);
        });
        new IntersectionObserver(([entry]) => {
            const entered = entry.isIntersecting && !inView;
            inView = entry.isIntersecting;
            syncAuto();
            if (entered && steps[0].classList.contains("is-active")) typeTitle();
        }, {threshold: 0.3}).observe(flow);
        wide.addEventListener("change", syncAuto);
    };

    const initFans = () => {
        const root = $("[data-fans]");
        const steps = $$("[data-fan-step]", root);
        const stageScreens = $$("[data-fan-phone] > .phone-screen", root);
        const setStep = (index) => {
            root.dataset.step = index;
            steps.forEach((s, i) => s.classList.toggle("is-active", i === index));
            stageScreens.forEach((s, i) => s.classList.toggle("is-active", i === index));
        };
        // A step is current while it crosses the middle of the viewport.
        const io = new IntersectionObserver((entries) => {
            entries.filter((e) => e.isIntersecting).forEach((e) => setStep(steps.indexOf(e.target)));
        }, {rootMargin: "-50% 0px -50% 0px"});
        steps.forEach((s) => io.observe(s));
    };

    initContent();
    initHeader();
    initHero();
    initStats();
    initLineup();
    initFlow();
    initFans();
})();
