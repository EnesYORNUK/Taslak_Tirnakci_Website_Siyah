import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  className?: string;
}

const footerLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Collection', href: '#collection' },
  { label: 'Process', href: '#process' },
  { label: 'Booking', href: '#booking' },
];

export default function FooterSection({ className = '' }: FooterSectionProps) {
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
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            end: 'top 70%',
            scrub: 0.5,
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
            Sculptural nails and prosthetic finishes.
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 mb-12" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {footerLinks.map((link, index) => (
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
            © 2026 NOIR ATELIER. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
