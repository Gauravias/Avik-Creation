import type {
  PublishingStep,
  FeatureItem,
  PublishingPlan,
} from '../types/publishing';

export interface BrandInfo {
  name: string;
  tagline: string;
  heroBadge: string;
  heroTitleStart: string;
  heroTitleHighlight: string;
  heroDescription: string;
  primaryCta: string;
  secondaryCta: string;
  aboutHeading: string;
  aboutParagraph: string;
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  location: string;
}

export interface HeroStat {
  label: string;
  sublabel: string;
}

export interface PodPillar {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const BRAND_INFO: BrandInfo = {
  name: 'Advik Creations',
  tagline: 'Author-First Publishing & Print-on-Demand Studio',
  heroBadge: 'Empowering Authors Across India & Worldwide',
  heroTitleStart: 'Turn Your Manuscript Into a Published Book with',
  heroTitleHighlight: 'Advik Creations',
  heroDescription:
    'Publish paperbacks, hardcovers, and eBooks with complete creative control. Keep 100% of your net profit, retain full copyright ownership, and reach readers in 150+ countries without bulk printing risk.',
  primaryCta: 'Explore Publishing Plans',
  secondaryCta: 'Calculate Royalty',
  aboutHeading: 'Built for Writers, Educators & Storytellers',
  aboutParagraph:
    'Advik Creations bridges modern Print-on-Demand technology with hands-on editorial and design craftsmanship. Whether you are publishing a debut novel, poetry anthology, academic guide, or children’s book, our team handles ISBN registration, layout formatting, global storefront distribution, and launch promotion while keeping 100% ownership with you.',
  email: 'contact@advikcreations.in',
  whatsappNumber: '918299890048',
  whatsappDisplay: '+91 82998 90048',
  location: 'Uttar Pradesh, India • Global Print & Digital Reach',
};

export const HERO_STATS: HeroStat[] = [
  { label: '100% Net Profit', sublabel: 'You set MRP & keep profits' },
  { label: '150+ Countries', sublabel: 'Amazon, Flipkart & Global' },
  { label: 'Full Copyright', sublabel: '100% author ownership' },
  { label: 'Zero Stock Risk', sublabel: 'Print-on-Demand model' },
];

export const PUBLISHING_STEPS: PublishingStep[] = [
  {
    step: 1,
    title: 'Choose Your Plan',
    description:
      'Pick a guided publishing package or request a custom combination tailored to your manuscript.',
  },
  {
    step: 2,
    title: 'Submit Book Details',
    description:
      'Share your working title, genre, estimated page count, and target reading format.',
  },
  {
    step: 3,
    title: 'Clear Author Agreement',
    description:
      'Sign a straightforward contract guaranteeing 100% copyright and transparent royalty terms.',
  },
  {
    step: 4,
    title: 'Manuscript Check',
    description:
      'Upload your draft for structural review, formatting alignment, and editorial readiness.',
  },
  {
    step: 5,
    title: 'Cover & Interior Design',
    description:
      'Our designers craft custom cover artwork and clean, readable interior page layouts.',
  },
  {
    step: 6,
    title: 'Proof Review & Approval',
    description:
      'Inspect the formatted digital proof and approve every detail before production begins.',
  },
  {
    step: 7,
    title: 'ISBN & Global Release',
    description:
      'Receive your official ISBN and publish across Amazon, Flipkart, and international channels.',
  },
  {
    step: 8,
    title: 'Marketing & Payouts',
    description:
      'Promote your book with launch assets and receive 100% of net profits directly.',
  },
];

export const WHY_CHOOSE_US: FeatureItem[] = [
  {
    id: 'profit-share',
    title: '100% Net Profit Share',
    description:
      'Keep every rupee of net profit from your book sales. Decide your own selling price with zero hidden cuts.',
    icon: 'IndianRupee',
  },
  {
    id: 'pod-model',
    title: 'On-Demand Printing',
    description:
      'Each copy is printed when an order arrives—eliminating upfront bulk stock costs and keeping books in print.',
    icon: 'Layers',
  },
  {
    id: 'global-reach',
    title: 'Worldwide Distribution',
    description:
      'Sell across India, the US, UK, Canada, Europe, and Australia via major online bookstores and digital platforms.',
    icon: 'Globe',
  },
  {
    id: 'in-house-team',
    title: 'Dedicated Creative Team',
    description:
      'Your manuscript is handled carefully by editors, book designers, and formatters focused on clean finishing.',
    icon: 'Palette',
  },
  {
    id: 'book-marketing',
    title: 'Growth & Launch Support',
    description:
      'Boost discoverability with promotional graphics, marketplace visibility guidance, review outreach, and press kits.',
    icon: 'Megaphone',
  },
  {
    id: 'ip-ownership',
    title: 'Complete Copyright Control',
    description:
      'Your work remains 100% yours. Order author copies at subsidized print rates whenever you need them.',
    icon: 'ShieldCheck',
  },
];

export const PUBLISHING_SERVICES: FeatureItem[] = [
  {
    id: 'guided-publishing',
    title: 'Guided Self-Publishing',
    description:
      'Step-by-step publishing support for fiction, non-fiction, poetry, academic titles, and children’s books.',
    icon: 'BookOpen',
  },
  {
    id: 'editing-proofreading',
    title: 'Editing & Proofreading',
    description:
      'Careful grammar, punctuation, and clarity refinement so your manuscript reads smoothly.',
    icon: 'FileCheck2',
  },
  {
    id: 'cover-design',
    title: 'Custom Cover Design',
    description:
      'Genre-matched front, spine, and back cover artwork built to stand out on shelves and screens.',
    icon: 'Sparkles',
  },
  {
    id: 'interior-layout',
    title: 'Interior Typesetting',
    description:
      'Balanced margins, consistent typography, and clean chapter styling for print and digital editions.',
    icon: 'LayoutTemplate',
  },
  {
    id: 'ebook-conversion',
    title: 'eBook Formatting',
    description:
      'Clean ePub and Kindle-compatible files formatted for smartphones, tablets, and e-readers.',
    icon: 'Tablet',
  },
  {
    id: 'book-marketing',
    title: 'Book Marketing & PR',
    description:
      'Launch campaigns, social media creatives, reader review drives, and promotional kits.',
    icon: 'TrendingUp',
  },
  {
    id: 'author-website',
    title: 'Author & Book Website',
    description:
      'Dedicated author landing pages and book showcases to connect directly with readers.',
    icon: 'Laptop',
  },
  {
    id: 'audiobook-production',
    title: 'Audiobook Production',
    description:
      'Clear voice narration and audio mastering to bring your book to audio listeners.',
    icon: 'Headphones',
  },
];

export const POD_PILLARS: PodPillar[] = [
  {
    id: 'demand-printing',
    number: '01',
    title: 'Printed Only When Ordered',
    description:
      'Digital print technology produces copies on demand, preventing unsold inventory waste and high initial outlays.',
  },
  {
    id: 'fast-turnaround',
    number: '02',
    title: 'Faster Path to Market',
    description:
      'Move from finalized manuscript to live storefront in weeks instead of waiting through long traditional cycles.',
  },
  {
    id: 'always-available',
    number: '03',
    title: 'Never Goes Out of Print',
    description:
      'Unlike traditional print runs that get discontinued, your title stays continuously available for new readers.',
  },
  {
    id: 'author-copies',
    number: '04',
    title: 'Author Copies at Base Cost',
    description:
      'Purchase copies for launches, workshops, or personal gifting at production cost with flexible ordering.',
  },
];

export const PUBLISHING_PLANS: PublishingPlan[] = [
  {
    id: 'essential',
    name: 'Essential Launch',
    subtitle: 'Great for first-time authors with a ready manuscript',
    price: '₹6,999',
    features: [
      'Official ISBN & Barcode Allocation',
      'Standard Cover & Interior Layout',
      'Paperback Print-on-Demand Setup',
      'Listing on Amazon.in, Flipkart & Storefront',
      '100% Net Profit Share & Sales Tracking',
      '5 Complimentary Author Copies',
    ],
  },
  {
    id: 'signature',
    name: 'Signature Studio',
    subtitle: 'Complete editorial, custom design & wider reach',
    price: '₹14,999',
    popular: true,
    features: [
      'Everything in Essential Launch',
      'Copyediting & Proofreading Pass',
      'Bespoke Cover Design + Interior Styling',
      'Global Distribution + Kindle eBook Edition',
      'Social Media Launch Kit & Promo Graphics',
      '15 Complimentary Author Copies',
    ],
  },
  {
    id: 'bestseller',
    name: 'Bestseller Suite',
    subtitle: 'Multi-format publishing with promotional push',
    price: '₹27,999',
    features: [
      'Everything in Signature Studio',
      'Priority Design & Layout Revisions',
      'Hardcover + Paperback + eBook Formats',
      'Author Showcase Page & Press Kit',
      'Targeted Ad & Launch Campaign Support',
      '30 Complimentary Author Copies',
    ],
  },
];