import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

interface BookingSectionProps {
  className?: string;
}

export default function BookingSection({ className = '' }: BookingSectionProps) {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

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
      contentRef.current,
      { x: '-6vw', opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'top 20%',
          scrub: 1,
        },
      }
    );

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
          start: 'top 70%',
          end: 'top 15%',
          scrub: 1,
        },
      }
    );

  }, { scope: sectionRef });

  return (
    <section
      id="booking"
      ref={sectionRef}
      className={`relative min-h-screen bg-ink py-[10vh] ${className}`}
    >
      {/* Paper panel */}
      <div
        ref={panelRef}
        className="paper-panel mx-[6vw] min-h-[90vh] relative opacity-0 flex flex-col justify-center"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center h-full">
          {/* Left column (copy) */}
          <div ref={contentRef} className="opacity-0">
            <h2 className="heading-display text-4xl md:text-6xl text-warm-white mb-6">
              {t('contact.title', 'CONTACT US')}
            </h2>
            <p className="text-body text-warm-gray mb-12">
              {t('contact.description', 'Private appointments available Tuesday–Saturday. Consultations included.')}
            </p>

            {/* Contact details */}
            <div className="flex flex-col gap-4 mb-12">
              <a
                href="mailto:hello@noiratelier.studio"
                className="flex items-center gap-3 text-body text-warm-white hover:text-silver transition-colors"
              >
                <Mail size={18} className="text-silver" />
                hello@noiratelier.studio
              </a>
              <div className="flex items-center gap-3 text-body text-warm-gray">
                <MapPin size={18} className="text-silver" />
                {t('contact.address', 'Berlin, by appointment')}
              </div>
              <a
                href="https://instagram.com/noir.atelier"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-body text-warm-white hover:text-silver transition-colors"
              >
                <Instagram size={18} className="text-silver" />
                @noir.atelier
              </a>
            </div>

            <a
              href="https://wa.me/905555555555?text=Merhaba,%20randevu%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill inline-flex items-center justify-center gap-2 mt-4 text-base px-8 py-4 bg-silver text-ink hover:bg-warm-white hover:text-ink transition-all"
            >
              <MessageCircle size={20} />
              {t('contact.whatsapp', 'Contact via WhatsApp')}
            </a>
          </div>

          {/* Right column (empty placeholder for visual balance or image card overlay) */}
          <div className="hidden md:block relative h-[50vh]">
            {/* Contact image card (overlapping) */}
            <div
              ref={imageCardRef}
              className="absolute right-[-2vw] top-[50%] -translate-y-[50%] w-[35vw] h-[50vh] image-card will-change-transform opacity-0 z-10"
              style={{ transform: 'rotate(-2deg)' }}
            >
              <img
                src="/images/contact_hand.jpg"
                alt="Contact"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
