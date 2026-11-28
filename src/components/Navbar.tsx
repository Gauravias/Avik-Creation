import { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  BookOpen,
  Calculator,
  HelpCircle,
  Sun,
  Moon,
  Layers,
  Globe,
  Megaphone,
  ArrowUpRight,
} from 'lucide-react';

export interface NavbarProps {
  logoSrc?: string;
  videoSrc?: string;
  theme?: 'light' | 'dark';
  darkMode?: boolean;
  onToggleTheme?: () => void;
  onToggleDarkMode?: () => void;
  onOpenCalculator?: () => void;
}

type MacFinish = 'themeAccent' | 'midnight' | 'silver';

const MAC_FINISHES: {
  id: MacFinish;
  label: string;
  swatchClass: string;
  baseClass: string;
}[] = [
  {
    id: 'themeAccent',
    label: 'Brand',
    swatchClass: 'bg-[#0052CC] ring-[#1A8CFF] dark:bg-[#FF7300] dark:ring-[#FFA600]',
    baseClass:
      'bg-gradient-to-b from-[#0b254f] via-[#071936] to-[#040e20] border-[#1A8CFF]/45 dark:from-[#2b1300] dark:via-[#1a0b00] dark:to-[#0d0500] dark:border-[#FF7300]/50',
  },
  {
    id: 'midnight',
    label: 'Dark',
    swatchClass: 'bg-slate-900 ring-slate-600',
    baseClass:
      'bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 border-slate-700/90 dark:from-[#060b16] dark:via-[#091224] dark:to-[#040812] dark:border-[#FF7300]/35',
  },
  {
    id: 'silver',
    label: 'Slate',
    swatchClass: 'bg-slate-300 ring-slate-400',
    baseClass:
      'bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 border-slate-400/80 dark:from-[#1a120b] dark:via-[#120c07] dark:to-[#090603] dark:border-[#FFA600]/35',
  },
];

const RESOURCE_SUBMENU = [
  {
    title: 'Publishing & Print Guide',
    desc: 'Book design, POD printing & ISBN steps',
    href: '#process',
    icon: BookOpen,
  },
  {
    title: 'Royalty & Print Calculator',
    desc: 'Estimate print cost & author profit',
    href: '#calculator',
    icon: Calculator,
  },
  {
    title: 'Digital Marketing Suite',
    desc: 'Launch promotions, ads & global reach',
    href: '#services',
    icon: Megaphone,
  },
  {
    title: '150+ Global Stores',
    desc: 'Paperback, hardcover, eBook & audio',
    href: '#why-us',
    icon: Globe,
  },
  {
    title: 'Author FAQs',
    desc: 'Answers on rights, stock & payouts',
    href: '#why-us',
    icon: HelpCircle,
  },
];

const applyThemeToDom = (dark: boolean) => {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const body = document.body;

  if (dark) {
    root.classList.add('dark');
    body?.classList.add('dark');
    root.setAttribute('data-theme', 'dark');
    body?.setAttribute('data-theme', 'dark');
  } else {
    root.classList.remove('dark');
    body?.classList.remove('dark');
    root.setAttribute('data-theme', 'light');
    body?.setAttribute('data-theme', 'light');
  }

  let fallbackStyle = document.getElementById('ac-dark-fallback-style') as HTMLStyleElement | null;
  if (!fallbackStyle) {
    fallbackStyle = document.createElement('style');
    fallbackStyle.id = 'ac-dark-fallback-style';
    document.head.appendChild(fallbackStyle);
  }

  if (dark) {
    fallbackStyle.textContent = `
      html.dark, html.dark body {
        background-color: #090d16 !important;
        color: #f1f5f9 !important;
        color-scheme: dark !important;
      }
    `;
  } else {
    fallbackStyle.textContent = `
      html:not(.dark), html:not(.dark) body {
        background-color: #ffffff !important;
        color: #0f172a !important;
        color-scheme: light !important;
      }
    `;
  }
};

export function Navbar({
  logoSrc = '/logo.png',
  videoSrc = '/video.mp4',
  theme,
  darkMode,
  onToggleTheme,
  onToggleDarkMode,
  onOpenCalculator,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [macFinish, setMacFinish] = useState<MacFinish>('themeAccent');
  const [logoError, setLogoError] = useState(false);

  const controlledDark =
    typeof darkMode === 'boolean' ? darkMode : theme ? theme === 'dark' : undefined;

  const [internalDark, setInternalDark] = useState<boolean>(() => {
    if (typeof controlledDark === 'boolean') return controlledDark;
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // ignore storage errors
    }
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    if (typeof controlledDark === 'boolean') {
      setInternalDark(controlledDark);
    }
  }, [controlledDark]);

  const isDark = typeof controlledDark === 'boolean' ? controlledDark : internalDark;

  useEffect(() => {
    applyThemeToDom(isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const handleDarkToggle = () => {
    const next = !isDark;
    setInternalDark(next);
    applyThemeToDom(next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
    onToggleDarkMode?.();
    onToggleTheme?.();
  };

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const activeFinish =
    MAC_FINISHES.find((f) => f.id === macFinish) || MAC_FINISHES[0];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setResourcesOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setResourcesOpen(false);
    }, 160);
  };

  return (
    <header
      style={{ backgroundColor: isDark ? undefined : '#FFFFFF' }}
      className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white text-slate-900 shadow-[0_2px_20px_-8px_rgba(15,23,42,0.08)] transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#090d16]/90 dark:text-slate-100 dark:shadow-[0_2px_24px_-8px_rgba(0,0,0,0.65)]"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href="#home" className="group flex shrink-0 items-center gap-2.5">
          {logoSrc && !logoError ? (
            <img
              src={logoSrc}
              alt="Advik Creations"
              onError={() => setLogoError(true)}
              className="h-8 w-8 rounded-full border border-slate-200 bg-white object-contain p-0.5 sm:h-9 sm:w-9 dark:border-slate-700"
            />
          ) : (
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 p-1.5 shadow-xs ring-1 ring-slate-200/80 transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9 dark:ring-slate-700">
              <svg viewBox="0 0 64 48" className="h-full w-full" fill="none" role="img" aria-label="Advik Creations">
                <path d="M8 42L22 6H31L17 42H8Z" fill="#FF7300" />
                <path d="M22 6H31L41 34H32L22 6Z" fill="#E2E8F0" />
                <path
                  d="M54 14C50 9 43 7 37 10C30 13 27 21 29 29C31 37 39 42 47 40C51 39 54 36 56 33L49 28C47 31 43 32 40 30C36 28 35 22 38 18C41 15 46 15 49 19L54 14Z"
                  fill="#1A8CFF"
                />
              </svg>
            </span>
          )}
          <span className="text-base font-extrabold tracking-tight sm:text-xl">
            <span className="text-[#0052CC] transition-colors duration-300 dark:text-[#FF7300]">
              Advik
            </span>{' '}
            <span className="text-slate-900 dark:text-white">Creations</span>
          </span>
        </a>

        {/* Desktop Navigation Pill Group */}
        <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white px-2 py-1 md:flex dark:border-slate-800/80 dark:bg-slate-900/75">
          <a
            href="#home"
            className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-[#0052CC] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-[#FF7300]"
          >
            Home
          </a>
          <a
            href="#services"
            className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-[#0052CC] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-[#FF7300]"
          >
            Services
          </a>
          <a
            href="#plans"
            className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-[#0052CC] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-[#FF7300]"
          >
            Plans
          </a>

          {/* Resources Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              aria-expanded={resourcesOpen}
              onClick={() => setResourcesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition cursor-pointer ${
                resourcesOpen
                  ? 'bg-blue-50 text-[#0052CC] dark:bg-slate-800 dark:text-[#FF7300]'
                  : 'text-slate-700 hover:bg-blue-50 hover:text-[#0052CC] dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-[#FF7300]'
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  resourcesOpen ? 'rotate-180 text-[#0052CC] dark:text-[#FF7300]' : ''
                }`}
              />
            </button>

            {resourcesOpen && (
              <div
                style={{ backgroundColor: isDark ? undefined : '#FFFFFF' }}
                className="absolute left-1/2 top-full z-50 mt-3 w-[640px] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-800 dark:bg-[#090d16]"
              >
                <div className="grid grid-cols-12 items-center gap-4">
                  <div className="col-span-6 space-y-1">
                    <p className="px-2.5 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Author Resources
                    </p>
                    {RESOURCE_SUBMENU.map((item) => {
                      const IconComp = item.icon;
                      return (
                        <a
                          key={item.title}
                          href={item.href}
                          onClick={() => setResourcesOpen(false)}
                          className="group flex items-start gap-2.5 rounded-xl p-2 transition hover:bg-blue-50/70 dark:hover:bg-slate-800/70"
                        >
                          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0052CC]/10 text-[#0052CC] transition-colors group-hover:bg-[#0052CC] group-hover:text-white dark:bg-[#FF7300]/15 dark:text-[#FF7300] dark:group-hover:bg-[#FF7300] dark:group-hover:text-slate-950">
                            <IconComp className="h-3.5 w-3.5" />
                          </span>
                          <div>
                            <p className="text-xs font-bold text-slate-900 group-hover:text-[#0052CC] dark:text-white dark:group-hover:text-[#FF7300]">
                              {item.title}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {item.desc}
                            </p>
                          </div>
                        </a>
                      );
                    })}
                  </div>

                  <div className="col-span-6 flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-[#0d1322]">
                    <div className="mb-2 flex justify-end">
                      <div
                        role="group"
                        aria-label="Mac finish"
                        className="flex items-center gap-1.5 rounded-full border border-slate-300/80 bg-white px-2 py-1 dark:border-slate-700 dark:bg-slate-900"
                      >
                        {MAC_FINISHES.map((fin) => {
                          const active = fin.id === macFinish;
                          return (
                            <button
                              key={fin.id}
                              type="button"
                              aria-label={fin.label}
                              onClick={() => setMacFinish(fin.id)}
                              className={`h-3 rounded-full transition-all duration-200 cursor-pointer ${
                                fin.swatchClass
                              } ${
                                active
                                  ? 'w-5 ring-2 ring-offset-1 ring-[#0052CC] dark:ring-[#FF7300]'
                                  : 'w-3 opacity-65 hover:opacity-100'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col items-center">
                      <div
                        className={`relative h-40 w-full overflow-hidden rounded-xl border-[3px] p-1 shadow-lg transition-colors duration-300 ${activeFinish.baseClass}`}
                      >
                        <div className="relative h-full w-full overflow-hidden rounded-lg bg-slate-950">
                          <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="h-full w-full object-cover"
                          >
                            <source src={videoSrc} type="video/mp4" />
                          </video>

                          <div
                            aria-hidden
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white/85 via-white/35 to-transparent backdrop-blur-[3px]"
                          />
                        </div>
                      </div>

                      <div className="h-2 w-16 rounded-b-md bg-slate-400 dark:bg-slate-600" />
                      <div className="h-1 w-28 rounded-full bg-slate-300 dark:bg-slate-700" />
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setResourcesOpen(false);
                        onOpenCalculator?.();
                      }}
                      className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0052CC] px-2.5 py-2 text-xs font-bold text-white transition hover:bg-[#003d99] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600] cursor-pointer"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Open Royalty Tool</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="#portfolio"
            className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-[#0052CC] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-[#FF7300]"
          >
            About
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={handleDarkToggle}
            className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border p-1 transition-colors duration-300 sm:h-9 sm:w-16 cursor-pointer ${
              isDark
                ? 'border-[#FF7300]/55 bg-slate-900 shadow-inner'
                : 'border-[#0052CC]/35 bg-blue-50/80 shadow-inner'
            }`}
          >
            <span className="flex w-full items-center justify-between px-1.5">
              <Sun
                className={`h-3.5 w-3.5 transition-opacity duration-200 ${
                  isDark ? 'text-slate-500 opacity-50' : 'text-[#0052CC] opacity-0'
                }`}
              />
              <Moon
                className={`h-3.5 w-3.5 transition-opacity duration-200 ${
                  isDark ? 'text-[#FF7300] opacity-0' : 'text-[#0052CC]/60 opacity-75'
                }`}
              />
            </span>

            <span
              className={`absolute left-1 flex h-6 w-6 items-center justify-center rounded-full shadow-md transition-transform duration-300 sm:h-7 sm:w-7 ${
                isDark
                  ? 'translate-x-6 bg-[#FF7300] text-slate-950 sm:translate-x-7'
                  : 'translate-x-0 bg-[#0052CC] text-white ring-1 ring-[#1A8CFF]/40'
              }`}
            >
              {isDark ? (
                <Moon className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </span>
          </button>

          <a
            href="#plans"
            className="hidden rounded-full bg-[#0052CC] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-[#0052CC]/25 transition hover:-translate-y-0.5 hover:bg-[#003d99] hover:shadow-md dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/25 dark:hover:bg-[#FFA600] sm:inline-flex sm:text-sm"
          >
            Get Started
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:border-[#0052CC] dark:hover:border-[#FF7300] sm:h-9 sm:w-9 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{ backgroundColor: isDark ? undefined : '#FFFFFF' }}
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-xl md:hidden dark:border-slate-800 dark:bg-[#090d16]/98"
        >
          <div className="mb-3 grid grid-cols-3 gap-2">
            <a
              href="#services"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:border-[#0052CC] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-100 dark:hover:border-[#FF7300]"
            >
              <span>Services</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0052CC] dark:text-[#FF7300]" />
            </a>
            <a
              href="#plans"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:border-[#0052CC] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-100 dark:hover:border-[#FF7300]"
            >
              <span>Plans</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0052CC] dark:text-[#FF7300]" />
            </a>
            <a
              href="#portfolio"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:border-[#0052CC] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-100 dark:hover:border-[#FF7300]"
            >
              <span>About</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0052CC] dark:text-[#FF7300]" />
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#0d1322]">
            <button
              type="button"
              onClick={() => setMobileResourcesOpen((prev) => !prev)}
              className="flex w-full items-center justify-between rounded-xl px-2 py-1.5 text-sm font-extrabold text-slate-900 dark:text-white cursor-pointer"
            >
              <span>Resources</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  mobileResourcesOpen ? 'rotate-180 text-[#0052CC] dark:text-[#FF7300]' : ''
                }`}
              />
            </button>

            {mobileResourcesOpen && (
              <div className="mt-2 space-y-3">
                <div className="space-y-1">
                  {RESOURCE_SUBMENU.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <a
                        key={item.title}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-blue-50/70 dark:text-slate-200 dark:hover:bg-slate-800/80"
                      >
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#0052CC]/10 text-[#0052CC] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                          <IconComp className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-bold">{item.title}</p>
                          <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                            {item.desc}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#090d16]">
                  <div className="mb-2 flex justify-end">
                    <div className="flex items-center gap-1.5">
                      {MAC_FINISHES.map((fin) => (
                        <button
                          key={fin.id}
                          type="button"
                          aria-label={fin.label}
                          onClick={() => setMacFinish(fin.id)}
                          className={`h-3.5 rounded-full transition-all cursor-pointer ${
                            fin.swatchClass
                          } ${
                            fin.id === macFinish
                              ? 'w-5 ring-2 ring-[#0052CC] dark:ring-[#FF7300]'
                              : 'w-3.5 opacity-65'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div
                    className={`relative h-36 w-full overflow-hidden rounded-xl border-[3px] p-1 transition-colors ${activeFinish.baseClass}`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-lg bg-slate-950">
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                      >
                        <source src={videoSrc} type="video/mp4" />
                      </video>
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white/85 via-white/35 to-transparent backdrop-blur-[3px]"
                      />
                    </div>
                  </div>
                  <div className="mx-auto h-2 w-16 rounded-b-md bg-slate-400 dark:bg-slate-600" />
                </div>
              </div>
            )}
          </div>

          <a
            href="#plans"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex w-full items-center justify-center rounded-xl bg-[#0052CC] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#003d99] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  );
}