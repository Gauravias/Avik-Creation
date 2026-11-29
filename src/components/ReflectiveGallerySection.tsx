import type { FC } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';

export interface BookDesignShowcaseItem {
  id: string;
  code: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string;
  image: string;
  imageAlt: string;
}

interface ReflectiveGallerySectionProps {
  items?: BookDesignShowcaseItem[];
  companyName?: string;
  onSelectBook?: (title: string) => void;
}

const DEFAULT_SHOWCASE_ITEMS: BookDesignShowcaseItem[] = [
  {
    id: 'book-01',
    code: '01',
    category: 'BOOK DESIGN & COVERS',
    title: 'Book Cover Craft',
    subtitle: 'Editorial & Cover Design',
    description: 'Clean typography, print-ready bleed, and balanced book design.',
    specs: 'Book Design',
    image: '/book1.png',
    imageAlt: 'Book cover design showcase',
  },
  {
    id: 'book-02',
    code: '02',
    category: 'BOOK DESIGN & COVERS',
    title: 'Edition Layout System',
    subtitle: 'Interior & Cover Styling',
    description: 'Consistent spreads, chapter openings, and crisp visual hierarchy.',
    specs: 'Book Design',
    image: '/book2.png',
    imageAlt: 'Book cover and layout design',
  },
  {
    id: 'book-03',
    code: '03',
    category: 'INDESIGN & CORELDRAW',
    title: 'Design Studio Workflow',
    subtitle: 'InDesign, CorelDRAW & Markup',
    description: 'Crafted using Adobe InDesign, CorelDRAW, and precision markup design.',
    specs: 'Book & Markup Design',
    image: '/book3.png',
    imageAlt: 'Designer working on book layout using InDesign and CorelDRAW',
  },
  {
    id: 'book-04',
    code: '04',
    category: 'BOOK PRINTING',
    title: 'Precision Press Run',
    subtitle: 'Book Printing & Finishing',
    description: 'Smooth press production from proof check to sharp printed books.',
    specs: 'Book Printing',
    image: '/book4.png',
    imageAlt: 'Book sheets and editions going into printing press machine',
  },
  {
    id: 'book-05',
    code: '05',
    category: 'BOOK PUBLISHING',
    title: 'Author Publishing Desk',
    subtitle: 'End-to-End Book Publishing',
    description: 'Publishing workflows built to take manuscripts to readers smoothly.',
    specs: 'Book Publishing',
    image: '/book5.png',
    imageAlt: 'Author publishing a book with Vagmine Books',
  },
  {
    id: 'book-06',
    code: '06',
    category: 'POSTER & MARKUP DESIGN',
    title: 'Mockup & Poster Studio',
    subtitle: 'Poster Design & Mockup Craft',
    description: 'Eye-catching poster design, campaign visuals, and realistic mockups.',
    specs: 'Poster & Markup Design',
    image: '/book6.png',
    imageAlt: 'Creating mockup image design and promotional posters',
  },
  {
    id: 'book-07',
    code: '07',
    category: 'WEB, APP & CONTENT',
    title: 'Web, App & Content Hub',
    subtitle: 'Website, App Design & Marketing',
    description: 'Digital marketing, content creation, website design, and app design.',
    specs: 'Web, App & Digital',
    image: '/book7.png',
    imageAlt: 'Working on website design and app design interface',
  },
];

const ONE_PLACE_HIGHLIGHTS = [
  'Book publishing & book printing',
  'Book design, poster design & markup design',
  'Digital marketing & content creation',
  'Website design & app design in one place',
];

export const ReflectiveGallerySection: FC<ReflectiveGallerySectionProps> = ({
  items = DEFAULT_SHOWCASE_ITEMS,
  companyName = 'Vagmine Books',
  onSelectBook,
}) => {
  const sourceList = items.length > 0 ? items : DEFAULT_SHOWCASE_ITEMS;
  const col1Base = [sourceList[0], sourceList[3], sourceList[6]].filter(Boolean);
  const col2Base = [sourceList[1], sourceList[4], sourceList[2]].filter(Boolean);
  const col3Base = [sourceList[2], sourceList[5], sourceList[0]].filter(Boolean);

  const col1Loop = [...col1Base, ...col1Base];
  const col2Loop = [...col2Base, ...col2Base];
  const col3Loop = [...col3Base, ...col3Base];

  const primaryActionTitle = sourceList[0]?.title ?? 'Vagmine Books Studio';

  return (
    <section
      id="our-latest-book-design"
      className="relative flex w-full flex-col justify-center overflow-hidden bg-white py-8 text-slate-900 transition-colors duration-300 lg:min-h-[calc(100vh-80px)] lg:py-10 dark:bg-[#090d16] dark:text-slate-100"
    >
      <style>{`
        @keyframes vbColDown {
          0% {
            transform: translate3d(0, -50%, 0);
          }
          100% {
            transform: translate3d(0, 0%, 0);
          }
        }
        @keyframes vbColUp {
          0% {
            transform: translate3d(0, 0%, 0);
          }
          100% {
            transform: translate3d(0, -50%, 0);
          }
        }
        .vb-marquee-down {
          animation: vbColDown 24s linear infinite;
          will-change: transform;
        }
        .vb-marquee-up {
          animation: vbColUp 24s linear infinite;
          will-change: transform;
        }
        .vb-marquee-wrap:hover .vb-marquee-down,
        .vb-marquee-wrap:hover .vb-marquee-up {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .vb-marquee-down,
          .vb-marquee-up {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* LEFT SIDE — One-Place Studio Copy */}
          <div className="space-y-5 lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E85D04]/20 bg-[#E85D04]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{companyName} · Established 2021</span>
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                Everything You Create,{' '}
                <span className="text-[#E85D04] dark:text-[#FF7300]">All in One Place</span>
                <span className="mt-1.5 block text-xl font-bold text-slate-800 sm:text-2xl dark:text-slate-200">
                  Crafted by {companyName} Since 2021.
                </span>
              </h2>

              <p className="max-w-xl text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
                From the first page to digital launch, {companyName} brings book publishing, book
                printing, digital marketing, and content creation together with book design,
                poster design, markup design, website design, and app design.
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {ONE_PLACE_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl border border-orange-200/70 bg-[#FFF8F2] p-3 dark:border-slate-800 dark:bg-[#111827]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D04] dark:text-[#FF7300]" />
                  <span className="text-xs font-bold leading-snug text-slate-900 sm:text-[13px] dark:text-slate-100">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border-l-4 border-[#E85D04] bg-orange-50/80 px-4 py-3 text-xs font-semibold leading-relaxed text-slate-800 dark:border-[#FF7300] dark:bg-[#111827] dark:text-slate-200 sm:text-sm">
              “A complete creative and publishing home since 2021—no scattered teams, just one
              connected workflow from print and design to content, marketing, web, and apps.”
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSelectBook?.(primaryActionTitle)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] sm:text-sm dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/25 dark:hover:bg-[#FFA600]"
              >
                <span>Explore {companyName}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* RIGHT SIDE — 3 Columns Premium Editorial Gallery */}
          <div className="vb-marquee-wrap relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 bg-gradient-to-b from-white via-white/70 to-transparent dark:from-[#090d16] dark:via-[#090d16]/75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 bg-gradient-to-t from-white via-white/70 to-transparent dark:from-[#090d16] dark:via-[#090d16]/75"
            />

            <div className="grid h-[460px] grid-cols-3 gap-2.5 overflow-hidden rounded-3xl border border-orange-200/80 bg-[#FFF8F2] p-2.5 shadow-sm sm:h-[520px] sm:gap-3 sm:p-3 dark:border-slate-800 dark:bg-[#0d1322]">
              {/* Column 1: Up to Down */}
              <div className="overflow-hidden">
                <div className="vb-marquee-down flex flex-col gap-2.5 sm:gap-3">
                  {col1Loop.map((item, idx) => (
                    <button
                      key={`c1-${item.id}-${idx}`}
                      type="button"
                      onClick={() => onSelectBook?.(item.title)}
                      className="group relative h-[142px] w-full shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-900 text-left shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-[#E85D04]/60 hover:shadow-md sm:h-[158px] dark:border-slate-800 dark:hover:border-[#FF7300]/60"
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <div className="relative z-10 flex h-full flex-col justify-between p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-white/90 px-2 py-0.5 font-mono text-[10px] font-extrabold text-slate-900 backdrop-blur-xs">
                            {item.code}
                          </span>
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E85D04]/90 text-white opacity-90 transition group-hover:scale-105 group-hover:bg-[#F48C06] dark:bg-[#FF7300]/95 dark:text-slate-950">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                        <div>
                          <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#FFA600]">
                            {item.specs}
                          </p>
                          <p className="line-clamp-1 text-xs font-bold text-white">
                            {item.title}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Column 2 (Middle): Opposite — Down to Up */}
              <div className="overflow-hidden">
                <div className="vb-marquee-up flex flex-col gap-2.5 sm:gap-3">
                  {col2Loop.map((item, idx) => (
                    <button
                      key={`c2-${item.id}-${idx}`}
                      type="button"
                      onClick={() => onSelectBook?.(item.title)}
                      className="group relative h-[142px] w-full shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[#E85D04]/30 bg-slate-900 text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#E85D04] hover:shadow-md sm:h-[158px] dark:border-[#FF7300]/30 dark:hover:border-[#FF7300]"
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-[#E85D04]/15 to-transparent"
                      />
                      <div className="relative z-10 flex h-full flex-col justify-between p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-[#E85D04] px-2 py-0.5 font-mono text-[10px] font-extrabold text-white dark:bg-[#FF7300] dark:text-slate-950">
                            {item.code}
                          </span>
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-slate-950 backdrop-blur-xs transition group-hover:scale-105">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                        <div>
                          <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#FFA600]">
                            {item.specs}
                          </p>
                          <p className="line-clamp-1 text-xs font-bold text-white">
                            {item.title}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Column 3: Up to Down */}
              <div className="overflow-hidden">
                <div className="vb-marquee-down flex flex-col gap-2.5 sm:gap-3">
                  {col3Loop.map((item, idx) => (
                    <button
                      key={`c3-${item.id}-${idx}`}
                      type="button"
                      onClick={() => onSelectBook?.(item.title)}
                      className="group relative h-[142px] w-full shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-900 text-left shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-[#E85D04]/60 hover:shadow-md sm:h-[158px] dark:border-slate-800 dark:hover:border-[#FF7300]/60"
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <div className="relative z-10 flex h-full flex-col justify-between p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-white/90 px-2 py-0.5 font-mono text-[10px] font-extrabold text-slate-900 backdrop-blur-xs">
                            {item.code}
                          </span>
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E85D04]/90 text-white opacity-90 transition group-hover:scale-105 group-hover:bg-[#F48C06] dark:bg-[#FF7300]/95 dark:text-slate-950">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                        <div>
                          <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#FFA600]">
                            {item.specs}
                          </p>
                          <p className="line-clamp-1 text-xs font-bold text-white">
                            {item.title}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReflectiveGallerySection;