import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface NavigationProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'Collection', href: '#collection' },
  { label: 'Process', href: '#process' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Booking', href: '#booking' },
];

export default function Navigation({ menuOpen, setMenuOpen }: NavigationProps) {
  const navRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      // Animate overlay in
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.4,
        ease: 'power2.out',
        pointerEvents: 'auto',
      });
      // Animate menu items
      gsap.fromTo(
        menuItemsRef.current?.children || [],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.2,
        }
      );
    } else {
      // Animate overlay out
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
        pointerEvents: 'none',
      });
    }
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };

  return (
    <>
      {/* Fixed Navigation Bar */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled ? 'bg-ink/80 backdrop-blur-md' : 'bg-transparent'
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

          {/* Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative w-8 h-6 flex flex-col justify-between items-end group"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-[1.5px] bg-warm-white transition-all duration-300 origin-right ${
                menuOpen ? 'w-8 rotate-45 translate-y-[10px]' : 'w-8 group-hover:w-6'
              }`}
            />
            <span
              className={`block h-[1.5px] bg-warm-white transition-all duration-300 origin-right ${
                menuOpen ? 'w-8 -rotate-45 -translate-y-[10px] opacity-0' : 'w-5 group-hover:w-8'
              }`}
            />
            <span
              className={`block h-[1.5px] bg-warm-white transition-all duration-300 origin-right ${
                menuOpen ? 'w-8 -rotate-45 -translate-y-[10px]' : 'w-8 group-hover:w-5'
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[99] bg-ink/98 backdrop-blur-xl opacity-0 pointer-events-none"
      >
        <div className="h-full flex flex-col items-center justify-center">
          <div ref={menuItemsRef} className="flex flex-col items-center gap-8">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="heading-display text-5xl md:text-7xl text-warm-white hover:text-silver transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>
          
          {/* Contact info at bottom */}
          <div className="absolute bottom-12 left-0 w-full flex justify-between px-[7vw]">
            <div className="text-mono text-warm-gray">
              Private appointments • Berlin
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
