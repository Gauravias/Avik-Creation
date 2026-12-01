import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './page/Home';
import { About } from './page/About';
import { Service } from './page/Service';
import { PublicationProcess } from './page/PublicationProcess';
import { Bookediting } from './page/Bookediting';
import { CoverDesign } from './page/CoverDesign';
import { Ebookpub } from './page/Ebookpub';
import { Paperpub } from './page/Paperpub';
import { PrintOnDemand } from './page/printondemand';
import { Onlinemarketing } from './page/Onlinemarketing';
import { Authorbranding } from './page/Authorbranding';
import { Bookcontent } from './page/Bookcontent';
import { Digitalmarketing } from './page/Digitalmarketing';
import { Bookpublishingpackage } from './page/Bookpublishingpackage';
import { Seopackage } from './page/Seopackage';
import { Smopackage } from './page/Smopackage';
import { Ppcpackage } from './page/Ppcpackage';
import { Cropackage } from './page/Cropackage';
import { Ormpackage } from './page/Ormpackage';
import { Appdevpackage } from './page/Appdevpackage';

export type ThemeMode = 'light' | 'dark';

const WHATSAPP_NUMBER = '918299890048';
const THEME_STORAGE_KEY = 'advik-creations-theme-v2';

const getNormalizedPath = () => {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (raw === '/home') return '/';
  return raw;
};

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [currentPath, setCurrentPath] = useState<string>(getNormalizedPath);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const onUrlChange = () => setCurrentPath(getNormalizedPath());
    window.addEventListener('popstate', onUrlChange);
    window.addEventListener('hashchange', onUrlChange);
    return () => {
      window.removeEventListener('popstate', onUrlChange);
      window.removeEventListener('hashchange', onUrlChange);
    };
  }, []);

  const handleNavigate = (path: string, sectionId?: string) => {
    const cleaned = path.toLowerCase().replace(/\/+$/, '') || '/';
    const normalized = cleaned === '/home' ? '/' : cleaned;
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);

    if (sectionId && typeof document !== 'undefined') {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSelectPlan = (planName: string) => {
    const msg = `Hi Vagmine Books, I would like details for "${planName}".`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      <Navbar
        theme={theme}
        whatsappNumber={WHATSAPP_NUMBER}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
      />
      <main className="flex-1">
        {currentPath === '/about' ? (
          <About
            companyName="Vagmine Books"
            imageSrc="/about.png"
            onStartProject={() => handleSelectPlan('Publishing & Design Inquiry')}
          />
        ) : currentPath === '/service' ? (
          <Service
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            onSelectService={handleSelectPlan}
          />
        ) : currentPath === '/book-editing' ||
          currentPath === '/professional-book-editing-services' ? (
          <Bookediting
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            onNavigate={handleNavigate}
            onRequestQuote={handleSelectPlan}
          />
        ) : currentPath === '/cover-design' ||
          currentPath === '/book-cover-design' ||
          currentPath === '/book-cover-design-services' ? (
          <CoverDesign whatsappNumber={WHATSAPP_NUMBER} />
        ) : currentPath === '/ebook-publishing' ||
          currentPath === '/ebook' ||
          currentPath === '/ebook-publisher' ? (
          <Ebookpub
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            onNavigate={handleNavigate}
            onPublishAction={handleSelectPlan}
          />
        ) : currentPath === '/paperback-publishing' ||
          currentPath === '/paperback' ||
          currentPath === '/paperback-book-publishing' ? (
          <Paperpub
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            phoneDisplay="+91 82998 90048"
            onNavigate={handleNavigate}
            onPublishAction={handleSelectPlan}
          />
        ) : currentPath === '/print-on-demand' ||
          currentPath === '/pod' ||
          currentPath === '/print-on-demand-book-service' ? (
          <PrintOnDemand
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            phoneDisplay="+91 82998 90048"
            emailAddress="jalajt41@gmail.com"
            onNavigate={handleNavigate}
            onActionSelect={handleSelectPlan}
          />
        ) : currentPath === '/online-marketing' ||
          currentPath === '/book-marketing' ||
          currentPath === '/author-marketing' ? (
          <Onlinemarketing
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            onNavigate={handleNavigate}
            onPromoteAction={handleSelectPlan}
          />
        ) : currentPath === '/author-branding' ||
          currentPath === '/promote-yourself' ||
          currentPath === '/author-brand' ? (
          <Authorbranding
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            onNavigate={handleNavigate}
            onPublishAction={handleSelectPlan}
          />
        ) : currentPath === '/book-content-writing' ||
          currentPath === '/book-content' ||
          currentPath === '/content-writing' ? (
          <Bookcontent
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            phoneDisplay="+91 82998 90048"
            onNavigate={handleNavigate}
            onSelectService={handleSelectPlan}
          />
        ) : currentPath === '/digital-marketing' ||
          currentPath === '/digital-marketing-service' ||
          currentPath === '/seo-marketing' ? (
          <Digitalmarketing
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            phoneDisplay="+91 82998 90048"
            onNavigate={handleNavigate}
            onContactAction={handleSelectPlan}
          />
        ) : currentPath === '/packages/book-publishing' ||
          currentPath === '/book-publishing-packages' ||
          currentPath === '/publishing-packages' ||
          currentPath === '/packages' ? (
          <Bookpublishingpackage
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            phoneDisplay="+91 82998 90048"
            onNavigate={handleNavigate}
            onSelectPlan={handleSelectPlan}
          />
        ) : currentPath === '/packages/seo' ||
          currentPath === '/packages/seo-packages' ||
          currentPath === '/seo-packages' ||
          currentPath === '/affordable-seo-packages' ? (
          <Seopackage
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            phoneDisplay="+91 82998 90048"
            onNavigate={handleNavigate}
            onSelectPlan={handleSelectPlan}
          />
        ) : currentPath === '/packages/smo' ||
          currentPath === '/smo-packages' ||
          currentPath === '/social-media-optimization-packages' ? (
          <Smopackage
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            phoneDisplay="+91 82998 90048"
            onNavigate={handleNavigate}
            onSelectPlan={handleSelectPlan}
          />
        ) : currentPath === '/packages/ppc' ||
          currentPath === '/ppc-packages' ||
          currentPath === '/ppc-management-packages' ? (
          <Ppcpackage
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            phoneDisplay="+91 82998 90048"
            onNavigate={handleNavigate}
            onSelectPlan={handleSelectPlan}
          />
        ) : currentPath === '/packages/cro' ||
          currentPath === '/cro-packages' ||
          currentPath === '/conversion-rate-optimization' ? (
          <Cropackage
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            phoneDisplay="+91 82998 90048"
            onNavigate={handleNavigate}
            onSelectPlan={handleSelectPlan}
          />
        ) : currentPath === '/packages/orm' ||
          currentPath === '/orm-packages' ||
          currentPath === '/online-reputation-management' ? (
          <Ormpackage
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            phoneDisplay="+91 82998 90048"
            onNavigate={handleNavigate}
            onSelectPlan={handleSelectPlan}
          />
        ) : currentPath === '/packages/app-development' ||
          currentPath === '/packages/web-development' ||
          currentPath === '/app-development-packages' ||
          currentPath === '/web-development-packages' ? (
          <Appdevpackage
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            phoneDisplay="+91 82998 90048"
            onNavigate={handleNavigate}
            onSelectPlan={handleSelectPlan}
          />
        ) : currentPath === '/publishing-process' || currentPath === '/process' ? (
          <PublicationProcess
            companyName="Vagmine Books"
            whatsappNumber={WHATSAPP_NUMBER}
            onNavigate={handleNavigate}
            onStartAction={handleSelectPlan}
          />
        ) : (
          <Home videoSrc="/video.mp4" onSelectPlan={handleSelectPlan} />
        )}
      </main>
      <Footer
        companyName="Vagmine Books"
        establishedYear="2021"
        logoSrc="/logo.png"
        whatsappNumber={WHATSAPP_NUMBER}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default App;