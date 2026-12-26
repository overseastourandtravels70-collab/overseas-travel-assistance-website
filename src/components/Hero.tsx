import React, { useState } from 'react';
import { Currency } from '../types.ts';
import { currencies } from '../data/currencies.ts';
import {
  ArrowRight,
  Compass,
  MessageCircle,
  Mountain,
  Search,
} from 'lucide-react';

interface HeroProps {
  currentCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onSearch: (region: string, difficulty: string, duration: string) => void;
  onOpenInquiry: (subject?: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  currentCurrency,
  onCurrencyChange,
  onSearch,
  onOpenInquiry,
  onNavigateSection,
}) => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(selectedRegion, selectedDifficulty, selectedDuration);
    onNavigateSection('treks');
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#09101d] text-white"
    >
      {/* Full-bleed Moody Himalayan Backdrop Image (Zero Video) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/hero-everest-960.webp"
          srcSet="/images/hero-everest-480.webp 480w, /images/hero-everest-768.webp 768w, /images/hero-everest-960.webp 960w, /images/hero-everest-1376.webp 1376w"
          sizes="100vw"
          width={1376}
          height={768}
          alt="Moody snow-covered Himalayan peaks at dusk in Nepal"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35 saturate-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09101d] via-[#0b1322]/90 to-[#0d1728]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09101d] via-transparent to-[#09101d]/60" />
      </div>

      {/* Main 2-Column Asymmetric Hero Composition */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[70vh]">
          {/* Left Column: Headline, Copy, Dual CTAs & 3-Pillar Row */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-400/35 bg-[#121a2a]/85 text-amber-300 text-xs font-medium tracking-wide">
              <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
              <span>Overseas Travel Assistance</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display font-extrabold tracking-tight leading-[1.06] text-[clamp(2.35rem,4.7vw,4.3rem)]"
            >
              <span className="block text-white">Explore the Himalayas.</span>
              <span className="block text-[#ff2e5b]">Travel with confidence.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200/90 font-normal max-w-xl leading-relaxed">
              Discover Himalayan trekking, meaningful pilgrimage journeys, and Nepal holiday packages. Browse our tours, then contact our team on WhatsApp for itineraries, travel dates, and current pricing.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigateSection('treks')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#ff2d55] hover:bg-[#e11d48] text-white text-sm font-semibold transition-colors duration-150 cursor-pointer shadow-lg shadow-rose-950/35 whitespace-nowrap shrink-0"
              >
                <span>Explore Our Tours</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenInquiry('Custom Himalayan Expedition Consultation')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/25 text-white text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-slate-200" aria-hidden="true" />
                <span>Talk to an Expert</span>
              </button>
            </div>

            <div className="border-t border-white/15 pt-6 mt-4 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl">
              <div>
                <div className="text-base sm:text-lg font-bold text-amber-400">Diverse</div>
                <div className="text-xs text-slate-300 mt-0.5">Mountain adventures</div>
              </div>
              <div>
                <div className="text-base sm:text-lg font-bold text-amber-400">Guided</div>
                <div className="text-xs text-slate-300 mt-0.5">Planned journeys</div>
              </div>
              <div>
                <div className="text-base sm:text-lg font-bold text-amber-400">Personal</div>
                <div className="text-xs text-slate-300 mt-0.5">Travel assistance</div>
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Featured Himalayan Photo Card */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="relative w-full max-w-[440px] min-h-[430px] sm:min-h-[500px] rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#0e1726] flex flex-col justify-end group">
              <img
                src="/images/machhapuchhre.webp"
                alt="Green alpine ridge below snow-capped Himalayan peaks in Nepal"
                width={800}
                height={1000}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08101e] via-[#08101e]/60 to-transparent" />

              <div className="relative z-10 p-6 sm:p-8 space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/65 backdrop-blur-sm border border-white/20 text-white text-xs font-medium">
                  <Mountain className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                  <span>Discover the extraordinary</span>
                </div>

                <h2 className="font-display font-extrabold text-2xl sm:text-[1.85rem] text-white leading-tight">
                  The mountains are calling.
                </h2>

                <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                  Find your next journey among the world&apos;s most spectacular mountain landscapes.
                </p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigateSection('indian-tourists')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    <span>Find your adventure</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Expedition Filter & Tariff Currency Bar Below Fold Split */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <form
            onSubmit={handleSubmit}
            toolname="filter_trek_catalog"
            tooldescription="Filter Himalayan trekking expeditions by region, difficulty grade, duration window, and tariff currency"
            toolautosubmit="false"
            className="bg-[#0C1322]/90 border border-white/15 rounded-xl p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
          >
            <div>
              <label htmlFor="hero-region" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.14em] mb-1">
                Destination Region
              </label>
              <select
                id="hero-region"
                name="region"
                toolparamtitle="Destination Region"
                toolparamdescription="Himalayan region filter such as all, Everest, Annapurna, Mardi, Manaslu, Langtang, or Mustang"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="all">All Himalayan Regions</option>
                <option value="Everest">Everest Region (EBC, Gokyo)</option>
                <option value="Annapurna">Annapurna Circuit &amp; Sanctuary</option>
                <option value="Mardi">Mardi Himal Ridge</option>
                <option value="Manaslu">Manaslu Circuit</option>
                <option value="Langtang">Langtang &amp; Gosaikunda</option>
                <option value="Mustang">Upper Mustang</option>
              </select>
            </div>

            <div>
              <label htmlFor="hero-difficulty" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.14em] mb-1">
                Difficulty Grade
              </label>
              <select
                id="hero-difficulty"
                name="difficulty"
                toolparamtitle="Difficulty Grade"
                toolparamdescription="Trek difficulty filter: all, Moderate, Challenging, or Strenuous"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="all">Any Difficulty</option>
                <option value="Moderate">Moderate</option>
                <option value="Challenging">Challenging</option>
                <option value="Strenuous">Strenuous</option>
              </select>
            </div>

            <div>
              <label htmlFor="hero-duration" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.14em] mb-1">
                Duration Window
              </label>
              <select
                id="hero-duration"
                name="duration"
                toolparamtitle="Duration Window"
                toolparamdescription="Duration filter: all, short (1-7 days), medium (8-12 days), or long (13-17 days)"
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="all">Any Duration</option>
                <option value="short">1 – 7 Days</option>
                <option value="medium">8 – 12 Days</option>
                <option value="long">13 – 17 Days</option>
              </select>
            </div>

            <div>
              <label htmlFor="hero-currency-select" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.14em] mb-1">
                Display Currency
              </label>
              <select
                id="hero-currency-select"
                name="currency"
                toolparamtitle="Display Currency"
                toolparamdescription="Tariff display currency code: USD, INR, NPR, EUR, GBP, or AUD"
                value={currentCurrency.code}
                onChange={(e) => {
                  const found = currencies.find((c) => c.code === e.target.value);
                  if (found) onCurrencyChange(found);
                }}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                {currencies.map((curr) => (
                  <option key={curr.code} value={curr.code} className="bg-slate-950 text-white">
                    {curr.code} ({curr.symbol})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-white hover:bg-amber-200 text-slate-950 font-bold py-2.5 px-4 rounded-lg text-xs uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Filter Expeditions</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
