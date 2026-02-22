import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PricingPageProps {
    onBack: () => void;
}

export default function PricingPage({ onBack }: PricingPageProps) {
    const { t } = useTranslation();
    const pageRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.pricing-item',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
            );
            gsap.fromTo(
                '.pricing-header',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
            );
        }, pageRef);

        return () => ctx.revert();
    }, []);

    const detailedPricing = [
        {
            category: 'extensions',
            items: [
                { key: 'gel', image: '/images/gallery_1.jpg' },
                { key: 'prosthetic', image: '/images/gallery_sculpture.jpg' },
            ]
        },
        {
            category: 'art',
            items: [
                { key: 'chrome', image: '/images/hero_hand.jpg' },
                { key: 'texture', image: '/images/studio_texture.jpg' },
                { key: 'hand_painted', image: '/images/gallery_2.jpg' },
            ]
        },
        {
            category: 'care',
            items: [
                { key: 'manicure', image: '/images/care_hands.jpg' },
                { key: 'removal', image: '/images/process_consultation.jpg' },
            ]
        }
    ];

    return (
        <div ref={pageRef} className="min-h-screen bg-ink pt-[15vh] px-[7vw] pb-[10vh]">
            <button
                onClick={onBack}
                className="pricing-header flex items-center gap-2 text-mono text-silver hover:text-warm-white transition-colors mb-12"
            >
                <ArrowLeft size={16} />
                {t('nav.home', 'Home')}
            </button>

            <div className="pricing-header mb-20 max-w-3xl">
                <h1 className="heading-display text-[clamp(2.5rem,5vw,4.5rem)] text-warm-white mb-6">
                    {t('pricing.detailed_title', 'DETAILED PRICING')}
                </h1>
                <p className="text-body text-warm-gray text-lg">
                    {t('pricing.detailed_subtitle', 'Explore our full range of services with visual references.')}
                </p>
            </div>

            <div className="flex flex-col gap-24">
                {detailedPricing.map((group, idx) => (
                    <div key={idx} className="pricing-group">
                        <h2 className="pricing-item text-mono text-silver mb-12 pb-4 border-b border-white/10 tracking-widest text-lg uppercase">
                            {t(`pricing.categories.${group.category}` as any)}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {group.items.map((item, itemIdx) => (
                                <div key={itemIdx} className="pricing-item group flex flex-col gap-6">
                                    <div className="w-full aspect-[4/5] overflow-hidden image-card relative">
                                        <img
                                            src={item.image}
                                            alt={t(`pricing.items.${item.key}.name` as any)}
                                            loading="lazy"
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute top-4 right-4 bg-ink/90 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
                                            <span className="text-mono text-warm-white font-medium tracking-wide">
                                                {t(`pricing.items.${item.key}.price` as any)}
                                            </span>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="heading-display text-2xl text-warm-white mb-2 group-hover:text-silver transition-colors">
                                            {t(`pricing.items.${item.key}.name` as any)}
                                        </h3>
                                        <p className="text-body text-warm-gray text-sm line-clamp-2">
                                            {t(`pricing.items.${item.key}.desc` as any)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
