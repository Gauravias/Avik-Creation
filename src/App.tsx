import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './page/Home';
import { About } from './page/About';
import { Service } from './page/Service';
import { PublicationProcess } from './page/PublicationProcess';

export type ThemeMode = 'light' | 'dark';

const WHATSAPP_NUMBER = '918299890048';
const THEME_STORAGE_KEY = 'advik-creations-theme-v2';

const getNormalizedPath = () => {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.pathname.toLowerCase();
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
    const normalized = path.toLowerCase() === '/home' ? '/' : path.toLowerCase();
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
        {...({
          theme,
          onToggleTheme: toggleTheme,
          onNavigate: handleNavigate,
        } as Record<string, unknown>)}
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