import { useState, useEffect } from 'react';
import {
  Smartphone,
  Globe,
  ChevronRight,
  PhoneCall,
  Check,
  Sparkles,
  MessageCircle,
  SlidersHorizontal,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

export interface AppdevpackageProps {
  companyName?: string;
  whatsappNumber?: string;
  phoneDisplay?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onSelectPlan?: (planName: string) => void;
}

type PackageCell = string | 'check' | 'none';

interface SpecRow {
  label: string;
  category: 'strategy' | 'marketing' | 'web-support';
  silver: PackageCell;
  golden: PackageCell;
}

const APP_SPEC_ROWS: SpecRow[] = [
  { label: 'Suggested Time Frame', category: 'strategy', silver: '6 Months', golden: '6 Months' },
  { label: 'App Platform & Build Scope', category: 'strategy', silver: 'Android / Cross-Platform Starter', golden: 'Android + iOS + Admin Panel' },
  { label: 'Initial Business Marketing Consultation', category: 'strategy', silver: 'check', golden: 'check' },
  { label: 'Business Analysis & Consultation', category: 'strategy', silver: 'check', golden: 'check' },
  { label: '12 Month Marketing Strategy Plan', category: 'strategy', silver: 'check', golden: 'check' },
  { label: 'Identifying new opportunities', category: 'strategy', silver: 'check', golden: 'check' },
  { label: 'Identify New Ideas, Growth & Improvement', category: 'strategy', silver: 'check', golden: 'check' },
  { label: 'Business Model Canvas', category: 'strategy', silver: 'check', golden: 'check' },
  { label: 'Detailed Report', category: 'strategy', silver: 'check', golden: 'check' },

  { label: 'Search Engine Marketing (SEM)', category: 'marketing', silver: 'On Google Search', golden: 'On Google, Bing & Yahoo' },
  { label: 'Social Media Accounts', category: 'marketing', silver: 'check', golden: 'check' },
  { label: 'Paid Facebook Marketing', category: 'marketing', silver: 'Only Facebook', golden: 'Facebook & Instagram' },
  { label: 'Promotional Banners / Headers / Images', category: 'marketing', silver: 'check', golden: 'check' },

  { label: 'Website Optimization & Maintenance', category: 'web-support', silver: 'check', golden: 'check' },
  { label: 'On Page Content Optimization', category: 'web-support', silver: 'check', golden: 'check' },
  { label: 'Website Content Update', category: 'web-support', silver: 'check', golden: 'check' },
  { label: 'Email/Phone/Chat Support', category: 'web-support', silver: 'check', golden: 'check' },
];

const WEB_SPEC_ROWS: SpecRow[] = [
  { label: 'Suggested Time Frame', category: 'strategy', silver: '6 Months', golden: '6 Months' },
  { label: 'Website Architecture & Stack', category: 'strategy', silver: 'Responsive Business / Author Site (Up to 8 Pages)', golden: 'Full-Stack Custom Web App / E-Commerce + CMS' },
  { label: 'Initial Business Marketing Consultation', category: 'strategy', silver: 'check', golden: 'check' },
  { label: 'Business Analysis & Consultation', category: 'strategy', silver: 'check', golden: 'check' },
  { label: '12 Month Marketing Strategy Plan', category: 'strategy', silver: 'check', golden: 'check' },
  { label: 'Identifying new opportunities', category: 'strategy', silver: 'check', golden: 'check' },
  { label: 'Identify New Ideas, Growth & Improvement', category: 'strategy', silver: 'check', golden: 'check' },
  { label: 'Business Model Canvas', category: 'strategy', silver: 'check', golden: 'check' },
  { label: 'Detailed Report', category: 'strategy', silver: 'check', golden: 'check' },

  { label: 'Search Engine Marketing (SEM)', category: 'marketing', silver: 'On Google Search', golden: 'On Google, Bing & Yahoo' },
  { label: 'Social Media Accounts', category: 'marketing', silver: 'check', golden: 'check' },
  { label: 'Paid Facebook Marketing', category: 'marketing', silver: 'Only Facebook', golden: 'Facebook & Instagram' },
  { label: 'Promotional Banners / Headers / Images', category: 'marketing', silver: 'check', golden: 'check' },

  { label: 'Website Optimization & Maintenance', category: 'web-support', silver: 'check', golden: 'check' },
  { label: 'On Page Content Optimization', category: 'web-support', silver: 'check', golden: 'check' },
  { label: 'Website Content Update', category: 'web-support', silver: 'check', golden: 'check' },
  { label: 'Email/Phone/Chat Support', category: 'web-support', silver: 'check', golden: 'check' },
];

function RenderCell({ value }: { value: PackageCell }) {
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

export function Appdevpackage({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  phoneDisplay = '+91 82998 90048',
  onNavigate,
  onSelectPlan,
}: AppdevpackageProps) {
  const [activeTrack, setActiveTrack] = useState<'app' | 'web'>('app');
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'strategy' | 'marketing' | 'web-support'
  >('all');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Mobile App & Web Development Packages India – ${companyName}`;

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
      `Affordable Mobile Application Development & Web Development Packages in India by ${companyName}. Custom Android/iOS apps, responsive websites, 6-month growth strategy, SEM, and full support.`,
    );
    setMeta(
      'keywords',
      `mobile application development packages India, web development packages India, Android iOS app development pricing, website design and marketing package, ${companyName}`,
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
    const text = `Hi ${companyName}, I am interested in "${label}".`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const rows = activeTrack === 'app' ? APP_SPEC_ROWS : WEB_SPEC_ROWS;
  const visibleRows =
    selectedCategory === 'all'
      ? rows
      : rows.filter((r) => r.category === selectedCategory);

  const trackConfig =
    activeTrack === 'app'
      ? {
          badge: 'Mobile Application Development Packages',
          headingPrefix: 'Mobile Application',
          headingHighlight: 'Development Packages',
          subtext:
            'Our Mobile Application Development Packages help you build your Android & iOS mobile app within your budget—backed by business analysis, 12-month growth planning, SEM, and ongoing optimization.',
          silverTitle: 'Silver Package · Mobile App',
          silverPrice: '₹24,999/- INR',
          silverOldPrice: '₹35,000/- INR',
          silverScope: 'Android / Cross-Platform App + Core Admin',
          goldenTitle: 'Golden Package · Mobile App',
          goldenPrice: '₹44,999/- INR',
          goldenOldPrice: '₹62,000/- INR',
          goldenScope: 'Android + iOS App + Full Backend & Store Launch',
        }
      : {
          badge: 'Web Design & Development Packages',
          headingPrefix: 'Website Design &',
          headingHighlight: 'Development Packages',
          subtext:
            'Complete Web Development Packages combining fast, responsive React/Next.js or CMS websites with business model consulting, Google & social search marketing, and 6 months of maintenance.',
          silverTitle: 'Silver Package · Web Development',
          silverPrice: '₹11,999/- INR',
          silverOldPrice: '₹18,000/- INR',
          silverScope: 'Responsive Business / Author Website (Up to 8 Pages)',
          goldenTitle: 'Golden Package · Web Development',
          goldenPrice: '₹22,999/- INR',
          goldenOldPrice: '₹32,000/- INR',
          goldenScope: 'Custom Dynamic Web App / E-Commerce + Admin Dashboard',
        };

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
            <span className="text-[#E85D04] dark:text-[#FF7300]">
              {activeTrack === 'app' ? 'App Development Packages' : 'Web Development Packages'}
            </span>
          </nav>

          <a
            href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-slate-800 transition hover:text-[#E85D04] dark:text-slate-200 dark:hover:text-[#FFA600]"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
            <span>App &amp; Web Desk: {phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Hero Section + App / Web Track Switcher */}
      <section className="border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{companyName} · {trackConfig.badge}</span>
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            {trackConfig.headingPrefix}{' '}
            <span className="text-[#E85D04] dark:text-[#FF7300]">
              {trackConfig.headingHighlight}
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {trackConfig.subtext}
          </p>

          {/* Toggle Switcher: Mobile App Development vs Web Development */}
          <div className="mt-8 inline-flex rounded-2xl border border-orange-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-[#0d1322]">
            <button
              type="button"
              onClick={() => setActiveTrack('app')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-black uppercase tracking-wider transition sm:text-sm ${
                activeTrack === 'app'
                  ? 'bg-[#E85D04] text-white shadow-sm dark:bg-[#FF7300] dark:text-slate-950'
                  : 'text-slate-700 hover:text-[#E85D04] dark:text-slate-300'
              }`}
            >
              <Smartphone className="h-4 w-4" />
              <span>Mobile App Packages</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTrack('web')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-black uppercase tracking-wider transition sm:text-sm ${
                activeTrack === 'web'
                  ? 'bg-[#E85D04] text-white shadow-sm dark:bg-[#FF7300] dark:text-slate-950'
                  : 'text-slate-700 hover:text-[#E85D04] dark:text-slate-300'
              }`}
            >
              <Globe className="h-4 w-4" />
              <span>Web Development Packages</span>
            </button>
          </div>
        </div>
      </section>

      {/* Silver Package & Golden Package Cards */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Silver Package */}
            <div className="flex flex-col justify-between rounded-3xl border border-orange-200 bg-[#FFF8F2]/50 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                    {trackConfig.badge}
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
                    6 Months Support
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  {trackConfig.silverTitle}
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-orange-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    {trackConfig.silverPrice}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    {trackConfig.silverOldPrice}
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Suggested Time Frame
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      6 Months
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Search Engine Marketing
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-[#E85D04] dark:text-[#FFA600]">
                      On Google Search
                    </dd>
                  </div>
                  <div className="col-span-2 rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Development Deliverable
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      {trackConfig.silverScope}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Business Analysis &amp; 12-Month Strategy</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Included + Model Canvas
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Paid Social Media Marketing</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      Only Facebook
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Website &amp; On-Page Optimization</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Included
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Customer Support</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Email / Phone / Chat
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    handleAction(`I Want This · ${trackConfig.silverTitle} (${trackConfig.silverPrice})`)
                  }
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>I Want This</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleAction(`Want To Talk · ${trackConfig.silverTitle} (${trackConfig.silverPrice})`)
                  }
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
                    {trackConfig.badge}
                  </span>
                  <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-amber-800 dark:text-[#FFA600]">
                    Full-Scale Launch
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  {trackConfig.goldenTitle}
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    {trackConfig.goldenPrice}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    {trackConfig.goldenOldPrice}
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Suggested Time Frame
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      6 Months
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Search Engine Marketing
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-[#E85D04] dark:text-[#FFA600]">
                      Google, Bing &amp; Yahoo
                    </dd>
                  </div>
                  <div className="col-span-2 rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Development Deliverable
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      {trackConfig.goldenScope}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Business Analysis &amp; 12-Month Strategy</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Included + Detailed Report
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Paid Social Media Marketing</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      Facebook &amp; Instagram
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Website &amp; On-Page Optimization</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Included
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Customer Support</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Email / Phone / Chat
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    handleAction(`I Want This · ${trackConfig.goldenTitle} (${trackConfig.goldenPrice})`)
                  }
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>I Want This</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleAction(`Want To Talk · ${trackConfig.goldenTitle} (${trackConfig.goldenPrice})`)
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

      {/* Complete Packages and Services Matrix */}
      <section className="border-t border-orange-100 bg-[#FFF8F2]/50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#060911]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
                {activeTrack === 'app'
                  ? 'Mobile App Build + 6-Month Growth Roadmap'
                  : 'Website Build + 6-Month Growth Roadmap'}
              </span>
              <h2 className="mt-1.5 text-2xl font-black text-slate-950 sm:text-3xl dark:text-white">
                Packages and Services — Detailed Comparison
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <SlidersHorizontal className="mr-1 h-4 w-4 text-slate-400" />
              {[
                { key: 'all', label: 'All Services' },
                { key: 'strategy', label: 'Build & Business Strategy' },
                { key: 'marketing', label: 'SEM & Social Marketing' },
                { key: 'web-support', label: 'Optimization & Support' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(
                      tab.key as 'all' | 'strategy' | 'marketing' | 'web-support',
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
                    Package Service / Deliverable
                  </th>
                  <th className="px-6 py-4 text-center font-black text-slate-950 dark:text-white">
                    Silver Package
                  </th>
                  <th className="px-6 py-4 text-center font-black text-[#E85D04] dark:text-[#FFA600]">
                    Golden Package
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
                      <RenderCell value={row.silver} />
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <RenderCell value={row.golden} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Custom App + Web Bundle Banner */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-950 dark:text-white">
                  Need Both a Mobile App &amp; Website Together?
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Combine Android/iOS app development with a custom React/Next.js web platform at a
                  bundled discount from {companyName}.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleAction('Custom Mobile App + Web Development Bundle')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
            >
              <Smartphone className="h-4 w-4" />
              <span>Request App + Web Bundle</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Appdevpackage;