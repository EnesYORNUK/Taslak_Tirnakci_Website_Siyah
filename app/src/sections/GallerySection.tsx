import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GallerySectionProps {
  className?: string;
}

const galleryImages = [
  { src: '/images/gallery_1.jpg', title: 'STILETTO' },
  { src: '/images/gallery_sculpture.jpg', title: 'SCULPTURE' },
  { src: '/images/gallery_2.jpg', title: 'COFFIN' },
  { src: '/images/gallery_3.jpg', title: 'GEOMETRIC' },
  { src: '/images/hero_hand.jpg', title: 'CHROME' },
  { src: '/images/featured_cover.jpg', title: 'TWIST' },
];

export default function GallerySection({ className = '' }: GallerySectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      // Headline and caption animation
      const headlineTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE: 0% - 30%
      headlineTl
        .fromTo(
          headlineRef.current,
          { x: '-55vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          captionRef.current,
          { y: '6vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        );

      // EXIT: 70% - 100%
      headlineTl
        .fromTo(headlineRef.current, { y: 0, opacity: 1 }, { y: '-10vh', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo(captionRef.current, { opacity: 1 }, { opacity: 0, ease: 'power2.in' }, 0.75);

      // Horizontal scroll for gallery track
      const totalScroll = track.scrollWidth - window.innerWidth + 200;
      
      gsap.fromTo(
        track,
        { x: '10vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 0.5,
          },
        }
      );

      gsap.to(track, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 20%',
          end: `+=${totalScroll * 1.5}`,
          scrub: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className={`section-pinned bg-ink ${className}`}
    >
      {/* Left headline block */}
      <div
        ref={headlineRef}
        className="absolute left-[7vw] top-[14vh] w-[40vw] z-20 opacity-0"
      >
        <h2 className="heading-display text-[clamp(2.5rem,5vw,4.5rem)] text-warm-white mb-4">
          PROSTHETIC<br />MASTERPIECES.
        </h2>
      </div>

      {/* Caption */}
      <p
        ref={captionRef}
        className="absolute left-[7vw] top-[42vh] w-[34vw] text-body text-warm-gray text-sm md:text-base opacity-0"
      >
        Extensions designed as objects—long, sculptural, unapologetic. From stiletto to coffin to custom angles. Built for camera, built to last.
      </p>

      {/* Horizontal scroll gallery track */}
      <div
        ref={trackRef}
        className="absolute top-[52vh] left-0 flex gap-8 px-[7vw] will-change-transform opacity-0"
      >
        {galleryImages.map((image, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[300px] md:w-[380px] h-[380px] md:h-[420px] image-card group relative overflow-hidden"
          >
            <img
              src={image.src}
              alt={image.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay with title */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
              <span className="heading-display text-xl text-warm-white">
                {image.title}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
