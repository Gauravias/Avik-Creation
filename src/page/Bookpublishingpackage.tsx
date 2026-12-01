import { useState, useEffect } from 'react';
import {
  BookOpen,
  ChevronRight,
  PhoneCall,
  Check,
  Sparkles,
  MessageCircle,
  SlidersHorizontal,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

export interface BookpublishingpackageProps {
  companyName?: string;
  whatsappNumber?: string;
  phoneDisplay?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
  onSelectPlan?: (planName: string) => void;
}

type SpecStatus = 'yes' | 'free' | 'author' | 'addon' | 'no';

interface SpecRow {
  label: string;
  category: 'core' | 'editorial' | 'marketing' | 'print-royalty';
  starter: SpecStatus;
  hardcase: SpecStatus;
}

const SPEC_ROWS: SpecRow[] = [
  // Core Specs
  { label: 'Book Binding', category: 'core', starter: 'yes', hardcase: 'yes' },
  { label: 'Book Cover', category: 'core', starter: 'yes', hardcase: 'yes' },
  { label: 'Inner Pages', category: 'core', starter: 'yes', hardcase: 'yes' },
  { label: 'No of Pages', category: 'core', starter: 'yes', hardcase: 'yes' },

  // ISBN & Copyright
  { label: 'ISBN', category: 'editorial', starter: 'yes', hardcase: 'yes' },
  { label: 'Copyright', category: 'editorial', starter: 'author', hardcase: 'addon' },
  { label: 'Simple Editing', category: 'editorial', starter: 'free', hardcase: 'free' },
  { label: 'Proof Reading', category: 'editorial', starter: 'no', hardcase: 'no' },
  { label: 'Complex Editing', category: 'editorial', starter: 'no', hardcase: 'no' },
  { label: 'Editing Proof', category: 'editorial', starter: 'no', hardcase: 'no' },

  // Book Formatting & Designing
  { label: 'Book Formatting', category: 'editorial', starter: 'yes', hardcase: 'yes' },
  { label: 'Book Designing', category: 'editorial', starter: 'yes', hardcase: 'yes' },
  { label: 'Premium Line Illustrations', category: 'editorial', starter: 'addon', hardcase: 'addon' },
  { label: 'Formatting Proof', category: 'editorial', starter: 'addon', hardcase: 'addon' },

  // Cover Design
  { label: 'Cover Design', category: 'editorial', starter: 'yes', hardcase: 'yes' },
  { label: 'Premium Cover Design', category: 'editorial', starter: 'no', hardcase: 'no' },
  { label: 'Customized Cover Design', category: 'editorial', starter: 'addon', hardcase: 'no' },
  { label: 'Cover Design Proof', category: 'editorial', starter: 'no', hardcase: 'no' },

  // Marketing Guidance
  { label: 'Marketing Guidance', category: 'marketing', starter: 'yes', hardcase: 'yes' },
  { label: 'Facebook Promotion', category: 'marketing', starter: 'no', hardcase: 'no' },
  { label: 'Instagram Promotion', category: 'marketing', starter: 'no', hardcase: 'no' },
  { label: 'Starter Website', category: 'marketing', starter: 'no', hardcase: 'no' },
  { label: 'Website Promotion', category: 'marketing', starter: 'addon', hardcase: 'no' },
  { label: 'Author Listing on Google, Bing & Yahoo*', category: 'marketing', starter: 'no', hardcase: 'no' },
  { label: 'Sending Book for Review', category: 'marketing', starter: 'no', hardcase: 'no' },
  { label: 'Book Brochure', category: 'marketing', starter: 'no', hardcase: 'no' },
  { label: 'Visiting Cards', category: 'marketing', starter: 'no', hardcase: 'no' },
  { label: 'Basic Video', category: 'marketing', starter: 'no', hardcase: 'no' },

  // Book Management, Printing, Distribution, eBook & Royalty
  { label: 'Book Management', category: 'print-royalty', starter: 'yes', hardcase: 'yes' },
  { label: 'Product Manager', category: 'print-royalty', starter: 'no', hardcase: 'no' },
  { label: 'Printing', category: 'print-royalty', starter: 'yes', hardcase: 'yes' },
  { label: 'Free Copies', category: 'print-royalty', starter: 'yes', hardcase: 'yes' },
  { label: 'Additional Copies', category: 'print-royalty', starter: 'yes', hardcase: 'yes' },
  { label: 'Inventory Management', category: 'print-royalty', starter: 'yes', hardcase: 'yes' },
  { label: 'Book Distribution', category: 'print-royalty', starter: 'yes', hardcase: 'yes' },
  { label: 'Online Distribution in India', category: 'print-royalty', starter: 'no', hardcase: 'no' },
  { label: 'International distribution', category: 'print-royalty', starter: 'no', hardcase: 'no' },
  { label: 'Book Store Distribution', category: 'print-royalty', starter: 'no', hardcase: 'no' },
  { label: 'eBook Creation', category: 'print-royalty', starter: 'yes', hardcase: 'yes' },
  { label: 'Ebook Distribution Worldwide', category: 'print-royalty', starter: 'no', hardcase: 'no' },
  { label: 'Royalty & Sales Support', category: 'print-royalty', starter: 'yes', hardcase: 'yes' },
  { label: 'Sales & Royalty 24x7', category: 'print-royalty', starter: 'no', hardcase: 'no' },
  { label: 'After Sales support', category: 'print-royalty', starter: 'no', hardcase: 'no' },
  { label: 'Author Profit', category: 'print-royalty', starter: 'yes', hardcase: 'yes' },
];

function StatusPill({ status }: { status: SpecStatus }) {
  if (status === 'yes') {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
        <Check className="h-3.5 w-3.5 stroke-[3]" />
      </span>
    );
  }
  if (status === 'free') {
    return (
      <span className="inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
        Free
      </span>
    );
  }
  if (status === 'author') {
    return (
      <span className="inline-block rounded-full bg-sky-500/15 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-sky-700 dark:text-sky-400">
        with Author
      </span>
    );
  }
  if (status === 'addon') {
    return (
      <span className="inline-block rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-amber-800 dark:text-[#FFA600]">
        Add On
      </span>
    );
  }
  return <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-600">—</span>;
}

export function Bookpublishingpackage({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  phoneDisplay = '+91 82998 90048',
  onNavigate,
  onSelectPlan,
}: BookpublishingpackageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'core' | 'editorial' | 'marketing' | 'print-royalty'
  >('all');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Book Publishing Packages India | Self-Publishing Plans – ${companyName}`;

    const setMeta = (name: string, content: string, isProp = false) => {
      const selector = isProp ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(selector) as HTMLMetaElement | null;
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
      `Compare affordable self-publishing book packages in India at ${companyName} starting from ₹9,999/- (USD $129) for Paperback and ₹24,999/- (USD $299) for Hardcase with up to 100% author royalty.`,
    );
    setMeta(
      'keywords',
      `book publishing packages India, self publishing cost India, paperback hardcase publishing India, author royalty publishing, ${companyName}`,
    );

    return () => {
      document.title = prevTitle;
    };
  }, [companyName]);

  const handleAction = (label: string) => {
    if (onSelectPlan) {
      onSelectPlan(label);
      return;
    }
    const text = `Hi ${companyName}, I am interested in "${label}" for self-publishing my book in India.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const visibleRows =
    selectedCategory === 'all'
      ? SPEC_ROWS
      : SPEC_ROWS.filter((r) => r.category === selectedCategory);

  return (
    <main className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      {/* Top Breadcrumb & Quick Contact Strip */}
      <div className="border-b border-orange-100 bg-[#FFF8F2] dark:border-slate-800 dark:bg-[#0d1322]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-bold text-slate-600 dark:text-slate-400"
          >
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
            <span className="text-[#E85D04] dark:text-[#FF7300]">Book Publishing Packages</span>
          </nav>

          <a
            href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-slate-800 transition hover:text-[#E85D04] dark:text-slate-200 dark:hover:text-[#FFA600]"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
            <span>Talk to Publishing Desk: {phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Hero Header */}
      <section className="border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{companyName} · Self-Publishing Plans</span>
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Choose Your{' '}
            <span className="text-[#E85D04] dark:text-[#FF7300]">
              Book Publishing Package
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Best Book Publishing Packages for those who are looking to Self-Publish their Book in
            India. Transparent, budget-friendly plans—or get custom book publishing packages on
            demand.
          </p>
        </div>
      </section>

      {/* Main Two Package Cards (Reduced & Author-Friendly Pricing + Clear Breakdown) */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Package 1: Paperback Starter (Reduced from ₹14,999 to ₹9,999) */}
            <div className="flex flex-col justify-between rounded-3xl border border-orange-200 bg-[#FFF8F2]/50 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
                    Book Publishing Packages India
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
                    Budget Friendly
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  Paperback Self-Publishing Plan
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-orange-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    ₹9,999/-
                  </span>
                  <span className="font-mono text-base font-extrabold text-slate-600 dark:text-slate-400">
                    USD $129
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    ₹14,999/-
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Book Binding
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      Perfect
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Book Cover
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      Full Colour, Glossy/Matt
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Inner Pages
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      Black &amp; White
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-white p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      No of Pages
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      150 Pages
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>ISBN &amp; Copyright</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      ISBN Included · Copyright with Author
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Simple Editing</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">Free</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Book Formatting &amp; Designing</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      Included (Proof: Add On)
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Cover Design &amp; Marketing Guidance</span>
                    <span className="font-bold text-slate-950 dark:text-white">Included</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Free Author Copies</span>
                    <span className="font-bold text-[#E85D04] dark:text-[#FFA600]">
                      20 Copies
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Additional Copies</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      At Production Cost
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-200/60 pb-2 dark:border-slate-800">
                    <span>Distribution &amp; eBook Creation</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      Print on Demand + eBook
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Author Profit (Royalty)</span>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 font-mono text-xs font-black text-emerald-700 dark:text-emerald-400">
                      100%
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAction('Want This · Paperback Package (₹9,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>Want This</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Want To Talk · Paperback Package (₹9,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-xs font-black uppercase tracking-wider text-slate-900 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>Want To Talk</span>
                </button>
              </div>
            </div>

            {/* Package 2: Hardcase Pro (Reduced from ₹32,000 to ₹24,999) */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-[#E85D04] bg-white p-6 shadow-xl sm:p-8 dark:border-[#FF7300] dark:bg-[#0d1322]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E85D04] px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-white dark:bg-[#FF7300] dark:text-slate-950">
                    Book Publishing Packages India
                  </span>
                  <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-extrabold text-amber-800 dark:text-[#FFA600]">
                    Hardcase Edition
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
                  Hardcase Collector Plan
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                  <span className="text-4xl font-black text-[#E85D04] dark:text-[#FF7300]">
                    ₹24,999/-
                  </span>
                  <span className="font-mono text-base font-extrabold text-slate-600 dark:text-slate-400">
                    USD $299
                  </span>
                  <span className="text-xs font-semibold text-slate-500 line-through dark:text-slate-500">
                    ₹32,000/-
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Book Binding
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      Hardcase
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Book Cover
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      Full Colour
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Inner Pages
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      Full Colour*/B&amp;W
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[#FFF8F2] p-3 ring-1 ring-orange-100 dark:bg-slate-900/80 dark:ring-slate-800">
                    <dt className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      No of Pages
                    </dt>
                    <dd className="mt-0.5 font-extrabold text-slate-900 dark:text-white">
                      250 Pages
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>ISBN &amp; Copyright</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      ISBN Included · Copyright Add On
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Simple Editing</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">Free</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Book Formatting &amp; Designing</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      Included (Proof: Add On)
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Cover Design &amp; Marketing Guidance</span>
                    <span className="font-bold text-slate-950 dark:text-white">Included</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Free Author Copies</span>
                    <span className="font-bold text-[#E85D04] dark:text-[#FFA600]">
                      40 Copies
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Additional Copies</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      At Production Cost
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span>Distribution &amp; eBook Creation</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      Print on Demand + eBook
                    </span>
                  </li>
                  <li className="flex items-center justify-between pt-1">
                    <span>Author Profit (Royalty)</span>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 font-mono text-xs font-black text-emerald-700 dark:text-emerald-400">
                      100%
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAction('Want This · Hardcase Package (₹24,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-[#E85D04] px-4 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
                >
                  <span>Want This</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Want To Talk · Hardcase Package (₹24,999)')}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-xs font-black uppercase tracking-wider text-slate-900 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>Want To Talk</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overall Specifications Comparison Matrix */}
      <section className="border-t border-orange-100 bg-[#FFF8F2]/50 py-14 sm:py-20 dark:border-slate-800 dark:bg-[#060911]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
                Feature-by-Feature Breakdown
              </span>
              <h2 className="mt-1.5 text-2xl font-black text-slate-950 sm:text-3xl dark:text-white">
                Overall Specifications
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <SlidersHorizontal className="mr-1 h-4 w-4 text-slate-400" />
              {[
                { key: 'all', label: 'All Specs' },
                { key: 'core', label: 'Format & Pages' },
                { key: 'editorial', label: 'Editing & Design' },
                { key: 'marketing', label: 'Marketing' },
                { key: 'print-royalty', label: 'Printing & Royalty' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(
                      tab.key as 'all' | 'core' | 'editorial' | 'marketing' | 'print-royalty',
                    )
                  }
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                    selectedCategory === tab.key
                      ? 'bg-[#E85D04] text-white dark:bg-[#FF7300] dark:text-slate-950'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-[#E85D04] dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 overflow-x-auto rounded-3xl border border-orange-100 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0d1322]">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-orange-100 bg-[#FFF8F2] dark:border-slate-800 dark:bg-slate-900/90">
                  <th className="px-6 py-4 font-black text-slate-950 dark:text-white">
                    Specification
                  </th>
                  <th className="px-6 py-4 text-center font-black text-slate-950 dark:text-white">
                    Paperback (₹9,999)
                  </th>
                  <th className="px-6 py-4 text-center font-black text-[#E85D04] dark:text-[#FFA600]">
                    Hardcase (₹24,999)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {visibleRows.map((row) => (
                  <tr
                    key={row.label}
                    className="transition hover:bg-orange-50/40 dark:hover:bg-slate-900/50"
                  >
                    <td className="px-6 py-3.5 font-semibold text-slate-800 dark:text-slate-200">
                      {row.label}
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <StatusPill status={row.starter} />
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <StatusPill status={row.hardcase} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Custom Package Banner */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-950 dark:text-white">
                  Need Custom Book Publishing Packages on Demand?
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Different page count, colour inner pages, custom copy count, or marketing add-ons?
                  Talk to {companyName} for a tailored quote.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleAction('Custom Book Publishing Package')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
              >
                <BookOpen className="h-4 w-4" />
                <span>Request Custom Plan</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Bookpublishingpackage;