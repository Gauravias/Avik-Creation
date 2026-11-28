import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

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
  logoSrc?: string;
  onSelectBook?: (title: string) => void;
}

const DEFAULT_FIVE_BOOK_DESIGNS: BookDesignShowcaseItem[] = [
  {
    id: 'book-01',
    code: '01',
    category: 'COVER & EDITORIAL LAYOUT',
    title: 'Modern Author Guide',
    subtitle: 'Print-Safe Bleed & Clean Typography Hierarchy',
    description:
      'Balanced cover composition, high-contrast title framing, and structured interior margins crafted for smooth reading across print and digital editions.',
    specs: '6×9" & A5 · CMYK Print Ready',
    image:
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Modern hardcover book design and editorial spread',
  },
  {
    id: 'book-02',
    code: '02',
    category: 'HYBRID POD TYPESETTING',
    title: 'Zero Stock Publishing',
    subtitle: 'Consistent Interior Rhythm & Chapter Openers',
    description:
      'Engineered for print-on-demand workflows with crisp chapter headers, generous line spacing, and reliable layout consistency.',
    specs: 'POD Standard · 150+ Markets Ready',
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Thoughtfully designed books arranged cleanly',
  },
  {
    id: 'book-03',
    code: '03',
    category: 'HARDCOVER JACKET DESIGN',
    title: 'Crafted For Readers',
    subtitle: 'Distinctive Spine Branding & Shelf Impact',
    description:
      'Strong focal hierarchy and spine clarity so every book stands out clearly both on bookshelves and in online storefronts.',
    specs: 'Hardcover & Softcover · Full Copyright',
    image:
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Curated books with distinct cover and spine design',
  },
  {
    id: 'book-04',
    code: '04',
    category: 'TEXTBOOK & LAB SERIES',
    title: 'K-10 CS & Robotics',
    subtitle: 'Structured Concepts, Callouts & Activity Blocks',
    description:
      'Designed for classroom clarity with clean visual separation between core concepts, step-by-step examples, and practical lab exercises.',
    specs: 'K-10 Curriculum · Activity & Lab Grids',
    image:
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Structured educational textbook pages and learning grid',
  },
  {
    id: 'book-05',
    code: '05',
    category: 'BESPOKE SPECIAL EDITION',
    title: 'Signature Collector Book',
    subtitle: 'Refined Finishing & Complete Author Control',
    description:
      'End-to-end visual polish from initial cover concept to final proof review while preserving author ownership and transparent publishing.',
    specs: 'Custom Trim · Proof Verified',
    image:
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Row of refined book editions in studio lighting',
  },
];

export const ReflectiveGallerySection: React.FC<ReflectiveGallerySectionProps> = ({
  items = DEFAULT_FIVE_BOOK_DESIGNS,
  companyName = 'Advik Creations',
  logoSrc = '/logo.png',
  onSelectBook,
}) => {
  const fiveItems = items.slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);
  const [logoError, setLogoError] = useState(false);

  if (fiveItems.length === 0) return null;

  const activeBook = fiveItems[activeIndex] || fiveItems[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + fiveItems.length) % fiveItems.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % fiveItems.length);
  };

  return (
    <section
      id="our-latest-book-design"
      style={{ backgroundColor: '#FFFFFF' }}
      className="flex w-full flex-col justify-center border-t border-slate-200/90 bg-white py-6 text-slate-900 transition-colors duration-300 lg:min-h-[calc(100vh-80px)] lg:py-8 dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-100"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 bg-white px-4 sm:px-6 lg:px-8 dark:bg-transparent">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3.5 dark:border-slate-800">
          <div className="flex items-center gap-3">
            {!logoError && (
              <img
                src={logoSrc}
                alt={companyName}
                onError={() => setLogoError(true)}
                className="h-8 w-8 rounded-lg border border-slate-200 bg-white object-contain p-1 dark:border-slate-700 dark:bg-[#111827]"
              />
            )}
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              OUR LATEST <span className="text-[#0052CC] dark:text-[#FF7300]">BOOK DESIGN</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-1 font-mono text-xs font-bold text-[#0052CC] dark:text-[#FFA600]">
              {activeBook.code} / 0{fiveItems.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous book design"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition hover:border-[#0052CC] hover:bg-[#0052CC] hover:text-white dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:border-[#FF7300] dark:hover:bg-[#FF7300] dark:hover:text-slate-950 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next book design"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition hover:border-[#0052CC] hover:bg-[#0052CC] hover:text-white dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:border-[#FF7300] dark:hover:bg-[#FF7300] dark:hover:text-slate-950 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Showcase Card */}
        <div
          style={{ backgroundColor: '#FFFFFF' }}
          className="grid items-center gap-6 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_10px_30px_-15px_rgba(15,23,42,0.12)] sm:p-6 lg:grid-cols-12 dark:border-slate-800 dark:bg-[#111827] dark:shadow-none"
        >
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#0d1424]">
              <img
                src={activeBook.image}
                alt={activeBook.imageAlt}
                className="h-[230px] w-full object-cover sm:h-[290px] lg:h-[310px]"
              />
            </div>
          </div>

          <div className="space-y-3.5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg bg-[#0052CC] px-2.5 py-1 font-mono text-xs font-extrabold text-white dark:bg-[#FF7300] dark:text-slate-950">
                {activeBook.code}
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0052CC] dark:text-[#FFA600]">
                {activeBook.category}
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {activeBook.specs}
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                {activeBook.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#0052CC] dark:text-[#FFA600]">
                {activeBook.subtitle}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {activeBook.description}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onSelectBook?.(activeBook.title)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0052CC] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#003d99] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600] cursor-pointer"
              >
                <span>Explore This Design</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 5 Clean Selector Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {fiveItems.map((book, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                style={{ backgroundColor: '#FFFFFF' }}
                className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all cursor-pointer dark:bg-[#111827] ${
                  isSelected
                    ? 'border-[#0052CC] shadow-[0_6px_18px_-8px_rgba(0,82,204,0.3)] ring-2 ring-[#0052CC]/15 dark:border-[#FF7300] dark:ring-[#FF7300]/20'
                    : 'border-slate-200/90 hover:border-[#0052CC]/50 dark:border-slate-800 dark:hover:border-[#FF7300]/50'
                }`}
              >
                <img
                  src={book.image}
                  alt={book.title}
                  className="h-11 w-11 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0">
                  <div
                    className={`font-mono text-[10px] font-extrabold ${
                      isSelected
                        ? 'text-[#0052CC] dark:text-[#FF7300]'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {book.code}
                  </div>
                  <div
                    className={`truncate text-xs font-bold ${
                      isSelected
                        ? 'text-[#0052CC] dark:text-[#FFA600]'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {book.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ReflectiveGallerySection;