import { useState, useEffect } from 'react';
import {
  Share2,
  ChevronRight,
  PhoneCall,
  Check,
  Sparkles,
  MessageCircle,
  SlidersHorizontal,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

export interface SmopackageProps {
  companyName?: string;
  whatsappNumber?: string;
  phoneDisplay?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onSelectPlan?: (planName: string) => void;
}

type SmoCell = string | 'check' | 'none';

interface SmoRow {
  label: string;
  channel: 'fb-tw' | 'ig-li' | 'yt-pin';
  starter: SmoCell;
  growth: SmoCell;
}

const SMO_ROWS: SmoRow[] = [
  // Facebook
  { label: 'FB · Profile Optimization', channel: 'fb-tw', starter: 'check', growth: 'check' },
  { label: 'FB · Creative Image', channel: 'fb-tw', starter: '20', growth: '30' },
  { label: 'FB · FB Timeline Status Posting', channel: 'fb-tw', starter: '20', growth: '30' },
  { label: 'FB · Post Sharing in Groups', channel: 'fb-tw', starter: '20', growth: '30' },
  { label: 'FB · Cover Image Creative and Upload', channel: 'fb-tw', starter: '1', growth: '1' },
  { label: 'FB · Group Creation', channel: 'fb-tw', starter: 'none', growth: '3' },
  { label: 'FB · Groups Join', channel: 'fb-tw', starter: 'none', growth: '3' },
  { label: 'FB · Targeted Page Likes', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'FB · Video Sharing (provided by client)', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'FB · Call To Action Button', channel: 'fb-tw', starter: 'One Time', growth: 'One Time' },
  { label: 'FB · Facebook Review Postings', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'FB · Polls Creation & Management', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'FB · Facebook Insight Monitoring', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'FB · Deleting of unwanted spam', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'FB · Traffic Monitoring Through Google Analytics', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'FB · Sponsored Ads (Additional Cost)', channel: 'fb-tw', starter: 'none', growth: 'none' },

  // Twitter Promotion
  { label: 'Twitter · Profile Optimization', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'Twitter · Tweets Posting', channel: 'fb-tw', starter: '20', growth: '30' },
  { label: 'Twitter · Targeted Twitter Followers Increase', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'Twitter · Retweets', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'Twitter · Background Image Creative and Upload', channel: 'fb-tw', starter: '1', growth: '1' },
  { label: 'Twitter · Cover Photo Creative and Upload', channel: 'fb-tw', starter: '1', growth: '1' },
  { label: 'Twitter · Lists Creation', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'Twitter · Sponsored Tweets (Additional Cost)', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'Twitter · #hashtag Trend Research', channel: 'fb-tw', starter: 'none', growth: 'none' },
  { label: 'Twitter · Twitter Analytics Monitoring', channel: 'fb-tw', starter: 'none', growth: 'none' },

  // Instagram Promotion
  { label: 'Instagram · Profile Optimization', channel: 'ig-li', starter: 'none', growth: 'none' },
  { label: 'Instagram · Instagram Image Sharing', channel: 'ig-li', starter: '20', growth: '30' },
  { label: 'Instagram · Targeted Instagram Followers Increase', channel: 'ig-li', starter: 'none', growth: 'none' },
  { label: 'Instagram · #hashtag Trend Research', channel: 'ig-li', starter: 'none', growth: 'none' },
  { label: 'Instagram · Comments & Likes Management', channel: 'ig-li', starter: 'none', growth: 'none' },
  { label: 'Instagram · Image Tagging to Friends/Followers', channel: 'ig-li', starter: 'none', growth: 'none' },
  { label: 'Instagram · Instagram Analytics Monitoring', channel: 'ig-li', starter: 'none', growth: 'none' },

  // LinkedIn Promotion
  { label: 'LinkedIn · Profile Optimization', channel: 'ig-li', starter: 'none', growth: 'none' },
  { label: 'LinkedIn · Linkedin Post Sharing', channel: 'ig-li', starter: '20', growth: '30' },
  { label: 'LinkedIn · Targeted Linkedin Connection', channel: 'ig-li', starter: 'none', growth: 'none' },
  { label: 'LinkedIn · Company Page Creation', channel: 'ig-li', starter: 'One Time', growth: 'One Time' },
  { label: 'LinkedIn · Company Page Follower Increase', channel: 'ig-li', starter: 'none', growth: 'none' },
  { label: 'LinkedIn · Company page creative banner', channel: 'ig-li', starter: '1', growth: '1' },
  { label: 'LinkedIn · Profile Connection Build up', channel: 'ig-li', starter: 'none', growth: '1' },
  { label: 'LinkedIn · Relevant Group Joining', channel: 'ig-li', starter: 'none', growth: '15' },
  { label: 'LinkedIn · Post Sharing in Groups', channel: 'ig-li', starter: 'none', growth: '1' },
  { label: 'LinkedIn · Linkedin Performance Review', channel: 'ig-li', starter: 'none', growth: 'none' },
  { label: 'LinkedIn · Linkedin Pulse Posting', channel: 'ig-li', starter: 'none', growth: 'none' },

  // YouTube Promotion
  { label: 'YouTube · Youtube Channel Optimization', channel: 'yt-pin', starter: 'none', growth: 'none' },
  { label: 'YouTube · Channel Creative Upload', channel: 'yt-pin', starter: '5', growth: '10' },
  { label: 'YouTube · Video Uploads (provided by client)', channel: 'yt-pin', starter: '10', growth: '20' },
  { label: 'YouTube · Video Promotion', channel: 'yt-pin', starter: 'none', growth: 'none' },
  { label: 'YouTube · Video Title & Meta Optimization', channel: 'yt-pin', starter: 'none', growth: 'none' },
  { label: 'YouTube · Thumbnail Creative for Videos', channel: 'yt-pin', starter: 'none', growth: 'none' },
  { label: 'YouTube · Youtube Subscribers', channel: 'yt-pin', starter: 'none', growth: 'none' },
  { label: 'YouTube · Youtube Discussion Posting', channel: 'yt-pin', starter: 'none', growth: 'none' },
  { label: 'YouTube · Youtube Video Views', channel: 'yt-pin', starter: '10', growth: '20' },
  { label: 'YouTube · Comment Moderation', channel: 'yt-pin', starter: 'none', growth: 'none' },

  // Pinterest Promotion
  { label: 'Pinterest · Profile Optimization', channel: 'yt-pin', starter: 'none', growth: 'none' },
  { label: 'Pinterest · Board Creation', channel: 'yt-pin', starter: '5', growth: '8' },
  { label: 'Pinterest · Pins Posted', channel: 'yt-pin', starter: '10', growth: '30' },
  { label: 'Pinterest · Followers', channel: 'yt-pin', starter: 'none', growth: 'none' },
  { label: 'Pinterest · Website Verification', channel: 'yt-pin', starter: 'none', growth: 'none' },
  { label: 'Pinterest · Business Account', channel: 'yt-pin', starter: 'none', growth: 'none' },
  { label: 'Pinterest · Customer Support', channel: 'yt-pin', starter: 'none', growth: 'none' },
];

function RenderSmoCell({ value }: { value: SmoCell }) {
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

export function Smopackage({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  phoneDisplay = '+91 82998 90048',
  onNavigate,
  onSelectPlan,
}: SmopackageProps) {
  const [selectedChannel, setSelectedChannel] = useState<
    'all' | 'fb-tw' | 'ig-li' | 'yt-pin'
  >('all');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Social Media Optimization Packages | SMO Plans – ${companyName}`;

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
      `Affordable Social Media Optimization (SMO) packages by ${companyName} starting from ₹3,499/- INR and ₹8,999/- INR across Facebook, Twitter, Instagram, LinkedIn, YouTube, and Pinterest.`,
    );
    setMeta(
      'keywords',
      `social media optimization packages, SMO packages India, Facebook Instagram LinkedIn YouTube Pinterest promotion, ${companyName}`,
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
    const text = `Hi ${companyName}, I am interested in "${label}" (Social Media Optimization Packages).`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const visibleRows =
    selectedChannel === 'all'
      ? SMO_ROWS
      : SMO_ROWS.filter((r) => r.channel === selectedChannel);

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
            <span className="text-[#E85D04] dark:text-[#FF7300]">Social Media Optimization</span>
          </nav>

          <a
            href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-slate-800 transition hover:text-[#E85D04] dark:text-slate-200 dark:hover:text-[#FFA600]"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
            <span>SMO Desk: {phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Hero Header */}
      <section className="border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{companyName} · Social Media Optimization Packages</span>
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Social Media Optimization{' '}
            <span className="text-[#E85D04] dark:text-[#FF7300]">Packages</span>
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Build strong online reputation and reach your relevant audience with dynamic social
            media optimization across Facebook, Twitter, Instagram, LinkedIn, YouTube, and Pinterest
            at budget-friendly plans.
          </p>
        </div>
      </section>

      {/* Two SMO Package Cards (Reduced & Budget-Friendly Pricing) */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Plan 1: Starter SMO (Reduced from ₹5,000 to ₹3,499) */}
            <div className="flex flex-col justify-between rounded-3xl border border-orange-200 bg-[#FFF8F2]/50 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                    Social Media Optimization Packages
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
                    Starter SMO
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  Essential Social Presence Plan
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-orange-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    ₹3,499/- INR
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    ₹5,000/- INR
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Facebook</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      20 Creatives · 20 Posts · 20 Group Shares · CTA
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Twitter Promotion</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      20 Tweets · BG &amp; Cover Setup
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Instagram Promotion</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      20 Image Shares
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>LinkedIn Promotion</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      20 Posts · Company Page &amp; Banner
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>YouTube Promotion</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      5 Creatives · 10 Uploads · 10 Views
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Pinterest Promotion</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      5 Boards · 10 Pins
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAction('Buy This Package · Starter SMO (₹3,499)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>Buy This Package</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Want To Talk · Starter SMO (₹3,499)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-xs font-black uppercase tracking-wider text-slate-900 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>Want To Talk</span>
                </button>
              </div>
            </div>

            {/* Plan 2: Growth SMO (Reduced from ₹12,000 to ₹8,999) */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-[#E85D04] bg-white p-6 shadow-xl sm:p-8 dark:border-[#FF7300] dark:bg-[#0d1322]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E85D04] px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-white dark:bg-[#FF7300] dark:text-slate-950">
                    Social Media Optimization Packages
                  </span>
                  <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-amber-800 dark:text-[#FFA600]">
                    Multi-Channel Growth
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  Complete Multi-Channel SMO Plan
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    ₹8,999/- INR
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    ₹12,000/- INR
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Facebook</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      30 Creatives · 30 Posts · 3 Groups &amp; Joins
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Twitter Promotion</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      30 Tweets · BG &amp; Cover Setup
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Instagram Promotion</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      30 Image Shares
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>LinkedIn Promotion</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      30 Posts · 15 Groups · Connection &amp; Banner
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>YouTube Promotion</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      10 Creatives · 20 Uploads · 20 Views
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Pinterest Promotion</span>
                    <span className="font-extrabold text-slate-950 dark:text-white">
                      8 Boards · 30 Pins
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAction('Buy This Package · Growth SMO (₹8,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>Buy This Package</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Want To Talk · Growth SMO (₹8,999)')}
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

      {/* Channel-by-Channel Deliverables Matrix */}
      <section className="border-t border-orange-100 bg-[#FFF8F2]/50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#060911]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
                Platform-Wise Deliverables
              </span>
              <h2 className="mt-1.5 text-2xl font-black text-slate-950 sm:text-3xl dark:text-white">
                Social Media Optimization Channels &amp; Features
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <SlidersHorizontal className="mr-1 h-4 w-4 text-slate-400" />
              {[
                { key: 'all', label: 'All Channels' },
                { key: 'fb-tw', label: 'Facebook & Twitter' },
                { key: 'ig-li', label: 'Instagram & LinkedIn' },
                { key: 'yt-pin', label: 'YouTube & Pinterest' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setSelectedChannel(tab.key as 'all' | 'fb-tw' | 'ig-li' | 'yt-pin')
                  }
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                    selectedChannel === tab.key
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
                    Channel &amp; Activity
                  </th>
                  <th className="px-6 py-4 text-center font-black text-slate-950 dark:text-white">
                    Starter (₹3,499)
                  </th>
                  <th className="px-6 py-4 text-center font-black text-[#E85D04] dark:text-[#FFA600]">
                    Growth (₹8,999)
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
                      <RenderSmoCell value={row.starter} />
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <RenderSmoCell value={row.growth} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Custom SMO Banner */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-950 dark:text-white">
                  Need Custom Social Media Optimization or Sponsored Ads?
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Talk to {companyName} to tailor your posting frequency, target platforms, or ad
                  campaigns.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleAction('Custom SMO Package Inquiry')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
            >
              <Share2 className="h-4 w-4" />
              <span>Talk to SMO Team</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Smopackage;