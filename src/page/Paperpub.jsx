import { useState, useEffect } from 'react';
import {
  BookOpen,
  PhoneCall,
  ChevronRight,
  ChevronLeft,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Scale,
  Store,
  Megaphone,
  Tablet,
  Layers,
  Sparkles,
  FileText,
  Award,
} from 'lucide-react';

const PAPER_CHAPTERS = [
  {
    pageLeft: 1,
    pageRight: 2,
    chapterTag: 'CHAPTER I · MARKET LANDSCAPE',
    leftTitle: 'Understanding the Indian Paperback Publishing Landscape',
    leftBody:
      'India’s vibrant literary ecosystem boasts one of the world’s fastest-growing reader bases across English, Hindi, and regional languages. From metro commuters to university libraries, physical paperbacks remain the preferred format for deep reading, gifting, and academic study.',
    leftQuote:
      '“A well-crafted paperback carries tactile permanence—readers remember the weight of the paper and the clarity of every printed page.”',
    rightTitle: 'What Indian Readers Demand Today',
    rightBullets: [
      'Crisp 80–90 GSM natural-shade cream paper that prevents eye strain',
      'Clean typography, balanced margins & smudge-free offset/POD ink',
      'Competitive MRP pricing tailored for Amazon.in, Flipkart & retail',
      'High-demand genres: Fiction, Academic, Poetry, Self-Help & Regional',
    ],
    paperSpec: '90 GSM Natural Cream Paper · Perfect Binding',
  },
  {
    pageLeft: 3,
    pageRight: 4,
    chapterTag: 'CHAPTER II · PRODUCTION & ROUTE',
    leftTitle: 'Navigating the Paperback Publishing Process',
    leftBody:
      'Taking a raw manuscript to a bookstore-ready paperback requires disciplined editorial and pre-press craftsmanship. At Vagmine Books, every title moves through structural editing, custom interior typesetting, ISBN registration, and 300-DPI CMYK cover design.',
    leftQuote:
      '“True book design is invisible—when margins, leading, and paper grain align, the reader disappears straight into the story.”',
    rightTitle: 'Choosing the Right Publishing Route',
    rightBullets: [
      'Self-Publishing with Vagmine Books: 100% copyright & high royalty',
      'Print-on-Demand (POD): Zero inventory warehouse risk across India',
      'Bulk Offset Printing: Lowest per-copy cost for institutions & launches',
      'Hybrid Editorial Support: Professional editing + global distribution',
    ],
    paperSpec: '80 GSM Holmen Book Cream · Matte Velvet Lamination',
  },
  {
    pageLeft: 5,
    pageRight: 6,
    chapterTag: 'CHAPTER III · LEGAL & RETAIL REACH',
    leftTitle: 'Ensuring Copyright, ISBN & Retail Distribution',
    leftBody:
      'Protecting your intellectual property is non-negotiable. We assist authors with official Government of India ISBN barcode allocation, copyright registration compliance, and simultaneous listing across online marketplaces and brick-and-mortar distribution networks.',
    leftQuote:
      '“Your name, your ISBN, your copyright—complete legal clarity from the very first print run.”',
    rightTitle: 'Marketing & Digital Synergy',
    rightBullets: [
      'Pan-India delivery via Amazon.in, Flipkart & Vagmine BookStore',
      'Author launch kits, 3D book trailers & social media campaign assets',
      'Book review outreach & academic/library catalog placements',
      'Companion eBook release to capture mobile & Kindle readers',
    ],
    paperSpec: '100 GSM Munken Print White · Smyth-Sewn / PUR Spine',
  },
];

const GUIDE_SECTIONS = [
  {
    num: '01',
    title: 'Understanding the Indian Paperback Publishing Landscape',
    content:
      'Delve into the thriving Indian paperback book market, which boasts a diverse readership and a growing demand for quality literature. We track the latest genre trends, regional reading habits, and price-point sweet spots so your book connects effortlessly with Indian readers.',
    icon: BookOpen,
  },
  {
    num: '02',
    title: 'Navigating the Paperback Publishing Process',
    content:
      'Discover the step-by-step journey from raw manuscript to a physical paperback edition. From developmental editing and interior typesetting to custom cover design, bleed setup, and proof printing, Vagmine Books ensures every copy stands out on retail shelves.',
    icon: Layers,
  },
  {
    num: '03',
    title: 'Choosing the Right Publishing Route',
    content:
      'Compare traditional publishing houses with modern self-publishing and Print-on-Demand (POD) models in India. We help you weigh royalty structures, creative control, print run quantities, and timelines to choose the route that best aligns with your goals and budget.',
    icon: Award,
  },
  {
    num: '04',
    title: 'Ensuring Copyright and Legal Compliance',
    content:
      'Understanding copyright laws, official ISBN barcode registration, and legal deposit compliance is essential for every author and publisher. Our team guides you through protecting your intellectual property so your work remains legally safeguarded.',
    icon: Scale,
  },
  {
    num: '05',
    title: 'Distribution and Retail Strategies',
    content:
      'Get your paperback into the hands of eager readers across India and worldwide. From leading e-commerce platforms like Amazon.in and Flipkart to institutional supply and bookstore networks, we build multi-channel distribution for maximum reach.',
    icon: Store,
  },
  {
    num: '06',
    title: 'Marketing Your Paperback Book in India',
    content:
      'Effective book marketing turns a great print edition into a bestseller. Leverage targeted social media promotions, launch trailers, author branding, and verified reader review campaigns to build genuine literary buzz.',
    icon: Megaphone,
  },
  {
    num: '07',
    title: 'Embracing E-books and Digital Publishing',
    content:
      'Complement your physical paperback sales with a high-conversion digital edition. Releasing an eBook alongside your paperback lets you reach tech-savvy readers on Kindle, tablets, and smartphones globally without extra shipping overhead.',
    icon: Tablet,
  },
];

export function Paperpub({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  phoneDisplay = '+91 82998 90048',
  onNavigate,
  onPublishAction,
}) {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState('next');
  const [isFlipping, setIsFlipping] = useState(false);

  const currentSpread = PAPER_CHAPTERS[spreadIndex];

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Paperback Book Publishing in India | Print, ISBN & Distribution – ${companyName}`;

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
      `Publish your paperback book in India with ${companyName}. End-to-end manuscript editing, interior typesetting, ISBN registration, premium paper printing, Amazon & Flipkart distribution. Call ${phoneDisplay}.`,
    );
    setMeta(
      'keywords',
      `paperback book publishing in India, self publishing paperback India, book printing and publishing India, ISBN registration India, print on demand books India, ${companyName}`,
    );
    setMeta(
      'og:title',
      `Paperback Book Publishing in India | ${companyName} (${phoneDisplay})`,
      true,
    );
    setMeta(
      'og:description',
      `Complete guide & publishing services for paperback books in India—editing, typesetting, cover design, copyright compliance, and nationwide distribution.`,
      true,
    );

    const schemaId = 'vagmine-paperback-publishing-schema';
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
      name: 'Paperback Book Publishing in India',
      provider: {
        '@type': 'Organization',
        name: companyName,
        telephone: '+91-8299890048',
        areaServed: 'IN',
      },
      description:
        'Comprehensive paperback book publishing services in India including manuscript preparation, typesetting, cover design, ISBN compliance, printing, and retail distribution.',
    });

    return () => {
      document.title = prevTitle;
    };
  }, [companyName, phoneDisplay]);

  const handlePageTurn = (dir) => {
    if (isFlipping) return;
    setFlipDirection(dir);
    setIsFlipping(true);
    window.setTimeout(() => {
      setSpreadIndex((prev) => {
        if (dir === 'next') return (prev + 1) % PAPER_CHAPTERS.length;
        return (prev - 1 + PAPER_CHAPTERS.length) % PAPER_CHAPTERS.length;
      });
      setIsFlipping(false);
    }, 260);
  };

  const triggerPublishQuote = (topic) => {
    if (onPublishAction) {
      onPublishAction(topic);
      return;
    }
    const text = `Hi ${companyName}, I want to publish my Paperback Book in India (${topic}). Please share printing, ISBN & distribution packages.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      {/* Realistic Paper Texture & Page Flip CSS */}
      <style>{`
        .real-paper-sheet {
          background-color: #FCF8EE;
          background-image:
            radial-gradient(rgba(180, 145, 95, 0.09) 1px, transparent 0),
            linear-gradient(90deg, rgba(120, 88, 48, 0.08) 0%, rgba(255, 253, 247, 0.65) 14%, rgba(252, 248, 238, 0.95) 88%, rgba(120, 88, 48, 0.12) 100%);
          background-size: 18px 18px, 100% 100%;
        }
        .real-paper-sheet-right {
          background-color: #FAF5E8;
          background-image:
            radial-gradient(rgba(180, 145, 95, 0.09) 1px, transparent 0),
            linear-gradient(270deg, rgba(120, 88, 48, 0.09) 0%, rgba(255, 253, 247, 0.6) 14%, rgba(250, 245, 232, 0.95) 88%, rgba(110, 78, 38, 0.15) 100%);
          background-size: 18px 18px, 100% 100%;
        }
        @keyframes paperFlipNext {
          0% { transform: perspective(1400px) rotateY(0deg); opacity: 1; }
          50% { transform: perspective(1400px) rotateY(-14deg) scale(0.985); opacity: 0.72; }
          100% { transform: perspective(1400px) rotateY(0deg); opacity: 1; }
        }
        @keyframes paperFlipPrev {
          0% { transform: perspective(1400px) rotateY(0deg); opacity: 1; }
          50% { transform: perspective(1400px) rotateY(14deg) scale(0.985); opacity: 0.72; }
          100% { transform: perspective(1400px) rotateY(0deg); opacity: 1; }
        }
        .animate-paper-next {
          animation: paperFlipNext 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .animate-paper-prev {
          animation: paperFlipPrev 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
      `}</style>

      {/* Top Contact & Breadcrumb Bar */}
      <div className="border-b border-orange-100 bg-[#FFF8F2] dark:border-slate-800 dark:bg-[#0d1322]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-bold text-slate-600 dark:text-slate-400">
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
            <span className="text-[#E85D04] dark:text-[#FF7300]">Paperback Publishing</span>
          </nav>

          <a
            href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E85D04]/10 px-3.5 py-1 font-mono text-xs font-extrabold text-[#E85D04] transition hover:bg-[#E85D04] hover:text-white dark:bg-[#FF7300]/15 dark:text-[#FFA600]"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Call {phoneDisplay} (India &amp; Global Desk)</span>
          </a>
        </div>
      </div>

      {/* Hero Introduction Section */}
      <section className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 lg:py-20 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Paperback Book Publishing by {companyName}</span>
            </span>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12] dark:text-white">
              Paperback Book Publishing in India —{' '}
              <span className="text-[#E85D04] dark:text-[#FF7300]">
                Where Creativity Meets Opportunity
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Welcome to the world of <strong className="text-slate-900 dark:text-white">{companyName}</strong>’s
              paperback book publishing in India. India’s rich literary heritage and burgeoning
              publishing industry have made it an attractive hub for authors and publishers alike. In
              this comprehensive guide, explore the ins and outs of paperback book publishing—from
              manuscript preparation and crisp cream-paper printing to ISBN compliance, retail
              distribution, and marketing strategies.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => triggerPublishQuote('Paperback Book Publishing Package')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-7 py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
              >
                <span>Publish Your Paperback Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-extrabold text-slate-800 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#FF7300] dark:hover:text-[#FFA600]"
              >
                <PhoneCall className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                <span>Call {phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Interactive Real-Paper Open Book Preview (Animated Page Flip) */}
          <div className="mt-14">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Interactive Real-Paper Book Preview · Flip Pages to Read Guide
                </span>
              </div>
              <span className="rounded-full bg-amber-100/90 px-3 py-1 font-mono text-[11px] font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
                Stock: {currentSpread.paperSpec}
              </span>
            </div>

            {/* Hardcover Outer Binding Frame */}
            <div className="relative rounded-3xl bg-gradient-to-b from-[#2C1810] via-[#1C0F0A] to-[#120906] p-2.5 shadow-[0_28px_60px_-15px_rgba(15,23,42,0.55)] sm:p-4 dark:border dark:border-amber-900/40">
              {/* Layered Stacked Paper Edges (Left & Right thickness effect) */}
              <div
                className={`relative grid grid-cols-1 overflow-hidden rounded-2xl shadow-inner lg:grid-cols-2 ${
                  isFlipping
                    ? flipDirection === 'next'
                      ? 'animate-paper-next'
                      : 'animate-paper-prev'
                    : ''
                }`}
              >
                {/* Center Book Spine Crease Shadow (Desktop) */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-amber-950/25 to-transparent lg:block"
                />

                {/* Left Paper Leaf */}
                <div className="real-paper-sheet relative flex min-h-[380px] flex-col justify-between border-b border-amber-900/15 p-6 text-slate-900 sm:p-9 lg:border-r lg:border-b-0">
                  <div>
                    <div className="flex items-center justify-between border-b border-amber-900/15 pb-3 font-mono text-[10px] font-bold tracking-[0.18em] text-amber-900/70 uppercase">
                      <span>{currentSpread.chapterTag}</span>
                      <span>{companyName}</span>
                    </div>

                    <h2 className="mt-5 font-serif text-2xl font-black leading-snug text-slate-900 sm:text-3xl">
                      {currentSpread.leftTitle}
                    </h2>

                    <p className="mt-4 font-serif text-sm leading-relaxed text-slate-800 sm:text-base">
                      {currentSpread.leftBody}
                    </p>

                    <blockquote className="mt-5 border-l-2 border-[#E85D04] bg-amber-900/5 py-2.5 pr-3 pl-4 font-serif text-xs italic leading-relaxed text-amber-950 sm:text-sm">
                      {currentSpread.leftQuote}
                    </blockquote>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-amber-900/15 pt-3 font-mono text-xs font-bold text-amber-900/70">
                    <span>Page {currentSpread.pageLeft}</span>
                    <button
                      type="button"
                      onClick={() => handlePageTurn('prev')}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-amber-900/10 px-3 py-1 text-amber-950 transition hover:bg-[#E85D04] hover:text-white"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>Previous Page</span>
                    </button>
                  </div>
                </div>

                {/* Right Paper Leaf with Page-Curl Corner */}
                <div className="real-paper-sheet-right relative flex min-h-[380px] flex-col justify-between p-6 text-slate-900 sm:p-9">
                  {/* Subtle Top-Right Curled Paper Corner */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute top-0 right-0 h-10 w-10 bg-gradient-to-bl from-amber-900/20 via-amber-100/80 to-transparent shadow-xs"
                  />

                  <div>
                    <div className="flex items-center justify-between border-b border-amber-900/15 pb-3 font-mono text-[10px] font-bold tracking-[0.18em] text-amber-900/70 uppercase">
                      <span>INDIA PAPERBACK EDITION</span>
                      <span>ISBN READY</span>
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-black text-slate-900 sm:text-2xl">
                      {currentSpread.rightTitle}
                    </h3>

                    <ul className="mt-4 space-y-3">
                      {currentSpread.rightBullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 font-serif text-sm leading-relaxed text-slate-800"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#E85D04]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 rounded-xl border border-amber-900/15 bg-white/65 p-3.5">
                      <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
                        Direct Publishing Desk
                      </p>
                      <p className="mt-1 text-xs font-bold text-slate-800">
                        Need custom print quotes or paper samples? Call{' '}
                        <a
                          href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                          className="underline decoration-[#E85D04] underline-offset-2"
                        >
                          {phoneDisplay}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-amber-900/15 pt-3 font-mono text-xs font-bold text-amber-900/70">
                    <span>
                      Spread {spreadIndex + 1} of {PAPER_CHAPTERS.length} · Page{' '}
                      {currentSpread.pageRight}
                    </span>
                    <button
                      type="button"
                      onClick={() => handlePageTurn('next')}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#E85D04] px-3.5 py-1 text-white shadow-xs transition hover:bg-[#C2410C]"
                    >
                      <span>Flip Next Page</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 7-Point Paperback Publishing Guide */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
              Step-by-Step Author Handbook
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Everything You Need to Succeed in the Indian Book Market
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Whether you’re an aspiring first-time writer or a seasoned publisher, follow our
              proven roadmap to turn your manuscript into a bestselling paperback across India and
              beyond.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {GUIDE_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              return (
                <article
                  key={sec.num}
                  className="flex flex-col justify-between rounded-3xl border border-orange-100 bg-[#FFF8F2]/50 p-7 transition hover:-translate-y-0.5 hover:border-[#E85D04]/60 hover:shadow-lg dark:border-slate-800 dark:bg-[#0d1322]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-black text-slate-300 dark:text-slate-700">
                        {sec.num}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-black text-slate-950 dark:text-white">
                      {sec.title}:
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {sec.content}
                    </p>
                  </div>
                </article>
              );
            })}

            {/* Final Action Card inside Grid */}
            <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#E85D04] via-[#F48C06] to-[#C2410C] p-7 text-white shadow-xl md:col-span-2 lg:col-span-2 dark:border dark:border-[#FF7300]/40 dark:from-[#1b1006] dark:via-[#261608] dark:to-[#120b05]">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 font-mono text-xs font-bold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Vibrant Literary Ecosystem · {companyName}</span>
                </div>

                <h3 className="mt-4 text-2xl font-black sm:text-3xl">
                  Let Your Literary Aspirations Take Flight in Indian Publishing
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/95 sm:text-base dark:text-slate-300">
                  With its vibrant literary ecosystem and vast readership, {companyName} offers a
                  world of opportunities for paperback book publishing. Turn your manuscript into a
                  successful paperback book that captivates readers across India and beyond. Happy
                  writing and publishing!
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-white/20">
                <button
                  type="button"
                  onClick={() => triggerPublishQuote('Start Paperback Publishing')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:scale-[1.02] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <FileText className="h-4 w-4" />
                  <span>Submit Manuscript Today</span>
                </button>

                <a
                  href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 text-xs font-extrabold text-white backdrop-blur-xs transition hover:bg-white/25"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call {phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Paperpub;