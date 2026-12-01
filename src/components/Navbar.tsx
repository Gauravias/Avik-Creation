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
  PhoneCall,
  Mail,
  Sparkles,
  CreditCard,
  CalendarCheck,
  Globe,
} from 'lucide-react';

export interface NavbarProps {
  logoSrc?: string;
  videoSrc?: string;
  theme?: 'light' | 'dark';
  darkMode?: boolean;
  whatsappNumber?: string;
  onToggleTheme?: () => void;
  onToggleDarkMode?: () => void;
  onOpenCalculator?: () => void;
  onNavigate?: (path: string, sectionId?: string) => void;
}

type MacFinish = 'themeAccent' | 'midnight' | 'silver';

interface NavSubItem {
  label: string;
  path: string;
  sectionId?: string;
}

interface NavMenuGroup {
  id: string;
  label: string;
  path: string;
  sectionId?: string;
  items?: NavSubItem[];
}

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

const NAV_MENU_GROUPS: NavMenuGroup[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  {
    id: 'services',
    label: 'Services',
    path: '/service',
    items: [
      { label: 'Book Editing', path: '/book-editing' },
      { label: 'Cover Design', path: '/cover-design' },
      { label: 'EBook Publishing', path: '/ebook-publishing' },
      { label: 'Paperback Publishing', path: '/paperback-publishing' },
      { label: 'Print On Demand', path: '/print-on-demand' },
      { label: 'Online Marketing', path: '/online-marketing' },
      { label: 'Author Branding', path: '/author-branding' },
      { label: 'Book Content Writing', path: '/book-content-writing' },
      { label: 'Digital Marketing', path: '/digital-marketing-service' },
    ],
  },
  {
    id: 'published-books',
    label: 'Published Books',
    path: '/published-books',
    items: [
      { label: 'Poetry', path: '/published-books/poetry' },
      { label: 'Stories', path: '/published-books/stories' },
      { label: 'Academics', path: '/published-books/academics' },
      { label: 'Paper', path: '/published-books/paper' },
      { label: 'Thesis', path: '/published-books/thesis' },
      { label: 'Compendium', path: '/published-books/compendium' },
      { label: 'Children Books', path: '/published-books/children-books' },
      { label: 'General Books', path: '/published-books/general-books' },
      { label: 'Religious Books', path: '/published-books/religious-books' },
    ],
  },
  {
    id: 'packages',
    label: 'Packages',
    path: '/packages',
    items: [
      { label: 'Book Publishing Packages', path: '/packages/book-publishing' },
      { label: 'SEO Packages', path: '/packages/seo' },
      { label: 'SMO Packages', path: '/packages/smo' },
      { label: 'PPC Packages', path: '/packages/ppc' },
      { label: 'CRO Packages', path: '/packages/cro' },
      { label: 'ORM Packages', path: '/packages/orm' },
      { label: 'App Development Packages', path: '/packages/app-development' },
    ],
  },
  {
    id: 'how-to',
    label: 'How To',
    path: '/publishing-process',
    items: [
      { label: 'Publish Thesis', path: '/how-to/publish-thesis' },
      { label: 'Submit Book For Editing', path: '/how-to/submit-book-for-editing' },
      { label: 'Publish A Book', path: '/how-to/publish-a-book' },
      { label: 'Get Book Publishing Quote', path: '/how-to/get-book-publishing-quote' },
      { label: 'Publish Anthology', path: '/how-to/publish-anthology' },
      { label: 'New Authors Join', path: '/how-to/new-authors-join' },
      { label: 'Get Royalty', path: '/how-to/get-royalty' },
      { label: 'Calculate Production Cost', path: '/how-to/calculate-production-cost', sectionId: 'calculator' },
      { label: 'Get Printed Copies', path: '/how-to/get-printed-copies' },
    ],
  },
  {
    id: 'book-store',
    label: 'Book Store',
    path: '/book-store',
    items: [
      { label: 'Buy EBook', path: '/book-store/buy-ebook' },
      { label: 'Vagmine BookStore', path: '/book-store/vagmine-bookstore' },
      { label: 'Flipkart', path: '/book-store/flipkart' },
      { label: 'Amazon.in', path: '/book-store/amazon-in' },
      { label: 'SmashWords', path: '/book-store/smashwords' },
      { label: 'Scribd', path: '/book-store/scribd' },
    ],
  },
  { id: 'authors', label: 'Authors', path: '/authors', sectionId: 'clients' },
  {
    id: 'in-news',
    label: 'In News',
    path: '/in-news',
    items: [
      { label: 'Articles', path: '/in-news/articles' },
      { label: 'Print Media', path: '/in-news/print-media' },
      { label: 'Electronic Media', path: '/in-news/electronic-media' },
    ],
  },
  { id: 'faq', label: 'FAQ', path: '/faq', sectionId: 'faq' },
  { id: 'contact', label: 'Contact', path: '/contact', sectionId: 'footer' },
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
  whatsappNumber = '918299890048',
  onToggleTheme,
  onToggleDarkMode,
  onOpenCalculator,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>('services');
  const [macFinish, setMacFinish] = useState<MacFinish>('themeAccent');
  const [logoError, setLogoError] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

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

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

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

  const handleMenuEnter = (id: string) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setOpenDropdown(id);
  };

  const handleMenuLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const goTo = (
    e: ReactMouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    path: string,
    sectionId?: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setOpenDropdown(null);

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

  const openWhatsAppInquiry = (topic: string) => {
    const msg = `Hi Vagmine Books, I would like assistance regarding "${topic}".`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const activeFinish = MAC_FINISHES.find((f) => f.id === macFinish) || MAC_FINISHES[0];

  return (
    <header
      ref={navContainerRef}
      style={{ backgroundColor: isDark ? undefined : '#FFFFFF' }}
      className="sticky top-0 z-40 w-full bg-white text-slate-900 shadow-[0_6px_28px_-10px_rgba(232,93,4,0.18)] transition-colors duration-300 dark:bg-[#090d16]/95 dark:text-slate-100 dark:shadow-[0_6px_30px_-10px_rgba(0,0,0,0.75)]"
    >
      <style>{`
        @keyframes vbDropdownPop {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .vb-dropdown-animate {
          animation: vbDropdownPop 0.2s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .vb-dropdown-animate {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* 1. Top Utility Strip */}
      <div className="hidden border-b border-orange-100 bg-[#FFF8F2] text-xs text-slate-600 md:block dark:border-slate-800/80 dark:bg-[#060911] dark:text-slate-400">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <a
              href="mailto:jalajt41@gmail.com"
              className="inline-flex items-center gap-1.5 font-medium transition hover:text-[#E85D04] dark:hover:text-[#FFA600]"
            >
              <Mail className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
              <span>Send Publishing Related Queries: jalajt41@gmail.com</span>
            </a>
          </div>

          <div className="flex items-center divide-x divide-orange-200/80 dark:divide-slate-800">
            <span className="pr-3 font-mono text-[11px] font-bold text-[#E85D04] dark:text-[#FFA600]">
              Lucknow · Pan-India &amp; Global Publishing
            </span>
            <div className="flex items-center gap-2.5 pl-3">
              {/* YouTube */}
              <a
                href="https://www.youtube.com/@indiamoon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="transition hover:text-[#E85D04] dark:hover:text-[#FFA600]"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="https://www.instagram.com/indiamooon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition hover:text-[#E85D04] dark:hover:text-[#FFA600]"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/ergauravtripathi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition hover:text-[#E85D04] dark:hover:text-[#FFA600]"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Middle Brand, Consultation, Direct Contact & Theme Bar */}
      <div className="border-b border-orange-100/90 bg-white dark:border-slate-800/80 dark:bg-[#090d16]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3.5 sm:h-20 sm:px-6 lg:px-8">
          {/* Brand Logo */}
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
                className="h-9 w-9 rounded-full border border-orange-200 bg-white object-contain p-0.5 transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11 dark:border-slate-700"
              />
            ) : (
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 p-1.5 text-xs font-black text-[#E85D04] shadow-xs ring-1 ring-[#E85D04]/40 sm:h-11 sm:w-11 sm:text-sm dark:text-[#FF7300]">
                VB
              </span>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-black tracking-tight sm:text-2xl">
                  <span className="text-[#E85D04] transition-colors duration-300 dark:text-[#FF7300]">
                    Vagmine
                  </span>{' '}
                  <span className="text-slate-950 dark:text-white">Books</span>
                </span>
                <span className="hidden rounded-full bg-orange-50 px-2 py-0.5 font-mono text-[10px] font-bold text-[#E85D04] sm:inline-block dark:bg-orange-950/50 dark:text-[#FFA600]">
                  EST. 2021
                </span>
              </div>
              <p className="hidden text-[11px] font-medium text-slate-500 sm:block dark:text-slate-400">
                Book Publishing · Design · Printing · Digital Studio
              </p>
            </div>
          </a>

          {/* Middle Action Pill + Phone Details (Desktop) */}
          <div className="hidden items-center gap-4 lg:flex">
            <button
              type="button"
              onClick={() => openWhatsAppInquiry('Free Publishing Consultation')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#E85D04] dark:bg-slate-800 dark:text-white dark:hover:bg-[#FF7300] dark:hover:text-slate-950"
            >
              <CalendarCheck className="h-3.5 w-3.5 text-[#FFA600] dark:text-current" />
              <span>Book Free Consultation</span>
            </button>

            <a
              href="tel:+918299890048"
              className="flex items-center gap-2.5 rounded-2xl border border-orange-100 bg-[#FFF8F2] px-3 py-1.5 transition hover:border-[#E85D04]/50 dark:border-slate-800 dark:bg-[#0d1322] dark:hover:border-[#FF7300]/50"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E85D04]/15 text-[#E85D04] dark:bg-[#FF7300]/20 dark:text-[#FFA600]">
                <PhoneCall className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <span className="block font-mono text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                  India Desk
                </span>
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                  +91 82998 90048
                </span>
              </div>
            </a>

            <div className="flex items-center gap-2.5 rounded-2xl border border-orange-100 bg-[#FFF8F2] px-3 py-1.5 dark:border-slate-800 dark:bg-[#0d1322]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E85D04]/15 text-[#E85D04] dark:bg-[#FF7300]/20 dark:text-[#FFA600]">
                <Globe className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <span className="block font-mono text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                  Distribution
                </span>
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                  India &amp; Worldwide
                </span>
              </div>
            </div>
          </div>

          {/* Right Controls: Theme Switch + Get Quote + Mobile Burger */}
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

            <button
              type="button"
              onClick={() => openWhatsAppInquiry('Book Publishing & Custom Quote')}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-[#E85D04] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] sm:inline-flex dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/25 dark:hover:bg-[#FFA600]"
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span>Get Quote</span>
            </button>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:border-[#E85D04] lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#FF7300]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Full-Width Brand Colored Navigation Bar (Desktop) */}
      <nav
        aria-label="Primary navigation"
        className="hidden w-full bg-gradient-to-r from-[#E85D04] via-[#F48C06] to-[#E85D04] text-white shadow-sm lg:block dark:border-b dark:border-[#FF7300]/25 dark:from-[#120b05] dark:via-[#1b1006] dark:to-[#120b05]"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            {NAV_MENU_GROUPS.map((group) => {
              const hasItems = Boolean(group.items && group.items.length > 0);
              const isOpen = openDropdown === group.id;

              return (
                <div
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => (hasItems ? handleMenuEnter(group.id) : setOpenDropdown(null))}
                  onMouseLeave={handleMenuLeave}
                >
                  <a
                    href={group.path}
                    onClick={(e) => {
                      if (hasItems) {
                        e.preventDefault();
                        setOpenDropdown((prev) => (prev === group.id ? null : group.id));
                      } else {
                        goTo(e, group.path, group.sectionId);
                      }
                    }}
                    className={`inline-flex items-center gap-1 px-3 py-3 text-[13px] font-bold tracking-wide transition-all duration-200 xl:px-3.5 ${
                      isOpen
                        ? 'bg-black/15 text-white dark:bg-[#FF7300]/20 dark:text-[#FFA600]'
                        : 'text-white/95 hover:bg-black/10 hover:text-white dark:text-slate-200 dark:hover:bg-[#FF7300]/15 dark:hover:text-[#FFA600]'
                    }`}
                  >
                    <span>{group.label}</span>
                    {hasItems && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </a>

                  {hasItems && isOpen && (
                    <div
                      style={{ backgroundColor: isDark ? undefined : '#FFFFFF' }}
                      className="vb-dropdown-animate absolute left-0 top-full z-50 w-64 overflow-hidden rounded-b-2xl border border-orange-200/90 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0d1322]"
                    >
                      <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                        {group.items!.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.path}
                            onClick={(e) => goTo(e, sub.path, sub.sectionId)}
                            className="group flex items-center justify-between px-4 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:bg-orange-50 hover:text-[#E85D04] dark:text-slate-200 dark:hover:bg-slate-800/80 dark:hover:text-[#FFA600]"
                          >
                            <span>{sub.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Resources Mega-Menu (Preserves Interactive Mac Video Preview & Royalty Tool) */}
          <div
            className="relative"
            onMouseEnter={() => handleMenuEnter('resources')}
            onMouseLeave={handleMenuLeave}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'resources'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'resources' ? null : 'resources'))
              }
              className={`inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-3 text-[13px] font-extrabold tracking-wide transition-all duration-200 ${
                openDropdown === 'resources'
                  ? 'bg-black/20 text-white dark:bg-[#FF7300] dark:text-slate-950'
                  : 'bg-black/10 text-white hover:bg-black/20 dark:bg-[#FF7300]/15 dark:text-[#FFA600] dark:hover:bg-[#FF7300]/25'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Resources</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === 'resources' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'resources' && (
              <div
                style={{ backgroundColor: isDark ? undefined : '#FFFFFF' }}
                className="vb-dropdown-animate absolute right-0 top-full z-50 w-[640px] rounded-b-2xl border border-orange-200/90 bg-white p-4 text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-[#090d16] dark:text-slate-100"
              >
                <div className="grid grid-cols-12 items-center gap-4">
                  <div className="col-span-6 space-y-1">
                    <p className="px-2.5 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Vagmine Books · Studio &amp; Guides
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

                  {/* Interactive Mac Finish & Video Preview */}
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
                        setOpenDropdown(null);
                        if (onOpenCalculator) {
                          onOpenCalculator();
                        } else {
                          document
                            .getElementById('calculator')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }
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
        </div>
      </nav>

      {/* 4. Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          style={{ backgroundColor: isDark ? undefined : '#FFFFFF' }}
          className="vb-dropdown-animate max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-2xl lg:hidden dark:border-slate-800 dark:bg-[#090d16]/98"
        >
          {/* Quick Action Buttons */}
          <div className="mb-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => openWhatsAppInquiry('Free Publishing Consultation')}
              className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2.5 text-xs font-extrabold text-white dark:bg-slate-800"
            >
              <CalendarCheck className="h-3.5 w-3.5 text-[#FFA600]" />
              <span>Free Consultation</span>
            </button>

            <a
              href="tel:+918299890048"
              className="flex items-center justify-center gap-1.5 rounded-xl border border-orange-200 bg-[#FFF8F2] px-3 py-2.5 text-xs font-extrabold text-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-[#FFA600]"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>+91 82998 90048</span>
            </a>
          </div>

          {/* Accordion Navigation Groups */}
          <div className="space-y-2">
            {NAV_MENU_GROUPS.map((group) => {
              const hasItems = Boolean(group.items && group.items.length > 0);
              const isExpanded = mobileExpandedId === group.id;

              if (!hasItems) {
                return (
                  <a
                    key={group.id}
                    href={group.path}
                    onClick={(e) => goTo(e, group.path, group.sectionId)}
                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs font-extrabold text-slate-900 hover:border-[#E85D04] dark:border-slate-800 dark:bg-[#0d1322] dark:text-white dark:hover:border-[#FF7300]"
                  >
                    <span>{group.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E85D04] dark:text-[#FF7300]" />
                  </a>
                );
              }

              return (
                <div
                  key={group.id}
                  className="overflow-hidden rounded-xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#0d1322]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpandedId((prev) => (prev === group.id ? null : group.id))
                    }
                    className="flex w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-xs font-extrabold text-slate-900 dark:text-white"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#E85D04] transition-transform duration-200 dark:text-[#FF7300] ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="grid grid-cols-1 gap-1 border-t border-slate-100 bg-[#FFF8F2]/60 p-2 sm:grid-cols-2 dark:border-slate-800 dark:bg-[#090d16]">
                      {group.items!.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.path}
                          onClick={(e) => goTo(e, sub.path, sub.sectionId)}
                          className="rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-orange-100/70 hover:text-[#E85D04] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-[#FFA600]"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Mobile Resources Section */}
            <div className="overflow-hidden rounded-xl border border-orange-200/80 bg-[#FFF8F2] dark:border-slate-800 dark:bg-[#0d1322]">
              <button
                type="button"
                onClick={() =>
                  setMobileExpandedId((prev) => (prev === 'resources' ? null : 'resources'))
                }
                className="flex w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-xs font-extrabold text-[#E85D04] dark:text-[#FFA600]"
              >
                <span>Resources &amp; Studio Preview</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileExpandedId === 'resources' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileExpandedId === 'resources' && (
                <div className="space-y-2 border-t border-orange-200/70 p-2.5 dark:border-slate-800">
                  {RESOURCE_SUBMENU.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <a
                        key={item.title}
                        href={item.path}
                        onClick={(e) => goTo(e, item.path, item.sectionId)}
                        className="flex items-center gap-2.5 rounded-xl bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 dark:bg-[#090d16] dark:text-slate-200"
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
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;