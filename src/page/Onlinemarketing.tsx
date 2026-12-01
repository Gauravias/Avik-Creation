import { useState, useEffect } from 'react';
import {
  Megaphone,
  ChevronRight,
  ArrowUpRight,
  Globe2,
  MapPin,
  Users,
  Sparkles,
  Share2,
  Play,
  Target,
  TrendingUp,
  Award,
  CheckCircle2,
  BarChart3,
  Radio,
} from 'lucide-react';

export interface OnlinemarketingProps {
  companyName?: string;
  whatsappNumber?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onPromoteAction?: (campaignName: string) => void;
}

interface TargetPreset {
  id: string;
  locationLabel: string;
  ageRange: string;
  channels: string;
  estReach: string;
  ctrBoost: string;
}

const TARGET_PRESETS: TargetPreset[] = [
  {
    id: 'lucknow-delhi-mumbai',
    locationLabel: 'Lucknow · Delhi NCR · Mumbai',
    ageRange: 'Ages 18–45+ Readers',
    channels: 'Instagram Reels · YouTube · Google Display',
    estReach: '240K+ Targeted Impressions',
    ctrBoost: '3.8x Launch Engagement',
  },
  {
    id: 'pan-india-metros',
    locationLabel: 'Pan-India (Tier-1 & Tier-2 Cities)',
    ageRange: 'Ages 21–55 Book Buyers',
    channels: 'Facebook · Instagram · YouTube · Partner Sites',
    estReach: '850K+ Nationwide Reach',
    ctrBoost: '4.2x Reader Clicks',
  },
  {
    id: 'global-us-uk-india',
    locationLabel: 'India · USA · UK · Global Diaspora',
    ageRange: 'Ages 18–60 Global Audience',
    channels: 'YouTube Ads · Google Display · Social Feeds',
    estReach: '1.4M+ Global Views',
    ctrBoost: '4.6x Brand Recall',
  },
];

const CHANNELS_LIST = [
  {
    name: 'Facebook Campaigns',
    desc: 'Interest-based reader discovery, launch events, carousel ads & lookalike book-buyer audiences.',
    tag: 'Social Reach',
  },
  {
    name: 'Instagram & Reels',
    desc: 'Visual book aesthetics, teaser reels, author spotlights & high-retention story placements.',
    tag: 'Visual Buzz',
  },
  {
    name: 'YouTube Video Ads',
    desc: 'Book trailers, author interviews & pre-roll/in-stream campaigns reaching active video viewers.',
    tag: 'Video Impact',
  },
  {
    name: 'Google & Display Network',
    desc: 'High-intent search visibility plus display banner ads across relevant websites and reading portals.',
    tag: 'Web Retargeting',
  },
];

const BRAND_PILLARS = [
  {
    title: 'Hyper-Local to Global Geo-Targeting',
    desc: 'Target any specific city, state, or country—whether your launch focuses on Lucknow and Uttar Pradesh, pan-India readers, or international markets.',
    icon: MapPin,
  },
  {
    title: 'Precision Age & Reader Demographics',
    desc: 'Show your book ads to the exact age group, language preference, and reading interests most likely to buy your genre.',
    icon: Users,
  },
  {
    title: 'Cross-Website Display & Retargeting',
    desc: 'Keep your cover and title visible across other websites and digital platforms so interested visitors return and complete their purchase.',
    icon: Globe2,
  },
  {
    title: 'We Make You "A BRAND"',
    desc: 'Go beyond a single launch post—build lasting author authority, recognizable visual identity, and celebrity-level reader recall.',
    icon: Award,
  },
];

export function Onlinemarketing({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  onNavigate,
  onPromoteAction,
}: OnlinemarketingProps) {
  const [selectedPreset, setSelectedPreset] = useState<TargetPreset>(TARGET_PRESETS[0]);
  const [customCity, setCustomCity] = useState<string>('Lucknow & Pan-India');
  const [customAge, setCustomAge] = useState<string>('20–44 Years');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Online Book Marketing & Author Branding | Feel Like a Celebrity – ${companyName}`;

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
      `Promote your book online with ${companyName}. Targeted book ads on Facebook, Instagram, YouTube, and partner websites by city, state, country, and age group—turning authors into a recognized brand.`,
    );
    setMeta(
      'keywords',
      `online book marketing India, book promotion services, author branding, Facebook Instagram YouTube book ads, targeted book advertising, ${companyName}`,
    );
    setMeta(
      'og:title',
      `Feel Like a Celebrity · Online Book Marketing & Branding – ${companyName}`,
      true,
    );
    setMeta(
      'og:description',
      `Launch your book with city, state, country & age-group targeted ads across social platforms and websites with ${companyName}.`,
      true,
    );

    const schemaId = 'vagmine-online-marketing-schema';
    let script = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = schemaId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Online Book Marketing & Author Branding',
      provider: {
        '@type': 'Organization',
        name: companyName,
        telephone: '+91-8299890048',
      },
      description:
        'Targeted digital book promotion across Facebook, Instagram, YouTube, and partner websites segmented by city, state, country, and age group.',
    });

    return () => {
      document.title = prevTitle;
    };
  }, [companyName]);

  const handlePromoteNow = (label: string) => {
    if (onPromoteAction) {
      onPromoteAction(label);
      return;
    }
    const text = `Hi ${companyName}, I want to Promote My Book Online (${label}). Target Location: ${customCity || selectedPreset.locationLabel}, Age Group: ${customAge || selectedPreset.ageRange}.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      {/* Pro Marketing Radar, Orbit & Pulse Keyframe Animations */}
      <style>{`
        @keyframes radarPing {
          0% { transform: scale(0.75); opacity: 0.75; }
          100% { transform: scale(1.95); opacity: 0; }
        }
        @keyframes orbitSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes counterOrbitSpin {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes floatAdCard {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes sweepBeam {
          0% { transform: translateX(-120%) skewX(-18deg); }
          100% { transform: translateX(240%) skewX(-18deg); }
        }
        .animate-radar-ring {
          animation: radarPing 2.8s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-orbit-slow {
          animation: orbitSpin 18s linear infinite;
        }
        .animate-counter-orbit {
          animation: counterOrbitSpin 18s linear infinite;
        }
        .animate-float-ad {
          animation: floatAdCard 3.6s ease-in-out infinite;
        }
        .animate-shimmer-sweep {
          animation: sweepBeam 3.2s ease-in-out infinite;
        }
      `}</style>

      {/* Breadcrumb Bar */}
      <div className="border-b border-orange-100 bg-[#FFF8F2] dark:border-slate-800 dark:bg-[#0d1322]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 text-xs sm:px-6 lg:px-8">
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
            <span className="text-[#E85D04] dark:text-[#FF7300]">Online Marketing</span>
          </nav>

          <span className="hidden font-mono text-[11px] font-extrabold text-[#E85D04] sm:inline-block dark:text-[#FFA600]">
            ★ Celebrity Author Spotlight · {companyName}
          </span>
        </div>
      </div>

      {/* Hero Section + Pro Animated Ad Targeting Radar */}
      <section className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 lg:py-20 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Feel Like a Celebrity</span>
              </div>

              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12] dark:text-white">
                Turn Your Book Launch Into a{' '}
                <span className="text-[#E85D04] dark:text-[#FF7300]">Celebrity Spotlight</span>{' '}
                &amp; Make Yourself{' '}
                <span className="underline decoration-[#E85D04] decoration-4 underline-offset-4 dark:decoration-[#FF7300]">
                  "A BRAND"
                </span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                In today’s world, how will readers know about your new book launch? We have the
                complete solution for you. <strong className="text-slate-900 dark:text-white">{companyName}</strong>{' '}
                runs high-impact online marketing for your book through targeted promotion on social
                platforms like <strong className="text-slate-900 dark:text-white">Facebook, Instagram, Google+ / Google &amp; YouTube</strong>.
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                You can also show ads on other websites and in any location—meaning if you want to
                target a specific city, state, or country, or show your ads to a particular age
                group, we execute that with precision.
              </p>

              {/* Target Preset Switcher */}
              <div className="mt-6 flex flex-wrap gap-2">
                {TARGET_PRESETS.map((preset) => {
                  const active = selectedPreset.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setSelectedPreset(preset);
                        setCustomCity(preset.locationLabel);
                        setCustomAge(preset.ageRange);
                      }}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition ${
                        active
                          ? 'border-[#E85D04] bg-[#E85D04] text-white shadow-xs dark:border-[#FF7300] dark:bg-[#FF7300] dark:text-slate-950'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-300'
                      }`}
                    >
                      {preset.locationLabel}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handlePromoteNow('Promote Now · Celebrity Book Campaign')}
                  className="relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-[#E85D04] px-7 py-4 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-[#E85D04]/30 transition hover:-translate-y-0.5 hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
                >
                  <span
                    aria-hidden
                    className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30"
                  />
                  <Megaphone className="h-4 w-4" />
                  <span>Promote Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href="#target-builder"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-slate-800 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#FF7300] dark:hover:text-[#FFA600]"
                >
                  <Target className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>Customize City &amp; Age Targeting</span>
                </a>
              </div>
            </div>

            {/* Right Column: Pro Animated Brand Reach & Geo-Targeting Radar */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-b from-[#0E1525] via-[#090D16] to-[#05070C] p-6 text-white shadow-2xl sm:p-8">
                {/* Top Telemetry Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2">
                    <Radio className="h-4 w-4 text-[#FF7300]" />
                    <span className="font-mono text-xs font-extrabold tracking-wider text-slate-200 uppercase">
                      Live Ad Reach &amp; Audience Radar
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 font-mono text-[11px] font-bold text-emerald-400">
                    ● Campaign Active
                  </span>
                </div>

                {/* Animated Radar Core + Orbiting Ad Channels */}
                <div className="relative my-6 flex h-64 items-center justify-center">
                  {/* Pulsing Radar Waves */}
                  <div
                    aria-hidden
                    className="animate-radar-ring absolute h-32 w-32 rounded-full border border-[#FF7300]/50"
                  />
                  <div
                    aria-hidden
                    className="animate-radar-ring absolute h-44 w-44 rounded-full border border-amber-400/30 [animation-delay:1.1s]"
                  />

                  {/* Outer Rotating Channel Orbit */}
                  <div
                    aria-hidden
                    className="animate-orbit-slow absolute h-56 w-56 rounded-full border border-dashed border-slate-700/80"
                  >
                    <span className="animate-counter-orbit absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#FF7300] px-2.5 py-0.5 font-mono text-[9px] font-black text-slate-950 shadow-md">
                      FB · IG
                    </span>
                    <span className="animate-counter-orbit absolute top-1/2 -right-4 -translate-y-1/2 rounded-full bg-red-600 px-2.5 py-0.5 font-mono text-[9px] font-black text-white shadow-md">
                      YouTube
                    </span>
                    <span className="animate-counter-orbit absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-sky-500 px-2.5 py-0.5 font-mono text-[9px] font-black text-slate-950 shadow-md">
                      Google+ / Web
                    </span>
                    <span className="animate-counter-orbit absolute top-1/2 -left-4 -translate-y-1/2 rounded-full bg-amber-400 px-2.5 py-0.5 font-mono text-[9px] font-black text-slate-950 shadow-md">
                      Age &amp; City
                    </span>
                  </div>

                  {/* Center Brand Core Card */}
                  <div className="animate-float-ad relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-[#FF7300]/60 bg-gradient-to-br from-[#1E140B] to-[#0D1322] p-3 text-center shadow-[0_0_35px_rgba(255,115,0,0.35)]">
                    <Sparkles className="h-5 w-5 text-[#FFA600]" />
                    <p className="mt-1 font-mono text-[10px] font-black uppercase tracking-wider text-white">
                      "A BRAND"
                    </p>
                    <p className="mt-0.5 text-[9px] font-bold text-[#FFA600]">
                      {selectedPreset.ctrBoost}
                    </p>
                  </div>
                </div>

                {/* Live Targeting Readout Box */}
                <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-800 bg-[#060911] p-4 sm:grid-cols-3">
                  <div>
                    <p className="font-mono text-[9px] font-bold uppercase text-slate-400">
                      Target Zone
                    </p>
                    <p className="mt-0.5 text-xs font-extrabold text-white">
                      {customCity || selectedPreset.locationLabel}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] font-bold uppercase text-slate-400">
                      Age Segment
                    </p>
                    <p className="mt-0.5 text-xs font-extrabold text-[#FFA600]">
                      {customAge || selectedPreset.ageRange}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] font-bold uppercase text-slate-400">
                      Estimated Reach
                    </p>
                    <p className="mt-0.5 text-xs font-extrabold text-emerald-400">
                      {selectedPreset.estReach}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social & Cross-Website Ad Channels */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
              Multi-Platform Book Promotion
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Where Your Readers Discover Your Book
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              We promote your book across Facebook, Instagram, Google+ / Google, YouTube, and
              partner websites so your cover and story appear right where readers spend their time.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CHANNELS_LIST.map((ch) => (
              <div
                key={ch.name}
                className="rounded-3xl border border-orange-100 bg-[#FFF8F2]/50 p-6 transition hover:-translate-y-0.5 hover:border-[#E85D04]/60 hover:shadow-lg dark:border-slate-800 dark:bg-[#0d1322]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                    <Share2 className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-orange-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#E85D04] dark:bg-slate-800 dark:text-[#FFA600]">
                    {ch.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-black text-slate-950 dark:text-white">
                  {ch.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  {ch.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Precision Location, Age Group & Website Ads + Interactive Builder */}
      <section
        id="target-builder"
        className="border-y border-orange-100 bg-[#FFF8F2]/60 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#060911]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left 4 Brand Pillars */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {BRAND_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs transition hover:border-[#E85D04]/50 dark:border-slate-800 dark:bg-[#0d1322]"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-base font-black text-slate-950 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right Interactive Audience & City Targeting Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-orange-200/90 bg-white p-6 shadow-xl sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
                <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase text-[#E85D04] dark:text-[#FFA600]">
                  <BarChart3 className="h-4 w-4" />
                  <span>Custom Campaign Brief</span>
                </div>

                <h3 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
                  Target Your Exact City, State, Country &amp; Age Group
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                  Enter your preferred target region and reader age bracket—then launch your book
                  campaign directly via WhatsApp with {companyName}.
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Target City / State / Country
                    </label>
                    <input
                      type="text"
                      value={customCity}
                      onChange={(e) => setCustomCity(e.target.value)}
                      placeholder="e.g., Lucknow, Uttar Pradesh, India or USA"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none transition focus:border-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#FF7300]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Target Age Group
                    </label>
                    <input
                      type="text"
                      value={customAge}
                      onChange={(e) => setCustomAge(e.target.value)}
                      placeholder="e.g., 18–25 Students or 25–45 Professionals"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none transition focus:border-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#FF7300]"
                    />
                  </div>
                </div>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  {[
                    'Facebook, Instagram, Google+ / Google & YouTube Ads',
                    'Display Ads Across Other Websites & Reading Portals',
                    'Celebrity-Style Author Brand Positioning',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E85D04] dark:text-[#FF7300]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    handlePromoteNow(
                      `City/Region: ${customCity || 'Custom'} | Age: ${customAge || 'Custom'}`,
                    )
                  }
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#E85D04] px-6 py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Promote Now</span>
                  <TrendingUp className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Onlinemarketing;