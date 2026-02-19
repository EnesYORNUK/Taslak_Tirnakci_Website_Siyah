import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ClientCareSectionProps {
  className?: string;
}

const policies = [
  'Single-use files and bits',
  'Full sanitation between clients',
  'Patch tests available',
  '48-hour adjustment policy',
];

export default function ClientCareSection({ className = '' }: ClientCareSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Flowing section animations
      gsap.fromTo(
        headlineRef.current,
        { x: '-8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        imageCardRef.current,
        { x: '12vw', rotate: 5, opacity: 0 },
        {
          x: 0,
          rotate: 2,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 45%',
            scrub: 0.5,
          },
        }
      );

      const listItems = listRef.current?.children;
      if (listItems) {
        gsap.fromTo(
          listItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 65%',
              end: 'top 35%',
              scrub: 0.5,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative min-h-screen bg-ink py-[10vh] ${className}`}
    >
      <div className="relative mx-[7vw]">
        {/* Left headline block */}
        <div
          ref={headlineRef}
          className="w-full md:w-[44vw] mb-12 opacity-0"
        >
          <h2 className="heading-display text-[clamp(2.5rem,5vw,4.5rem)] text-warm-white mb-6">
            CLIENT CARE
          </h2>
          <p className="text-body text-warm-gray text-lg">
            Hygiene-first. Detail-obsessed. Always gentle.
          </p>
        </div>

        {/* Right image card */}
        <div
          ref={imageCardRef}
          className="hidden md:block absolute right-0 top-[14vh] w-[40vw] h-[62vh] image-card will-change-transform opacity-0"
          style={{ transform: 'rotate(2deg)' }}
        >
          <img
            src="/images/care_hands.jpg"
            alt="Client care"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Policy list */}
        <div
          ref={listRef}
          className="w-full md:w-[40vw] flex flex-col gap-6"
        >
          {policies.map((policy, index) => (
            <div
              key={index}
              className="flex items-center gap-4 opacity-0"
            >
              <div className="w-6 h-6 rounded-full border border-silver/50 flex items-center justify-center flex-shrink-0">
                <Check size={14} className="text-silver" />
              </div>
              <span className="text-body text-warm-white text-base md:text-lg">
                {policy}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
