// Content for the MarketPsych redesign mockup. Facts, names and numbers come from
// marketpsych.com; body copy is condensed. Feed headlines are fictional.
window.MP = {
    site: "https://www.marketpsych.com",

    links: {
        demo: "/contact-us",
        app: "/app",
    },

    // "Days tracked" on the live site equals the days elapsed since this date.
    trackingSince: "1998-01-01",

    process: [
        {n: "01", title: "Information", text: "News, social media, filings, transcripts and more", panel: "sources", note: "Where the text comes from", foot: "Web pages, feeds, APIs, PDFs and scanned print share one pipeline."},
        {n: "02", title: "AI & NLP", text: "Analysed, classified and quantified in real time", panel: "nlp", note: "MarketPsych Text Analytics · phrase-level, real time", foot: "Every phrase is read, typed and scored as it arrives."},
        {n: "03", title: "Intelligence", text: "Sentiment, themes, events and narratives", panel: "intel", note: "What the text becomes", foot: "Scores come out ready for research and for production."},
        {n: "04", title: "Action", text: "Research, alpha generation, monitoring and risk", panel: "action", note: "Where the signal lands", foot: "From the research desk to your own infrastructure."},
    ],

    sources: {
        reuters: [
            {ts: "09:31:05.149", kind: "News"},
            {ts: "09:31:04.796", kind: "PR"},
            {ts: "09:31:04.597", kind: "News"},
            {ts: "09:31:04.535", kind: "News"},
            {ts: "09:31:04.159", kind: "News"},
        ],
        speakers: ["mgmt", "analyst"],
        filings: ["10-K", "8-K", "20-F"],
    },

    nlp: {
        steps: [
            "De-spam + bot detection",
            "Entities, topics, sentiment",
            "Structured extraction",
            "Event clustering",
        ],
        sample: {
            src: "reuters",
            ts: "09:31:05.149",
            parts: [
                ["Kestrel Copper", "entity"],
                " ",
                ["lifts its full-year outlook", "event"],
                " as ",
                ["Andean output rebounds", "pos"],
                ", though ",
                ["smelting costs keep rising", "neg"],
            ],
            record: [
                ["entity", "Kestrel Copper"],
                ["event", "guidance · raise"],
                ["src", "reuters"],
                ["sent", "+0.34"],
                ["ts", "09:31:05.149"],
            ],
        },
    },

    clusters: [
        {label: "copper supply", n: 214, x: 150, y: 96, tone: "a"},
        {label: "EU demand", n: 96, x: 392, y: 84, tone: "b"},
        {label: "refinery outage", n: 131, x: 318, y: 214, tone: "c"},
        {label: "bank inquiry", n: 58, x: 112, y: 232, tone: "d"},
    ],

    outputs: [
        {id: "forecast", title: "Forecast signals", sub: "decile spread"},
        {id: "surveillance", title: "Media surveillance", sub: "regulators", chips: ["US", "UK", "EU", "JP", "CN"]},
        {id: "mcp", title: "MCP research", sub: "fundamental analysts"},
        {id: "jupyter", title: "Jupyter notebooks", sub: "Python", code: 'mp.sentiment(asset, freq="1h").plot()'},
        {id: "research", title: "Research data", sub: "universities"},
        {id: "onprem", title: "On-prem analytics", sub: "your infrastructure"},
    ],

    // Hero feed. Every company here is invented.
    feed: [
        {src: "reuters", score: 0.34, parts: [["Kestrel Copper", "entity"], " ", ["lifts its full-year outlook", "event"], " as ", ["Andean output rebounds", "pos"], ", though ", ["smelting costs keep rising", "neg"]]},
        {src: "press release", score: 0.71, parts: [["Halden Semiconductor", "entity"], " ", ["announces a $2bn buyback", "event"], " after ", ["record data-center orders", "pos"]]},
        {src: "transcript", score: -0.21, parts: [["Aurelia Bank", "entity"], " CFO sees ", ["loan-loss provisions rising", "neg"], " through H1 while ", ["margins stay resilient", "pos"]]},
        {src: "8-K filing", score: -0.58, parts: [["Castell Energy", "entity"], " discloses a ", ["regulatory inquiry", "event"], " into ", ["decommissioning cost overruns", "neg"]]},
        {src: "social", score: 0.46, parts: [["$ORSA", "entity"], " holders push ", ["buy-the-dip calls", "event"], " as ", ["short interest hits a two-year high", "pos"]]},
        {src: "reuters", score: -0.44, parts: [["Wheat futures", "entity"], " slide as ", ["export curbs are lifted", "event"], " and ", ["demand forecasts soften", "neg"]]},
        {src: "social", score: -0.63, parts: [["Kessler Motors", "entity"], " owners report ", ["charging failures", "neg"], " after an ", ["over-the-air update", "event"]]},
        {src: "press release", score: 0.66, parts: [["Meridian Health", "entity"], " ", ["wins approval", "event"], " for its ", ["once-weekly therapy", "pos"], " in a second market"]},
        {src: "transcript", score: -0.37, parts: [["Tessel Logistics", "entity"], " management ", ["evasive on freight volumes", "neg"], " during ", ["analyst Q&A", "event"]]},
    ],

    solutions: [
        {
            id: "thematic",
            label: "Thematic Investing",
            title: "Rapid Thematic Basket Creation",
            text: "How we build tailored thematic portfolios straight from unstructured text sources.",
            href: "/solutions/thematic-investing",
        },
        {
            id: "nlp",
            label: "NLP as a Service",
            title: "Tagging as a Service for Financial Text",
            text: "Point-in-time entity recognition, financial taxonomy labelling and sentiment analysis, built for AI and quant pipelines.",
            href: "/solutions/financial-document-tagging-and-analytics",
        },
        {
            id: "commodities",
            label: "Commodities Alpha",
            title: "Alpha Generation for Global Macro",
            text: "How the largest funds in the world trade commodities markets against global macro events.",
            href: "/solutions/commodities",
        },
        {
            id: "equities",
            label: "Equities Alpha",
            title: "Real-Time Sentiment for Stock Selection",
            text: "Exogenous information for equity investing, drawn from social media, transcripts, press releases and news.",
            href: "/solutions/equities-alpha-generation",
        },
        {
            id: "risk",
            label: "Risk Management",
            title: "Emerging Risk Monitoring",
            text: "Watch the online information flow for market, supply-chain, credit and regulatory risks.",
            href: "/solutions/equities-risk-management",
        },
        {
            id: "reputation",
            label: "Reputational Intelligence",
            title: "Financial Crime & Its Precursors",
            text: "How regulators monitor social media platforms and job-review sites for financial crime and its early signs.",
            href: "/solutions/esg-reputation-intelligence",
        },
    ],

    products: [
        {
            id: "ma",
            family: "LSEG MarketPsych",
            name: "Analytics",
            short: "MarketPsych Analytics",
            text: "Global, real-time news and social media delivered as structured data for equities, macro and crypto assets. Trusted by institutions in 25+ countries.",
            chips: ["Equities", "Macro", "Crypto", "Real time"],
            cta: "Explore MarketPsych Analytics",
            href: "/ma4/intro",
        },
        {
            id: "esg",
            family: "LSEG MarketPsych",
            name: "ESG Analytics",
            short: "ESG Analytics",
            text: "ESG themes, sentiment and controversies, analysed to surface emerging risks across companies and countries.",
            chips: ["Companies", "Countries", "Controversies"],
            cta: "Explore ESG Analytics",
            href: "/esg4/intro",
        },
        {
            id: "transcripts",
            family: "LSEG MarketPsych",
            name: "Transcript Analytics",
            short: "Transcript Analytics",
            text: "Earnings call transcripts, structured for AI, quant and fundamental pipelines.",
            chips: ["AI", "Quant", "Fundamental"],
            cta: "Explore Transcript Analytics",
            href: "/transcripts/intro",
        },
        {
            id: "engine",
            family: "LSEG MarketPsych",
            name: "Text Tagging Engine",
            short: "Text Tagging Engine",
            text: "On-prem NLP tagging for quant and AI teams working with proprietary text feeds.",
            chips: ["On-prem", "Proprietary text"],
            cta: "Explore Text Tagging Engine",
            href: "/engine/intro",
        },
        {
            id: "mms",
            family: "StarMine MarketPsych",
            name: "Media Sentiment Model",
            short: "StarMine MMS",
            text: "Signals for stock selection, orthogonal to traditional quant factors.",
            chips: ["Stock selection", "Orthogonal factor"],
            cta: "Explore StarMine MMS",
            href: "/mms/intro",
        },
    ],

    capabilities: [
        {
            label: "Coverage",
            title: "We read the world’s financial text.",
            text: "The most relevant global news and social media, chosen from a pool of 300,000 sources, alongside brokerage research, filings, job listings, patents, press releases and transcripts.",
            foot: "Web pages, feeds, APIs, PDFs and scanned print all pass through one pipeline.",
            stats: [
                {live: "daysTracked", value: 10562, label: "Days tracked"},
                {value: 13, suffix: "B", label: "Articles processed"},
                {value: 130, suffix: "+", label: "Countries"},
                {value: 28, label: "Languages"},
            ],
        },
        {
            label: "Knowledge",
            title: "We know who is who.",
            text: "Curated dictionaries map aliases to unique identifiers for every major tradable asset, public company, person and place. An AI layer types every entity it finds.",
            foot: "Every entity resolves point in time, as it stood on the day, so history carries no look-ahead.",
            stats: [
                {value: 155, suffix: "K+", label: "Mapped to unique IDs"},
                {value: 2.8, decimals: 1, suffix: "M", label: "Aliases and tickers"},
                {value: 260, suffix: "+", label: "Added weekly"},
            ],
        },
        {
            label: "Analytics",
            title: "We turn text into numbers.",
            text: "Everything read and mapped comes out as scores, ready for research and for production.",
            foot: "Rule-based matching coupled with AI-based topic modelling.",
            stats: [
                {value: 8000, suffix: "+", label: "Topics detected"},
                {value: 4000, suffix: "+", label: "Event types detected"},
                {value: 500, suffix: "+", label: "Scores published"},
            ],
        },
        {
            label: "Infrastructure",
            title: "We run it ourselves.",
            text: "Everything runs on our own servers and GPUs.",
            foot: "Pipelines run in multiple data centers and alongside the cloud for resiliency.",
            stats: [
                {value: 1776, label: "CPU cores"},
                {value: 18.5, decimals: 1, suffix: "TB", label: "RAM"},
                {value: 1.76, decimals: 2, suffix: "TB", label: "VRAM"},
                {value: 889, suffix: "TB", label: "Storage"},
            ],
        },
    ],

    // Reported remarks, condensed. Swap in the exact published wording at build time.
    voices: [
        {
            kind: "Research finding",
            who: "Deutsche Bank",
            role: "“Catching the Sentiment Waves”, QuantCraft Series",
            text: "Finds that predictability is strong on aggregate in fixed income, commodities and FX, and improves as the smoothing window grows. In equities, MarketPsych sentiment scores show higher predictive power, with strong statistical significance at horizons beyond two weeks.",
        },
        {
            kind: "Client view",
            who: "Dr. Yifeng Shi",
            role: "Executive Director of Quantitative Analysis, Standard Chartered Bank",
            text: "Describes the sentiment factor data as both innovative and practical: it turns qualitative insight into quantifiable features, moving models from purely numerical inputs to emotion-driven dimensions. His verdict: a game-changer.",
        },
    ],

    posts: [
        {
            date: "2026-10-29",
            latest: true,
            figure: ["Share price", "BTD + short-squeeze references", "Social sentiment"],
            title: "Social Media Activity During Core Weave’s Short Squeeze Week",
            text: "A three-panel view of October 26–27: the share price, the pre-market burst of buy-the-dip and short-squeeze references, and social sentiment trending higher. Commentators calling the stock undervalued hit critical mass, and it rallied for three days.",
            href: "/blog/coreweave-price-social-media",
        },
        {
            date: "2026-10-23",
            title: "Ranking Stocks on a Year of News and Social Media Sentiment",
            text: "Companies with higher media sentiment over the prior 12 months outperform over the next three years, and the spread widens with more history. Tested on point-in-time Russell 3000 constituents back to 2006.",
            href: "/blog/stocks-year-news-social-sentiment",
        },
        {
            date: "2026-09-29",
            title: "FTSE MarketPsych Thematic Index Series",
            text: "A new partnership with FTSE Russell: MarketPsych software helps generate reliable, verifiable baskets of thematic equities, including niche and emerging tech, for global index clients.",
            href: "/blog/thematic-index-series",
        },
        {
            date: "2026-09-26",
            title: "MarketPsych BattleFin Discovery Day London",
            text: "Join us at BattleFin in London for a talk on emerging narratives and the algorithms that detect the next big thing in financial markets.",
            href: "/blog/battlefin-discovery-day-london",
        },
    ],

    footer: {
        solutions: [
            {label: "Thematic Investing", href: "/solutions/thematic-investing"},
            {label: "Alpha Generation", href: "/solutions/equities-alpha-generation"},
            {label: "Risk Management", href: "/solutions/equities-risk-management"},
            {label: "Investment Research", href: "/solutions/research-accelerator"},
            {label: "Market Intelligence", href: "/solutions/market-sentiment-and-events"},
            {label: "ESG Intelligence", href: "/solutions/esg-alpha-generation"},
        ],
        company: [
            {label: "Blog Posts", href: "/blog"},
            {label: "Contact Us", href: "/contact-us"},
            {label: "Security", href: "/security"},
        ],
        legal: [
            {label: "LinkedIn", href: "https://www.linkedin.com/company/marketpsych-advisor-llc/"},
            {label: "X (Twitter)", href: "https://twitter.com/marketpsychdata"},
            {label: "Privacy", href: "/privacy"},
            {label: "Terms", href: "/terms"},
        ],
    },

    sections: [
        {label: "Process", href: "#process"},
        {label: "Partners and clients", href: "#proof"},
        {label: "Solutions", href: "#solutions"},
        {label: "Products", href: "#products"},
        {label: "Capabilities", href: "#capabilities"},
        {label: "Vision", href: "#vision"},
        {label: "News & updates", href: "#news"},
    ],
};
