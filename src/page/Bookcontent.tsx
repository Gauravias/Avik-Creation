import { useState, useEffect } from 'react';
import {
  PenTool,
  ChevronRight,
  PhoneCall,
  ArrowUpRight,
  BookOpen,
  SearchCheck,
  Sparkles,
  Clock,
  Lock,
  Layers,
  CheckCircle2,
  FileText,
  RotateCcw,
} from 'lucide-react';

const DRAFTING_DEMOS = [
  {
    id: 'fiction',
    label: 'Fiction & Narrative',
    chapterTitle: 'Chapter 04 · The Midnight Harbour',
    excerpt:
      'Rain tapped a steady rhythm against the brass windowpane as Aarav unfolded the salt-stained ledger. Every entry carried a quiet warning—someone had walked these docks long before the lighthouse was built, waiting for the tide to turn.',
  },
  {
    id: 'self-help',
    label: 'Self-Help & Growth',
    chapterTitle: 'Chapter 02 · Architecture of Calm Focus',
    excerpt:
      'Clarity rarely arrives in a single dramatic epiphany; it is built through deliberate daily choices. When you protect the first ninety minutes of your morning from reactive noise, momentum compounds quietly across every week.',
  },
  {
    id: 'non-fiction',
    label: 'Research & Non-Fiction',
    chapterTitle: 'Chapter 06 · Systems That Scale',
    excerpt:
      'Sustainable institutions do not rely on heroic last-minute effort alone—they rely on clear feedback loops, documented standards, and human trust. Data reveals the bottleneck, while thoughtful structure turns insight into execution.',
  },
];

const WHY_CHOOSE_POINTS = [
  {
    num: '1',
    title: 'Expert Writers',
    desc: 'Our team comprises talented writers with a deep passion for storytelling and a keen understanding of the nuances of writing for different genres. They have extensive experience in creating compelling narratives, well-developed characters, and engaging plotlines.',
    icon: PenTool,
  },
  {
    num: '2',
    title: 'Customized Approach',
    desc: 'We believe that each book is unique, and therefore, we tailor our content writing services to match your vision and writing style. Our writers work closely with you to understand your goals, target audience, and desired tone to deliver content that aligns perfectly with your creative vision.',
    icon: Sparkles,
  },
  {
    num: '3',
    title: 'Extensive Research',
    desc: 'Our writers conduct thorough research on the subject matter of your book to ensure accuracy and authenticity. Whether it is historical events, scientific concepts, or cultural references, we delve deep into the details to provide a rich and immersive reading experience.',
    icon: SearchCheck,
  },
  {
    num: '4',
    title: 'Engaging and Cohesive Writing',
    desc: 'We focus on creating content that keeps readers hooked from the first page to the last. Our writers excel at crafting captivating introductions, maintaining a consistent narrative flow, and delivering impactful conclusions that leave a lasting impression.',
    icon: Layers,
  },
  {
    num: '5',
    title: 'Attention to Detail',
    desc: 'We pay meticulous attention to grammar, spelling, punctuation, and formatting to ensure error-free and polished content. Our rigorous editing and proofreading processes guarantee that your book content is of the highest quality, enhancing your professional image as an author.',
    icon: CheckCircle2,
  },
  {
    num: '6',
    title: 'Timely Delivery',
    desc: 'We understand the importance of meeting deadlines in the publishing industry. Our writers work efficiently to deliver your content within the agreed-upon timeframe, allowing you to stay on track with your publishing schedule.',
    icon: Clock,
  },
  {
    num: '7',
    title: 'Confidentiality and Ownership',
    desc: 'We prioritize the confidentiality of your work. All rights to the content we create for your book are transferred to you, ensuring that you retain complete ownership and control over your intellectual property.',
    icon: Lock,
  },
];

export function Bookcontent({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  phoneDisplay = '+91 82998 90048',
  onNavigate,
  onSelectService,
}) {
  const [selectedGenreIdx, setSelectedGenreIdx] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [replayKey, setReplayKey] = useState(0);

  const activeDraft = DRAFTING_DEMOS[selectedGenreIdx];
  const fullText = activeDraft.excerpt;

  useEffect(() => {
    setTypedLength(0);
    let idx = 0;
    const interval = window.setInterval(() => {
      idx += 1;
      setTypedLength(idx);
      if (idx >= fullText.length) {
        window.clearInterval(interval);
      }
    }, 26);

    return () => window.clearInterval(interval);
  }, [selectedGenreIdx, replayKey, fullText]);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Professional Book Content Writing Services in India | ${companyName}`;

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
      `Hire professional book content writers in India at ${companyName}. Fiction, non-fiction, self-help & researched manuscripts crafted with 100% author ownership and timely delivery. Call ${phoneDisplay}.`,
    );
    setMeta(
      'keywords',
      `book content writing services India, hire a book writer India, ghostwriting and book content writing, fiction non-fiction self-help book writing, ${companyName}`,
    );
    setMeta(
      'og:title',
      `Professional Book Content Writing Services | ${companyName}`,
      true,
    );
    setMeta(
      'og:description',
      `Experienced writers, deep research, cohesive storytelling, and 100% intellectual property ownership for authors in India.`,
      true,
    );

    const schemaId = 'vagmine-book-content-writing-schema';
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
      name: 'Professional Book Content Writing Services',
      provider: {
        '@type': 'Organization',
        name: companyName,
        telephone: '+91-8299890048',
        areaServed: 'IN',
      },
      description:
        'Custom book content writing across fiction, non-fiction, and self-help with thorough research, timely delivery, and full author ownership.',
    });

    return () => {
      document.title = prevTitle;
    };
  }, [companyName, phoneDisplay]);

  const handleInquiry = (topic) => {
    if (onSelectService) {
      onSelectService(topic);
      return;
    }
    const text = `Hi ${companyName}, I want to discuss Book Content Writing Services (${topic}). Call/WhatsApp: ${phoneDisplay}.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const progressPercent = Math.min(100, Math.round((typedLength / fullText.length) * 100));

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      {/* Nib & Cursor Blink Animations */}
      <style>{`
        @keyframes cursorBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        @keyframes penBob {
          0%, 100% { transform: translateY(0px) rotate(-8deg); }
          50% { transform: translateY(-4px) rotate(-2deg); }
        }
        .animate-writing-cursor {
          animation: cursorBlink 0.78s infinite;
        }
        .animate-pen-nib {
          animation: penBob 0.9s ease-in-out infinite;
        }
      `}</style>

      {/* Top Contact & Breadcrumb Bar */}
      <div className="border-b border-stone-200/90 bg-[#EFECE4] dark:border-slate-800 dark:bg-[#0d1322]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-bold text-slate-600 dark:text-slate-400"
          >
            <button
              type="button"
              onClick={() => onNavigate?.('/')}
              className="cursor-pointer transition hover:text-[#B45309] dark:hover:text-[#FFA600]"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <button
              type="button"
              onClick={() => onNavigate?.('/service')}
              className="cursor-pointer transition hover:text-[#B45309] dark:hover:text-[#FFA600]"
            >
              Services
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[#B45309] dark:text-[#FF7300]">Book Content Writing</span>
          </nav>

          <a
            href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-slate-800 transition hover:text-[#B45309] dark:text-slate-200 dark:hover:text-[#FFA600]"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#B45309] dark:text-[#FF7300]" />
            <span>Questions? Call us at {phoneDisplay} (India)</span>
          </a>
        </div>
      </div>

      {/* Split Editorial Hero + Live Book Content Drafting Animation */}
      <section className="border-b border-stone-200/80 py-12 sm:py-16 lg:py-20 dark:border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-amber-700/25 bg-amber-900/5 px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-widest text-amber-900 dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Professional Book Content Writing Services</span>
              </div>

              <h1 className="mt-4 font-serif text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12] dark:text-white">
                Turn Your Ideas Into{' '}
                <span className="italic text-[#B45309] dark:text-[#FF7300]">
                  Captivating Book Content
                </span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
                Are you an aspiring author or a self-published writer in India looking for
                exceptional book content writing services? Look no further! Our team of experienced
                and skilled writers is here to help you elevate your literary success with
                top-notch content that captivates readers and brings your ideas to life.
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                At <strong className="text-slate-900 dark:text-white">{companyName}</strong>, we
                understand the importance of well-crafted and engaging content in the success of a
                book. Whether you need assistance with{' '}
                <strong className="text-slate-900 dark:text-white">
                  fiction, non-fiction, self-help, or any other genre
                </strong>
                , our professional book content writing services in India are designed to meet your
                specific requirements.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handleInquiry('Book Content Writing Project')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#B45309] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
                >
                  <span>Start Your Book Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 transition hover:border-[#B45309] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <PhoneCall className="h-4 w-4 text-[#B45309] dark:text-[#FF7300]" />
                  <span>Call {phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Live Animated Manuscript Writing Desk */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-stone-300/90 bg-white p-5 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.18)] sm:p-7 dark:border-slate-800 dark:bg-[#0d1322]">
                {/* Genre Switcher Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-4 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {DRAFTING_DEMOS.map((demo, idx) => {
                      const active = idx === selectedGenreIdx;
                      return (
                        <button
                          key={demo.id}
                          type="button"
                          onClick={() => setSelectedGenreIdx(idx)}
                          className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                            active
                              ? 'bg-[#B45309] text-white dark:bg-[#FF7300] dark:text-slate-950'
                              : 'bg-stone-100 text-slate-700 hover:bg-stone-200 dark:bg-slate-900 dark:text-slate-300'
                          }`}
                        >
                          {demo.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setReplayKey((k) => k + 1)}
                    title="Replay live drafting"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1.5 font-mono text-[11px] font-bold text-slate-600 transition hover:border-[#B45309] hover:text-[#B45309] dark:border-slate-700 dark:text-slate-300"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Replay</span>
                  </button>
                </div>

                {/* Animated Ruled Manuscript Sheet */}
                <div className="relative mt-5 min-h-[245px] rounded-xl border border-amber-900/15 bg-[#FFFDF8] p-5 text-slate-900 shadow-inner sm:p-6 dark:border-slate-800 dark:bg-[#080c14] dark:text-slate-100">
                  <div className="flex items-center justify-between border-b border-amber-900/10 pb-2.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-amber-900/75 dark:text-[#FFA600]">
                    <span>{activeDraft.chapterTitle}</span>
                    <span>{progressPercent}% Drafted</span>
                  </div>

                  {/* Live Typed Prose + Blinking Cursor */}
                  <p className="mt-4 font-serif text-sm leading-8 text-slate-800 sm:text-base dark:text-slate-200">
                    {fullText.slice(0, typedLength)}
                    <span className="animate-writing-cursor ml-0.5 inline-block h-5 w-0.5 translate-y-1 bg-[#B45309] dark:bg-[#FF7300]" />
                  </p>

                  {/* Animated Writing Pen Indicator */}
                  <div className="mt-5 flex items-center justify-between border-t border-amber-900/10 pt-3">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-slate-600 dark:text-slate-400">
                      <span className="animate-pen-nib inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-[#B45309] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                        <PenTool className="h-3.5 w-3.5" />
                      </span>
                      <span>
                        {typedLength < fullText.length
                          ? 'Writer drafting manuscript live...'
                          : 'Draft segment complete · Ready for review'}
                      </span>
                    </div>

                    <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                      100% Author IP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Book Content Writing Services (Points 1 to 7) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#B45309] dark:text-[#FFA600]">
              7 Pillars of Quality
            </span>
            <h2 className="mt-2 font-serif text-2xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Why Choose Our Book Content Writing Services?
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <article
                  key={point.num}
                  className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-2xs transition hover:border-[#B45309]/60 hover:shadow-md dark:border-slate-800 dark:bg-[#0d1322]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-900/10 text-[#B45309] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-black text-slate-400 dark:text-slate-600">
                      0{point.num}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-black text-slate-950 dark:text-white">
                    {point.num}-{point.title}:
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {point.desc}
                  </p>
                </article>
              );
            })}

            {/* Supporting & Closing Card spanning remaining grid space */}
            <div className="flex flex-col justify-between rounded-2xl border border-amber-900/20 bg-[#EFECE4] p-7 md:col-span-2 lg:col-span-2 dark:border-slate-800 dark:bg-[#0d1322]">
              <div>
                <h3 className="font-serif text-xl font-black text-slate-950 sm:text-2xl dark:text-white">
                  Ready to Take Your Book to the Next Level?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Whether you are starting a new book project or need assistance with revising and
                  enhancing existing content, our book content writing services in India are here to
                  support you every step of the way. Contact us today to discuss your project, share
                  your ideas, and let us help you create a masterpiece that resonates with readers and
                  leaves a lasting impact in the literary world.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-stone-300/80 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => handleInquiry('Discuss My Book Content Writing Project')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#B45309] px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-amber-800 dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <FileText className="h-4 w-4" />
                  <span>Discuss Your Project Today</span>
                </button>

                <a
                  href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-400/60 bg-white px-4 py-3 text-xs font-extrabold text-slate-900 transition hover:border-[#B45309] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <PhoneCall className="h-4 w-4 text-[#B45309] dark:text-[#FF7300]" />
                  <span>{phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Bookcontent;