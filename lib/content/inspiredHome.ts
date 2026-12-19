const TH = '/images/theme';
const UP = '/images/uploads';

export const ASSETS = {
  heroGrid: `${TH}/home-banner-grid.webp`,
  heroMask: `${TH}/home-banner-mask-one.webp`,
  heroHalf: `${TH}/home-banner-half-left-shp.webp`,
  heroGlow: `${TH}/banner-glow.png`,
  heroTopGrad: `${TH}/banner-topgradiant-bg.webp`,
  star: `${TH}/review-yellow-start.svg`,
  btnArrow: `${TH}/btn-up-arrow.svg`,
  orangeCheck: `${TH}/orange-check.svg`,
  statsBg: `${TH}/our-stats-bg.webp`,
  statsOval: `${TH}/oval-shape-marketing.png`,
  statsBlur: `${TH}/stats-blur.png`,
  statsDot: `${TH}/dot-img.svg`,
  servTop: `${TH}/serv-top-net.webp`,
  servRight: `${TH}/serv-right-mdl-net.webp`,
  servGlow: `${TH}/serv-right-glow.png`,
  servBtm: `${TH}/serv-btm-net.webp`,
  servBtmGlow: `${TH}/serv-btm-glow.webp`,
  aiCustomer: '/images/ai/customer.jpg',
  aiAvatar2: '/images/ai/avatar-2.jpg',
  aiAvatar3: '/images/ai/avatar-3.jpg',
  aiRound: `${TH}/lets-talk-ai-round-shp.svg`,
  aiMain: `${UP}/2025/10/leta-talk-ai-img.webp`,
  aiSmall: '/images/ai/ai-work.jpg',
  aiGlow: `${TH}/lets-talk-ai-glow.webp`,
  aiBlueDot: `${TH}/blue-dot.svg`,
  aiBlueMerge: `${TH}/blue-marge-dot.svg`,
  caseBtm: `${TH}/case-study-btm-shp.webp`,
  quote: `${TH}/testimonials-quote-icon.svg`,
  testimonialGlow: `${TH}/testmonials-left-glow.png`,
  testimonialRound: `${TH}/testimonials-round-shp.svg`,
  arrowLeft: `${TH}/left-arrow.svg`,
  arrowRight: `${TH}/right-arrow.svg`,
  roiBg: `${TH}/our-intelligence-bg.webp`,
  ceoPhoto: '/images/founder.png',
  ceoShape1: `${TH}/ceo-shape1.svg`,
  ceoShape2: `${TH}/ceo-shape2.webp`,
  ceoBlur: `${TH}/ceoblurimg2.png`,
  ceoDot: `${TH}/ceodot-img.svg`,
  ceoSign: `${UP}/2025/10/ceo-signature.webp`,
  faqBg: `${TH}/faqshapebackimg.webp`,
  faqArrow: `${TH}/faq-downarw.svg`,
  contactLeft: `${TH}/getstart-leftbackimg.webp`,
  dot: `${TH}/dot-img.svg`,
} as const;

export const INSPIRED_NAV = [
  { id: 'about', label: 'About', href: '/about' },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'solutions', label: 'Solutions', href: '/approach' },
  { id: 'case-studies', label: 'Case Studies', href: '/#portfolio' },
  { id: 'blog', label: 'Blog', href: '/resources' },
] as const;

export const INSPIRED_NAV_CTA = { label: 'Hire Us', href: '/contact' } as const;

export const INSPIRED_ANNOUNCE = [
  { line: 'ZeeShad — Done-for-you digital marketing for US businesses', href: '/contact' },
  { line: 'Book a scoping call — one-page scope within three business days', href: '/contact' },
] as const;

export const INSPIRED_HERO = {
  h1: 'Transforming Ideas Into Cutting-Edge',
  h1Accent: 'Digital Solutions',
  h1Words: ['Software', 'Websites', 'Marketing'],
  body: 'Creating innovative, high-impact web-design and digital solutions that accelerate growth and redefine your business online',
  cta: { label: 'Schedule a Call', href: '/contact' },
  videoSrc: '/videos/hero.mp4',
} as const;

export const INSPIRED_STATS = {
  eyebrow: 'Our Stats',
  title: 'Expertise to transform business with Technology',
  titleAccent: 'And Marketing',
  body: 'We move beyond maintenance, giving businesses sharp insights, useful data, and real momentum to stay ahead in a constantly shifting digital world.',
  cards: [
    { value: '25+', label: 'Clients Worldwide' },
    { value: '+10', label: 'Professionals' },
    { value: '98%', label: 'Retention Rate' },
    { value: '+40', label: 'Projects Executed' },
  ],
  awardLogos: [
    `${UP}/2025/11/forbes-v3.png`,
    `${UP}/2025/11/del.png`,
    `${UP}/2025/11/allica-bank-new-logoo.png`,
    `${UP}/2025/12/KDG-2025.png`,
    `${UP}/2025/11/1.svg`,
    `${UP}/2025/11/2.svg`,
    `${UP}/2025/11/3.svg`,
    `${UP}/2025/11/5.svg`,
    `${UP}/2025/11/6.svg`,
    `${UP}/2025/11/12.svg`,
  ],
} as const;

export const INSPIRED_SERVICES = {
  eyebrow: 'Our Services',
  title: 'Our Services to Grow Your Brand',
  cta: { label: 'View All Services', href: '/services' },
  items: [
    {
      title: 'Digital Marketing',
      body: 'As a results-driven digital marketing agency, we help your business gain visibility and drive targeted traffic.',
      href: '/services/digital-marketing',
      image: `${UP}/2025/10/digital-mark-img.png`,
    },
    {
      title: 'Website Development',
      body: 'We deliver scalable and robust website development services tailored to your business goals.',
      href: '/services/website-development',
      image: `${UP}/2025/10/web-development-img.webp`,
    },
    {
      title: 'Mobile App Development',
      body: 'Our mobile applications are optimized for flawless performance and superior user experiences.',
      href: '/services/mobile-app-development',
      image: `${UP}/2025/10/mobile-app-dev.webp`,
    },
  ],
} as const;

export const INSPIRED_CLIENTS = {
  eyebrow: 'Clients We Have Worked With',
  title: 'Driving Digital Transformation for Global Leaders',
  logos: [
    { src: '/images/clients/vibemetal.png', alt: 'Vibe Metal' },
    { src: '/images/clients/happy-little-paws.png', alt: 'Happy Little Paws' },
    { src: '/images/clients/dyag-east.png', alt: 'Dyag East' },
    { src: '/images/clients/hando-health.svg', alt: 'Hando Health' },
    { src: '/images/clients/dr-shahrukh-memon.png', alt: 'Dr. Shahrukh Memon' },
    { src: '/images/clients/vppss.webp', alt: 'Vigilant Pro Private Security Services' },
    { src: '/images/clients/ame-electrical.png', alt: 'AME Electrical' },
    { src: '/images/clients/ascent365.png', alt: 'Ascent Innovations' },
  ],
} as const;

export const INSPIRED_AI = {
  eyebrow: "let's Talk AI",
  title: 'Future-proof Your Business With Our Intelligent AI Tech',
  body: 'Take advantage of our complete range of AI services, AI Consulting, built to drive tangible business impact. Our robust AI systems are designed using industry best practices to streamline your business operations, strengthen customer loyalty, unlock new capabilities, and create opportunities in untapped markets.',
  bullets: [
    'AI service solutions',
    'AI development',
    'AI chatbot development',
    'Generative AI consulting',
  ],
  cta: { label: 'Explore AI Tech With Us', href: '/contact' },
  watermark: 'ZEESHAD',
  projectsNote: '20+ Successful Projects',
} as const;

export const INSPIRED_CASES = {
  eyebrow: 'case studies',
  title: 'Dive into Our Remarkable Portfolio',
  cta: { label: 'View All Case Studies', href: '/case-studies' },
  items: [
    {
      title: 'Sample project: Retail website rebuild',
      image: '/images/webdevelopment.png',
    },
    {
      title: 'Sample project: Mobile booking app',
      image: '/images/MobileApp.png',
    },
    {
      title: 'Sample project: Paid social campaign',
      image: '/images/FacebookAds.png',
    },
    {
      title: 'Sample project: Brand studio refresh',
      image: '/images/brand/studio-desk.jpg',
    },
    {
      title: 'Sample project: Operations dashboard',
      image: '/images/brand/systems-modules.jpg',
    },
    {
      title: 'Sample project: AI support assistant',
      image: '/images/ai/ai-work.jpg',
    },
    {
      title: 'Sample project: Service business landing pages',
      image: '/images/slide-1.png',
    },
    {
      title: 'Sample project: Clinic appointment flow',
      image: '/images/slide-2.png',
    },
  ],
} as const;

export const INSPIRED_TESTIMONIALS = {
  eyebrow: 'Client Testimonials',
  title: 'What Our Client Say About ZeeShad',
  body: 'Sample quotes for layout and review. Names, roles, and results are dummy placeholders, not real client feedback.',
  items: [
    {
      quote: 'This is placeholder quote text for a dummy retail website testimonial.',
      name: 'Sample Client A',
      role: 'Retail, dummy account',
      image: '/images/ai/customer.jpg',
    },
    {
      quote: 'This is placeholder quote text for a dummy clinic booking testimonial.',
      name: 'Sample Client B',
      role: 'Healthcare, dummy account',
      image: '/images/ai/avatar-2.jpg',
    },
    {
      quote: 'This is placeholder quote text for a dummy B2B campaign testimonial.',
      name: 'Sample Client C',
      role: 'B2B services, dummy account',
      image: '/images/ai/avatar-3.jpg',
    },
    {
      quote: 'This is placeholder quote text for a dummy operations dashboard testimonial.',
      name: 'Sample Client D',
      role: 'Operations, dummy account',
      image: '/images/ai/customer.jpg',
    },
    {
      quote: 'This is placeholder quote text for a dummy mobile app testimonial.',
      name: 'Sample Client E',
      role: 'Mobile product, dummy account',
      image: '/images/ai/avatar-2.jpg',
    },
    {
      quote: 'This is placeholder quote text for a dummy brand refresh testimonial.',
      name: 'Sample Client F',
      role: 'Brand studio, dummy account',
      image: '/images/ai/avatar-3.jpg',
    },
  ],
} as const;

export const INSPIRED_ROI = {
  eyebrow: 'Our Intelligence',
  title: 'The ROI of Digital Transformation',
  items: [
    {
      eyebrow: 'Efficiency',
      title: 'Automating Processes',
      body: 'We help you cut repetitive tasks, streamline systems, and run operations effortlessly.',
      icon: `${UP}/2025/10/our-intelligence-icon1.svg`,
    },
    {
      eyebrow: 'Growth',
      title: 'Fortifying Business Performance',
      body: 'You can scale with confidence as we align the latest technology with your business goals.',
      icon: `${UP}/2025/10/our-intelligence-icon2.svg`,
    },
    {
      eyebrow: 'Innovation',
      title: 'Crafting Future-Ready Solutions',
      body: 'Our specialized teams design intelligent systems that keep you ahead in an ever-evolving market.',
      icon: `${UP}/2025/10/our-intelligence-icon3.svg`,
    },
  ],
  cta: { label: 'Talk To Our Expert', href: '/contact' },
} as const;

export const INSPIRED_CEO = {
  eyebrow: 'A Word From Our CEO',
  title: 'A brief message from our Founder & CEO',
  paragraphs: [
    'At ZeeShad, we believe in your ideas and leverage our extensive knowledge to bring them to life. Our success is not defined only by numbers or projects, but by the impact we create.',
    'As digital marketing company in Karachi we are transforming ideas into digital power, helping businesses adapt, grow, and thrive in this rapidly changing world. Each step forward is built on the dedication, creativity, and passion of our incredible team.',
    'The future holds immense opportunities, and we are ready to embrace them with confidence. Together, we will continue to innovate, lead, and shape a brighter tomorrow.',
  ],
} as const;

export const INSPIRED_TECH = {
  eyebrow: 'Technology',
  title: 'Our tech Capabilities',
  items: [
    { name: 'WordPress', icon: `${UP}/2025/10/wordpres-icon.webp` },
    { name: 'React', icon: `${UP}/2025/10/reactimg.webp` },
    { name: 'Angular', icon: `${UP}/2025/10/angulericon.webp` },
    { name: 'Node', icon: `${UP}/2025/10/nodeicon.webp` },
    { name: 'Woo Commerce', icon: `${UP}/2025/10/wocmerceicon.webp` },
    { name: 'Webflow', icon: `${UP}/2025/10/webflowicon.webp` },
    { name: 'Shopify', icon: `${UP}/2025/10/shopifyicon.webp` },
    { name: 'React Native', icon: `${UP}/2025/10/reactnativeicon.webp` },
    { name: 'PHP', icon: `${UP}/2025/10/phpicon.webp` },
    { name: 'Squarespace', icon: `${UP}/2025/10/squarespaceicon.webp` },
    { name: 'Python', icon: `${UP}/2025/10/pythonicon.webp` },
    { name: 'Magento', icon: `${UP}/2025/10/magentoicon.webp` },
    { name: 'GoHighLevel', icon: `${UP}/2025/10/goheight-levelicon.webp` },
    { name: 'Hubspot', icon: `${UP}/2025/10/hubspoticon.webp` },
    { name: 'Laravel', icon: `${UP}/2025/10/laravelicon.webp` },
    { name: 'Flutter', icon: `${UP}/2025/10/fluttericon.webp` },
  ],
} as const;

export const INSPIRED_FAQ = {
  eyebrow: 'FAQs',
  title: 'Frequently Asked Questions',
  items: [
    {
      q: 'What industries do ZeeShad serve?',
      a: 'At ZeeShad, we are committed to serving various industries, including healthcare, ride-sharing, e-commerce, gaming, fitness, and more. Here, you can access a complete digital transformation from experts to lead long-term success and growth.',
    },
    {
      q: 'What makes ZeeShad different from other agencies?',
      a: 'ZeeShad is widely recognized for its standard of excellence in everything we do. Our expert team combines the perfect blend of creativity, modern technology, and a customer-first approach to deliver a unique digital experience. We aim to fulfill your business goals and demands with the right strategies and digital solutions.',
    },
    {
      q: 'How do you ensure project quality?',
      a: 'At ZeeShad, we are dedicated to our comprehensive and committed work approach. We follow rigorous quality control, which includes testing, feedback loops, and continuous improvements, to deliver flawless outcomes.',
    },
    {
      q: 'What kind of support do you offer after project completion?',
      a: 'At ZeeShad, we ensure extensive post-launch support. For instance, we offer comprehensive maintenance, updates, and troubleshooting to ensure your digital solutions remain effective.',
    },
    {
      q: 'What software development services do you offer?',
      a: 'We provide comprehensive software development services. Some of our services include web and mobile app development, enterprise software, SaaS platforms, and AI-driven solutions. We make sure that each project is tailored to your specific business requirements and long-term goals.',
    },
    {
      q: 'Does ZeeShad provide web development services?',
      a: 'Yes, we do specialise in end-to-end web development. Our services cover everything from design, front-end and back-end development, CMS integration, and performance optimisation. Basically, our goal is to create secure, scalable websites that support your business growth.',
    },
  ],
} as const;

export const INSPIRED_CONTACT = {
  title: "Let's Build Something Extraordinary Together!",
  body: 'Get a wide range of expert services from web development, software solutions, and digital strategies that drive measurable business growth.',
  stats: [
    { value: '25+', label: 'Clients Worldwide', icon: `${UP}/2025/10/worldwideicon.svg` },
    { value: '+10', label: 'Professionals', icon: `${UP}/2025/10/house-exprticon.svg` },
    { value: '98%', label: 'Retention Rate', icon: `${UP}/2025/10/awardicon.svg` },
    { value: '+40', label: 'Projects Executed', icon: `${UP}/2025/10/revw-icon.svg` },
  ],
  note: "What's Next? Our Consultants will reply back to you within 7 hours or less",
  ready: "Ready to get started? Share your goals, and we'll help you design the right digital path.",
} as const;
