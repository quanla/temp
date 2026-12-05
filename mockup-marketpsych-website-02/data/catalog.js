// Every product and solution in the live site's two menus (9 + 19), kept in the site's own groups.
// Names and links are the live ones; the one-line descriptions are reworded.
(() => {
    const MP = (window.MP = window.MP || {});

    MP.catalog = {
        groups: [
            {id: "media", kind: "product", label: "Media analysis"},
            {id: "predict", kind: "product", label: "Prediction and monitoring"},
            {id: "advanced", kind: "product", label: "Advanced solutions"},
            {id: "companies", kind: "solution", label: "Global companies"},
            {id: "macro", kind: "solution", label: "Global macro"},
            {id: "wealth", kind: "solution", label: "Brokerages & wealth"},
            {id: "alt", kind: "solution", label: "Alternative data"},
            {id: "nlp", kind: "solution", label: "Natural language processing"},
            {id: "genai", kind: "solution", label: "Gen AI solutions"},
            {id: "compare", kind: "solution", label: "Competitor comparison"},
            {id: "delivery", kind: "solution", label: "Data delivery"},
            {id: "trials", kind: "solution", label: "Long-term trials"},
        ],

        items: [
            {group: "media", name: "LSEG MarketPsych Analytics", text: "Real-time sentiment data drawn from news and social media", href: "/ma4/intro"},
            {group: "media", name: "LSEG MarketPsych ESG Analytics", text: "ESG data built to support better investment decisions", href: "/esg4/intro"},
            {group: "predict", name: "StarMine Media Sentiment Model", text: "A 30-day prediction model for global equities, driven by sentiment", href: "/mms/intro"},
            {group: "predict", name: "MarketPsych Radar Alerts", text: "AI-written news summaries that keep you current on your portfolio", href: "/radar/radar-alerts"},
            {group: "predict", name: "MarketPsych Insights", text: "A daily forward-looking read of the market, with bullishness scores", href: "/insights/intro"},
            {group: "advanced", name: "LSEG MarketPsych Transcript Analytics", text: "Earnings-call analytics for investing, research and risk management", href: "/transcripts/intro"},
            {group: "advanced", name: "LSEG MarketPsych Text Tagging Engine", text: "A tagging-as-a-service platform for financial text analytics", href: "/engine/intro"},
            {group: "advanced", name: "MarketPsych Media Radar", text: "Media monitoring in real time, with data feeds and alerts", href: "/radar/intro"},
            {group: "advanced", name: "MarketPsych Trending Themes", text: "Emerging media themes, detected and delivered as quantitative data", href: "/trending/intro"},

            {group: "companies", name: "Equities Alpha Generation", text: "Add alpha with real-time sentiment from news and social media", href: "/solutions/equities-alpha-generation"},
            {group: "companies", name: "Equities Risk Management", text: "Spot emerging risks through media analytics, and respond to them", href: "/solutions/equities-risk-management"},
            {group: "companies", name: "ESG Alpha Generation", text: "ESG sentiment data that ties sustainability events to investment risk and valuation", href: "/solutions/esg-alpha-generation"},
            {group: "companies", name: "ESG Reputation Intelligence", text: "Near-real-time ESG media analysis behind reputational intelligence platforms", href: "/solutions/esg-reputation-intelligence"},
            {group: "macro", name: "Commodities", text: "Sentiment analytics built for commodity markets", href: "/solutions/commodities"},
            {group: "macro", name: "Fixed Income & Currencies", text: "Sentiment and thematic indicators for currencies, sovereign bonds and macro factors", href: "/solutions/fixed-income-and-currencies"},
            {group: "wealth", name: "Market Sentiment & Events", text: "Sentiment tools that help brokerages and wealth platforms engage investors", href: "/solutions/market-sentiment-and-events"},
            {group: "wealth", name: "Thematic Investing", text: "Maps companies to innovation, ESG and accounting themes for fast basket creation", href: "/solutions/thematic-investing"},
            {group: "alt", name: "Analytics for Cryptocurrencies", text: "Structured sentiment scores for crypto markets, from news and social media", href: "/solutions/analytics-for-cryptocurrencies"},
            {group: "alt", name: "PolyNews Feed", text: "Real-time Polymarket alerts: whale trades, shifting odds and emerging narratives", href: "/solutions/poly-news"},
            {group: "nlp", name: "Financial Document Tagging and Analytics", text: "Tagging as a service: topic, entity, event and sentiment classification", href: "/solutions/financial-document-tagging-and-analytics"},
            {group: "nlp", name: "How Entity Recognition Enhances Five Finance Workflows", text: "Named entity recognition for search, alpha generation and generative AI", href: "/solutions/how-entity-recognition-enhances-five-finance-workflows"},
            {group: "genai", name: "Financial News Summarizations vs chatGPT", text: "Where specialised financial AI beats general chatbots at market intelligence", href: "/solutions/financial-summarizations-vs-chatgpt"},
            {group: "genai", name: "Radar Alerts for Institutions", text: "Automated media monitoring for exchanges, regulators and index providers", href: "/solutions/radar-alerts"},
            {group: "compare", name: "MarketPsych vs. Bloomberg vs. RavenPack", text: "Financial sentiment data, compared across the leading providers", href: "/solutions/marketpsych-vs-bloomberg-vs-ravenpack"},
            {group: "compare", name: "MarketPsych vs. Truvalue Labs vs. RepRisk", text: "Media-based ESG data, compared across outside-in providers", href: "/solutions/marketpsych-vs-truvalue-labs-vs-reprisk"},
            {group: "delivery", name: "MarketPsych Data on Databricks", text: "Native Delta Sharing into your Lakehouse: sentiment, ESG and themes with zero ETL", href: "/solutions/marketpsych-data-on-databricks"},
            {group: "delivery", name: "MarketPsych Data via MCP", text: "Ask any dataset in plain language from Claude, ChatGPT or any MCP client", href: "/solutions/marketpsych-data-via-mcp"},
            {group: "trials", name: "Research Accelerator", text: "Data access, research support and Python notebooks for NLP-based strategies", href: "/solutions/research-accelerator"},
        ],

        // The six workflows the home page leads with.
        featuredSolutions: [
            {
                tag: "Thematic investing",
                title: "Rapid Thematic Basket Creation",
                text: "See how tailored thematic portfolios are assembled from unstructured text.",
                href: "/solutions/thematic-investing",
            },
            {
                tag: "NLP as a service",
                title: "Tagging as a Service for Financial Text",
                text: "Point-in-time entity recognition, financial taxonomy labelling and sentiment analysis for AI and quant pipelines.",
                href: "/solutions/financial-document-tagging-and-analytics",
            },
            {
                tag: "Commodities alpha",
                title: "Alpha Generation for Global Macro",
                text: "How the world’s largest funds trade commodities markets against global macro events.",
                href: "/solutions/commodities",
            },
            {
                tag: "Equities alpha",
                title: "Real-Time Sentiment for Stock Selection",
                text: "Exogenous information for equity investing, from social media, transcripts, press releases and news.",
                href: "/solutions/equities-alpha-generation",
            },
            {
                tag: "Risk management",
                title: "Emerging Risk Monitoring",
                text: "Watch the online information flow for market, supply-chain, credit and regulatory risk.",
                href: "/solutions/equities-risk-management",
            },
            {
                tag: "Reputational intelligence",
                title: "Financial Crime & Its Precursors",
                text: "How regulators monitor social platforms and job-review sites for financial crime and its early signs.",
                href: "/solutions/esg-reputation-intelligence",
            },
        ],

        // The five products the home page leads with.
        featuredProducts: [
            {
                family: "LSEG MarketPsych",
                name: "Analytics",
                text: "Global news and social media in real time, as structured data for equities, macro and crypto assets. Trusted by institutions in 25+ countries.",
                cta: "Explore MarketPsych Analytics",
                href: "/ma4/intro",
            },
            {
                family: "LSEG MarketPsych",
                name: "ESG Analytics",
                text: "ESG themes, sentiment and controversies, analysed to surface emerging risks across companies and countries.",
                cta: "Explore ESG Analytics",
                href: "/esg4/intro",
            },
            {
                family: "LSEG MarketPsych",
                name: "Transcript Analytics",
                text: "Earnings call transcripts, structured for AI, quant and fundamental pipelines.",
                cta: "Explore Transcript Analytics",
                href: "/transcripts/intro",
            },
            {
                family: "LSEG MarketPsych",
                name: "Text Tagging Engine",
                text: "On-prem NLP tagging for quant and AI teams that work with proprietary text feeds.",
                cta: "Explore Text Tagging Engine",
                href: "/engine/intro",
            },
            {
                family: "StarMine MarketPsych",
                name: "Media Sentiment Model",
                text: "Stock-selection signals that are orthogonal to traditional quant factors.",
                cta: "Explore StarMine MMS",
                href: "/mms/intro",
            },
        ],
    };
})();
