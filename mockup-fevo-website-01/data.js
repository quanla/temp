// Content for the FEVO redesign mockup. Copy, names and numbers come from fevo.com
// (home, products and solutions pages). Product screens in the page are illustrative.
window.FEVO = {
    site: "https://fevo.com",

    products: [
        {name: "FEVO Enterprise", line: "Beautiful Offers built for shared moments", href: "/products"},
        {name: "FEVO Fan Incentives", line: "Turn your fans into your sales force", href: "/products"},
        {name: "FEVO Social Checkout", line: "Meet your fans where they are", href: "/products"},
        {name: "FEVO Distribution", line: "Tap into new audiences", href: "/products"},
    ],

    solutions: [
        {name: "Professional sports organizations", line: "Build segmented Offers and drive fan engagement at scale.", href: "/solutions"},
        {name: "Youth sports camps", line: "Streamline operations for family-oriented outings.", href: "/solutions"},
        {name: "Festival and event management", line: "Maximize attendance, track ambassadors, and enhance the fan experience.", href: "/solutions"},
        {name: "College athletic programs", line: "Build student tickets, alumni loyalty programs, and fundraising Offers effortlessly.", href: "/solutions"},
        {name: "Music and entertainment", line: "Help touring artists reach new audiences through exclusive bundles, social sharing and fan-incentives.", href: "/solutions"},
        {name: "Independent creators and influencers", line: "Monetize your audience with social-first ticket sales.", href: "/solutions"},
    ],

    explore: [
        {label: "Home", href: "/"},
        {label: "Products", href: "/products"},
        {label: "Solutions", href: "/solutions"},
        {label: "Case Studies", href: "/case-studies"},
        {label: "Blog", href: "/blog"},
        {label: "About", href: "/about-us"},
        {label: "Contact", href: "/contact"},
    ],

    legal: [
        {label: "CCPA Notice", href: "/legal/ccpa"},
        {label: "Security", href: "/legal/security"},
        {label: "Cookie Policy", href: "/legal/cookie-policy"},
        {label: "Terms of Use", href: "/legal/terms-of-use"},
        {label: "Privacy Policy", href: "/legal/privacy-policy"},
        {label: "Your Privacy Choices", href: "/your-privacy-choices"},
        {label: "Accessibility", href: "/legal/accessibility"},
    ],

    // Grouping is added for the filter; the live site shows these 44 as one logo wall.
    partnerGroups: [
        {id: "mlb", label: "Baseball"},
        {id: "nhl", label: "Hockey"},
        {id: "nba", label: "Basketball"},
        {id: "nfl", label: "Football"},
        {id: "soccer", label: "Soccer"},
        {id: "college", label: "College"},
        {id: "live", label: "Festivals & venues"},
    ],

    partners: [
        {name: "Electric Forest", group: "live"},
        {name: "Washington Spirit", group: "soccer"},
        {name: "Washington Wizards", group: "nba"},
        {name: "Washington Nationals", group: "mlb"},
        {name: "South Carolina Gamecocks", group: "college"},
        {name: "University of Oklahoma", group: "college"},
        {name: "Tennessee Titans", group: "nfl"},
        {name: "San Antonio Spurs", group: "nba"},
        {name: "San Jose Earthquakes", group: "soccer"},
        {name: "Seton Hall Pirates", group: "college"},
        {name: "SMU Mustangs", group: "college"},
        {name: "Pittsburgh Penguins", group: "nhl"},
        {name: "Pittsburgh Pirates", group: "mlb"},
        {name: "NY Islanders", group: "nhl"},
        {name: "Athletics", group: "mlb"},
        {name: "Penn State", group: "college"},
        {name: "NY Giants", group: "nfl"},
        {name: "Orlando Magic", group: "nba"},
        {name: "Milwaukee Bucks", group: "nba"},
        {name: "New York City FC", group: "soccer"},
        {name: "Louisville Cardinals", group: "college"},
        {name: "LA Kings", group: "nhl"},
        {name: "Los Angeles FC", group: "soccer"},
        {name: "Houston Texans", group: "nfl"},
        {name: "Jacksonville Jaguars", group: "nfl"},
        {name: "Kentucky Wildcats", group: "college"},
        {name: "Kansas City Royals", group: "mlb"},
        {name: "Bonnaroo", group: "live"},
        {name: "Buccaneers", group: "nfl"},
        {name: "Houston Dynamo FC", group: "soccer"},
        {name: "CT Sun", group: "nba"},
        {name: "Detroit Tigers", group: "mlb"},
        {name: "Detroit Lions", group: "nfl"},
        {name: "DC United", group: "soccer"},
        {name: "Coyotes", group: "nhl"},
        {name: "Colorado Rapids", group: "soccer"},
        {name: "Dallas Stars", group: "nhl"},
        {name: "Chicago White Sox", group: "mlb"},
        {name: "Circuit of the Americas", group: "live"},
        {name: "Austin City Limits", group: "live"},
        {name: "Capitals", group: "nhl"},
        {name: "Blackhawks", group: "nhl"},
        {name: "Chicago Fire", group: "soccer"},
        {name: "76ers", group: "nba"},
    ],

    testimonials: [
        {
            tone: "pink",
            quote: "To me, FEVO means fan experience. I’d recommend FEVO because a frictionless transaction will let you drive a customer experience that’s going to lead to more revenue, more attendance and an overall better fan experience.",
            name: "Tucker Kain",
            role: "Former President",
            org: "Los Angeles Dodgers",
        },
        {
            tone: "mint",
            quote: "Our ticket sellers who know how to use FEVO effectively are moving more inventory in less time, full stop. At this point I look for it under ‘skills’ on a resume when interviewing potential hires.",
            name: "Evan Flagg",
            org: "Los Angeles Kings",
        },
        {
            tone: "peach",
            quote: "In shifting to 100% mobile tickets, we needed to find solutions for several internal ticketing initiatives that previously relied on hard tickets. With FEVO, we were able to build an on-demand tool that reduces wasted tickets and eliminates manual work for our sales + ops staff while introducing customers to our mobile ticketing platform.",
            name: "Chris Sheap",
            org: "Monumental Sports and Entertainment",
        },
        {
            tone: "lav",
            quote: "FEVO has always been a great partner for promoting theme nights and promotional tickets to individual buyers. As we navigated through the pandemic, we pivoted to using FEVO for most group sales offers as well. Group leaders can share discounted tickets with a group, enabling them to send out our offers quickly and efficiently.",
            name: "Jennifer Nevins",
            org: "St. Louis Blues",
        },
        {
            tone: "sky",
            quote: "FEVO allowed us to take our single-game suite business online for the first time. We passed our online sales goals and exceeded expectations — half the buyers were new to our database and one of them purchased a 20-game suite lease. FEVO is a terrific partner for digitising and innovating premium and hospitality inventory.",
            name: "Joe Leva",
            org: "New York Yankees",
        },
    ],

    // `who` is pulled out of each title so the list can be scanned by partner.
    cases: [
        {
            who: "SF Giants",
            title: "Turning Influence into Income: How the SF Giants Automated Micro-Influencer ROI with FEVO Rewards",
            tag: "Social",
            slug: "turning-influence-into-income-how-the-sf-giants-automated-micro-influencer-roi-with-fevo-rewards",
        },
        {
            who: "Chicago Blackhawks",
            title: "Case Study: Driving Centennial Success with FEVO Flex Plans",
            tag: "Marketing Campaigns",
            slug: "case-study-driving-centennial-success-with-fevo-flex-plans",
        },
        {
            who: "Peachtree Entertainment",
            title: "Case Study: Tapping into New Audience Segments with Peachtree Entertainment",
            tag: "Marketing Campaigns",
            slug: "case-study-tapping-into-new-audience-segments-with-peachtree-entertainment",
        },
        {
            who: "Chicago Bulls",
            title: "Chicago Bulls Student Pass: A Lesson in Identity Verification",
            tag: "Marketing Campaigns",
            slug: "chicago-bulls-student-pass-a-lesson-in-identity-verification",
        },
        {
            who: "Arizona Diamondbacks",
            title: "Case Study: Arizona Diamondbacks – Mexican Heritage Theme Night",
            tag: "Marketing Campaigns",
            slug: "case-study-arizona-diamondbacks---mexican-heritage-theme-night",
        },
        {
            who: "Two Step Inn",
            title: "Amplifying Fan Power: Two Step Inn's Successful Ambassador & Rewards Program with FEVO",
            tag: "Marketing Campaigns",
            slug: "amplifying-fan-power-two-step-inns-successful-ambassador-rewards-program-with-fevo",
        },
        {
            who: "Senators",
            title: "Post-Transaction Power: Inside the Senators’ BOGO Strategy",
            tag: "Marketing Campaigns",
            slug: "post-transaction-power-inside-the-senators-bogo-strategy",
        },
        {
            who: "Worcester Railers",
            title: "How the Worcester Railers Leveraged FEVO to Increase Holiday Pack Sales",
            tag: "Marketing Campaigns",
            // The figure comes from the case study's own URL on fevo.com.
            stat: "+35% Holiday Pack sales",
            slug: "how-the-worcester-railers-leveraged-fevos-post-transaction-codes-and-in-game-marketing-to-drive-a-35-increase-in-holiday-pack-sales",
        },
        {
            who: "ONE MusicFest",
            title: "How ONE MusicFest Utilized FEVO’s Buy Now, Pay Later to Reach More Fans",
            tag: "Marketing Campaigns",
            slug: "how-one-music-festival-utilized-fevos-buy-now-pay-later-to-reach-more-fans",
        },
    ],

    // Demo names and figures mirror the product walkthrough shown on fevo.com.
    graph: {
        nodes: [
            {id: "RO", name: "Robert Ortiz", x: 236, y: 226, r: 24, n: 6, root: true},
            {id: "SC", name: "Samantha C.", x: 236, y: 122, r: 13, n: 2},
            {id: "PP", name: "Priya P.", x: 150, y: 176, r: 12, n: 1},
            {id: "LD", name: "Lucas D.", x: 92, y: 250, r: 13, n: 2},
            {id: "AS", name: "Alonzo S.", x: 322, y: 180, r: 13, n: 2},
            {id: "MM", name: "Matt M.", x: 396, y: 244, r: 13, n: 4},
            {id: "PA", name: "Patrick A.", x: 404, y: 118, r: 12},
            {id: "EH", name: "Ethan H.", x: 162, y: 48, r: 12},
            {id: "OR", name: "Olivia R.", x: 304, y: 46, r: 12, n: 2},
            {id: "BC", name: "Brianna C.", x: 48, y: 96, r: 12},
            {id: "NP", name: "Naomi P.", x: 34, y: 176, r: 12},
        ],
        edges: [
            ["RO", "SC"], ["RO", "PP"], ["RO", "LD"], ["RO", "AS"], ["RO", "MM"], ["AS", "PA"],
            ["SC", "EH"], ["SC", "OR"], ["PP", "BC"], ["PP", "NP"],
        ],
    },
};
