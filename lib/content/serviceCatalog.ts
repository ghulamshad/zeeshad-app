export type ServicePage = {
  slug: string;
  title: string;
  href: string;
  body: string;
  hero: string;
  heroBody: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  points: readonly string[];
  parentSlug: string | null;
};

export type ServiceGroup = ServicePage & {
  children: readonly ServicePage[];
};

const UP = '/images/uploads';

export const SERVICE_GROUPS: readonly ServiceGroup[] = [
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    href: '/services/digital-marketing',
    body: 'Campaigns and channels that bring in visibility, enquiries, and booked work.',
    hero: 'Digital marketing that brings in the right enquiries.',
    heroBody:
      'Social, content, email, performance, and paid search planned as one marketing system. Each channel has a clear job, a written scope, and reporting you can read.',
    image: `${UP}/2025/10/digital-mark-img.png`,
    metaTitle: 'Digital Marketing Services | ZeeShad',
    metaDescription:
      'Social media, content, email, performance, and pay-per-click advertising for businesses that need visibility, enquiries, and booked work.',
    points: [
      'Channel plans tied to a business target',
      'Creative, publishing, and campaign setup',
      'Weekly notes on what ran and what changed',
    ],
    parentSlug: null,
    children: [
      {
        slug: 'social-media-marketing',
        title: 'Social Media Marketing',
        href: '/services/social-media-marketing',
        body: 'Profiles, posts, and paid social that keep the brand visible and start conversations.',
        hero: 'Social media that keeps the brand in front of buyers.',
        heroBody:
          'We plan the calendar, write and design the posts, publish on the agreed channels, and run paid social when the scope includes ads. You approve the plan and see what went live.',
        image: `${UP}/2025/10/digital-mark-img.png`,
        metaTitle: 'Social Media Marketing | ZeeShad',
        metaDescription:
          'Social media planning, content, publishing, and paid social for businesses that need a consistent presence and clearer enquiries.',
        points: [
          'Channel choice based on where buyers already spend time',
          'A posting calendar with copy and creative',
          'Paid social setup when ads are in scope',
        ],
        parentSlug: 'digital-marketing',
      },
      {
        slug: 'content-marketing',
        title: 'Content Marketing',
        href: '/services/content-marketing',
        body: 'Pages, articles, and assets that explain the offer and support search and sales.',
        hero: 'Content that explains the offer and supports the sale.',
        heroBody:
          'We write and structure content for the website, campaigns, and follow-up. Each piece has a job: rank, educate, or move a lead to the next step.',
        image: '/images/brand/studio-desk.jpg',
        metaTitle: 'Content Marketing | ZeeShad',
        metaDescription:
          'Website copy, articles, and campaign content written to explain the offer, support search, and help sales conversations.',
        points: [
          'Topic and page plans tied to buyer questions',
          'Website, article, and campaign copy',
          'Content that other channels can reuse',
        ],
        parentSlug: 'digital-marketing',
      },
      {
        slug: 'email-marketing',
        title: 'Email Marketing',
        href: '/services/email-marketing',
        body: 'Sequences and campaigns that follow up leads and stay in touch with customers.',
        hero: 'Email that follows up while the lead is still warm.',
        heroBody:
          'We set up the list, write the sequence, and send campaigns that match the offer. New enquiries get a follow-up path instead of sitting in an inbox.',
        image: '/images/ai/customer.jpg',
        metaTitle: 'Email Marketing | ZeeShad',
        metaDescription:
          'Email sequences and campaigns that follow up leads, support launches, and keep customers informed.',
        points: [
          'Welcome, nurture, and follow-up sequences',
          'Campaign emails for offers and updates',
          'List setup, sending, and basic reporting',
        ],
        parentSlug: 'digital-marketing',
      },
      {
        slug: 'performance-marketing',
        title: 'Performance Marketing',
        href: '/services/performance-marketing',
        body: 'Paid campaigns measured against leads, bookings, and cost, then adjusted each week.',
        hero: 'Paid campaigns judged on the number that matters.',
        heroBody:
          'Performance marketing here means ads, landing paths, and tracking set up against a target such as cost per lead or booked jobs. We review the numbers and change what is not working.',
        image: '/images/FacebookAds.png',
        metaTitle: 'Performance Marketing | ZeeShad',
        metaDescription:
          'Performance marketing with paid campaigns, tracking, and weekly adjustments against leads, bookings, and cost.',
        points: [
          'A written target before spend starts',
          'Tracking for leads and booked work',
          'Weekly review of spend and results',
        ],
        parentSlug: 'digital-marketing',
      },
      {
        slug: 'pay-per-click-advertising',
        title: 'Pay Per Click Advertising',
        href: '/services/pay-per-click-advertising',
        body: 'Search and paid ads aimed at people already looking for the service.',
        hero: 'Pay-per-click ads aimed at people already searching.',
        heroBody:
          'We build search and paid campaigns around the queries that match the offer, send that traffic to a matching page, and report spend, clicks, and leads.',
        image: '/images/FacebookAds.png',
        metaTitle: 'Pay Per Click Advertising | ZeeShad',
        metaDescription:
          'Pay-per-click advertising for search and paid campaigns, with matching landing pages and reporting on spend and leads.',
        points: [
          'Keyword and audience setup around the offer',
          'Ad copy and a matching landing path',
          'Spend, click, and lead reporting',
        ],
        parentSlug: 'digital-marketing',
      },
    ],
  },
  {
    slug: 'digital-solutions',
    title: 'Digital Solutions',
    href: '/services/digital-solutions',
    body: 'Websites, apps, and custom software built around how the business actually works.',
    hero: 'Digital solutions built around the way the business works.',
    heroBody:
      'Websites, mobile apps, and custom software scoped in writing, built in milestones, and handed over with the accounts and files in your name.',
    image: `${UP}/2025/10/web-development-img.webp`,
    metaTitle: 'Digital Solutions | ZeeShad',
    metaDescription:
      'Website development, mobile app development, and custom software solutions scoped around how the business actually works.',
    points: [
      'Scope and screens agreed before build',
      'Working software reviewed in milestones',
      'Handover of code, accounts, and access',
    ],
    parentSlug: null,
    children: [
      {
        slug: 'website-development',
        title: 'Website Development',
        href: '/services/website-development',
        body: 'Business websites that load cleanly, explain the offer, and make it easy to enquire.',
        hero: 'Websites that explain the offer and make enquiry simple.',
        heroBody:
          'We design and build business websites with clear pages, mobile layouts, and a contact path. The site is set up so your team can update the content that changes.',
        image: `${UP}/2025/10/web-development-img.webp`,
        metaTitle: 'Website Development | ZeeShad',
        metaDescription:
          'Business website development with clear pages, mobile layouts, and a simple path for visitors to enquire.',
        points: [
          'Page structure based on what visitors need to decide',
          'Responsive build for phone, tablet, and desktop',
          'Enquiry forms and handover of the live site',
        ],
        parentSlug: 'digital-solutions',
      },
      {
        slug: 'mobile-app-development',
        title: 'Mobile App Development',
        href: '/services/mobile-app-development',
        body: 'Mobile apps for customers or staff, scoped to the jobs the app must do first.',
        hero: 'Mobile apps scoped to the jobs that matter first.',
        heroBody:
          'We plan the first release around the core tasks, design the screens, and build an app your users can actually complete those tasks in. Later features wait until the first version is in use.',
        image: `${UP}/2025/10/mobile-app-dev.webp`,
        metaTitle: 'Mobile App Development | ZeeShad',
        metaDescription:
          'Mobile app development for customer and staff apps, scoped to the first release and built in reviewable milestones.',
        points: [
          'First-release scope before design starts',
          'Screens for the core user tasks',
          'Build, test, and store-ready handover',
        ],
        parentSlug: 'digital-solutions',
      },
      {
        slug: 'custom-software-solutions',
        title: 'Custom Software Solutions',
        href: '/services/custom-software-solutions',
        body: 'Internal tools and custom software when off-the-shelf products do not fit the process.',
        hero: 'Custom software for the process the business already runs.',
        heroBody:
          'When spreadsheets and generic tools slow the work down, we scope a custom system: the data, the roles, the screens, and the handover. You review working software at each milestone.',
        image: '/images/brand/systems-modules.jpg',
        metaTitle: 'Custom Software Solutions | ZeeShad',
        metaDescription:
          'Custom software solutions and internal tools scoped around the business process, delivered in milestones with a clear handover.',
        points: [
          'Process and data mapped before build',
          'Role-based screens for the people who use them',
          'Milestone reviews and a documented handover',
        ],
        parentSlug: 'digital-solutions',
      },
    ],
  },
  {
    slug: 'business-consultancy',
    title: 'Business Consultancy',
    href: '/services/business-consultancy',
    body: 'Standalone advisory on scope, priorities, and the next step before any build or campaign starts.',
    hero: 'Business consultancy before the build or campaign starts.',
    heroBody:
      'A standalone advisory engagement for scope, priorities, and the next step. Use it when the business needs a clear plan before hiring a build or a marketing team.',
    image: '/images/ai/handshake.jpg',
    metaTitle: 'Business Consultancy | ZeeShad',
    metaDescription:
      'Standalone business consultancy on scope, priorities, and the next step before a website, software, or marketing engagement starts.',
    points: [
      'A working session on the current situation',
      'Priorities written down in plain language',
      'A recommended next step, with or without a later build',
    ],
    parentSlug: null,
    children: [],
  },
] as const;

export const ALL_SERVICE_PAGES: readonly ServicePage[] = SERVICE_GROUPS.flatMap((group) => [
  group,
  ...group.children,
]);

export function getServiceBySlug(slug: string): ServicePage | undefined {
  return ALL_SERVICE_PAGES.find((service) => service.slug === slug);
}

export function getServiceGroup(slug: string): ServiceGroup | undefined {
  return SERVICE_GROUPS.find((group) => group.slug === slug);
}

export function getParentGroup(service: ServicePage): ServiceGroup | undefined {
  if (!service.parentSlug) {
    return SERVICE_GROUPS.find((group) => group.slug === service.slug);
  }
  return SERVICE_GROUPS.find((group) => group.slug === service.parentSlug);
}
