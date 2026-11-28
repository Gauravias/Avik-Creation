import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  BookOpen,
  Printer,
  Globe,
  ChevronLeft,
  ChevronRight,
  IndianRupee,
  Megaphone,
  Sparkles,
  Laptop,
  Monitor,
  Smartphone,
  MessageCircle,
  PenTool,
  CheckCircle2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface HeroProps {
  videoSrc?: string;
  logoSrc?: string;
  onSelectPlan?: (planName: string) => void;
}

interface Slide {
  id: string;
  category: string;
  word: string;
  bookTitle: string;
  bookSubtitle: string;
  authorLabel: string;
  websiteUrl: string;
  isbn: string;
  tag: string;
  icon: LucideIcon;
  accentGradient: string;
}

type Device = 'laptop' | 'desktop' | 'iphone';
type Variant = 'laptop' | 'desktop' | 'phone';

const SLIDES: Slide[] = [
  {
    id: 'publishing',
    category: 'Publish • Design • Print • Marketing',
    word: 'Books & Marketing',
    bookTitle: 'MODERN AUTHOR GUIDE',
    bookSubtitle: 'Publishing, Design, Printing & Marketing',
    authorLabel: 'Published Her Book',
    websiteUrl: 'advikcreations.in/books/modern-author-guide',
    isbn: 'ISBN 978-93-5842-104-8',
    tag: 'Full Package',
    icon: BookOpen,
    accentGradient: 'from-[#0052CC] via-[#1A8CFF] to-[#003380] dark:from-[#FF7300] dark:via-[#FFA600] dark:to-[#9A3412]',
  },
  {
    id: 'pod',
    category: 'Design & Print-on-Demand',
    word: 'Design & Print',
    bookTitle: 'ZERO STOCK PUBLISHING',
    bookSubtitle: 'Custom Design & Digital Printing',
    authorLabel: 'Published Her Book',
    websiteUrl: 'advikcreations.in/pod/zero-stock-publishing',
    isbn: 'ISBN 978-93-5842-219-9',
    tag: 'Design & Print',
    icon: Printer,
    accentGradient: 'from-[#1A8CFF] via-[#0052CC] to-[#0284C7] dark:from-[#FFA600] dark:via-[#FF7300] dark:to-[#C2410C]',
  },
  {
    id: 'distribution',
    category: 'Global Stores & Digital Marketing',
    word: '150+ Countries',
    bookTitle: 'WORLDWIDE READERSHIP',
    bookSubtitle: 'Global Stores + Growth Campaigns',
    authorLabel: 'Published Her Book',
    websiteUrl: 'advikcreations.in/store/worldwide-readership',
    isbn: 'ISBN 978-93-5842-308-0',
    tag: 'Digital Growth',
    icon: Globe,
    accentGradient: 'from-[#0052CC] via-[#0F3D91] to-[#1A8CFF] dark:from-[#FF7300] dark:via-[#9A3412] dark:to-[#FFA600]',
  },
  {
    id: 'editorial',
    category: 'Complete Author Growth Suite',
    word: 'Complete Suite',
    bookTitle: 'CRAFTED FOR READERS',
    bookSubtitle: 'Print • eBook • Audio • Marketing',
    authorLabel: 'Published Her Book',
    websiteUrl: 'advikcreations.in/studio/crafted-for-readers',
    isbn: 'ISBN 978-93-5842-415-5',
    tag: 'All-in-One',
    icon: Megaphone,
    accentGradient: 'from-[#0F172A] via-[#0052CC] to-[#1A8CFF] dark:from-[#090d16] dark:via-[#FF7300] dark:to-[#FFA600]',
  },
];

/** MacBook -> Mac desktop on table -> iPhone -> MacBook */
const SLIDE_DEVICE: Device[] = ['laptop', 'desktop', 'iphone', 'laptop'];

const DEVICE_ICONS: { device: Device; Icon: LucideIcon; slide: number; label: string }[] = [
  { device: 'laptop', Icon: Laptop, slide: 0, label: 'MacBook' },
  { device: 'desktop', Icon: Monitor, slide: 1, label: 'Mac desktop' },
  { device: 'iphone', Icon: Smartphone, slide: 2, label: 'iPhone' },
];

const SLIDE_MS = 7200;

const CSS = `
@keyframes ac-spring-up{
  0%{opacity:0;transform:translateY(22px) scale(.97)}
  70%{opacity:1;transform:translateY(-2px) scale(1.005)}
  100%{opacity:1;transform:translateY(0) scale(1)}
}
@keyframes ac-pop{
  0%{opacity:0;transform:scale(.4) rotate(-45deg)}
  75%{opacity:1;transform:scale(1.06) rotate(4deg)}
  100%{opacity:1;transform:scale(1) rotate(0)}
}
@keyframes ac-load{from{width:0}to{width:100%}}
@keyframes ac-word-in{
  0%{opacity:0;transform:translateY(100%)}
  100%{opacity:1;transform:translateY(0)}
}
@keyframes ac-liquid-circle{
  0%,100%{
    border-radius: 52% 48% 55% 45% / 48% 54% 46% 52%;
    transform: translate(0px, 0px) scale(1) rotate(0deg);
  }
  25%{
    border-radius: 46% 54% 43% 57% / 56% 44% 56% 44%;
    transform: translate(12px, -10px) scale(1.05) rotate(6deg);
  }
  50%{
    border-radius: 57% 43% 48% 52% / 43% 57% 43% 57%;
    transform: translate(-10px, 9px) scale(0.97) rotate(-5deg);
  }
  75%{
    border-radius: 44% 56% 54% 46% / 52% 48% 52% 48%;
    transform: translate(8px, 11px) scale(1.04) rotate(3deg);
  }
}

/* ---- Screen story stages (one full cycle = SLIDE_MS) ---- */
@keyframes ac-stage-write{
  0%,29%{opacity:1;transform:translateY(0) scale(1)}
  34%,100%{opacity:0;transform:translateY(-8px) scale(0.98)}
}
@keyframes ac-stage-site{
  0%,31%{opacity:0;transform:translateY(8px) scale(0.98)}
  36%,62%{opacity:1;transform:translateY(0) scale(1)}
  67%,100%{opacity:0;transform:translateY(-8px) scale(0.98)}
}
@keyframes ac-stage-published{
  0%,64%{opacity:0;transform:translateY(8px) scale(0.98)}
  70%,96%{opacity:1;transform:translateY(0) scale(1)}
  100%{opacity:0;transform:translateY(-4px) scale(0.99)}
}
@keyframes ac-lines{
  0%,2%{transform:scaleX(0)}
  22%,100%{transform:scaleX(1)}
}
@keyframes ac-prog{
  0%{width:0}
  27%,100%{width:100%}
}
@keyframes ac-bars{
  0%,34%{transform:scaleY(.06)}
  50%,100%{transform:scaleY(1)}
}
@keyframes ac-cursor-blink{
  0%,49%{opacity:1}
  50%,100%{opacity:0}
}
@keyframes ac-twinkle{
  0%,100%{opacity:.15;transform:scale(.6) rotate(0deg)}
  50%{opacity:1;transform:scale(1.15) rotate(25deg)}
}
@keyframes ac-shine{
  0%{transform:translateX(-130%) skewX(-18deg)}
  55%,100%{transform:translateX(230%) skewX(-18deg)}
}

/* ---- 3D device motion ---- */
@keyframes ac-sway{
  0%,100%{transform:rotateY(-9deg)}
  50%{transform:rotateY(8deg)}
}
@keyframes ac-sway-sm{
  0%,100%{transform:rotateY(-7deg)}
  50%{transform:rotateY(7deg)}
}
@keyframes ac-phone-float{
  0%,100%{transform:translateY(0) rotateY(-10deg) rotateX(3deg)}
  50%{transform:translateY(-12px) rotateY(10deg) rotateX(-2deg)}
}
@keyframes ac-float{
  0%,100%{transform:translateY(0)}
  50%{transform:translateY(-6px)}
}
@keyframes ac-glow{
  0%,100%{opacity:.55;transform:scale(1)}
  50%{opacity:.9;transform:scale(1.08)}
}
@keyframes ac-aurora{
  0%,100%{transform:translate3d(0,0,0) scale(1)}
  50%{transform:translate3d(24px,-18px,0) scale(1.12)}
}

@media (prefers-reduced-motion: reduce){
  .ac-anim,.ac-loop,.ac-liquid,.ac-stage-write,.ac-stage-site,.ac-stage-published{animation:none!important}
  .ac-stage-write{opacity:1!important}
}
`;

const animStyle = (
  ready: boolean,
  delay: number,
  name = 'ac-spring-up',
  dur = 700
): React.CSSProperties => ({
  animation: `${name} ${dur}ms cubic-bezier(.22,1,.36,1) ${delay}ms both`,
  animationPlayState: ready ? 'running' : 'paused',
});

/** Infinite looping animation helper (synced to one story cycle by default). */
const loop = (
  name: string,
  delay = 0,
  timing = 'ease-in-out',
  ms = SLIDE_MS
): React.CSSProperties => ({
  animation: `${name} ${ms}ms ${timing} ${delay}ms infinite`,
});

const LogoMark: React.FC<{ size?: number; logoSrc?: string }> = ({ size = 36, logoSrc }) =>
  logoSrc ? (
    <img
      src={logoSrc}
      alt="Advik Creations logo"
      style={{ height: size }}
      className="w-auto object-contain"
    />
  ) : (
    <span
      style={{ width: size, height: size }}
      className="inline-flex shrink-0 items-center justify-center rounded-xl bg-slate-950 p-1.5 shadow-sm ring-1 ring-[#0052CC]/30 dark:ring-[#FF7300]/40"
    >
      <svg viewBox="0 0 64 48" className="h-full w-full" fill="none" role="img" aria-label="Advik Creations">
        <path d="M8 42L22 6H31L17 42H8Z" fill="#0052CC" />
        <path d="M22 6H31L41 34H32L22 6Z" fill="#E2E8F0" />
        <path
          d="M54 14C50 9 43 7 37 10C30 13 27 21 29 29C31 37 39 42 47 40C51 39 54 36 56 33L49 28C47 31 43 32 40 30C36 28 35 22 38 18C41 15 46 15 49 19L54 14Z"
          fill="#FF7300"
        />
      </svg>
    </span>
  );

/* ====================================================================== */
/*                  SHARED SCREEN CONTENT (clean + readable)               */
/* ====================================================================== */

const BookCover: React.FC<{ slide: Slide; className?: string }> = ({ slide, className = '' }) => (
  <div
    className={`relative flex flex-col justify-between overflow-hidden rounded-[3px] bg-gradient-to-br ${slide.accentGradient} p-2 text-white shadow-[4px_6px_14px_rgba(0,0,0,0.35)] ${className}`}
  >
    <span className="absolute inset-y-0 left-0 w-[3px] bg-black/25" />
    <span
      aria-hidden
      className="ac-loop absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
      style={{ animation: 'ac-shine 3.6s ease-in-out infinite' }}
    />
    <span className="pl-1 text-[7px] font-extrabold uppercase tracking-[0.18em] opacity-90">Advik Press</span>
    <span className="pl-1 text-[10px] font-extrabold leading-tight">{slide.bookTitle}</span>
  </div>
);

const ScreenContent: React.FC<{ slide: Slide; variant: Variant; logoSrc?: string }> = ({
  slide,
  variant,
  logoSrc,
}) => {
  const phone = variant === 'phone';
  const ActiveIcon = slide.icon;
  const bars = [32, 46, 40, 64, 56, 82, 96];
  const lines = ['100%', '84%', '92%', '64%'];
  const stage = 'absolute inset-0 flex flex-col gap-2 p-2.5';
  const pill =
    'inline-flex items-center gap-1 rounded-full bg-[#0052CC]/12 px-2 py-0.5 text-[10px] font-extrabold text-[#0052CC] dark:bg-[#FF7300]/20 dark:text-[#FFA600]';
  const panel =
    'rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900';
  const sub = 'text-[10px] font-semibold text-slate-500 dark:text-slate-400';

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#CFE3FF] to-[#FFE3CC] text-slate-900 dark:from-[#0a1a3d] dark:to-[#3a1a05] dark:text-slate-50">
      {/* menu bar / status bar */}
      {phone ? (
        <div className="absolute inset-x-0 top-0 z-10 flex h-10 items-start justify-between px-5 pt-[10px] text-[11px] font-bold text-slate-900 dark:text-white">
          <span>9:41</span>
          <span className="relative mt-[2px] h-[9px] w-[17px] rounded-[2px] border border-current">
            <span className="absolute inset-[1px] right-[3px] rounded-[1px] bg-current" />
          </span>
        </div>
      ) : (
        <div className="absolute inset-x-0 top-0 z-10 flex h-4 items-center justify-between bg-white/80 px-2.5 text-[9px] font-semibold text-slate-800 dark:bg-black/60 dark:text-slate-100">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-slate-800 dark:bg-white" />
            <span className="font-extrabold">Advik Studio</span>
          </div>
          <span>9:41</span>
        </div>
      )}

      {/* window (opaque for clarity) */}
      <div
        className={`absolute inset-x-1.5 bottom-1.5 flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.25)] dark:border-slate-700 dark:bg-[#0b1120] ${
          phone ? 'top-11' : 'top-[22px]'
        }`}
      >
        <div className="flex h-6 shrink-0 items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-2 dark:border-slate-700 dark:bg-slate-900">
          {!phone && (
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </div>
          )}
          <span className="min-w-0 flex-1 truncate rounded bg-white px-2 py-0.5 text-center text-[9px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {slide.websiteUrl}
          </span>
          <ActiveIcon className="h-3 w-3 shrink-0 text-[#0052CC] dark:text-[#FF7300]" />
        </div>

        <div className="relative min-h-0 flex-1">
          {/* STAGE 1 — Design */}
          <div className={`ac-stage-write ${stage}`} style={loop('ac-stage-write')}>
            <div className="flex items-center justify-between">
              <span className={pill}>
                <PenTool className="h-3 w-3" />
                Designing your book
              </span>
              <span className={sub}>1 / 3</span>
            </div>
            <div className="flex min-h-0 flex-1 gap-2.5">
              <BookCover slide={slide} className={phone ? 'h-[96px] w-[66px] shrink-0 self-start' : 'w-[72px] shrink-0'} />
              <div className={`min-w-0 flex-1 space-y-2 p-2 ${panel}`}>
                <div className="flex items-center gap-1 text-[11px] font-bold text-slate-800 dark:text-slate-100">
                  Typesetting
                  <span
                    className="ac-loop inline-block h-3 w-[2px] bg-[#0052CC] dark:bg-[#FF7300]"
                    style={{ animation: 'ac-cursor-blink 0.8s infinite' }}
                  />
                </div>
                {lines.slice(0, phone ? 4 : 3).map((w, i) => (
                  <div
                    key={i}
                    className={`ac-loop h-1.5 origin-left rounded ${
                      i % 2 === 0 ? 'bg-[#0052CC]/60 dark:bg-[#FF7300]/70' : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                    style={{ width: w, ...loop('ac-lines', i * 70, 'ease-out') }}
                  />
                ))}
              </div>
            </div>
            <div className="h-1.5 shrink-0 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className={`ac-loop h-full rounded-full bg-gradient-to-r ${slide.accentGradient}`}
                style={loop('ac-prog', 0, 'ease-out')}
              />
            </div>
          </div>

          {/* STAGE 2 — Launch */}
          <div className={`ac-stage-site ${stage}`} style={loop('ac-stage-site')}>
            <div className="flex items-center justify-between">
              <div className="flex min-w-0 items-center gap-1.5">
                <LogoMark size={20} logoSrc={logoSrc} />
                <p className="truncate text-[12px] font-extrabold text-[#0052CC] dark:text-[#FF7300]">
                  Advik <span className="text-slate-900 dark:text-white">Creations</span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Live
              </span>
            </div>
            <div className={`flex min-h-0 flex-1 flex-col justify-between p-2 ${panel}`}>
              <p className="truncate text-[11px] font-extrabold leading-tight">{slide.bookTitle}</p>
              <div className="flex h-9 items-end gap-1">
                {bars.map((h, i) => (
                  <span
                    key={i}
                    className={`ac-loop flex-1 origin-bottom rounded-t-[2px] bg-gradient-to-t ${slide.accentGradient}`}
                    style={{ height: `${h}%`, ...loop('ac-bars', i * 60, 'cubic-bezier(.22,1,.36,1)') }}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="rounded bg-[#0052CC] px-2 py-0.5 text-[10px] font-bold text-white dark:bg-[#FF7300] dark:text-slate-950">
                Amazon
              </span>
              <span className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
                Flipkart
              </span>
              <span className={`ml-auto ${sub}`}>2 / 3</span>
            </div>
          </div>

          {/* STAGE 3 — Published */}
          <div className={`ac-stage-published ${stage}`} style={loop('ac-stage-published')}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                {slide.authorLabel}
              </span>
              <span className={sub}>3 / 3</span>
            </div>
            <div className="flex min-h-0 flex-1 items-center gap-2.5 rounded-lg border border-[#0052CC]/25 bg-[#0052CC]/5 p-2 dark:border-[#FF7300]/35 dark:bg-[#FF7300]/10">
              <BookCover slide={slide} className={phone ? 'h-[84px] w-[58px] shrink-0' : 'h-[68px] w-[48px] shrink-0'} />
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="truncate text-[11px] font-extrabold text-[#0052CC] dark:text-[#FFA600]">{slide.bookTitle}</p>
                <p className="truncate text-[9px] font-medium text-slate-600 dark:text-slate-300">{slide.isbn}</p>
                <p className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">Printed, listed &amp; live</p>
                {!phone && (
                  <p className="text-[10px] font-bold text-slate-700 dark:text-slate-100">100% Profit · 150+ Countries</p>
                )}
              </div>
            </div>
            {phone && (
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  ['100%', 'Profit'],
                  ['150+', 'Countries'],
                ].map(([v, l]) => (
                  <div
                    key={l}
                    className="rounded-md border border-slate-200 bg-white py-1 text-center dark:border-slate-700 dark:bg-slate-800"
                  >
                    <p className="text-[12px] font-extrabold leading-none text-[#0052CC] dark:text-[#FF7300]">{v}</p>
                    <p className="mt-0.5 text-[9px] font-semibold text-slate-500 dark:text-slate-300">{l}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ====================================================================== */
/*                               3D DEVICES                                */
/* ====================================================================== */

const deviceStage = (active: boolean, from: string): React.CSSProperties => ({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  perspective: 1500,
  opacity: active ? 1 : 0,
  transform: active ? 'translate3d(0,0,0) scale(1)' : from,
  filter: active ? 'none' : 'blur(8px)',
  transition: 'opacity 800ms ease, transform 1000ms cubic-bezier(.22,1,.36,1), filter 800ms ease',
  transitionDelay: active ? '420ms' : '0ms',
  pointerEvents: 'none',
});

interface DeviceProps {
  active: boolean;
  slide: Slide;
  logoSrc?: string;
}

/* ---------- 3D MacBook (silver in light, space black in dark) ---------- */
const MacBook3D: React.FC<DeviceProps> = ({ active, slide, logoSrc }) => (
  <div className="relative h-[330px] w-[340px]">
    <div
      aria-hidden
      className="absolute bottom-2 left-1/2 h-8 w-[330px] -translate-x-1/2 rounded-[50%] bg-black/30 blur-xl dark:bg-black/70"
    />
    <div
      className="ac-loop absolute inset-0"
      style={{ transformStyle: 'preserve-3d', animation: 'ac-sway 9s ease-in-out infinite' }}
    >
      <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-22deg)' }}>
        {/* LID */}
        <div
          className="absolute left-0"
          style={{
            top: 14,
            width: 340,
            height: 212,
            transformOrigin: '50% 100%',
            transformStyle: 'preserve-3d',
            transform: `rotateX(${active ? 32 : -89}deg)`,
            transition: `transform 1100ms cubic-bezier(.65,0,.35,1) ${active ? 520 : 0}ms`,
          }}
        >
          <div
            className="absolute inset-0 overflow-hidden rounded-t-[14px] border-2 border-[#aeb4be] bg-black p-[7px] pb-[9px] shadow-[0_0_0_1px_rgba(0,0,0,0.35)] dark:border-[#3b404b]"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <span className="absolute left-1/2 top-[7px] z-20 h-[9px] w-[54px] -translate-x-1/2 rounded-b-lg bg-black" />
            <div className="relative h-full w-full overflow-hidden rounded-[6px] bg-black">
              <ScreenContent slide={slide} variant="laptop" logoSrc={logoSrc} />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
            </div>
          </div>
          <div
            className="absolute inset-0 flex items-center justify-center rounded-t-[14px] border border-slate-400/60 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 dark:border-slate-600 dark:from-[#3b404b] dark:via-[#2a2e37] dark:to-[#1b1e25]"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <LogoMark size={34} logoSrc={logoSrc} />
          </div>
        </div>

        {/* BASE */}
        <div
          className="absolute rounded-b-[20px] rounded-t-[3px] border border-slate-400/60 bg-gradient-to-b from-slate-200 via-slate-100 to-slate-300 shadow-xl dark:border-slate-600/70 dark:from-[#343843] dark:via-[#2a2e37] dark:to-[#1f2229]"
          style={{
            left: -14,
            top: 226,
            width: 368,
            height: 220,
            transformOrigin: '50% 0%',
            transformStyle: 'preserve-3d',
            transform: 'rotateX(90deg)',
          }}
        >
          <span className="absolute inset-x-8 top-0 h-2 rounded-b bg-black/25" />
          <div
            className="absolute left-5 right-5 top-5 h-[108px] rounded-md bg-[#0d0f14] shadow-inner"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent 0 15px, rgba(255,255,255,0.13) 15px 16px), repeating-linear-gradient(0deg, transparent 0 15px, rgba(255,255,255,0.13) 15px 16px)',
            }}
          />
          <div className="absolute left-1/2 top-[142px] h-[62px] w-[128px] -translate-x-1/2 rounded-lg border border-slate-400/50 bg-slate-200/70 dark:border-white/10 dark:bg-white/5" />
          <div
            className="absolute inset-x-3 top-full h-2 origin-top rounded-b-[10px] bg-slate-400 dark:bg-slate-700"
            style={{ transform: 'rotateX(-90deg)' }}
          />
        </div>
      </div>
    </div>
  </div>
);

/* ---------- Mac desktop (iMac) on a table ---------- */
const IMac3D: React.FC<DeviceProps> = ({ slide, logoSrc }) => (
  <div className="relative h-[340px] w-[400px]">
    <div
      aria-hidden
      className="absolute bottom-3 left-1/2 h-8 w-[380px] -translate-x-1/2 rounded-[50%] bg-black/25 blur-xl dark:bg-black/70"
    />
    <div
      className="ac-loop absolute inset-0"
      style={{ transformStyle: 'preserve-3d', animation: 'ac-sway-sm 10s ease-in-out infinite' }}
    >
      <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-18deg)' }}>
        {/* TABLE */}
        <div
          className="absolute rounded-[26px] border border-slate-300/80 bg-gradient-to-b from-white via-slate-100 to-slate-200 shadow-2xl dark:border-white/10 dark:from-[#1f2937] dark:via-[#161d2b] dark:to-[#0d121c]"
          style={{
            left: -30,
            top: 262,
            width: 460,
            height: 190,
            transformOrigin: '50% 0%',
            transformStyle: 'preserve-3d',
            transform: 'rotateX(90deg)',
          }}
        >
          <span className="absolute left-1/2 top-[18px] h-[56px] w-[120px] -translate-x-1/2 rounded-[30px] bg-gradient-to-b from-slate-200 to-slate-400 shadow-md dark:from-[#3b404b] dark:to-[#1b1e25]" />
          <span
            className="absolute left-[88px] top-[112px] h-[44px] w-[170px] rounded-md border border-slate-300 bg-white shadow-sm dark:border-white/10 dark:bg-[#232834]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent 0 9px, rgba(100,116,139,0.35) 9px 10px), repeating-linear-gradient(0deg, transparent 0 9px, rgba(100,116,139,0.35) 9px 10px)',
            }}
          />
          <span className="absolute left-[296px] top-[110px] h-[48px] w-[24px] rounded-full border border-slate-300 bg-gradient-to-b from-white to-slate-200 shadow-sm dark:border-white/10 dark:from-[#2a2e37] dark:to-[#1b1e25]" />
        </div>

        {/* DISPLAY */}
        <div
          className="absolute"
          style={{ left: 32, top: 12, width: 336, height: 250, transform: 'translateZ(52px)', transformStyle: 'preserve-3d' }}
        >
          <div className="absolute inset-x-0 top-0 h-[236px] overflow-hidden rounded-[14px] border border-slate-300 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#0b0d12]">
            <div className="m-[8px] h-[188px] overflow-hidden rounded-[4px] bg-black ring-1 ring-black/40">
              <div className="relative h-full w-full">
                <ScreenContent slide={slide} variant="desktop" logoSrc={logoSrc} />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-center bg-gradient-to-b from-[#EAF2FF] to-[#CFE0FF] dark:from-[#2a2e37] dark:to-[#1b1e25]">
              <span className="h-2 w-2 rounded-full bg-[#0052CC] dark:bg-[#FF7300]" />
            </div>
          </div>
          <span className="absolute left-1/2 top-[234px] h-4 w-11 -translate-x-1/2 bg-gradient-to-r from-slate-300 via-slate-100 to-slate-300 dark:from-[#1b1e25] dark:via-[#3b404b] dark:to-[#1b1e25]" />
        </div>
      </div>
    </div>
  </div>
);

/* ---------- iPhone ---------- */
const IPhone3D: React.FC<DeviceProps> = ({ active, slide, logoSrc }) => {
  const chipStyle = (delay: number): React.CSSProperties => ({
    opacity: active ? 1 : 0,
    transform: active ? 'translateY(0) scale(1)' : 'translateY(16px) scale(.9)',
    transition: 'opacity 600ms ease, transform 700ms cubic-bezier(.22,1,.36,1)',
    transitionDelay: active ? `${delay}ms` : '0ms',
  });

  return (
    <div className="relative h-[340px] w-[320px]">
      <div
        aria-hidden
        className="ac-loop absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1A8CFF]/35 blur-3xl dark:bg-[#FF7300]/30"
        style={{ animation: 'ac-glow 4s ease-in-out infinite' }}
      />
      <div
        className="ac-loop absolute left-1/2 top-1/2"
        style={{
          marginLeft: -84,
          marginTop: -170,
          width: 168,
          height: 340,
          transformStyle: 'preserve-3d',
          animation: 'ac-phone-float 7s ease-in-out infinite',
        }}
      >
        <div
          className="absolute inset-0 rounded-[40px] bg-slate-400 dark:bg-slate-950"
          style={{ transform: 'translateZ(-8px)' }}
        />
        <div className="absolute inset-0 rounded-[40px] border-[3px] border-slate-300 bg-black p-[5px] shadow-2xl dark:border-slate-600">
          <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-black">
            <ScreenContent slide={slide} variant="phone" logoSrc={logoSrc} />
            <span className="absolute left-1/2 top-[8px] z-30 h-[17px] w-[56px] -translate-x-1/2 rounded-full bg-black" />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
          </div>
        </div>
        <span className="absolute -left-[3px] top-[72px] h-6 w-[3px] rounded-l bg-slate-400 dark:bg-slate-600" />
        <span className="absolute -left-[3px] top-[108px] h-10 w-[3px] rounded-l bg-slate-400 dark:bg-slate-600" />
        <span className="absolute -left-[3px] top-[154px] h-10 w-[3px] rounded-l bg-slate-400 dark:bg-slate-600" />
        <span className="absolute -right-[3px] top-[120px] h-16 w-[3px] rounded-r bg-slate-400 dark:bg-slate-600" />
      </div>

      <div className="absolute left-0 top-14 z-20" style={chipStyle(1100)}>
        <div
          className="ac-loop flex items-center gap-2 rounded-2xl border border-white/70 bg-white/90 px-2.5 py-1.5 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-[#0b1120]/90"
          style={{ animation: 'ac-float 4s ease-in-out infinite' }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <IndianRupee className="h-3 w-3" />
          </span>
          <div className="leading-tight">
            <p className="text-[9px] font-extrabold text-slate-900 dark:text-white">Royalty credited</p>
            <p className="text-[8px] font-bold text-emerald-600 dark:text-emerald-400">+ ₹4,820</p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-16 right-0 z-20" style={chipStyle(1400)}>
        <div
          className="ac-loop flex items-center gap-2 rounded-2xl border border-white/70 bg-white/90 px-2.5 py-1.5 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-[#0b1120]/90"
          style={{ animation: 'ac-float 4.6s ease-in-out 0.8s infinite' }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0052CC]/12 text-[#0052CC] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
            <Globe className="h-3 w-3" />
          </span>
          <div className="leading-tight">
            <p className="text-[9px] font-extrabold text-slate-900 dark:text-white">New order</p>
            <p className="text-[8px] font-semibold text-slate-500 dark:text-slate-400">Amazon · Flipkart</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------ Main Hero Component ------------------------------ */

export const Hero: React.FC<HeroProps> = ({
  videoSrc = '/video.mp4',
  logoSrc,
  onSelectPlan,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [intro, setIntro] = useState<'show' | 'leaving' | 'done'>('show');
  const [ready, setReady] = useState(false);

  const current = SLIDES[activeSlide] || SLIDES[0];
  const device: Device = SLIDE_DEVICE[activeSlide] ?? 'laptop';

  const go = (i: number) => setActiveSlide((i + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setIntro('done');
      setReady(true);
      return;
    }
    const t = [
      setTimeout(() => setIntro('leaving'), 1400),
      setTimeout(() => setReady(true), 1650),
      setTimeout(() => setIntro('done'), 2350),
    ];
    return () => t.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setActiveSlide((p) => (p + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [activeSlide, ready]);

  // Restart the in-screen story whenever the slide changes or the intro ends.
  const screenKey = `${current.id}-${ready ? 'r' : 'w'}`;

  const ctrlBtn =
    'flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white/85 text-slate-900 backdrop-blur transition hover:scale-105 hover:border-[#0052CC] hover:text-[#0052CC] dark:border-slate-700 dark:bg-[#050811]/90 dark:text-slate-100 dark:hover:border-[#FF7300] dark:hover:text-[#FF7300] cursor-pointer';

  return (
    <section
      id="home"
      className="w-full bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100"
    >
      <style>{CSS}</style>

      <div className="relative flex min-h-[calc(100vh-80px)] w-full items-center overflow-hidden py-8 lg:py-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>

        <div aria-hidden className="pointer-events-none absolute inset-0 backdrop-blur-[3px]" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/90 via-white/62 to-white/40 dark:hidden"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#090d16]/94 via-[#090d16]/78 to-[#090d16]/62 dark:block"
        />

        {/* premium ambience: aurora glows + fine dot grid */}
        <div
          aria-hidden
          className="ac-loop pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#1A8CFF]/20 blur-3xl dark:bg-[#FF7300]/16"
          style={{ animation: 'ac-aurora 11s ease-in-out infinite' }}
        />
        <div
          aria-hidden
          className="ac-loop pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#0052CC]/16 blur-3xl dark:bg-[#FFA600]/12"
          style={{ animation: 'ac-aurora 14s ease-in-out 1.5s infinite reverse' }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 text-slate-900/10 dark:text-white/10"
          style={{
            backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
            backgroundSize: '26px 26px',
            WebkitMaskImage: 'radial-gradient(ellipse at 70% 50%, black 10%, transparent 70%)',
            maskImage: 'radial-gradient(ellipse at 70% 50%, black 10%, transparent 70%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 md:gap-8 lg:grid-cols-12 lg:gap-7">
            {/* LEFT COLUMN */}
            <div className="space-y-3 sm:space-y-4 lg:col-span-6">
              <div className="ac-anim" style={animStyle(ready, 0, 'ac-spring-up', 550)}>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0052CC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md shadow-[#0052CC]/30 transition-colors duration-300 dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/30">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white dark:bg-slate-950" />
                  Publishing • Design • Printing • Marketing
                </span>
              </div>

              <h1
                className="ac-anim text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl xl:text-[48px]"
                style={animStyle(ready, 100, 'ac-spring-up', 650)}
              >
                <span className="block text-[#0052CC] drop-shadow-[0_1px_10px_rgba(255,255,255,0.85)] transition-colors duration-300 dark:text-[#FF7300] dark:drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
                  Publish, Design &amp; Print
                </span>
                <span className="mt-0.5 block text-slate-950 drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)] dark:text-white dark:drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
                  With Full Digital Marketing
                </span>
              </h1>

              <div
                className="ac-anim flex items-center gap-2 text-sm font-bold text-slate-900 drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)] dark:text-white dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-base"
                style={animStyle(ready, 200, 'ac-spring-up', 600)}
              >
                <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-[#0052CC] transition-colors duration-300 dark:bg-[#FF7300]" />
                <span>Focus:</span>
                <span className="relative inline-block h-[1.45em] overflow-hidden">
                  <span
                    key={current.id}
                    className="inline-block font-extrabold text-[#0052CC] transition-colors duration-300 dark:text-[#FF7300]"
                    style={{ animation: 'ac-word-in 420ms cubic-bezier(.22,1,.36,1) both' }}
                  >
                    {current.word}
                  </span>
                </span>
              </div>

              <p
                className="ac-anim max-w-lg text-xs font-semibold leading-relaxed text-slate-900 drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)] dark:text-slate-100 dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-sm"
                style={animStyle(ready, 280, 'ac-spring-up', 650)}
              >
                Complete book publishing, cover &amp; interior design, print-on-demand printing,
                and full digital marketing packages with 100% author profit and global reach.
              </p>

              <div
                className="ac-anim flex flex-wrap items-center gap-2.5 pt-0.5 sm:gap-3"
                style={animStyle(ready, 360, 'ac-spring-up', 650)}
              >
                <button
                  type="button"
                  onClick={() => onSelectPlan?.('Custom Publishing Inquiry')}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#0052CC] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#0052CC]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#003d99] dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/30 dark:hover:bg-[#FFA600] sm:text-sm cursor-pointer"
                >
                  <span>Start Publishing</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <a
                  href="tel:+918299890048"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#0052CC] bg-white/90 px-4 py-2 text-xs font-bold text-[#0052CC] backdrop-blur transition-all duration-200 hover:bg-[#0052CC] hover:text-white dark:border-[#FF7300] dark:bg-[#050811]/90 dark:text-[#FFA600] dark:hover:bg-[#FF7300] dark:hover:text-slate-950 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Talk to Publishing Desk</span>
                </a>
              </div>

              {/* Topic Switcher Pills */}
              <div
                className="ac-anim flex flex-wrap items-center gap-1.5 pt-1"
                style={animStyle(ready, 440, 'ac-spring-up', 650)}
              >
                {[
                  { Icon: BookOpen, label: 'Publishing & Print' },
                  { Icon: Printer, label: 'Book Design' },
                  { Icon: Globe, label: '150+ Countries' },
                  { Icon: Megaphone, label: 'Digital Marketing' },
                ].map(({ Icon, label }, i) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => go(i)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-all duration-200 cursor-pointer ${
                      i === activeSlide
                        ? 'scale-[1.03] border-[#0052CC] bg-[#0052CC] text-white shadow-xs dark:border-[#FF7300] dark:bg-[#FF7300] dark:text-slate-950'
                        : 'border-slate-300/90 bg-white/85 text-slate-900 hover:border-[#0052CC] hover:text-[#0052CC] dark:border-slate-700/90 dark:bg-[#050811]/85 dark:text-slate-100 dark:hover:border-[#FF7300] dark:hover:text-[#FF7300]'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN — morphing 3D device showcase */}
            <div
              className="ac-anim relative flex flex-col items-center lg:col-span-6"
              style={animStyle(ready, 220, 'ac-spring-up', 750)}
            >
              <div
                aria-hidden
                className="ac-liquid pointer-events-none absolute -inset-4 z-0 bg-white/80 blur-xl dark:hidden"
                style={{ animation: 'ac-liquid-circle 8s ease-in-out infinite' }}
              />
              <div
                aria-hidden
                className="ac-liquid pointer-events-none absolute -left-2 top-6 z-0 h-52 w-52 bg-white/85 blur-md sm:h-60 sm:w-60 dark:hidden"
                style={{ animation: 'ac-liquid-circle 6.5s ease-in-out 1.2s infinite reverse' }}
              />
              <div
                aria-hidden
                className="ac-liquid pointer-events-none absolute -inset-5 z-0 hidden rounded-full bg-gradient-to-br from-[#04070f]/95 via-[#091224]/92 to-[#04070f]/95 shadow-[0_0_60px_rgba(255,115,0,0.16)] ring-1 ring-[#FF7300]/25 backdrop-blur-md dark:block"
                style={{ animation: 'ac-liquid-circle 8s ease-in-out infinite' }}
              />
              <div
                aria-hidden
                className="ac-liquid pointer-events-none absolute -left-3 top-4 z-0 hidden h-56 w-56 rounded-full bg-gradient-to-tr from-[#03060c]/95 via-[#1a0d04]/90 to-[#FF7300]/15 ring-1 ring-[#FFA600]/20 blur-[1px] sm:h-64 sm:w-64 dark:block"
                style={{ animation: 'ac-liquid-circle 6.2s ease-in-out 1s infinite reverse' }}
              />

              <div className="relative z-10 flex w-full max-w-[540px] flex-col gap-3">
                {/* Device stage */}
                <div className="relative h-[300px] w-full sm:h-[380px]">
                  <div className="absolute inset-0 origin-center scale-[0.78] sm:scale-100">
                    <div style={deviceStage(device === 'laptop', 'translate3d(0,30px,-120px) scale(.9)')}>
                      <MacBook3D
                        key={`mb-${screenKey}`}
                        active={device === 'laptop'}
                        slide={current}
                        logoSrc={logoSrc}
                      />
                    </div>
                    <div
                      style={deviceStage(
                        device === 'desktop',
                        'translate3d(0,40px,-160px) scale(.85) rotateY(-24deg)'
                      )}
                    >
                      <IMac3D
                        key={`im-${screenKey}`}
                        active={device === 'desktop'}
                        slide={current}
                        logoSrc={logoSrc}
                      />
                    </div>
                    <div
                      style={deviceStage(
                        device === 'iphone',
                        'translate3d(0,60px,-100px) rotateZ(8deg) scale(.8)'
                      )}
                    >
                      <IPhone3D
                        key={`ip-${screenKey}`}
                        active={device === 'iphone'}
                        slide={current}
                        logoSrc={logoSrc}
                      />
                    </div>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex w-full flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-1.5">
                    <button type="button" aria-label="Previous slide" onClick={() => go(activeSlide - 1)} className={ctrlBtn}>
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button type="button" aria-label="Next slide" onClick={() => go(activeSlide + 1)} className={ctrlBtn}>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {SLIDES.map((s, i) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-label={s.category}
                        onClick={() => setActiveSlide(i)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          i === activeSlide
                            ? 'w-6 bg-[#0052CC] dark:bg-[#FF7300]'
                            : 'w-2 bg-slate-400/80 dark:bg-slate-600'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1">
                    {DEVICE_ICONS.map(({ device: d, Icon, slide, label }) => (
                      <button
                        key={d}
                        type="button"
                        aria-label={label}
                        onClick={() => setActiveSlide(slide)}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition cursor-pointer ${
                          d === device
                            ? 'border-[#0052CC] bg-[#0052CC] text-white dark:border-[#FF7300] dark:bg-[#FF7300] dark:text-slate-950'
                            : 'border-slate-300 bg-white/85 text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC] dark:border-slate-700 dark:bg-[#050811]/90 dark:text-slate-200 dark:hover:border-[#FF7300] dark:hover:text-[#FF7300]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* OPENING ANIMATION */}
      {intro !== 'done' && (
        <div
          aria-hidden
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-white dark:bg-[#090d16]"
          style={{
            transform: intro === 'leaving' ? 'translateY(-100%)' : 'translateY(0)',
            transition: 'transform 750ms cubic-bezier(.76,0,.24,1)',
          }}
        >
          <div style={{ animation: 'ac-pop 750ms cubic-bezier(.22,1,.36,1) both' }}>
            <LogoMark size={74} logoSrc={logoSrc} />
          </div>
          <div
            className="text-2xl tracking-tight sm:text-3xl"
            style={{ animation: 'ac-spring-up 600ms cubic-bezier(.22,1,.36,1) 250ms both' }}
          >
            <span className="font-extrabold text-[#0052CC] dark:text-[#FF7300]">Advik</span>{' '}
            <span className="font-semibold text-slate-900 dark:text-white">Creations</span>
          </div>
          <div className="h-1 w-32 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full bg-gradient-to-r from-[#0052CC] to-[#1A8CFF] dark:from-[#FF7300] dark:to-[#FFA600]"
              style={{ animation: 'ac-load 1200ms ease-out both' }}
            />
          </div>
        </div>
      )}
    </section>
  );
};