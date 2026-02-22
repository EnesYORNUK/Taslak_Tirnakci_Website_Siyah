import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = '' }: HeroSectionProps) {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation on load with more delay and smoother easing
      const loadTl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });

      loadTl
        .fromTo(headlineRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1 })
        .fromTo(subheadlineRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.8')
        .fromTo(
          imageCardRef.current,
          { x: '18vw', rotate: -6, opacity: 0 },
          { x: 0, rotate: -2, opacity: 1, duration: 1.5, ease: 'expo.out' },
          '-=1'
        )
        .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.9')
        .fromTo(captionRef.current, { opacity: 0 }, { opacity: 1 }, '-=0.8');

      // Scroll-driven exit animation - increased end point to make it stay longer on screen
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=250%', // Increased from +=130%
          pin: true,
          scrub: 1, // Smoother scrub (from 0.6)
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([headlineRef.current, subheadlineRef.current, imageCardRef.current, ctaRef.current, captionRef.current], {
              opacity: 1,
              x: 0,
              y: 0,
              rotate: -2,
            });
          },
        },
      });

      // SETTLE phase: 0% - 80% (elements hold position longer)
      // EXIT phase: 80% - 100%
      scrollTl
        .fromTo(headlineRef.current, { x: 0, opacity: 1 }, { x: '-12vw', opacity: 0, ease: 'power3.inOut' }, 0.8)
        .fromTo(subheadlineRef.current, { x: 0, opacity: 1 }, { x: '-10vw', opacity: 0, ease: 'power3.inOut' }, 0.82)
        .fromTo(
          imageCardRef.current,
          { x: 0, rotate: -2, opacity: 1 },
          { x: '12vw', rotate: 2, opacity: 0, ease: 'power3.inOut' },
          0.8
        )
        .fromTo(ctaRef.current, { y: 0, opacity: 1 }, { y: '10vh', opacity: 0, ease: 'power3.inOut' }, 0.85)
        .fromTo(captionRef.current, { opacity: 1 }, { opacity: 0, ease: 'power3.inOut' }, 0.88);
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToBooking = () => {
    const bookingSection = document.querySelector('#booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={`section-pinned bg-ink ${className}`}
    >
      {/* Hero text block (left) */}
      <div className="absolute left-[7vw] top-[18vh] w-[46vw] z-10">
        <h1
          ref={headlineRef}
          className="heading-display text-[clamp(3rem,8vw,7rem)] text-warm-white mb-8 opacity-0"
          dangerouslySetInnerHTML={{ __html: t('hero.title', 'THE ART OF<br />DETAIL.') }}
        />
        <p
          ref={subheadlineRef}
          className="text-body text-warm-gray text-base md:text-lg max-w-md opacity-0"
        >
          {t('hero.subtitle', 'A studio for sculptural nails and prosthetic finishes—designed like objects, applied like couture.')}
        </p>
      </div>

      {/* Hero image card (right) */}
      <div
        ref={imageCardRef}
        className="absolute right-[6vw] top-[18vh] w-[36vw] h-[64vh] image-card will-change-transform opacity-0"
        style={{ transform: 'rotate(-2deg)' }}
      >
        <img
          src="/images/hero_hand.jpg"
          alt="Sculptural nail art"
          className="w-full h-full object-cover"
        />
      </div>

      {/* CTA pill (bottom left) */}
      <button
        ref={ctaRef}
        onClick={scrollToBooking}
        className="absolute left-[7vw] bottom-[10vh] btn-pill opacity-0"
      >
        {t('hero.cta', 'Book a session')}
        <ArrowRight size={16} />
      </button>

      {/* Micro-caption (bottom right) */}
      <div
        ref={captionRef}
        className="absolute right-[7vw] bottom-[10vh] text-mono text-warm-gray opacity-0"
      >
        {t('hero.caption', 'Private appointments • Berlin')}
      </div>
    </section>
  );
}
