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

export const PUBLISHED_CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'sicily-artists-retreats',
    status: 'published',
    clientLabel: 'Sicily Artists Retreats',
    headline: '10x ROI for an art retreat',
    industry: 'Hospitality and art retreats',
    period: '2023 – 2025',
    problem:
      'Sicily Artists Retreats needed more workshop registrations from artists around the world, and a steadier way to stay in touch with people who showed interest.',
    scope: 'Facebook Ads, Instagram Ads, Google Ads, SEO, and email marketing.',
    role: 'Campaign strategy, creative, SEO, and lead nurture',
    solution:
      'Targeted campaigns put the art workshops in front of artists worldwide. SEO and email marketing kept interested artists engaged after the first click.',
    approach:
      'We ran paid campaigns on Facebook, Instagram, and Google Ads to raise awareness of the workshops, then used SEO and email to nurture potential clients for the long term.',
    results: [
      '10x ROI',
      '300 leads a month',
      '5.6M+ impressions',
      '2.4M+ reach',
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
    ctaLabel: 'Discuss a similar project',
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
      'Sharma Ethnic Cuisines needed more local awareness, more walk-in guests, and more online delivery orders.',
    scope: 'Facebook Ads, Instagram Ads, Google Ads, organic social, and email marketing.',
    role: 'Paid media, social content, and customer nurture',
    solution:
      'A campaign across Facebook, Instagram, and Google Ads showed off the menu, backed by organic social content and email marketing.',
    approach:
      'Paid ads and organic social content highlighted the menu. Email marketing kept customers engaged while local awareness, foot traffic, and delivery orders grew.',
    results: [
      '15x ROI',
      '450K footfall',
      '40k on Facebook',
      '20k on Instagram',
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
    ctaLabel: 'Discuss a similar project',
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
      'Status Saver needed more awareness, downloads, and retention for the WhatsApp status app.',
    scope: 'Facebook Ads, Instagram, YouTube, influencer marketing, and SEO.',
    role: 'Paid acquisition, influencer marketing, SEO, and community growth',
    solution:
      'Paid ads and influencer marketing on Facebook, Instagram, and YouTube raised awareness. Targeted campaigns and SEO lifted downloads and retention.',
    approach:
      'We combined paid ads and influencer marketing to raise awareness, used targeted campaigns and SEO to grow installs and retention, and built a social community to keep the app top of mind.',
    results: [
      '10M+ installs',
      '12x ROI',
      '165K+ reviews',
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
    ctaLabel: 'Discuss a similar project',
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
      'Dyag East needed to stand out as a premium source of authentic Chinese furniture and grow website traffic, sales, and awareness of its antique collection.',
    scope: 'Instagram Ads, Facebook Ads, Google Ads, and organic social.',
    role: 'Paid media, brand storytelling, and organic social',
    solution:
      'Targeted ads positioned the furniture as a premium choice. Brand storytelling and organic social brought traffic to the website and grew sales.',
    approach:
      'We used highly targeted ads on Instagram, Facebook, and Google Ads, then supported the campaigns with brand storytelling and organic social media.',
    results: [
      '6x ROI',
      '200 leads a month',
      '10.6M+ impressions',
      '0.2M+ reach',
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
    ctaLabel: 'Discuss a similar project',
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
      'Omni Steel Supply needed high-quality B2B leads and a stronger position as a trusted steel distributor.',
    scope: 'LinkedIn Ads, Google Ads, B2B content, and SEO.',
    role: 'B2B campaign strategy, paid media, and SEO',
    solution:
      'A LinkedIn and Google Ads strategy built for a B2B audience brought in high-quality leads and sales. Website SEO helped Omni rank for key industry terms.',
    approach:
      'We built targeted content and paid ads for the B2B audience, then optimized the website so it ranked for the searches buyers actually use.',
    results: [
      '7x ROI',
      '300 leads a month',
      '10.6M+ impressions',
      '0.2M+ reach',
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
    ctaLabel: 'Discuss a similar project',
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
      'Precious Memories needed more wedding photography bookings and a wider audience for its event work.',
    scope: 'Facebook Ads, Instagram, Pinterest, and email marketing.',
    role: 'Paid social, organic content, and lead nurture',
    solution:
      'Paid campaigns and organic content on Facebook, Instagram, and Pinterest showcased the wedding photography and brought in more bookings.',
    approach:
      'We used social platforms to reach a broader audience, then nurtured leads with email marketing to raise conversion rates.',
    results: [
      '€200k revenue',
      '10x ROI',
      '1M+ reach',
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
    ctaLabel: 'Discuss a similar project',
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
      'MTV needed a logo redesign for a T-shirt merchandise campaign that would land with a younger audience.',
    scope: 'Logo redesign, Instagram Ads, Facebook Ads, and T-shirt merch promotion.',
    role: 'Brand design and paid social',
    solution:
      'We redesigned the MTV logo for the merch campaign, then promoted the new designs with Instagram and Facebook ads aimed at MTV fans.',
    approach:
      'The redesign focused on a youthful audience. Targeted ads then built buzz around the new designs and supported merchandise sales.',
    results: [
      'Logo redesign for the merch campaign',
      'Instagram and Facebook ads to MTV fans',
      'Buzz around the new designs and higher merch sales',
    ],
    metrics: [
      { value: 'Logo', label: 'Redesign' },
      { value: 'IG + FB', label: 'Paid social' },
      { value: 'Youth', label: 'Audience' },
    ],
    image: `${IMG}/mtv-1.webp`,
    gallery: [`${IMG}/mtv-1.webp`, `${IMG}/mtv-2.webp`, `${IMG}/mtv-3.webp`, `${IMG}/mtv-4.webp`],
    relatedServiceHref: '/services/social-media-marketing',
    ctaLabel: 'Discuss a similar project',
    ctaHref: '/contact',
  },
];

export const CASE_STUDY_PIPELINE: CaseStudy[] = [];
