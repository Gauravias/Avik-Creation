import { useState, useEffect } from 'react';
import {
  Globe,
  Search,
  Share2,
  MousePointerClick,
  Users,
  Tv,
  Video,
  SearchCode,
  LayoutGrid,
  Smartphone,
  UserPlus,
  MapPin,
  Award,
  AppWindow,
  Repeat,
  Mail,
  Sparkles,
  ArrowUpRight,
  X,
  CheckCircle2,
  BarChart3,
  PhoneCall,
} from 'lucide-react';

export interface DigitalmarketingProps {
  companyName?: string;
  whatsappNumber?: string;
  phoneDisplay?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onContactAction?: (serviceName: string) => void;
}

type AnimationKind =
  | 'web'
  | 'seo'
  | 'smo'
  | 'sem'
  | 'smm'
  | 'digital-ad'
  | 'video'
  | 'search-ad'
  | 'display'
  | 'mobile'
  | 'leads'
  | 'listing'
  | 'brand'
  | 'app'
  | 'remarketing'
  | 'email';

interface DigitalServiceItem {
  id: string;
  name: string;
  shortTitle: string;
  subtitle: string;
  badgeText: string;
  ctaLabel: string;
  animType: AnimationKind;
  previewSummary: string;
  highlights: string[];
}

const DIGITAL_SERVICES: DigitalServiceItem[] = [
  {
    id: 'web-dev',
    name: 'Website Design and Development',
    shortTitle: 'Website Design\nAnd Development',
    subtitle: 'Modern Responsive Websites & Web Apps',
    badgeText: 'Build Now · Our Work',
    ctaLabel: 'Build Now',
    animType: 'web',
    previewSummary:
      'High-speed React, TypeScript & responsive websites built for conversion, SEO structure, and mobile-first performance.',
    highlights: ['Responsive UI/UX', 'Fast Core Web Vitals', 'WhatsApp & CRM Ready'],
  },
  {
    id: 'seo',
    name: 'SEO',
    shortTitle: 'SEO',
    subtitle: 'Search Engine Optimization',
    badgeText: 'Free Tools · Website Analysis',
    ctaLabel: 'Website Analysis',
    animType: 'seo',
    previewSummary:
      'On-page, technical & local SEO audits to rank your website higher on Google for high-intent keywords.',
    highlights: ['Technical Audit', 'Keyword & Rank Growth', 'Free SEO Checklist'],
  },
  {
    id: 'smo',
    name: 'SMO',
    shortTitle: 'SMO',
    subtitle: 'Social Media Optimization',
    badgeText: 'SMO Means? · How It Works',
    ctaLabel: 'How It Works',
    animType: 'smo',
    previewSummary:
      'Optimize profiles, bio links, highlights, and shareable content across social channels to grow organic followers.',
    highlights: ['Profile Authority', 'Organic Reach', 'Consistent Brand Voice'],
  },
  {
    id: 'sem',
    name: 'SEM',
    shortTitle: 'SEM',
    subtitle: 'Search Engine Marketing',
    badgeText: 'How It Works? · See Ads',
    ctaLabel: 'See Ads',
    animType: 'sem',
    previewSummary:
      'Capture buyers actively searching for your services with targeted paid search campaigns and ROI tracking.',
    highlights: ['High-Intent Traffic', 'Keyword Bidding', 'Conversion Tracking'],
  },
  {
    id: 'smm',
    name: 'SMM',
    shortTitle: 'SMM',
    subtitle: 'Social Media Marketing',
    badgeText: 'How It Works? · See Ads',
    ctaLabel: 'See Ads',
    animType: 'smm',
    previewSummary:
      'Paid social campaigns across Instagram, Facebook & feeds designed for clicks, inquiries, and brand recall.',
    highlights: ['Targeted Ad Sets', 'Creative Reels & Carousels', 'Lead & Traffic Focus'],
  },
  {
    id: 'digital-advertising',
    name: 'Digital Advertising',
    shortTitle: 'Digital Advertising',
    subtitle: 'Place Your Ads Online',
    badgeText: 'How It Works? · See Ads',
    ctaLabel: 'See Ads',
    animType: 'digital-ad',
    previewSummary:
      'Multi-channel online ad placement tailored to budget, city/country targeting, and measurable audience reach.',
    highlights: ['Multi-Channel Reach', 'Geo & Interest Targeting', 'Transparent Reporting'],
  },
  {
    id: 'video-ads',
    name: 'Video Ads',
    shortTitle: 'Video Ads',
    subtitle: 'on YouTube, Facebook, Instagram etc',
    badgeText: 'How It Works? · See Ads',
    ctaLabel: 'See Ads',
    animType: 'video',
    previewSummary:
      'Engaging vertical & horizontal video ads for YouTube, Instagram Reels, and Facebook to grab attention fast.',
    highlights: ['YouTube & Reels Ads', 'Hook-First Storytelling', 'High Watch Retention'],
  },
  {
    id: 'search-ads',
    name: 'Search Ads',
    shortTitle: 'Search Ads',
    subtitle: 'on Google, Bing, Yahoo',
    badgeText: 'How It Works? · See Ads',
    ctaLabel: 'See Ads',
    animType: 'search-ad',
    previewSummary:
      'Appear right at the top of Google, Bing, and Yahoo search results when prospects look for your exact solution.',
    highlights: ['Google, Bing & Yahoo', 'Ad Copy & Extensions', 'Immediate Visibility'],
  },
  {
    id: 'display-ads',
    name: 'Display Ads',
    shortTitle: 'Display Ads',
    subtitle: 'on Other Websites',
    badgeText: 'How It Works? · See Ads',
    ctaLabel: 'See Ads',
    animType: 'display',
    previewSummary:
      'Eye-catching visual banners placed across partner websites, blogs, and news portals to expand awareness.',
    highlights: ['Banner & Visual Ads', 'Cross-Site Placement', 'Broad Brand Exposure'],
  },
  {
    id: 'mobile-marketing',
    name: 'Mobile Marketing',
    shortTitle: 'Mobile Marketing',
    subtitle: 'Mobile Targeted Traffic',
    badgeText: 'How It Works? · See Ads',
    ctaLabel: 'See Ads',
    animType: 'mobile',
    previewSummary:
      'Drive mobile-first traffic and instant inquiries from smartphone users in your target location and age bracket.',
    highlights: ['Mobile-First Creatives', 'Local Geo Reach', 'Instant Tap-to-Action'],
  },
  {
    id: 'lead-generation',
    name: 'Lead Generation',
    shortTitle: 'Lead Generation',
    subtitle: 'for Your Business',
    badgeText: 'See Preview · How It Works?',
    ctaLabel: 'See Preview',
    animType: 'lead-gen' as AnimationKind,
    previewSummary:
      'Turn ad clicks into qualified business leads and direct WhatsApp/form inquiries ready for sales follow-up.',
    highlights: ['Qualified Inquiries', 'Landing Page Funnels', 'Direct Lead Capture'],
  },
  {
    id: 'business-listing',
    name: 'Business Listing',
    shortTitle: 'Business Listing',
    subtitle: 'on Google, Bing, Yahoo',
    badgeText: 'See Preview · How It Works?',
    ctaLabel: 'See Preview',
    animType: 'listing',
    previewSummary:
      'Set up and optimize verified business profiles across Google, Bing, and Yahoo so local customers find you easily.',
    highlights: ['Google, Bing & Yahoo', 'Map & Local Trust', 'Accurate Business NAP'],
  },
  {
    id: 'brand-advertisement',
    name: 'Brand Advertisement',
    shortTitle: 'Brand Advertisement',
    subtitle: 'Make Your Brand Popular',
    badgeText: 'Free Tools · Website Analysis',
    ctaLabel: 'Website Analysis',
    animType: 'brand',
    previewSummary:
      'Build strong brand recall and popularity so your audience recognizes your name, logo, and message everywhere.',
    highlights: ['Brand Popularity', 'Signature Visual Recall', 'Long-Term Authority'],
  },
  {
    id: 'mobile-app-promotion',
    name: 'Mobile App Promotion',
    shortTitle: 'App Promotion',
    subtitle: 'Promote Your Mobile App',
    badgeText: 'Free Tools · Website Analysis',
    ctaLabel: 'Website Analysis',
    animType: 'app',
    previewSummary:
      'Boost app installs, store page visibility, and active user engagement across Android and mobile audiences.',
    highlights: ['Higher App Installs', 'Store Listing Growth', 'Targeted User Acquisition'],
  },
  {
    id: 'remarketing',
    name: 'Re-Marketing',
    shortTitle: 'Re-Marketing',
    subtitle: 'Show Ads Again and Again',
    badgeText: 'Free Tools · Website Analysis',
    ctaLabel: 'Website Analysis',
    animType: 'remarketing',
    previewSummary:
      'Stay top-of-mind by showing smart follow-up ads again and again to visitors who already checked your site or brand.',
    highlights: ['Repeat Ad Recall', 'Visitor Retargeting', 'Higher Conversion Rate'],
  },
  {
    id: 'email-marketing',
    name: 'Email Marketing',
    shortTitle: 'Email Marketing',
    subtitle: 'Show Your Ads in Email Inbox',
    badgeText: 'Free Tools · Website Analysis',
    ctaLabel: 'Website Analysis',
    animType: 'email',
    previewSummary:
      'Deliver structured offers, newsletters, and promotional campaigns directly into your audience’s email inbox.',
    highlights: ['Direct Inbox Reach', 'Launch Announcements', 'Repeat Customer Retention'],
  },
];

function UniqueServiceAnimation({ type }: { type: AnimationKind }) {
  return (
    <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-orange-50/60 dark:border-slate-800 dark:from-[#080c14] dark:via-[#0c1220] dark:to-[#150e07]">
      {/* 1. Website Design & Development: Browser Window + Code/Layout Pulse */}
      {type === 'web' && (
        <div className="w-36 rounded-lg border border-slate-300 bg-white p-2 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center gap-1 border-b border-slate-200 pb-1 dark:border-slate-800">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <div className="mt-1.5 space-y-1">
            <div className="h-2 w-full animate-pulse rounded bg-[#E85D04]/25 dark:bg-[#FF7300]/30" />
            <div className="grid grid-cols-3 gap-1">
              <div className="h-6 rounded bg-slate-200/80 dark:bg-slate-800" />
              <div className="h-6 rounded bg-[#E85D04]/15 dark:bg-[#FF7300]/20" />
              <div className="h-6 rounded bg-slate-200/80 dark:bg-slate-800" />
            </div>
          </div>
        </div>
      )}

      {/* 2. SEO: Magnifying Glass Scanning Search Bar */}
      {type === 'seo' && (
        <div className="flex items-center gap-3">
          <div className="w-32 rounded-full border border-emerald-500/40 bg-white px-3 py-1.5 shadow-2xs dark:bg-slate-900">
            <div className="h-1.5 w-20 rounded-full bg-emerald-500/50" />
          </div>
          <div className="animate-bounce flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md">
            <Search className="h-4 w-4" />
          </div>
        </div>
      )}

      {/* 3. SMO: Social Node Share Ripples */}
      {type === 'smo' && (
        <div className="relative flex items-center justify-center">
          <span className="absolute h-14 w-14 animate-ping rounded-full border border-[#E85D04]/35 dark:border-[#FF7300]/40" />
          <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E85D04] text-white shadow-md dark:bg-[#FF7300] dark:text-slate-950">
            <Share2 className="h-5 w-5" />
          </div>
        </div>
      )}

      {/* 4. SEM: Click Cursor + Rising Bar */}
      {type === 'sem' && (
        <div className="flex items-end gap-2">
          <div className="h-5 w-3 rounded-t bg-slate-300 dark:bg-slate-700" />
          <div className="h-8 w-3 rounded-t bg-amber-400/80" />
          <div className="h-12 w-3 animate-pulse rounded-t bg-[#E85D04] dark:bg-[#FF7300]" />
          <MousePointerClick className="ml-2 h-6 w-6 animate-bounce text-[#E85D04] dark:text-[#FFA600]" />
        </div>
      )}

      {/* 5. SMM: Social Feed Card Slide */}
      {type === 'smm' && (
        <div className="flex items-center gap-2.5 rounded-xl border border-orange-200 bg-white px-3 py-2 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <span className="h-7 w-7 animate-pulse rounded-lg bg-gradient-to-tr from-[#E85D04] to-amber-400" />
          <div className="space-y-1.5">
            <div className="h-1.5 w-16 rounded bg-slate-300 dark:bg-slate-700" />
            <div className="h-1.5 w-11 rounded bg-[#E85D04]/50" />
          </div>
        </div>
      )}

      {/* 6. Digital Advertising: Broadcast Wave */}
      {type === 'digital-ad' && (
        <div className="relative flex items-center justify-center gap-2">
          <Tv className="h-7 w-7 text-[#E85D04] dark:text-[#FF7300]" />
          <div className="flex flex-col gap-1">
            <span className="h-1.5 w-14 animate-pulse rounded bg-[#E85D04] dark:bg-[#FF7300]" />
            <span className="h-1.5 w-10 animate-pulse rounded bg-amber-400 [animation-delay:0.3s]" />
          </div>
        </div>
      )}

      {/* 7. Video Ads: Play Button Frame Beat */}
      {type === 'video' && (
        <div className="relative flex h-14 w-28 items-center justify-center rounded-xl border border-rose-500/40 bg-slate-950 text-white shadow-md">
          <span className="flex h-8 w-8 animate-ping rounded-full bg-rose-500/30" />
          <span className="absolute flex h-8 w-8 items-center justify-center rounded-full bg-rose-600 text-white">
            <Video className="h-4 w-4" />
          </span>
        </div>
      )}

      {/* 8. Search Ads: Top Ranking Spotlight */}
      {type === 'search-ad' && (
        <div className="w-40 space-y-1.5 rounded-xl border border-sky-400/40 bg-white p-2.5 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[8px] font-black text-sky-600 dark:text-sky-400">
              AD · TOP #1
            </span>
            <SearchCode className="h-3.5 w-3.5 text-sky-500" />
          </div>
          <div className="h-2 w-full animate-pulse rounded bg-sky-500/35" />
        </div>
      )}

      {/* 9. Display Ads: Multi-Banner Grid Shuffle */}
      {type === 'display' && (
        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-10 w-10 animate-pulse rounded-lg bg-[#E85D04]/25 dark:bg-[#FF7300]/30" />
          <div className="h-10 w-10 animate-pulse rounded-lg bg-amber-400/35 [animation-delay:0.25s]" />
          <div className="h-10 w-10 animate-pulse rounded-lg bg-slate-300/70 [animation-delay:0.5s] dark:bg-slate-700" />
          <LayoutGrid className="col-span-3 mx-auto h-3.5 w-3.5 text-slate-500" />
        </div>
      )}

      {/* 10. Mobile Marketing: Smartphone Signal Pulse */}
      {type === 'mobile' && (
        <div className="flex items-center gap-2">
          <div className="flex h-14 w-9 flex-col items-center justify-between rounded-xl border-2 border-slate-800 bg-white p-1 dark:border-slate-400 dark:bg-slate-900">
            <span className="h-0.5 w-3 rounded bg-slate-400" />
            <span className="h-4 w-5 animate-pulse rounded bg-[#E85D04] dark:bg-[#FF7300]" />
            <span className="h-1 w-1 rounded-full bg-slate-500" />
          </div>
          <Smartphone className="h-5 w-5 animate-bounce text-[#E85D04] dark:text-[#FFA600]" />
        </div>
      )}

      {/* 11. Lead Generation: Incoming Prospect Badge */}
      {type === 'lead-gen' && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/35 bg-white px-3.5 py-2 shadow-2xs dark:bg-slate-900">
          <UserPlus className="h-5 w-5 animate-bounce text-emerald-600 dark:text-emerald-400" />
          <div className="text-left">
            <p className="font-mono text-[9px] font-black text-emerald-600 dark:text-emerald-400">
              +NEW LEAD
            </p>
            <div className="mt-1 h-1.5 w-14 animate-pulse rounded bg-slate-300 dark:bg-slate-700" />
          </div>
        </div>
      )}

      {/* 12. Business Listing: Map Pin Drop */}
      {type === 'listing' && (
        <div className="relative flex flex-col items-center">
          <MapPin className="h-7 w-7 animate-bounce text-[#E85D04] dark:text-[#FF7300]" />
          <span className="mt-0.5 h-1.5 w-8 animate-pulse rounded-full bg-[#E85D04]/30" />
        </div>
      )}

      {/* 13. Brand Advertisement: Brand Spotlight Aura */}
      {type === 'brand' && (
        <div className="relative flex items-center justify-center">
          <span className="absolute h-16 w-16 animate-ping rounded-full bg-amber-400/20" />
          <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#E85D04] to-amber-500 text-white shadow-md">
            <Award className="h-5 w-5" />
          </div>
        </div>
      )}

      {/* 14. Mobile App Promotion: App Icon Launch Lift */}
      {type === 'app' && (
        <div className="flex h-12 w-12 animate-bounce items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-[#E85D04] text-white shadow-lg">
          <AppWindow className="h-6 w-6" />
        </div>
      )}

      {/* 15. Re-Marketing: Continuous Spin Loop ("Again and Again") */}
      {type === 'remarketing' && (
        <div className="relative flex items-center justify-center">
          <Repeat className="h-8 w-8 animate-spin text-[#E85D04] [animation-duration:4s] dark:text-[#FF7300]" />
        </div>
      )}

      {/* 16. Email Marketing: Inbox Mail Envelope Motion */}
      {type === 'email' && (
        <div className="flex items-center gap-2 rounded-xl border border-orange-300/70 bg-white px-3.5 py-2 shadow-2xs dark:border-slate-700 dark:bg-slate-900">
          <Mail className="h-6 w-6 animate-bounce text-[#E85D04] dark:text-[#FF7300]" />
          <div className="space-y-1">
            <span className="block font-mono text-[8px] font-black uppercase text-[#E85D04] dark:text-[#FFA600]">
              INBOX CAMPAIGN
            </span>
            <span className="block h-1.5 w-14 animate-pulse rounded bg-slate-300 dark:bg-slate-700" />
          </div>
        </div>
      )}
    </div>
  );
}

export function Digitalmarketing({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  phoneDisplay = '+91 82998 90048',
  onNavigate,
  onContactAction,
}: DigitalmarketingProps) {
  const [previewModalService, setPreviewModalService] = useState<DigitalServiceItem | null>(null);
  const [websiteUrlInput, setWebsiteUrlInput] = useState<string>('');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Digital Marketing Service | SEO, SEM, SMM, Email, Brand & App Ads – ${companyName}`;

    const setMeta = (name, content, isProp = false) => {
      const selector = isProp ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(selector);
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
      `Full-stack Digital Marketing Service by ${companyName}: Website Design & Development, SEO, SMO, SEM, SMM, Video Ads, Search Ads, Display Ads, Mobile Marketing, Lead Generation, Business Listing, Brand Ads, App Promotion, Re-Marketing & Email Marketing.`,
    );
    setMeta(
      'keywords',
      `digital marketing service India, SEO SMO SEM SMM services, email marketing, remarketing ads, brand advertisement, mobile app promotion, lead generation, ${companyName}`,
    );
    setMeta(
      'og:title',
      `Digital Marketing Service & Free SEO Tools | ${companyName}`,
      true,
    );
    setMeta(
      'og:description',
      `Explore 16 digital growth & advertising solutions with custom previews, free SEO analysis, and direct Contact Now support.`,
      true,
    );

    const schemaId = 'vagmine-digital-marketing-schema';
    let script = document.getElementById(schemaId);
    if (!script) {
      script = document.createElement('script');
      script.id = schemaId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Digital Marketing Service',
      provider: {
        '@type': 'Organization',
        name: companyName,
        telephone: '+91-8299890048',
      },
      description:
        'Comprehensive digital marketing and web growth suite covering Website Design & Development, SEO, SMO, SEM, SMM, Digital Advertising, Video Ads, Search Ads, Display Ads, Mobile Marketing, Lead Generation, Business Listing, Brand Advertisement, Mobile App Promotion, Re-Marketing, and Email Marketing.',
    });

    return () => {
      document.title = prevTitle;
    };
  }, [companyName]);

  const handleContactNow = (topic) => {
    if (onContactAction) {
      onContactAction(topic);
      return;
    }
    const sitePart = websiteUrlInput.trim() ? ` | Website: ${websiteUrlInput.trim()}` : '';
    const text = `Hi ${companyName}, Contact Now regarding Digital Marketing Service (${topic}${sitePart}).`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      {/* Top Hero: Digital Marketing Service + Free SEO Tools */}
      <section className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 lg:py-20 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Enjoy Free SEO Tools · {companyName}</span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12] dark:text-white">
              Digital Marketing{' '}
              <span className="text-[#E85D04] dark:text-[#FF7300]">Service</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Enjoy Free SEO Tools, website analysis, high-converting web design, search &amp;
              social ads, email campaigns, re-marketing, and brand growth under one roof.
            </p>

            {/* Quick Free SEO Audit Bar */}
            <div className="mx-auto mt-7 flex max-w-2xl flex-col gap-2.5 rounded-2xl border border-orange-200/90 bg-white p-2.5 shadow-lg sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#0d1322]">
              <input
                type="text"
                value={websiteUrlInput}
                onChange={(e) => setWebsiteUrlInput(e.target.value)}
                placeholder="Enter your website URL for Free SEO Tools & Audit (e.g., yourdomain.com)"
                className="flex-1 bg-transparent px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />
              <button
                type="button"
                onClick={() =>
                  handleContactNow(
                    `Free SEO Tools · ${websiteUrlInput.trim() || 'Website Audit Request'}`,
                  )
                }
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E85D04] px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
              >
                <span>Get it Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {/* Primary Contact Now & Free SEO Tools Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => handleContactNow('Contact Now · Full Digital Marketing Suite')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-7 py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#E85D04] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
              >
                <span>Contact Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-xs font-extrabold text-slate-800 transition hover:border-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <PhoneCall className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                <span>Call {phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* All 16 Digital Marketing Services Grid with Individual Animations */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
                Complete Growth &amp; Ad Solutions
              </span>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                Explore Every Digital Marketing Service
              </h2>
            </div>

            <button
              type="button"
              onClick={() => handleContactNow('Contact Now · Custom Digital Strategy')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E85D04]/40 px-5 py-2.5 text-xs font-extrabold text-[#E85D04] transition hover:bg-[#E85D04] hover:text-white dark:border-[#FF7300]/40 dark:text-[#FFA600]"
            >
              <span>Contact Now</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DIGITAL_SERVICES.map((srv) => (
              <article
                key={srv.id}
                className="group flex flex-col justify-between rounded-3xl border border-orange-100/90 bg-[#FFF8F2]/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#E85D04]/60 hover:shadow-xl dark:border-slate-800 dark:bg-[#0d1322]"
              >
                <div>
                  {/* Unique Per-Service Animation Box */}
                  <UniqueServiceAnimation type={srv.animType} />

                  <p className="mt-3.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
                    {srv.badgeText}
                  </p>

                  <h3 className="mt-1 whitespace-pre-line text-lg font-black leading-snug text-slate-950 dark:text-white">
                    {srv.shortTitle}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {srv.subtitle}
                  </p>
                </div>

                {/* Action Footer: Preview / Free Tools + Contact Now */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setPreviewModalService(srv)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-white px-3 py-2 text-[11px] font-extrabold text-slate-800 shadow-2xs ring-1 ring-slate-200 transition hover:bg-[#E85D04] hover:text-white hover:ring-[#E85D04] dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700"
                  >
                    <BarChart3 className="h-3 w-3" />
                    <span>{srv.ctaLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleContactNow(`Contact Now · ${srv.name}`)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#E85D04] px-3 py-2 text-[11px] font-black text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                  >
                    <span>Contact Now</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Contact Now CTA Banner */}
          <div className="mt-14 rounded-3xl bg-gradient-to-r from-[#E85D04] via-[#F48C06] to-[#C2410C] p-8 text-white shadow-xl sm:p-10 dark:border dark:border-[#FF7300]/30 dark:from-[#1b1006] dark:via-[#261608] dark:to-[#120b05]">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 font-mono text-xs font-bold">
                  <Globe className="h-3.5 w-3.5" />
                  <span>{companyName} · Digital Growth &amp; Ad Desk</span>
                </span>
                <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                  Ready to Scale Your Traffic, Leads &amp; Brand Presence?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/95 sm:text-base dark:text-slate-300">
                  Start with Free SEO Tools &amp; website analysis or launch targeted Search,
                  Social, Video, Display, Mobile, Re-Marketing, and Email campaigns with{' '}
                  {companyName}.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <button
                  type="button"
                  onClick={() => handleContactNow('Contact Now · Digital Marketing Consultation')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-black uppercase tracking-wider text-white shadow-md transition hover:scale-[1.02] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>Contact Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Service / Free Tools Preview Modal */}
      {previewModalService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewModalService.name}
          onClick={() => setPreviewModalService(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]"
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setPreviewModalService(null)}
              className="absolute top-4 right-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-[#E85D04] hover:text-white dark:bg-slate-800 dark:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
              {previewModalService.badgeText}
            </span>

            <h3 className="mt-1 text-2xl font-black text-slate-950 dark:text-white">
              {previewModalService.name}
            </h3>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {previewModalService.subtitle}
            </p>

            <div className="mt-4">
              <UniqueServiceAnimation type={previewModalService.animType} />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {previewModalService.previewSummary}
            </p>

            <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs font-bold text-slate-800 dark:border-slate-800 dark:text-slate-200">
              {previewModalService.highlights.map((hl) => (
                <li key={hl} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const chosen = previewModalService.name;
                  setPreviewModalService(null);
                  handleContactNow(`Contact Now · ${chosen}`);
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#E85D04] px-6 py-3.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
              >
                <span>Contact Now for {previewModalService.name}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Digitalmarketing;