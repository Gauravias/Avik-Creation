import { useState, useEffect } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Eye,
  X,
  ArrowUpRight,
  Layers,
  Palette,
  Award,
  Zap,
  BookOpen,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';

export interface CoverDesignProps {
  whatsappNumber?: string;
}

interface DemoBookCover {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  genre: string;
  badge: string;
  dir?: 'ltr' | 'rtl';
  bgGradient: string;
  spineColor: string;
  accentColor: string;
  textColor: string;
  motif: 'serenity' | 'keys' | 'screen' | 'persian' | 'nature' | 'dino' | 'dream' | 'mantra' | 'victory';
}

const DEMO_COVERS: DemoBookCover[] = [
  {
    id: 'shortcut-to-serenity',
    title: 'Shortcut to Serenity',
    subtitle: 'Quiet the Noise & Reclaim Inner Stillness',
    author: 'Aarav N. Sharma',
    genre: 'Mindfulness & Self-Help',
    badge: 'Bestseller Edition',
    bgGradient: 'from-[#0B3948] via-[#1B6B7A] to-[#D9EDE8]',
    spineColor: '#072630',
    accentColor: '#F4A261',
    textColor: '#FFFFFF',
    motif: 'serenity',
  },
  {
    id: '13-keys-to-power',
    title: '13 Keys to Unlock Your Power',
    subtitle: 'Master Mindset, Discipline & Unstoppable Focus',
    author: 'Vikramaditya Rao',
    genre: 'Personal Transformation',
    badge: 'Foil Gold Finish',
    bgGradient: 'from-[#0F0C1D] via-[#241942] to-[#120E24]',
    spineColor: '#080610',
    accentColor: '#F59E0B',
    textColor: '#FEF3C7',
    motif: 'keys',
  },
  {
    id: 'paper-to-screen',
    title: 'Paper to Screen',
    subtitle: 'Adapting Modern Manuscripts for Global Cinema & OTT',
    author: 'Rohan Malhotra',
    genre: 'Media & Filmmaking',
    badge: 'Editorial Choice',
    bgGradient: 'from-[#18181B] via-[#27272A] to-[#E85D04]',
    spineColor: '#09090B',
    accentColor: '#FF7300',
    textColor: '#FFFFFF',
    motif: 'screen',
  },
  {
    id: 'kaghaz-be-safhe',
    title: 'کاغذ به صفحه نمایش',
    subtitle: 'راهنمای جامع تبدیل داستان‌های مکتوب به آثار سینمایی',
    author: 'دکتر داریوش کاظمی',
    genre: 'Persian Literary & Cinema',
    badge: 'RTL Typography',
    dir: 'rtl',
    bgGradient: 'from-[#1E1B4B] via-[#312E81] to-[#991B1B]',
    spineColor: '#110F2E',
    accentColor: '#FBBF24',
    textColor: '#FFFBEB',
    motif: 'persian',
  },
  {
    id: 'touch-of-environment',
    title: 'The Touch of the Environment',
    subtitle: 'Healing Ecosystems & Sustainable Living in the 21st Century',
    author: 'Dr. Meera Krishnan',
    genre: 'Ecology & Nature',
    badge: 'Matte Velvet Cover',
    bgGradient: 'from-[#064E3B] via-[#047857] to-[#A7F3D0]',
    spineColor: '#022C22',
    accentColor: '#FDE047',
    textColor: '#FFFFFF',
    motif: 'nature',
  },
  {
    id: 'dinotopia',
    title: 'Dinotopia',
    subtitle: 'Chronicles of the Lost Valley Beyond Time',
    author: 'Kabir Sen Gupta',
    genre: 'Sci-Fi & Adventure',
    badge: 'Illustrated Collector',
    bgGradient: 'from-[#431407] via-[#9A3412] to-[#F59E0B]',
    spineColor: '#270B03',
    accentColor: '#FEF08A',
    textColor: '#FFF7ED',
    motif: 'dino',
  },
  {
    id: 'dreamland',
    title: 'Dreamland',
    subtitle: 'Where Midnight Memories & Starlight Collide',
    author: 'Ananya Verma',
    genre: 'Contemporary Fiction',
    badge: 'Spot-UV Gloss',
    bgGradient: 'from-[#1E1035] via-[#5B21B6] to-[#EC4899]',
    spineColor: '#11081F',
    accentColor: '#F9A8D4',
    textColor: '#FFFFFF',
    motif: 'dream',
  },
  {
    id: 'mool-mantra',
    title: 'Mool Mantra',
    subtitle: 'Timeless Wisdom of Oneness, Truth & Fearless Spirit',
    author: 'Giani Harpreet Singh',
    genre: 'Spirituality & Philosophy',
    badge: 'Sacred Heritage',
    bgGradient: 'from-[#7C2D12] via-[#C2410C] to-[#F59E0B]',
    spineColor: '#431407',
    accentColor: '#FEF3C7',
    textColor: '#FFFBEB',
    motif: 'mantra',
  },
  {
    id: 'vitiated-victory',
    title: 'Vitiated Victory',
    subtitle: 'Power, Betrayal & The Price of a Hollow Crown',
    author: 'Siddharth Deshmukh',
    genre: 'Political Thriller',
    badge: 'Hardcover Jacket',
    bgGradient: 'from-[#090D16] via-[#450A0A] to-[#991B1B]',
    spineColor: '#030508',
    accentColor: '#EF4444',
    textColor: '#F8FAFC',
    motif: 'victory',
  },
];

const WHY_CHOOSE_FEATURES = [
  {
    title: 'Customized Designs',
    desc: 'We believe in the power of uniqueness. Our designers work closely with you to understand your vision, genre, and target audience—creating bespoke book covers that capture readers’ interest.',
    icon: Palette,
  },
  {
    title: 'Eye-Catching Visuals',
    desc: 'A book cover serves as your #1 sales tool. We skillfully blend color psychology, custom typography, imagery, and layout to make a bold impact in both print and digital thumbnails.',
    icon: Sparkles,
  },
  {
    title: 'Professionalism and Expertise',
    desc: 'With years of publishing industry experience, our creative team pairs technical print-bleed precision with modern cover trends tailored to your exact genre.',
    icon: Award,
  },
  {
    title: 'Brand Consistency',
    desc: 'Planning a trilogy, academic series, or multi-book imprint? We align spine grids, typography systems, and visual motifs so every volume looks unmistakably cohesive.',
    icon: Layers,
  },
  {
    title: 'Quick Turnaround',
    desc: 'Streamlined concept-to-final-file milestones ensure your print-ready PDF and high-res eBook cover arrive on schedule without ever compromising craftsmanship.',
    icon: Zap,
  },
  {
    title: 'Print and Digital Compatibility',
    desc: 'Every cover package is delivered in CMYK 300-DPI wraparound print specs (Amazon KDP, IngramSpark, offset press) alongside crisp RGB eBook formats.',
    icon: ShieldCheck,
  },
];

function CoverArtwork({ cover, large = false }: { cover: DemoBookCover; large?: boolean }) {
  return (
    <div
      dir={cover.dir || 'ltr'}
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${cover.bgGradient} p-5 select-none ${
        large ? 'sm:p-8' : 'p-4'
      }`}
    >
      {/* Realistic Book Spine Hinge & Lighting Overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-black/45 via-white/15 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(255,255,255,0.22),transparent_55%)]"
      />

      {/* Custom SVG Vector Motif per Genre */}
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-30">
        {cover.motif === 'serenity' && (
          <svg viewBox="0 0 200 200" className="h-44 w-44">
            <circle cx="100" cy="100" r="78" fill="none" stroke="#F4A261" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="100" cy="100" r="54" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
            <path d="M20 132 Q60 112 100 132 T180 132" fill="none" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M20 146 Q60 126 100 146 T180 146" fill="none" stroke="#F4A261" strokeWidth="1.5" />
          </svg>
        )}
        {cover.motif === 'keys' && (
          <svg viewBox="0 0 200 200" className="h-48 w-48">
            <polygon points="100,16 174,100 100,184 26,100" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
            <circle cx="100" cy="76" r="22" fill="none" stroke="#FDE68A" strokeWidth="2.5" />
            <line x1="100" y1="98" x2="100" y2="154" stroke="#FDE68A" strokeWidth="3" />
            <line x1="100" y1="132" x2="116" y2="132" stroke="#FDE68A" strokeWidth="3" />
            <line x1="100" y1="146" x2="112" y2="146" stroke="#FDE68A" strokeWidth="3" />
          </svg>
        )}
        {cover.motif === 'screen' && (
          <svg viewBox="0 0 200 200" className="h-48 w-48">
            <rect x="34" y="42" width="132" height="116" rx="8" fill="none" stroke="#FF7300" strokeWidth="2" />
            <line x1="34" y1="68" x2="166" y2="68" stroke="#FFFFFF" strokeWidth="1.5" />
            <polygon points="90,94 90,130 122,112" fill="#FF7300" />
          </svg>
        )}
        {cover.motif === 'persian' && (
          <svg viewBox="0 0 200 200" className="h-48 w-48">
            <circle cx="100" cy="100" r="74" fill="none" stroke="#FBBF24" strokeWidth="2" />
            <rect x="48" y="48" width="104" height="104" transform="rotate(45 100 100)" fill="none" stroke="#FDE68A" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="32" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        )}
        {cover.motif === 'nature' && (
          <svg viewBox="0 0 200 200" className="h-48 w-48">
            <path d="M100 28 C148 54 156 122 100 172 C44 122 52 54 100 28 Z" fill="none" stroke="#FDE047" strokeWidth="2" />
            <line x1="100" y1="36" x2="100" y2="168" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M100 84 L128 66 M100 112 L72 92 M100 134 L126 116" stroke="#FFFFFF" strokeWidth="1.4" />
          </svg>
        )}
        {cover.motif === 'dino' && (
          <svg viewBox="0 0 200 200" className="h-48 w-48">
            <circle cx="100" cy="100" r="72" fill="none" stroke="#FEF08A" strokeWidth="2" />
            <path d="M35 148 L75 78 L108 118 L138 66 L172 148 Z" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
        )}
        {cover.motif === 'dream' && (
          <svg viewBox="0 0 200 200" className="h-48 w-48">
            <path d="M122 44 A54 54 0 1 0 156 134 A42 42 0 1 1 122 44 Z" fill="none" stroke="#F9A8D4" strokeWidth="2.2" />
            <circle cx="64" cy="64" r="3" fill="#FFFFFF" />
            <circle cx="144" cy="68" r="2.5" fill="#F9A8D4" />
            <circle cx="136" cy="148" r="3" fill="#FFFFFF" />
          </svg>
        )}
        {cover.motif === 'mantra' && (
          <svg viewBox="0 0 200 200" className="h-48 w-48">
            <circle cx="100" cy="100" r="76" fill="none" stroke="#FEF3C7" strokeWidth="1.8" />
            <circle cx="100" cy="100" r="56" fill="none" stroke="#FDE68A" strokeWidth="1.4" strokeDasharray="6 4" />
            <circle cx="100" cy="100" r="24" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
        )}
        {cover.motif === 'victory' && (
          <svg viewBox="0 0 200 200" className="h-48 w-48">
            <path d="M48 134 L62 72 L100 102 L138 72 L152 134 Z" fill="none" stroke="#EF4444" strokeWidth="2.4" />
            <line x1="44" y1="146" x2="156" y2="146" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
        )}
      </div>

      {/* Top Genre & Imprint Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/20 pb-2">
        <span
          style={{ color: cover.accentColor }}
          className="font-mono text-[9px] font-extrabold uppercase tracking-[0.18em]"
        >
          {cover.genre}
        </span>
        <span className="rounded-full bg-black/30 px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-white/90 backdrop-blur-xs">
          Vagmine Press
        </span>
      </div>

      {/* Center Book Title & Subtitle */}
      <div className="relative z-10 my-auto py-3">
        <h3
          style={{ color: cover.textColor }}
          className={`font-serif font-black tracking-tight drop-shadow-sm ${
            large ? 'text-2xl leading-tight sm:text-3xl' : 'text-lg leading-snug sm:text-xl'
          }`}
        >
          {cover.title}
        </h3>
        <div
          style={{ backgroundColor: cover.accentColor }}
          className="my-2.5 h-0.5 w-10 rounded-full"
        />
        <p
          className={`font-medium text-white/85 ${
            large ? 'text-xs sm:text-sm' : 'line-clamp-2 text-[11px] leading-relaxed'
          }`}
        >
          {cover.subtitle}
        </p>
      </div>

      {/* Bottom Author Plate */}
      <div className="relative z-10 border-t border-white/20 pt-2.5">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/65">
          Written By
        </p>
        <p
          style={{ color: cover.accentColor }}
          className="mt-0.5 text-xs font-extrabold tracking-wide uppercase"
        >
          {cover.author}
        </p>
      </div>
    </div>
  );
}

export function CoverDesign({ whatsappNumber = '918299890048' }: CoverDesignProps) {
  const [selectedCover, setSelectedCover] = useState<DemoBookCover | null>(null);
  const [activeGenreFilter, setActiveGenreFilter] = useState<string>('All');

  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      'Book Cover Design Services | Custom Print & eBook Covers – Vagmine Books';

    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let tag = document.querySelector(selector) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement('meta');
        if (isProperty) tag.setAttribute('property', name);
        else tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMetaTag(
      'description',
      'Hire professional book cover designers at Vagmine Books. Custom paperback, hardcover, and eBook cover design starting at $99 with print-ready CMYK files and high-converting visuals.',
    );
    setMetaTag(
      'keywords',
      'book cover design services, custom book cover designer, eBook cover design, paperback cover design, Amazon KDP book cover, Vagmine Books cover portfolio',
    );
    setMetaTag(
      'og:title',
      'Professional Book Cover Design Services ($99 Print + eBook) | Vagmine Books',
      true,
    );
    setMetaTag(
      'og:description',
      'Explore high-resolution custom book cover designs across fiction, self-help, spiritual, academic, and multilingual genres.',
      true,
    );

    const schemaId = 'vagmine-cover-design-schema';
    let schemaScript = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = schemaId;
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Professional Book Cover Design Services',
      provider: {
        '@type': 'Organization',
        name: 'Vagmine Books',
      },
      description:
        'Custom print and eBook cover design services across fiction, non-fiction, academic, spiritual, and children genres.',
      offers: {
        '@type': 'Offer',
        price: '99',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
    });

    return () => {
      document.title = prevTitle;
    };
  }, []);

  const openWhatsAppQuote = (subject: string) => {
    const text = `Hi Vagmine Books, I'm interested in Professional Book Cover Design Services (${subject}). Please share design concepts & timeline.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const filterCategories = ['All', 'Fiction & Sci-Fi', 'Self-Help & Spiritual', 'Media & Nature'];

  const filteredCovers = DEMO_COVERS.filter((item) => {
    if (activeGenreFilter === 'All') return true;
    if (activeGenreFilter === 'Fiction & Sci-Fi') {
      return ['dino', 'dream', 'victory'].includes(item.motif);
    }
    if (activeGenreFilter === 'Self-Help & Spiritual') {
      return ['serenity', 'keys', 'mantra'].includes(item.motif);
    }
    return ['screen', 'persian', 'nature'].includes(item.motif);
  });

  return (
    <main className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-14 sm:py-20 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Book Cover Design Services</span>
              </div>

              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12] dark:text-white">
                A Good Book Cover Design Is the{' '}
                <span className="text-[#E85D04] dark:text-[#FF7300]">Best Sales Tool</span> for
                Your Book
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                A book cover crafted by a professional book cover designer instantly and
                attractively conveys the essence of what your book is about. Our knowledgeable and
                skilled team brings years of book cover design experience across every genre—from
                freshly baked cookbooks that pop on retail shelves to bold novels and academic
                editions that command reader trust.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openWhatsAppQuote('$99 Print + eBook Cover Package')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
                >
                  <span>Order Custom Cover · $99</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href="#cover-portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#FF7300] dark:hover:text-[#FFA600]"
                >
                  <Eye className="h-4 w-4" />
                  <span>Explore 9 Demo Covers</span>
                </a>
              </div>
            </div>

            {/* Pricing & Deliverable Highlight Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-orange-200/90 bg-white p-6 shadow-xl shadow-orange-500/10 sm:p-8 dark:border-slate-800 dark:bg-[#0d1322] dark:shadow-black/50">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-xs font-extrabold uppercase text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                    Complete Author Package
                  </span>
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    ● Print + Digital Ready
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  Professional Book Cover Design
                </h2>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-4xl font-black text-[#E85D04] sm:text-5xl dark:text-[#FF7300]">
                    $99
                  </span>
                  <span className="text-sm font-bold text-slate-500 dark:text-slate-400">
                    (Includes eBook Cover Design)
                  </span>
                </div>

                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  {[
                    'Custom Front, Spine & Back Cover Print Layout (300 DPI CMYK)',
                    'High-Resolution Kindle, Apple Books & EPUB eBook Cover',
                    'Amazon KDP, IngramSpark & Offset Press Bleed Compliance',
                    'Commercial Stock Licensing & Bespoke Typography Styling',
                    '3D Promotional Book Mockups for Social Media Launch',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D04] dark:text-[#FF7300]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => openWhatsAppQuote('Custom Cover Consultation')}
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#E85D04] dark:bg-slate-800 dark:hover:bg-[#FF7300] dark:hover:text-slate-950"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Discuss Your Book Cover Concept</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Book Cover Portfolio Showcase */}
      <section id="cover-portfolio" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
                Curated Genre Showcase
              </span>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                Custom Book Cover Design Portfolio
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
                Click <strong className="text-slate-900 dark:text-white">See in High Resolution</strong> on any title below to inspect typography, spine contrast, and genre composition.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {filterCategories.map((cat) => {
                const active = activeGenreFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveGenreFilter(cat)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'bg-[#E85D04] text-white shadow-sm dark:bg-[#FF7300] dark:text-slate-950'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Book Jacket Grid */}
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCovers.map((cover) => (
              <article
                key={cover.id}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-[#FFF8F2]/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E85D04]/60 hover:shadow-xl dark:border-slate-800 dark:bg-[#0d1322]/90 dark:hover:border-[#FF7300]/50"
              >
                {/* 3D Book Jacket Stage */}
                <div className="relative mx-auto flex w-full items-center justify-center py-4">
                  <div className="relative h-80 w-56 overflow-hidden rounded-r-xl rounded-l-sm shadow-[14px_18px_32px_-8px_rgba(15,23,42,0.45)] ring-1 ring-black/15 transition-transform duration-300 group-hover:scale-[1.03] dark:shadow-[14px_18px_35px_-6px_rgba(0,0,0,0.85)]">
                    <CoverArtwork cover={cover} />
                  </div>
                </div>

                {/* Title & High-Res Trigger */}
                <div className="mt-4 border-t border-slate-200/80 pt-4 text-center dark:border-slate-800">
                  <span className="inline-block rounded-full bg-orange-100/80 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#E85D04] dark:bg-slate-800 dark:text-[#FFA600]">
                    {cover.badge}
                  </span>

                  <h3
                    dir={cover.dir || 'ltr'}
                    className="mt-2 text-lg font-black text-slate-950 dark:text-white"
                  >
                    {cover.title}
                  </h3>

                  <button
                    type="button"
                    onClick={() => setSelectedCover(cover)}
                    className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E85D04]/40 bg-white px-4 py-2 text-xs font-extrabold text-[#E85D04] transition hover:bg-[#E85D04] hover:text-white dark:border-[#FF7300]/40 dark:bg-slate-900 dark:text-[#FFA600] dark:hover:bg-[#FF7300] dark:hover:text-slate-950"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>See in High Resolution</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Narrative & Why Choose Section */}
      <section className="border-t border-orange-100 bg-[#FFF8F2]/60 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#060911]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
              Professional Book Cover Design Services
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Why Choose Our Book Cover Design Services?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Are you an author or a publisher in need of high-quality book cover design services?
              Our experienced team of creative designers specializes in crafting captivating book
              covers that leave a lasting impression—helping your title stand out on physical
              bookstore shelves and online marketplaces alike.
            </p>
          </div>

          {/* 6 Feature Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_FEATURES.map((feat) => {
              const IconComp = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-orange-100 bg-white p-6 shadow-xs transition hover:border-[#E85D04]/50 dark:border-slate-800 dark:bg-[#0d1322]"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                    <IconComp className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-slate-950 dark:text-white">
                    {feat.title}:
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Closing Conversion Banner */}
          <div className="mt-14 rounded-3xl bg-gradient-to-r from-[#E85D04] via-[#F48C06] to-[#E85D04] p-8 text-white shadow-xl sm:p-10 dark:border dark:border-[#FF7300]/30 dark:from-[#1b1006] dark:via-[#261608] dark:to-[#120b05]">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h3 className="text-2xl font-black sm:text-3xl">
                  Don’t Settle for a Generic Cover—Let Our Designers Bring Your Vision to Life
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base dark:text-slate-300">
                  Investing in a professionally designed book cover is a crucial step toward
                  capturing readers’ attention and boosting book sales. Contact Vagmine Books today
                  to discuss your book cover design needs and embark on a journey toward a visually
                  stunning and impactful release.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <button
                  type="button"
                  onClick={() => openWhatsAppQuote('Start My Book Cover Design')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:scale-[1.02] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>Contact Us Today</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Resolution Cover Lightbox Modal */}
      {selectedCover && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCover.title}
          onClick={() => setSelectedCover(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl md:grid-cols-12 dark:border-slate-800 dark:bg-[#0d1322]"
          >
            <button
              type="button"
              aria-label="Close high-resolution preview"
              onClick={() => setSelectedCover(null)}
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-900/80 text-white transition hover:bg-[#E85D04]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-center bg-slate-100 p-6 md:col-span-6 dark:bg-[#060911]">
              <div className="h-[420px] w-[280px] overflow-hidden rounded-r-xl rounded-l-sm shadow-2xl ring-1 ring-black/20">
                <CoverArtwork cover={selectedCover} large />
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
              <div>
                <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-xs font-extrabold text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                  {selectedCover.genre}
                </span>
                <h3
                  dir={selectedCover.dir || 'ltr'}
                  className="mt-3 text-2xl font-black text-slate-950 dark:text-white"
                >
                  {selectedCover.title}
                </h3>
                <p
                  dir={selectedCover.dir || 'ltr'}
                  className="mt-2 text-sm text-slate-600 dark:text-slate-300"
                >
                  {selectedCover.subtitle}
                </p>

                <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                  <div className="flex justify-between">
                    <dt className="font-semibold text-slate-500">Finish Spec:</dt>
                    <dd className="font-bold text-slate-900 dark:text-white">
                      {selectedCover.badge}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-semibold text-slate-500">Deliverables:</dt>
                    <dd className="font-bold text-slate-900 dark:text-white">
                      Print Wrap (300 DPI) + eBook
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-semibold text-slate-500">Package Rate:</dt>
                    <dd className="font-extrabold text-[#E85D04] dark:text-[#FF7300]">
                      $99 Complete
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => openWhatsAppQuote(`Style like "${selectedCover.title}"`)}
                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#E85D04] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
              >
                <span>Request Similar Cover Design</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default CoverDesign;