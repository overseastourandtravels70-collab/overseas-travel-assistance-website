import React from 'react';
import { Reveal } from './Reveal.tsx';
import { Compass, HeartPulse, Sparkles, Stethoscope, ArrowUpRight, Check, type LucideIcon } from 'lucide-react';

interface FourPillarsProps {
  onSelectPillar: (pillar: 'trekking' | 'medical' | 'wellness' | 'tourism') => void;
  onOpenInquiry: (subject?: string) => void;
}

interface PillarItem {
  num: string;
  id: 'trekking' | 'medical' | 'wellness' | 'tourism';
  title: string;
  tagline: string;
  icon: LucideIcon;
  accentText: string;
  spanClass: string;
  surfaceClass: string;
  mutedText: string;
  featureText: string;
  dividerClass: string;
  buttonClass: string;
  description: string;
  features: string[];
  image?: string;
  imageAlt?: string;
  cta: string;
}

export const FourPillars: React.FC<FourPillarsProps> = ({
  onSelectPillar,
}) => {
  const pillars: PillarItem[] = [
    {
      num: '01',
      id: 'trekking' as const,
      title: 'Himalayan Trekking',
      tagline: 'Everest · Annapurna · Manaslu · Langtang · Mardi',
      icon: Compass,
      accentText: 'text-rose-400',
      spanClass: 'lg:col-span-7',
      surfaceClass: 'bg-slate-950 text-white border-slate-800',
      mutedText: 'text-slate-300',
      featureText: 'text-slate-200',
      dividerClass: 'border-white/10',
      buttonClass: 'bg-rose-600 hover:bg-rose-500 text-white',
      description:
        'Iconic and restricted Himalayan corridors managed with certified Sherpa guides, paced acclimatization schedules, and private teahouse logistics.',
      features: [
        'Everest Base Camp & Kala Patthar (5,545m)',
        'Annapurna Circuit & Thorong La Pass (5,416m)',
        'Restricted Manaslu Circuit wilderness expedition',
        'Langtang Valley & sacred high-altitude glacial lakes',
      ],
      image: '/assets/aistudio/OIP_edb5d56b.webp',
      imageAlt: 'Guided trekkers hiking across snow-covered Himalayan trail beneath alpine mountain peaks',
      cta: 'Explore Trek Packages',
    },
    {
      num: '02',
      id: 'medical' as const,
      title: 'Medical Altitude Support',
      tagline: 'Pre-Travel Screening · Vitals Tracking · Telemedicine',
      icon: Stethoscope,
      accentText: 'text-emerald-700',
      spanClass: 'lg:col-span-5',
      surfaceClass: 'bg-[#F8FAFC] text-slate-950 border-slate-200',
      mutedText: 'text-slate-600',
      featureText: 'text-slate-700',
      dividerClass: 'border-slate-200',
      buttonClass: 'bg-slate-950 hover:bg-emerald-700 text-white',
      description:
        'Physician-supervised risk mitigation embedded into every climb: pre-departure tele-screening, twice-daily SpO2 monitoring, and 24/7 satellite oversight.',
      features: [
        '1-on-1 pre-departure clinical altitude assessment',
        'Twice-daily pulse oximetry (SpO2) & vitals log',
        'Expedition oxygen & Gamow hyperbaric protocols',
        'Direct helicopter evacuation dispatch coordination',
      ],
      cta: 'Review Safety Protocols',
    },
    {
      num: '03',
      id: 'wellness' as const,
      title: 'Himalayan Wellness Retreats',
      tagline: 'Ayurveda · Tibetan Sound Baths · Prana Yoga',
      icon: Sparkles,
      accentText: 'text-amber-700',
      spanClass: 'lg:col-span-5',
      surfaceClass: 'bg-[#F8FAFC] text-slate-950 border-slate-200',
      mutedText: 'text-slate-600',
      featureText: 'text-slate-700',
      dividerClass: 'border-slate-200',
      buttonClass: 'bg-slate-950 hover:bg-amber-700 text-white',
      description:
        'Post-trek musculoskeletal recovery and standalone mountain sanctuaries blending Ayurvedic herbal therapies with Tibetan singing bowl resonance.',
      features: [
        'Abhyanga herbal oil therapy for knees & spine',
        'Authentic Tibetan singing bowl sound baths',
        'Pranayama breathwork & thermal hot springs',
        'Organic Sattvic mountain cuisine',
      ],
      cta: 'Discover Wellness Retreats',
    },
    {
      num: '04',
      id: 'tourism' as const,
      title: 'Medical Tourism Facilitation',
      tagline: 'Accredited Hospitals · Executive Health · Elective Care',
      icon: HeartPulse,
      accentText: 'text-cyan-700',
      spanClass: 'lg:col-span-7',
      surfaceClass: 'bg-white text-slate-950 border-slate-200',
      mutedText: 'text-slate-600',
      featureText: 'text-slate-700',
      dividerClass: 'border-slate-200',
      buttonClass: 'bg-slate-950 hover:bg-cyan-700 text-white',
      description:
        'Transparent international patient facilitation in Kathmandu. Save 60%–80% on executive cardiac screens, dentistry, and vision care paired with peaceful Himalayan recovery.',
      features: [
        'Executive full-body & cardiology diagnostics',
        'Cosmetic & restorative dental implants and crowns',
        'Zeiss SMILE laser vision correction',
        'VIP clinical concierge & zero waiting lists',
      ],
      cta: 'Explore Clinical Care',
    },
  ];

  return (
    <section id="pillars" aria-labelledby="pillars-heading" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-700 mb-2">
                01 / Himalayan Trekking &amp; Integrated Care
              </div>
              <h2 id="pillars-heading" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight">
                More Than a Trekking Agency
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Four coordinated disciplines linking high-altitude adventure with clinical preparedness, restorative recovery, and Kathmandu patient facilitation.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric 12-Column Bento Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.id} delay={idx * 0.05} className={pillar.spanClass}>
                <div
                  className={`h-full p-7 sm:p-8 rounded-2xl border transition-colors duration-200 flex flex-col justify-between gap-7 ${pillar.surfaceClass}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em]">
                      <span className={pillar.accentText}>
                        Pillar {pillar.num} · {pillar.tagline.split('·')[0].trim()}
                      </span>
                      <Icon className={`w-5 h-5 ${pillar.accentText}`} aria-hidden="true" />
                    </div>

                    {pillar.image && (
                      <div className="relative h-48 sm:h-56 w-full rounded-xl overflow-hidden border border-white/15 bg-slate-900 group">
                        <img
                          src={pillar.image}
                          alt={pillar.imageAlt || pillar.title}
                          width={960}
                          height={540}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                      </div>
                    )}

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className={`text-sm leading-relaxed mt-2.5 ${pillar.mutedText}`}>
                        {pillar.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {pillar.features.map((feature, i) => (
                        <div key={i} className={`flex items-start gap-2 text-xs ${pillar.featureText}`}>
                          <Check className={`w-3.5 h-3.5 ${pillar.id === 'trekking' ? 'text-emerald-400' : 'text-emerald-700'} shrink-0 mt-0.5`} aria-hidden="true" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`pt-5 border-t ${pillar.dividerClass} flex items-center justify-between gap-4`}>
                    <span className={`text-[11px] truncate ${pillar.mutedText}`}>
                      {pillar.tagline}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectPillar(pillar.id)}
                      className={`shrink-0 py-2.5 px-4 rounded-lg text-xs font-bold uppercase tracking-[0.1em] inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer ${pillar.buttonClass}`}
                    >
                      <span>{pillar.cta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
