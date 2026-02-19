import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Instagram, Mail, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface BookingSectionProps {
  className?: string;
}

export default function BookingSection({ className = '' }: BookingSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);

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
            end: 'top 40%',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        contentRef.current,
        { x: '-6vw', opacity: 0 },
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

      const formFields = formRef.current?.querySelectorAll('input, textarea, button');
      if (formFields) {
        gsap.fromTo(
          formFields,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 55%',
              end: 'top 25%',
              scrub: 0.5,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="booking"
      ref={sectionRef}
      className={`relative min-h-screen bg-ink py-[10vh] ${className}`}
    >
      {/* Paper panel */}
      <div
        ref={panelRef}
        className="paper-panel mx-[6vw] min-h-[90vh] relative opacity-0"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          {/* Left column (copy) */}
          <div ref={contentRef} className="opacity-0">
            <h2 className="heading-display text-4xl md:text-6xl text-warm-white mb-6">
              BOOK YOUR<br />SESSION
            </h2>
            <p className="text-body text-warm-gray mb-12">
              Private appointments available Tuesday–Saturday. Consultations included.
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
                Berlin, by appointment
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
          </div>

          {/* Right column (form) */}
          <div>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full border border-silver/50 flex items-center justify-center mb-6">
                  <Send size={24} className="text-silver" />
                </div>
                <h3 className="heading-display text-2xl text-warm-white mb-4">
                  REQUEST RECEIVED
                </h3>
                <p className="text-body text-warm-gray">
                  We'll be in touch within 24 hours to confirm your appointment.
                </p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div>
                  <input
                    type="text"
                    placeholder="NAME"
                    required
                    className="form-input"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="EMAIL"
                    required
                    className="form-input"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="PREFERRED DATE"
                    className="form-input"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="NOTES"
                    rows={4}
                    className="form-input resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-pill self-start mt-4"
                >
                  Request appointment
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Contact image card (overlapping) */}
        <div
          ref={imageCardRef}
          className="hidden lg:block absolute right-[-2vw] top-[18vh] w-[35vw] h-[50vh] image-card will-change-transform opacity-0"
          style={{ transform: 'rotate(-2deg)' }}
        >
          <img
            src="/images/contact_hand.jpg"
            alt="Contact"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
