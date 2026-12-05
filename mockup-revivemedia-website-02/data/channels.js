// The eight channels from the live "Our Services › Expertise" menu, plus the Financial Services vertical.
// Each page is a list of typed sections; channels/channels.js knows how to draw each type.
(() => {
    const RV = (window.RV = window.RV || {});

    const PORTFOLIO = {
        type: "chips",
        title: "Display & OLV Portfolio Sample (US)",
        items: ["Business", "Entertainment", "Food & Travel", "Health & Fitness", "Home & Design", "Politics", "Sports", "Style", "Technology"],
        note: "Includes publishers who sell display and/or video inventory.",
    };

    RV.channels = [
        {
            id: "amc",
            code: "AMC",
            name: "AMC",
            long: "Amazon Marketing Cloud",
            blurb: "Privacy-safe analytics across every Amazon ad product.",
            title: "The Amazon Marketing Cloud Experts",
            intro: "As an Amazon Ads Advanced Partner and Certified Amazon Marketing Cloud Partner, Revive is uniquely positioned to leverage AMC and give businesses the competitive edge needed to stand out from the crowd.",
            stats: [],
            sections: [
                {
                    type: "prose",
                    title: "What is Amazon Marketing Cloud?",
                    paras: [
                        "Amazon Marketing Cloud (AMC) is a highly secure, privacy-focused cloud-based solution that enables advertisers to analyze anonymized data, including Amazon Ads signals and their own inputs. By leveraging AMC, advertisers gain powerful insights that unlock the true potential of their data and drive impactful marketing strategies.",
                    ],
                },
                {
                    type: "features",
                    title: "Key Features",
                    items: [
                        {
                            name: "Holistic Measurement",
                            text: "Utilizing the robust infrastructure of Amazon Web Services (AWS), AMC helps advertisers optimize campaign measurement, audience analysis, media optimization, and more.",
                        },
                        {
                            name: "Privacy-Safe Environment",
                            text: "AMC safely handles first-party data, ensuring strict adherence to Amazon's privacy policies and maintaining a secure environment for advertisers. Your personal data are inaccessible and cannot be exported by Amazon.",
                        },
                        {
                            name: "Cross-Media Insights",
                            text: "Gain a comprehensive understanding of the customer journey by analyzing signals across video, audio, display, and search. This deeper understanding unveils how Amazon ad products best work together to solve customer needs.",
                        },
                        {
                            name: "Flexible Analytics",
                            text: "Streamline your analysis of unique measurement questions and tackle key objectives by structuring custom queries that are tailored to fit the specific needs of your business.",
                        },
                    ],
                },
                {
                    type: "split",
                    items: [
                        {
                            label: "Problem",
                            title: "The Problem Our Clients Are Facing",
                            text: "As media investments become increasingly complex, clear data insights are crucial for advertisers to succeed. To maximize efficacy and results, it is essential to understand how Amazon's ad products best work together within its growing ecosystem.",
                        },
                        {
                            label: "Solution",
                            title: "The Solution AMC is Providing.",
                            text: "AMC centralizes data from Amazon's entire ecosystem into a secure location, providing businesses with convenient access to understanding their customers' behaviors. This lowers the barrier to entry for advertisers to gain valuable insights about their customers beyond campaign-specific data.",
                        },
                    ],
                },
                {
                    type: "features",
                    title: "AMC Differentiators",
                    lead: "Use cases to show the power of Amazon Marketing Cloud",
                    items: [
                        {
                            name: "Campaign Deep-Dive",
                            text: "Inspect campaign reach, frequency, and total impact across the marketing funnel. Utilizing past campaign performance, we build data-informed strategies to continuously improve performance. When data is combined at the user level, it provides the most accurate picture of campaign performance and opportunities for optimization.",
                        },
                        {
                            name: "Journey Assessment",
                            text: "Analyze the sequence, frequency, and types of audience interactions on the path to conversion. Understanding audience interactions on the path to conversion allows us to identify the right strategy at each stage of the marketing funnel. AMC provides a detailed understanding of what customers are doing on and off Amazon, and how they are engaging with your brand.",
                        },
                        {
                            name: "Audience Insights & Targeting",
                            text: "Learn about the composition of the audiences exposed to your ads and the attributes of the groups that are engaging. By combining Amazon’s vast and unique customer data with AMC’s ability to provide customer behavior insights, we can build custom audiences that exponentially improve campaign performance.",
                        },
                        {
                            name: "Media Mix Analysis",
                            text: "Understand a media channel’s incremental value and the effectiveness of combining different ad units. User-level data breaks down silos between channels, helping advertisers find the right media mix to meet their needs.",
                        },
                        {
                            name: "Omni-Channel Impact",
                            text: "Evaluate how Amazon Ad campaigns drive engagement, sales, and store visitation. AMC helps you understand performance across all your marketing channels in one place.",
                        },
                        {
                            name: "Custom Attribution",
                            text: "Tailor how you credit different touch points to understand the full contribution of different media and campaigns.",
                        },
                    ],
                },
                {
                    type: "faq",
                    title: "FAQs",
                    items: [
                        {
                            q: "How is AMC reporting different from Amazon DSP reporting?",
                            a: [
                                "Amazon Marketing Cloud can report on cross-channel media performance and complement the reporting capabilities available in Amazon DSP. AMC reports are outputs of SQL query-based analysis. The results are delivered via a downloadable CSV file and/or sent to your Amazon Web Services S3 bucket. Amazon DSP reporting contains pre-aggregated standard metrics, delivered via Amazon DSP console on-demand or API, and can report on performance of your media purchase and operations in Amazon DSP.",
                            ],
                        },
                        {
                            q: "How is attribution using Amazon Marketing Cloud different from Amazon Attribution?",
                            a: [
                                "Amazon Marketing Cloud's custom attribution focuses on assessing Amazon Ads campaign performance, while Amazon Attribution measures non-Amazon media’s effectiveness in driving on-Amazon engagement. We view these solutions as complementary and recommend using the two together for a more comprehensive view of marketing attribution.",
                            ],
                        },
                        {
                            q: "Who is the right fit?",
                            a: [
                                "While we believe that all advertisers can benefit from using AMC for measurement and/or targeting, we have seen the best results and insights come from advertisers with a full-funnel strategy who also invest across multiple Amazon products. Additionally, running campaigns for at least 30 days helps establish a baseline that informs the best optimizations for future campaigns.",
                            ],
                        },
                        {
                            q: "What AMC is not.",
                            a: [
                                "It's important to understand that leveraging AMC's capabilities requires specialized expertise. It's not as simple as using a dashboard or drag-and-drop interface. To unlock insights from AMC, you need to analyze and interpret large volumes of data from multiple sources.",
                                "AMC primarily operates through APIs, querying languages, JSON, AWS services, and advanced analytics tools, requiring users to be familiar with these technical aspects in order to effectively harness the data. Fortunately, Revive's team of experts excels in these areas, navigating through the technical complexities to convert AMC data into visually compelling and easy-to-understand analytics.",
                            ],
                        },
                    ],
                },
            ],
        },
        {
            id: "stv",
            code: "STV",
            name: "Streaming TV",
            long: "Streaming TV",
            blurb: "Reach new customers where they are.",
            title: "Streaming TV",
            kicker: "Reach New Customers Where They Are",
            intro: "With over 90% of Amazon audiences viewing over 2 hours of streaming TV daily, STV is not only an ideal place to reach audiences but also a platform where everyday moments turn into lasting customer connections.",
            stats: [
                {value: "87%", label: "of US households have a connected TV device"},
                {value: "155MM+", label: "average monthly audience across Amazon ad-supported Streaming TV"},
                {value: "+10.9%", label: "average incremental viewers reached by STV ads compared to linear TV"},
            ],
            sections: [
                {
                    type: "features",
                    title: "Key Features",
                    items: [
                        {
                            name: "Extensive Reach",
                            text: "Amazon Streaming TV ads enable advertisers to connect with unique audiences at scale. By advertising with Amazon Ads, advertisers can reach over 120 million unduplicated US viewers of streaming TV content.",
                        },
                        {
                            name: "Engaged Audiences",
                            text: "90% of Amazon's ad-supported STV audience watches almost two hours of content daily. You can create custom retargeting audiences based on STV engagement that can be used for mid-to-lower funnel campaigns.",
                        },
                        {
                            name: "Unique Inventory",
                            text: "Streaming TV ads can appear on Amazon owned and operated inventory such as Freevee and Twitch, as well as on leading publishers' sites across the web through Amazon Publisher Direct and third-party exchanges.",
                        },
                        {
                            name: "Incremental Reach",
                            text: "Campaigns that use both Online Video ads and Display ads see, on average, a 320% increase in detail page views and a 150% increase in purchase rates compared to display-only efforts.",
                        },
                    ],
                },
                {
                    type: "prose",
                    title: "Viewers Today Are Cutting The Cord",
                    paras: [
                        "Online TV streaming services have taken the world by storm, and more and more people are cutting the cord and canceling their traditional cable and satellite TV subscriptions. This number is estimated to grow to 46.6 million total cord-cutter households by 2024, or more than a third of all U.S. households. This presents a huge opportunity for brands to incorporate streaming TV advertising into their media strategies.",
                    ],
                },
                {
                    type: "prose",
                    title: "How Streaming TV Advertising Benefits You",
                    paras: [
                        "More people are watching more content in more places than ever before. Adding Streaming TV into your media mix allows advertisers to engage this next generation of viewers who cannot be reached with traditional TV campaigns.",
                        "90% of Amazon's ad-supported streaming TV audiences are watching an average of two hours of streaming TV content every day. This is six times more time than we spend eating, drinking, or exercising each day.",
                        "Streaming TV advertising isn’t just a place to reach audiences—it’s increasingly become the place to turn everyday moments into lasting customer connections, making it an important addition to a brand’s media mix.",
                    ],
                },
                {
                    type: "prose",
                    title: "How It Works",
                    paras: [
                        "Increase your brand's audience by appearing in streaming content such as exclusive originals on Amazon Freevee, live-streamed entertainment on Twitch, live sports including Thursday Night Football, top TV and network broadcaster apps, and Fire TV channels.",
                        "Partnering with Revive is an excellent way to start or strengthen your Amazon Streaming TV journey. Our team of experts will create a custom advertising approach with targeted campaign structures and strategies to ensure that your unique KPIs are achieved.",
                    ],
                },
            ],
        },
        {
            id: "sponsored",
            code: "SPA",
            name: "Sponsored Ads",
            long: "Sponsored Ads",
            blurb: "Keyword, product and audience targeting on Amazon search.",
            title: "Sponsored Ads",
            intro: "Sponsored Ads allow sellers to target specific keywords, demographics, and customer segments, enabling them to reach a wider audience and effectively compete in the competitive marketplace of Amazon. Amazon offers a variety of sponsored ad products, each designed to cater to specific advertising objectives and strategies.",
            stats: [],
            sections: [
                {
                    type: "features",
                    title: "Key Features",
                    items: [
                        {
                            name: "Brand Visibility",
                            text: "Sponsored Brands allow advertisers to showcase their brand logo, custom headline, and multiple products, increasing their brand visibility and awareness.",
                        },
                        {
                            name: "Targeted Advertising",
                            text: "The Sponsored Ads suite allows advertisers to target audiences using factors like keywords, product categories, viewing similar products, and customer interests, ensuring ads are shown to relevant customers actively searching for similar products.",
                        },
                        {
                            name: "Performance Tracking",
                            text: "The Sponsored Ads suite offers robust tracking capabilities that provide valuable insights into campaign effectiveness. This enables advertisers to make data-driven decisions, optimize campaigns, increase visibility, and drive conversions.",
                        },
                        {
                            name: "Reach Beyond Amazon",
                            text: "Sponsored Display enables advertisers to extend their reach beyond Amazon's marketplace, displaying ads on external websites and apps, reaching a wider audience.",
                        },
                        {
                            name: "Increased Product Visibility",
                            text: "Increase product visibility on Amazon by ensuring prominent placement in search results and product detail pages, maximizing exposure to potential customers.",
                        },
                        {
                            name: "Cost Control",
                            text: "Sponsored Ads operate on a cost-per-click (CPC) model, allowing advertisers to control their advertising spend by only paying when a shopper clicks on their ad.",
                        },
                    ],
                },
                {
                    type: "tabs",
                    title: "Sponsored Ad Products",
                    items: [
                        {
                            name: "Sponsored Products",
                            paras: [
                                "Sponsored Product Ads take up most of the sponsored placements on the first page of the SERP, making them an extremely important part of your media mix.",
                                "Our Ad Team focuses on product discoverability and ASIN granularity, allowing all products to thrive in their respective niches. We layer in revenue generating keywords to influence organic rank and ensure maximum discoverability for all ASINs.",
                            ],
                        },
                        {
                            name: "Sponsored Brands",
                            paras: [
                                "Sponsored Brand's inventory availability has improved, and enhanced features make them a great way to introduce new shoppers to your brand.",
                                "At Revive, we leverage Sponsored Brands to showcase complementary products to increase basket size, introduce shoppers to a brand via Brand Stores, and target competitor terms and ASINs to increase brand awareness. Utilizing all available Sponsored Brands placements allows us to drive new-to-brand (NTB) shoppers efficiently.",
                            ],
                        },
                        {
                            name: "Sponsored Display",
                            paras: [
                                "Sponsored Display uses Amazon’s audience insights to target shoppers' interests and behaviors, boosting conversion rates for new customers.",
                                "Revive's unique Sponsored Display approach combines defensive and offensive strategies. Defensively, we leverage Sponsored Display to encourage complementary purchases and safeguard product pages against competitors. Offensively, we target competitor pages to cultivate new, loyal brand customers.",
                            ],
                        },
                        {
                            name: "Sponsored Video",
                            paras: [
                                "Make a great first impression by captivating your audience with engaging video content in the SERP.",
                                "Sponsored Brand Video & Sponsored Display Video are effective ad units that allow brands to engage shoppers in ways they haven’t been able to before. Revive works directly with advertising partners to produce high-quality content, resulting in higher click-through and conversion rates for these ad units.",
                            ],
                        },
                    ],
                },
                {
                    type: "steps",
                    title: "How It Works",
                    lead: "Partnering with Revive is a great way to kickstart your Amazon Sponsored Ads journey. Our team of experts will curate a custom advertising approach with targeted campaign structures and strategies to ensure your unique KPIs are met.",
                    items: [
                        {
                            name: "Defining Goals",
                            text: "You will work closely with a dedicated Revive account manager to discuss your unique needs, advertising goals, target audience, and budget.",
                        },
                        {
                            name: "Strategy Development",
                            text: "Collaborate with Revive's team to devise a customized strategy that aligns with your objectives, leveraging their expertise in Amazon-sponsored ads.",
                        },
                        {
                            name: "Sponsored Ad Campaign Creation",
                            text: "Revive will create a tailored campaign strategy focusing on all available Sponsored units while leveraging category-specific best practices.",
                        },
                        {
                            name: "Reporting & Performance Monitoring",
                            text: "All Revive partners receive their unique performance dashboard, which updates in real-time. Customized reporting and AMC data insights are also available.",
                        },
                        {
                            name: "Optimization",
                            text: "Revive's team will continuously optimize your ads by refining targets, adjusting bid strategies, and making necessary optimizations to maximize ROI.",
                        },
                    ],
                },
            ],
        },
        {
            id: "display",
            code: "DSP",
            name: "Display",
            long: "Display",
            blurb: "Programmatic display on and off Amazon through Amazon DSP.",
            title: "Display",
            intro: "Amazon DSP is a demand-side platform (DSP) that enables advertisers to programmatically buy display, video, and audio ads on and off Amazon. Advertisers can reach audiences on Amazon-owned and operated sites and apps, and through Amazon Publisher Direct and third-party exchanges. You can use criteria like demographics and shopping signals to build look-alike or custom audiences.",
            stats: [],
            sections: [
                {
                    type: "features",
                    title: "Key Features",
                    items: [
                        {
                            name: "Unique Supply",
                            text: "Amazon Display campaigns allow exclusive access to serve impressions on Amazon’s owned and operated inventory, including Amazon.com, IMDb, and Twitch. Display can run on mobile, desktop and tablet.",
                        },
                        {
                            name: "Advanced Targeting",
                            text: "Amazon DSP offers access to hundreds of customer segments & data on shopper purchase history and intent.",
                            chips: [
                                "Retargeting",
                                "Lifestyle Targeting",
                                "Behavioral Targeting",
                                "In-Market Targeting",
                                "Device Targeting",
                                "AMC Targeting",
                                "Audience Lookalike",
                                "Advertiser Audiences",
                                "Contextual Targeting",
                            ],
                        },
                        {
                            name: "A/B Testing (Endemic)",
                            text: "A/B testing enables you to offer two slightly different variants of the same display ad to determine which is more effective. You can test elements like headlines, product versus lifestyle images, and background colors to determine the best combination for optimal results.",
                        },
                        {
                            name: "Extended Reach",
                            text: "Extend reach beyond Amazon properties with Amazon Publisher Direct across premium publishers and 3rd party exchanges leveraging Amazon 1st party targeting.",
                        },
                    ],
                },
                PORTFOLIO,
                {
                    type: "features",
                    title: "How Display Benefits You",
                    items: [
                        {
                            name: "Measurable",
                            text: "Using Amazon Display campaigns, you can optimize the campaign to align with your desired business outcomes. You can also understand the impact of on-site visits and conversion events on your website, as well as Amazon sales and ROAS for products sold on Amazon.",
                        },
                        {
                            name: "Cost-Effective",
                            text: "Display ads are one of the most cost-effective ad units to deliver impressions at scale to your desired audience. With our granular Amazon DSP reporting, you can understand what targeting or creative delivers the best return to optimize to drive efficiency.",
                        },
                        {
                            name: "Compliments Amazon Products",
                            text: "Display advertising can be a great clickable complement to Streaming TV campaigns. Within the Amazon DSP, we can retarget Streaming TV video viewers with a complimentary display message to increase exposure and a clickable ad to drive further action.",
                        },
                    ],
                },
                {
                    type: "prose",
                    title: "Terms and Conditions",
                    kicker: "Who can use Amazon DSP?",
                    paras: [
                        "Amazon DSP is available to both advertisers who sell products on Amazon and those who do not.",
                        "Self-service and managed-service options are available. Self-service customers are in full control of their campaigns. The managed-service option is designed for companies that want access to Amazon DSP inventory, with consultative service, or for those with limited programmatic advertising experience. The managed-service option typically requires a minimum spend of $50,000 USD.",
                    ],
                },
            ],
        },
        {
            id: "olv",
            code: "OLV",
            name: "Online Video",
            long: "Online Video",
            blurb: "Premium video inventory with cross-screen delivery.",
            title: "Online Video",
            intro: "Amazon Online Video Ads provide precise targeting, premium inventory, advanced measurement tools, and cross-screen delivery, empowering advertisers to maximize the impact and ROI of their video ad campaigns. OLV ads can drive both brand awareness and lower-funnel sales.",
            stats: [
                {value: "19 Hours", label: "Average time spend per week with digital video."},
                {value: "88%", label: "Have been convinced to buy a product/service after watching a brand video."},
                {value: "+50%", label: "Incremental viewers reached by OLV ads when paired with STV ads."},
            ],
            sections: [
                {
                    type: "prose",
                    title: "Key Features",
                    paras: [
                        "Engaging viewers through traditional media is becoming increasingly difficult. Our video ad solution allows you to reach your audience where they spend most of their time, whether it's streaming their favorite movies and shows or browsing and shopping on their favorite online sites.",
                    ],
                },
                {
                    type: "prose",
                    title: "How It Works",
                    paras: [
                        "OLV provides broad reach across exclusive and premium inventory, as well as first-party audiences powered by billions of Amazon shopping and streaming signals. This means your ads can reach audiences on Amazon-owned sites, including IMDb.com and Twitch, as well as across the web on leading third-party publisher sites through Amazon Publisher Direct and third-party exchanges. Please note that supply sources vary by locale.",
                    ],
                },
                PORTFOLIO,
            ],
        },
        {
            id: "audio",
            code: "AUD",
            name: "Audio",
            long: "Amazon Audio",
            blurb: "Non-skippable audio ads across Amazon Music, Alexa and more.",
            title: "Amazon Audio",
            intro: "Amazon audio ads are non-skippable 10-to-30-second ads that play for listeners across first-party and third-party streaming audio services. Audio ads will be heard during ad breaks across premium audio content, including exclusive first-party Amazon Music ad-supported tier, Twitch, News, and third-party Amazon Publisher Direct (APD).",
            stats: [
                {value: "2X", label: "Audio ads campaigns deliver 2X high brand favorability compared to 3rd-party benchmarks."},
                {value: "77%", label: "Amazon’s smart speaker ownership has grown by over 77% over the past 2 years."},
                {value: "1.5x", label: "Audio ads with an Alexa call-to-action are 1.5x more likely to generate purchase intent."},
            ],
            sections: [
                {
                    type: "features",
                    title: "Key Features",
                    lead: "Audio ads surface across desktop, mobile, tablet, and connected TV environments, but the majority are delivered on Alexa-enabled devices. Ads are sold on a CPM (cost-per-thousand impressions) basis.",
                    items: [
                        {
                            name: "Audio Space Leadership",
                            text: "The Alexa device currently holds a 23% market share of connected home speakers. Amazon has a unique opportunity to innovate in the audio space, as it is the only company that owns the device and inventory, and has closed-loop attribution.",
                        },
                        {
                            name: "Closed-Loop Measurement",
                            text: "Amazon Audio Ads leverage the Amazon Ad Tag and offer access to first- and third-party measurement studies.",
                        },
                        {
                            name: "Unique Targeting & Brand Safety",
                            text: "Leverage Amazon’s proprietary audiences and unique brand safety capabilities, with the option to exclude up to 5 genres and/or block news, explicit and/or unrated content.",
                        },
                        {
                            name: "Exclusive Inventory",
                            text: "Amazon has the #1 Streaming audio source on smart speakers, with exclusive inventory across Amazon Music Free Tier with 17M+ users and Alexa news. To expand our Amazon Streaming Audio audience, Amazon added 'Local Radio Publishers' to access unique, smaller publisher audio supply.",
                        },
                    ],
                },
                {
                    type: "specs",
                    title: "How It Works",
                    kicker: "Audio Creative Specs",
                    groups: [
                        {
                            name: "Audio File",
                            rows: [
                                ["Length", "10-30 Seconds, any duration in-between is acceptable"],
                                ["File Types", "WAV | MP3 | OGG"],
                                ["Volume", "at least 192 kbps · RMS normalized to -14 dBFS · Peak normalized to 0.2 dBFS"],
                                ["Max File Size", "1MB"],
                            ],
                        },
                        {
                            name: "Headline",
                            rows: [
                                ["Creative Headline", "Max 19 characters. Similar to accessibility text, should simply be the brand name and/or product advertised"],
                                ["Dimensions", "1024 x 1024 px"],
                                ["Max File Size", "750 kb"],
                                ["File Types", "JPG | PNG-8"],
                            ],
                            note: "Displays on Alexa-enabled devices with a screen, such as Echo Show.",
                        },
                    ],
                },
                {
                    type: "prose",
                    title: "Example Automotive Audio Ad",
                    paras: [
                        "These are 10 to 30 second ads, with a companion banner image that appears on screened devices (clickable only on desktop, mobile, and tablet devices). Voice interactive capabilities available.",
                    ],
                },
            ],
        },
        {
            id: "fire",
            code: "FTB",
            name: "Fire Tablet",
            long: "Fire Tablet",
            blurb: "Full-screen, interactive wake-screen storytelling.",
            title: "Fire Tablet",
            intro: "Designed for brand storytelling and deeper consideration, Fire Tablet ads are interactive and actionable, making it easier for shoppers to learn more, watch, or shop with a single click.",
            stats: [
                {value: "#2", label: "In US Tablet Sales"},
                {value: "3.5X", label: "Higher lift in brand awareness"},
                {value: "15%", label: "Represents the overlap between Fire Tablet and Fire TV users"},
                {value: "100%", label: "Fire Tablet Wake Screen offers 100% SOV of the home screen"},
            ],
            sections: [
                {
                    type: "features",
                    title: "Key Features",
                    items: [
                        {
                            name: "Customers Love Fire Tablet",
                            text: "There are tens of millions of monthly active users worldwide. The Fire HD 8 Tablet has received over 100,000 customer reviews with an average rating of 4.6 out of 5 stars. Additionally, 90% of owners report overall satisfaction with the device.",
                        },
                        {
                            name: "Engaged Audiences",
                            text: "Tablet users are typically young to middle-aged and married, with 55% having a high household income of $45k or more.",
                        },
                        {
                            name: "Unique Storytelling Experience",
                            text: "By utilizing the diverse variety of storytelling formats available on Fire Tablet, you can achieve a 10x higher click-through rate (CTR) compared to internal benchmarks.",
                        },
                        {
                            name: "Drive Awareness on Uncluttered Device",
                            text: "Fire Tablet offers full-screen, native, and high-definition ads with unduplicated reach across Fire devices. These devices have access to exclusive Amazon first-party insights and give you the option to link to your Amazon storefront or link out to your website for additional information.",
                        },
                    ],
                },
                {
                    type: "tabs",
                    title: "Creative Executions",
                    items: [
                        {
                            name: "Static & Animated Wake Screen",
                            paras: [
                                "When customers turn on their Fire device, they are presented with a full-screen, high-quality image and a call-to-action button through both static and animated wake screen ads. Animated wake screen ads offer a subtle animation that begins as soon as the device turns on, promoting more engagement.",
                                "The call-to-action buttons for each ad can link to an Amazon shopping page for products, movies, apps, etc., or a full-screen interactive experience such as a custom landing page, click-to-full-screen video, or tablet-optimized external URL.",
                            ],
                        },
                        {
                            name: "Amazon Video Ads",
                            paras: [
                                "When a customer turns on their Fire device, an inline video begins playing automatically with no sound. Tapping on the video unmutes it. Like static and animated wake screen ads, tapping on the call-to-action button unlocks their device and opens an Amazon shopping page or a full-screen interactive experience.",
                            ],
                        },
                        {
                            name: "Templated Amazon Video Ads",
                            paras: [
                                "Templated Amazon Video Ads enable advertisers to showcase a 15-second video (or less) on Fire tablet wake screens with simpler assets than those required for a standard Amazon video ad. This ad format provides a pre-made template that automatically generates creatives using a logo image, video, headline, call-to-action, and content rating (only necessary for content rated for 12/13 years or older).",
                                "When the video completes, the customer may tap on the video to watch it again. The CTA button may link to an Amazon shopping page or a full-screen interactive experience.",
                            ],
                        },
                        {
                            name: "Interactive Wake Screens",
                            paras: [
                                "Interactive Wake screen ads on Fire tablet allow shoppers to interact with an ad to explore unique features, benefits, or experiences tied to the product being advertised. By providing a hands-on experience, advertisers can reveal unique product through various interactive components such as changing color/message, product demos, etc.",
                                "This includes an animated background (10 seconds maximum) that tells a sequential story, a point in the ad experience where the background video pauses and waits for user interaction (up to 3 per), and a transparent area on the wake screen where the user can tap to continue the experience.",
                            ],
                        },
                        {
                            name: "Panels",
                            paras: [
                                "A wake screen with panels allows customers to flip through up to three \"panels\" of content in one creative. Tapping on each thumbnail opens a different ad experience, each with its own background and call-to-action button. Panels is compatible and can be combined with several other creative executions available on Fire tablet.",
                                "The first panel can be either static or animated, and may include autoplay video or click-to-full-screen video. The second and third panels can be either a static wake screen or click-to-full-screen video.",
                            ],
                        },
                    ],
                },
            ],
        },
        {
            id: "twitch",
            code: "TWI",
            name: "Twitch",
            long: "Twitch",
            blurb: "Live, young and engaged audiences on and off Twitch.",
            title: "Twitch",
            intro: "Twitch is where creators make live content, young & engaged viewers tune in, communities form around similar interests, and brands empower broadcasters and reach engaged viewers. Through programmatic access in Amazon’s DSP, brands are able to access Video, Display, and Sponsored Display inventory on Twitch— While also reaching Twitch audiences on and off the platform!",
            stats: [
                {value: "71%", label: "of these next gen viewers are young adults age 16-34"},
                {value: "$125K", label: "Average HHI"},
                {value: "166", label: "Index: feel represented in the advertising they see"},
                {value: "142", label: "Index: tend to buy the brands they see advertised"},
            ],
            sections: [
                {
                    type: "bars",
                    title: "Top Interests",
                    items: [
                        {label: "Music", value: 69},
                        {label: "Gaming", value: 68},
                        {label: "Food & Drink", value: 62},
                        {label: "Television", value: 61},
                        {label: "Cooking", value: 59},
                        {label: "Eating Out", value: 52},
                        {label: "Science", value: 52},
                    ],
                },
                {
                    type: "list",
                    title: "Twitch’s Audience",
                    lead: "Use Twitch’s large community of engaged gamers, making it a great way to connect with Millennials + Gen Z in an authentic way.",
                    items: [
                        "The median age of Twitch viewers is 29 years old.",
                        "Average household income of the Twitch audience is $112K.",
                        "The Twitch audience is 75% male and 25% female.",
                        "54% of users would buy a product/service for the community experience.",
                        "Video ads viewed 8x longer than Facebook & 2x longer than YouTube.",
                        "The audience demographic is young, with 50% aged 18-34 and 21% aged 13-17.",
                    ],
                },
                {
                    type: "stats",
                    title: "Massive Reach & Engagement",
                    items: [
                        {value: "17.55MM", label: "Daily Average Visitors"},
                        {value: "2.6MM", label: "Average Viewers At Any Given Time"},
                        {value: "83MM", label: "Monthly Unique Visitors in the U.S."},
                        {value: "4MM+", label: "Daily Average Visitors in the U.S."},
                    ],
                },
                {
                    type: "chips",
                    title: "Reach Users Both On & Off Twitch",
                    items: [
                        "Twitch Game Viewers",
                        "Top Game Viewers",
                        "Twitch Sport Viewer",
                        "Console Viewers",
                        "Mobile Game Viewers",
                        "PC Game Viewers",
                        "New Game Viewers",
                        "Esports Viewers",
                    ],
                },
                {
                    type: "prose",
                    title: "How It Works",
                    paras: [
                        "Whether it’s running from zombies, playing in esports tournaments, taking lessons from a chess Grandmaster, watching a drag performance, or enjoying a concert—7 million unique streamers go live on Twitch every month to share these experiences with their audiences. Partner with Revive to unlock the full potential of this engaged, extensive audience.",
                    ],
                },
                {
                    type: "specs",
                    title: "Terms & Conditions",
                    lead: "Twitch does not allow the use of any unapproved 3rd party ad technologies. Twitch requires all ads and 3rd party vendors to be SSL-compliant. All components of video and display ads including creative and tracking must be provided as and able to serve via SSL (HTTPS).",
                    groups: [
                        {
                            name: "Supported 3rd Party Vendors",
                            rows: [
                                ["Vendors", "DCM · Amazon Ad Server · Flashtalking"],
                            ],
                        },
                        {
                            name: "3rd Party Tracking",
                            rows: [
                                ["Third Party HTML", "Standard Javascript tag"],
                                ["HTML5 Initial Load", "100KB"],
                            ],
                        },
                    ],
                },
            ],
        },
    ];

    // Live page: /expertise-page/insurance-and-amazon-ads (listed as "Financial Services" under Vertical Expertise).
    RV.verticals = {
        "financial-services": {
            id: "financial-services",
            name: "Financial Services",
            eyebrow: "Vertical Expertise · Financial Services",
            title: "Businesses need a fresh approach to audience engagement and effective targeting.",
            kicker: "In the era of data privacy,",
            intro: "Revive & Amazon are here to help!",
            // "Revive In Action" on the live page, then the financial-services case studies.
            cases: [
                "auto-dealership-amc-path",
                "stv-purchases-through-amc",
                "custom-audiences-spend-efficiency",
                "financial-podcast-audio",
                "predictive-audiences",
                "financial-services-first-party-data",
            ],
            sections: [
                {
                    type: "features",
                    title: "Insurance Industry Trends 2024",
                    lead: "Staying ahead of the curve and adapting with consumer expectations",
                    items: [
                        {
                            name: "AI and Machine Learning Technology presents enhanced opportunity to create better consumer experiences",
                            points: ["Improved operational efficiency", "New analytics insights to predict risk exposures"],
                        },
                        {
                            name: "Direct to Consumer Distribution",
                            points: [
                                "Demand from younger buyers for easier ways to buy products directly online",
                                "Increased speed and end to end customer experience",
                            ],
                        },
                        {
                            name: "Property and Casualty insurance expected to grow (CAGR) 25% until 2030",
                            points: [
                                "Increasing value to leverage media to reach younger audiences and cross sector collaborations to market at the point of sale",
                                "Increased usage of internet enabled home appliances and sensors to protect against expensive risks (water leaks, climate related damages)",
                            ],
                        },
                        {
                            name: "Cyber Insurance Demand Rise",
                            points: ["Increased cyber security risks and demand for insurance with a need for insurers to deliver coverage at a reasonable cost"],
                        },
                    ],
                },
                {
                    type: "features",
                    title: "The Amazon Opportunity",
                    items: [
                        {
                            name: "Leverage Amazon’s Inventory and Data to Understand Customer Behavior",
                            text: "It’s no secret that the use of connected-home technology, such as Fire TV and Alexa-enabled devices, is on the rise. In fact, 76.8% of households own a connected TV, and 74% with at least one smart-home device also have a smart speaker. Regardless of where or how these devices are used, brands can leverage these channels to connect with their audiences.",
                        },
                        {
                            name: "Understand the Total Household Penetration and Incremental Reach Opportunity of Your Audience",
                            points: [
                                "Amazon Ads planning tools allow you to forecast Streaming TV and Audio Ads household reach, GRPs and incremental opportunity.",
                                "In addition you can access incremental reach to linear TV, optimizing for maximum impact.",
                                "Reach can be captured at the household or individual level based on selected demographics, frequency and content preferences.",
                            ],
                        },
                        {
                            name: "Maximize Your Incremental Reach",
                            points: [
                                "Minimal overlap with other larger streaming platforms",
                                "Increase household penetration with incremental reach compared to linear TV",
                            ],
                        },
                        {
                            name: "The Impending Cookie Crumble",
                            text: "Amazon's logged-in user and first-party data approach enables advertisers to ascend the challenges posed by the depreciation of cookies, as third-party cookies lose effectiveness, privacy regulations increase, and device identifiers change.",
                        },
                        {
                            name: "Local Targeting Accuracy at Scale",
                            text: "Amazon enhances targeting accuracy by utilizing the account holder's primary shipping address to pinpoint the audience's location. Collaborating with Amazon can boost the efficiency of impressions delivered within a designated market area (DMA) or zip code, on average, by 30%.",
                        },
                    ],
                },
                {
                    type: "specs",
                    title: "How Insurance Companies are Utilizing Amazon Today",
                    lead: "Amazon presents a unique opportunity for Insurance companies to understand demographics of those in-market for insurances, reach audiences during key life event moments and understand more about buying behavior of their own high-value customers.",
                    kicker: "1 Month | STV | Frequency: 10X in 31 Days",
                    groups: [
                        {
                            name: "Amazon 1P Audience Type",
                            rows: [
                                ["In-Market", "Financial Services · Financial Risk Management Books · Auto Insurance"],
                                ["Contextual", "Credit & Payment Cards"],
                                ["Life Event", "New Parent · Getting Married · Recently Moved"],
                            ],
                            note: "To be exact there are over 16.9 million unique users available across Streaming TV for Insurance companies to reach. (Based on 1 month flight with 10X or less impressions)",
                        },
                    ],
                },
                {
                    type: "features",
                    title: "The Revive Difference",
                    items: [
                        {
                            name: "Smart Audience Discovery",
                            text: "Leveraging Amazon Marketing Cloud (AMC), Revive's vertical insights, and customer 1P data, we enable advertisers to identify high-performing audiences for advanced targeting, building data-driven campaigns optimized from the first impression. This approach eliminates guesswork, ensuring your ad dollars work harder from the start.",
                        },
                        {
                            name: "Recommended Optimal Media Mix & Frequency",
                            text: "We streamline your media mix based on your specific vertical and campaign KPIs. With midflight automated optimizations and tailored frequency audiences, we ensure efficient media spend distribution. Our goal: maximum impact for every ad dollar, zero waste.",
                        },
                        {
                            name: "Customized Partner Portal",
                            text: "Our customized partner portal streamlines the process for booking, provides updates on campaign status and pacing, offers real-time reporting, resources like Ad Tag 2.0 support, access to Betas and Product Pages, as well as the latest news and updates relevant to you.",
                        },
                        {
                            name: "Proprietary Reporting & Insights",
                            text: "Our customized reporting dashboards, powered by a proprietary DSP API reporting tool, allow for quick template creation tailored to client needs and increase product overlap. These dashboards offer real-time analytics with filters tailored to your primary KPIs, and can be white-labeled with your agency's colors.",
                        },
                    ],
                },
            ],
            offer: {
                title: "Get a free audience discovery report",
                text: "Uncover who your audience is on Amazon and how you can connect with them more effectively.",
                cta: "Let's get started",
            },
        },
    };

    RV.channelById = Object.fromEntries(RV.channels.map((c, i) => [c.id, {...c, num: i + 1}]));
    RV.channels = RV.channels.map((c) => RV.channelById[c.id]);
})();
