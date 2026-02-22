import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

interface StatementSectionProps {
  className?: string;
}

export default function StatementSection({ className = '' }: StatementSectionProps) {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=200%', // Increased from +=130%
          pin: true,
          scrub: 1, // Smoother scrub
        },
      });

      // ENTRANCE: 0% - 25%
      scrollTl
        .fromTo(
          statementRef.current,
          { x: '-30vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'power2.out' }, // Added easing instead of 'none'
          0
        )
        .fromTo(
          imageCardRef.current,
          { x: '30vw', rotate: 7, opacity: 0 },
          { x: 0, rotate: 2, opacity: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          captionRef.current,
          { y: '6vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.1
        )
        .fromTo(
          hairlineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.5, ease: 'power2.out' },
          0.15
        );

      // Hold at SETTLE state (25% - 80%)
      // No animations needed - elements hold position

      // EXIT: 80% - 100%
      scrollTl
        .fromTo(statementRef.current, { y: 0, opacity: 1 }, { y: '-10vh', opacity: 0, ease: 'power3.inOut' }, 0.8)
        .fromTo(
          imageCardRef.current,
          { y: 0, rotate: 2, opacity: 1 },
          { y: '12vh', rotate: -2, opacity: 0, ease: 'power3.inOut' },
          0.8
        )
        .fromTo(captionRef.current, { opacity: 1 }, { opacity: 0, ease: 'power3.inOut' }, 0.85)
        .fromTo(hairlineRef.current, { opacity: 0.5 }, { opacity: 0, ease: 'power3.inOut' }, 0.85);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-ink ${className}`}
    >
      {/* Large statement (left) */}
      <div className="absolute left-[7vw] top-[18vh] w-[46vw] z-10">
        <h2
          ref={statementRef}
          className="heading-italic text-[clamp(2rem,5vw,4.5rem)] text-warm-white leading-[1.1] opacity-0"
        >
          {t('statement.title', 'NAILS ARE THE PERIOD AT THE END OF THE SENTENCE. THEY COMPLETE THE LOOK.')}
        </h2>
      </div>

      {/* Featured image card (right) */}
      <div
        ref={imageCardRef}
        className="absolute right-[6vw] top-[14vh] w-[38vw] h-[72vh] image-card will-change-transform opacity-0"
        style={{ transform: 'rotate(2deg)' }}
      >
        <img
          src="/images/featured_cover.jpg"
          alt="Featured nail art"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Caption with hairline (bottom left) */}
      <div className="absolute left-[7vw] top-[70vh] w-[34vw]">
        <div ref={hairlineRef} className="hairline mb-6 origin-left" />
        <p
          ref={captionRef}
          className="text-body text-warm-gray text-sm md:text-base opacity-0"
        >
          {t('statement.caption', 'We design extensions, overlays, and prosthetic sets as wearable sculpture—matte, gloss, metallic, and mirror.')}
        </p>
      </div>
    </section>
  );
}
