import { useState, useEffect } from 'react';
import type { FC, MouseEvent as ReactMouseEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  FileText,
  Layers,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  PenTool,
  Users,
  Wand2,
} from 'lucide-react';

export interface BookEditingProps {
  companyName?: string;
  whatsappNumber?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onRequestQuote?: (topic: string) => void;
}

interface EditingStage {
  id: string;
  step: string;
  title: string;
  focus: string;
  turnaround: string;
  deliverables: string[];
  idealFor: string;
}

const EDITING_STAGES: EditingStage[] = [
  {
    id: 'developmental',
    step: '01',
    title: 'Developmental & Structural Editing',
    focus: 'Big-picture story architecture, chapter sequence, plot holes & argument logic',
    turnaround: '7–12 Working Days',
    deliverables: [
      'Chapter-by-chapter editorial evaluation report',
      'Plot structure, pacing & narrative arc recommendations',
      'Character motivation & timeline consistency audit',
    ],
    idealFor: 'First-time novelists, memoir writers, and non-fiction authors',
  },
  {
    id: 'line-editing',
    step: '02',
    title: 'Line Editing & Style Enhancement',
    focus: 'Sentence rhythm, tone consistency, dialogue authenticity & emotional impact',
    turnaround: '5–8 Working Days',
    deliverables: [
      'Refined sentence transitions and paragraph flow',
      'Natural, sharper character dialogue',
      'Elimination of repetitive phrasing and wordiness',
    ],
    idealFor: 'Fiction, poetry collections, and narrative non-fiction manuscripts',
  },
  {
    id: 'copyediting',
    step: '03',
    title: 'Copyediting & Language Refinement',
    focus: 'Grammar, punctuation, spelling consistency (UK/US/Indian English) & fact checks',
    turnaround: '4–7 Working Days',
    deliverables: [
      'MS Word Track Changes file with clean accept/reject edits',
      'Custom style sheet for names, hyphenation & terminology',
      'Citation, heading & formatting consistency check',
    ],
    idealFor: 'Academic books, theses, business guides & self-help titles',
  },
  {
    id: 'proofreading',
    step: '04',
    title: 'Final Proofreading & Print-Ready Audit',
    focus: 'Pre-press typo sweep, layout widows/orphans, page numbers & ISBN metadata',
    turnaround: '2–4 Working Days',
    deliverables: [
      'Typeset PDF & eBook galley proof verification',
      'Header, footer, table of contents & index check',
      'SEO-ready back-cover blurb and keyword metadata review',
    ],
    idealFor: 'Manuscripts ready for Paperback, Hardcover & Amazon KDP launch',
  },
];

const CORE_BENEFITS = [
  {
    num: '01',
    title: 'Comprehensive Manuscript Evaluation',
    icon: FileCheck2,
    summary:
      'Professional book editing services in India begin with a deep structural evaluation of your manuscript. At Vagmine Books, our senior editors analyze plot structure, character development, chapter pacing, and overall coherence so every weak section is identified early with actionable editorial notes.',
    keyPoints: [
      'Detailed audit of plot progression, premise strength, and chapter transitions',
      'Clear feedback on thematic clarity for both fiction and non-fiction manuscripts',
      'Actionable revision roadmap before layout and cover production begin',
    ],
  },
  {
    num: '02',
    title: 'Grammar and Language Refinement',
    icon: PenTool,
    summary:
      'To captivate discerning readers and book reviewers, your writing must be free of grammatical slips, punctuation errors, and awkward phrasing. Our editors meticulously polish every sentence while preserving your authentic authorial voice, elevating your draft to international publishing standards.',
    keyPoints: [
      'Complete correction of grammar, tense shifts, syntax, and punctuation',
      'Consistent adherence to Indian, British, or American English style guides',
      'Transparent MS Word Track Changes so you retain full creative control',
    ],
  },
  {
    num: '03',
    title: 'Strengthening the Narrative Flow',
    icon: Layers,
    summary:
      'A smooth, engaging narrative flow keeps readers turning pages from the opening hook to the final chapter. Vagmine Books specializes in streamlining storylines, tightening sluggish scenes, refining chapter-to-chapter transitions, and maintaining logical continuity across your entire book.',
    keyPoints: [
      'Seamless pacing between high-tension scenes, exposition, and reflections',
      'Removal of redundant passages that slow down reader engagement',
      'Consistent tone across chapters, prefaces, and appendices',
    ],
  },
  {
    num: '04',
    title: 'Character Development and Dialogue Enhancement',
    icon: Users,
    summary:
      'Well-rounded characters and authentic dialogue are the heartbeat of memorable storytelling. Our editorial team evaluates character arcs, emotional depth, and voice distinction so every protagonist and supporting character feels believable, relatable, and memorable.',
    keyPoints: [
      'Sharper, natural-sounding conversations tailored to each character’s background',
      'Balanced subtext, emotional beats, and realistic interpersonal dynamics',
      'Elimination of unnatural info-dumps inside character dialogue',
    ],
  },
  {
    num: '05',
    title: 'Tailored Editing for Specific Genres',
    icon: BookOpen,
    summary:
      'India boasts a rich, diverse literary landscape spanning romance, thriller, fantasy, mythology, poetry, academic research, and children’s literature. Rather than applying a generic checklist, Vagmine Books assigns a genre-aligned editor who understands the conventions and reader expectations of your category.',
    keyPoints: [
      'Specialized workflows for Fiction, Poetry, Academic Papers, Thesis & Non-Fiction',
      'Accurate handling of technical terminology, citations, and regional nuances',
      'Formatting alignment for both print-on-demand paperbacks and digital eBooks',
    ],
  },
  {
    num: '06',
    title: 'Maintaining SEO-Friendly Content & Book Discoverability',
    icon: Search,
    summary:
      'In today’s digital-first publishing ecosystem, great writing also needs strong online discoverability. Our editorial team optimizes your book title structure, subtitle keywords, chapter headings, back-cover blurb, and Amazon/Flipkart metadata so readers and search engines find your book effortlessly.',
    keyPoints: [
      'Keyword-rich book description, author bio, and category tag optimization',
      'Clean semantic chapter headings for eBooks, Google Books & web previews',
      'Higher organic visibility across Amazon.in, Flipkart, and search engines',
    ],
  },
];

const GENRE_TAGS = [
  'Fiction & Contemporary Novels',
  'Romance & Drama',
  'Mystery, Crime & Thrillers',
  'Mythology & Historical Fiction',
  'Poetry & Anthologies',
  'Academic Books & Research Theses',
  'Self-Help, Business & Memoirs',
  'Children’s Illustrated Books',
];

const EDITING_FAQS = [
  {
    q: 'Will I lose my personal writing voice after professional book editing?',
    a: 'Never. At Vagmine Books, our editors enhance clarity, rhythm, and grammatical accuracy while protecting your unique storytelling tone. Every suggestion is delivered with MS Word Track Changes so you approve every edit.',
  },
  {
    q: 'Which type of editing does my manuscript need before publishing in India?',
    a: 'If your draft is newly finished and needs structural feedback on plot or chapters, start with Developmental Editing. If your story structure is solid and needs sentence polish, grammar fixes, and typo removal, Line Editing + Copyediting is ideal.',
  },
  {
    q: 'How does SEO-friendly book editing help increase book sales?',
    a: 'Most readers discover books via Google searches, Amazon.in, and Flipkart recommendations. Optimizing your subtitle, chapter titles, back-cover blurb, and BISAC/keyword metadata helps search algorithms match your book to high-intent readers.',
  },
  {
    q: 'Can I submit a sample chapter before booking full manuscript editing?',
    a: 'Yes! You can share a 1,000-word sample via WhatsApp or email. Our editorial desk will provide a complimentary sample edit and an exact word-count quote within 24 hours.',
  },
];

export const Bookediting: FC<BookEditingProps> = ({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  onNavigate,
  onRequestQuote,
}) => {
  const [activeStageId, setActiveStageId] = useState<string>(EDITING_STAGES[0].id);
  const [wordCount, setWordCount] = useState<number>(25000);
  const [selectedTier, setSelectedTier] = useState<'copyedit' | 'comprehensive'>('comprehensive');

  useEffect(() => {
    document.title = `Professional Book Editing Services in India | ${companyName}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `Partner with ${companyName} for professional book editing services in India — manuscript evaluation, copyediting, narrative flow, genre-specific editing, and SEO-friendly book metadata.`,
      );
    }
  }, [companyName]);

  const activeStage =
    EDITING_STAGES.find((stage) => stage.id === activeStageId) ?? EDITING_STAGES[0];

  const estimatedDays = Math.max(
    3,
    Math.ceil(wordCount / (selectedTier === 'comprehensive' ? 3200 : 4800)),
  );

  const goTo = (
    e: ReactMouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    path: string,
    sectionId?: string,
  ) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(path, sectionId);
    } else if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (sectionId) {
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const triggerWhatsAppQuote = (topic: string) => {
    if (onRequestQuote) {
      onRequestQuote(topic);
      return;
    }
    const msg = `Hi ${companyName}, I am interested in "${topic}" (Approx. ${wordCount.toLocaleString()} words). Please share editorial details and sample edit steps.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <main className="w-full bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      {/* 1. Breadcrumb & Hero Section */}
      <section className="relative overflow-hidden border-b border-orange-200/70 bg-gradient-to-b from-[#FFF8F2] via-white to-white pt-8 pb-14 sm:pt-12 sm:pb-20 dark:border-slate-800/90 dark:from-[#0d1322] dark:via-[#090d16] dark:to-[#090d16]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#E85D04]/10 blur-3xl dark:bg-[#FF7300]/10"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400"
          >
            <a
              href="/"
              onClick={(e) => goTo(e, '/')}
              className="transition hover:text-[#E85D04] dark:hover:text-[#FFA600]"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <a
              href="/service"
              onClick={(e) => goTo(e, '/service')}
              className="transition hover:text-[#E85D04] dark:hover:text-[#FFA600]"
            >
              Services
            </a>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[#E85D04] dark:text-[#FFA600]">
              Professional Book Editing Services
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Editorial Intro */}
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E85D04]/25 bg-[#E85D04]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{companyName} · Editorial Excellence in India</span>
              </span>

              <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
                Professional Book Editing Services{' '}
                <span className="text-[#E85D04] dark:text-[#FF7300]">in India</span>
              </h1>

              <div className="space-y-3 rounded-2xl border border-orange-200/80 bg-white/90 p-5 shadow-xs dark:border-slate-800 dark:bg-[#0d1322]/90">
                <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
                  Introduction · Manuscript-to-Masterpiece Refinement
                </p>
                <p className="text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                  When it comes to publishing a book, editing plays a crucial role in ensuring your
                  work shines with excellence. In India,{' '}
                  <strong className="font-extrabold text-slate-950 dark:text-white">
                    {companyName}
                  </strong>{' '}
                  offers professional book editing services that combine linguistic precision,
                  structural storytelling expertise, and SEO-ready metadata optimization to refine
                  your manuscript for Indian and global readers.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => triggerWhatsAppQuote('Free 1,000-Word Sample Book Edit')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] sm:text-sm dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
                >
                  <span>Get Free Sample Edit</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href="/publishing-process"
                  onClick={(e) => goTo(e, '/publishing-process', 'process')}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-800 transition hover:border-[#E85D04] hover:text-[#E85D04] sm:text-sm dark:border-slate-700 dark:bg-[#0d1322] dark:text-slate-200 dark:hover:border-[#FF7300] dark:hover:text-[#FFA600]"
                >
                  <span>View 10-Step Publishing Workflow</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Turnaround & Scope Estimator Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-orange-200/90 bg-white p-6 shadow-xl shadow-[#E85D04]/10 sm:p-7 dark:border-slate-800 dark:bg-[#0d1322]">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
                      Quick Editorial Estimator
                    </p>
                    <h2 className="text-lg font-black text-slate-950 dark:text-white">
                      Check Manuscript Turnaround
                    </h2>
                  </div>
                  <Clock className="h-5 w-5 text-[#E85D04] dark:text-[#FF7300]" />
                </div>

                <div className="mt-5 space-y-5">
                  {/* Editorial Depth Selector */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      1. Choose Editorial Level
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedTier('copyedit')}
                        className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                          selectedTier === 'copyedit'
                            ? 'border-[#E85D04] bg-[#FFF8F2] text-[#E85D04] dark:border-[#FF7300] dark:bg-[#FF7300]/15 dark:text-[#FFA600]'
                            : 'border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400'
                        }`}
                      >
                        <span className="block font-extrabold">Copyedit &amp; Proof</span>
                        <span className="text-[10px] opacity-80">Grammar, flow &amp; typos</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedTier('comprehensive')}
                        className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                          selectedTier === 'comprehensive'
                            ? 'border-[#E85D04] bg-[#FFF8F2] text-[#E85D04] dark:border-[#FF7300] dark:bg-[#FF7300]/15 dark:text-[#FFA600]'
                            : 'border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400'
                        }`}
                      >
                        <span className="block font-extrabold">Full Structural + Line</span>
                        <span className="text-[10px] opacity-80">Plot, dialogue &amp; SEO</span>
                      </button>
                    </div>
                  </div>

                  {/* Word Count Slider */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span className="uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        2. Manuscript Word Count
                      </span>
                      <span className="font-mono text-sm text-[#E85D04] dark:text-[#FFA600]">
                        {wordCount.toLocaleString()} words
                      </span>
                    </div>
                    <input
                      type="range"
                      min={5000}
                      max={120000}
                      step={2500}
                      value={wordCount}
                      onChange={(e) => setWordCount(Number(e.target.value))}
                      aria-label="Manuscript word count"
                      className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-orange-100 accent-[#E85D04] dark:bg-slate-800 dark:accent-[#FF7300]"
                    />
                    <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400">
                      <span>5k (Short Book)</span>
                      <span>45k (Novel)</span>
                      <span>120k (Epic/Thesis)</span>
                    </div>
                  </div>

                  {/* Estimated Output */}
                  <div className="grid grid-cols-2 gap-3 rounded-2xl border border-orange-200/75 bg-[#FFF8F2] p-3.5 dark:border-slate-800 dark:bg-[#090d16]">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                        Estimated Delivery
                      </p>
                      <p className="mt-0.5 font-mono text-base font-black text-slate-950 dark:text-white">
                        {estimatedDays}–{estimatedDays + 2} Days
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                        Author Rights
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                        <ShieldCheck className="h-4 w-4" />
                        <span>100% NDA Protected</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      triggerWhatsAppQuote(
                        selectedTier === 'comprehensive'
                          ? 'Comprehensive Book Editing'
                          : 'Copyediting & Proofreading',
                      )
                    }
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#E85D04] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
                  >
                    <span>Request Exact Editorial Quote</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Benefits Grid (All 6 Editorial Pillars Clearly Explained) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E85D04]/10 px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
            Key Benefits of {companyName} Editing
          </span>
          <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            Why Authors Across India Trust Our Editorial Team
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Every manuscript goes through a structured, reader-centric editorial process designed to
            sharpen clarity, strengthen storytelling, and prepare your book for retail success.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CORE_BENEFITS.map((item) => {
            const IconComp = item.icon;
            return (
              <article
                key={item.num}
                className="group flex flex-col justify-between rounded-3xl border border-orange-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#E85D04] hover:shadow-lg hover:shadow-[#E85D04]/10 dark:border-slate-800 dark:bg-[#0d1322] dark:hover:border-[#FF7300]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E85D04]/10 text-[#E85D04] transition-colors group-hover:bg-[#E85D04] group-hover:text-white dark:bg-[#FF7300]/15 dark:text-[#FFA600] dark:group-hover:bg-[#FF7300] dark:group-hover:text-slate-950">
                      <IconComp className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-black text-slate-300 dark:text-slate-700">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-black text-slate-950 group-hover:text-[#E85D04] dark:text-white dark:group-hover:text-[#FF7300]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.summary}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  {item.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E85D04] dark:text-[#FF7300]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Interactive 4-Stage Editorial Workflow */}
      <section className="border-y border-orange-200/70 bg-[#FFF8F2]/75 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#0d1322]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
                <Wand2 className="h-3.5 w-3.5" />
                <span>Step-by-Step Clarity</span>
              </span>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                How Our 4-Tier Book Editing Process Works
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {EDITING_STAGES.map((stage) => {
                const active = stage.id === activeStageId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition ${
                      active
                        ? 'bg-[#E85D04] text-white shadow-sm dark:bg-[#FF7300] dark:text-slate-950'
                        : 'border border-orange-200 bg-white text-slate-700 hover:border-[#E85D04] dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-300'
                    }`}
                  >
                    {stage.step}. {stage.title.split('&')[0].trim()}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 rounded-3xl border border-[#E85D04]/35 bg-white p-6 shadow-md sm:p-8 dark:border-[#FF7300]/35 dark:bg-[#090d16]">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-lg bg-[#E85D04] px-2.5 py-1 font-mono text-xs font-black text-white dark:bg-[#FF7300] dark:text-slate-950">
                    STAGE {activeStage.step}
                  </span>
                  <span className="rounded-full bg-orange-50 px-3 py-1 font-mono text-xs font-bold text-[#E85D04] dark:bg-slate-800 dark:text-[#FFA600]">
                    Typical Turnaround: {activeStage.turnaround}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-950 sm:text-2xl dark:text-white">
                  {activeStage.title}
                </h3>

                <p className="text-sm font-medium text-slate-600 sm:text-base dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">Primary Focus:</strong>{' '}
                  {activeStage.focus}
                </p>

                <p className="text-xs font-bold text-[#E85D04] dark:text-[#FFA600]">
                  Best Suited For: {activeStage.idealFor}
                </p>
              </div>

              <div className="rounded-2xl border border-orange-100 bg-[#FFF8F2] p-5 lg:col-span-5 dark:border-slate-800 dark:bg-[#0d1322]">
                <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  What You Receive
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeStage.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-2 text-xs font-bold text-slate-800 sm:text-sm dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D04] dark:text-[#FF7300]" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Supported Genres Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">
              Genres We Edit:
            </span>
            {GENRE_TAGS.map((genre) => (
              <span
                key={genre}
                className="rounded-full border border-orange-200/80 bg-white px-3 py-1 text-xs font-bold text-slate-700 dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-300"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SEO FAQ & Conclusion Banner */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Author Questions (SEO Rich) */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-[#E85D04] dark:text-[#FF7300]" />
              <h2 className="text-2xl font-black text-slate-950 dark:text-white">
                Common Questions About Book Editing in India
              </h2>
            </div>

            <div className="space-y-3">
              {EDITING_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-orange-200/75 bg-white p-5 dark:border-slate-800 dark:bg-[#0d1322]"
                >
                  <h3 className="text-sm font-extrabold text-slate-950 sm:text-base dark:text-white">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Conclusion & Direct Action Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E85D04]/40 bg-gradient-to-br from-[#FFF8F2] via-white to-[#FFF2E2] p-7 shadow-lg dark:border-[#FF7300]/40 dark:from-[#0d1322] dark:via-[#111827] dark:to-[#0d1322] lg:col-span-5">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E85D04] px-3 py-1 font-mono text-[11px] font-black uppercase tracking-wider text-white dark:bg-[#FF7300] dark:text-slate-950">
                Conclusion · Ready to Publish?
              </span>

              <h2 className="text-2xl font-black leading-snug text-slate-950 dark:text-white">
                Transform Your Manuscript into a Polished Literary Masterpiece
              </h2>

              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Partnering with a professional book editing service in India bridges the gap
                between a rough draft and a bookstore-ready publication. By combining comprehensive
                manuscript evaluation, grammar refinement, narrative flow optimization, character
                depth, genre-specific editing, and SEO-friendly metadata,{' '}
                <strong className="font-extrabold text-slate-950 dark:text-white">
                  {companyName}
                </strong>{' '}
                helps you captivate readers with an impeccably crafted book.
              </p>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-orange-200/70 pt-5 dark:border-slate-800">
              <button
                type="button"
                onClick={() => triggerWhatsAppQuote('Submit Manuscript for Professional Editing')}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E85D04] px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-[#E85D04]/25 transition hover:bg-[#C2410C] sm:text-sm dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Submit Manuscript on WhatsApp</span>
              </button>

              <a
                href="/service"
                onClick={(e) => goTo(e, '/service')}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-200 dark:hover:border-[#FF7300] dark:hover:text-[#FFA600]"
              >
                <span>Explore Cover Design &amp; Book Printing Services</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Bookediting;