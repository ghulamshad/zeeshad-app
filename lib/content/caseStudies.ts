export type CaseStudyStatus = 'draft' | 'approved' | 'published';

export type CaseStudyMetric = {
  value: string;
  label: string;
};

export type CaseStudy = {
  slug: string;
  status: CaseStudyStatus;
  clientLabel: string;
  headline: string;
  industry: string;
  period: string;
  problem: string;
  scope: string;
  role: string;
  solution: string;
  approach: string;
  results: string[];
  metrics: CaseStudyMetric[];
  image: string;
  gallery: string[];
  quote?: { text: string; attribution: string };
  relatedServiceHref: string;
  ctaLabel: string;
  ctaHref: string;
};

const IMG = '/images/case-studies';

export const CASE_STUDIES_PAGE = {
  headline: 'The work, and what came back.',
  body: 'These are campaigns we ran for real businesses. Some needed bookings. Some needed walk-ins, installs, or a sales pipeline. Below is what they asked for, what we ran, and the numbers that followed.',
  storiesTitle: 'Client stories',
  processTitle: 'How a campaign usually runs',
  process: [
    {
      title: 'Start with the offer',
      line: 'We sit with the business, look at who already buys, and agree the number that matters: bookings, leads, installs, or sales.',
    },
    {
      title: 'Put it in front of the right people',
      line: 'Ads, social, search, or email, depending on where those buyers already spend time. Creative follows the offer, not a template.',
    },
    {
      title: 'Stay with them after the click',
      line: 'A first visit is rarely the sale. We keep the follow-up going with the site, email, and the next post or ad.',
    },
    {
      title: 'Read the numbers and adjust',
      line: 'We watch what came in, cut what is wasting spend, and put more behind what is actually bringing people through the door.',
    },
  ],
} as const;

export const PUBLISHED_CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'sicily-artists-retreats',
    status: 'published',
    clientLabel: 'Sicily Artists Retreats',
    headline: '10x ROI for an art retreat',
    industry: 'Hospitality and art retreats',
    period: '2023 – 2025',
    problem:
      'The retreats were good. The problem was getting artists from other countries to hear about them, then book a workshop instead of just liking a photo.',
    scope: 'Facebook Ads, Instagram Ads, Google Ads, SEO, and email marketing.',
    role: 'We planned the campaigns, made the creative, handled SEO, and kept the follow-up going.',
    solution:
      'Artists started finding the workshops, registering, and coming back into the inbox after the first visit. The retreats became easier to find in the art community.',
    approach:
      'We ran Facebook, Instagram, and Google ads aimed at artists, then used SEO and email so people who showed interest did not disappear after one click.',
    results: [
      '10x return on the ad spend',
      'About 300 leads a month',
      'More than 5.6 million impressions',
      'More than 2.4 million people reached',
    ],
    metrics: [
      { value: '10x', label: 'ROI' },
      { value: '300', label: 'Leads a month' },
      { value: '5.6M+', label: 'Impressions' },
      { value: '2.4M+', label: 'Reach' },
    ],
    image: `${IMG}/sicily-1.webp`,
    gallery: [`${IMG}/sicily-1.webp`, `${IMG}/sicily-2.webp`, `${IMG}/sicily-3.webp`, `${IMG}/sicily-4.webp`],
    quote: {
      text: 'I have been truly impressed with everything the ZeeShad team has suggested and produced. I especially want to thank Anas for his professionalism and generosity of spirit. He has been on top of every aspect of the job. The results have been spectacular and we are now seeing results we couldn\'t even have imagined when we started with ZeeShad. Kudos and a huge thank you also to Ms. Ayesha for putting up such a stellar team.',
      attribution: 'Rosetta V., Founder & President, Sicily Artists Retreats',
    },
    relatedServiceHref: '/services/performance-marketing',
    ctaLabel: 'Talk about a similar project',
    ctaHref: '/contact',
  },
  {
    slug: 'sharma-ethnic-cuisines',
    status: 'published',
    clientLabel: 'Sharma Ethnic Cuisines',
    headline: '15x ROI for a restaurant',
    industry: 'Food and hospitality',
    period: '2020 – 2024',
    problem:
      'The food was already there. What they needed was more people nearby who knew the place, walked in, and ordered delivery.',
    scope: 'Facebook Ads, Instagram Ads, Google Ads, organic social, and email marketing.',
    role: 'We ran the ads, posted the menu content, and kept past customers in the loop.',
    solution:
      'More locals found the restaurant, more people came through the door, and delivery orders went up. The Facebook and Instagram pages grew with them.',
    approach:
      'The ads and posts showed the menu. Email kept regulars coming back while the paid work brought in new guests.',
    results: [
      '15x return on the ad spend',
      '450K visits through the door',
      '40k followers on Facebook',
      '20k followers on Instagram',
    ],
    metrics: [
      { value: '15x', label: 'ROI' },
      { value: '450K', label: 'Footfall' },
      { value: '40k', label: 'Facebook' },
      { value: '20k', label: 'Instagram' },
    ],
    image: `${IMG}/sharma-1.webp`,
    gallery: [`${IMG}/sharma-1.webp`, `${IMG}/sharma-2.webp`, `${IMG}/sharma-3.webp`, `${IMG}/sharma-4.webp`],
    quote: {
      text: 'Now we have come to the point where we ask ourselves what better things can ZeeShad deliver even better than what they have always delivered. Everything is so perfect! Still, we look forward to keep on working with them and strengthen our relationship. Thanks guys!',
      attribution: 'Francesco C., Owner, Sharma Ethnic Cuisines',
    },
    relatedServiceHref: '/services/social-media-marketing',
    ctaLabel: 'Talk about a similar project',
    ctaHref: '/contact',
  },
  {
    slug: 'status-saver',
    status: 'published',
    clientLabel: 'Status Saver',
    headline: '10M+ installs for an app',
    industry: 'Mobile app growth',
    period: '2020 – 2023',
    problem:
      'Status Saver is a WhatsApp status app. People needed to hear about it, download it, and keep using it after the first open.',
    scope: 'Facebook Ads, Instagram, YouTube, influencer marketing, and SEO.',
    role: 'We handled paid installs, influencer work, SEO, and the social community around the app.',
    solution:
      'The app picked up a much larger audience, downloads climbed, and reviews piled up as more people kept it on their phones.',
    approach:
      'Paid ads and influencers got the app in front of people. SEO and a social community helped those installs stick.',
    results: [
      'More than 10 million installs',
      '12x return on the ad spend',
      'More than 165K reviews',
    ],
    metrics: [
      { value: '10M+', label: 'Installs' },
      { value: '12x', label: 'ROI' },
      { value: '165K+', label: 'Reviews' },
    ],
    image: `${IMG}/status-1.webp`,
    gallery: [`${IMG}/status-1.webp`, `${IMG}/status-2.webp`, `${IMG}/status-3.webp`],
    quote: {
      text: 'ZeeShad has delivered great work in marketing my project, and I enjoyed working with them. Their communication is top-notch, they met all the deadlines, and their skills were reasonably strong. In addition, they helped me find additional strategies to support the work. Surely, we will create more projects in the future.',
      attribution: 'Yolfrank A., CEO, Status Saver',
    },
    relatedServiceHref: '/services/performance-marketing',
    ctaLabel: 'Talk about a similar project',
    ctaHref: '/contact',
  },
  {
    slug: 'dyag-east',
    status: 'published',
    clientLabel: 'Dyag East',
    headline: '6x ROI for a furniture brand',
    industry: 'Luxury furniture and e-commerce',
    period: '2023 – 2026',
    problem:
      'Dyag East sells authentic Chinese furniture, including rare antiques. They needed buyers to see the pieces as premium, then visit the site and purchase.',
    scope: 'Instagram Ads, Facebook Ads, Google Ads, and organic social.',
    role: 'We ran the paid campaigns, shaped the brand story, and kept the organic posts going.',
    solution:
      'The furniture started reading as a premium choice. Site traffic, sales, and awareness of the antique collection all moved up.',
    approach:
      'Targeted ads on Instagram, Facebook, and Google carried the offer. Storytelling and organic posts gave people a reason to stay and look closer.',
    results: [
      '6x return on the ad spend',
      'About 200 leads a month',
      'More than 10.6 million impressions',
      'More than 200K people reached',
    ],
    metrics: [
      { value: '6x', label: 'ROI' },
      { value: '200', label: 'Leads a month' },
      { value: '10.6M+', label: 'Impressions' },
      { value: '0.2M+', label: 'Reach' },
    ],
    image: `${IMG}/dyag-1.webp`,
    gallery: [`${IMG}/dyag-1.webp`, `${IMG}/dyag-2.webp`, `${IMG}/dyag-3.webp`, `${IMG}/dyag-4.webp`],
    relatedServiceHref: '/services/performance-marketing',
    ctaLabel: 'Talk about a similar project',
    ctaHref: '/contact',
  },
  {
    slug: 'omni-steel-supply',
    status: 'published',
    clientLabel: 'Omni Steel Supply',
    headline: '300 leads a month for a steel distributor',
    industry: 'B2B and industrial',
    period: '2020 – 2023',
    problem:
      'Omni needed buyers who actually purchase steel, not random clicks. They also wanted to be the distributor people trusted when they searched.',
    scope: 'LinkedIn Ads, Google Ads, B2B content, and SEO.',
    role: 'We built the B2B campaigns, wrote for that audience, and cleaned up the site for search.',
    solution:
      'Better leads started coming in, sales followed, and the site began ranking for the industry searches buyers actually use.',
    approach:
      'LinkedIn and Google ads went after the B2B audience. The website was tuned so Omni showed up when those buyers looked.',
    results: [
      '7x return on the ad spend',
      'About 300 leads a month',
      'More than 10.6 million impressions',
      'More than 200K people reached',
    ],
    metrics: [
      { value: '7x', label: 'ROI' },
      { value: '300', label: 'Leads a month' },
      { value: '10.6M+', label: 'Impressions' },
      { value: '0.2M+', label: 'Reach' },
    ],
    image: `${IMG}/omni-1.webp`,
    gallery: [`${IMG}/omni-1.webp`, `${IMG}/omni-2.webp`, `${IMG}/omni-3.webp`, `${IMG}/omni-4.webp`],
    quote: {
      text: 'Very reliable and organized group to work on projects. They are effective at delivering what they promise on time and within budget. Their B2B LinkedIn and Google Ads work positioned us as a trusted industry distributor.',
      attribution: 'Joseph A., Director, Omni Steel Supply',
    },
    relatedServiceHref: '/services/pay-per-click-advertising',
    ctaLabel: 'Talk about a similar project',
    ctaHref: '/contact',
  },
  {
    slug: 'precious-memories',
    status: 'published',
    clientLabel: 'Precious Memories',
    headline: '€200k revenue for a wedding photographer',
    industry: 'Photography and events',
    period: '2020 – 2023',
    problem:
      'The wedding work was strong. They needed more couples to see it, enquire, and actually book.',
    scope: 'Facebook Ads, Instagram, Pinterest, and email marketing.',
    role: 'We ran paid social, posted the photography, and followed up with leads by email.',
    solution:
      'More people saw the wedding work, more enquiries came in, and bookings turned into about €200k in revenue.',
    approach:
      'Facebook, Instagram, and Pinterest carried the photos. Email followed up with people who were interested but had not booked yet.',
    results: [
      'About €200k in revenue',
      '10x return on the ad spend',
      'More than 1 million people reached',
    ],
    metrics: [
      { value: '€200k', label: 'Revenue' },
      { value: '10x', label: 'ROI' },
      { value: '1M+', label: 'Reach' },
    ],
    image: `${IMG}/precious-1.jpeg`,
    gallery: [
      `${IMG}/precious-1.jpeg`,
      `${IMG}/precious-2.jpeg`,
      `${IMG}/precious-3.jpeg`,
      `${IMG}/precious-4.jpeg`,
    ],
    quote: {
      text: 'This is my first month with this company but so far, I\'m blown away with their expertise and especially communication. They are really keeping me on my toes regarding business branding and exposure and I really look forward to many years ahead together.',
      attribution: 'Philip B., Director, Precious Memories Ltd.',
    },
    relatedServiceHref: '/services/social-media-marketing',
    ctaLabel: 'Talk about a similar project',
    ctaHref: '/contact',
  },
  {
    slug: 'mtv-logo-redesign',
    status: 'published',
    clientLabel: 'MTV',
    headline: 'A new logo for MTV merchandise',
    industry: 'Branding and merch',
    period: 'Merchandising campaign',
    problem:
      'MTV needed a T-shirt campaign that felt current to a younger crowd, starting with the logo on the merch.',
    scope: 'Logo redesign, Instagram Ads, Facebook Ads, and T-shirt merch promotion.',
    role: 'We redesigned the logo for the campaign and ran the paid social around the new designs.',
    solution:
      'The new merch look got attention, fans saw the designs, and merchandise sales went up.',
    approach:
      'The redesign was built for a younger audience. Instagram and Facebook ads then pushed the shirts to MTV fans.',
    results: [
      'A new logo for the merch campaign',
      'Instagram and Facebook ads aimed at MTV fans',
      'More buzz around the designs, and higher merch sales',
    ],
    metrics: [
      { value: 'Logo', label: 'Redesign' },
      { value: 'IG + FB', label: 'Paid social' },
      { value: 'Youth', label: 'Audience' },
    ],
    image: `${IMG}/mtv-1.webp`,
    gallery: [`${IMG}/mtv-1.webp`, `${IMG}/mtv-2.webp`, `${IMG}/mtv-3.webp`, `${IMG}/mtv-4.webp`],
    relatedServiceHref: '/services/social-media-marketing',
    ctaLabel: 'Talk about a similar project',
    ctaHref: '/contact',
  },
];

export const CASE_STUDY_PIPELINE: CaseStudy[] = [];
