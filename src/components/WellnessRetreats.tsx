import React from 'react';
import { Currency } from '../types.ts';
import { wellnessPackages } from '../data/wellness.ts';
import { MediaFrame } from './MediaFrame.tsx';
import { Reveal } from './Reveal.tsx';
import {
  Check,
  Clock,
  MapPin,
  MessageCircle,
} from 'lucide-react';

interface WellnessRetreatsProps {
  currentCurrency: Currency;
  onOpenInquiry: (subject?: string) => void;
}

export const WellnessRetreats: React.FC<WellnessRetreatsProps> = ({
  currentCurrency,
  onOpenInquiry,
}) => {
  const handleWhatsAppBooking = (title: string, duration: string, priceUSD: number) => {
    const converted = Math.round(priceUSD * currentCurrency.rateToUSD);
    const text = `Namaste Overseas Travel Assistance!\nI am inquiring about the Himalayan Wellness Retreat:\n- Program: ${title}\n- Duration: ${duration}\n- Tariff: $${priceUSD} USD (${currentCurrency.symbol}${converted.toLocaleString()} ${currentCurrency.code})\nPlease share upcoming retreat schedules and wellness package inclusions.`;
    const url = `https://wa.me/9157655752?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="wellness" aria-labelledby="wellness-heading" className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700 mb-2">
                09 / Himalayan Restorative Sanctuaries
              </div>
              <h2 id="wellness-heading" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight">
                Yoga, Sound Healing &amp; Ayurveda Retreats
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Standalone Himalayan retreats and post-trek musculoskeletal recovery synthesizing Tibetan singing bowl therapy, Panchakarma detoxification, and clinical oversight.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {wellnessPackages.map((pkg, idx) => {
            const convertedPrice = Math.round(pkg.priceUSD * currentCurrency.rateToUSD);
            const items = pkg.highlights || pkg.features || [];
            return (
              <Reveal key={pkg.id} delay={idx * 0.06}>
                <article className="rounded-2xl bg-white border border-slate-200 hover:border-slate-400 transition-colors duration-200 overflow-hidden flex flex-col justify-between h-full group">
                  <div>
                    <div className="relative h-64 overflow-hidden">
                      <MediaFrame
                        src={pkg.image}
                        alt={`${pkg.title} (${pkg.duration}) at ${pkg.location} in Nepal`}
                        className="w-full h-full"
                        imgClassName="group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-white text-xs">
                        <span className="flex items-center gap-1.5 font-semibold tabular-nums">
                          <Clock className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                          {pkg.duration}
                        </span>
                        <span className="flex items-center gap-1.5 font-semibold">
                          <MapPin className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                          {pkg.location}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8">
                      <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700 mb-1.5">
                        Himalayan Retreat Program
                      </div>
                      <h3 className="text-2xl font-bold text-slate-950 font-display mb-4 leading-snug">
                        {pkg.title}
                      </h3>

                      <div className="space-y-2">
                        {items.map((feature, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 pt-0">
                    <div className="pt-4 border-t border-slate-100 flex items-baseline justify-between mb-5 tabular-nums">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-slate-600 block font-semibold">
                          Package Rate
                        </span>
                        <span className="text-3xl font-extrabold text-slate-950 font-display">
                          ${pkg.priceUSD.toLocaleString()} USD
                        </span>
                      </div>
                      {currentCurrency.code !== 'USD' && (
                        <div className="text-right">
                          <span className="text-[10px] text-slate-600 block">Converted</span>
                          <span className="text-lg font-bold text-amber-700 font-display">
                            {currentCurrency.symbol}
                            {convertedPrice.toLocaleString()} {currentCurrency.code}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => handleWhatsAppBooking(pkg.title, pkg.duration, pkg.priceUSD)}
                        className="flex-1 py-3 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>WhatsApp Inquiry</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenInquiry(`Wellness Retreat: ${pkg.title}`)}
                        className="py-3 px-5 rounded-lg bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer"
                      >
                        Inquire
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
