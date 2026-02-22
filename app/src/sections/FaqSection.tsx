import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useTranslation } from 'react-i18next';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface FaqSectionProps {
    className?: string;
}

export default function FaqSection({ className = '' }: FaqSectionProps) {
    const { t } = useTranslation();
    const sectionRef = useRef<HTMLDivElement>(null);
    const headlineRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        { key: 'q1' },
        { key: 'q2' },
        { key: 'q3' },
        { key: 'q4' },
    ];

    useGSAP(() => {
        const section = sectionRef.current;
        if (!section) return;

        gsap.fromTo(
            headlineRef.current,
            { x: '-10vw', opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 85%',
                    end: 'top 35%',
                    scrub: 1,
                },
            }
        );

        const items = listRef.current?.children;
        if (items) {
            gsap.fromTo(
                items,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 75%',
                        end: 'top 25%',
                        scrub: 1,
                    },
                }
            );
        }
    }, { scope: sectionRef });

    return (
        <section
            id="faq"
            ref={sectionRef}
            className={`relative min-h-[80vh] bg-ink py-[10vh] ${className}`}
        >
            <div className="mx-[7vw] grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
                {/* Left Headline */}
                <div ref={headlineRef} className="md:col-span-5 opacity-0">
                    <h2 className="heading-display text-4xl md:text-6xl text-warm-white mb-6">
                        {t('faq.title', 'FAQ')}
                    </h2>
                    <p className="text-body text-warm-gray text-lg max-w-sm">
                        {t('faq.subtitle', 'Common questions regarding our process and policies.')}
                    </p>
                </div>

                {/* Right Accordion */}
                <div ref={listRef} className="md:col-span-7 flex flex-col">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={index}
                                className="border-b border-white/10 opacity-0 overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full py-8 flex justify-between items-center text-left group"
                                >
                                    <span className="heading-display text-xl text-warm-white group-hover:text-silver transition-colors">
                                        {t(`faq.${faq.key}_q` as any)}
                                    </span>
                                    <div className="text-silver ml-4 flex-shrink-0 transition-transform duration-300">
                                        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                                    </div>
                                </button>
                                <div
                                    className={`grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? 'grid-rows-[1fr] pb-8 opacity-100' : 'grid-rows-[0fr] opacity-0'
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="text-body text-warm-gray text-base leading-relaxed md:pr-12">
                                            {t(`faq.${faq.key}_a` as any)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
