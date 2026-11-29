import { useState, useMemo } from 'react';
import type { FC } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Globe,
  Layers,
  Megaphone,
  PenTool,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  deliverables: string[];
}

export interface ServiceCategory {
  id: string;
  label: string;
  headline: string;
  summary: string;
  icon: FC<{ className?: string }>;
  items: ServiceItem[];
}

interface ServicePageProps {
  companyName?: string;
  whatsappNumber?: string;
  onSelectService?: (serviceTitle: string) => void;
}

const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'design-studio',
    label: 'Design & Markup',
    headline: 'Book Design, Poster Design, Markup & Custom Illustrations',
    summary:
      'Visual craft across interior typesetting, covers, campaign posters, precision markup, and bespoke artwork.',
    icon: PenTool,
    items: [
      {
        id: 'basic-interior',
        title: 'Basic Interior Design & Typesetting',
        tag: 'PRINT-READY',
        description:
          'Clean, reader-friendly typesetting tailored for text-focused books and manuscripts with light image placement, formatted accurately to your chosen trim size.',
        deliverables: ['Standard Trim Sizing', 'Balanced Margins & Fonts', 'Press-Ready PDF'],
      },
      {
        id: 'premium-interior',
        title: 'Premium Interior Design',
        tag: 'COMPLEX LAYOUTS',
        description:
          'Custom layout concepts crafted for illustrated books, academic titles, tables, diagrams, and equations—refined collaboratively before full typesetting.',
        deliverables: ['Multiple Concept Spreads', 'Figures, Tables & Equations', 'Custom Chapter Styling'],
      },
      {
        id: 'basic-cover',
        title: 'Basic Cover Design',
        tag: 'FRONT · SPINE · BACK',
        description:
          'Genre-aligned cover templates combining licensed visual assets, clear title typography, back-cover blurb, author bio, spine sizing, and ISBN barcode placement.',
        deliverables: ['Front, Spine & Back', 'ISBN Barcode Setup', 'Print & eBook Cover'],
      },
      {
        id: 'premium-cover',
        title: 'Premium Cover Design',
        tag: 'BESPOKE ART',
        description:
          'Original cover concepts built from scratch around your story and audience, with dedicated design consultation until the final artwork is locked.',
        deliverables: ['Custom Concept Options', '1-on-1 Art Direction', 'High-Res Print & Digital Files'],
      },
      {
        id: 'poster-markup',
        title: 'Poster Design & Markup Design',
        tag: 'VISUAL & PREPRESS',
        description:
          'High-impact promotional posters, launch banners, bookmarks, and precision markup design for structured print and digital publishing workflows.',
        deliverables: ['Event & Launch Posters', 'Structured XML/Print Markup', 'Social & Print Flyers'],
      },
      {
        id: 'custom-illustrations',
        title: 'Custom Illustrations',
        tag: 'ORIGINAL ARTWORK',
        description:
          'Hand-crafted sketches, character art, diagrams, and editorial cartoons created specifically to match your narrative tone and page layout.',
        deliverables: ['Character & Scene Art', 'Vector & Raster Masters', 'Full Print Resolution'],
      },
    ],
  },
  {
    id: 'editing-content',
    label: 'Editing & Content',
    headline: 'Editorial Precision & Original Content Creation',
    summary:
      'From crisp proofreading to deep structural refinement and end-to-end content creation that preserves your authentic voice.',
    icon: BookOpen,
    items: [
      {
        id: 'basic-editing',
        title: 'Basic Editing & Proofreading',
        tag: 'LINE ACCURACY',
        description:
          'Thorough correction of grammar, spelling, punctuation, and sentence flow without altering your natural writing voice—followed by post-layout proofreading.',
        deliverables: ['Grammar & Punctuation Fix', 'Original Voice Preserved', 'Final Typeset Proof Check'],
      },
      {
        id: 'comprehensive-editing',
        title: 'Comprehensive Editing & Proofreading',
        tag: 'DEEP REVISION',
        description:
          'In-depth editorial polishing that resolves structural inconsistencies, refines clarity, and tightens paragraphs for maximum readability and impact.',
        deliverables: ['Sentence & Flow Rewrites', 'Clarity & Consistency Check', 'Pre-Press Final Proofing'],
      },
      {
        id: 'content-creation',
        title: 'Content Creation & Story Development',
        tag: 'CONCEPT TO DRAFT',
        description:
          'Collaborative content creation for books, educational modules, brand stories, and structured outlines—turning raw ideas into cohesive, engaging chapters.',
        deliverables: ['Chapter & Plot Architecture', 'Educational & Brand Content', 'Polished Manuscript Drafts'],
      },
    ],
  },
  {
    id: 'publishing-printing',
    label: 'Publishing & Printing',
    headline: 'End-to-End Book Publishing & Precision Book Printing',
    summary:
      'Complete production pipelines from ISBN assignment and digital formatting to sharp offset and print-on-demand runs.',
    icon: Layers,
    items: [
      {
        id: 'book-publishing',
        title: 'Complete Book Publishing',
        tag: 'EST. 2021 STUDIO',
        description:
          'Guided paperback, hardcover, and eBook publishing with full creative ownership, transparent reporting, and dedicated production coordination.',
        deliverables: ['Paperback, Hardcover & eBook', 'ISBN & Metadata Setup', '100% Author Ownership'],
      },
      {
        id: 'book-printing',
        title: 'Book Printing & Finishing',
        tag: 'OFFSET & POD',
        description:
          'Crisp monochrome and full-color book printing with matte or gloss lamination, sturdy binding, and flexible batch or on-demand quantities.',
        deliverables: ['Offset & Print-on-Demand', 'Matte / Gloss Lamination', 'Author Copy Fulfillment'],
      },
      {
        id: 'out-of-print-revival',
        title: 'Re-Composition of Out-of-Print Books',
        tag: 'ARCHIVE REVIVAL',
        description:
          'Breathe new life into older or out-of-stock titles by modernizing interior typography, refreshing cover design, and re-launching across digital and print channels.',
        deliverables: ['Modern Interior Re-Typeset', 'Refreshed Cover Edition', 'Re-Listing Across Stores'],
      },
    ],
  },
  {
    id: 'web-app',
    label: 'Website & App Design',
    headline: 'Custom Website Design & Mobile App Design',
    summary:
      'Modern digital platforms built for authors, publishers, educators, and businesses—all crafted under one roof.',
    icon: Smartphone,
    items: [
      {
        id: 'author-book-website',
        title: 'Author & Book Website Design',
        tag: 'FAST & RESPONSIVE',
        description:
          'Custom-designed websites featuring book showcases, chapter previews, author biography, media gallery, and direct reader inquiry forms.',
        deliverables: ['Responsive UI/UX Design', 'Book & Author Showcase Pages', 'SEO-Ready Architecture'],
      },
      {
        id: 'ecommerce-portal',
        title: 'E-Commerce & Direct Book Storefront',
        tag: 'DIRECT SALES',
        description:
          'Sell print editions, bundles, and digital downloads directly to readers with integrated checkout, catalog filtering, and order management.',
        deliverables: ['Integrated Payment Flow', 'Catalog & Stock Controls', 'Mobile-First Storefront'],
      },
      {
        id: 'app-design',
        title: 'Mobile App Design (UI/UX & Prototype)',
        tag: 'IOS & ANDROID UI',
        description:
          'Intuitive mobile app interfaces for reading platforms, learning portals, and brand ecosystems—designed with clean navigation and interactive prototypes.',
        deliverables: ['User Flow & Wireframes', 'Interactive Design System', 'Developer-Ready Assets'],
      },
    ],
  },
  {
    id: 'marketing-pr',
    label: 'Digital Marketing',
    headline: 'Digital Marketing, Campaigns & Audience Growth',
    summary:
      'Targeted digital ads, video trailers, media outreach, and storefront optimization to get your work discovered.',
    icon: Megaphone,
    items: [
      {
        id: 'search-social-ads',
        title: 'Search & Social Ad Campaigns',
        tag: 'TARGETED REACH',
        description:
          'Custom Google search/display campaigns and Meta (Facebook & Instagram) ad creatives tailored to your target audience and flexible budget.',
        deliverables: ['Audience & Keyword Targeting', 'Custom Ad Copy & Banners', 'Flexible Budget Pacing'],
      },
      {
        id: 'marketplace-ads-promos',
        title: 'Marketplace Pre-Orders, Ads & Coupons',
        tag: 'STOREFRONT BOOST',
        description:
          'Pre-release order setup, sponsored marketplace ads, promotional discount coupons, and A+ enhanced product listings for higher conversion.',
        deliverables: ['Pre-Order Launch Setup', 'Sponsored Ad Optimization', 'A+ Content & Coupon Setup'],
      },
      {
        id: 'video-marketing-kit',
        title: 'Promotional Video Trailer & Print Kit',
        tag: 'VISUAL LAUNCH',
        description:
          'Engaging book teaser videos for YouTube and social feeds paired with custom-designed bookmarks, flyers, and social media page branding.',
        deliverables: ['Motion Book Trailer', 'Bookmarks & Launch Flyers', 'Social Profile Branding'],
      },
      {
        id: 'pr-media-events',
        title: 'Press Releases, Media & Launch Events',
        tag: 'PUBLICITY & PR',
        description:
          'Wide online press release syndication, journalist Q&A features, and coordinated launch events or panel discussions to build public buzz.',
        deliverables: ['250+ Media Outlet Syndication', 'Newspaper & Digital Features', 'Launch Event Coordination'],
      },
      {
        id: 'community-influencers',
        title: 'Influencer Outreach, Newsletters & Giveaways',
        tag: 'READER BUZZ',
        description:
          'Book blogger collaborations, curated newsletter spotlights, guest blog features, reader giveaways, and Goodreads profile optimization.',
        deliverables: ['Genre Bookstagram & Bloggers', 'Newsletter & Guest Features', 'Reader Giveaway Campaigns'],
      },
    ],
  },
  {
    id: 'distribution-rights',
    label: 'Distribution & Rights',
    headline: 'Global Distribution, Retail Reach & Legal Protection',
    summary:
      'Put your books on digital and physical shelves worldwide while safeguarding your intellectual property.',
    icon: Globe,
    items: [
      {
        id: 'india-global-online',
        title: 'India & International Online Distribution',
        tag: 'GLOBAL STOREFRONTS',
        description:
          'Make paperback and hardcover editions available across major Indian marketplaces as well as international storefronts in the US, UK, Europe, Canada, and Australia.',
        deliverables: ['Pan-India Storefront Listing', 'US, UK, EU & AU Channels', 'Print-on-Demand Fulfillment'],
      },
      {
        id: 'wholesale-library-network',
        title: 'Global Wholesale & Library Network',
        tag: '39,000+ PARTNERS',
        description:
          'Expand reach into international wholesale catalogs, independent booksellers, university stores, and library procurement systems worldwide.',
        deliverables: ['Global Wholesale Catalog', 'Library & Academic Reach', 'Multi-Country Availability'],
      },
      {
        id: 'ebook-audiobook-dist',
        title: 'eBook & Audiobook Production & Distribution',
        tag: 'DIGITAL & AUDIO',
        description:
          'Reflowable eBook conversion plus complete audiobook narration, sound mastering, and distribution across 15+ leading digital and audio platforms.',
        deliverables: ['Kindle, Play Books & Kobo', 'Human / AI Narration & Mastering', '15+ Global Audio Channels'],
      },
      {
        id: 'retail-bookfairs',
        title: 'Retail Bookstore Placement & Book Fairs',
        tag: 'OFFLINE PRESENCE',
        description:
          'Curated genre evaluation for physical bookstore placement across India alongside dedicated display setups at major literary festivals and book fairs.',
        deliverables: ['40+ Partner Bookstores', 'Book Fair Display Management', 'Periodic Sales Statements'],
      },
      {
        id: 'copyright-translation-doi',
        title: 'Copyright, Translation & DOI Certification',
        tag: 'RIGHTS & CERTIFICATION',
        description:
          'End-to-end assistance for official copyright registration, English-to-Indian regional language translation, academic DOI assignment, and timestamp certification.',
        deliverables: ['Official Copyright Filing', 'Regional Language Translation', 'DOI & Timestamp Verification'],
      },
    ],
  },
];

export const Service: FC<ServicePageProps> = ({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  onSelectService,
}) => {
  const [activeTab, setActiveTab] = useState<string>(SERVICE_CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleInquiry = (title: string) => {
    if (onSelectService) {
      onSelectService(title);
      return;
    }
    const msg = `Hi ${companyName}, I would like to know more about "${title}".`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const currentCategory = useMemo(
    () => SERVICE_CATEGORIES.find((c) => c.id === activeTab) ?? SERVICE_CATEGORIES[0],
    [activeTab]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return currentCategory.items;

    return SERVICE_CATEGORIES.flatMap((cat) => cat.items).filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.deliverables.some((d) => d.toLowerCase().includes(q))
    );
  }, [currentCategory, searchQuery]);

  const ActiveCategoryIcon = currentCategory.icon;

  return (
    <section
      id="services"
      className="relative min-h-screen w-full overflow-hidden bg-white py-12 text-slate-900 transition-colors duration-300 sm:py-16 dark:bg-[#090d16] dark:text-slate-100"
    >
      <style>{`
        @keyframes vbServiceFadeUp {
          0% {
            opacity: 0;
            transform: translateY(14px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .vb-service-animate {
          animation: vbServiceFadeUp 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .vb-service-animate {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Hero Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-orange-200/70 pb-8 lg:flex-row lg:items-end dark:border-slate-800/90">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E85D04]/25 bg-[#E85D04]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{companyName} · Est. 2021 · Studio Services</span>
            </span>

            <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
              Publishing, Design, Web &amp;{' '}
              <span className="text-[#E85D04] dark:text-[#FF7300]">Growth Services</span>
            </h1>

            <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Everything needed to turn ideas and manuscripts into published books and digital
              platforms—across book publishing, book printing, book &amp; poster design, markup,
              editing, content creation, digital marketing, website design, and app design.
            </p>
          </div>

          {/* Quick Search Bar */}
          <div className="w-full lg:w-80">
            <label htmlFor="service-search" className="sr-only">
              Search services
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="service-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cover, ISBN, website, ads..."
                className="w-full rounded-full border border-orange-200/90 bg-[#FFFDF9] py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E85D04] focus:outline-none dark:border-slate-800 dark:bg-[#0d1322] dark:text-white dark:focus:border-[#FF7300]"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap gap-2">
          {SERVICE_CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isActive = !searchQuery.trim() && category.id === activeTab;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab(category.id);
                }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold tracking-wide transition-all duration-200 sm:text-sm ${
                  isActive
                    ? 'bg-[#E85D04] text-white shadow-md shadow-[#E85D04]/25 dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/20'
                    : 'border border-orange-200/80 bg-[#FFF8F2] text-slate-700 hover:border-[#E85D04]/60 hover:text-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-300 dark:hover:border-[#FF7300]/50 dark:hover:text-[#FFA600]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Banner */}
        {!searchQuery.trim() ? (
          <div
            key={currentCategory.id}
            className="vb-service-animate mt-8 flex flex-col justify-between gap-4 rounded-3xl border border-orange-200/80 bg-[#FFF8F2] p-5 sm:flex-row sm:items-center sm:p-6 dark:border-slate-800 dark:bg-[#0d1322]"
          >
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E85D04] text-white dark:bg-[#FF7300] dark:text-slate-950">
                <ActiveCategoryIcon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-slate-950 sm:text-xl dark:text-white">
                  {currentCategory.headline}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  {currentCategory.summary}
                </p>
              </div>
            </div>

            <span className="shrink-0 self-start rounded-full bg-white px-3.5 py-1 font-mono text-xs font-bold text-[#E85D04] sm:self-center dark:bg-[#111827] dark:text-[#FFA600]">
              {currentCategory.items.length} Services
            </span>
          </div>
        ) : (
          <div className="mt-8 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              Showing <span className="font-bold text-[#E85D04] dark:text-[#FF7300]">{filteredItems.length}</span>{' '}
              matching services for &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="cursor-pointer text-xs font-bold text-[#E85D04] underline underline-offset-4 dark:text-[#FFA600]"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Services Grid */}
        {filteredItems.length > 0 ? (
          <div
            key={`${activeTab}-${searchQuery}`}
            className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                style={{ animationDelay: `${idx * 45}ms` }}
                className="vb-service-animate group flex flex-col justify-between rounded-3xl border border-orange-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#E85D04]/70 hover:shadow-lg hover:shadow-[#E85D04]/10 dark:border-slate-800 dark:bg-[#0d1322] dark:hover:border-[#FF7300]/60 dark:hover:shadow-[#FF7300]/10"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E85D04]/10 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                      {item.tag}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-extrabold tracking-tight text-slate-950 transition-colors group-hover:text-[#E85D04] dark:text-white dark:group-hover:text-[#FF7300]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
                    {item.deliverables.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#E85D04] dark:text-[#FF7300]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-2">
                  <button
                    type="button"
                    onClick={() => handleInquiry(item.title)}
                    className="inline-flex w-full cursor-pointer items-center justify-between rounded-2xl border border-orange-200/90 bg-[#FFF8F2] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-slate-900 transition-colors group-hover:border-[#E85D04] group-hover:bg-[#E85D04] group-hover:text-white dark:border-slate-800 dark:bg-[#111827] dark:text-slate-100 dark:group-hover:border-[#FF7300] dark:group-hover:bg-[#FF7300] dark:group-hover:text-slate-950"
                  >
                    <span>Request Details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-orange-300 bg-[#FFF8F2] p-8 text-center dark:border-slate-700 dark:bg-[#0d1322]">
            <p className="text-base font-bold text-slate-900 dark:text-white">
              No matching service found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Try searching for cover design, editing, ISBN, website, app, printing, or marketing.
            </p>
          </div>
        )}

        {/* Bottom Custom Plan Callout */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-orange-200/90 bg-gradient-to-r from-[#FFF7F0] via-white to-[#FFF3E6] p-6 sm:p-8 lg:flex-row lg:items-center dark:border-slate-800 dark:from-[#0d1322] dark:via-[#111827] dark:to-[#0d1322]">
          <div className="max-w-2xl space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
              <ShieldCheck className="h-4 w-4" />
              <span>Pay Only For What You Choose</span>
            </div>
            <h3 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl dark:text-white">
              Not Sure Which Services You Need?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Pick a guided publishing plan or build a custom bundle from the exact design,
              printing, web, app, and marketing services above.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleInquiry('Custom Publishing & Studio Plan')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] sm:text-sm dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/25 dark:hover:bg-[#FFA600]"
            >
              <span>Build a Custom Plan</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;