// A toy phrase tagger for the "your own text" option of the pipeline demo.
// It only knows a short word list. The real engine detects thousands of topics and event types;
// a production build would send the text to the Text Tagging Engine instead.
(() => {
    const MP = (window.MP = window.MP || {});

    // tone: +1 reads as good news, -1 as bad news, 0 as neither.
    const EVENTS = [
        {re: /\b(?:raises?|lifts?|hikes?|boosts?)\s+(?:its\s+)?(?:full[- ]year\s+)?(?:guidance|outlook|forecast|dividend|targets?)\b/i, label: "guidance · raise", tone: 1},
        {re: /\b(?:cuts?|lowers?|slashes|trims?)\s+(?:its\s+)?(?:full[- ]year\s+)?(?:guidance|outlook|forecast|dividend|targets?)\b/i, label: "guidance · cut", tone: -1},
        {re: /\b(?:beats?|tops?)\s+(?:estimates|expectations|forecasts)\b/i, label: "earnings · beat", tone: 1},
        {re: /\bmiss(?:es|ed)?\s+(?:estimates|expectations|forecasts)\b/i, label: "earnings · miss", tone: -1},
        {re: /\b(?:share\s+)?buybacks?\b|\brepurchases?\b/i, label: "capital return · buyback", tone: 1},
        {re: /\b(?:acquires?|acquisition|merger|takeover|buyout)\b/i, label: "m&a · deal", tone: 0},
        {re: /\b(?:lawsuit|sues|sued|litigation|class action)\b/i, label: "legal · lawsuit", tone: -1},
        {re: /\b(?:investigation|inquiry|probe|subpoena)\b/i, label: "regulatory · inquiry", tone: -1},
        {re: /\brecall(?:s|ed)?\b/i, label: "product · recall", tone: -1},
        {re: /\b(?:layoffs?|job cuts|redundancies)\b/i, label: "workforce · layoffs", tone: -1},
        {re: /\b(?:wins?\s+approval|approv(?:al|ed|es))\b/i, label: "regulatory · approval", tone: 1},
        {re: /\b(?:bankruptcy|chapter 11|insolvency|defaults?|defaulted)\b/i, label: "credit · default", tone: -1},
        {re: /\bdowngrad(?:e|es|ed)\b/i, label: "rating · downgrade", tone: -1},
        {re: /\bupgrad(?:e|es|ed)\b/i, label: "rating · upgrade", tone: 1},
        {re: /\b(?:strike|walkout)\b/i, label: "labour · strike", tone: -1},
        {re: /\b(?:outage|shutdown|halts?\s+production)\b/i, label: "operations · outage", tone: -1},
        {re: /\bshort[- ]squeeze\b|\bbuy[- ]the[- ]dip\b/i, label: "positioning · squeeze", tone: 1},
        {re: /\b(?:ipo|goes public|listing)\b/i, label: "capital markets · listing", tone: 0},
    ];

    const POSITIVE =
        /\b(?:record|rebound(?:s|ed)?|recover(?:s|y|ed)?|surg(?:e|es|ed)|soar(?:s|ed)?|rall(?:y|ies|ied)|gain(?:s|ed)?|growth|grow(?:s|ing)?|strong(?:er)?|resilient|profits?|optimis(?:m|tic)|upbeat|wins?|beats?|improv(?:e|es|ed|ing)|rises?|rose|jump(?:s|ed)?|boom(?:s|ing)?|expand(?:s|ed|ing)?|outperform(?:s|ed)?|bullish|confident|breakthrough|undervalued)\b/gi;
    const NEGATIVE =
        /\b(?:falls?|fell|slid(?:e|es)?|slump(?:s|ed)?|plung(?:e|es|ed)|drops?|dropped|loss(?:es)?|weak(?:er)?|fears?|worr(?:y|ies|ied)|concerns?|crisis|risks?|fraud|scandal|fail(?:s|ed|ures?)?|overruns?|delay(?:s|ed)?|shortages?|warn(?:s|ed|ing)?|declin(?:e|es|ed)|tumbl(?:e|es|ed)|bearish|evasive|soft(?:er|ens|ening)?|overvalued)\b/gi;
    const NEGATED = /\b(?:not|no|never|without|hardly)\s+$|n['’]t\s+$/i;

    // Capitalised words that open a sentence without naming anything.
    const LEAD_WORDS = new Set(["The", "A", "An", "It", "Its", "This", "That", "These", "Those", "After", "As", "But", "And", "Shares", "Stocks", "Analysts", "Investors", "Traders", "Why", "How", "When", "What", "In", "On", "At", "For", "From", "With", "CEO", "CFO"]);
    const ENTITY = /\$[A-Z]{1,6}\b|\b[A-Z][A-Za-z0-9&’'-]*(?:\s+[A-Z][A-Za-z0-9&’'-]*)*/g;

    const overlaps = (spans, start, end) => spans.some((s) => start < s.end && end > s.start);

    // Non-overlapping spans, sorted by position. Events claim text first, then sentiment words, then names.
    const findSpans = (text) => {
        const spans = [];
        const add = (start, end, extra) => {
            if (end > start && !overlaps(spans, start, end)) spans.push({start, end, ...extra});
        };

        EVENTS.forEach((event) => {
            const m = event.re.exec(text);
            if (m) add(m.index, m.index + m[0].length, {kind: "event", label: event.label, tone: event.tone});
        });

        [
            [POSITIVE, 1],
            [NEGATIVE, -1],
        ].forEach(([re, tone]) => {
            for (const m of text.matchAll(re)) {
                const actual = NEGATED.test(text.slice(0, m.index)) ? -tone : tone;
                add(m.index, m.index + m[0].length, {kind: actual > 0 ? "pos" : "neg", tone: actual});
            }
        });

        for (const m of text.matchAll(ENTITY)) {
            const first = m[0].split(/\s+/)[0];
            const skipped = LEAD_WORDS.has(first) ? m[0].slice(first.length).search(/\S|$/) + first.length : 0;
            const name = m[0].slice(skipped).replace(/['’]s$/, "");
            if (name.length > 1) add(m.index + skipped, m.index + skipped + name.length, {kind: "entity"});
        }

        return spans.sort((a, b) => a.start - b.start);
    };

    const score = (spans) => {
        const good = spans.filter((s) => s.tone > 0).length;
        const bad = spans.filter((s) => s.tone < 0).length;
        return good + bad === 0 ? 0 : Math.round(((good - bad) / (good + bad + 1.5)) * 100) / 100;
    };

    // The text cut into plain strings and [text, kind] pairs, the shape the pipeline samples use.
    const toParts = (text, spans) => {
        const parts = [];
        let at = 0;
        spans.forEach((span) => {
            if (span.start > at) parts.push(text.slice(at, span.start));
            parts.push([text.slice(span.start, span.end), span.kind]);
            at = span.end;
        });
        if (at < text.length) parts.push(text.slice(at));
        return parts;
    };

    const tag = (text) => {
        const spans = findSpans(text);
        const entity = spans.find((s) => s.kind === "entity");
        const event = spans.find((s) => s.kind === "event");
        return {
            parts: toParts(text, spans),
            entity: entity ? text.slice(entity.start, entity.end) : "none found",
            event: event ? event.label : "none found",
            sent: score(spans),
        };
    };

    MP.tagger = {tag};
})();
