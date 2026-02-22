import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

interface CollectionSectionProps {
  className?: string;
  onShowPricing?: () => void;
}

// Services defined inside component using t()

export default function CollectionSection({ className = '', onShowPricing }: CollectionSectionProps) {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Flowing section animations
      gsap.fromTo(
        panelRef.current,
        { y: '10vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 20%',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        headerRef.current,
        { x: '-8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 25%',
            scrub: 1,
          },
        }
      );

      const listItems = listRef.current?.children;
      if (listItems) {
        gsap.fromTo(
          listItems,
          { x: '-6vw', opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 65%',
              end: 'top 15%',
              scrub: 1,
            },
          }
        );
      }

      gsap.fromTo(
        imageCardRef.current,
        { x: '18vw', rotate: -6, opacity: 0 },
        {
          x: 0,
          rotate: -2,
          opacity: 1,
          duration: 1.5,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 25%',
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleCtaClick = () => {
    if (onShowPricing) {
      onShowPricing();
    } else {
      const bookingSection = document.querySelector('#booking');
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="collection"
      ref={sectionRef}
      className={`relative min-h-screen bg-ink py-[10vh] ${className}`}
      onMouseMove={handleMouseMove}
    >
      {/* Paper panel */}
      <div
        ref={panelRef}
        className="paper-panel mx-[6vw] min-h-[110vh] relative opacity-0"
      >
        {/* Panel header */}
        <div ref={headerRef} className="mb-16 opacity-0">
          <h2 className="heading-display text-4xl md:text-6xl text-warm-white mb-6">
            {t('collection.title', 'THE COLLECTION')}
          </h2>
          <p className="text-body text-warm-gray max-w-md">
            {t('collection.subtitle', "Choose a direction. We'll refine the shape, surface, and finish to match your palette.")}
          </p>
        </div>

        {/* Service list */}
        <div ref={listRef} className="w-full md:w-[40vw]">
          {[
            { key: 'gel_extensions', image: '/images/gallery_1.jpg' },
            { key: 'prosthetic_sets', image: '/images/gallery_sculpture.jpg' },
            { key: 'overlay_redesign', image: '/images/gallery_2.jpg' },
            { key: 'mirror_chrome', image: '/images/service_set.jpg' },
            { key: 'matte_arc', image: '/images/studio_texture.jpg' },
            { key: 'repair', image: '/images/care_hands.jpg' },
          ].map((service, index) => (
            <div
              key={index}
              className="service-item group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex justify-between items-center">
                <span className="service-name heading-display text-xl md:text-2xl text-warm-white transition-colors duration-300">
                  {t(`collection.services.${service.key}.name` as any)}
                </span>
                <span className="text-mono text-warm-gray">
                  {t(`collection.services.${service.key}.price` as any)}
                </span>
              </div>
            </div>
          ))}

          {/* CTA */}
          <button
            onClick={handleCtaClick}
            className="mt-12 btn-pill"
          >
            {t('collection.cta', 'Request a consultation')}
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Service image card (right, overlapping) */}
        <div
          ref={imageCardRef}
          className="hidden md:block absolute right-[-2vw] top-[18vh] w-[42vw] h-[56vh] image-card will-change-transform opacity-0"
          style={{ transform: 'rotate(-2deg)' }}
        >
          <img
            src="/images/service_set.jpg"
            alt="Service preview"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Hover preview image (follows cursor) */}
      {hoveredIndex !== null && (
        <div
          className="fixed pointer-events-none z-[200] w-[280px] h-[350px] image-card transition-opacity duration-200"
          style={{
            left: mousePos.x + 20,
            top: mousePos.y - 175,
            transform: 'rotate(-3deg)',
          }}
        >
          <img
            src={[
              '/images/gallery_1.jpg',
              '/images/gallery_sculpture.jpg',
              '/images/gallery_2.jpg',
              '/images/service_set.jpg',
              '/images/studio_texture.jpg',
              '/images/care_hands.jpg'
            ][hoveredIndex]}
            alt="Preview"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </section>
  );
}
