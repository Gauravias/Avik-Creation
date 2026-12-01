import { useState, useEffect } from 'react';
import {
  Search,
  ChevronRight,
  PhoneCall,
  Check,
  Sparkles,
  MessageCircle,
  SlidersHorizontal,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

export interface SeopackageProps {
  companyName?: string;
  whatsappNumber?: string;
  phoneDisplay?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onSelectPlan?: (planName: string) => void;
}

type CellValue = string | 'check' | 'none';

interface SeoSpecRow {
  label: string;
  category: 'onpage' | 'content-local' | 'offpage-smo';
  starter: CellValue;
  growth: CellValue;
}

const SEO_SPEC_ROWS: SeoSpecRow[] = [
  // Initial Reviews & Analysis
  { label: 'In-Depth Site Analysis', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Duplicate Content Check', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Competition Analysis', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Keyword Analysis', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Broken Links Check', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Google Penalty Check', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Initial Rank Report', category: 'onpage', starter: 'check', growth: 'check' },

  // On Page Optimization
  { label: 'Canonicalization', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Website Page Load Optimization', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Header Tags Optimization', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Html Code Cleanup & Optimization', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Internal Link Structuring & Optimization', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Image & Hyperlink Optimization', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Robots.Txt Creation/Analysis', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Xml Sitemap', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Google Webmaster Tools Set Up (if not set up)', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Google Analytics Set Up (if not setup)', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'On Page Optimization (Pages)', category: 'onpage', starter: '5 Pages', growth: '10 Pages' },
  { label: 'Title & Meta Tags Optimization', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Page Speed Optimization Analysis', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Site Map Creation', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Optimization of robots.txt & GoogleBot crawls', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Proper URL structure analysis', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Shopping cart funnel analysis', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Website usability analysis', category: 'onpage', starter: 'check', growth: 'check' },
  { label: 'Conversion tracking', category: 'onpage', starter: 'check', growth: 'check' },

  // Local Search Optimization
  { label: 'Google My Business Setup & Verification', category: 'content-local', starter: 'none', growth: '1' },
  { label: 'Customer Reviews/Ratings', category: 'content-local', starter: 'none', growth: 'check' },
  { label: 'Local Directory Submissions', category: 'content-local', starter: '2', growth: '5' },

  // Content Marketing (per month)
  { label: 'Blog Writing (per month)', category: 'content-local', starter: '1', growth: '2' },
  { label: 'Article Writing (per month)', category: 'content-local', starter: '1', growth: '2' },
  { label: 'Press Release Writing', category: 'content-local', starter: 'none', growth: '1 in 6 Months' },
  { label: 'Guest Blog Posting', category: 'content-local', starter: 'none', growth: 'none' },
  { label: 'Premium PR Distribution', category: 'content-local', starter: 'none', growth: 'none' },
  { label: 'Infographic Creation', category: 'content-local', starter: 'none', growth: '1' },
  { label: 'PPT Video Creation', category: 'content-local', starter: 'none', growth: 'none' },
  { label: 'PDF Creation', category: 'content-local', starter: 'none', growth: '1' },
  { label: 'PPT Creation', category: 'content-local', starter: 'none', growth: 'none' },
  { label: 'Classified Writing', category: 'content-local', starter: '1', growth: '1' },

  // Off Page Optimization
  { label: 'Article Submission', category: 'offpage-smo', starter: '5', growth: '10' },
  { label: 'Blog Submission', category: 'offpage-smo', starter: '1', growth: '2' },
  { label: 'Press Release Submission', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'PPT Video Submission', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'PPT Submission', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Infographic Distribution', category: 'offpage-smo', starter: '5', growth: '10' },
  { label: 'Article Promotion', category: 'offpage-smo', starter: '3', growth: '6' },
  { label: 'Blog Promotion', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Press Release Promotion', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Infographic Promotion', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'PPT Promotion', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Coupon Distribution', category: 'offpage-smo', starter: '5', growth: '10' },
  { label: 'Classified Submissions', category: 'offpage-smo', starter: 'none', growth: '5' },
  { label: 'Review Submissions', category: 'offpage-smo', starter: 'none', growth: '5' },
  { label: 'PPT Video Promotion', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'PDF / Doc Submission', category: 'offpage-smo', starter: '5', growth: '7' },
  { label: 'Profile listing', category: 'offpage-smo', starter: 'check', growth: 'check' },
  { label: 'Blog Commenting', category: 'offpage-smo', starter: 'check', growth: 'check' },

  // Social Media Optimization (per month)
  { label: 'Social Bookmarking (per month)', category: 'offpage-smo', starter: '10', growth: '15' },
  { label: 'Google Plus Business Page Setup', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Facebook & Twitter Account Setup', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Facebook Wall Updates', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Twitter Updates', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Facebook Timeline Design', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Custom Twitter Background', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Pinterest Account Creation', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Pinterest Optimization', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Custom Pinboards', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Pin Images', category: 'offpage-smo', starter: 'none', growth: 'none' },
  { label: 'Follow Pinboards', category: 'offpage-smo', starter: 'none', growth: 'none' },

  // Monthly Reporting & Support
  { label: 'Search Engine Rank Report', category: 'offpage-smo', starter: 'check', growth: 'check' },
  { label: 'SEO Reports', category: 'offpage-smo', starter: 'check', growth: 'check' },
  { label: 'Google Analytics Report', category: 'offpage-smo', starter: 'check', growth: 'check' },
  { label: 'Activity Report', category: 'offpage-smo', starter: 'check', growth: 'check' },
  { label: 'Monthly Action Plan', category: 'offpage-smo', starter: 'check', growth: 'check' },
  { label: 'Customer Support (Email, Chat & Phone)', category: 'offpage-smo', starter: 'check', growth: 'check' },
];

function RenderSeoCell({ value }: { value: CellValue }) {
  if (value === 'check') {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
        <Check className="h-3.5 w-3.5 stroke-[3]" />
      </span>
    );
  }
  if (value === 'none') {
    return <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-600">—</span>;
  }
  return (
    <span className="inline-block rounded-full bg-orange-50 px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
      {value}
    </span>
  );
}

export function Seopackage({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  phoneDisplay = '+91 82998 90048',
  onNavigate,
  onSelectPlan,
}: SeopackageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'onpage' | 'content-local' | 'offpage-smo'
  >('all');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Affordable SEO Packages India | Search Engine Optimization Plans – ${companyName}`;

    const setMeta = (name: string, content: string, isProp = false) => {
      const selector = isProp ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        if (isProp) el.setAttribute('property', name);
        else el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta(
      'description',
      `Affordable SEO packages in India by ${companyName} starting from ₹8,999/- INR (US $129) and ₹19,999/- INR (US $279). On-page, off-page, local SEO, content marketing, and monthly reporting.`,
    );
    setMeta(
      'keywords',
      `affordable SEO packages India, search engine optimization packages India, on page off page SEO plans, local SEO India, ${companyName}`,
    );

    return () => {
      document.title = prevTitle;
    };
  }, [companyName]);

  const handleAction = (label: string) => {
    if (onSelectPlan) {
      onSelectPlan(label);
      return;
    }
    const text = `Hi ${companyName}, I would like details for "${label}" (Affordable SEO Packages India).`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const visibleRows =
    selectedCategory === 'all'
      ? SEO_SPEC_ROWS
      : SEO_SPEC_ROWS.filter((r) => r.category === selectedCategory);

  return (
    <main className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      {/* Top Breadcrumb & Contact Strip */}
      <div className="border-b border-orange-100 bg-[#FFF8F2] dark:border-slate-800 dark:bg-[#0d1322]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-bold text-slate-600 dark:text-slate-400"
          >
            <button
              type="button"
              onClick={() => onNavigate?.('/')}
              className="cursor-pointer transition hover:text-[#E85D04] dark:hover:text-[#FFA600]"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <button
              type="button"
              onClick={() => onNavigate?.('/service')}
              className="cursor-pointer transition hover:text-[#E85D04] dark:hover:text-[#FFA600]"
            >
              Services
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[#E85D04] dark:text-[#FF7300]">Affordable SEO Packages</span>
          </nav>

          <a
            href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-slate-800 transition hover:text-[#E85D04] dark:text-slate-200 dark:hover:text-[#FFA600]"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
            <span>SEO Desk: {phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{companyName} · Search Engine Growth</span>
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Affordable SEO{' '}
            <span className="text-[#E85D04] dark:text-[#FF7300]">Packages India</span>
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Want to place your website on top of Google search through your desired keywords and get
            quality leads? Our affordable Search Engine Optimization packages follow modern search
            guidelines to fit your goals, budget, and website—covering complete on-page and
            off-page optimizations.
          </p>
        </div>
      </section>

      {/* Two SEO Pricing Cards (Lowered & Budget-Friendly Pricing) */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Plan 1: Starter SEO (Reduced from ₹12,000 to ₹8,999) */}
            <div className="flex flex-col justify-between rounded-3xl border border-orange-200 bg-[#FFF8F2]/50 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                    Affordable SEO Packages India
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
                    Starter Plan
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  Essential Website SEO Plan
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-orange-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    ₹8,999/- INR
                  </span>
                  <span className="font-mono text-base font-extrabold text-slate-600 dark:text-slate-400">
                    US $129
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    ₹12,000/- INR
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>On Page Optimization</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">5 Pages</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Local Search Optimization</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      2 Local Directories
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Content Marketing (per month)</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      1 Blog · 1 Article · 1 Classified
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Off Page Optimization</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      5 Articles · 5 Infographics · 5 Coupons · 5 PDFs
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Social Media Optimization (per month)</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      10 Bookmarks
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Monthly Reporting</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Included
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Support (Email, Chat &amp; Phone)</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Included
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAction('I Want This · Starter SEO Plan (₹8,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>I Want This</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Want To Talk · Starter SEO Plan (₹8,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-xs font-black uppercase tracking-wider text-slate-900 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>Want To Talk</span>
                </button>
              </div>
            </div>

            {/* Plan 2: Growth SEO (Reduced from ₹28,000 to ₹19,999) */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-[#E85D04] bg-white p-6 shadow-xl sm:p-8 dark:border-[#FF7300] dark:bg-[#0d1322]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E85D04] px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-white dark:bg-[#FF7300] dark:text-slate-950">
                    Affordable SEO Packages India
                  </span>
                  <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-amber-800 dark:text-[#FFA600]">
                    Growth &amp; Local SEO
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  Business Growth SEO Plan
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    ₹19,999/- INR
                  </span>
                  <span className="font-mono text-base font-extrabold text-slate-600 dark:text-slate-400">
                    US $279
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    ₹28,000/- INR
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>On Page Optimization</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">10 Pages</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Local Search Optimization</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      1 GMB · 5 Local Directories
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Content Marketing (per month)</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      2 Blogs · 2 Articles · Infographic &amp; PDF
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Off Page Optimization</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      10 Articles · 10 Infographics · 10 Coupons · 7 PDFs
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Social Media Optimization (per month)</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      15 Bookmarks
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Monthly Reporting</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Included
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Support (Email, Chat &amp; Phone)</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Included
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAction('I Want This · Growth SEO Plan (₹19,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>I Want This</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Want To Talk · Growth SEO Plan (₹19,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-xs font-black uppercase tracking-wider text-slate-900 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>Want To Talk</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full SEO Specifications Matrix */}
      <section className="border-t border-orange-100 bg-[#FFF8F2]/50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#060911]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
                Complete Audit, On-Page, Off-Page &amp; Reporting Checklist
              </span>
              <h2 className="mt-1.5 text-2xl font-black text-slate-950 sm:text-3xl dark:text-white">
                Affordable SEO Packages India — Detailed Specifications
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <SlidersHorizontal className="mr-1 h-4 w-4 text-slate-400" />
              {[
                { key: 'all', label: 'All Items' },
                { key: 'onpage', label: 'Audit & On-Page' },
                { key: 'content-local', label: 'Local & Content' },
                { key: 'offpage-smo', label: 'Off-Page, SMO & Reports' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(
                      tab.key as 'all' | 'onpage' | 'content-local' | 'offpage-smo',
                    )
                  }
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                    selectedCategory === tab.key
                      ? 'bg-[#E85D04] text-white dark:bg-[#FF7300] dark:text-slate-950'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-[#E85D04] dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 overflow-x-auto rounded-3xl border border-orange-100 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0d1322]">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-orange-100 bg-[#FFF8F2] dark:border-slate-800 dark:bg-slate-900/90">
                  <th className="px-6 py-4 font-black text-slate-950 dark:text-white">
                    SEO Deliverable
                  </th>
                  <th className="px-6 py-4 text-center font-black text-slate-950 dark:text-white">
                    Starter (₹8,999)
                  </th>
                  <th className="px-6 py-4 text-center font-black text-[#E85D04] dark:text-[#FFA600]">
                    Growth (₹19,999)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {visibleRows.map((row) => (
                  <tr
                    key={row.label}
                    className="transition hover:bg-orange-50/40 dark:hover:bg-slate-900/50"
                  >
                    <td className="px-6 py-3.5 font-semibold text-slate-800 dark:text-slate-200">
                      {row.label}
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <RenderSeoCell value={row.starter} />
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <RenderSeoCell value={row.growth} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Custom SEO Banner */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-950 dark:text-white">
                  Need a Custom SEO Plan for More Keywords or Pages?
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Share your website URL and target keywords with {companyName} to get a custom
                  SEO roadmap and quote.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleAction('Custom SEO Package Quote')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
            >
              <Search className="h-4 w-4" />
              <span>Request Custom SEO Quote</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Seopackage;