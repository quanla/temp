// Section content. Facts, names and numbers come from marketpsych.com; body copy is condensed and reworded.
// Every company in the pipeline samples is invented.
(() => {
    const MP = (window.MP = window.MP || {});

    MP.content = {
        hero: {
            kicker: "Financial analytics",
            lede: "Research and analytics that turn news, social media, filings, transcripts and other sources into market insight.",
        },

        flow: {
            steps: [
                {n: "01", title: "Information", text: "News, social media, filings, transcripts and more"},
                {n: "02", title: "AI & NLP", text: "Analysed, classified and quantified in real time"},
                {n: "03", title: "Intelligence", text: "Sentiment, themes, events and narratives"},
                {n: "04", title: "Action", text: "Research, alpha generation, monitoring and risk"},
            ],

            sources: [
                {id: "reuters", name: "Reuters", note: "via LSEG", tags: ["News", "PR", "PubT"]},
                {id: "calls", name: "Earnings calls", note: "transcripts", tags: ["mgmt", "analyst"]},
                {id: "filings", name: "Filings", note: "regulatory", tags: ["10-K", "8-K", "20-F"]},
                {id: "social", name: "News & social", note: "thousands of sources", tags: ["article", "bot / spam"]},
                {id: "own", name: "Your text", note: "API / upload", tags: []},
            ],

            engine: {
                name: "MarketPsych Text Analytics",
                note: "phrase-level, real time",
                steps: ["De-spam + bot detection", "Entities, topics, sentiment", "Structured extraction", "Event clustering"],
            },

            clusters: [
                {id: "copper", label: "copper supply", n: 214},
                {id: "eu", label: "EU demand", n: 96},
                {id: "refinery", label: "refinery outage", n: 131},
                {id: "bank", label: "bank inquiry", n: 58},
            ],

            outputs: [
                {id: "series", title: "Time series", note: "equities / macro"},
                {id: "forecast", title: "Forecast signals", note: "decile spread"},
                {id: "surveillance", title: "Media surveillance", note: "regulators", chips: ["US", "UK", "EU", "JP", "CN"]},
                {id: "mcp", title: "MCP research", note: "fundamental analysts"},
                {id: "jupyter", title: "Jupyter notebooks", note: "Python", code: 'mp.sentiment(asset, freq="1h").plot()'},
                {id: "research", title: "Research data", note: "universities"},
                {id: "onprem", title: "On-prem analytics", note: "your infrastructure"},
            ],

            // parts: plain strings, or [text, kind] where kind is entity | event | pos | neg.
            samples: [
                {
                    id: "wire",
                    pick: "Reuters wire",
                    source: "reuters",
                    via: "News",
                    ts: "09:31:04.891",
                    parts: [
                        ["Tarn Copper", "entity"],
                        " ",
                        ["restarts its flooded Andean pit", "event"],
                        " ",
                        ["two months ahead of plan", "pos"],
                        ", though ",
                        ["ore grades still trail last year’s", "neg"],
                        ".",
                    ],
                    entity: "Tarn Copper",
                    event: "operations · restart",
                    sent: 0.31,
                    cluster: "copper",
                },
                {
                    id: "call",
                    pick: "Earnings call",
                    source: "calls",
                    via: "mgmt",
                    ts: "14:02:17.305",
                    parts: [
                        ["Halden Semiconductor", "entity"],
                        "’s CFO ",
                        ["trims the European outlook", "event"],
                        " as ",
                        ["orders run softer than planned", "neg"],
                        ", yet says the ",
                        ["data-centre backlog is at a record", "pos"],
                        ".",
                    ],
                    entity: "Halden Semiconductor",
                    event: "guidance · cut",
                    sent: -0.14,
                    cluster: "eu",
                },
                {
                    id: "filing",
                    pick: "8-K filing",
                    source: "filings",
                    via: "8-K",
                    ts: "16:45:09.112",
                    parts: [
                        ["Castell Energy", "entity"],
                        " reports an ",
                        ["unplanned shutdown", "event"],
                        " at its Gulf Coast refinery and warns the ",
                        ["restart may take three weeks", "neg"],
                        ".",
                    ],
                    entity: "Castell Energy",
                    event: "operations · outage",
                    sent: -0.52,
                    cluster: "refinery",
                },
                {
                    id: "social",
                    pick: "Social post",
                    source: "social",
                    via: "article",
                    ts: "07:58:41.660",
                    parts: [
                        ["$AURB", "entity"],
                        " holders say the ",
                        ["regulator’s inquiry", "event"],
                        " is ",
                        ["already priced in", "pos"],
                        " and ",
                        ["call the dip a gift", "pos"],
                        ".",
                    ],
                    entity: "$AURB",
                    event: "regulatory · inquiry",
                    sent: 0.22,
                    cluster: "bank",
                },
            ],

            ownPick: "Your own text",
            ownDefault: "Orsa Motors recalls 40,000 cars days after posting record profits",
        },

        proof: {
            partners: {
                lead: "LSEG",
                note: "and its brands",
                brands: ["FTSE Russell", "StarMine"],
                video: {label: "Watch video", href: "/home"},
            },
            clients: {
                countries: 29,
                kinds: ["Global banks", "Top quant funds", "Sovereign wealth managers", "Pension managers", "Index providers", "Regulators", "Leading universities"],
                also: ["the global Yahoo! Finance websites", "the iPhone Stocks app"],
            },
            // Reported remarks, condensed. Swap in the exact published wording at build time.
            voices: [
                {
                    kind: "Research finding",
                    who: "Deutsche Bank",
                    role: "“Catching the Sentiment Waves”, QuantCraft Series",
                    text: "Reports strong aggregate predictability in fixed income, commodities and FX, improving as the smoothing window lengthens. In equities, MarketPsych sentiment scores carry more predictive power, statistically significant at forecast horizons beyond two weeks.",
                },
                {
                    kind: "Client view",
                    who: "Dr. Yifeng Shi",
                    role: "Executive Director of Quantitative Analysis, Standard Chartered Bank",
                    text: "Calls LSEG’s MarketPsych sentiment factor data innovative and practical: it turns qualitative insight into quantifiable features, so models reach past purely numerical inputs into emotion-driven dimensions. His word for it: a game-changer.",
                },
            ],
        },

        markets: {
            title: "Five markets, open without a login.",
            text: "The Data App publishes a summary page for each market, built on the Analytics and ESG datasets. Visualisation tools, documentation and data download need a trial or a subscription.",
            cta: "Open the Data App",
            items: [
                {n: "51", name: "Commodities", note: "Agriculture, energy and materials"},
                {n: "100k+", name: "Companies", note: "Public and private companies"},
                {n: "200+", name: "Countries", note: "Countries and locations"},
                {n: "44", name: "Currencies", note: "Foreign exchange rates"},
                {n: "500+", name: "Cryptocurrencies", note: "The top traded cryptos"},
            ],
        },

        vision: {
            statement: ["We help investors see what others miss, recognize what’s changing, and ", "make better decisions."],
            who: "Richard Peterson",
            role: "Founder & CEO, MarketPsych",
            // Reported, not quoted.
            view: "describes markets as biological systems. Prices follow what investors believe, expect and fear, and the evidence for all three sits in what people write and say. MarketPsych’s job is to measure it, so clients see the market more clearly.",
        },

        capabilities: {
            aside: "Built and run in house, from source to score.",
            groups: [
                {
                    label: "Coverage",
                    title: "We read the world’s financial text.",
                    text: "Global news and social media, selected for relevance from a pool of 300,000 sources, plus brokerage research, filings, job listings, patents, press releases and transcripts.",
                    foot: "Web pages, feeds, APIs, PDFs and scanned print all run through one pipeline.",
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
                    text: "Curated dictionaries tie aliases to one identifier for every major tradable asset, public company, person and place. An AI layer assigns a type to each entity it finds.",
                    foot: "Entities resolve point in time, as they stood that day, so history carries no look-ahead.",
                    stats: [
                        {value: 155, suffix: "K+", label: "Mapped to unique IDs"},
                        {value: 2.8, decimals: 1, suffix: "M", label: "Aliases and tickers"},
                        {value: 260, suffix: "+", label: "Added weekly"},
                    ],
                },
                {
                    label: "Analytics",
                    title: "We turn text into numbers.",
                    text: "What is read and mapped is published as scores, ready for research and for production.",
                    foot: "Rule-based matching, paired with AI topic modelling.",
                    stats: [
                        {value: 8000, suffix: "+", label: "Topics detected"},
                        {value: 4000, suffix: "+", label: "Event types detected"},
                        {value: 500, suffix: "+", label: "Scores published"},
                    ],
                },
                {
                    label: "Infrastructure",
                    title: "We run it ourselves.",
                    text: "All of it runs on MarketPsych’s own servers and GPUs.",
                    foot: "Pipelines run across multiple data centers and alongside the cloud, for resiliency.",
                    stats: [
                        {value: 1776, label: "CPU cores"},
                        {value: 18.5, decimals: 1, suffix: "TB", label: "RAM"},
                        {value: 1.76, decimals: 2, suffix: "TB", label: "VRAM"},
                        {value: 889, suffix: "TB", label: "Storage"},
                    ],
                },
            ],
        },

        posts: [
            {
                date: "2026-10-29",
                latest: true,
                panels: ["Share price", "“Buy the dip” + short-squeeze mentions", "Social sentiment"],
                title: "Social Media Activity During Core Weave’s Short Squeeze Week",
                text: "Three panels on October 26–27: the share price, a pre-market burst of buy-the-dip and short-squeeze mentions on the 26th, and social sentiment climbing. Once commentators calling the stock undervalued reached critical mass, it rallied for three days.",
                href: "/blog/coreweave-price-social-media",
            },
            {
                date: "2026-10-23",
                title: "Ranking Stocks on a Year of News and Social Media Sentiment",
                text: "Companies with stronger media sentiment over the previous 12 months went on to outperform across the next three years, and the gap widens with more history. Tested on point-in-time Russell 3000 constituents back to 2006.",
                href: "/blog/stocks-year-news-social-sentiment",
            },
            {
                date: "2026-09-29",
                title: "FTSE MarketPsych Thematic Index Series",
                text: "A new partnership with FTSE Russell, an LSEG business. MarketPsych software helps FTSE build reliable, verifiable baskets of thematic equities quickly, niche and emerging tech included.",
                href: "/blog/thematic-index-series",
            },
            {
                date: "2026-09-26",
                title: "MarketPsych BattleFin Discovery Day London",
                text: "A talk at BattleFin in London on emerging narratives and the algorithms that detect the next big thing in financial markets.",
                href: "/blog/battlefin-discovery-day-london",
            },
        ],

        contact: {
            lede: "Request a demo, ask for product information, or get technical support.",
            intents: [
                {id: "demo", label: "A demo"},
                {id: "info", label: "Product information"},
                {id: "support", label: "Technical support"},
            ],
            faq: [
                {
                    q: "How do I get an account for the Data App?",
                    a: "The app’s in-depth features are for data subscribers, and subscriptions are sold only through LSEG. A subscription brings live daily and minutely data over API, SFTP and web delivery. It is usually arranged per institution, and academics who need archive data only for research get a significant discount. Get in touch for details.",
                },
            ],
        },
    };
})();
