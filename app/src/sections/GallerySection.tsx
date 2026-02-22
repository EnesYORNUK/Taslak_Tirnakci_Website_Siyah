import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

interface GallerySectionProps {
  className?: string;
}

export default function GallerySection({ className = '' }: GallerySectionProps) {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackContainerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const trackContainer = trackContainerRef.current;

    if (!section || !track || !trackContainer) return;

    // 1. Unpinned Entrance Animations (Start fading in before section reaches the top, preventing the jump)
    gsap.fromTo(
      headlineRef.current,
      { x: '-15vw', opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          end: 'top 30%',
          scrub: 1,
        },
      }
    );

    gsap.fromTo(
      captionRef.current,
      { y: '6vh', opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'top 30%',
          scrub: 1,
        },
      }
    );

    gsap.fromTo(
      trackContainer,
      { x: '10vw', opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          end: 'top 20%',
          scrub: 1,
        },
      }
    );

    // 2. The Pinned Timeline (only starts exactly at 'top top')
    const pinTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${track.scrollWidth - window.innerWidth + window.innerWidth * 0.3}`, // Dynamic recalculation
        pin: true,
        scrub: 1.5,
        invalidateOnRefresh: true, // Fixes geometry jumps when screen resizes or images load
      },
    });

    // Animate track to the left
    pinTl.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth + window.innerWidth * 0.2), // The value to translate
      ease: 'none',
    }, 0);

    // After scrolling through the gallery, fade out the pinned content
    pinTl.to([headlineRef.current, captionRef.current], {
      opacity: 0,
      y: '-8vh',
      ease: 'power3.inOut'
    }, ">-0.1"); // Start right before track ends

  }, { scope: sectionRef });

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className={`relative h-screen w-full bg-ink overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 w-full h-full flex flex-col justify-center">
        {/* Left headline block */}
        <div
          ref={headlineRef}
          className="px-[7vw] pt-[10vh] pb-8 w-full md:w-[60vw] opacity-0"
        >
          <h2
            className="heading-display text-[clamp(2.5rem,5vw,4.5rem)] text-warm-white mb-6"
            dangerouslySetInnerHTML={{ __html: t('gallery.title', 'PROSTHETIC<br />MASTERPIECES.') }}
          />
          {/* Caption moved up slightly further from the images */}
          <p
            ref={captionRef}
            className="text-body text-warm-gray text-sm md:text-base max-w-md mt-6 opacity-0"
          >
            {t('gallery.caption', 'Extensions designed as objects—long, sculptural, unapologetic. From stiletto to coffin to custom angles. Built for camera, built to last.')}
          </p>
        </div>

        {/* Horizontal scroll gallery track container */}
        <div
          ref={trackContainerRef}
          className="relative w-full h-[380px] md:h-[450px] mt-12 mb-[10vh] opacity-0 will-change-transform"
        >
          <div
            ref={trackRef}
            className="absolute left-0 top-0 flex gap-8 px-[7vw]"
          >
            {[
              { src: '/images/gallery_1.jpg', key: 'stiletto' },
              { src: '/images/gallery_sculpture.jpg', key: 'sculpture' },
              { src: '/images/gallery_2.jpg', key: 'coffin' },
              { src: '/images/gallery_3.jpg', key: 'geometric' },
              { src: '/images/hero_hand.jpg', key: 'chrome' },
              { src: '/images/featured_cover.jpg', key: 'twist' },
            ].map((image, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[280px] md:w-[350px] h-[380px] md:h-[450px] image-card group relative overflow-hidden"
              >
                <img
                  src={image.src}
                  alt={t(`gallery.${image.key}` as any)}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <span className="heading-display text-2xl tracking-wider text-warm-white">
                    {t(`gallery.${image.key}` as any)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
