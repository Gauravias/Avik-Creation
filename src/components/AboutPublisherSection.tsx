import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Cpu,
  Globe,
  IndianRupee,
  ShieldCheck,
} from 'lucide-react';

interface AboutPublisherSectionProps {
  imageSrc?: string;
  companyName?: string;
  onChoosePlan?: () => void;
  onOpenCalculator?: () => void;
}

const PETAL_INDICES = Array.from({ length: 16 }, (_, idx) => idx);

const HIGHLIGHTS = [
  {
    icon: Cpu,
    title: 'New-age, tech-driven',
    detail: 'Hybrid POD, stock & in-house sales.',
  },
  {
    icon: Globe,
    title: '150+ countries reach',
    detail: 'Amazon, Flipkart & global stores.',
  },
  {
    icon: IndianRupee,
    title: '100% profit share',
    detail: 'Full earnings under your copyright.',
  },
  {
    icon: ShieldCheck,
    title: 'ISO 9001:2015 certified',
    detail: 'Structured print & publishing quality.',
  },
  {
    icon: BookOpen,
    title: 'Blockchain timestamping',
    detail: 'Verifiable authorship & edition proof.',
  },
  {
    icon: Award,
    title: 'Award-winning publisher',
    detail: 'BREW Readers Choice 2024–25 & more.',
  },
];

export const AboutPublisherSection: React.FC<AboutPublisherSectionProps> = ({
  imageSrc = '/girl.png',
  companyName = 'Advik Creations',
  onChoosePlan,
  onOpenCalculator,
}) => {
  return (
    <section
      id="about-publisher"
      className="relative flex w-full items-center overflow-x-clip bg-white pt-10 pb-8 text-slate-900 transition-colors duration-300 lg:min-h-[calc(100vh-80px)] lg:py-8 dark:bg-[#090d16] dark:text-slate-100"
    >
      <style>{`
        @keyframes ac-flower-turn {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes ac-girl-float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        .ac-flower-rotor {
          animation: ac-flower-turn 95s linear infinite;
          transform-origin: center;
        }
        .ac-flower-petal {
          position: absolute;
          inset: calc(var(--i) * 2.65%);
          border-radius: 36%;
          background: linear-gradient(
            142deg,
            #DBEAFE -18%,
            #60A5FA 12%,
            #1A8CFF 50%,
            #0052CC 100%
          );
          transform: rotate(calc(var(--i) * 17deg));
          box-shadow:
            inset 2px 3px 3px rgba(255, 255, 255, 0.55),
            inset -3px -5px 8px rgba(0, 51, 128, 0.2),
            8px 14px 20px rgba(0, 82, 204, 0.16);
        }
        .dark .ac-flower-petal {
          background: linear-gradient(
            142deg,
            #FFEDD5 -18%,
            #FFA600 12%,
            #FF7300 52%,
            #C2410C 100%
          );
          box-shadow:
            inset 2px 3px 3px rgba(255, 255, 255, 0.35),
            inset -3px -5px 8px rgba(124, 45, 18, 0.35),
            8px 14px 22px rgba(255, 115, 0, 0.22);
        }
        @media (prefers-reduced-motion: reduce) {
          .ac-flower-rotor, .ac-girl-float {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT SIDE — Full head visible + flower sculpture behind girl.png */}
          <div className="relative flex items-end justify-center pt-6 sm:pt-8 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none relative mt-6 h-[290px] w-[290px] -rotate-12 sm:h-[340px] sm:w-[340px] lg:h-[370px] lg:w-[370px]"
            >
              <div className="ac-flower-rotor absolute inset-0">
                {PETAL_INDICES.map((i) => (
                  <div
                    key={i}
                    className="ac-flower-petal"
                    style={{ '--i': i } as React.CSSProperties}
                  />
                ))}
              </div>
            </div>

            <div className="ac-girl-float pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-center">
              <img
                src={imageSrc}
                alt={`${companyName} author showcase`}
                className="max-h-[340px] w-auto object-contain object-top drop-shadow-[0_14px_26px_rgba(15,23,42,0.22)] sm:max-h-[400px] lg:max-h-[430px] dark:drop-shadow-[0_16px_32px_rgba(0,0,0,0.65)]"
              />
            </div>
          </div>

          {/* RIGHT SIDE — Clean, airy, easy-to-read content */}
          <div className="space-y-4 lg:col-span-7">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0052CC]/20 bg-[#0052CC]/10 px-3.5 py-1 text-xs font-bold tracking-wide text-[#0052CC] dark:border-[#FF7300]/25 dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                <span>Since 2014</span>
                <span>•</span>
                <span>Publish with {companyName}</span>
              </span>

              <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-3xl lg:text-[34px] dark:text-white">
                Publish with{' '}
                <span className="text-[#0052CC] dark:text-[#FF7300]">{companyName}</span>
              </h2>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {companyName} is a new-age, technology-driven publisher catering to authors
                worldwide. We operate a hybrid Print-on-Demand model—keeping stock, controlling
                reprints, and handling ecommerce sales in-house for better quality and marketing
                flexibility.
              </p>
            </div>

            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {HIGHLIGHTS.map(({ icon: Icon, title, detail }) => (
                <li
                  key={title}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-2xs transition-colors dark:border-slate-800 dark:bg-[#111827]"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0052CC]/12 text-[#0052CC] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1 text-xs font-extrabold leading-snug text-slate-900 sm:text-[13px] dark:text-white">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0052CC] dark:text-[#FF7300]" />
                        <span className="truncate">{title}</span>
                      </p>
                      <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                        {detail}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (onChoosePlan) {
                    onChoosePlan();
                  } else {
                    document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#0052CC] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#0052CC]/25 transition hover:bg-[#003d99] sm:text-sm dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/25 dark:hover:bg-[#FFA600] cursor-pointer"
              >
                <span>Choose your plan</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onOpenCalculator) {
                    onOpenCalculator();
                  } else {
                    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#0052CC] bg-white px-5 py-2.5 text-xs font-bold text-[#0052CC] transition hover:bg-[#0052CC] hover:text-white sm:text-sm dark:border-[#FF7300] dark:bg-transparent dark:text-[#FFA600] dark:hover:bg-[#FF7300] dark:hover:text-slate-950 cursor-pointer"
              >
                <Calculator className="h-4 w-4" />
                <span>Royalty calculator</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};