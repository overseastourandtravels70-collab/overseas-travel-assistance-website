import React from 'react';
import { IndianTour } from '../types.ts';
import { indianTours } from '../data/indianTours.ts';
import { MediaFrame } from './MediaFrame.tsx';
import { Reveal } from './Reveal.tsx';
import {
  Check,
  Clock,
  Headphones,
  MessageCircle,
  Plane,
  Sparkles,
  Utensils,
} from 'lucide-react';

interface IndianPackagesProps {
  onOpenInquiry: (subject?: string) => void;
}

export const IndianPackages: React.FC<IndianPackagesProps> = ({ onOpenInquiry }) => {
  const handleWhatsAppBooking = (pkg: IndianTour) => {
    const text = `Namaste Overseas Travel Assistance!\nI am an Indian traveler inquiring about the Special Indian Tourist Package:\n- Package: ${pkg.title}\n- Duration: ${pkg.duration}\n- Tariff: ${pkg.priceUSD} USD\nPlease share the detailed day-by-day itinerary, departure dates, and booking details.`;
    const url = `https://wa.me/9157655752?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const differentiators = [
    { icon: Sparkles, title: 'All-Inclusive Tariffs', sub: 'Transparent USD rates, zero hidden fees', color: 'text-rose-600' },
    { icon: Utensils, title: 'Pure Veg & Jain Kitchen', sub: 'Dedicated Maharaj cooks on tour', color: 'text-amber-600' },
    { icon: Plane, title: 'Airport VIP Transfers', sub: 'Kathmandu & Gorakhpur coordination', color: 'text-blue-600' },
    { icon: Headphones, title: 'Hindi & English Care', sub: '24/7 dedicated regional manager', color: 'text-emerald-600' },
  ];

  return (
    <section
      id="indian-tourists"
      aria-labelledby="indian-tourists-heading"
      className="py-20 sm:py-24 bg-[#F8FAFC] border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-600 mb-2">
                04 / India–Nepal Cross-Border Circuits
              </div>
              <h2
                id="indian-tourists-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight"
              >
                Special Packages for Indian Tourists
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Curated Muktinath, Pashupatinath, and Himalayan family itineraries with Sattvic Jain dining, VIP darshan assistance, and direct road or air connectivity.
            </p>
          </div>
        </Reveal>

        {/* Hairline 4-Cell Differentiator Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-slate-200 mb-12 overflow-hidden">
          {differentiators.map((d) => {
            const Icon = d.icon;
            return (
              <div key={d.title} className="p-4 sm:p-5 flex items-start gap-3">
                <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${d.color}`} aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold text-slate-900">{d.title}</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">{d.sub}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Editorial 2-Column Tour Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {indianTours.map((tour, idx) => (
            <Reveal key={tour.id} delay={idx * 0.06}>
              <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-slate-400 transition-colors duration-200 grid grid-cols-1 sm:grid-cols-12 h-full group">
                <div className="sm:col-span-5 relative min-h-[220px] sm:min-h-full overflow-hidden">
                  <MediaFrame
                    src={tour.image}
                    alt={`${tour.title} (${tour.duration}) — ${tour.subtitle} with pure vegetarian and Jain food`}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-semibold tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                      {tour.duration}
                    </span>
                  </div>
                </div>

                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-5">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-700 mb-1.5">
                      {tour.badge}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-950 font-display group-hover:text-rose-600 transition-colors leading-snug">
                      {tour.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{tour.subtitle}</p>

                    <div className="space-y-1.5 mt-4">
                      {tour.highlights.slice(0, 3).map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="line-clamp-2">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[10px] text-slate-600 uppercase tracking-[0.14em] block font-semibold">
                          Special Tariff
                        </span>
                        <div className="flex items-baseline gap-2 tabular-nums">
                          <span className="text-2xl font-extrabold text-slate-950 font-display">
                            {tour.priceUSD} USD
                          </span>
                          <span className="text-xs text-slate-600 line-through">
                            {tour.originalPriceUSD}
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        Save 10%
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleWhatsAppBooking(tour)}
                        className="flex-1 py-2.5 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenInquiry(`Special Indian Tour: ${tour.title}`)}
                        className="py-2.5 px-4 rounded-lg bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Inquire
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
