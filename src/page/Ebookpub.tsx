import { useEffect } from 'react';
import {
  BookOpen,
  Globe2,
  CheckCircle2,
  ArrowUpRight,
  Smartphone,
  Tablet,
  Layers,
  BadgePercent,
  Sparkles,
  FileCheck2,
  Rocket,
  ShieldCheck,
  ChevronRight,
  Zap,
} from 'lucide-react';

export interface EbookpubProps {
  companyName?: string;
  whatsappNumber?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onPublishAction?: (planName: string) => void;
}

interface EbookShowcaseCard {
  id: string;
  title: string;
  author: string;
  category: string;
  format: 'EPUB 3.0' | 'Fixed Layout' | 'Kindle KPF';
  royalty: string;
  gradient: string;
  accent: string;
}

const EBOOK_COLUMNS: EbookShowcaseCard[][] = [
  // Column 1 (Scrolls Down)
  [
    {
      id: 'eb-1',
      title: 'The AI & Robotics Handbook',
      author: 'Er. Gaurav Tripathi',
      category: 'EdTech & STEM',
      format: 'Fixed Layout',
      royalty: '90% Royalty',
      gradient: 'from-[#0F172A] via-[#1E3A8A] to-[#0284C7]',
      accent: '#38BDF8',
    },
    {
      id: 'eb-2',
      title: 'Silent Echoes of Banaras',
      author: 'Ananya Mishra',
      category: 'Literary Fiction',
      format: 'EPUB 3.0',
      royalty: '90% Royalty',
      gradient: 'from-[#431407] via-[#9A3412] to-[#EA580C]',
      accent: '#FDBA74',
    },
    {
      id: 'eb-3',
      title: 'Zero to Global Author',
      author: 'Vikramaditya Rao',
      category: 'Publishing Guide',
      format: 'Kindle KPF',
      royalty: '90% Royalty',
      gradient: 'from-[#064E3B] via-[#047857] to-[#10B981]',
      accent: '#6EE7B7',
    },
    {
      id: 'eb-4',
      title: 'Flavours of Awadh',
      author: 'Chef Meera Kapoor',
      category: 'Illustrated Cookbook',
      format: 'Fixed Layout',
      royalty: '90% Royalty',
      gradient: 'from-[#701A75] via-[#A21CAF] to-[#EC4899]',
      accent: '#F9A8D4',
    },
  ],
  // Column 2 (Scrolls Up)
  [
    {
      id: 'eb-5',
      title: 'Quantum Mindsets',
      author: 'Dr. Siddharth Sen',
      category: 'Self-Development',
      format: 'EPUB 3.0',
      royalty: '90% Royalty',
      gradient: 'from-[#1E1B4B] via-[#4338CA] to-[#7C3AED]',
      accent: '#C4B5FD',
    },
    {
      id: 'eb-6',
      title: 'Code & Circuits for Kids',
      author: 'NexTech Editorial',
      category: 'K-10 Interactive',
      format: 'Fixed Layout',
      royalty: '90% Royalty',
      gradient: 'from-[#7C2D12] via-[#E85D04] to-[#F59E0B]',
      accent: '#FEF08A',
    },
    {
      id: 'eb-7',
      title: 'Monsoon Chronicles',
      author: 'Rohan Kulkarni',
      category: 'Travel & Memoir',
      format: 'Kindle KPF',
      royalty: '90% Royalty',
      gradient: 'from-[#134E4A] via-[#0F766E] to-[#14B8A6]',
      accent: '#99F6E4',
    },
    {
      id: 'eb-8',
      title: 'The Startup Blueprint',
      author: 'Kabir Malhotra',
      category: 'Business & Finance',
      format: 'EPUB 3.0',
      royalty: '90% Royalty',
      gradient: 'from-[#18181B] via-[#3F3F46] to-[#E85D04]',
      accent: '#FB923C',
    },
  ],
  // Column 3 (Scrolls Down)
  [
    {
      id: 'eb-9',
      title: 'Sacred Verses & Wisdom',
      author: 'Harpreet Singh',
      category: 'Spirituality',
      format: 'EPUB 3.0',
      royalty: '90% Royalty',
      gradient: 'from-[#78350F] via-[#B45309] to-[#F59E0B]',
      accent: '#FDE68A',
    },
    {
      id: 'eb-10',
      title: 'Digital Bharat 2030',
      author: 'Nandini Verma',
      category: 'Economics & Policy',
      format: 'Kindle KPF',
      royalty: '90% Royalty',
      gradient: 'from-[#0C4A6E] via-[#0369A1] to-[#38BDF8]',
      accent: '#BAE6FD',
    },
    {
      id: 'eb-11',
      title: 'Starlight Academy',
      author: 'Aarav N. Sharma',
      category: 'Children’s Picture Book',
      format: 'Fixed Layout',
      royalty: '90% Royalty',
      gradient: 'from-[#3B0764] via-[#6B21A8] to-[#DB2777]',
      accent: '#F5D0FE',
    },
    {
      id: 'eb-12',
      title: 'Shadows Over Shimla',
      author: 'Devika Chauhan',
      category: 'Mystery Thriller',
      format: 'EPUB 3.0',
      royalty: '90% Royalty',
      gradient: 'from-[#090D16] via-[#7F1D1D] to-[#DC2626]',
      accent: '#FCA5A5',
    },
  ],
  // Column 4 (Scrolls Up)
  [
    {
      id: 'eb-13',
      title: 'Ayurveda for Modern Life',
      author: 'Dr. Kavita Joshi',
      category: 'Health & Wellness',
      format: 'EPUB 3.0',
      royalty: '90% Royalty',
      gradient: 'from-[#14532D] via-[#15803D] to-[#4ADE80]',
      accent: '#BBF7D0',
    },
    {
      id: 'eb-14',
      title: 'Art of Visual Storytelling',
      author: 'Studio Vagmine',
      category: 'Design & Photography',
      format: 'Fixed Layout',
      royalty: '90% Royalty',
      gradient: 'from-[#1E293B] via-[#334155] to-[#F97316]',
      accent: '#FED7AA',
    },
    {
      id: 'eb-15',
      title: 'Beyond the Horizon',
      author: 'Samarth Dubey',
      category: 'Sci-Fi Adventure',
      format: 'Kindle KPF',
      royalty: '90% Royalty',
      gradient: 'from-[#172554] via-[#1D4ED8] to-[#6366F1]',
      accent: '#C7D2FE',
    },
    {
      id: 'eb-16',
      title: 'Poems of the Ganges',
      author: 'Pratibha Tiwari',
      category: 'Poetry Collection',
      format: 'EPUB 3.0',
      royalty: '90% Royalty',
      gradient: 'from-[#4C0519] via-[#9F1239] to-[#F43F5E]',
      accent: '#FECDD3',
    },
  ],
];

const CORE_PILLARS = [
  {
    title: 'High Quality eBook File Conversion',
    description:
      'Flawless conversion from MS Word (.docx), InDesign, or PDF into validated EPUB 3.0 and Kindle KPF files—complete with clickable Table of Contents, active hyperlinks, embedded fonts, and zero formatting glitches.',
    icon: FileCheck2,
  },
  {
    title: 'Fixed Layout eBooks',
    description:
      'Ideal for children’s illustrated books, cookbooks, textbooks, comics, and photography editions where exact page geometry, multi-column grids, and full-bleed visuals must stay locked across tablets and e-readers.',
    icon: Layers,
  },
  {
    title: 'We Take No Commission',
    description:
      'Keep full creative ownership and transparency. Our streamlined self-publishing model charges zero hidden platform commissions so your hard-earned sales revenue goes directly to you.',
    icon: ShieldCheck,
  },
  {
    title: 'Sell Direct and Earn More (Up to 90% Royalty)',
    description:
      'Distribute simultaneously across Amazon Kindle, Apple Books, Google Play Books, Kobo, Barnes & Noble, and direct author storefronts—maximizing net earnings up to 90% royalty.',
    icon: BadgePercent,
  },
];

const GLOBAL_STORES = [
  'Amazon Kindle Direct',
  'Apple Books',
  'Google Play Books',
  'Rakuten Kobo',
  'Barnes & Noble Press',
  'Scribd & OverDrive',
];

export function Ebookpub({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  onNavigate,
  onPublishAction,
}: EbookpubProps) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `eBook Publisher in India | Global eBook Publishing & Conversion – ${companyName}`;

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
      `Publish your book in eBook version with India's fastest-growing self eBook publishing company, ${companyName}. High-quality EPUB & Fixed Layout conversion, custom cover design, global distribution & up to 90% royalty.`,
    );
    setMeta(
      'keywords',
      `eBook publisher in India, self eBook publishing India, EPUB conversion service, fixed layout eBooks, publish eBook on Amazon Kindle India, ${companyName}`,
    );
    setMeta(
      'og:title',
      `eBook Publisher in India | Up to 90% Royalty & Global Distribution – ${companyName}`,
      true,
    );
    setMeta(
      'og:description',
      `Fastest turnaround rates in eBook publishing. We create, design, convert, and distribute your eBook globally with zero commission.`,
      true,
    );

    const schemaId = 'vagmine-ebook-publishing-schema';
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
      name: `eBook Publishing & Conversion Services in India`,
      provider: {
        '@type': 'Organization',
        name: companyName,
        areaServed: 'IN',
      },
      description:
        'End-to-end eBook creation, custom cover design, EPUB 3.0 and fixed-layout conversion, and worldwide digital distribution with up to 90% author royalty.',
    });

    return () => {
      document.title = prevTitle;
    };
  }, [companyName]);

  const handleTriggerPublish = (label: string) => {
    if (onPublishAction) {
      onPublishAction(label);
      return;
    }
    const text = `Hi ${companyName}, I want to publish my eBook (${label}). Please share conversion & global distribution details.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      {/* Inline Keyframe Styles for 4-Row Vertical Alternating Sliders */}
      <style>{`
        @keyframes ebookScrollDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0%); }
        }
        @keyframes ebookScrollUp {
          0% { transform: translateY(0%); }
          100% { transform: translateY(-50%); }
        }
        .animate-ebook-down {
          animation: ebookScrollDown 26s linear infinite;
        }
        .animate-ebook-up {
          animation: ebookScrollUp 26s linear infinite;
        }
        .ebook-marquee-group:hover .animate-ebook-down,
        .ebook-marquee-group:hover .animate-ebook-up {
          animation-play-state: paused;
        }
      `}</style>

      {/* Breadcrumb Strip */}
      <div className="border-b border-orange-100/80 bg-[#FFF8F2]/80 dark:border-slate-800/80 dark:bg-[#0d1322]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs font-bold text-slate-600 sm:px-6 lg:px-8 dark:text-slate-400">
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
          <span className="text-[#E85D04] dark:text-[#FF7300]">eBook Publishing</span>
        </div>
      </div>

      {/* Hero Section + 4-Column Up/Down Animated eBook Wall */}
      <section className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 lg:py-20 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Content Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
                <Rocket className="h-3.5 w-3.5" />
                <span>eBook Publisher in India</span>
              </div>

              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12] dark:text-white">
                Publish Your Book in{' '}
                <span className="text-[#E85D04] dark:text-[#FF7300]">eBook Version</span> with
                India’s Fastest-Growing Self eBook Publishing Company
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                Experience high-quality conversions with one of the fastest{' '}
                <strong className="text-slate-900 dark:text-white">
                  TAR (Turnaround Rates)
                </strong>{' '}
                in the book publishing field. At{' '}
                <strong className="text-slate-900 dark:text-white">{companyName}</strong>, we
                create, design, publish, and sell worldwide—making global eBook distribution effortless
                while giving you a unique custom cover, pristine formatting, and{' '}
                <span className="font-extrabold text-[#E85D04] dark:text-[#FFA600]">
                  up to 90% royalty
                </span>{' '}
                on every sale.
              </p>

              {/* Key Trust Badges */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-orange-100 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-[#0d1322]">
                  <p className="font-mono text-xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    Up to 90%
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-slate-600 dark:text-slate-400">
                    Author Royalty
                  </p>
                </div>
                <div className="rounded-2xl border border-orange-100 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-[#0d1322]">
                  <p className="font-mono text-xl font-black text-slate-950 dark:text-white">
                    0% Cut
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-slate-600 dark:text-slate-400">
                    We Take No Commission
                  </p>
                </div>
                <div className="col-span-2 rounded-2xl border border-orange-100 bg-white p-3.5 shadow-xs sm:col-span-1 dark:border-slate-800 dark:bg-[#0d1322]">
                  <p className="font-mono text-xl font-black text-emerald-600 dark:text-emerald-400">
                    48–72 Hrs
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-slate-600 dark:text-slate-400">
                    Fastest TAR Conversion
                  </p>
                </div>
              </div>

              {/* Primary CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handleTriggerPublish('Publish My eBook Now')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-7 py-4 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
                >
                  <span>Publish Your eBook NOW</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate?.('/cover-design')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-slate-800 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#FF7300] dark:hover:text-[#FFA600]"
                >
                  <Sparkles className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>Explore Cover Designs</span>
                </button>
              </div>
            </div>

            {/* Right Column: 4-Row/Column Alternating Up-to-Down & Down-to-Up eBook Slider */}
            <div className="lg:col-span-6">
              <div className="ebook-marquee-group relative h-[520px] overflow-hidden rounded-3xl border border-orange-200/80 bg-slate-950 p-3 shadow-2xl sm:h-[560px] sm:p-4 dark:border-slate-800">
                {/* Top & Bottom Smooth Fade Masks */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-16 bg-gradient-to-b from-slate-950 via-slate-950/75 to-transparent"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent"
                />

                {/* 4 Vertical Lanes: Col 1 (Down), Col 2 (Up), Col 3 (Down), Col 4 (Up) */}
                <div className="grid h-full grid-cols-2 gap-3 sm:grid-cols-4">
                  {EBOOK_COLUMNS.map((column, colIndex) => {
                    const isDown = colIndex % 2 === 0;
                    const loopedCards = [...column, ...column];
                    return (
                      <div key={`col-${colIndex}`} className="relative h-full overflow-hidden">
                        <div
                          className={`flex flex-col gap-3 ${
                            isDown ? 'animate-ebook-down' : 'animate-ebook-up'
                          }`}
                        >
                          {loopedCards.map((book, idx) => (
                            <div
                              key={`${book.id}-${idx}`}
                              onClick={() => handleTriggerPublish(`Similar to "${book.title}"`)}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  handleTriggerPublish(`Similar to "${book.title}"`);
                                }
                              }}
                              className={`group/card relative flex h-56 shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br ${book.gradient} p-3 text-white shadow-lg ring-1 ring-white/15 transition-transform duration-300 hover:scale-[1.03]`}
                            >
                              {/* Book Spine Highlight */}
                              <div
                                aria-hidden
                                className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/45 via-white/20 to-transparent"
                              />

                              <div className="relative z-10 flex items-center justify-between gap-1">
                                <span
                                  style={{ color: book.accent }}
                                  className="truncate font-mono text-[8px] font-extrabold uppercase tracking-wider"
                                >
                                  {book.format}
                                </span>
                                <span className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[7px] font-bold text-emerald-300">
                                  90%
                                </span>
                              </div>

                              <div className="relative z-10 my-auto py-1.5">
                                <p className="font-serif text-xs font-black leading-snug text-white drop-shadow-xs">
                                  {book.title}
                                </p>
                                <div
                                  style={{ backgroundColor: book.accent }}
                                  className="mt-1.5 h-0.5 w-6 rounded-full"
                                />
                                <p className="mt-1 text-[9px] font-medium text-white/75">
                                  {book.category}
                                </p>
                              </div>

                              <div className="relative z-10 border-t border-white/15 pt-1.5">
                                <p
                                  style={{ color: book.accent }}
                                  className="truncate text-[9px] font-extrabold uppercase tracking-wide"
                                >
                                  {book.author}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Discovered Section - 4 Core Pillars */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
              Global eBook Distribution Made Easy
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Get Discovered with {companyName}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              From bespoke cover design and precision EPUB/Kindle file conversion to worldwide
              storefront placement, everything is engineered to help readers find and buy your book
              across every device.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-orange-100 bg-[#FFF8F2]/50 p-7 transition hover:-translate-y-0.5 hover:border-[#E85D04]/60 hover:shadow-lg dark:border-slate-800 dark:bg-[#0d1322]"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E85D04] text-white shadow-md shadow-[#E85D04]/20 dark:bg-[#FF7300] dark:text-slate-950">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-xl font-black text-slate-950 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Multi-Device Compatibility & Global Storefronts */}
      <section className="border-t border-orange-100 bg-[#FFF8F2]/60 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#060911]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
                Worldwide Retail Reach
              </span>
              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-4xl dark:text-white">
                Sell Globally on Leading eBook Platforms & Earn Direct
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                Whether your readers prefer Kindle Paperwhite, Apple iPad, Android smartphones, or
                desktop e-readers, our validated reflowable and fixed-layout builds adapt cleanly to
                every screen size—with DRM protection, ISBN assignment, and real-time sales tracking.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {GLOBAL_STORES.map((store) => (
                  <span
                    key={store}
                    className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-extrabold text-slate-800 shadow-2xs dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-200"
                  >
                    <Globe2 className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
                    {store}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-orange-200/80 bg-white p-7 shadow-xl sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <Zap className="h-5 w-5 text-[#E85D04] dark:text-[#FF7300]" />
                    <h3 className="text-lg font-black text-slate-950 dark:text-white">
                      Complete eBook Launch Deliverables
                    </h3>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                    Fast TAR
                  </span>
                </div>

                <ul className="mt-5 space-y-3.5 text-sm text-slate-700 dark:text-slate-300">
                  {[
                    'Custom High-Resolution eBook Cover Design Tailored to Your Genre',
                    'Reflowable EPUB 3.0 + Kindle KPF Conversion (Plus Fixed-Layout Option)',
                    'Interactive Hyperlinked Table of Contents, Footnotes & Chapter Navigation',
                    'Worldwide Distribution Across 150+ Countries & Global Stores',
                    'Zero Commission Policy — Retain Up to 90% Net Sales Royalty',
                    'Dedicated Author Dashboard & Direct Sales Payout Setup',
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D04] dark:text-[#FF7300]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <div className="flex items-center gap-3 text-xs font-bold text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Smartphone className="h-4 w-4 text-[#E85D04]" /> Mobile
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Tablet className="h-4 w-4 text-[#E85D04]" /> Tablet
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-4 w-4 text-[#E85D04]" /> Kindle
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTriggerPublish('Complete eBook Publishing Package')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                  >
                    <span>Publish Your eBook NOW</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Ebookpub;