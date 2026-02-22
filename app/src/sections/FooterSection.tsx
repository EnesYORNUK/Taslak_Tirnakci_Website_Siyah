import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  className?: string;
}

// Footer links populated inside component

export default function FooterSection({ className = '' }: FooterSectionProps) {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 95%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={sectionRef}
      className={`relative bg-ink py-16 md:py-24 ${className}`}
    >
      <div
        ref={contentRef}
        className="mx-[7vw] opacity-0"
      >
        {/* Centered wordmark */}
        <div className="text-center mb-12">
          <h2 className="heading-display text-4xl md:text-6xl text-warm-white mb-4">
            NOIR ATELIER
          </h2>
          <p className="text-body text-warm-gray">
            {t('footer.description', 'Sculptural nails and prosthetic finishes.')}
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 mb-12" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {[
              { label: t('nav.home', 'Home'), href: '#hero' },
              { label: t('nav.collection', 'Collection'), href: '#collection' },
              { label: t('nav.process', 'Process'), href: '#process' },
              { label: t('nav.booking', 'Booking'), href: '#booking' },
            ].map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-mono text-warm-gray hover:text-silver transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Legal */}
          <div className="text-mono text-warm-gray/60">
            {t('footer.rights', '© 2026 NOIR ATELIER. All rights reserved.')}
          </div>
        </div>
      </div>
    </footer>
  );
}
