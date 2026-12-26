import React, { useEffect, useRef, useState } from 'react';
import { Currency, KailashPackage } from '../types.ts';
import { kailashPackages } from '../data/kailash.ts';
import kathmanduStupaImg from '../assets/images/kathmandu_heritage_stupa_1795333823857.webp';
import { MediaFrame } from './MediaFrame.tsx';
import { Reveal } from './Reveal.tsx';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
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
  const closeModalBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeModalPackage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => closeModalBtnRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModalPackage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeModalPackage]);

  const currentPkg = kailashPackages.find((p) => p.id === selectedId) || kailashPackages[0];

  const handleWhatsAppBooking = (pkg: KailashPackage) => {
    const converted = Math.round(pkg.priceUSD * currentCurrency.rateToUSD);
    const text = `Namaste Overseas Travel Assistance!\nI am inquiring about the Kailash Mansarovar Yatra:\n- Package: ${pkg.title}\n- Duration: ${pkg.duration}\n- Tariff: $${pkg.priceUSD} USD (${currentCurrency.symbol}${converted.toLocaleString()} ${currentCurrency.code})\n- Route: ${pkg.route}\nPlease share available 2027–28 departure dates, visa processing guidelines, and booking details.`;
    const url = `https://wa.me/9157655752?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const scrollToRoutes = () => {
    const el = document.getElementById('kailash-routes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setActiveModalPackage(currentPkg);
    }
  };

  const confidenceChecklist = [
    'Trip itinerary and duration',
    'Accommodation and transport details',
    "What's included and excluded",
    'Departure dates and current pricing',
  ];

  return (
    <section
      id="kailash-mansarovar"
      aria-labelledby="kailash-heading"
      className="py-16 sm:py-24 bg-[#09101d] text-white relative overflow-hidden border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Featured Pilgrimage Intro Block matching Second Page Reference */}
        <div className="min-h-[76vh] flex flex-col justify-center">
          <Reveal>
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-3">
                08 / Featured Pilgrimage
              </div>
              <h2
                id="kailash-heading"
                className="font-display font-extrabold tracking-tight text-white text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12]"
              >
                Kailash Mansarovar Yatra
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                Explore pilgrimage travel options, understand the journey, and contact our team for current availability and trip details.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mt-10">
            {/* Left Column: Featured Pilgrimage Visual Card */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-white/10 bg-[#0d1526] shadow-2xl group">
                <img
                  src={kathmanduStupaImg}
                  alt="Himalayan Buddhist pilgrimage stupa with prayer flags beneath snow-capped mountain peaks"
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09101d]/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 inline-flex items-center px-4 py-2 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-medium text-white shadow-lg">
                  Discover the pilgrimage
                </div>
              </div>
            </div>

            {/* Right Column: Plan Your Journey Details Panel */}
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl bg-[#101827] border border-white/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-center shadow-xl">
                <h3 className="font-display font-extrabold text-2xl sm:text-[1.75rem] text-white leading-snug">
                  Plan your journey with confidence
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-300 mt-3 leading-relaxed">
                  Every journey needs careful preparation. Contact our team to discuss the route, travel requirements, dates and pricing for the package you are considering.
                </p>

                <ul className="space-y-3.5 mt-7">
                  {confidenceChecklist.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm sm:text-[15px] text-slate-100 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3.5 mt-8">
                  <button
                    type="button"
                    onClick={scrollToRoutes}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#ff2d55] hover:bg-[#e11d48] text-white text-sm font-semibold transition-colors duration-150 cursor-pointer shadow-lg shadow-rose-950/30 whitespace-nowrap"
                  >
                    <span>View Tour Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleWhatsAppBooking(currentPkg)}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/20 text-white text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-slate-200" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </button>
                </div>

                <p className="text-xs text-slate-400 mt-5 leading-relaxed">
                  Travel dates, permits, eligibility, inclusions and prices must be confirmed with the agency before booking.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 4-Route Kailash Mansarovar Explorer */}
        <div id="kailash-routes" className="mt-20 pt-14 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400 mb-2">
                2027–28 Route Comparison &amp; Tariffs
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight">
                Compare Kailash Yatra Routes
              </h3>
            </div>
            <p className="lg:col-span-5 text-sm text-slate-300 leading-relaxed">
              Select a route below to compare border access, helicopter connections, Pure Veg &amp; Jain Maharaj kitchen service, and day-by-day acclimatization schedules.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-8" role="tablist" aria-label="Kailash Yatra Routes">
            {kailashPackages.map((pkg, index) => {
              const isSelected = selectedId === pkg.id;
              return (
                <button
                  key={pkg.id}
                  id={`kailash-tab-${pkg.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="kailash-tabpanel"
                  onClick={() => setSelectedId(pkg.id)}
                  className={`relative block w-full text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#101827] border-amber-400/70 text-white'
                      : 'bg-slate-950/60 hover:bg-[#101827]/70 border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <span aria-hidden="true" className="block absolute inset-x-4 top-0 h-[2px] bg-amber-400" />
                  )}
                  <span className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] mb-1.5">
                    <span className={isSelected ? 'text-amber-300' : 'text-slate-300'}>
                      Route 0{index + 1}
                    </span>
                    <span className="tabular-nums text-slate-300">{pkg.duration.split('/')[0].trim()}</span>
                  </span>
                  <span className="block text-sm font-bold leading-snug line-clamp-1">
                    {pkg.title.split('(')[0].trim()}
                  </span>
                  {pkg.featured && (
                    <span className="block text-[10px] uppercase tracking-[0.12em] text-amber-400 font-semibold mt-1">
                      Recommended Route
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div
            key={currentPkg.id}
            id="kailash-tabpanel"
            role="tabpanel"
            aria-labelledby={`kailash-tab-${currentPkg.id}`}
            className="rounded-2xl bg-[#101827] border border-white/10 overflow-hidden animate-fadeIn"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[500px] overflow-hidden">
                <MediaFrame
                  src={currentPkg.image}
                  alt={`${currentPkg.title} — ${currentPkg.duration} pilgrimage along ${currentPkg.route}`}
                  className="w-full h-full"
                  imgClassName="hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09101d] via-[#09101d]/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#101827]" />

                <div className="absolute bottom-5 left-5 right-5 space-y-2">
                  <div className="text-[10px] uppercase tracking-[0.16em] text-amber-300 font-bold">
                    {currentPkg.badge}
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-200 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="line-clamp-2">{currentPkg.route}</span>
                  </div>
                  <div className="flex items-center gap-5 text-xs text-slate-300 tabular-nums pt-1">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                      {currentPkg.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                      Dolma La 5,630m
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-5">
                    <div className="max-w-lg">
                      <h4 className="text-2xl sm:text-3xl font-extrabold text-white font-display leading-tight">
                        {currentPkg.title}
                      </h4>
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
                    <h5 className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300 mb-3">
                      Expedition Highlights &amp; Sacred Blessings
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {currentPkg.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 border border-white/10 rounded-xl divide-x divide-white/10 bg-[#09101d]/60 py-3.5 px-2 text-center">
                    <div className="px-2 flex flex-col items-center">
                      <Utensils className="w-4 h-4 text-amber-400 mb-1" aria-hidden="true" />
                      <span className="text-[11px] font-bold text-white">Pure Veg / Jain</span>
                      <span className="text-[10px] text-slate-400">Maharaj Kitchen</span>
                    </div>
                    <div className="px-2 flex flex-col items-center">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 mb-1" aria-hidden="true" />
                      <span className="text-[11px] font-bold text-white">Gamow &amp; O2</span>
                      <span className="text-[10px] text-slate-400">Altitude Safety</span>
                    </div>
                    <div className="px-2 flex flex-col items-center">
                      <Sparkles className="w-4 h-4 text-cyan-400 mb-1" aria-hidden="true" />
                      <span className="text-[11px] font-bold text-white">Tibet Permits</span>
                      <span className="text-[10px] text-slate-400">End-to-End Visa</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => handleWhatsAppBooking(currentPkg)}
                    className="flex-1 py-3 px-5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Yatra Desk</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveModalPackage(currentPkg)}
                    className="py-3 px-5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-amber-300" aria-hidden="true" />
                    <span>Day-by-Day Itinerary</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`Kailash Mansarovar Yatra: ${currentPkg.title}`)}
                    className="py-3 px-5 rounded-lg bg-[#ff2d55] hover:bg-[#e11d48] text-white font-bold text-xs uppercase tracking-[0.12em] transition-colors duration-150 cursor-pointer"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 py-4 px-5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-300 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>
              <strong className="text-amber-300">2027–28 Fixed Batches Open:</strong> Full Moon departures available May through September.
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
      </div>

      {/* Full Day-by-Day Itinerary Modal */}
      {activeModalPackage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="kailash-modal-title"
          className="fixed inset-0 z-50 overflow-y-auto bg-black/80 flex items-center justify-center p-3 sm:p-6 animate-fadeIn"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModalPackage(null);
          }}
        >
          <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col text-white">
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-[0.16em] block">
                  Day-by-Day Pilgrimage Schedule
                </span>
                <h3 id="kailash-modal-title" className="text-xl sm:text-2xl font-bold font-display text-white mt-1">
                  {activeModalPackage.title}
                </h3>
                <span className="text-xs text-slate-300">
                  {activeModalPackage.duration} · {activeModalPackage.route}
                </span>
              </div>
              <button
                ref={closeModalBtnRef}
                type="button"
                onClick={() => setActiveModalPackage(null)}
                className="min-w-[44px] min-h-[44px] p-2.5 rounded-lg bg-slate-800 text-slate-200 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close itinerary modal"
              >
                <X className="w-5 h-5" aria-hidden="true" />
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
                    <span aria-hidden="true" className="text-slate-600">/</span>
                    <h4 className="text-sm font-bold text-white">{dayItem.title}</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{dayItem.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-6 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-300 block">Total Tariff</span>
                <span className="text-2xl font-bold text-amber-300 font-display tabular-nums">
                  ${activeModalPackage.priceUSD.toLocaleString()} USD
                </span>
                {currentCurrency.code !== 'USD' && (
                  <span className="text-xs text-slate-300 ml-2 tabular-nums">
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
                  className="flex-1 sm:flex-initial py-3 px-6 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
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
