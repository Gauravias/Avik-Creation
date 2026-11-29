import { useState, useRef, useEffect } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  BookOpen,
  FileText,
  Briefcase,
  Users,
  Megaphone,
  Sun,
  Moon,
  ArrowUpRight,
  PenTool,
} from 'lucide-react';

export interface NavbarProps {
  logoSrc?: string;
  videoSrc?: string;
  theme?: 'light' | 'dark';
  darkMode?: boolean;
  onToggleTheme?: () => void;
  onToggleDarkMode?: () => void;
  onOpenCalculator?: () => void;
  onNavigate?: (path: string, sectionId?: string) => void;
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
    swatchClass: 'bg-[#E85D04] ring-[#F48C06] dark:bg-[#FF7300] dark:ring-[#FFA600]',
    baseClass:
      'bg-gradient-to-b from-[#3b1502] via-[#240c01] to-[#120500] border-[#E85D04]/50 dark:from-[#2b1300] dark:via-[#1a0b00] dark:to-[#0d0500] dark:border-[#FF7300]/50',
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
    title: 'Blog',
    desc: 'Publishing tips, design notes & industry guides',
    path: '/blog',
    sectionId: undefined,
    icon: FileText,
  },
  {
    title: 'Case Studies',
    desc: 'Author launches, book design & campaign stories',
    path: '/case-studies',
    sectionId: undefined,
    icon: Briefcase,
  },
  {
    title: 'Team',
    desc: 'Editors, designers, developers & print specialists',
    path: '/team',
    sectionId: undefined,
    icon: Users,
  },
  {
    title: 'Publishing Process',
    desc: 'Step-by-step workflow from manuscript to print',
    path: '/publishing-process',
    sectionId: 'process',
    icon: BookOpen,
  },
  {
    title: 'Digital Marketing Service',
    desc: 'Ads, trailers, social reach & content growth',
    path: '/digital-marketing-service',
    sectionId: undefined,
    icon: Megaphone,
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

  let fallbackStyle = document.getElementById('vb-dark-fallback-style') as HTMLStyleElement | null;
  if (!fallbackStyle) {
    fallbackStyle = document.createElement('style');
    fallbackStyle.id = 'vb-dark-fallback-style';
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
        color: #1A1A1A !important;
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
  onNavigate,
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

  const resourceDropdownRef = useRef<HTMLDivElement>(null);
  const resourceTimerRef = useRef<number | null>(null);

  const activeFinish =
    MAC_FINISHES.find((f) => f.id === macFinish) || MAC_FINISHES[0];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (resourceDropdownRef.current && !resourceDropdownRef.current.contains(target)) {
        setResourcesOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleResourceEnter = () => {
    if (resourceTimerRef.current) window.clearTimeout(resourceTimerRef.current);
    setResourcesOpen(true);
  };

  const handleResourceLeave = () => {
    resourceTimerRef.current = window.setTimeout(() => {
      setResourcesOpen(false);
    }, 160);
  };

  const goTo = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    path: string,
    sectionId?: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setResourcesOpen(false);

    if (onNavigate) {
      onNavigate(path, sectionId);
    } else if (typeof window !== 'undefined') {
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

  return (
    <header
      style={{ backgroundColor: isDark ? undefined : '#FFFFFF' }}
      className="sticky top-0 z-40 w-full border-b border-orange-200/80 bg-white text-slate-900 shadow-[0_2px_20px_-8px_rgba(232,93,4,0.12)] backdrop-blur-xl transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#090d16]/90 dark:text-slate-100 dark:shadow-[0_2px_24px_-8px_rgba(0,0,0,0.65)]"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
        {/* Brand Logo -> Clean "/" without # */}
        <a
          href="/"
          onClick={(e) => goTo(e, '/')}
          className="group flex shrink-0 items-center gap-2.5"
        >
          {logoSrc && !logoError ? (
            <img
              src={logoSrc}
              alt="Vagmine Books"
              onError={() => setLogoError(true)}
              className="h-8 w-8 rounded-full border border-orange-200 bg-white object-contain p-0.5 sm:h-9 sm:w-9 dark:border-slate-700"
            />
          ) : (
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 p-1.5 text-xs font-black text-[#E85D04] shadow-xs ring-1 ring-[#E85D04]/40 sm:h-9 sm:w-9 dark:text-[#FF7300]">
              VB
            </span>
          )}
          <span className="text-base font-extrabold tracking-tight sm:text-xl">
            <span className="text-[#E85D04] transition-colors duration-300 dark:text-[#FF7300]">
              Vagmine
            </span>{' '}
            <span className="text-slate-900 dark:text-white">Books</span>
          </span>
          <span className="hidden rounded-full bg-orange-50 px-2 py-0.5 font-mono text-[10px] font-bold text-[#E85D04] sm:inline-block dark:bg-orange-950/50 dark:text-[#FFA600]">
            EST. 2021
          </span>
        </a>

        {/* Desktop Menu: Home -> About -> Service -> Book Store -> Resources */}
        <nav className="hidden items-center gap-1 rounded-full border border-orange-200/80 bg-white px-2 py-1 md:flex dark:border-slate-800/80 dark:bg-slate-900/75">
          <a
            href="/"
            onClick={(e) => goTo(e, '/')}
            className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-[#E85D04] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-[#FF7300]"
          >
            Home
          </a>

          <a
            href="/about"
            onClick={(e) => goTo(e, '/about')}
            className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-[#E85D04] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-[#FF7300]"
          >
            About
          </a>

          <a
            href="/service"
            onClick={(e) => goTo(e, '/service')}
            className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-[#E85D04] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-[#FF7300]"
          >
            Service
          </a>

          <a
            href="/book-store"
            onClick={(e) => goTo(e, '/book-store')}
            className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-[#E85D04] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-[#FF7300]"
          >
            Book Store
          </a>

          {/* Resources Dropdown */}
          <div
            ref={resourceDropdownRef}
            className="relative"
            onMouseEnter={handleResourceEnter}
            onMouseLeave={handleResourceLeave}
          >
            <button
              type="button"
              aria-expanded={resourcesOpen}
              onClick={() => setResourcesOpen((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                resourcesOpen
                  ? 'bg-orange-50 text-[#E85D04] dark:bg-slate-800 dark:text-[#FF7300]'
                  : 'text-slate-700 hover:bg-orange-50 hover:text-[#E85D04] dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-[#FF7300]'
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  resourcesOpen ? 'rotate-180 text-[#E85D04] dark:text-[#FF7300]' : ''
                }`}
              />
            </button>

            {resourcesOpen && (
              <div
                style={{ backgroundColor: isDark ? undefined : '#FFFFFF' }}
                className="absolute left-1/2 top-full z-50 mt-3 w-[640px] -translate-x-1/2 rounded-2xl border border-orange-200/80 bg-white p-4 shadow-2xl dark:border-slate-800 dark:bg-[#090d16]"
              >
                <div className="grid grid-cols-12 items-center gap-4">
                  <div className="col-span-6 space-y-1">
                    <p className="px-2.5 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Vagmine Books · Since 2021
                    </p>
                    {RESOURCE_SUBMENU.map((item) => {
                      const IconComp = item.icon;
                      return (
                        <a
                          key={item.title}
                          href={item.path}
                          onClick={(e) => goTo(e, item.path, item.sectionId)}
                          className="group flex items-start gap-2.5 rounded-xl p-2 transition hover:bg-orange-50/80 dark:hover:bg-slate-800/70"
                        >
                          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E85D04]/10 text-[#E85D04] transition-colors group-hover:bg-[#E85D04] group-hover:text-white dark:bg-[#FF7300]/15 dark:text-[#FF7300] dark:group-hover:bg-[#FF7300] dark:group-hover:text-slate-950">
                            <IconComp className="h-3.5 w-3.5" />
                          </span>
                          <div>
                            <p className="text-xs font-bold text-slate-900 group-hover:text-[#E85D04] dark:text-white dark:group-hover:text-[#FF7300]">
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
                              className={`h-3 cursor-pointer rounded-full transition-all duration-200 ${
                                fin.swatchClass
                              } ${
                                active
                                  ? 'w-5 ring-2 ring-[#E85D04] ring-offset-1 dark:ring-[#FF7300]'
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
                      className="mt-3 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#E85D04] px-2.5 py-2 text-xs font-bold text-white transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
                    >
                      <PenTool className="h-3.5 w-3.5" />
                      <span>Open Royalty Tool</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={handleDarkToggle}
            className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border p-1 transition-colors duration-300 sm:h-9 sm:w-16 ${
              isDark
                ? 'border-[#FF7300]/55 bg-slate-900 shadow-inner'
                : 'border-[#E85D04]/40 bg-orange-50/90 shadow-inner'
            }`}
          >
            <span className="flex w-full items-center justify-between px-1.5">
              <Sun
                className={`h-3.5 w-3.5 transition-opacity duration-200 ${
                  isDark ? 'text-slate-500 opacity-50' : 'text-[#E85D04] opacity-0'
                }`}
              />
              <Moon
                className={`h-3.5 w-3.5 transition-opacity duration-200 ${
                  isDark ? 'text-[#FF7300] opacity-0' : 'text-[#E85D04]/70 opacity-75'
                }`}
              />
            </span>

            <span
              className={`absolute left-1 flex h-6 w-6 items-center justify-center rounded-full shadow-md transition-transform duration-300 sm:h-7 sm:w-7 ${
                isDark
                  ? 'translate-x-6 bg-[#FF7300] text-slate-950 sm:translate-x-7'
                  : 'translate-x-0 bg-[#E85D04] text-white ring-1 ring-[#F48C06]/40'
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
            href="/book-store"
            onClick={(e) => goTo(e, '/book-store')}
            className="hidden rounded-full bg-[#E85D04] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] hover:shadow-md sm:inline-flex sm:text-sm dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/25 dark:hover:bg-[#FFA600]"
          >
            Book Store
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:border-[#E85D04] sm:h-9 sm:w-9 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#FF7300]"
          >
            {mobileOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer: Home -> About -> Service -> Book Store */}
      {mobileOpen && (
        <div
          style={{ backgroundColor: isDark ? undefined : '#FFFFFF' }}
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-xl md:hidden dark:border-slate-800 dark:bg-[#090d16]/98"
        >
          <div className="mb-3 grid grid-cols-2 gap-2">
            <a
              href="/"
              onClick={(e) => goTo(e, '/')}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:border-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-100 dark:hover:border-[#FF7300]"
            >
              <span>Home</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
            </a>
            <a
              href="/about"
              onClick={(e) => goTo(e, '/about')}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:border-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-100 dark:hover:border-[#FF7300]"
            >
              <span>About</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
            </a>
            <a
              href="/service"
              onClick={(e) => goTo(e, '/service')}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:border-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-100 dark:hover:border-[#FF7300]"
            >
              <span>Service</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
            </a>
            <a
              href="/book-store"
              onClick={(e) => goTo(e, '/book-store')}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:border-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-slate-100 dark:hover:border-[#FF7300]"
            >
              <span>Book Store</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#0d1322]">
            <button
              type="button"
              onClick={() => setMobileResourcesOpen((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2 py-1.5 text-sm font-extrabold text-slate-900 dark:text-white"
            >
              <span>Resources</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  mobileResourcesOpen ? 'rotate-180 text-[#E85D04] dark:text-[#FF7300]' : ''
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
                        href={item.path}
                        onClick={(e) => goTo(e, item.path, item.sectionId)}
                        className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-orange-50/80 dark:text-slate-200 dark:hover:bg-slate-800/80"
                      >
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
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
                          className={`h-3.5 cursor-pointer rounded-full transition-all ${
                            fin.swatchClass
                          } ${
                            fin.id === macFinish
                              ? 'w-5 ring-2 ring-[#E85D04] dark:ring-[#FF7300]'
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
            href="/book-store"
            onClick={(e) => goTo(e, '/book-store')}
            className="mt-3 flex w-full items-center justify-center rounded-xl bg-[#E85D04] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
          >
            Explore Book Store
          </a>
        </div>
      )}
    </header>
  );
}