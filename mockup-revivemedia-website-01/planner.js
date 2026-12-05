// Brief -> plan rules for the hero demo. Plain functions, sample data only.
window.RevivePlanner = (() => {
    const BUDGET_STEP = 50;
    const MIN_BUDGET = 1000;
    const MAX_BUDGET = 5000000;
    const DEFAULT_BUDGET = 25000;

    const MARKETS = [
        {name: "Chicago, IL", keys: ["chicago"]},
        {name: "Austin, TX", keys: ["austin"]},
        {name: "Denver, CO", keys: ["denver"]},
        {name: "Seattle, WA", keys: ["seattle"]},
        {name: "Atlanta, GA", keys: ["atlanta"]},
        {name: "Phoenix, AZ", keys: ["phoenix"]},
        {name: "Dallas, TX", keys: ["dallas"]},
        {name: "Boston, MA", keys: ["boston"]},
        {name: "Portland, OR", keys: ["portland"]},
        {name: "Nashville, TN", keys: ["nashville"]},
        {name: "Miami, FL", keys: ["miami"]},
    ];

    const VERTICALS = [
        {
            id: "auto",
            keys: ["auto", "car ", "cars", "dealer", "vehicle", "truck"],
            market: "Chicago, IL",
            mix: {tv: 45, digital: 35, audio: 20},
            audiences: [
                {label: "In-market · New & used vehicles", score: 96},
                {label: "Recent dealership visitors", score: 91},
                {label: "Lifestyle · Auto enthusiasts", score: 84},
            ],
        },
        {
            id: "grocery",
            keys: ["grocer", "grocery", "supermarket", "retail", "store", "shop"],
            market: "Austin, TX",
            mix: {digital: 50, tv: 30, audio: 20},
            audiences: [
                {label: "In-market · Grocery & household", score: 95},
                {label: "Lifestyle · Home cooks", score: 88},
                {label: "Households with children", score: 80},
            ],
        },
        {
            id: "wellness",
            keys: ["health", "clinic", "dental", "wellness", "medical", "fitness", "gym"],
            market: "Denver, CO",
            mix: {digital: 45, audio: 30, tv: 25},
            audiences: [
                {label: "In-market · Health & wellness", score: 94},
                {label: "Lifestyle · Active living", score: 87},
                {label: "Adults 35–64 near location", score: 79},
            ],
        },
        {
            id: "dining",
            keys: ["restaurant", "dining", "eater", "food", "cafe", "bar ", "pizza"],
            market: "Seattle, WA",
            mix: {digital: 55, audio: 25, tv: 20},
            audiences: [
                {label: "Lifestyle · Dining out", score: 97},
                {label: "In-market · Food & drink", score: 89},
                {label: "Event & nightlife goers", score: 82},
            ],
        },
    ];

    const GENERAL = {
        id: "general",
        market: "Chicago, IL",
        mix: {digital: 45, tv: 35, audio: 20},
        audiences: [
            {label: "In-market · Local shoppers", score: 90},
            {label: "Lifestyle · Community & events", score: 83},
            {label: "Households near location", score: 77},
        ],
    };

    const PRESETS = [
        {id: "auto", label: "Car dealership", text: "Spring sales event for a car dealership near Chicago, $42,500"},
        {id: "grocery", label: "Neighborhood grocer", text: "Summer retail boost for a neighborhood grocer in Austin, $25,000"},
        {id: "wellness", label: "Community clinic", text: "Health awareness push for a community clinic in Denver, $15,500"},
        {id: "dining", label: "Restaurant week", text: "Restaurant week buzz for local eateries in Seattle, $18,000"},
    ];

    const findByKeys = (text, list) => list.find((item) => item.keys.some((key) => text.includes(key)));

    const parseBudget = (text) => {
        const match = text.match(/\$\s?(\d[\d,]*(?:\.\d+)?)\s?([km])?/i) || text.match(/\b(\d[\d,]*(?:\.\d+)?)\s?(k)\b/i);
        if (!match) return null;
        const scale = {k: 1e3, m: 1e6}[(match[2] || "").toLowerCase()] || 1;
        const amount = Number(match[1].replace(/,/g, "")) * scale;
        if (!Number.isFinite(amount) || amount < MIN_BUDGET) return null;
        return Math.min(Math.round(amount), MAX_BUDGET);
    };

    // Round every channel down to the step, then hand the remainder to the largest one,
    // so the lines always add up to the budget exactly.
    const splitBudget = (budget, mix) => {
        const lines = Object.entries(mix).map(([channel, share]) => ({
            channel,
            share,
            amount: Math.floor((budget * share) / 100 / BUDGET_STEP) * BUDGET_STEP,
        }));
        const remainder = budget - lines.reduce((sum, line) => sum + line.amount, 0);
        const largest = lines.reduce((a, b) => (b.share > a.share ? b : a));
        return lines.map((line) => (line === largest ? {...line, amount: line.amount + remainder} : line));
    };

    const flightFor = (budget, today) => {
        const weeks = Math.max(4, Math.min(12, Math.round(budget / 6000) + 2));
        const start = new Date(today.getFullYear(), today.getMonth() + 1, 15);
        const end = new Date(start);
        end.setDate(end.getDate() + weeks * 7 - 1);
        return {start, end, weeks};
    };

    const buildPlan = (brief, today = new Date()) => {
        const text = ` ${brief.toLowerCase()} `;
        const vertical = findByKeys(text, VERTICALS) || GENERAL;
        const market = findByKeys(text, MARKETS);
        const budget = parseBudget(text) || DEFAULT_BUDGET;
        return {
            vertical: vertical.id,
            market: market ? market.name : vertical.market,
            budget,
            audiences: vertical.audiences,
            mix: splitBudget(budget, vertical.mix),
            flight: flightFor(budget, today),
        };
    };

    const presetFor = (brief) => PRESETS.find((preset) => preset.text === brief) || null;

    return {PRESETS, buildPlan, presetFor};
})();
