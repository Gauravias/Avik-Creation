import { useState } from 'react';
import type { FC } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Globe,
  Megaphone,
  PackageCheck,
  Printer,
  Send,
  Sparkles,
  TrendingUp,
  UserCheck,
  Wallet,
} from 'lucide-react';

export interface ProcessStepLink {
  label: string;
  path: string;
  sectionId?: string;
}

export interface ProcessStep {
  number: string;
  stage: string;
  title: string;
  studioTask: string;
  authorTask: string;
  tags: string[];
  links?: ProcessStepLink[];
  icon: FC<{ className?: string }>;
}

interface PublicationProcessProps {
  companyName?: string;
  whatsappNumber?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onStartAction?: (topic: string) => void;
}

const PHASE_OVERVIEW = [
  { range: 'Steps 01–03', title: 'Plan & Quote', detail: 'Scope, pricing & approval' },
  { range: 'Steps 04–05', title: 'Edit & Design', detail: 'Editing, layout & cover art' },
  { range: 'Steps 06–08', title: 'Proof & Print', detail: 'Digital & physical print check' },
  { range: 'Step 09+', title: 'Publish & Grow', detail: 'Global stores & marketing' },
];

const PUBLISHING_STEPS: ProcessStep[] = [
  {
    number: '01',
    stage: 'Start',
    title: 'Choose Your Publishing Scope',
    studioTask:
      'We guide you across editing, book design, printing, digital marketing, website/app design, and distribution options.',
    authorTask:
      'Browse our services and shortlist the exact publishing and design support your book needs.',
    tags: ['Book Design & Print', 'Marketing & Web', 'Global Reach'],
    links: [
      { label: 'Explore Services', path: '/service' },
      { label: 'Visit Book Store', path: '/book-store' },
    ],
    icon: BookOpen,
  },
  {
    number: '02',
    stage: 'Brief',
    title: 'Submit Book Details',
    studioTask:
      'Our team reviews your title, genre, word or page count, trim size, and cover or layout preferences.',
    authorTask:
      'Share your basic manuscript details and project goals through WhatsApp or our inquiry desk.',
    tags: ['Genre & Trim Size', 'Page Count Estimate', 'Custom Add-Ons'],
    icon: Send,
  },
  {
    number: '03',
    stage: 'Quote',
    title: 'Receive Exact Pricing & Timeline',
    studioTask:
      'We send an itemized quote with clear deliverables, production schedule, and zero hidden fees.',
    authorTask:
      'Discuss any questions with our team and confirm your consent once you are happy with the plan.',
    tags: ['Transparent Pricing', '1-on-1 Consultation', 'Clear Schedule'],
    links: [{ label: 'Read FAQs', path: '/', sectionId: 'faq' }],
    icon: ClipboardCheck,
  },
  {
    number: '04',
    stage: 'Agreement',
    title: 'Sign Agreement & Share Manuscript',
    studioTask:
      'We share a transparent publishing agreement where you retain 100% copyright and ownership.',
    authorTask:
      'Return the signed agreement along with your manuscript file and any images or notes.',
    tags: ['100% Author Rights', 'Digital Sign-Off', 'Manuscript Upload'],
    icon: FileText,
  },
  {
    number: '05',
    stage: 'Production',
    title: 'Editing, Cover & Interior Craft',
    studioTask:
      'Our editors and designers handle proofreading, interior typesetting, markup design, cover art, and illustrations.',
    authorTask:
      'Share feedback on cover concepts and layout styles as our studio builds your edition.',
    tags: ['Editing & Proofing', 'Interior Typesetting', 'Custom Cover Art'],
    links: [{ label: 'Design & Editing Details', path: '/service' }],
    icon: Sparkles,
  },
  {
    number: '06',
    stage: 'Digital Proof',
    title: 'Review Print-Ready Files',
    studioTask:
      'We deliver complete print-ready interior and cover PDFs for a thorough page-by-page check.',
    authorTask:
      'Review the digital files carefully and flag any final text or layout adjustments.',
    tags: ['Full Interior PDF', 'Front, Spine & Back', 'Revision Pass'],
    icon: FileCheck2,
  },
  {
    number: '07',
    stage: 'Print Proof',
    title: 'Inspect Physical Print-Proof Copy',
    studioTask:
      'We print and ship a physical proof copy so you can verify paper feel, binding, and color quality.',
    authorTask:
      'Check the physical copy in hand and give your final go-ahead for full press production.',
    tags: ['Paper & Binding Check', 'Print Sharpness', 'Final Press Approval'],
    icon: Printer,
  },
  {
    number: '08',
    stage: 'Author Copies',
    title: 'Receive Complimentary Copies',
    studioTask:
      'Your approved edition enters press production and complimentary author copies are dispatched to you.',
    authorTask:
      'Receive your complimentary printed copies at your doorstep within 8 to 12 days of proof approval.',
    tags: ['8–12 Days Delivery', 'Press-Finished Books', 'Ready for Launch'],
    icon: PackageCheck,
  },
  {
    number: '09',
    stage: 'Published',
    title: 'Go Live on Global Channels',
    studioTask:
      'We publish your listings across Indian and international stores, eBook platforms, and print-on-demand networks.',
    authorTask:
      'Your book is officially published and ready for readers worldwide to order anytime.',
    tags: ['India & Global Stores', 'eBook & POD Live', 'Sales Dashboard Access'],
    links: [{ label: 'Visit Book Store', path: '/book-store' }],
    icon: Globe,
  },
];

const POST_LAUNCH_CARDS = [
  {
    id: 'marketing',
    badge: 'GROWTH',
    title: 'Marketing & Promotion',
    summary: 'Included plan campaigns plus flexible add-ons to reach new readers.',
    icon: Megaphone,
    items: [
      'Google & social media ad campaigns',
      'Author & book website + social setup',
      'Marketing kit, posters & promo video trailer',
      'Press releases, launch events & media interviews',
    ],
  },
  {
    id: 'royalties',
    badge: 'EARNINGS',
    title: 'Sales & Royalties',
    summary: 'Clear sales visibility and direct bank payouts across channels.',
    icon: Wallet,
    items: [
      'Track copy sales and royalty statements easily',
      'Update bank details anytime for direct transfers',
      'Unified reporting for print and digital editions',
    ],
  },
  {
    id: 'copies',
    badge: 'RESTOCK',
    title: 'Author Copies',
    summary: 'Order extra printed copies whenever you need them for events or direct sales.',
    icon: TrendingUp,
    items: [
      'Subsidized author pricing on additional copies',
      'Pan-India delivery for signings, colleges & workshops',
      'Same press finish as your approved edition',
    ],
  },
];

export const PublicationProcess: FC<PublicationProcessProps> = ({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  onNavigate,
  onStartAction,
}) => {
  const [selectedStep, setSelectedStep] = useState<string>('01');

  const navigateTo = (path: string, sectionId?: string) => {
    if (onNavigate) {
      onNavigate(path, sectionId);
      return;
    }
    if (typeof window !== 'undefined') {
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

  const openWhatsApp = (topic: string) => {
    if (onStartAction) {
      onStartAction(topic);
      return;
    }
    const msg = `Hi ${companyName}, I want to start with "${topic}".`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="process"
      className="relative min-h-screen w-full overflow-hidden bg-white py-12 text-slate-900 transition-colors duration-300 sm:py-16 dark:bg-[#090d16] dark:text-slate-100"
    >
      <style>{`
        @keyframes vbFadeSlide {
          0% {
            opacity: 0;
            transform: translateY(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .vb-step-reveal {
          animation: vbFadeSlide 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .vb-step-reveal {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Hero Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-orange-200/70 pb-8 lg:flex-row lg:items-end dark:border-slate-800/90">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E85D04]/25 bg-[#E85D04]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{companyName} · Est. 2021 · Publishing Roadmap</span>
            </span>

            <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
              From Manuscript to{' '}
              <span className="text-[#E85D04] dark:text-[#FF7300]">Published Book</span>
            </h1>

            <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              A simple, transparent 9-step journey. See what our studio handles at each stage and
              what we need from you—from first draft to worldwide release.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openWhatsApp('Publishing Step 01 — Submit Book Details')}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full bg-[#E85D04] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] sm:text-sm lg:self-end dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/25 dark:hover:bg-[#FFA600]"
          >
            <span>Start Step 01</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* 4-Phase Journey Strip */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PHASE_OVERVIEW.map((phase) => (
            <div
              key={phase.range}
              className="rounded-2xl border border-orange-200/75 bg-[#FFF8F2] p-3.5 dark:border-slate-800 dark:bg-[#0d1322]"
            >
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
                {phase.range}
              </span>
              <p className="mt-0.5 text-sm font-extrabold text-slate-950 dark:text-white">
                {phase.title}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{phase.detail}</p>
            </div>
          ))}
        </div>

        {/* Step Pill Navigator */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-1">
          {PUBLISHING_STEPS.map((step) => {
            const active = selectedStep === step.number;
            return (
              <a
                key={step.number}
                href={`#step-${step.number}`}
                onClick={() => setSelectedStep(step.number)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                  active
                    ? 'bg-[#E85D04] text-white shadow-sm dark:bg-[#FF7300] dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-[#E85D04]/50 hover:text-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-300 dark:hover:border-[#FF7300]/50 dark:hover:text-[#FFA600]'
                }`}
              >
                <span className="font-mono">{step.number}</span>
                <span>{step.stage}</span>
              </a>
            );
          })}
        </div>

        {/* Clean 9-Step Cards */}
        <div className="mt-7 space-y-5">
          {PUBLISHING_STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = selectedStep === step.number;

            return (
              <article
                id={`step-${step.number}`}
                key={step.number}
                onMouseEnter={() => setSelectedStep(step.number)}
                style={{ animationDelay: `${index * 40}ms` }}
                className={`vb-step-reveal scroll-mt-28 rounded-3xl border p-5 transition-all duration-300 sm:p-6 ${
                  isActive
                    ? 'border-[#E85D04]/70 bg-[#FFFDF9] shadow-md shadow-[#E85D04]/10 dark:border-[#FF7300]/60 dark:bg-[#0d1322]'
                    : 'border-orange-200/75 bg-white hover:border-[#E85D04]/50 dark:border-slate-800 dark:bg-[#0d1322]/85 dark:hover:border-[#FF7300]/45'
                }`}
              >
                {/* Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-mono text-sm font-black transition-colors ${
                        isActive
                          ? 'bg-[#E85D04] text-white dark:bg-[#FF7300] dark:text-slate-950'
                          : 'bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]'
                      }`}
                    >
                      {step.number}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FFA600]" />
                        <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
                          {step.stage}
                        </span>
                      </div>
                      <h2 className="text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl dark:text-white">
                        {step.title}
                      </h2>
                    </div>
                  </div>

                  {step.links && step.links.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {step.links.map((link) => (
                        <button
                          key={link.label}
                          type="button"
                          onClick={() => navigateTo(link.path, link.sectionId)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-orange-200 bg-[#FFF8F2] px-3 py-1 text-xs font-bold text-[#E85D04] transition hover:bg-[#E85D04] hover:text-white dark:border-slate-700 dark:bg-[#111827] dark:text-[#FFA600] dark:hover:bg-[#FF7300] dark:hover:text-slate-950"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Crisp 2-Column Action Split */}
                <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  <div className="rounded-2xl border border-orange-200/70 bg-[#FFF8F2] p-4 dark:border-slate-800 dark:bg-[#111827]">
                    <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
                      {companyName} Handles
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {step.studioTask}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#090d16]">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      <UserCheck className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
                      <span>Your Role</span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {step.authorTask}
                    </p>
                  </div>
                </div>

                {/* Clean Tags */}
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* After Publication Section */}
        <div className="mt-14 border-t border-orange-200/70 pt-10 dark:border-slate-800/90">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E85D04]/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
              After Release
            </span>
            <h2 className="mt-2.5 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              After Your Book Is{' '}
              <span className="text-[#E85D04] dark:text-[#FF7300]">Published</span>
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Launch day is just the beginning—stay backed with promotion, transparent royalties,
              and on-demand restocks.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {POST_LAUNCH_CARDS.map((card) => {
              const CardIcon = card.icon;
              return (
                <div
                  key={card.id}
                  className="flex flex-col justify-between rounded-3xl border border-orange-200/80 bg-[#FFFDF9] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#E85D04]/60 dark:border-slate-800 dark:bg-[#0d1322] dark:hover:border-[#FF7300]/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
                        {card.badge}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                        <CardIcon className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-extrabold text-slate-950 dark:text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {card.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
                      {card.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-[13px] dark:text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E85D04] dark:text-[#FF7300]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        card.id === 'copies'
                          ? navigateTo('/book-store')
                          : openWhatsApp(card.title)
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] transition hover:text-[#C2410C] dark:text-[#FFA600] dark:hover:text-[#FF7300]"
                    >
                      <span>{card.id === 'copies' ? 'Visit Book Store' : 'Talk to Team'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean Bottom CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-orange-200/90 bg-gradient-to-r from-[#FFF7F0] via-white to-[#FFF3E6] p-6 sm:p-8 lg:flex-row lg:items-center dark:border-slate-800 dark:from-[#0d1322] dark:via-[#111827] dark:to-[#0d1322]">
          <div className="max-w-xl space-y-1">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
              READY TO BEGIN?
            </span>
            <h3 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl dark:text-white">
              Take Step 01 With {companyName}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Share your book details today and get exact pricing with a clear publishing schedule.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigateTo('/service')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-orange-300 bg-white px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-900 transition hover:border-[#E85D04] hover:text-[#E85D04] sm:text-sm dark:border-slate-700 dark:bg-[#111827] dark:text-white dark:hover:border-[#FF7300] dark:hover:text-[#FFA600]"
            >
              <span>Explore Services</span>
            </button>

            <button
              type="button"
              onClick={() => openWhatsApp('Publishing Step 01 — Submit Book Details')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] sm:text-sm dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/25 dark:hover:bg-[#FFA600]"
            >
              <span>Submit Book Details</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublicationProcess;