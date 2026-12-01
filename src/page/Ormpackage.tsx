import { useState, useEffect } from 'react';
import {
  ShieldCheck,
  ChevronRight,
  PhoneCall,
  Check,
  Sparkles,
  MessageCircle,
  SlidersHorizontal,
  ArrowUpRight,
} from 'lucide-react';

export interface OrmpackageProps {
  companyName?: string;
  whatsappNumber?: string;
  phoneDisplay?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onSelectPlan?: (planName: string) => void;
}

type OrmCell = string | 'check' | 'none';

interface OrmSpecRow {
  label: string;
  category: 'search-content' | 'listings-social' | 'reporting-support';
  silver: OrmCell;
  golden: OrmCell;
}

const ORM_SPEC_ROWS: OrmSpecRow[] = [
  // Search Protection & Content Assets
  { label: 'Search Positions Protected', category: 'search-content', silver: 'Page 1', golden: 'Page 1' },
  { label: 'Search Positions Monitored', category: 'search-content', silver: '1 to 10', golden: '1 to 10' },
  { label: 'Blog Set-up', category: 'search-content', silver: 'check', golden: 'check' },
  { label: 'Blog Writing', category: 'search-content', silver: '2', golden: '5' },
  { label: 'Blog Post', category: 'search-content', silver: '2', golden: '5' },
  { label: 'Development of Micro Sites', category: 'search-content', silver: '1', golden: '2' },
  { label: 'Local Map Listing', category: 'search-content', silver: '2', golden: '5' },
  { label: 'Video Marketing*', category: 'search-content', silver: 'none', golden: 'none' },
  { label: 'Image Promotion*', category: 'search-content', silver: 'none', golden: 'none' },

  // Business Listings, Social & Articles
  { label: 'Business Reviews', category: 'listings-social', silver: 'none', golden: 'none' },
  { label: 'Business Listing', category: 'listings-social', silver: 'none', golden: 'none' },
  { label: 'Forum Posting', category: 'listings-social', silver: 'none', golden: 'none' },
  { label: 'Social Bookmarking', category: 'listings-social', silver: '15', golden: '30' },
  { label: 'Social Media Profile Creation', category: 'listings-social', silver: '3', golden: '5' },
  { label: 'Article Writing', category: 'listings-social', silver: '1', golden: '2' },
  { label: 'Article Submission', category: 'listings-social', silver: '1', golden: '2' },
  { label: 'Article & Blog Distribution/Sharing', category: 'listings-social', silver: '5', golden: '10' },

  // Monthly Reporting & Customer Support
  { label: 'Monthly Reporting', category: 'reporting-support', silver: 'Monthly Reporting', golden: 'Monthly Reporting' },
  { label: 'ORM Report', category: 'reporting-support', silver: 'check', golden: 'check' },
  { label: 'Customer Support', category: 'reporting-support', silver: 'Customer Support', golden: 'Customer Support' },
  { label: 'Email/Phone/Chat Support', category: 'reporting-support', silver: 'check', golden: 'check' },
];

function RenderOrmCell({ value }: { value: OrmCell }) {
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

export function Ormpackage({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  phoneDisplay = '+91 82998 90048',
  onNavigate,
  onSelectPlan,
}: OrmpackageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'search-content' | 'listings-social' | 'reporting-support'
  >('all');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Online Reputation Management (ORM) Packages India – ${companyName}`;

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
      `Online Reputation Management (ORM) Packages in India by ${companyName}. Protect Page 1 search results, build positive blogs, micro sites, social profiles, and monthly ORM reports.`,
    );
    setMeta(
      'keywords',
      `online reputation management packages India, ORM packages India, brand reputation management, author reputation management, ${companyName}`,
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
    const text = `Hi ${companyName}, I am interested in "${label}" (Online Reputation Management Packages India).`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const visibleRows =
    selectedCategory === 'all'
      ? ORM_SPEC_ROWS
      : ORM_SPEC_ROWS.filter((r) => r.category === selectedCategory);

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
            <span className="text-[#E85D04] dark:text-[#FF7300]">Online Reputation Management</span>
          </nav>

          <a
            href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-slate-800 transition hover:text-[#E85D04] dark:text-slate-200 dark:hover:text-[#FFA600]"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
            <span>ORM Desk: {phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{companyName} · Brand &amp; Author Reputation Shield</span>
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Online Reputation Management{' '}
            <span className="text-[#E85D04] dark:text-[#FF7300]">(ORM) Packages India</span>
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Protect and strengthen your brand, author, or business identity on Google Page 1. Our
            structured ORM packages combine positive blog assets, micro sites, local map listings,
            social profiles, and transparent monthly ORM reporting.
          </p>
        </div>
      </section>

      {/* Two ORM Package Cards: Silver Package & Golden Package */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Silver Package */}
            <div className="flex flex-col justify-between rounded-3xl border border-orange-200 bg-[#FFF8F2]/50 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                    ORM Packages India
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
                    Essential Protection
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  Silver Package
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-orange-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    ₹7,999/- INR
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    ₹11,599/- INR
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Search Positions Protected
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      Page 1
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Search Positions Monitored
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-[#E85D04] dark:text-[#FFA600]">
                      1 to 10
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Blog Set-up, Writing &amp; Posting</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      Setup + 2 Blogs · 2 Posts
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Micro Sites &amp; Local Map Listing</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      1 Micro Site · 2 Map Listings
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Social Bookmarking &amp; Profiles</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      15 Bookmarks · 3 Profiles
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Article Writing, Submission &amp; Sharing</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      1 Article · 1 Submission · 5 Shares
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Monthly Reporting &amp; Support</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      ORM Report + Email/Phone/Chat
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAction('I Want This · ORM Silver Package (₹7,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>I Want This</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Want To Talk · ORM Silver Package (₹7,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-xs font-black uppercase tracking-wider text-slate-900 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>Want To Talk</span>
                </button>
              </div>
            </div>

            {/* Golden Package */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-[#E85D04] bg-white p-6 shadow-xl sm:p-8 dark:border-[#FF7300] dark:bg-[#0d1322]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E85D04] px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-white dark:bg-[#FF7300] dark:text-slate-950">
                    ORM Packages India
                  </span>
                  <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-amber-800 dark:text-[#FFA600]">
                    Complete Brand Shield
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  Golden Package
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    ₹14,999/- INR
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    ₹20,999/- INR
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Search Positions Protected
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      Page 1
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Search Positions Monitored
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-[#E85D04] dark:text-[#FFA600]">
                      1 to 10
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Blog Set-up, Writing &amp; Posting</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      Setup + 5 Blogs · 5 Posts
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Micro Sites &amp; Local Map Listing</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      2 Micro Sites · 5 Map Listings
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Social Bookmarking &amp; Profiles</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      30 Bookmarks · 5 Profiles
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Article Writing, Submission &amp; Sharing</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      2 Articles · 2 Submissions · 10 Shares
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Monthly Reporting &amp; Support</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      ORM Report + Email/Phone/Chat
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAction('I Want This · ORM Golden Package (₹14,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>I Want This</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Want To Talk · ORM Golden Package (₹14,999)')}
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

      {/* Complete ORM Packages & Services Matrix */}
      <section className="border-t border-orange-100 bg-[#FFF8F2]/50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#060911]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
                Page 1 Search Protection &amp; Asset Creation
              </span>
              <h2 className="mt-1.5 text-2xl font-black text-slate-950 sm:text-3xl dark:text-white">
                Packages and Services — Detailed Comparison
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <SlidersHorizontal className="mr-1 h-4 w-4 text-slate-400" />
              {[
                { key: 'all', label: 'All Services' },
                { key: 'search-content', label: 'Search, Blogs & Micro Sites' },
                { key: 'listings-social', label: 'Social & Articles' },
                { key: 'reporting-support', label: 'ORM Report & Support' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(
                      tab.key as 'all' | 'search-content' | 'listings-social' | 'reporting-support',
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
                    ORM Service / Deliverable
                  </th>
                  <th className="px-6 py-4 text-center font-black text-slate-950 dark:text-white">
                    Silver Package (₹7,999)
                  </th>
                  <th className="px-6 py-4 text-center font-black text-[#E85D04] dark:text-[#FFA600]">
                    Golden Package (₹14,999)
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
                      <RenderOrmCell value={row.silver} />
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <RenderOrmCell value={row.golden} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Custom ORM Consultation Banner */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-950 dark:text-white">
                  Need Custom Brand or Author Reputation Repair?
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Share your brand or author name with {companyName} for a confidential Page 1
                  search audit and custom ORM plan.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleAction('Confidential ORM Brand Audit')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Request ORM Audit</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Ormpackage;