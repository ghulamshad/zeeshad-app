export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  category: string;
  image: string;
  body: readonly string[];
};

export const BLOG_PAGE = {
  eyebrow: 'Blogs',
  hero: 'The ZeeShad Blog',
  body: 'Notes on websites, apps, software, and digital marketing, written so a business owner can use them.',
  metaTitle: 'ZeeShad Blog',
  metaDescription:
    'Dummy ZeeShad blog posts on websites, apps, software, and digital marketing for layout and review.',
  note: 'These posts are dummy placeholders for layout. They are not published client work.',
} as const;

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: 'one-page-marketing-scope',
    title: 'What a one-page marketing scope should contain',
    excerpt:
      'The lines every scope needs before you pay an agency anything, written so you can check the work against the page.',
    date: '2026-12-12',
    dateLabel: 'December 12, 2026',
    category: 'Digital Marketing',
    image: '/images/photos/digital-marketing.jpg',
    body: [
      'A marketing scope should fit on one page. If it needs a deck, the work is not clear yet.',
      'Start with the number that needs to move: enquiries, booked calls, or cost per lead. Then name the channels, the weekly output, and what you will see every Friday.',
      'Write who owns the ad accounts, the website, and the creative files. If that line is missing, add it before you sign.',
      'This post is a dummy placeholder for the ZeeShad blog layout.',
    ],
  },
  {
    slug: 'questions-before-you-sign-an-agency',
    title: 'Five questions to ask any agency before you sign',
    excerpt:
      'Output before signing, month to month, who does the work, what happens to your accounts, and results with spend attached.',
    date: '2026-12-08',
    dateLabel: 'December 8, 2026',
    category: 'Business Consultancy',
    image: '/images/ai/handshake.jpg',
    body: [
      'Ask what you will receive in the first two weeks. A useful answer names pages, campaigns, or a written plan, not a kickoff call alone.',
      'Ask who does the work after the sale. You should hear a named lead, not a rotating inbox.',
      'Ask whose name sits on the ad account, domain, and analytics. Those should stay yours.',
      'This post is a dummy placeholder for the ZeeShad blog layout.',
    ],
  },
  {
    slug: 'cost-per-lead-for-owners',
    title: 'Cost per lead: the number most owners need to track',
    excerpt:
      'How to calculate it from your own ad account, what to compare it with, and when a campaign needs a change.',
    date: '2026-12-03',
    dateLabel: 'December 3, 2026',
    category: 'Performance Marketing',
    image: '/images/FacebookAds.png',
    body: [
      'Cost per lead is spend divided by qualified enquiries. Use the same definition every week so the number stays comparable.',
      'A cheap lead that never books a call is not a cheap lead. Count the ones that match the offer.',
      'If the number rises for two weeks, check the landing page and the search terms before you raise the budget.',
      'This post is a dummy placeholder for the ZeeShad blog layout.',
    ],
  },
  {
    slug: 'signs-your-website-needs-a-rebuild',
    title: '7 signs your website needs a redesign',
    excerpt:
      'Slow pages, unclear offers, and enquiry forms that hide on mobile are enough reason to rebuild the site around the next step.',
    date: '2026-11-26',
    dateLabel: 'November 26, 2026',
    category: 'Website Development',
    image: '/images/webdevelopment.png',
    body: [
      'If a visitor cannot tell what you sell in the first screen, the homepage is doing the wrong job.',
      'If the phone layout hides the enquiry path, the site is losing the people most likely to contact you.',
      'If your team cannot update a service page without a developer, the build is already slowing the business down.',
      'This post is a dummy placeholder for the ZeeShad blog layout.',
    ],
  },
  {
    slug: 'scope-the-first-mobile-app-release',
    title: 'How to scope a first mobile app release',
    excerpt:
      'Pick the jobs the app must do first, leave later features for a second release, and review working screens before the store listing.',
    date: '2026-11-18',
    dateLabel: 'November 18, 2026',
    category: 'Mobile App Development',
    image: '/images/photos/mobile-app.jpg',
    body: [
      'A first release should complete a short list of tasks. Extra features wait until those tasks work on a real phone.',
      'Write the user, the task, and the success check for each screen. That list is the scope.',
      'Review a working build before you talk about launch dates. Slides do not show whether the task can be finished.',
      'This post is a dummy placeholder for the ZeeShad blog layout.',
    ],
  },
  {
    slug: 'paid-ads-need-a-matching-page',
    title: 'Why paid ads need a matching landing page',
    excerpt:
      'Search and social ads waste spend when the click lands on a generic homepage that does not continue the offer.',
    date: '2026-11-10',
    dateLabel: 'November 10, 2026',
    category: 'Pay Per Click Advertising',
    image: '/images/photos/ppc-alt.jpg',
    body: [
      'The ad makes a promise. The page has to keep it in the first screen, with the same offer and a clear next step.',
      'Send each campaign to a page built for that query or audience. A homepage asks the visitor to start the search again.',
      'Track the form or call from that page, not only the click. Spend without a lead count is not a result.',
      'This post is a dummy placeholder for the ZeeShad blog layout.',
    ],
  },
] as const;

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
