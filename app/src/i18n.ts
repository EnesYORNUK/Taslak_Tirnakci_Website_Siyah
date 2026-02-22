import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    tr: {
        translation: {
            nav: {
                home: "Ana Sayfa",
                collection: "Hizmetler & Fiyatlar",
                process: "Süreç",
                notes: "Stüdyo Notları",
                contact: "İletişim",
                gallery: "Galeri",
                booking: "Randevu",
                faq: "S.S.S.",
                pricing: "Fiyatlandırma"
            },
            hero: {
                title: "DETAYIN<br />SANATI.",
                subtitle: "Heykelsi tırnaklar ve protez bitişler için bir stüdyo—objeler gibi tasarlandı, couture gibi uygulandı.",
                cta: "Randevu Al",
                caption: "Özel Seanslar • Berlin"
            },
            statement: {
                title: "TIRNAKLAR CÜMLENİN SONUNDAKİ NOKTADIR.",
                caption: "Uzantıları, kaplamaları ve protez setleri giyilebilir heykeller olarak tasarlıyoruz—mat, parlak, metalik ve aynalı."
            },
            collection: {
                title: "KISA BAKIŞ",
                subtitle: "Hizmetlerimizin kısa bir özeti. Tasarımlarımızı ve detaylı fiyatlandırmayı görmek için tüm listeyi inceleyin.",
                cta: "Tüm Fiyat Listesi",
                services: {
                    gel_extensions: { name: "JEL UZATMA", price: "€120'DEN BAŞLAYAN" },
                    prosthetic_sets: { name: "PROTEZ SETLER", price: "€180'DEN BAŞLAYAN" },
                    overlay_redesign: { name: "KAPLAMA YENİDEN TASARIMI", price: "€90'DAN BAŞLAYAN" },
                    mirror_chrome: { name: "AYNA / KROM", price: "€110'DAN BAŞLAYAN" },
                    matte_arc: { name: "MAT MİMARİ", price: "€100'DEN BAŞLAYAN" },
                    repair: { name: "ONARIM & BAKIM", price: "€60'TAN BAŞLAYAN" }
                }
            },
            process: {
                title: "SÜREÇ HER ZAMAN AYNIDIR.",
                subtitle: "Danışmanlık. Tasarım. Uygulama.",
                consultation_title: "DANIŞMANLIK",
                consultation_desc: "Şekil, uzunluk, yaşam tarzı ve palet.",
                design_title: "TASARIM",
                design_desc: "Özel bitişler: mat, parlak, krom, doku.",
                application_title: "UYGULAMA",
                application_desc: "Temiz hazırlık, hassas yapı, uzun süreli kullanım."
            },
            gallery: {
                title: "PROTEZ<br />BAŞYAPITLARI.",
                caption: "Objeler olarak tasarlanmış uzantılar—uzun, heykelsi, cesur. Stilettodan coffine, özel açılara kadar. Kamera için inşa edildi, kalıcı olması için yapıldı.",
                stiletto: "STİLETTO",
                sculpture: "HEYKEL",
                coffin: "COFFIN",
                geometric: "GEOMETRİK",
                chrome: "KROM",
                twist: "TWIST"
            },
            notes: {
                title: "STÜDYO<br />NOTLARI",
                p1: "Tırnağı bir yüzey olarak ele alıyoruz—ışık, gölge, doku, orantı. Her set bir taslakla başlar ve eseri haftalarca koruyan bir cila ile sona erer.",
                p2: "Yaklaşımımızın temelinde mimari hassasiyet yatar. Her kavis hesaplanır, her bitiş kasıtlıdır. Trendleri takip etmiyoruz—onların ötesinde var olan objeler yaratıyoruz.",
                link: "Tüm manifestoyu oku"
            },
            care: {
                title: "MÜŞTERİ BAKIMI",
                subtitle: "Önce hijyen. Detaylara takıntılı. Her zaman nazik.",
                p1: "Tek kullanımlık törpüler ve uçlar",
                p2: "Müşteriler arası tam sanitasyon",
                p3: "Yama testleri mevcut",
                p4: "48 saatlik düzeltme politikası"
            },
            faq: {
                title: "S.S.S.",
                subtitle: "Süreç ve politikalarımızla ilgili sıkça sorulan sorular.",
                q1_q: "Seans ne kadar sürüyor?",
                q1_a: "Seçtiğiniz tasarıma ve duruma bağlı olarak seanslarımız 1.5 ile 3 saat arasında sürmektedir. Her seans detaylı hazırlık ve özenli bir uygulama içerir.",
                q2_q: "Kendi tasarımımla gelebilir miyim?",
                q2_a: "Elbette. Kendi referanslarınızla gelebilirsiniz. Ancak stüdyomuzun tarzına uygun olarak, tasarımı yapısak bütünlüğe uydurmak adına mimari dokunuşlar yapmayı tercih ediyoruz.",
                q3_q: "Protez ne kadar kalıcıdır?",
                q3_a: "Doğru bakım ile tırnak uzantılarımız 3-4 hafta boyunca kusursuz kalır. Uyguladığımız özel mühürleme teknikleri ve malzeme kalitesi uzun ömürlü kullanımı garanti eder.",
                q4_q: "İptal politikanız nedir?",
                q4_a: "Randevunuzu iptal etmek veya değiştirmek isterseniz lütfen en az 48 saat önceden bize bildirin. Son dakika iptallerinde ücret talep edilebilir."
            },
            pricing: {
                title: "HİZMETLER & FİYATLAR",
                subtitle: "Her işlem, tırnağın doğal yapısı ve istenen tasarıma göre kişiselleştirilir.",
                detailed_title: "DETAYLI FİYATLANDIRMA",
                detailed_subtitle: "Tüm hizmet yelpazemizi ve görsel referansları inceleyin.",
                categories: {
                    extensions: "UZATMA & YAPILANDIRMA",
                    art: "TASARIM & SANAT",
                    care: "BAKIM & ONARIM"
                },
                items: {
                    gel: { name: "Heykelsi Jel Uzatma", price: "€120", desc: "Doğal tırnak formunu jel ile uzatarak kusursuz bir mimari bütünlük sağlıyoruz." },
                    prosthetic: { name: "Özel Tasarım Protez", price: "€180", desc: "Özel kalıplar ve gelişmiş teknikler ile benzersiz bir estetik formasyon." },
                    overlay: { name: "Doğal Tırnak Kaplama", price: "€90", desc: "Kendi tırnağınızın üzerine koruyucu ve güçlendirici özel yapılandırma." },
                    chrome: { name: "Krom / Ayna Efekti", price: "+ €20", desc: "Metalik ve yüksek yansımalı ayna bitişi ile fütüristik görünümler." },
                    texture: { name: "3D Doku ve Heykel", price: "+ €40", desc: "Sıradışı, dokunsal ve boyutsal sanat çalışmaları." },
                    hand_painted: { name: "El Çizimi Sanat", price: "+ €15", desc: "İnce detaylı, özel olarak el ile çizilen kalıcı tırnak sanatı." },
                    manicure: { name: "Kombi Manikür", price: "€50", desc: "Cihaz ve makas tekniklerinin birleşimiyle eksiksiz kütikül temizliği." },
                    removal: { name: "Stüdyo Çıkarma İşlemi", price: "€30", desc: "Doğal tırnağa zarar vermeden, nazik ve profesyonel söküm." }
                },
                note: "* Belirtilen fiyatlar başlangıç seviyesidir. İstenen özel tasarımlar ve ekstra uzunluklara göre nihai fiyat değişebilir."
            },
            contact: {
                title: "İLETİŞİME GEÇİN",
                description: "Salı-Cumartesi arası randevu ile hizmet vermekteyiz. Danışmanlık dahildir.",
                whatsapp: "WhatsApp'tan Ulaşın",
                address: "Berlin, Randevu ile",
                request_received: "TALEBİNİZ ALINDI",
                we_will_be_in_touch: "En kısa sürede size geri dönüş yapacağız."
            },
            footer: {
                description: "Heykelsi tırnaklar ve protez bitişler.",
                rights: "© 2026 NOIR ATELIER. Tüm hakları saklıdır."
            }
        }
    },
    en: {
        translation: {
            nav: {
                home: "Home",
                collection: "Services & Pricing",
                process: "Process",
                notes: "Studio Notes",
                contact: "Contact",
                gallery: "Gallery",
                booking: "Booking",
                faq: "FAQ",
                pricing: "Pricing"
            },
            hero: {
                title: "THE ART OF<br />DETAIL.",
                subtitle: "A studio for sculptural nails and prosthetic finishes—designed like objects, applied like couture.",
                cta: "Book a session",
                caption: "Private appointments • Berlin"
            },
            statement: {
                title: "NAILS ARE THE PERIOD AT THE END OF THE SENTENCE. THEY COMPLETE THE LOOK.",
                caption: "We design extensions, overlays, and prosthetic sets as wearable sculpture—matte, gloss, metallic, and mirror."
            },
            collection: {
                title: "GLANCE",
                subtitle: "A brief overview of our services. Explore the full list to see our designs and detailed pricing.",
                cta: "Full Pricing List",
                services: {
                    gel_extensions: { name: "GEL EXTENSIONS", price: "FROM €120" },
                    prosthetic_sets: { name: "PROSTHETIC SETS", price: "FROM €180" },
                    overlay_redesign: { name: "OVERLAY REDESIGN", price: "FROM €90" },
                    mirror_chrome: { name: "MIRROR / CHROME", price: "FROM €110" },
                    matte_arc: { name: "MATTE ARCHITECTURE", price: "FROM €100" },
                    repair: { name: "REPAIR & RECOVERY", price: "FROM €60" }
                }
            },
            process: {
                title: "THE PROCESS IS ALWAYS THE SAME.",
                subtitle: "Consultation. Design. Application.",
                consultation_title: "CONSULTATION",
                consultation_desc: "Shape, length, lifestyle, and palette.",
                design_title: "DESIGN",
                design_desc: "Custom finishes: matte, gloss, chrome, texture.",
                application_title: "APPLICATION",
                application_desc: "Clean prep, precise build, long-term wear."
            },
            gallery: {
                title: "PROSTHETIC<br />MASTERPIECES.",
                caption: "Extensions designed as objects—long, sculptural, unapologetic. From stiletto to coffin to custom angles. Built for camera, built to last.",
                stiletto: "STILETTO",
                sculpture: "SCULPTURE",
                coffin: "COFFIN",
                geometric: "GEOMETRIC",
                chrome: "CHROME",
                twist: "TWIST"
            },
            notes: {
                title: "STUDIO<br />NOTES",
                p1: "We treat the nail as a surface—light, shadow, texture, proportion. Every set begins with a sketch and ends with a seal that protects the work for weeks.",
                p2: "Our approach is rooted in architectural precision. Each curve is calculated, each finish is intentional. We don't follow trends—we create objects that exist beyond them.",
                link: "Read the full manifesto"
            },
            care: {
                title: "CLIENT CARE",
                subtitle: "Hygiene-first. Detail-obsessed. Always gentle.",
                p1: "Single-use files and bits",
                p2: "Full sanitation between clients",
                p3: "Patch tests available",
                p4: "48-hour adjustment policy"
            },
            faq: {
                title: "FAQ",
                subtitle: "Common questions regarding our process and policies.",
                q1_q: "How long does a session take?",
                q1_a: "Depending on the chosen design and hand condition, our sessions take between 1.5 to 3 hours. Each session includes detailed preparation and meticulous application.",
                q2_q: "Can I bring my own design?",
                q2_a: "Absolutely. You can bring your own references. However, we prefer to add our own architectural touch to the design to align with our studio's structural philosophy.",
                q3_q: "How long do the prosthetics last?",
                q3_a: "With proper care, our nail extensions remain flawless for 3-4 weeks. Our special sealing techniques and material quality guarantee long-lasting wear.",
                q4_q: "What is your cancellation policy?",
                q4_a: "If you need to cancel or reschedule, please let us know at least 48 hours in advance. A fee may apply for last-minute cancellations."
            },
            pricing: {
                title: "SERVICES & PRICING",
                subtitle: "Each treatment is personalized according to the natural structure of your nail and the desired design.",
                detailed_title: "DETAILED PRICING",
                detailed_subtitle: "Explore our full range of services with visual references.",
                categories: {
                    extensions: "EXTENSIONS & BUILD",
                    art: "DESIGN & ART",
                    care: "CARE & RECOVERY"
                },
                items: {
                    gel: { name: "Sculptural Gel Extension", price: "€120", desc: "Flawless architectural buildup by extending the natural nail with gel." },
                    prosthetic: { name: "Custom Prosthetic Set", price: "€180", desc: "Unique aesthetic formation using custom molds and advanced techniques." },
                    overlay: { name: "Natural Nail Overlay", price: "€90", desc: "Protective and strengthening structural layer applied over your own nails." },
                    chrome: { name: "Chrome / Mirror Finish", price: "+ €20", desc: "Futuristic looks with metallic and highly reflective mirror finishes." },
                    texture: { name: "3D Texture & Form", price: "+ €40", desc: "Extraordinary, tactile, and dimensional art creations." },
                    hand_painted: { name: "Hand-Painted Art", price: "+ €15", desc: "Finely detailed, bespoke hand-painted permanent nail art." },
                    manicure: { name: "Combi Manicure", price: "€50", desc: "Complete cuticle care using a combination of e-file and scissors techniques." },
                    removal: { name: "Safe Gel Removal", price: "€30", desc: "Gentle and professional breakdown without damaging the natural nail." }
                },
                note: "* Prices are starting rates. Custom designs and extreme lengths may alter the final cost."
            },
            contact: {
                title: "CONTACT US",
                description: "Private appointments available Tuesday–Saturday. Consultations included.",
                whatsapp: "Contact via WhatsApp",
                address: "Berlin, by appointment",
                request_received: "REQUEST RECEIVED",
                we_will_be_in_touch: "We'll be in touch within 24 hours to confirm your appointment."
            },
            footer: {
                description: "Sculptural nails and prosthetic finishes.",
                rights: "© 2026 NOIR ATELIER. All rights reserved."
            }
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'tr',
        lng: 'tr',
        interpolation: {
            escapeValue: false,
        },
        detection: {
            order: ['cookie', 'localStorage', 'navigator', 'htmlTag'],
            caches: ['cookie'],
        }
    });

export default i18n;
