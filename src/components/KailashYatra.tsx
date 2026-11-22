import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Currency, KailashPackage } from '../types.ts';
import { kailashPackages } from '../data/kailash.ts';
import { MediaFrame } from './MediaFrame.tsx';
import { Reveal } from './Reveal.tsx';
import {
  Calendar,
  Check,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';

interface KailashYatraProps {
  currentCurrency: Currency;
  onOpenInquiry: (subject?: string) => void;
}

export const KailashYatra: React.FC<KailashYatraProps> = ({
  currentCurrency,
  onOpenInquiry,
}) => {
  const [selectedId, setSelectedId] = useState('overland-14d');
  const [activeModalPackage, setActiveModalPackage] = useState<KailashPackage | null>(null);

  const currentPkg = kailashPackages.find((p) => p.id === selectedId) || kailashPackages[0];

  const handleWhatsAppBooking = (pkg: KailashPackage) => {
    const converted = Math.round(pkg.priceUSD * currentCurrency.rateToUSD);
    const text = `Namaste Overseas Travel Assistance!\nI am inquiring about the Kailash Mansarovar Yatra:\n- Package: ${pkg.title}\n- Duration: ${pkg.duration}\n- Tariff: $${pkg.priceUSD} USD (${currentCurrency.symbol}${converted.toLocaleString()} ${currentCurrency.code})\n- Route: ${pkg.route}\nPlease share available 2026/2027 departure dates, visa processing guidelines, and booking details.`;
    const url = `https://wa.me/9157655752?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section
      id="kailash-mansarovar"
      className="py-20 sm:py-28 bg-[#070B14] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Editorial Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 border-b border-white/10 pb-8">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400 mb-3">
                02 / Sacred Tibet Pilgrimage
              </div>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.05]">
                Kailash Mansarovar Yatra
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-300 leading-relaxed">
              Journey to Mount Kailash (6,638m) and holy <strong className="text-amber-200 font-semibold">Lake Mansarovar (4,590m)</strong> with full Tibet visa handling, licensed Sherpa leadership, Maharaj pure Jain &amp; vegetarian kitchen, and clinical altitude support.
            </p>
          </div>
        </Reveal>

        {/* Animated Route Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-8" role="tablist" aria-label="Kailash Yatra Routes">
          {kailashPackages.map((pkg, index) => {
            const isSelected = selectedId === pkg.id;
            return (
              <button
                key={pkg.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(pkg.id)}
                className={`relative text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-amber-400/70 text-white'
                    : 'bg-slate-950/60 hover:bg-slate-900/70 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="kailashActiveTab"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-4 top-0 h-[2px] bg-amber-400"
                  />
                )}
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] mb-1.5">
                  <span className={isSelected ? 'text-amber-300' : 'text-slate-500'}>
                    Route 0{index + 1}
                  </span>
                  <span className="tabular-nums text-slate-400">{pkg.duration.split('/')[0].trim()}</span>
                </div>
                <div className="text-sm font-bold leading-snug line-clamp-1">
                  {pkg.title.split('(')[0].trim()}
                </div>
                {pkg.featured && (
                  <div className="text-[10px] uppercase tracking-[0.12em] text-amber-400 font-semibold mt-1">
                    Recommended Route
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Spotlight Card with Smooth Switch Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPkg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[#0C1322] border border-white/10 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[520px] overflow-hidden">
                <MediaFrame
                  src={currentPkg.image}
                  alt={currentPkg.title}
                  className="w-full h-full"
                  imgClassName="hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0C1322]" />

                <div className="absolute bottom-5 left-5 right-5 space-y-2">
                  <div className="text-[10px] uppercase tracking-[0.16em] text-amber-300 font-bold">
                    {currentPkg.badge}
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-200 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{currentPkg.route}</span>
                  </div>
                  <div className="flex items-center gap-5 text-xs text-slate-300 tabular-nums pt-1">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-rose-400" />
                      {currentPkg.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-cyan-400" />
                      Dolma La 5,630m
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-5">
                    <div className="max-w-lg">
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display leading-tight">
                        {currentPkg.title}
                      </h3>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-[10px] uppercase tracking-[0.16em] text-slate-400 block">
                        Official Tariff
                      </span>
                      <div className="flex items-baseline gap-1.5 tabular-nums">
                        <span className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-display">
                          ${currentPkg.priceUSD.toLocaleString()}
                        </span>
                        <span className="text-xs text-slate-400">USD</span>
                      </div>
                      {currentCurrency.code !== 'USD' && (
                        <div className="text-xs text-amber-200 font-semibold tabular-nums mt-0.5">
                          ≈ {currentCurrency.symbol}
                          {Math.round(currentPkg.priceUSD * currentCurrency.rateToUSD).toLocaleString()}{' '}
                          {currentCurrency.code}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {currentPkg.summary}
                  </p>

                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300 mb-3">
                      Expedition Highlights &amp; Sacred Blessings
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {currentPkg.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 border border-white/10 rounded-xl divide-x divide-white/10 bg-[#070B14]/60 py-3.5 px-2 text-center">
                    <div className="px-2 flex flex-col items-center">
                      <Utensils className="w-4 h-4 text-amber-400 mb-1" />
                      <span className="text-[11px] font-bold text-white">Pure Veg / Jain</span>
                      <span className="text-[10px] text-slate-400">Maharaj Kitchen</span>
                    </div>
                    <div className="px-2 flex flex-col items-center">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 mb-1" />
                      <span className="text-[11px] font-bold text-white">Gamow &amp; O2</span>
                      <span className="text-[10px] text-slate-400">Altitude Safety</span>
                    </div>
                    <div className="px-2 flex flex-col items-center">
                      <Sparkles className="w-4 h-4 text-cyan-400 mb-1" />
                      <span className="text-[11px] font-bold text-white">Tibet Permits</span>
                      <span className="text-[10px] text-slate-400">End-to-End Visa</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => handleWhatsAppBooking(currentPkg)}
                    className="flex-1 py-3 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Yatra Desk</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveModalPackage(currentPkg)}
                    className="py-3 px-5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-amber-300" />
                    <span>Day-by-Day Itinerary</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`Kailash Mansarovar Yatra: ${currentPkg.title}`)}
                    className="py-3 px-5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-[0.12em] transition-colors duration-150 cursor-pointer"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Batch Availability Strip */}
        <div className="mt-6 py-4 px-5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-300 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>
            <strong className="text-amber-300">2026 / 2027 Fixed Batches Open:</strong> Full Moon departures available May through September.
          </span>
          <button
            type="button"
            onClick={() => handleWhatsAppBooking(currentPkg)}
            className="agency-underline shrink-0 text-amber-300 hover:text-white font-bold uppercase tracking-[0.1em] text-[11px] cursor-pointer"
          >
            Check Batch Dates
          </button>
        </div>
      </div>

      {/* Full Day-by-Day Itinerary Modal */}
      {activeModalPackage && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col text-white">
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-[0.16em] block">
                  Day-by-Day Pilgrimage Schedule
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-1">
                  {activeModalPackage.title}
                </h3>
                <span className="text-xs text-slate-400">
                  {activeModalPackage.duration} · {activeModalPackage.route}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalPackage(null)}
                className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Close itinerary modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-3 max-h-[60vh]">
              {activeModalPackage.itinerary.map((dayItem, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-amber-400/40 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-[11px] font-mono font-bold text-amber-300 uppercase">
                      {dayItem.day}
                    </span>
                    <span className="text-slate-700">/</span>
                    <h4 className="text-sm font-bold text-white">{dayItem.title}</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{dayItem.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-6 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 block">Total Tariff</span>
                <span className="text-2xl font-bold text-amber-300 font-display tabular-nums">
                  ${activeModalPackage.priceUSD.toLocaleString()} USD
                </span>
                {currentCurrency.code !== 'USD' && (
                  <span className="text-xs text-slate-400 ml-2 tabular-nums">
                    (≈ {currentCurrency.symbol}
                    {Math.round(activeModalPackage.priceUSD * currentCurrency.rateToUSD).toLocaleString()}{' '}
                    {currentCurrency.code})
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => handleWhatsAppBooking(activeModalPackage)}
                  className="flex-1 sm:flex-initial py-3 px-6 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModalPackage(null)}
                  className="py-3 px-5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
