import React, { useState } from 'react';
import {
  Percent,
  Layers,
  Globe2,
  Megaphone,
  Award,
  ShieldCheck,
  ArrowUpRight,
  Zap,
} from 'lucide-react';

export interface AuthorBenefitItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface WhyAuthorsChooseUsProps {
  brandName?: string;
  logoSrc?: string;
  items?: AuthorBenefitItem[];
  onStartJourney?: () => void;
}

const DEFAULT_AUTHOR_BENEFITS: AuthorBenefitItem[] = [
  {
    id: 'profit-share',
    number: '01',
    title: '100% Profit Share',
    description:
      'Keep full profit share with zero hidden costs instead of 8–12% traditional royalties.',
    icon: <Percent className="h-4 w-4" />,
  },
  {
    id: 'hybrid-pod',
    number: '02',
    title: 'Hybrid Print-on-Demand',
    description:
      'In-house stock control and reprints for sharper quality, speed, and sales flexibility.',
    icon: <Layers className="h-4 w-4" />,
  },
  {
    id: 'global-distribution',
    number: '03',
    title: 'Global Distribution',
    description:
      'Reach 150+ countries via Amazon, Flipkart, and major channels with transparent reporting.',
    icon: <Globe2 className="h-4 w-4" />,
  },
  {
    id: 'effective-marketing',
    number: '04',
    title: 'Effective Marketing',
    description:
      'Sponsored placements, fast fulfillment, promotional campaigns, and launch support.',
    icon: <Megaphone className="h-4 w-4" />,
  },
  {
    id: 'award-certified',
    number: '05',
    title: 'Quality & Recognition',
    description:
      'Structured editorial and print quality standards built for reader trust.',
    icon: <Award className="h-4 w-4" />,
  },
  {
    id: 'blockchain-timestamp',
    number: '06',
    title: 'Tamper-Proof Timestamping',
    description:
      'Verifiable digital proof of authorship and publication timeline for protection.',
    icon: <ShieldCheck className="h-4 w-4" />,
  },
];

const LEFT_PATHS = [
  'M 355 70 L 452 70 L 452 210 L 502 210',
  'M 355 210 L 502 210',
  'M 355 350 L 452 350 L 452 210 L 502 210',
];

const RIGHT_PATHS = [
  'M 698 210 L 748 210 L 748 70 L 845 70',
  'M 698 210 L 845 210',
  'M 698 210 L 748 210 L 748 350 L 845 350',
];

export const WhyAuthorsChooseUs: React.FC<WhyAuthorsChooseUsProps> = ({
  brandName = 'Advik Creations',
  logoSrc = '/logo.png',
  items = DEFAULT_AUTHOR_BENEFITS,
  onStartJourney,
}) => {
  const [logoError, setLogoError] = useState(false);
  const leftItems = items.slice(0, 3);
  const rightItems = items.slice(3, 6);

  return (
    <section
      id="why-authors-choose-us"
      style={{ backgroundColor: '#FFFFFF' }}
      className="relative flex w-full flex-col justify-center overflow-hidden border-t border-slate-200 bg-white py-6 text-slate-900 transition-colors duration-300 lg:min-h-[calc(100vh-80px)] lg:py-7 dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-100"
    >
      <style>{`
        @keyframes acElectricDash {
          0% {
            stroke-dashoffset: 180;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        @keyframes acElectricSurge {
          0%, 100% {
            filter: drop-shadow(0 0 2px rgba(26, 140, 255, 0.35));
          }
          50% {
            filter: drop-shadow(0 0 8px rgba(0, 82, 204, 0.75));
          }
        }
        @keyframes acCardZap {
          0%, 100% {
            transform: translateY(0px);
            box-shadow: 0 6px 20px -10px rgba(0, 82, 204, 0.18);
          }
          50% {
            transform: translateY(-2px);
            box-shadow: 0 12px 28px -8px rgba(26, 140, 255, 0.36);
          }
        }
        @keyframes acOrbitSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .ac-electric-beam {
          stroke-dasharray: 16 24;
          animation: acElectricDash 1.2s linear infinite, acElectricSurge 1.6s ease-in-out infinite;
        }
        .ac-card-zap {
          animation: acCardZap 2.6s ease-in-out infinite;
        }
        .ac-orbit-ring {
          animation: acOrbitSpin 7s linear infinite;
        }
      `}</style>

      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-5 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0052CC] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white dark:bg-[#FF7300] dark:text-slate-950">
              <Zap className="h-3 w-3 animate-bounce" />
              <span>{brandName}</span>
            </span>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
              Why Authors <span className="text-[#0052CC] dark:text-[#FF7300]">Choose Us</span>
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#0052CC] dark:text-[#FFA600]">
            <span className="h-2 w-2 animate-ping rounded-full bg-[#1A8CFF] dark:bg-[#FF7300]" />
            
          </span>
        </div>

        {/* Single-Window Connected Layout */}
        <div className="relative grid items-center gap-4 lg:grid-cols-12 lg:gap-4">
          {/* Animated Electric Current SVG + Moving Sparks */}
          <svg
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
            aria-hidden="true"
          >
            {/* Base Conduit Lines */}
            {[...LEFT_PATHS, ...RIGHT_PATHS].map((d, i) => (
              <path
                key={`base-${i}`}
                d={d}
                fill="none"
                strokeWidth="2.5"
                className="stroke-[#1A8CFF]/30 dark:stroke-[#FFA600]/25"
              />
            ))}

            {/* Animated Electric Current Beams */}
            {[...LEFT_PATHS, ...RIGHT_PATHS].map((d, i) => (
              <path
                key={`beam-${i}`}
                d={d}
                fill="none"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ animationDelay: `${i * 0.2}s` }}
                className="ac-electric-beam stroke-[#0052CC] dark:stroke-[#FF7300]"
              />
            ))}

            {/* Moving Electric Sparks Along Each Wire */}
            {LEFT_PATHS.map((d, i) => (
              <circle
                key={`left-spark-${i}`}
                r="5.5"
                className="fill-[#1A8CFF] dark:fill-[#FFA600]"
              >
                <animateMotion
                  path={d}
                  dur="1.4s"
                  begin={`${i * 0.35}s`}
                  repeatCount="indefinite"
                />
              </circle>
            ))}

            {RIGHT_PATHS.map((d, i) => (
              <circle
                key={`right-spark-${i}`}
                r="5.5"
                className="fill-[#0052CC] dark:fill-[#FF7300]"
              >
                <animateMotion
                  path={d}
                  dur="1.4s"
                  begin={`${0.7 + i * 0.35}s`}
                  repeatCount="indefinite"
                />
              </circle>
            ))}

            {/* Hub Terminal Nodes */}
            <circle cx="502" cy="210" r="6" className="fill-[#0052CC] dark:fill-[#FF7300]" />
            <circle cx="698" cy="210" r="6" className="fill-[#0052CC] dark:fill-[#FF7300]" />
          </svg>

          {/* Left 3 Colored Cards */}
          <div className="z-10 space-y-3 lg:col-span-4">
            {leftItems.map((item, idx) => (
              <div
                key={item.id}
                style={{ animationDelay: `${idx * 0.35}s` }}
                className="ac-card-zap group rounded-2xl border-2 border-[#0052CC]/35 bg-[#EEF5FF] p-3.5 transition-all duration-300 hover:border-[#0052CC] hover:bg-[#E2EEFF] dark:border-[#FF7300]/35 dark:bg-[#17120d] dark:hover:border-[#FF7300] dark:hover:bg-[#221910]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0052CC] text-white shadow-xs dark:bg-[#FF7300] dark:text-slate-950">
                      {item.icon}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-950 sm:text-[15px] dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#0052CC]/15 px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#0052CC] dark:bg-[#FF7300]/20 dark:text-[#FFA600]">
                    {item.number}
                  </span>
                </div>
                <p className="mt-1.5 pl-10.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Center Circle Logo Card */}
          <div className="z-10 flex flex-col items-center justify-center lg:col-span-4">
            <div className="h-4 w-0.5 border-l-2 border-dashed border-[#0052CC] dark:border-[#FF7300] lg:hidden" />

            <div className="w-full max-w-xs rounded-3xl border-2 border-[#0052CC] bg-[#EBF3FF] p-5 text-center shadow-[0_16px_42px_-12px_rgba(0,82,204,0.32)] dark:border-[#FF7300] dark:bg-[#18120c] dark:shadow-2xl">
              <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
                <div className="ac-orbit-ring absolute inset-0 rounded-full border-2 border-dashed border-[#0052CC] dark:border-[#FF7300]" />
                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-[#1A8CFF] bg-white p-2.5 shadow-sm dark:border-[#FFA600] dark:bg-[#0d1424]">
                  {!logoError ? (
                    <img
                      src={logoSrc}
                      alt={`${brandName} logo`}
                      onError={() => setLogoError(true)}
                      className="h-full w-full rounded-full object-contain"
                    />
                  ) : (
                    <span className="text-xl font-black text-[#0052CC] dark:text-[#FF7300]">
                      AC
                    </span>
                  )}
                </div>
              </div>

              <h3 className="mt-3.5 text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
                {brandName}
              </h3>

              <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-300">
                All 6 publishing pillars powered through one connected hub.
              </p>

              <button
                type="button"
                onClick={onStartJourney}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0052CC] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#003d99] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600] cursor-pointer"
              >
                <span>Start your publishing journey</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="h-4 w-0.5 border-l-2 border-dashed border-[#0052CC] dark:border-[#FF7300] lg:hidden" />
          </div>

          {/* Right 3 Colored Cards */}
          <div className="z-10 space-y-3 lg:col-span-4">
            {rightItems.map((item, idx) => (
              <div
                key={item.id}
                style={{ animationDelay: `${(idx + 3) * 0.35}s` }}
                className="ac-card-zap group rounded-2xl border-2 border-[#0052CC]/35 bg-[#EEF5FF] p-3.5 transition-all duration-300 hover:border-[#0052CC] hover:bg-[#E2EEFF] dark:border-[#FF7300]/35 dark:bg-[#17120d] dark:hover:border-[#FF7300] dark:hover:bg-[#221910]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0052CC] text-white shadow-xs dark:bg-[#FF7300] dark:text-slate-950">
                      {item.icon}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-950 sm:text-[15px] dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#0052CC]/15 px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#0052CC] dark:bg-[#FF7300]/20 dark:text-[#FFA600]">
                    {item.number}
                  </span>
                </div>
                <p className="mt-1.5 pl-10.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyAuthorsChooseUs;