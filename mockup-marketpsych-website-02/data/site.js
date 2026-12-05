// Site-wide facts and navigation. Names, links and numbers come from marketpsych.com.
(() => {
    const MP = (window.MP = window.MP || {});

    MP.site = {
        name: "MarketPsych",
        origin: "https://www.marketpsych.com",
        app: "/app",
        contact: "/contact-us",
        blog: "/blog",

        // "Days tracked" on the live site equals the days elapsed since this date.
        trackingSince: "1998-01-01",

        tagline: "Financial intelligence powered by AI, data, and behavioral insights.",

        anchors: [
            {label: "Process", href: "#process"},
            {label: "Clients", href: "#proof"},
            {label: "Solutions", href: "#solutions"},
            {label: "Products", href: "#products"},
            {label: "Vision", href: "#vision"},
            {label: "Capabilities", href: "#capabilities"},
            {label: "News", href: "#news"},
        ],

        footer: {
            products: [
                {label: "MarketPsych Analytics", href: "/ma4/intro"},
                {label: "ESG Analytics", href: "/esg4/intro"},
                {label: "Transcript Analytics", href: "/transcripts/intro"},
                {label: "Text Tagging Engine", href: "/engine/intro"},
                {label: "StarMine MMS", href: "/mms/intro"},
            ],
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
    };
})();
