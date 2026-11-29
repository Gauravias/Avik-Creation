import { useState } from 'react';
import type { FC } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Quote,
  Sparkles,
  Star,
  StarHalf,
  ThumbsUp,
} from 'lucide-react';

export interface ClientReviewItem {
  id: string;
  name: string;
  role: string;
  city: string;
  serviceUsed: string;
  rating: 4.5 | 4.8 | 4.9 | 5.0;
  positiveBadge: string;
  headline: string;
  feedback: string;
  initials: string;
}

interface ClientProps {
  companyName?: string;
  onStartProject?: (topic: string) => void;
}

const CLIENT_REVIEWS: ClientReviewItem[] = [
  {
    id: 'client-01',
    name: 'Dr. Ananya Sharma',
    role: 'Author & Educator',
    city: 'Lucknow',
    serviceUsed: 'Book Publishing & Interior Design',
    rating: 5.0,
    positiveBadge: 'Crisp Typesetting & Zero Errors',
    headline: 'Smooth manuscript-to-print experience from day one',
    feedback:
      'Vagmine Books handled editing, interior layout, and cover design with great care. The print-proof copy arrived right on schedule and the paper finish exceeded expectations.',
    initials: 'AS',
  },
  {
    id: 'client-02',
    name: 'Rohan Verma',
    role: 'Fiction Author',
    city: 'New Delhi',
    serviceUsed: 'Premium Cover & Book Printing',
    rating: 5.0,
    positiveBadge: 'Standout Cover Typography',
    headline: 'Readers immediately noticed the cover quality',
    feedback:
      'Their design team gave three strong cover concepts and refined every detail until the spine and back blurb looked bookstore-ready. Complimentary copies reached within 10 days.',
    initials: 'RV',
  },
  {
    id: 'client-03',
    name: 'Meenakshi Iyer',
    role: 'Academic Writer',
    city: 'Bengaluru',
    serviceUsed: 'Markup Design & Global Distribution',
    rating: 4.8,
    positiveBadge: 'Clean Tables & Diagram Layout',
    headline: 'Complex equations and figures formatted cleanly',
    feedback:
      'Academic books usually take months to typeset, but the markup and layout team structured every chapter, table, and index cleanly while keeping my rights 100% intact.',
    initials: 'MI',
  },
  {
    id: 'client-04',
    name: 'Vikramaditya Singh',
    role: 'Founder, EdVantage Labs',
    city: 'Kanpur',
    serviceUsed: 'Website Design & Content Creation',
    rating: 5.0,
    positiveBadge: 'Fast UI & Clear Communication',
    headline: 'One studio for our books, posters, and web portal',
    feedback:
      'Having book printing, promotional posters, and our responsive website built under one roof saved us weeks of coordination. Super responsive and reliable team.',
    initials: 'VS',
  },
  {
    id: 'client-05',
    name: 'Kavita Deshmukh',
    role: 'Poet & Columnist',
    city: 'Pune',
    serviceUsed: 'Book Design & Digital Marketing',
    rating: 4.5,
    positiveBadge: 'Engaging Launch Video & Ads',
    headline: 'Thoughtful launch campaign and honest guidance',
    feedback:
      'From my author website to the book trailer video and social ads, every step felt transparent. The team explained pricing clearly with zero hidden surprises.',
    initials: 'KD',
  },
  {
    id: 'client-06',
    name: 'Siddharth Nair',
    role: 'Startup Co-Founder',
    city: 'Mumbai',
    serviceUsed: 'App Design & Brand Collateral',
    rating: 4.9,
    positiveBadge: 'Modern UI/UX & Quick Turnaround',
    headline: 'Clean mobile app interface and cohesive branding',
    feedback:
      'Their UI/UX designers turned our rough wireframes into an intuitive mobile app prototype along with launch flyers and digital marketing creatives.',
    initials: 'SN',
  },
];

const POSITIVE_HIGHLIGHTS = [
  { metric: '4.9 / 5', label: 'Average Client Rating' },
  { metric: '100%', label: 'Author Copyright Retained' },
  { metric: '8–12 Days', label: 'Proof-to-Delivery Turnaround' },
  { metric: 'Since 2021', label: 'Trusted Creative & Print Studio' },
];

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4 && rating % 1 < 0.9;
  const effectiveFull = rating % 1 >= 0.9 ? fullStars + 1 : fullStars;

  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, idx) => {
        if (idx < effectiveFull) {
          return (
            <Star
              key={idx}
              className="h-4 w-4 fill-amber-400 text-amber-400 dark:fill-[#FFA600] dark:text-[#FFA600]"
            />
          );
        }
        if (idx === effectiveFull && hasHalfStar) {
          return (
            <StarHalf
              key={idx}
              className="h-4 w-4 fill-amber-400 text-amber-400 dark:fill-[#FFA600] dark:text-[#FFA600]"
            />
          );
        }
        return (
          <Star
            key={idx}
            className="h-4 w-4 text-slate-300 dark:text-slate-700"
          />
        );
      })}
    </div>
  );
};

export const Client: FC<ClientProps> = ({
  companyName = 'Vagmine Books',
  onStartProject,
}) => {
  const [selectedId, setSelectedId] = useState<string>(CLIENT_REVIEWS[0].id);

  const activeClient =
    CLIENT_REVIEWS.find((c) => c.id === selectedId) ?? CLIENT_REVIEWS[0];

  return (
    <section
      id="clients"
      className="relative w-full overflow-hidden bg-white py-14 text-slate-900 transition-colors duration-300 sm:py-20 dark:bg-[#090d16] dark:text-slate-100"
    >
      <style>{`
        @keyframes vbClientFade {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .vb-client-animate {
          animation: vbClientFade 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .vb-client-animate {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-orange-200/70 pb-8 lg:flex-row lg:items-end dark:border-slate-800/90">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E85D04]/25 bg-[#E85D04]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/15 dark:text-[#FFA600]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{companyName} · Verified Reviews</span>
            </span>

            <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
              Trusted by Authors,{' '}
              <span className="text-[#E85D04] dark:text-[#FF7300]">Creators &amp; Founders</span>
            </h2>

            <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Click any client below to read their full experience across book publishing,
              printing, cover &amp; poster design, website design, and digital campaigns.
            </p>
          </div>

          {/* Positive Trust Strip */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:w-auto">
            {POSITIVE_HIGHLIGHTS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-orange-200/75 bg-[#FFF8F2] px-3.5 py-2.5 dark:border-slate-800 dark:bg-[#0d1322]"
              >
                <p className="font-mono text-sm font-black text-[#E85D04] sm:text-base dark:text-[#FFA600]">
                  {stat.metric}
                </p>
                <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Clickable Client Name Pills */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {CLIENT_REVIEWS.map((client) => {
            const isSelected = client.id === selectedId;
            return (
              <button
                key={client.id}
                type="button"
                onClick={() => setSelectedId(client.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? 'bg-[#E85D04] text-white shadow-md shadow-[#E85D04]/25 dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/20'
                    : 'border border-orange-200/80 bg-[#FFF8F2] text-slate-700 hover:border-[#E85D04]/60 hover:text-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-300 dark:hover:border-[#FF7300]/50 dark:hover:text-[#FFA600]'
                }`}
              >
                <span>{client.name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-black ${
                    isSelected
                      ? 'bg-white/20 text-white dark:bg-slate-950/20 dark:text-slate-950'
                      : 'bg-amber-400/20 text-amber-700 dark:bg-[#FFA600]/15 dark:text-[#FFA600]'
                  }`}
                >
                  {client.rating.toFixed(1)} ★
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Spotlight Card */}
        <div
          key={activeClient.id}
          className="vb-client-animate mt-6 rounded-3xl border border-[#E85D04]/40 bg-gradient-to-br from-[#FFF8F2] via-white to-[#FFF3E6] p-6 shadow-md shadow-[#E85D04]/10 sm:p-8 dark:border-[#FF7300]/40 dark:from-[#0d1322] dark:via-[#111827] dark:to-[#0d1322]"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E85D04] font-mono text-sm font-black text-white dark:bg-[#FF7300] dark:text-slate-950">
                  {activeClient.initials}
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-lg font-black text-slate-950 sm:text-xl dark:text-white">
                      {activeClient.name}
                    </h3>
                    <BadgeCheck className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  </div>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {activeClient.role} · {activeClient.city}
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-50/90 px-3 py-1 dark:border-[#FFA600]/30 dark:bg-[#FFA600]/10">
                  {renderStars(activeClient.rating)}
                  <span className="font-mono text-xs font-black text-amber-800 dark:text-[#FFA600]">
                    {activeClient.rating.toFixed(1)} / 5
                  </span>
                </div>
              </div>

              <p className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                &ldquo;{activeClient.headline}&rdquo;
              </p>

              <p className="max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
                {activeClient.feedback}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-3 rounded-2xl border border-orange-200/80 bg-white/90 p-4 lg:w-72 dark:border-slate-800 dark:bg-[#090d16]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-extrabold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                <ThumbsUp className="h-3.5 w-3.5" />
                <span>{activeClient.positiveBadge}</span>
              </span>

              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Service Delivered
                </p>
                <p className="mt-0.5 text-xs font-extrabold text-slate-900 dark:text-slate-100">
                  {activeClient.serviceUsed}
                </p>
              </div>

              {onStartProject && (
                <button
                  type="button"
                  onClick={() => onStartProject(activeClient.serviceUsed)}
                  className="mt-1 inline-flex w-full cursor-pointer items-center justify-between rounded-xl bg-[#E85D04] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
                >
                  <span>Start Similar Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* All Clickable Client Review Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLIENT_REVIEWS.map((client) => {
            const isActive = client.id === selectedId;
            return (
              <button
                key={client.id}
                type="button"
                onClick={() => setSelectedId(client.id)}
                className={`group flex cursor-pointer flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 ${
                  isActive
                    ? 'border-[#E85D04] bg-[#FFF8F2] shadow-md shadow-[#E85D04]/10 dark:border-[#FF7300] dark:bg-[#0d1322]'
                    : 'border-orange-200/75 bg-white hover:border-[#E85D04]/60 dark:border-slate-800 dark:bg-[#0d1322]/85 dark:hover:border-[#FF7300]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {renderStars(client.rating)}
                      <span className="font-mono text-xs font-black text-slate-900 dark:text-[#FFA600]">
                        {client.rating.toFixed(1)}
                      </span>
                    </div>

                    <Quote className="h-4 w-4 text-[#E85D04]/60 dark:text-[#FF7300]/60" />
                  </div>

                  <p className="mt-3 text-sm font-extrabold text-slate-950 group-hover:text-[#E85D04] dark:text-white dark:group-hover:text-[#FF7300]">
                    &ldquo;{client.headline}&rdquo;
                  </p>

                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                    {client.feedback}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <ThumbsUp className="h-3 w-3" />
                    <span>{client.positiveBadge}</span>
                  </span>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E85D04]/15 font-mono text-xs font-black text-[#E85D04] dark:bg-[#FF7300]/20 dark:text-[#FFA600]">
                        {client.initials}
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                          {client.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {client.role} · {client.city}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-[10px] font-bold uppercase text-[#E85D04] dark:text-[#FFA600]">
                      {isActive ? 'Viewing' : 'Read'}
                    </span>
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

export default Client;