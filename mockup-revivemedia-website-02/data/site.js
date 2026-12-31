// Site-wide copy and the home page content, carried over from revivemedia.com.
(() => {
    const RV = (window.RV = window.RV || {});

    RV.site = {
        tagline: "Where Empathy Meets Expertise",
        email: "info@revivemedia.us",
        linkedin: "https://www.linkedin.com/company/revive-media",
        hashtag: "#DigitalReviveal",
        copyright: "Copyright © 2025 Revivemedia Inc. All rights reserved.",
        // The live nav calls these "Vertical Expertise"; Auto and Home Services point at the same case studies it links to.
        verticals: [
            {name: "Financial Services", href: "#/channels/financial-services"},
            {name: "Auto Services", href: "#/work/automotive-first-party-data"},
            {name: "Home Services", href: "#/work/higher-education-first-party-data"},
        ],
    };

    RV.home = {
        hero: {
            eyebrow: "AI-Assisted",
            title: "Ad Enablement Software for Smarter Advertising",
            lead: ["One platform to Plan, Launch, and Optimize Ads across ", "every channel", "."],
            partner: ["Advanced Amazon Ads Partner", "Certified Amazon Marketing Cloud Partner"],
        },
        // Proof points from the Our Story and Revive Difference pages.
        readouts: [
            {value: "8k+", label: "Monthly campaigns"},
            {value: "120", label: "Happy partners"},
            {value: "90%", label: "Partner retention rate YoY"},
            {value: "+106%", label: "Increase in advertisers served YoY"},
        ],
        problem: {
            eyebrow: "The Problem We Solve",
            title: "Traditional Ad Buying Limits Local Reach and Efficiency",
            items: [
                {
                    name: "Premium Inventory is Out of Reach",
                    text: "Large platforms prioritize big-budget advertisers, making it harder for local businesses to access top placements.",
                },
                {
                    name: "Manual Multi-Channel Campaign Management is Inefficient",
                    text: "Managing ads across multiple platforms without automation slows execution, reduces efficiency, and drives up costs.",
                },
                {
                    name: "Scaling Local Ads Shouldn’t Break the Budget",
                    text: "Smaller advertisers are forced to choose between expensive, hands-on management or underperforming campaigns.",
                },
                {
                    name: "Price Transparency is a Constant Challenge",
                    text: "Ad platforms often bury costs in complex pricing models, making it hard for advertisers to predict spend, measure ROI, and ensure cost efficiency.",
                },
            ],
        },
        solution: {
            eyebrow: "Our Solution",
            title: "A Powerful AI-Assisted Ad Enablement Platform",
            steps: [
                {id: "plan", name: "Plan", text: "AI-driven audience targeting & campaign creation"},
                {id: "launch", name: "Launch", text: "Seamless, multi-channel execution across digital, TV, and audio"},
                {id: "optimize", name: "Optimize", text: "Real-time performance analytics & ROI optimization"},
            ],
            // Audience segments the live site lists for Amazon first-party targeting.
            planAudiences: ["In-Market · Financial Services", "Life Event · Recently Moved", "Life Event · New Parent"],
            launchChannels: ["Digital", "TV", "Audio"],
        },
        audiences: {
            eyebrow: "Who We Help",
            title: "Designed for Advertisers, Agencies, and Media Companies.",
            items: [
                {name: "Brands & Advertisers", text: "Target local audiences with precision"},
                {name: "Agencies", text: "Streamline multi-channel ad execution"},
                {name: "Media Companies", text: "Monetize inventory, expand digital offerings"},
            ],
        },
        why: {
            eyebrow: "Why Choose Us",
            title: "Engineered to Scale Local Advertising with Precision.",
            items: [
                {
                    key: "Targeting",
                    name: "Smarter Targeting with LLM-Powered Audience Selection",
                    lead: "Automated audience discovery that simplifies campaign setup and maximizes relevance.",
                    points: [
                        "Each DSP offers thousands of audience options, making manual selection overwhelming.",
                        "Our LLM technology analyzes meta tags within DSPs, automatically identifying the most relevant audiences based on search intent.",
                        "Instead of manually selecting audiences, advertisers can simply type in their targeting criteria, and LLM will find and implement the best-performing segments based on inventory and relevance.",
                    ],
                },
                {
                    key: "Activation",
                    name: "Seamless Cross-Channel Activation",
                    lead: "Unify digital, streaming, TV, and audio campaigns in one place.",
                    points: [
                        "Launch and manage campaigns across all channels from a single platform, eliminating silos and inefficiencies.",
                        "Automated workflows ensure consistent execution and optimization across digital, CTV, radio, and more.",
                    ],
                },
                {
                    key: "Data",
                    name: "Data-First Strategy for Smarter Decisions",
                    lead: "Leverage unified insights from first-party and third-party data for better campaign performance.",
                    points: [
                        "Connect and integrate all data sources to optimize audience selection, targeting, and spend efficiency.",
                        "AI-driven insights help advertisers make smarter, data-backed decisions.",
                    ],
                },
                {
                    key: "Reporting",
                    name: "Simplified Reporting, Smarter Spending",
                    lead: "Gain full visibility into budgets, performance, and spend efficiency—all in one place.",
                    points: [
                        "Cut through complexity with unified reporting across all advertising channels.",
                        "Optimize campaigns with real-time performance tracking and budget control.",
                    ],
                },
            ],
        },
        cta: {title: "Get Started with Smarter Advertising"},
        testimonials: {
            eyebrow: "Testimonials",
            title: "What Our Customers Say",
            items: [
                {
                    quote: "I made the switch from having Amazon manage our DSP advertising to Revive Media over a year ago. I couldn't be happier! We have had much better results than we were seeing with Amazon directly. We've had several mediocre (at best) agency relationships in the past, but I actually cherish this one.",
                    name: "Cory Sterling",
                    role: "Owner & CEO",
                },
                {
                    quote: "Revive is always on top of everything. Get stuff live quickly. Give us timely updates and reporting. We very much appreciate the support you provide to us.",
                    name: "Sincro Digital",
                    role: "Sr. Manager",
                },
                {
                    quote: "Revive is a great extension to our team as they help us build strategies for our specific digital needs. Plus their contagious energy makes for a great collaborative working relationship that has resulted in several successful campaigns.",
                    name: "Jennifer Cruz",
                    role: "Programmatic Marketing Lead",
                },
            ],
        },
    };

    RV.lead = {
        demo: {
            title: "Book a 20 Minute Demo",
            lead: "In this demo, you'll learn how we:",
            points: [
                "Automate audience targeting and campaign creation with AI",
                "Seamlessly launch and manage multi-channel campaigns in one platform",
                "Gain full transparency into your spend, performance, and true ROI",
            ],
            submit: "Request demo",
        },
        contact: {
            title: "Revive How You Advertise",
            lead: "Whether you're exploring new media channels, looking to scale your campaigns, or just want to learn more about what we do— here’s the place to get started!",
            points: [],
            submit: "Send message",
        },
        closing: {
            title: "Ready for a Brand Revive-AI?",
            text: "Everyone has their own strengths, needs, and vision for their business. We help you translate that into growth.",
        },
    };
})();
