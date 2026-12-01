import { useState, useEffect } from 'react';
import {
  Award,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  Mic,
  Share2,
  Globe2,
  CheckCircle2,
  Star,
  UserCheck,
  TrendingUp,
  Quote,
  Feather,
} from 'lucide-react';

export interface AuthorbrandingProps {
  companyName?: string;
  whatsappNumber?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onPublishAction?: (planName: string) => void;
}

interface BrandFocusMode {
  id: string;
  label: string;
  tagline: string;
  deliverable: string;
  impactScore: string;
}

const BRAND_FOCUS_MODES: BrandFocusMode[] = [
  {
    id: 'keynote-thought-leader',
    label: 'Thought Leader & Speaker',
    tagline: 'Position your name as an authority in your genre, domain, or industry.',
    deliverable: 'Author Bio, Speaker One-Sheet & Editorial Press Kit',
    impactScore: 'High Authority',
  },
  {
    id: 'series-franchise',
    label: 'Multi-Book Series Brand',
    tagline: 'Unify every book, cover aesthetic, and reader touchpoint under one signature voice.',
    deliverable: 'Signature Visual System, Series Roadmap & Reader Funnel',
    impactScore: 'Series Loyalty',
  },
  {
    id: 'public-figure-spotlight',
    label: 'Public Profile & Media Presence',
    tagline: 'Turn readers into loyal fans across social channels, interviews, and book launches.',
    deliverable: 'Social Spotlight Kit, Launch Campaign & Brand Positioning',
    impactScore: 'Brand Recall',
  },
];

const BRANDING_PILLARS = [
  {
    title: 'Signature Author Identity & Bio',
    desc: 'Craft a compelling, memorable author narrative, professional bio variants (short, medium, and press-ready), and distinct voice that readers recognize instantly.',
    icon: Feather,
  },
  {
    title: 'Cohesive Visual & Book-to-Brand Alignment',
    desc: 'Align your book covers, social profiles, launch banners, and promotional graphics so your personal brand looks cohesive everywhere.',
    icon: Sparkles,
  },
  {
    title: 'Multi-Channel Reader & Media Visibility',
    desc: 'Build lasting presence across social media, interviews, book features, and launch campaigns so your name grows alongside every title you publish.',
    icon: Share2,
  },
  {
    title: 'From First Manuscript to Recognized Brand',
    desc: 'After writing and publishing, we help you promote both your book and yourself—turning your publishing milestone into a lasting author brand.',
    icon: TrendingUp,
  },
];

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Write & Refine Your Vision',
    desc: 'Bring your story, research, or expertise to life with structured manuscript readiness.',
  },
  {
    step: '02',
    title: 'Publish Your Dream with Vagmine Books',
    desc: 'Launch in paperback, eBook, or print-on-demand with bookstore-grade quality.',
  },
  {
    step: '03',
    title: 'Promote Your Book & Yourself',
    desc: 'Build authority, reader engagement, and visibility around both your book and your name.',
  },
  {
    step: '04',
    title: 'Stand Tall as a Recognized Brand',
    desc: 'Grow a loyal readership that follows your voice across future releases and platforms.',
  },
];

export function Authorbranding({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  onNavigate,
  onPublishAction,
}: AuthorbrandingProps) {
  const [activeMode, setActiveMode] = useState<BrandFocusMode>(BRAND_FOCUS_MODES[0]);
  const [authorNameInput, setAuthorNameInput] = useState<string>('Your Author Name');
  const [genreInput, setGenreInput] = useState<string>('Fiction, Self-Growth & Thought Leadership');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Author Branding Services | Promote Yourself & Your Book – ${companyName}`;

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
      `Build your personal brand as a published author with ${companyName}. After writing and publishing, promote your book and yourself to stand out as a recognized brand. We publish your dream.`,
    );
    setMeta(
      'keywords',
      `author branding services, personal branding for authors, promote yourself as an author, book marketing and author brand, ${companyName}`,
    );
    setMeta(
      'og:title',
      `Promote Your Self · Author Branding – ${companyName}`,
      true,
    );
    setMeta(
      'og:description',
      `After writing and publishing, promote your book and yourself and establish yourself as a brand with ${companyName}. We Publish Your Dream.`,
      true,
    );

    const schemaId = 'vagmine-author-branding-schema';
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
      name: 'Author Branding Services',
      provider: {
        '@type': 'Organization',
        name: companyName,
        telephone: '+91-8299890048',
      },
      description:
        'Personal branding, author positioning, book promotion, and audience growth services helping authors establish themselves as a recognized brand.',
    });

    return () => {
      document.title = prevTitle;
    };
  }, [companyName]);

  const handlePublishNow = (label: string) => {
    if (onPublishAction) {
      onPublishAction(label);
      return;
    }
    const cleanAuthor = authorNameInput.trim() || 'Author';
    const text = `Hi ${companyName}, I want to build my Author Brand & Publish Now (${label}). Author: ${cleanAuthor} | Focus: ${activeMode.label} | Genre: ${genreInput}. We Publish Your Dream.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      {/* Subtle Spotlight & Aura Motion Styles */}
      <style>{`
        @keyframes spotlightGlow {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.45; }
          50% { transform: scale(1.08) rotate(3deg); opacity: 0.7; }
        }
        @keyframes badgeFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .animate-spotlight-glow {
          animation: spotlightGlow 6s ease-in-out infinite;
        }
        .animate-badge-float {
          animation: badgeFloat 3.4s ease-in-out infinite;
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
            <span className="text-[#E85D04] dark:text-[#FF7300]">Author Branding</span>
          </nav>

          <span className="hidden font-mono text-[11px] font-extrabold text-[#E85D04] sm:inline-block dark:text-[#FFA600]">
            We Publish Your Dream · {companyName}
          </span>
        </div>
      </div>

      {/* Hero Section + Interactive Author Brand Spotlight Card */}
      <section className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 lg:py-20 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
                <Award className="h-3.5 w-3.5" />
                <span>Promote Your Self · Author Branding</span>
              </div>

              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12] dark:text-white">
                Promote Your Book &amp; Yourself —{' '}
                <span className="text-[#E85D04] dark:text-[#FF7300]">
                  Establish Yourself as a Brand
                </span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                After writing and publishing, it’s time to promote your book and yourself and build
                your identity as a recognized brand. Here at{' '}
                <strong className="text-slate-900 dark:text-white">{companyName}</strong>, we
                publish your dream and help your voice reach readers who value your story and
                expertise.
              </p>

              <p className="mt-3.5 text-sm font-extrabold uppercase tracking-wider text-[#E85D04] sm:text-base dark:text-[#FFA600]">
                We Publish Your Dream.
              </p>

              {/* Brand Positioning Mode Selector */}
              <div className="mt-6 flex flex-wrap gap-2">
                {BRAND_FOCUS_MODES.map((mode) => {
                  const active = activeMode.id === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveMode(mode)}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition ${
                        active
                          ? 'border-[#E85D04] bg-[#E85D04] text-white shadow-xs dark:border-[#FF7300] dark:bg-[#FF7300] dark:text-slate-950'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-300'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handlePublishNow('Publish Now · Author Branding')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-7 py-4 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
                >
                  <span>Publish Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate?.('/online-marketing')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-slate-800 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#FF7300] dark:hover:text-[#FFA600]"
                >
                  <Globe2 className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>Explore Online Marketing</span>
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Author Brand Identity Preview Card */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-b from-[#111827] via-[#090D16] to-[#05070C] p-6 text-white shadow-2xl sm:p-8">
                {/* Ambient Spotlight Aura */}
                <div
                  aria-hidden
                  className="animate-spotlight-glow pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#FF7300]/25 blur-3xl"
                />

                <div className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-[#FFA600]" />
                    <span className="font-mono text-xs font-extrabold tracking-wider text-slate-200 uppercase">
                      Author Brand Identity Preview
                    </span>
                  </div>
                  <span className="animate-badge-float rounded-full bg-[#FF7300]/20 px-3 py-0.5 font-mono text-[11px] font-extrabold text-[#FFA600]">
                    {activeMode.impactScore}
                  </span>
                </div>

                {/* Live Author Brand Card */}
                <div className="relative z-10 mt-6 rounded-2xl border border-slate-800 bg-[#0D1322]/90 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FFA600]">
                        {activeMode.label}
                      </span>
                      <h2 className="mt-1 font-serif text-2xl font-black text-white sm:text-3xl">
                        {authorNameInput.trim() || 'Your Author Name'}
                      </h2>
                      <p className="mt-1 text-xs font-semibold text-slate-400">
                        {genreInput.trim() || 'Published Author & Brand'} · {companyName}
                      </p>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FF7300] text-slate-950 shadow-md">
                      <Star className="h-5 w-5 fill-current" />
                    </div>
                  </div>

                  <blockquote className="mt-4 flex items-start gap-2.5 border-l-2 border-[#FF7300] pl-3 text-xs italic leading-relaxed text-slate-300 sm:text-sm">
                    <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#FFA600]" />
                    <span>{activeMode.tagline}</span>
                  </blockquote>

                  <div className="mt-4 rounded-xl bg-slate-950/80 p-3 text-xs">
                    <span className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Core Brand Deliverable:
                    </span>
                    <p className="mt-0.5 font-bold text-emerald-400">{activeMode.deliverable}</p>
                  </div>
                </div>

                {/* Live Inputs to Personalize Brand Card */}
                <div className="relative z-10 mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase text-slate-400">
                      Preview Your Name
                    </label>
                    <input
                      type="text"
                      value={authorNameInput}
                      onChange={(e) => setAuthorNameInput(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-bold text-white outline-none focus:border-[#FF7300]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase text-slate-400">
                      Your Book Niche / Genre
                    </label>
                    <input
                      type="text"
                      value={genreInput}
                      onChange={(e) => setGenreInput(e.target.value)}
                      placeholder="e.g., Fiction, Business, Poetry"
                      className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-bold text-white outline-none focus:border-[#FF7300]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Author Branding Matters After Publishing */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
              Build Your Lasting Legacy
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              After Writing &amp; Publishing, Make Yourself a Recognized Brand
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Great books open doors—and a strong author brand keeps readers coming back for every
              next chapter. {companyName} helps you promote both your book and your personal
              identity with clarity and confidence.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {BRANDING_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-orange-100 bg-[#FFF8F2]/50 p-7 transition hover:-translate-y-0.5 hover:border-[#E85D04]/60 hover:shadow-lg dark:border-slate-800 dark:bg-[#0d1322]"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E85D04] text-white shadow-md shadow-[#E85D04]/20 dark:bg-[#FF7300] dark:text-slate-950">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-xl font-black text-slate-950 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Stage Author Journey + We Publish Your Dream CTA Banner */}
      <section className="border-t border-orange-100 bg-[#FFF8F2]/60 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#060911]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((st) => (
              <div
                key={st.step}
                className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0d1322]"
              >
                <span className="font-mono text-xs font-black text-[#E85D04] dark:text-[#FF7300]">
                  STAGE {st.step}
                </span>
                <h3 className="mt-2 text-base font-black text-slate-950 dark:text-white">
                  {st.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Closing Conversion Banner */}
          <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#E85D04] via-[#F48C06] to-[#C2410C] p-8 text-white shadow-xl sm:p-10 dark:border dark:border-[#FF7300]/30 dark:from-[#1b1006] dark:via-[#261608] dark:to-[#120b05]">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 font-mono text-xs font-bold">
                  <Mic className="h-3.5 w-3.5" />
                  <span>{companyName} · Author Growth Studio</span>
                </div>
                <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                  We Publish Your Dream.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/95 sm:text-base dark:text-slate-300">
                  After writing and publishing, promote your book and yourself so readers know your
                  story and recognize your name everywhere. Start your publishing and author branding
                  journey with {companyName} today.
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-bold text-white/90">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" /> Book Publishing &amp; Promotion
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" /> Personal Brand Positioning
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <button
                  type="button"
                  onClick={() => handlePublishNow('Publish Now · We Publish Your Dream')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-black uppercase tracking-wider text-white shadow-md transition hover:scale-[1.02] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>Publish Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Authorbranding;