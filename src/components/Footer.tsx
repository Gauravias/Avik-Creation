import { useState } from 'react';
import type { FC, MouseEvent as ReactMouseEvent } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';

export interface FooterProps {
  companyName?: string;
  establishedYear?: string;
  logoSrc?: string;
  whatsappNumber?: string;
  onNavigate?: (path: string, sectionId?: string) => void;
}

const STUDIO_SERVICES = [
  'Book Publishing',
  'Book Printing',
  'Digital Marketing',
  'Content Creation',
  'Book Design',
  'Poster Design',
  'Markup Design',
  'Website Design',
  'App Design',
];

const QUICK_LINKS = [
  { label: 'Home', path: '/', sectionId: undefined },
  { label: 'Service', path: '/service', sectionId: 'services' },
  { label: 'Plans', path: '/', sectionId: 'plans' },
  { label: 'About', path: '/about', sectionId: undefined },
  { label: 'FAQ', path: '/', sectionId: 'faq' },
];

export const Footer: FC<FooterProps> = ({
  companyName = 'Vagmine Books',
  establishedYear = '2021',
  logoSrc = '/logo.png',
  whatsappNumber = '918299890048',
  onNavigate,
}) => {
  const [logoError, setLogoError] = useState(false);

  const handleLinkClick = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    path: string,
    sectionId?: string
  ) => {
    e.preventDefault();

    if (onNavigate) {
      onNavigate(path, sectionId);
    } else if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }

    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi ${companyName}, I would like to connect regarding your services.`
  )}`;

  return (
    <footer
      id="footer"
      className="w-full border-t border-orange-200/80 bg-[#FFFDF9] text-slate-900 transition-colors duration-300 dark:border-slate-800/90 dark:bg-[#090d16] dark:text-slate-100"
    >
      <div className="mx-auto w-full max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-2.5"
            >
              {logoSrc && !logoError ? (
                <img
                  src={logoSrc}
                  alt={companyName}
                  onError={() => setLogoError(true)}
                  className="h-9 w-9 rounded-full border border-orange-200 bg-white object-contain p-0.5 dark:border-slate-700"
                />
              ) : (
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-[#E85D04] ring-1 ring-[#E85D04]/40 dark:text-[#FF7300]">
                  VB
                </span>
              )}
              <span className="text-lg font-extrabold tracking-tight sm:text-xl">
                <span className="text-[#E85D04] dark:text-[#FF7300]">Vagmine</span>{' '}
                <span className="text-slate-950 dark:text-white">Books</span>
              </span>
              <span className="rounded-full bg-orange-100/80 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#E85D04] dark:bg-orange-950/50 dark:text-[#FFA600]">
                EST. {establishedYear}
              </span>
            </a>

            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Established in {establishedYear}, {companyName} brings book publishing, book
              printing, digital marketing, content creation, book design, poster design, markup
              design, website design, and app design together in one place.
            </p>

            <div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm shadow-[#E85D04]/20 transition hover:-translate-y-0.5 hover:bg-[#C2410C] sm:text-sm dark:bg-[#FF7300] dark:text-slate-950 dark:shadow-[#FF7300]/20 dark:hover:bg-[#FFA600]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-950 dark:text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.path}
                    onClick={(e) => handleLinkClick(e, link.path, link.sectionId)}
                    className="text-sm font-medium text-slate-600 transition hover:text-[#E85D04] dark:text-slate-300 dark:hover:text-[#FF7300]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-950 dark:text-white">
              What We Do
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {STUDIO_SERVICES.map((service) => (
                <li key={service}>
                  <a
                    href="/service"
                    onClick={(e) => handleLinkClick(e, '/service', 'services')}
                    className="text-xs font-medium text-slate-600 transition hover:text-[#E85D04] sm:text-sm dark:text-slate-300 dark:hover:text-[#FF7300]"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-orange-200/70 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400">
          <p>
            © {establishedYear}–2026 {companyName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#E85D04] dark:text-[#FFA600]">
            Publishing · Print · Design · Web &amp; App · Digital
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;