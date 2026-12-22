export type ServiceBlock = {
  title: string;
  body: string;
};

export type ServiceFaq = {
  q: string;
  a: string;
};

export type ServiceDetail = {
  hero: string;
  heroBody: string;
  whyTitle: string;
  whyBody: string;
  whyPoints: readonly string[];
  featuresTitle: string;
  features: readonly ServiceBlock[];
  offeringsTitle: string;
  offerings: readonly ServiceBlock[];
  processTitle: string;
  processBody: string;
  process: readonly ServiceBlock[];
  faqs: readonly ServiceFaq[];
  ctaTitle: string;
  ctaBody: string;
};

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  'digital-marketing': {
    hero: 'Digital Marketing Solutions That Drive Growth',
    heroBody:
      'At ZeeShad, we help businesses succeed online. We handle the brand work needed to grow your business and increase sales, whether you need more visitors, more leads, or more booked work.',
    whyTitle: 'How we help your business',
    whyBody:
      'We make sure every part of your online presence works together to grow your business.',
    whyPoints: [
      'Grow your brand: build trust and awareness with your audience.',
      'Reach the right people: connect with the customers who matter most.',
      'Turn visitors into customers: help more people find and choose your offer.',
      'Keep getting better: monitor results and improve campaigns for better performance.',
    ],
    featuresTitle: 'Digital marketing services',
    features: [
      {
        title: 'Pay Per Click Advertising',
        body: 'Reach your ideal audience with targeted PPC campaigns that deliver measurable results.',
      },
      {
        title: 'Social Media Marketing',
        body: 'Grow your brand, engage your audience, and drive conversions across major social platforms.',
      },
      {
        title: 'Content Marketing',
        body: 'Build trust, authority, and organic visibility through valuable, high-quality content.',
      },
      {
        title: 'Email Marketing',
        body: 'Follow up leads and stay in touch with customers through planned sequences and campaigns.',
      },
      {
        title: 'Performance Marketing',
        body: 'Run paid campaigns against a clear target, then adjust spend and creative each week.',
      },
      {
        title: 'Channel reporting',
        body: 'See what ran, what changed, and which enquiries came in, in language you can use.',
      },
    ],
    offeringsTitle: 'Why businesses choose ZeeShad',
    offerings: [
      {
        title: 'We make marketing simple',
        body: 'Digital marketing can feel complicated. ZeeShad divides the work into clear steps, from campaign planning to analysis, with easy reports and direct communication.',
      },
      {
        title: 'Your success is the goal',
        body: 'We measure the work by your results: more traffic, more leads, or more sales. You get a team that stays with the plan after the first campaign goes live.',
      },
      {
        title: 'A plan that fits the business',
        body: 'Just having a website is not enough. We create a digital marketing strategy around the growth you actually need.',
      },
    ],
    processTitle: 'Digital marketing process',
    processBody:
      'Our digital marketing process focuses on strategy, execution, and optimization to deliver consistent growth.',
    process: [
      { title: 'Research and market analysis', body: 'We analyze your industry, competitors, and target audience to define opportunities.' },
      { title: 'Strategy planning', body: 'We craft a tailored marketing strategy aligned with your business goals.' },
      { title: 'Content creation', body: 'Compelling visuals, ads, and copy that connect with your audience.' },
      { title: 'Campaign execution', body: 'Performance-driven campaigns across digital platforms.' },
      { title: 'Monitoring and optimization', body: 'Continuous tracking so spend and creative keep improving.' },
      { title: 'Reporting and growth', body: 'Insights-driven reports that show what to scale next.' },
    ],
    faqs: [
      {
        q: 'Which channels do you run?',
        a: 'Social media, content, email, performance marketing, and pay-per-click advertising. We start with the channels that match your offer and audience.',
      },
      {
        q: 'Do you work with businesses in the US?',
        a: 'Yes. ZeeShad works with businesses in the United States and worldwide. Calls for US clients are booked in US business hours.',
      },
      {
        q: 'How do we start?',
        a: 'Book a scoping call. We confirm the goal, the channels, and a written next step before campaign work begins.',
      },
    ],
    ctaTitle: 'Ready to grow your business online?',
    ctaBody:
      'Let us create a digital marketing strategy tailored to your goals. Whether you want more traffic, more leads, or more sales, we can map the next step with you.',
  },
  'social-media-marketing': {
    hero: 'Social Media Marketing Services That Build Real Connections',
    heroBody:
      'Your customers scroll every day. The question is whether they scroll past you or stop for you. At ZeeShad, we help businesses use social media with a clear strategy, creative, and consistency across Facebook, Instagram, LinkedIn, TikTok, and X.',
    whyTitle: 'Why social media marketing matters',
    whyBody:
      'Social media is where your customers spend a large part of their day. Social media marketing keeps your brand visible, trusted, and memorable. Management and advertising help turn cold audiences into followers and followers into buyers.',
    whyPoints: [
      'Stay visible where buyers already spend time',
      'Build trust with consistent, useful posts',
      'Turn engagement into conversations and enquiries',
      'Use paid social when organic reach is not enough',
    ],
    featuresTitle: 'Key features of our social media marketing services',
    features: [
      {
        title: 'Full social media strategy',
        body: 'We build complete strategies for your business goals and audience, giving social media a clear direction instead of random posting.',
      },
      {
        title: 'Content creation and scheduling',
        body: 'From visuals to captions, we handle the content process and schedule posts for consistent visibility and engagement.',
      },
      {
        title: 'Paid social campaign management',
        body: 'We create and optimize ad campaigns across major platforms so the budget is aimed at the people most likely to act.',
      },
      {
        title: 'Community and audience engagement',
        body: 'We handle comments, messages, and collaborations to keep your target market interested in the brand.',
      },
      {
        title: 'Analytics and performance tracking',
        body: 'We use data from each campaign to see what worked and improve results week after week.',
      },
      {
        title: 'Influencer collaboration management',
        body: 'We help you find and work with influencers who can share the brand with a wider, more targeted audience.',
      },
    ],
    offeringsTitle: 'Social media marketing services',
    offerings: [
      { title: 'Facebook Marketing', body: 'Reach your ideal audience with strategic campaigns, engaging content, and ads built for clicks and conversions.' },
      { title: 'Instagram Marketing', body: 'Showcase the brand with posts, Reels, and ads designed to increase followers, engagement, and sales.' },
      { title: 'LinkedIn Marketing', body: 'Build professional credibility, reach decision-makers, and generate B2B leads with targeted content and ads.' },
      { title: 'X Marketing', body: 'Drive conversations, brand visibility, and real-time engagement with tailored posts and relevant topics.' },
      { title: 'TikTok and Reels', body: 'Capture attention with short-form videos and campaign creative made for fast-scrolling audiences.' },
    ],
    processTitle: 'Our social media marketing process',
    processBody: 'A clear path from audit to reporting, so every post and ad has a job.',
    process: [
      { title: 'Audit your current presence', body: 'We review what is working, what is missing, and where more reach is possible.' },
      { title: 'Build platform-specific strategies', body: 'Each platform works differently, so the plan matches Instagram, Facebook, LinkedIn, TikTok, or the channels that fit your brand.' },
      { title: 'Create content people want to see', body: 'We make visuals, captions, and formats that match your brand voice and attract the right audience.' },
      { title: 'Launch organic and paid campaigns', body: 'Organic posts and targeted ads help you reach more people and bring in more leads.' },
      { title: 'Monitor, analyze, and optimize', body: 'We track performance and adjust campaigns so the budget is used efficiently.' },
      { title: 'Deliver clear reporting', body: 'You get reports on growth, engagement, conversions, and the next activities.' },
    ],
    faqs: [
      {
        q: 'Which platforms do you manage?',
        a: 'Facebook, Instagram, LinkedIn, TikTok, and X, chosen according to where your buyers already spend time.',
      },
      {
        q: 'Do you run paid social as well as organic posts?',
        a: 'Yes. Organic content builds the presence. Paid social is added when the scope includes ads.',
      },
      {
        q: 'Will I see what went live?',
        a: 'Yes. You approve the plan and can review what was published and how it performed.',
      },
    ],
    ctaTitle: 'Ready to take your social media to the next level?',
    ctaBody:
      'If social media is not delivering the results you hoped for, ZeeShad can build a system for growth, engagement, and real business results.',
  },
  'content-marketing': {
    hero: 'Content Marketing Services',
    heroBody:
      'Content marketing is about creating value your audience actually wants to read, watch, or learn from. When the content works, people trust you before they speak to you. At ZeeShad, we help your brand stay visible, useful, and memorable through a clear content strategy and SEO content creation.',
    whyTitle: 'Why content marketing matters today',
    whyBody:
      'The brand people choose is often the one that gave them the most helpful content. If your website feels quiet or engagement is dropping, the right content strategy can bring the audience back.',
    whyPoints: [
      'Builds real trust',
      'Brings steady organic traffic',
      'Connects before the sales stage',
      'Strengthens long-term authority',
    ],
    featuresTitle: 'What we offer in content marketing',
    features: [
      {
        title: 'Blog articles and website content',
        body: 'We write blogs, landing pages, and website content that answer questions, resolve problems, and help customers feel confident choosing your brand.',
      },
      {
        title: 'Video content and visual storytelling',
        body: 'Short videos, explainer clips, and visual stories that carry the message on websites, social media, and campaigns.',
      },
      {
        title: 'Infographics, eBooks, and whitepapers',
        body: 'High-value resources that educate, build authority, and capture leads already interested in your solutions.',
      },
      {
        title: 'Full content strategy and planning',
        body: 'A clear plan for what to publish, when to publish it, and how each piece supports a growth objective.',
      },
      {
        title: 'Audience research and personas',
        body: 'We study pain points, habits, questions, and expectations, then write for that audience specifically.',
      },
      {
        title: 'SEO content creation',
        body: 'Creative, search-aware pages that can rank, stay relevant, and bring organic traffic over time.',
      },
    ],
    offeringsTitle: 'What you gain with content marketing',
    offerings: [
      { title: 'Higher organic traffic', body: 'Helpful content published regularly gives search engines more useful pages to show.' },
      { title: 'Authority and trust', body: 'Brands that educate their customers become the ones people trust when they are ready to buy.' },
      { title: 'Stronger engagement', body: 'Good content keeps people reading, watching, sharing, and coming back.' },
      { title: 'More leads and conversions', body: 'Content guides the audience from awareness to interest to action without pressure.' },
    ],
    processTitle: 'Our content marketing process',
    processBody: 'Research first, then a plan, then content that can be published and improved.',
    process: [
      { title: 'Audience and competitor research', body: 'We analyze your industry, audience, and main competitors so the content can stand apart.' },
      { title: 'Strategy mapping', body: 'We create a content plan aligned with your business objectives. Each topic and format has a purpose.' },
      { title: 'Creation of optimized content', body: 'We create content that is useful, easy to read, and structured for search.' },
      { title: 'Publishing and distribution', body: 'We publish on the website, blog, email, and social channels so the work reaches more people.' },
      { title: 'Tracking and improvement', body: 'We monitor what works and adjust the plan to keep improving results.' },
    ],
    faqs: [
      {
        q: 'Do you write website pages as well as blogs?',
        a: 'Yes. Content marketing here includes website copy, articles, and campaign assets that other channels can reuse.',
      },
      {
        q: 'Is the content written for search?',
        a: 'Yes. Pages are planned around buyer questions and structured so search engines can understand them.',
      },
      {
        q: 'Can content support ads and email?',
        a: 'Yes. The same ideas can be reused in social posts, paid campaigns, and follow-up emails.',
      },
    ],
    ctaTitle: 'Ready to build content that converts?',
    ctaBody:
      'Tell us what you want to achieve. ZeeShad will create a content strategy that turns those goals into useful pages, articles, and campaign assets.',
  },
  'email-marketing': {
    hero: 'Email Marketing That Follows Up While the Lead Is Still Warm',
    heroBody:
      'Email and SMS campaigns work best when they are planned, automated, and tied to the offer. At ZeeShad, we set up the list, write the sequence, and send campaigns that keep new enquiries moving instead of sitting in an inbox.',
    whyTitle: 'Why email marketing still matters',
    whyBody:
      'A new lead cools quickly if nobody follows up. Email marketing gives every enquiry a path: a welcome, a useful next message, and a clear invitation to talk.',
    whyPoints: [
      'Follow up new enquiries without relying on memory',
      'Stay in touch with customers after the first sale',
      'Support launches, offers, and seasonal campaigns',
      'See who opened, clicked, and replied',
    ],
    featuresTitle: 'Email marketing services',
    features: [
      { title: 'List setup and hygiene', body: 'We organize the list, forms, and basic segments so the right people receive the right message.' },
      { title: 'Welcome and nurture sequences', body: 'New contacts get a planned series of emails that explain the offer and invite the next step.' },
      { title: 'Campaign emails', body: 'Launch, offer, and update emails written to match the brand and the current promotion.' },
      { title: 'Marketing automation', body: 'Email and SMS workflows that send the next message when someone takes a defined action.' },
      { title: 'Funnel and landing follow-up', body: 'Campaign traffic can land on a page, then continue the conversation by email.' },
      { title: 'Reporting', body: 'Basic reporting on sends, opens, clicks, and replies so you can see what the sequence is doing.' },
    ],
    offeringsTitle: 'What email marketing can cover',
    offerings: [
      { title: 'Lead follow-up', body: 'A fast, written response path for people who just enquired.' },
      { title: 'Customer updates', body: 'Useful notes that keep existing customers informed without flooding the inbox.' },
      { title: 'Offer campaigns', body: 'Timed emails for promotions, events, and new services.' },
      { title: 'Re-engagement', body: 'A short sequence for contacts who went quiet, with a clear reason to reply.' },
    ],
    processTitle: 'Our email marketing process',
    processBody: 'Set up the path, write the messages, then send and review.',
    process: [
      { title: 'Offer and audience review', body: 'We confirm who the emails are for and what action each message should invite.' },
      { title: 'List and tool setup', body: 'Forms, lists, and sending setup are put in place before the first campaign.' },
      { title: 'Sequence writing', body: 'Welcome, nurture, and campaign emails are written in the brand voice.' },
      { title: 'Automation and testing', body: 'Triggers, delays, and test sends are checked before anything goes to the full list.' },
      { title: 'Send and review', body: 'Campaigns go out on the agreed schedule, then we review opens, clicks, and replies.' },
    ],
    faqs: [
      {
        q: 'Do you write the emails?',
        a: 'Yes. We write the sequence and campaign emails, then send them after you approve the plan.',
      },
      {
        q: 'Can email connect to the website forms?',
        a: 'Yes. New enquiries can enter a follow-up sequence instead of waiting in a shared inbox.',
      },
      {
        q: 'Do you send SMS as well?',
        a: 'SMS can be included when the scope and the audience call for it. Email remains the core of this service.',
      },
    ],
    ctaTitle: 'Ready to follow up every new enquiry?',
    ctaBody:
      'Tell us how leads arrive today. ZeeShad will map a welcome and nurture path that keeps the conversation moving.',
  },
  'performance-marketing': {
    hero: 'Performance Marketing Built Around the Number That Matters',
    heroBody:
      'Performance marketing means ads, landing paths, and tracking set up against a target such as cost per lead or booked jobs. At ZeeShad, we review the numbers and change what is not working.',
    whyTitle: 'Why choose performance marketing',
    whyBody:
      'Paid campaigns should be judged on business results, not clicks alone. We set a written target before spend starts and keep the reporting readable.',
    whyPoints: [
      'A written target before spend starts',
      'Tracking for leads and booked work',
      'Budget used against high-intent audiences',
      'Weekly review of spend and results',
    ],
    featuresTitle: 'Key features of performance marketing',
    features: [
      { title: 'Goal and offer setup', body: 'We define the number that needs to move and the offer the campaign will promote.' },
      { title: 'Audience and channel choice', body: 'Search, social, and remarketing are chosen according to where buyers are ready to act.' },
      { title: 'Landing path', body: 'Clicks go to a page that continues the same offer, with a clear enquiry or booking step.' },
      { title: 'Conversion tracking', body: 'Leads, calls, and key actions are tracked so spend can be judged against results.' },
      { title: 'Creative and offer tests', body: 'We test ads, audiences, and landing messages to improve cost and conversion.' },
      { title: 'Weekly optimization', body: 'Underperforming ads and audiences are reduced. What is working gets more of the budget.' },
    ],
    offeringsTitle: 'Where performance campaigns can run',
    offerings: [
      { title: 'Paid search', body: 'Capture people already looking for the service.' },
      { title: 'Paid social', body: 'Reach defined audiences with offer-led creative.' },
      { title: 'Remarketing', body: 'Bring back visitors who already showed interest.' },
      { title: 'Lead campaigns', body: 'Optimize toward enquiries and booked conversations, not vanity metrics.' },
    ],
    processTitle: 'Performance marketing process',
    processBody: 'Target first, then tracking, then weekly changes.',
    process: [
      { title: 'Define the target', body: 'We agree the result that matters: leads, bookings, or another commercial number.' },
      { title: 'Set tracking', body: 'Forms, calls, and key actions are measured before spend scales.' },
      { title: 'Launch the campaigns', body: 'Ads, audiences, and landing paths go live against the agreed offer.' },
      { title: 'Review each week', body: 'Spend, cost, and lead quality are reviewed, then the campaign is adjusted.' },
      { title: 'Scale what works', body: 'Once the numbers hold, budget and targeting expand around the winning setup.' },
    ],
    faqs: [
      {
        q: 'How is this different from pay-per-click advertising?',
        a: 'Pay-per-click focuses on search and paid ads. Performance marketing is the wider paid system: target, tracking, landing path, and weekly optimization.',
      },
      {
        q: 'Do you report every week?',
        a: 'Yes. You get a clear note on spend, results, and what changed.',
      },
      {
        q: 'Whose ad account is used?',
        a: 'The accounts stay in your name. ZeeShad works inside them.',
      },
    ],
    ctaTitle: 'Ready to judge ads on real results?',
    ctaBody:
      'Tell us the number that needs to move. ZeeShad will set the target, tracking, and first campaign plan around it.',
  },
  'pay-per-click-advertising': {
    hero: 'Drive Instant Traffic, Quality Leads, and Stronger Returns',
    heroBody:
      'Your customers are searching right now. With PPC services and careful Google Ads management, your brand can appear in front of people ready to click, explore, and enquire. At ZeeShad, we make paid search measurable through targeting, continuous optimization, and transparent reporting.',
    whyTitle: 'Why choose our PPC services',
    whyBody:
      'PPC is built to put the offer in front of high-intent customers and show what each click produced.',
    whyPoints: [
      'Fast, measurable results with full performance tracking',
      'Budget-optimized campaigns that reduce cost per lead',
      'Advanced targeting to reach high-intent customers',
      'A/B testing for continuous improvement',
      'Transparent reporting with clear insights',
    ],
    featuresTitle: 'Key features of PPC and Google Ads',
    features: [
      { title: 'Keyword research and selection', body: 'We identify search terms your ideal customers actually use, so ads show for high-intent searches.' },
      { title: 'Competitor analysis', body: 'We review competitor ads, keywords, and offers to find openings for your campaigns.' },
      { title: 'Campaign setup and optimization', body: 'Campaigns are designed for Search, Display, Shopping, and other agreed formats, then refined.' },
      { title: 'Budget management and bidding', body: 'Ad spend is handled strategically so more of the budget goes to conversions.' },
      { title: 'Conversion tracking and analytics', body: 'Clicks and actions are monitored so you know what is working and what needs improvement.' },
      { title: 'A/B testing', body: 'We test ads, landing pages, and calls to action to improve engagement and return.' },
    ],
    offeringsTitle: 'PPC and Google Ads services',
    offerings: [
      { title: 'Search Ads', body: 'High-intent search campaigns that place the business in front of people ready to buy or enquire.' },
      { title: 'Display Ads', body: 'Visual ads placed to increase visibility and bring interested audiences back to the offer.' },
      { title: 'Shopping Ads', body: 'Product feed and bidding work that helps items stand out for ecommerce searches.' },
      { title: 'YouTube Ads', body: 'Video campaigns that increase reach, views, and conversions with a clear story.' },
      { title: 'Remarketing', body: 'Ads for people who already visited or engaged, with a message that matches that interest.' },
    ],
    processTitle: 'Our PPC workflow',
    processBody: 'From goals to scaling, each step is written down and reviewed.',
    process: [
      { title: 'Understand goals and audience', body: 'We start with your goals and customer behaviour so the campaign aims at a real outcome.' },
      { title: 'Keyword research and competitor study', body: 'Intent-based keywords and competitor tactics shape a campaign that can win the right clicks.' },
      { title: 'Campaign setup', body: 'Search, Display, Shopping, or YouTube campaigns are built in a clean, organized structure.' },
      { title: 'Optimization and monitoring', body: 'Bids, keywords, and ad copy are refined, and weak parts of the campaign are removed.' },
      { title: 'Reporting with insights', body: 'You receive clear reports on what worked, what improved, and how the campaign is growing.' },
      { title: 'Scaling', body: 'When performance holds, we scale what is working with budget, targeting, and new ad formats.' },
    ],
    faqs: [
      {
        q: 'Do you manage Google Ads?',
        a: 'Yes. Pay-per-click work includes Google Ads setup, optimization, and reporting, plus other paid formats when they fit the offer.',
      },
      {
        q: 'Will ads send people to a matching page?',
        a: 'Yes. Campaigns should land on a page that continues the same offer, not a generic homepage.',
      },
      {
        q: 'How do you report results?',
        a: 'You see spend, clicks, leads, and the changes we made, in plain language.',
      },
    ],
    ctaTitle: 'Ready to make your ads work harder?',
    ctaBody:
      'If current ads are not converting, ZeeShad can build a PPC plan around smarter spending, tighter targeting, and clearer conversions.',
  },
  'digital-solutions': {
    hero: 'Digital Solutions Built Around How the Business Works',
    heroBody:
      'ZeeShad designs and builds websites, mobile apps, and custom software that help businesses operate, sell, and support customers online. From a first website to a custom system, the work is scoped in writing and delivered in reviewable milestones.',
    whyTitle: 'Why a joined-up digital solution matters',
    whyBody:
      'A website, an app, and internal software should support the same business. We plan the pieces around the process you already run, then build what is needed first.',
    whyPoints: [
      'A clear scope before design or build starts',
      'Screens and flows agreed with the people who will use them',
      'Working software reviewed at each milestone',
      'Handover of code, accounts, and access',
    ],
    featuresTitle: 'Digital solutions we deliver',
    features: [
      { title: 'Website Development', body: 'Fast, modern, user-friendly websites that explain the offer and make enquiry simple.' },
      { title: 'Mobile App Development', body: 'Secure, scalable apps for customers or staff, scoped to the jobs the app must do first.' },
      { title: 'Custom Software Solutions', body: 'Internal tools and custom systems that improve workflows and replace spreadsheet workarounds.' },
      { title: 'Responsive design', body: 'Layouts that work on phone, tablet, and desktop.' },
      { title: 'Integrations', body: 'Connections to the tools, payments, and data the business already uses.' },
      { title: 'Handover and support', body: 'Accounts, files, and access handed over, with a support path after launch.' },
    ],
    offeringsTitle: 'What you can start with',
    offerings: [
      { title: 'A new business website', body: 'A clear site that builds trust and makes it easy to enquire.' },
      { title: 'A first app release', body: 'The core tasks, designed and built so users can complete them.' },
      { title: 'A custom internal tool', body: 'Software for the process that generic products do not fit.' },
      { title: 'A rebuild of an existing system', body: 'A cleaner, faster replacement when the current site or tool is holding the business back.' },
    ],
    processTitle: 'How a digital solutions project runs',
    processBody: 'Discovery, design, build, and handover, with working reviews along the way.',
    process: [
      { title: 'Discovery', body: 'We understand your goals, users, and the current process.' },
      { title: 'Planning', body: 'We map the scope, structure, and first release.' },
      { title: 'Design', body: 'We design the screens and flows around the tasks that matter.' },
      { title: 'Development', body: 'We build with clean, modern code and review working software in milestones.' },
      { title: 'Testing', body: 'We check responsiveness, security, and the agreed acceptance points.' },
      { title: 'Launch and handover', body: 'The product goes live, and accounts, files, and access are handed over.' },
    ],
    faqs: [
      {
        q: 'Can we start with one product?',
        a: 'Yes. Many engagements start with a website, an app, or one custom tool, then expand.',
      },
      {
        q: 'Do we own the work?',
        a: 'Code, data, and accounts for custom builds are yours as agreed in the engagement.',
      },
      {
        q: 'How do we begin?',
        a: 'Book a scoping call. You receive a written scope before build starts.',
      },
    ],
    ctaTitle: 'Have a website, app, or software project in mind?',
    ctaBody:
      'Tell us what the business needs to do. ZeeShad will help you decide which digital solution should come first.',
  },
  'website-development': {
    hero: 'Web Design and Development Services',
    heroBody:
      'Your website is often the first impression of your brand. It should tell your story, build trust, and encourage people to take action. ZeeShad develops websites that are attractive and useful as a sales tool. Whether you are building from scratch, refreshing an old site, or launching a landing page, we focus on speed, security, and design that supports real results.',
    whyTitle: 'Why your business needs a high-performance website',
    whyBody:
      'Your website acts as an online sales team, working for you around the clock. A well-built site helps you attract the right audience and turn visits into enquiries.',
    whyPoints: [
      'Attract the right audience',
      'Generate quality leads',
      'Build trust and credibility',
      'Increase sales and conversions',
      'Deliver a smooth user experience',
      'Strengthen brand visibility',
    ],
    featuresTitle: 'Web design and development services',
    features: [
      { title: 'Responsive web design', body: 'Mobile-friendly, fast, user-focused websites for every screen size.' },
      { title: 'E-commerce websites', body: 'Secure online stores with a smooth shopping experience.' },
      { title: 'Corporate websites', body: 'Professional sites that showcase the brand and its services.' },
      { title: 'Landing pages', body: 'Focused, conversion-driven pages for campaigns, products, and promotions.' },
      { title: 'Website maintenance', body: 'Ongoing updates, security, and technical care to keep the site running.' },
      { title: 'WordPress development', body: 'WordPress builds and updates, with plugin care and technical maintenance.' },
      { title: 'Custom website development', body: 'Tailored sites when a template cannot carry the offer or the workflow.' },
      { title: 'CMS websites', body: 'Flexible content management so your team can update the pages that change.' },
    ],
    offeringsTitle: 'Tools we use for web development',
    offerings: [
      { title: 'Front end', body: 'React, JavaScript, TypeScript, HTML, and CSS for fast, modern interfaces.' },
      { title: 'CMS and commerce', body: 'WordPress, WooCommerce, Shopify, and related content tools.' },
      { title: 'Design', body: 'Figma and related design tools for layouts your team can review before build.' },
      { title: 'Back end', body: 'PHP, Node.js, and related services when the site needs more than static pages.' },
    ],
    processTitle: 'Our web development process',
    processBody: 'A clear process so the project stays on track and matches what you approved.',
    process: [
      { title: 'Discovery', body: 'We understand your goals, brand, and target audience.' },
      { title: 'Planning and wireframing', body: 'We map the structure and user flow of the website.' },
      { title: 'UI/UX design', body: 'We design a clear, intuitive interface aligned with your vision.' },
      { title: 'Development', body: 'Developers bring the design to life with clean, modern code.' },
      { title: 'Testing', body: 'We check that the site is responsive, secure, and ready for launch.' },
      { title: 'Launch and optimization', body: 'The website goes live, set up for performance and on-page SEO.' },
    ],
    faqs: [
      {
        q: 'Will my website be mobile-friendly?',
        a: 'Yes. Every website we build is responsive and checked on phone, tablet, and desktop.',
      },
      {
        q: 'Can you redesign my existing website?',
        a: 'Yes. We can modernize and optimize a current website for clearer messaging and better performance.',
      },
      {
        q: 'Will my website be SEO-ready?',
        a: 'Yes. Builds include clean structure, on-page SEO basics, and a sitemap.',
      },
      {
        q: 'Do you offer ongoing support?',
        a: 'Yes. Maintenance can be scoped after launch so the site stays updated and secure.',
      },
    ],
    ctaTitle: 'Get a website that converts',
    ctaBody:
      'Have a project in mind or need advice on the site? Reach out and tell us what the website needs to do.',
  },
  'mobile-app-development': {
    hero: 'Mobile App Development for Android and iOS',
    heroBody:
      'We create intuitive, scalable mobile applications designed to work cleanly across devices. Whether you are launching a new idea or improving an existing app, ZeeShad develops secure, fast, user-friendly solutions tailored to your business goals.',
    whyTitle: 'Mobile design and development for real use',
    whyBody:
      'A reliable app matters when customers or staff need to complete a task on a phone. We build apps around those tasks, whether you are starting from scratch or improving a live product.',
    whyPoints: [
      'Responsive app design',
      'User experience design',
      'App content strategy',
      'Usability and competitor analysis',
    ],
    featuresTitle: 'Mobile app development services',
    features: [
      { title: 'iOS app development', body: 'iPhone and iPad apps with fast performance, clear design, and compatibility with Apple devices.' },
      { title: 'Android app development', body: 'Android apps optimized for major devices, with smooth performance and a user-centric experience.' },
      { title: 'Hybrid and cross-platform apps', body: 'One codebase for Android and iOS when that is the faster, more consistent path to launch.' },
      { title: 'App Store Optimization', body: 'Keyword, description, and visual work that helps the listing get found and understood.' },
      { title: 'App maintenance and upgrades', body: 'Updates, bug fixes, performance work, and new features after launch.' },
      { title: 'Custom mobile app development', body: 'Apps scoped to your process, users, and first-release jobs, not a generic template.' },
    ],
    offeringsTitle: 'What the first release can include',
    offerings: [
      { title: 'Customer apps', body: 'Booking, ordering, account, and service apps for the people you serve.' },
      { title: 'Staff apps', body: 'Internal apps for teams that need to complete work away from a desk.' },
      { title: 'API and cloud connections', body: 'Secure links to the systems and data the app depends on.' },
      { title: 'Launch support', body: 'Store submission support and a plan for the first weeks after release.' },
    ],
    processTitle: 'Our app development process',
    processBody: 'A clear workflow from strategy to launch and support.',
    process: [
      { title: 'Discovery and strategy', body: 'We understand your goals, target audience, and product vision.' },
      { title: 'UX/UI design', body: 'We design clean, user-friendly screens for the core tasks.' },
      { title: 'Development', body: 'The app is built with modern architecture and strong security.' },
      { title: 'Testing', body: 'We check that the app is smooth and stable across the agreed devices.' },
      { title: 'Launch', body: 'The app goes live on the App Store and/or Google Play.' },
      { title: 'Ongoing support', body: 'We can monitor performance, update features, and support the product after launch.' },
    ],
    faqs: [
      {
        q: 'What is the process of mobile app development?',
        a: 'Planning, design, development, testing, and launch. Each stage is reviewed so the first release stays focused.',
      },
      {
        q: 'Which platform should I choose?',
        a: 'That depends on your users. We can build for iOS, Android, or both, including a cross-platform option when it fits.',
      },
      {
        q: 'How long does an app take?',
        a: 'The timeline depends on the first-release scope, features, and platforms. We confirm dates in the written scope.',
      },
    ],
    ctaTitle: 'Let’s build your mobile app together',
    ctaBody:
      'Whether you need iOS, Android, or a cross-platform app, tell us the jobs the first release must complete.',
  },
  'custom-software-solutions': {
    hero: 'Custom Software Solutions for the Way You Work',
    heroBody:
      'Custom software helps businesses automate work, reduce manual steps, and keep teams on the same records. At ZeeShad, we build enterprise tools, CRM systems, ERP-style modules, and workflow software for startups, growing companies, and established organizations.',
    whyTitle: 'Why custom software',
    whyBody:
      'Spreadsheets and disconnected tools create mistakes as the business grows. Custom software puts the process, the roles, and the data in one system your team can actually use.',
    whyPoints: [
      'Automated processes that reduce manual work',
      'Better decisions from data in one place',
      'Clearer workflows for the people doing the job',
      'Stronger control of sensitive information',
      'A system that can grow with the business',
      'Integrations with payments, accounting, and other tools',
    ],
    featuresTitle: 'Software we build',
    features: [
      { title: 'Custom business applications', body: 'Secure, scalable programs for the tasks generic software does not cover.' },
      { title: 'Workflow and automation systems', body: 'Tools that move work from one step to the next without re-typing.' },
      { title: 'CRM software', body: 'Customer records, leads, pipelines, tasks, and follow-up in one place.' },
      { title: 'ERP-style modules', body: 'Finance, inventory, procurement, HR, and operations connected around the same data.' },
      { title: 'Inventory and operations tools', body: 'Stock, warehouse, and fulfilment screens for teams that need live numbers.' },
      { title: 'Cloud apps and APIs', body: 'Browser-based systems and integrations with the services you already use.' },
    ],
    offeringsTitle: 'What a custom system can include',
    offerings: [
      { title: 'CRM capabilities', body: 'Customer database, lead tracking, sales pipeline, contact management, reporting, and role-based access.' },
      { title: 'ERP modules', body: 'Finance, inventory, procurement, supply chain, HR, payroll, and manufacturing where the scope needs them.' },
      { title: 'Role-based screens', body: 'Each person sees the work and records that belong to their role.' },
      { title: 'Reporting', body: 'Operational and sales reports built from the same records the team uses every day.' },
    ],
    processTitle: 'How a custom software project runs',
    processBody: 'Map the process, agree the screens, then review working software at each milestone.',
    process: [
      { title: 'Process discovery', body: 'We map the current workflow, roles, and the data the business already keeps.' },
      { title: 'Scope and architecture', body: 'Modules, integrations, and the first release are written down before build starts.' },
      { title: 'Design', body: 'Screens are designed around the people who will use them every day.' },
      { title: 'Development', body: 'The system is built in milestones, with working software you can review.' },
      { title: 'Testing and training', body: 'We test against the agreed scope and walk the team through the live screens.' },
      { title: 'Launch and support', body: 'The system goes live, with handover of access and an optional support plan.' },
    ],
    faqs: [
      {
        q: 'What is the difference between CRM and ERP?',
        a: 'CRM focuses on customer interactions, sales, and support. ERP connects core functions such as finance, inventory, HR, and operations in one system.',
      },
      {
        q: 'How long does a custom CRM or ERP take?',
        a: 'The timeline depends on modules, integrations, and customization. Dates are confirmed in the written scope after discovery.',
      },
      {
        q: 'Can the software connect to tools we already use?',
        a: 'Yes. Integrations with payment, accounting, and other systems are scoped when the process needs them.',
      },
    ],
    ctaTitle: 'Need software that fits the process?',
    ctaBody:
      'Tell us where spreadsheets and generic tools are slowing the work down. ZeeShad will help you scope the first release.',
  },
  'business-consultancy': {
    hero: 'Business Consultancy Before the Build or Campaign Starts',
    heroBody:
      'Some businesses need a clear plan before they hire a build or marketing team. ZeeShad consultancy is a standalone advisory engagement: we review the current situation, write the priorities in plain language, and recommend the next step.',
    whyTitle: 'When consultancy is the right first step',
    whyBody:
      'A website, app, software project, or marketing retainer works better when the goal, audience, and first release are already clear.',
    whyPoints: [
      'Clarify the number or process that needs to change',
      'Separate urgent work from later ideas',
      'Decide whether to build, market, or fix the current setup first',
      'Leave with a written next step, with or without a later engagement',
    ],
    featuresTitle: 'What the consultancy covers',
    features: [
      { title: 'Current-state review', body: 'We look at the website, campaigns, tools, and the way enquiries or operations run today.' },
      { title: 'Goal and audience', body: 'We confirm who the work is for and what result would count as progress.' },
      { title: 'Priority setting', body: 'Ideas are sorted into what should happen first, next, and later.' },
      { title: 'Channel or product advice', body: 'We recommend whether the next move is marketing, a website, an app, software, or a mix.' },
      { title: 'Scope outline', body: 'You receive a plain-language outline of the recommended next engagement.' },
      { title: 'Decision support', body: 'The advice stands on its own. You can take it to another team if you prefer.' },
    ],
    offeringsTitle: 'Typical consultancy outcomes',
    offerings: [
      { title: 'A written priority list', body: 'The few actions that will change the business first.' },
      { title: 'A recommended next project', body: 'Website, app, software, or marketing, with the reason for that choice.' },
      { title: 'Risks and gaps', body: 'Missing tracking, unclear offers, or tools that will block the next step.' },
      { title: 'A go or wait decision', body: 'Sometimes the right advice is to fix the offer or operations before spending on ads or a rebuild.' },
    ],
    processTitle: 'Consultancy process',
    processBody: 'A short, focused engagement with a written close.',
    process: [
      { title: 'Working session', body: 'We review the current situation with the people who run the business.' },
      { title: 'Findings', body: 'We write down what is working, what is blocked, and what is missing.' },
      { title: 'Priorities', body: 'We rank the next actions in plain language.' },
      { title: 'Recommendation', body: 'You receive the recommended next step and what it would take to start.' },
    ],
    faqs: [
      {
        q: 'Is consultancy required before other services?',
        a: 'No. It is a standalone option for businesses that want a plan before a build or campaign.',
      },
      {
        q: 'Do we have to hire ZeeShad afterwards?',
        a: 'No. The recommendation is yours to use with any team.',
      },
      {
        q: 'How do we start?',
        a: 'Book a scoping call. We confirm whether consultancy is the right first engagement.',
      },
    ],
    ctaTitle: 'Need a clear next step before you spend?',
    ctaBody:
      'Tell us where the business is stuck. ZeeShad will help you decide what to do first.',
  },
};

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS[slug];
}
