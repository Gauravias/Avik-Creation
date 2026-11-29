import { useState } from 'react';
import type { FC, ReactNode } from 'react';
import {
  BookOpen,
  Layers,
  Megaphone,
  Globe2,
  Award,
  ShieldCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export interface AuthorBenefitItem {
  id: string;
  number: string;
  code: string;
  title: string;
  description: string;
  icon: ReactNode;
}

interface WhyAuthorsChooseUsProps {
  brandName?: string;
  items?: AuthorBenefitItem[];
  onStartJourney?: (selectedTitle?: string) => void;
}

const VagmineLogoMark: FC<{ className?: string }> = ({ className = 'h-7 w-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="36" height="36" rx="10" fill="currentColor" fillOpacity="0.14" />
    <path
      d="M8.5 11.5L18 26.5L27.5 11.5"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.5 11.5L18 19L22.5 11.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.75"
    />
    <circle cx="28.5" cy="9.5" r="2.5" fill="#5E4CE6" />
  </svg>
);

const DEFAULT_AUTHOR_BENEFITS: AuthorBenefitItem[] = [
  {
    id: 'publishing-printing',
    number: '01',
    code: 'PRESS 01',
    title: 'Publishing & Printing',
    description:
      'End-to-end book publishing and crisp book printing since 2021 with clean production.',
    icon: <BookOpen className="h-4 w-4" />,
  },
  {
    id: 'book-poster-markup',
    number: '02',
    code: 'DESIGN 02',
    title: 'Book, Poster & Markup Design',
    description:
      'Book design, poster design, and precision markup design crafted for print & digital.',
    icon: <Layers className="h-4 w-4" />,
  },
  {
    id: 'marketing-content',
    number: '03',
    code: 'GROWTH 03',
    title: 'Digital Marketing & Content',
    description:
      'Digital marketing and content creation built to grow visibility and reader reach.',
    icon: <Megaphone className="h-4 w-4" />,
  },
  {
    id: 'web-app-design',
    number: '04',
    code: 'WEB & APP 04',
    title: 'Website & App Design',
    description:
      'Modern website design and intuitive app design tailored for authors and brands.',
    icon: <Globe2 className="h-4 w-4" />,
  },
  {
    id: 'established-2021',
    number: '05',
    code: 'EST. 2021',
    title: 'Trusted Since 2021',
    description:
      'Consistent quality across publishing, printing, media, and digital studio work.',
    icon: <Award className="h-4 w-4" />,
  },
  {
    id: 'all-in-one-hub',
    number: '06',
    code: 'ONE PLACE 06',
    title: 'All Work in One Place',
    description:
      'Publishing, printing, marketing, content, book, poster, markup, web & app design.',
    icon: <ShieldCheck className="h-4 w-4" />,
  },
];

// Continuous 45-degree PCB traces from center hub (x=420 / x=700) to exact card ports (x=318 / x=802)
const CIRCUIT_TRACES = [
  { idx: 0, d: 'M 420 242 L 378 242 L 348 96 L 318 96', portX: 318, portY: 96, hubX: 420, hubY: 242 },
  { idx: 1, d: 'M 420 280 L 318 280', portX: 318, portY: 280, hubX: 420, hubY: 280 },
  { idx: 2, d: 'M 420 318 L 378 318 L 348 464 L 318 464', portX: 318, portY: 464, hubX: 420, hubY: 318 },
  { idx: 3, d: 'M 700 242 L 742 242 L 772 96 L 802 96', portX: 802, portY: 96, hubX: 700, hubY: 242 },
  { idx: 4, d: 'M 700 280 L 802 280', portX: 802, portY: 280, hubX: 700, hubY: 280 },
  { idx: 5, d: 'M 700 318 L 742 318 L 772 464 L 802 464', portX: 802, portY: 464, hubX: 700, hubY: 318 },
];

export const WhyAuthorsChooseUs: FC<WhyAuthorsChooseUsProps> = ({
  brandName = 'Vagmine Books',
  items = DEFAULT_AUTHOR_BENEFITS,
  onStartJourney,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const safeItems = items.length >= 6 ? items : DEFAULT_AUTHOR_BENEFITS;
  const current = safeItems[activeIdx] ?? safeItems[0];

  const prevService = () =>
    setActiveIdx((prev) => (prev - 1 + safeItems.length) % safeItems.length);
  const nextService = () =>
    setActiveIdx((prev) => (prev + 1) % safeItems.length);

  return (
    <section
      id="why-authors-choose-us"
      className="relative w-full overflow-hidden border-b border-orange-200/80 bg-[#FFF8F2] py-20 text-slate-900 transition-colors duration-300 sm:py-24 dark:border-slate-800/90 dark:bg-[#090d16] dark:text-slate-100"
    >
      <style>{`
        @keyframes vb-pcb-flow {
          0% {
            stroke-dashoffset: 240;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        .vb-pcb-pulse {
          stroke-dasharray: 42 198;
          animation: vb-pcb-flow 2.4s linear infinite;
        }
        .vb-pcb-pulse-fast {
          stroke-dasharray: 64 176;
          animation: vb-pcb-flow 1.35s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .vb-pcb-pulse, .vb-pcb-pulse-fast {
            animation: none !important;
          }
        }
      `}</style>

      {/* Subtle Dot Matrix Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 dark:opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(rgba(232, 93, 4, 0.18) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E85D04]/25 bg-white px-3.5 py-1 shadow-2xs dark:border-[#FF7300]/30 dark:bg-[#111827]">
            <span className="h-2 w-2 rounded-full bg-[#E85D04] dark:bg-[#FF7300]" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E85D04] dark:text-[#FFA600]">
              {brandName} · Established 2021
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Why Authors{' '}
            <span className="text-[#E85D04] dark:text-[#FF7300]">Choose Us</span>
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Book publishing, book printing, digital marketing, content creation, book design,
            poster design, markup design, website design &amp; app design in one place.
          </p>
        </div>

        {/* DESKTOP CIRCUIT BOARD HUB */}
        <div className="relative mx-auto hidden h-[560px] max-w-[1120px] lg:block">
          <svg
            viewBox="0 0 1120 560"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="vagmineTraceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E85D04" />
                <stop offset="50%" stopColor="#FF7300" />
                <stop offset="100%" stopColor="#5E4CE6" />
              </linearGradient>
              <filter id="vagmineTraceGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Outer Framing Trace */}
            <path
              d="M 28 32 L 180 32 L 200 18 L 920 18 L 940 32 L 1092 32 L 1092 528 L 940 528 L 920 542 L 200 542 L 180 528 L 28 528 Z"
              className="stroke-orange-200/90 dark:stroke-slate-800/80"
              strokeWidth="1.5"
            />

            {/* All 6 Continuous 45-degree PCB Paths */}
            {CIRCUIT_TRACES.map((trace) => {
              const isSelected = activeIdx === trace.idx;
              return (
                <g key={trace.idx}>
                  <path
                    d={trace.d}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={isSelected ? '4.5' : '3'}
                    className={
                      isSelected
                        ? 'stroke-[#E85D04]/30 transition-all duration-300 dark:stroke-[#FF7300]/40'
                        : 'stroke-slate-300/90 transition-all duration-300 dark:stroke-slate-800'
                    }
                  />

                  <path
                    d={trace.d}
                    stroke="url(#vagmineTraceGrad)"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={isSelected ? '3.5' : '2.2'}
                    filter={isSelected ? 'url(#vagmineTraceGlow)' : undefined}
                    className={isSelected ? 'vb-pcb-pulse-fast' : 'vb-pcb-pulse'}
                  />

                  <circle
                    cx={trace.hubX}
                    cy={trace.hubY}
                    r={isSelected ? '5' : '3.5'}
                    fill={isSelected ? '#5E4CE6' : '#E85D04'}
                  />

                  <circle
                    cx={trace.portX}
                    cy={trace.portY}
                    r={isSelected ? '5.5' : '4'}
                    fill={isSelected ? '#E85D04' : '#FF7300'}
                  />
                </g>
              );
            })}
          </svg>

          {/* LEFT 3 SERVICE MODULES */}
          {safeItems.slice(0, 3).map((service, idx) => {
            const isSelected = activeIdx === idx;
            const topPositions = ['top-[18px]', 'top-[202px]', 'top-[386px]'];

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`absolute left-[22px] ${topPositions[idx]} flex h-[156px] w-[296px] cursor-pointer flex-col justify-between rounded-2xl p-4 transition-all duration-300 ${
                  isSelected
                    ? '-translate-y-0.5 border-2 border-[#E85D04] bg-white shadow-[0_18px_40px_-12px_rgba(232,93,4,0.28)] dark:border-[#FF7300] dark:bg-[#111827] dark:shadow-[0_18px_40px_-12px_rgba(255,115,0,0.25)]'
                    : 'border border-orange-200/80 bg-white/95 shadow-xs hover:border-[#E85D04]/60 dark:border-slate-800 dark:bg-[#111827]/90 dark:hover:border-[#FF7300]/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                        isSelected
                          ? 'bg-[#E85D04] text-white dark:bg-[#FF7300] dark:text-slate-950'
                          : 'bg-slate-900 text-white dark:bg-slate-800 dark:text-[#FFA600]'
                      }`}
                    >
                      {service.icon}
                    </div>
                    <span className="font-mono text-[10px] font-bold tracking-wider text-slate-400">
                      {service.code}
                    </span>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isSelected
                        ? 'animate-ping bg-[#E85D04] dark:bg-[#FF7300]'
                        : 'bg-[#FF7300]/70'
                    }`}
                  />
                </div>

                <div>
                  <h3 className="text-[15px] font-extrabold leading-tight text-slate-950 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}

          {/* CENTER PROCESSOR CONSOLE: VAGMINE BOOKS */}
          <div className="absolute left-1/2 top-1/2 flex h-[340px] w-[280px] -translate-x-1/2 -translate-y-1/2 flex-col justify-between rounded-[28px] border-2 border-orange-200/90 bg-gradient-to-b from-white via-[#FFFBF7] to-[#FFF2E6] p-6 shadow-[0_28px_65px_-15px_rgba(15,23,42,0.2)] dark:border-slate-700 dark:from-[#111827] dark:via-[#111827] dark:to-[#090d16] dark:shadow-[0_28px_65px_-15px_rgba(0,0,0,0.8)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#E85D04] dark:bg-[#FF7300]" />
                <span className="h-2 w-2 rounded-full bg-[#5E4CE6]" />
                <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E85D04] text-white shadow-xs dark:bg-[#FF7300] dark:text-slate-950">
                <VagmineLogoMark className="h-6 w-6" />
              </div>
            </div>

            <div className="my-auto">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E85D04] dark:text-[#FFA600]">
                EST. 2021 · STUDIO HUB
              </p>
              <h3 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">
                {brandName}
              </h3>
              <p className="mt-0.5 text-xs font-bold text-[#5E4CE6] dark:text-indigo-400">
                {current.title}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {current.description}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between rounded-xl bg-slate-950 p-1.5 text-white shadow-inner dark:border dark:border-slate-800 dark:bg-[#090d16]">
                <button
                  type="button"
                  onClick={prevService}
                  aria-label="Previous service"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5 truncate px-2">
                  <span className="shrink-0 text-[#FFA600]">{current.icon}</span>
                  <span className="truncate font-mono text-[10px] font-bold uppercase tracking-wider">
                    {current.title}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={nextService}
                  aria-label="Next service"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onStartJourney?.(current.title)}
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#E85D04] py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
              >
                <span>Start Journey</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* RIGHT 3 SERVICE MODULES */}
          {safeItems.slice(3, 6).map((service, rIdx) => {
            const actualIdx = rIdx + 3;
            const isSelected = activeIdx === actualIdx;
            const topPositions = ['top-[18px]', 'top-[202px]', 'top-[386px]'];

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveIdx(actualIdx)}
                onClick={() => setActiveIdx(actualIdx)}
                className={`absolute right-[22px] ${topPositions[rIdx]} flex h-[156px] w-[296px] cursor-pointer flex-col justify-between rounded-2xl p-4 transition-all duration-300 ${
                  isSelected
                    ? '-translate-y-0.5 border-2 border-[#E85D04] bg-white shadow-[0_18px_40px_-12px_rgba(232,93,4,0.28)] dark:border-[#FF7300] dark:bg-[#111827] dark:shadow-[0_18px_40px_-12px_rgba(255,115,0,0.25)]'
                    : 'border border-orange-200/80 bg-white/95 shadow-xs hover:border-[#E85D04]/60 dark:border-slate-800 dark:bg-[#111827]/90 dark:hover:border-[#FF7300]/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                        isSelected
                          ? 'bg-[#E85D04] text-white dark:bg-[#FF7300] dark:text-slate-950'
                          : 'bg-slate-900 text-white dark:bg-slate-800 dark:text-[#FFA600]'
                      }`}
                    >
                      {service.icon}
                    </div>
                    <span className="font-mono text-[10px] font-bold tracking-wider text-slate-400">
                      {service.code}
                    </span>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isSelected
                        ? 'animate-ping bg-[#E85D04] dark:bg-[#FF7300]'
                        : 'bg-[#FF7300]/70'
                    }`}
                  />
                </div>

                <div>
                  <h3 className="text-[15px] font-extrabold leading-tight text-slate-950 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE & TABLET VIEW */}
        <div className="space-y-6 lg:hidden">
          <div className="rounded-3xl border-2 border-[#E85D04] bg-white p-6 text-center shadow-lg dark:border-[#FF7300] dark:bg-[#111827]">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E85D04] text-white shadow-md dark:bg-[#FF7300] dark:text-slate-950">
              <VagmineLogoMark className="h-7 w-7" />
            </div>
            <h3 className="mt-3 text-2xl font-black tracking-tight text-slate-950 dark:text-white">
              {brandName}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Established 2021 · Publishing, Printing, Marketing, Content &amp; Design
            </p>
          </div>

          <div className="relative space-y-4 pl-7">
            <div className="absolute bottom-2 left-3 top-2 w-1 rounded-full bg-gradient-to-b from-[#E85D04] via-[#5E4CE6] to-[#FF7300]" />

            {safeItems.map((service) => (
              <div
                key={service.id}
                className="relative rounded-2xl border border-orange-200/80 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-[#111827]"
              >
                <span className="absolute -left-4 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-[#E85D04] dark:bg-[#FF7300]" />
                <span className="absolute -left-[21px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#5E4CE6] ring-2 ring-white dark:ring-[#090d16]" />

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E85D04] text-white dark:bg-[#FF7300] dark:text-slate-950">
                    {service.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-extrabold text-slate-950 dark:text-white">
                        {service.title}
                      </h4>
                      <span className="font-mono text-[10px] font-bold text-[#E85D04] dark:text-[#FFA600]">
                        {service.code}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyAuthorsChooseUs;