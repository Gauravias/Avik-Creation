import { useState, useEffect } from 'react';
import {
  MousePointerClick,
  ChevronRight,
  PhoneCall,
  Check,
  Sparkles,
  MessageCircle,
  SlidersHorizontal,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

export interface PpcpackageProps {
  companyName?: string;
  whatsappNumber?: string;
  phoneDisplay?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onSelectPlan?: (planName: string) => void;
}

type PpcCell = string | 'check' | 'none';

interface PpcSpecRow {
  label: string;
  category: 'activities' | 'optimization' | 'reporting-support';
  starter: PpcCell;
  growth: PpcCell;
}

const PPC_SPEC_ROWS: PpcSpecRow[] = [
  // Plan Overview
  { label: 'Ad Budget (Recommended Minimum)', category: 'activities', starter: '₹18,999/- INR', growth: '₹34,999/- INR' },
  { label: 'Minimum Duration', category: 'activities', starter: '3 Months', growth: '3 Months' },
  { label: 'Networks', category: 'activities', starter: 'Google Ads (AdWords)', growth: 'Google Ads + Facebook + Instagram' },
  { label: 'Monthly Management Fee', category: 'activities', starter: '10% of Monthly Spending', growth: '10% of Monthly Spending' },

  // Activities
  { label: 'Initial Estimate Report', category: 'activities', starter: 'check', growth: 'check' },
  { label: 'Landing Page Recommendation', category: 'activities', starter: 'check', growth: 'check' },
  { label: 'Unlimited Keywords', category: 'activities', starter: 'check', growth: 'check' },

  // Campaign Setup / Ad Optimization
  { label: 'Text Ads', category: 'optimization', starter: 'check', growth: 'check' },
  { label: 'Conversion Tracking', category: 'optimization', starter: 'check', growth: 'check' },
  { label: 'A/B Testing', category: 'optimization', starter: 'check', growth: 'check' },
  { label: 'Google Analytics Set-up', category: 'optimization', starter: 'check', growth: 'check' },
  { label: 'Campaign Management', category: 'optimization', starter: 'check', growth: 'check' },
  { label: 'Mobile Ads', category: 'optimization', starter: 'check', growth: 'check' },
  { label: 'Gmail Ads (GSP)', category: 'optimization', starter: 'check', growth: 'check' },
  { label: 'Landing Page Optimization', category: 'optimization', starter: 'check', growth: 'check' },
  { label: 'ROI Tracking', category: 'optimization', starter: 'check', growth: 'check' },

  // Reporting Techniques & Customer Support
  { label: 'Reporting Frequency', category: 'reporting-support', starter: 'Monthly', growth: 'Monthly' },
  { label: 'Google Analytics Report (Monthly)', category: 'reporting-support', starter: 'check', growth: 'check' },
  { label: 'Email & Chat Support', category: 'reporting-support', starter: 'check', growth: 'check' },
  { label: 'On Call Support', category: 'reporting-support', starter: 'check', growth: 'check' },
];

function RenderPpcCell({ value }: { value: PpcCell }) {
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

export function Ppcpackage({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  phoneDisplay = '+91 82998 90048',
  onNavigate,
  onSelectPlan,
}: PpcpackageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'activities' | 'optimization' | 'reporting-support'
  >('all');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `PPC Management Packages & Pricing India | Google & Meta Ads – ${companyName}`;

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
      `Result-oriented PPC Management Packages & Pricing in India and worldwide by ${companyName}. Google Ads, Facebook & Instagram campaigns with conversion tracking, A/B testing, and ROI reporting.`,
    );
    setMeta(
      'keywords',
      `PPC packages India, PPC management pricing, Google Ads management India, Facebook Instagram ads package, pay per click agency India, ${companyName}`,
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
    const text = `Hi ${companyName}, I am interested in "${label}" (PPC Management Packages & Pricing).`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const visibleRows =
    selectedCategory === 'all'
      ? PPC_SPEC_ROWS
      : PPC_SPEC_ROWS.filter((r) => r.category === selectedCategory);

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
            <span className="text-[#E85D04] dark:text-[#FF7300]">PPC Management Packages</span>
          </nav>

          <a
            href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-slate-800 transition hover:text-[#E85D04] dark:text-slate-200 dark:hover:text-[#FFA600]"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
            <span>PPC Strategy Desk: {phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{companyName} · Performance PPC &amp; Paid Ads</span>
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            PPC Management{' '}
            <span className="text-[#E85D04] dark:text-[#FF7300]">Packages &amp; Pricing</span>
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            We deliver result-oriented PPC packages in India as well as worldwide—built by a
            dedicated performance team with deep industry expertise. PPC is done the wrong way too
            often; we focus on high-intent keywords, conversion tracking, and measurable ROI.
          </p>
        </div>
      </section>

      {/* Two PPC Package Cards */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Plan 1: Google Search & Display PPC */}
            <div className="flex flex-col justify-between rounded-3xl border border-orange-200 bg-[#FFF8F2]/50 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                    PPC Packages India
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
                    Google Ads Focus
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  Google Search &amp; Display PPC Plan
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-orange-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    ₹18,999/- INR
                  </span>
                  <span className="font-mono text-xs font-extrabold uppercase text-slate-600 dark:text-slate-400">
                    Ad Budget
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    ₹28,000/- INR
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Minimum Duration
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      3 Months
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Monthly Fee
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-[#E85D04] dark:text-[#FFA600]">
                      10% of Monthly Spending
                    </dd>
                  </div>
                  <div className="col-span-2 rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Networks Covered
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      Google Ads (AdWords)
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Activities</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      Estimate Report · Landing Page Advice · Unlimited Keywords
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Campaign Setup / Ad Optimization</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      Text, Mobile &amp; Gmail Ads · A/B Testing · ROI Tracking
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Reporting Techniques</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Monthly + Google Analytics Report
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Customer Support</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Email, Chat &amp; On Call
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAction('I Want This · Google Ads PPC Package (₹18,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>I Want This</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Want To Talk · Google Ads PPC Package (₹18,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-xs font-black uppercase tracking-wider text-slate-900 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>Want To Talk</span>
                </button>
              </div>
            </div>

            {/* Plan 2: Multi-Network Omnichannel PPC */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-[#E85D04] bg-white p-6 shadow-xl sm:p-8 dark:border-[#FF7300] dark:bg-[#0d1322]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E85D04] px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-white dark:bg-[#FF7300] dark:text-slate-950">
                    PPC Packages India
                  </span>
                  <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-amber-800 dark:text-[#FFA600]">
                    Multi-Network Scale
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  Google + Facebook + Instagram PPC Plan
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    ₹34,999/- INR
                  </span>
                  <span className="font-mono text-xs font-extrabold uppercase text-slate-600 dark:text-slate-400">
                    Ad Budget
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    ₹49,000/- INR
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Minimum Duration
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      3 Months
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Monthly Fee
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-[#E85D04] dark:text-[#FFA600]">
                      10% of Monthly Spending
                    </dd>
                  </div>
                  <div className="col-span-2 rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Networks Covered
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      Google Ads + Facebook + Instagram
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Activities</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      Estimate Report · Landing Page Advice · Unlimited Keywords
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Campaign Setup / Ad Optimization</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      Search, Social, Mobile &amp; Gmail Ads · Conversion &amp; ROI Tracking
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Reporting Techniques</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Monthly + Google Analytics Report
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Customer Support</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Email, Chat &amp; On Call
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    handleAction('I Want This · Google + FB + IG PPC Package (₹34,999)')
                  }
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>I Want This</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleAction('Want To Talk · Google + FB + IG PPC Package (₹34,999)')
                  }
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

      {/* Complete PPC Deliverables Matrix */}
      <section className="border-t border-orange-100 bg-[#FFF8F2]/50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#060911]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
                Campaign Setup, Optimization &amp; Tracking
              </span>
              <h2 className="mt-1.5 text-2xl font-black text-slate-950 sm:text-3xl dark:text-white">
                PPC Packages India — Complete Specifications
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <SlidersHorizontal className="mr-1 h-4 w-4 text-slate-400" />
              {[
                { key: 'all', label: 'All Deliverables' },
                { key: 'activities', label: 'Budget & Activities' },
                { key: 'optimization', label: 'Setup & Ad Optimization' },
                { key: 'reporting-support', label: 'Reporting & Support' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(
                      tab.key as 'all' | 'activities' | 'optimization' | 'reporting-support',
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
                    PPC Feature / Activity
                  </th>
                  <th className="px-6 py-4 text-center font-black text-slate-950 dark:text-white">
                    Google Ads (₹18,999)
                  </th>
                  <th className="px-6 py-4 text-center font-black text-[#E85D04] dark:text-[#FFA600]">
                    Google + Meta (₹34,999)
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
                      <RenderPpcCell value={row.starter} />
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <RenderPpcCell value={row.growth} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Custom PPC Strategy Banner */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-950 dark:text-white">
                  Running High-Volume Campaigns in India or International Markets?
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Request a free PPC account audit and custom ad spend forecast from {companyName}.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleAction('Custom PPC Strategy & Audit')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
            >
              <MousePointerClick className="h-4 w-4" />
              <span>Get Free PPC Estimate</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Ppcpackage;