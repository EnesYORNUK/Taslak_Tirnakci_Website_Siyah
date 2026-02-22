import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import StatementSection from './sections/StatementSection';
import CollectionSection from './sections/CollectionSection';
import ProcessSection from './sections/ProcessSection';
import GallerySection from './sections/GallerySection';
import StudioNotesSection from './sections/StudioNotesSection';
import ClientCareSection from './sections/ClientCareSection';
import FaqSection from './sections/FaqSection';
import BookingSection from './sections/BookingSection';
import FooterSection from './sections/FooterSection';
import PricingPage from './sections/PricingPage';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'pricing'>('home');

  useEffect(() => {
    // Wait for all sections to mount before refreshing ScrollTrigger
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    // Prevent body scroll when menu is open
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <div ref={mainRef} className="relative bg-ink min-h-screen">
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Vignette */}
      <div className="vignette" />

      {/* Navigation */}
      <Navigation
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {/* Main content */}
      <main className="relative z-10 w-full overflow-hidden">
        {currentPage === 'home' ? (
          <>
            <HeroSection className="z-10" />
            <StatementSection className="z-20" />
            <CollectionSection className="z-30" onShowPricing={() => setCurrentPage('pricing')} />
            <ProcessSection className="z-40 relative" />
            <GallerySection className="z-50" />
            <StudioNotesSection className="z-60" />
            <ClientCareSection className="z-70" />
            <FaqSection className="z-80" />
            <BookingSection className="z-90" />
          </>
        ) : (
          <PricingPage onBack={() => setCurrentPage('home')} />
        )}
        <FooterSection className="z-100" />
      </main>
    </div>
  );
}

export default App;
