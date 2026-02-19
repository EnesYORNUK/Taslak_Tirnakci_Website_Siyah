import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  className?: string;
}

const pillars = [
  {
    title: 'CONSULTATION',
    description: 'Shape, length, lifestyle, and palette.',
    image: '/images/process_consultation.jpg',
  },
  {
    title: 'DESIGN',
    description: 'Custom finishes: matte, gloss, chrome, texture.',
    image: '/images/process_design.jpg',
  },
  {
    title: 'APPLICATION',
    description: 'Clean prep, precise build, long-term wear.',
    image: '/images/process_application.jpg',
  },
];

export default function ProcessSection({ className = '' }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=125%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE: 0% - 30%
      scrollTl
        .fromTo(
          headlineRef.current,
          { x: '-50vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        );

      const pillarCards = pillarsRef.current?.children;
      if (pillarCards) {
        scrollTl.fromTo(
          pillarCards,
          { x: '50vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.05, ease: 'none' },
          0
        );
      }

      // EXIT: 70% - 100%
      scrollTl
        .fromTo(headlineRef.current, { y: 0, opacity: 1 }, { y: '-8vh', opacity: 0, ease: 'power2.in' }, 0.7);

      if (pillarCards) {
        scrollTl.fromTo(
          pillarCards,
          { y: 0, opacity: 1 },
          { y: '10vh', opacity: 0, stagger: 0.03, ease: 'power2.in' },
          0.7
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className={`section-pinned bg-ink ${className}`}
    >
      {/* Left headline block */}
      <div
        ref={headlineRef}
        className="absolute left-[7vw] top-[18vh] w-[40vw] z-10 opacity-0"
      >
        <h2 className="heading-display text-[clamp(2.5rem,5vw,4.5rem)] text-warm-white mb-6">
          THE PROCESS IS ALWAYS THE SAME.
        </h2>
        <p className="text-body text-warm-gray text-lg">
          Consultation. Design. Application.
        </p>
      </div>

      {/* Three pillar cards (right column) */}
      <div
        ref={pillarsRef}
        className="absolute right-[6vw] top-[18vh] w-[40vw] flex flex-col gap-6"
      >
        {pillars.map((pillar, index) => (
          <div
            key={index}
            className="flex items-center gap-6 p-5 bg-charcoal/50 rounded-lg border border-white/5 opacity-0"
          >
            {/* Thumbnail */}
            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={pillar.image}
                alt={pillar.title}
                className="w-full h-full object-cover filter grayscale contrast-125"
              />
            </div>
            
            {/* Content */}
            <div>
              <h3 className="heading-display text-lg text-warm-white mb-1">
                {pillar.title}
              </h3>
              <p className="text-body text-warm-gray text-sm">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
