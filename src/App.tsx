import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './page/Home';

export type ThemeMode = 'light' | 'dark';

const WHATSAPP_NUMBER = '918299890048';
const THEME_STORAGE_KEY = 'advik-creations-theme-v2';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  });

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

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSelectPlan = (planName: string) => {
    const msg = `Hi Advik Creations, I would like details for "${planName}".`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      <Navbar
        {...({
          theme,
          onToggleTheme: toggleTheme,
        } as Record<string, unknown>)}
      />
      <main>
        <Home videoSrc="/video.mp4" onSelectPlan={handleSelectPlan} />
      </main>
    </div>
  );
}

export default App;