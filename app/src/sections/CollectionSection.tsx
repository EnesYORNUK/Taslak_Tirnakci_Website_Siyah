import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CollectionSectionProps {
  className?: string;
}

const services = [
  { name: 'GEL EXTENSIONS', price: 'FROM €120', image: '/images/gallery_1.jpg' },
  { name: 'PROSTHETIC SETS', price: 'FROM €180', image: '/images/gallery_sculpture.jpg' },
  { name: 'OVERLAY REDESIGN', price: 'FROM €90', image: '/images/gallery_2.jpg' },
  { name: 'MIRROR / CHROME', price: 'FROM €110', image: '/images/service_set.jpg' },
  { name: 'MATTE ARCHITECTURE', price: 'FROM €100', image: '/images/studio_texture.jpg' },
  { name: 'REPAIR & RECOVERY', price: 'FROM €60', image: '/images/care_hands.jpg' },
];

export default function CollectionSection({ className = '' }: CollectionSectionProps) {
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
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 35%',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        headerRef.current,
        { x: '-8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 40%',
            scrub: 0.5,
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
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 60%',
              end: 'top 30%',
              scrub: 0.5,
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
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'top 35%',
            scrub: 0.5,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const scrollToBooking = () => {
    const bookingSection = document.querySelector('#booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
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
            THE COLLECTION
          </h2>
          <p className="text-body text-warm-gray max-w-md">
            Choose a direction. We'll refine the shape, surface, and finish to match your palette.
          </p>
        </div>

        {/* Service list */}
        <div ref={listRef} className="w-full md:w-[40vw]">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-item group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex justify-between items-center">
                <span className="service-name heading-display text-xl md:text-2xl text-warm-white transition-colors duration-300">
                  {service.name}
                </span>
                <span className="text-mono text-warm-gray">
                  {service.price}
                </span>
              </div>
            </div>
          ))}
          
          {/* CTA */}
          <button
            onClick={scrollToBooking}
            className="mt-12 btn-pill"
          >
            Request a consultation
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
            src={services[hoveredIndex].image}
            alt={services[hoveredIndex].name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </section>
  );
}
