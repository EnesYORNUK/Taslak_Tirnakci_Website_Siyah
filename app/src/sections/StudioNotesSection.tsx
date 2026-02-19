import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface StudioNotesSectionProps {
  className?: string;
}

export default function StudioNotesSection({ className = '' }: StudioNotesSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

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
          articleRef.current,
          { x: '-55vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          imageCardRef.current,
          { x: '55vw', rotate: -6, opacity: 0 },
          { x: 0, rotate: -2, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          linkRef.current,
          { y: '4vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.15
        );

      // EXIT: 70% - 100%
      scrollTl
        .fromTo(articleRef.current, { y: 0, opacity: 1 }, { y: '-10vh', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo(
          imageCardRef.current,
          { y: 0, rotate: -2, opacity: 1 },
          { y: '12vh', rotate: 2, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(linkRef.current, { opacity: 1 }, { opacity: 0, ease: 'power2.in' }, 0.75);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-ink ${className}`}
    >
      {/* Left article block */}
      <div
        ref={articleRef}
        className="absolute left-[7vw] top-[16vh] w-[42vw] z-10 opacity-0"
      >
        <h2 className="heading-display text-[clamp(2.5rem,5vw,4.5rem)] text-warm-white mb-8">
          STUDIO<br />NOTES
        </h2>
        <p className="text-body text-warm-gray text-base md:text-lg leading-relaxed mb-8">
          We treat the nail as a surface—light, shadow, texture, proportion. Every set begins with a sketch and ends with a seal that protects the work for weeks.
        </p>
        <p className="text-body text-warm-gray text-base md:text-lg leading-relaxed">
          Our approach is rooted in architectural precision. Each curve is calculated, each finish is intentional. We don't follow trends—we create objects that exist beyond them.
        </p>
      </div>

      {/* Right image card */}
      <div
        ref={imageCardRef}
        className="absolute right-[6vw] top-[14vh] w-[40vw] h-[72vh] image-card will-change-transform opacity-0"
        style={{ transform: 'rotate(-2deg)' }}
      >
        <img
          src="/images/studio_texture.jpg"
          alt="Studio texture detail"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Micro-link (bottom left) */}
      <a
        ref={linkRef}
        href="#"
        onClick={(e) => e.preventDefault()}
        className="absolute left-[7vw] bottom-[10vh] text-mono text-silver link-underline flex items-center gap-2 opacity-0 hover:text-warm-white transition-colors"
      >
        Read the full manifesto
        <ArrowUpRight size={14} />
      </a>
    </section>
  );
}
