import { useEffect, useState } from 'react';
import { AwardsView } from './components/AwardsView';
import { BackToTop } from './components/BackToTop';
import { BiographyView } from './components/BiographyView';
import { CraftView } from './components/CraftView';
import { DiscographyView } from './components/DiscographyView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LightboxModal } from './components/LightboxModal';
import type { ArchivalPhoto, PortfolioPage } from './data/uditData';

const PAGE_TITLES: Record<PortfolioPage, string> = {
  home: 'Udit Narayan — Musical Portfolio & Playback Archive',
  biography: 'Biography — Udit Narayan Musical Portfolio',
  discography: 'Discography — Udit Narayan Musical Portfolio',
  craft: 'Voice & Craft — Udit Narayan Musical Portfolio',
  awards: 'Awards & Honors — Udit Narayan Musical Portfolio',
};

export default function App() {
  const [activePage, setActivePage] = useState<PortfolioPage>('home');
  const [lightboxPhoto, setLightboxPhoto] = useState<ArchivalPhoto | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [activePage]);

  const handleNavigate = (page: PortfolioPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-burgundy focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        scrollProgress={scrollProgress}
      />

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1160px] flex-1 px-5 pt-8 pb-6 sm:px-8 sm:pt-12"
      >
        {activePage === 'home' && (
          <HomeView onNavigate={handleNavigate} onExpandPhoto={setLightboxPhoto} />
        )}
        {activePage === 'biography' && (
          <BiographyView onExpandPhoto={setLightboxPhoto} />
        )}
        {activePage === 'discography' && <DiscographyView />}
        {activePage === 'craft' && <CraftView onExpandPhoto={setLightboxPhoto} />}
        {activePage === 'awards' && <AwardsView onExpandPhoto={setLightboxPhoto} />}
      </main>

      <Footer onNavigate={handleNavigate} />
      <BackToTop />
      <LightboxModal photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
    </div>
  );
}
