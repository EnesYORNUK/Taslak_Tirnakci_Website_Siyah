import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { Sun, Moon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface NavigationProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  currentPage: 'home' | 'pricing';
  setCurrentPage: (page: 'home' | 'pricing') => void;
}

export default function Navigation({ menuOpen, setMenuOpen, currentPage, setCurrentPage }: NavigationProps) {
  const { t, i18n } = useTranslation();
  const navRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const navItems = [
    { label: t('nav.home', 'Home'), href: '#hero' },
    { label: t('nav.collection', 'Collection'), href: '#collection' },
    { label: t('nav.process', 'Process'), href: '#process' },
    { label: t('nav.notes', 'Studio Notes'), href: '#notes' },
    { label: t('nav.faq', 'FAQ'), href: '#faq' },
    { label: t('nav.contact', 'Contact'), href: '#booking' },
  ];

  useEffect(() => {
    // Check local storage or system preference on mount
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'light') {
      setTheme('light');
      document.documentElement.classList.add('light');
      document.documentElement.style.colorScheme = 'light';
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.style.colorScheme = 'dark';
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);

    if (newTheme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.style.colorScheme = 'light';
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.style.colorScheme = 'dark';
    }
  };

  useEffect(() => {
    if (menuOpen) {
      // Animate overlay in
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        pointerEvents: 'auto',
      });
      // Animate menu items
      gsap.fromTo(
        menuItemsRef.current?.children || [],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power4.out',
          delay: 0.1,
        }
      );
    } else {
      // Animate overlay out
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: 'power3.inOut',
        pointerEvents: 'none',
      });
    }
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);

    // If opening pricing page
    if (href === '#pricing') {
      setCurrentPage('pricing');
      window.scrollTo(0, 0);
      return;
    }

    // If scrolling to hero / top of page
    if (href === '#hero') {
      if (currentPage !== 'home') {
        setCurrentPage('home');
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 50);
      } else {
        // Use timeout to allow menu closing animation to start smoothly
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
      }
      return;
    }

    // If on pricing page and clicking a home anchor
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
      return;
    }

    // Standard scroll
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };

  const toggleLanguage = () => {
    const newLang = i18n.language.startsWith('tr') ? 'en' : 'tr';
    i18n.changeLanguage(newLang);
  };

  return (
    <>
      {/* Fixed Navigation Bar */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-ink/80 backdrop-blur-md' : 'bg-transparent'
          }`}
      >
        <div className="flex items-center justify-between px-[7vw] py-6">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="text-mono text-warm-white hover:text-silver transition-colors"
          >
            NOIR ATELIER
          </a>

          <div className="flex items-center gap-5 md:gap-7">
            <button
              onClick={toggleTheme}
              className="text-warm-gray hover:text-warm-white transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
            </button>
            <button
              onClick={toggleLanguage}
              className="text-mono text-sm text-warm-gray hover:text-warm-white transition-colors"
            >
              {i18n.language.startsWith('tr') ? 'EN' : 'TR'}
            </button>
            {/* Hamburger Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="relative w-8 h-6 flex flex-col justify-between items-end group"
              aria-label="Toggle menu"
            >
              <span
                className={`block h-[1.5px] bg-warm-white transition-all duration-300 origin-right ${menuOpen ? 'w-8 rotate-45 translate-y-[10px]' : 'w-8 group-hover:w-6'
                  }`}
              />
              <span
                className={`block h-[1.5px] bg-warm-white transition-all duration-300 origin-right ${menuOpen ? 'w-8 -rotate-45 -translate-y-[10px] opacity-0' : 'w-5 group-hover:w-8'
                  }`}
              />
              <span
                className={`block h-[1.5px] bg-warm-white transition-all duration-300 origin-right ${menuOpen ? 'w-8 -rotate-45 -translate-y-[10px]' : 'w-8 group-hover:w-5'
                  }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[99] bg-ink/98 backdrop-blur-xl opacity-0 pointer-events-none"
      >
        <div className="h-full flex flex-col items-center justify-center">
          <div ref={menuItemsRef} className="flex flex-col items-center gap-4 md:gap-6 mt-12 md:mt-0">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="heading-display text-4xl md:text-5xl lg:text-6xl text-warm-white hover:text-silver transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Contact info at bottom */}
          <div className="absolute bottom-12 left-0 w-full flex justify-between px-[7vw]">
            <div className="text-mono text-warm-gray">
              {t('contact.address', 'Berlin, by appointment')}
            </div>
            <div className="text-mono text-warm-gray">
              hello@noiratelier.studio
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
