/**
 * Dummy case studies for layout and demo use.
 * Names, quotes, and results are placeholders.
 */

export type CaseStudyStatus = 'draft' | 'approved' | 'published';

export type CaseStudy = {
  slug: string;
  status: CaseStudyStatus;
  clientLabel: string;
  industry: string;
  problem: string;
  scope: string;
  role: string;
  solution: string;
  approach: string;
  results: string[];
  quote?: { text: string; attribution: string };
  relatedServiceHref: string;
  ctaLabel: string;
  ctaHref: string;
};

export const PUBLISHED_CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'sample-retail-website',
    status: 'published',
    clientLabel: 'Sample Client A',
    industry: 'Retail',
    problem: 'Placeholder problem: the sample store site was slow and hard to update.',
    scope: 'Website redesign, product catalog, and contact flow.',
    role: 'Design and build',
    solution: 'A dummy storefront with clearer product pages and a simpler checkout path.',
    approach: 'Placeholder approach: audit, wireframes, build, and a short handover.',
    results: [
      'Sample result: faster page loads on the demo catalog.',
      'Sample result: fewer steps from product page to enquiry.',
    ],
    quote: {
      text: 'This is placeholder quote text for a dummy retail case study.',
      attribution: 'Sample Client A',
    },
    relatedServiceHref: '/services/website-development',
    ctaLabel: 'Discuss a similar project',
    ctaHref: '/contact',
  },
  {
    slug: 'sample-clinic-booking',
    status: 'published',
    clientLabel: 'Sample Client B',
    industry: 'Healthcare',
    problem: 'Placeholder problem: appointment requests arrived by phone and email only.',
    scope: 'Booking website, reminder emails, and a simple admin list.',
    role: 'Product design and development',
    solution: 'A dummy booking flow with available slots and confirmation messages.',
    approach: 'Placeholder approach: map the current process, then ship a small first version.',
    results: [
      'Sample result: demo bookings can be submitted without a phone call.',
      'Sample result: staff can review requests in one list.',
    ],
    quote: {
      text: 'This is placeholder quote text for a dummy clinic case study.',
      attribution: 'Sample Client B',
    },
    relatedServiceHref: '/services/website-development',
    ctaLabel: 'Discuss a similar project',
    ctaHref: '/contact',
  },
  {
    slug: 'sample-b2b-lead-campaign',
    status: 'published',
    clientLabel: 'Sample Client C',
    industry: 'B2B services',
    problem: 'Placeholder problem: ads spent budget on broad searches that did not convert.',
    scope: 'Search ads, landing page, and weekly reporting.',
    role: 'Campaign setup and reporting',
    solution: 'A dummy campaign focused on a short list of high-intent searches.',
    approach: 'Placeholder approach: define a qualified lead, then track that number weekly.',
    results: [
      'Sample result: demo report shows spend, leads, and cost per lead.',
      'Sample result: landing page matches the ad offer.',
    ],
    quote: {
      text: 'This is placeholder quote text for a dummy B2B case study.',
      attribution: 'Sample Client C',
    },
    relatedServiceHref: '/services/pay-per-click-advertising',
    ctaLabel: 'Discuss a similar project',
    ctaHref: '/contact',
  },
  {
    slug: 'sample-ops-dashboard',
    status: 'published',
    clientLabel: 'Sample Client D',
    industry: 'Operations',
    problem: 'Placeholder problem: weekly numbers lived in separate spreadsheets.',
    scope: 'Internal dashboard, role-based access, and export.',
    role: 'Custom software',
    solution: 'A dummy dashboard that pulls sample orders, jobs, and status into one view.',
    approach: 'Placeholder approach: agree the fields first, then build the smallest useful screen.',
    results: [
      'Sample result: demo users can filter jobs by status.',
      'Sample result: a weekly export is available from the same screen.',
    ],
    quote: {
      text: 'This is placeholder quote text for a dummy operations case study.',
      attribution: 'Sample Client D',
    },
    relatedServiceHref: '/services/custom-software-solutions',
    ctaLabel: 'Discuss a similar project',
    ctaHref: '/contact',
  },
];

export const CASE_STUDY_PIPELINE: CaseStudy[] = [];
