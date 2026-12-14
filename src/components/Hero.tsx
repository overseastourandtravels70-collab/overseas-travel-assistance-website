import React, { useEffect, useRef, useState } from 'react';
import { Currency } from '../types.ts';
import { currencies } from '../data/currencies.ts';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  HeartPulse,
  MessageCircle,
  Pause,
  Play,
  Search,
  Sparkles,
  Stethoscope,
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
  const [videoReady, setVideoReady] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      video.pause();
      setIsVideoPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsVideoPlaying(false);
      });
    }
  }, []);

  const toggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsVideoPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsVideoPlaying(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(selectedRegion, selectedDifficulty, selectedDuration);
    onNavigateSection('treks');
  };

  const anchorCards = [
    {
      num: '01',
      id: 'treks',
      label: 'Himalayan Trekking',
      meta: 'Everest · Annapurna · Manaslu',
      icon: Compass,
      accent: 'text-rose-400',
    },
    {
      num: '02',
      id: 'medical',
      label: 'Altitude Safety',
      meta: 'SpO2 Tracking · Air Rescue',
      icon: Stethoscope,
      accent: 'text-emerald-400',
    },
    {
      num: '03',
      id: 'wellness',
      label: 'Wellness Retreats',
      meta: 'Ayurveda · Sound Healing',
      icon: Sparkles,
      accent: 'text-amber-400',
    },
    {
      num: '04',
      id: 'medical-tourism',
      label: 'Clinical Care',
      meta: 'Kathmandu Specialist Hub',
      icon: HeartPulse,
      accent: 'text-cyan-400',
    },
  ];

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#070B14] text-white"
    >
      {/* Full-bleed Atmospheric Himalayan Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/hero-everest-960.webp"
          srcSet="/images/hero-everest-480.webp 480w, /images/hero-everest-768.webp 768w, /images/hero-everest-960.webp 960w, /images/hero-everest-1376.webp 1376w"
          sizes="100vw"
          width={1376}
          height={768}
          alt="Golden hour alpine ridge over Mount Everest Himalayas"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="w-full h-full object-cover opacity-55"
        />
        <video
          ref={videoRef}
          src="/assets/aistudio/WhatsApp_Video_2026-12-09_at_4.59.53_PM_d99d1be3.mp4"
          poster="/images/hero-everest-960.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onCanPlay={() => setVideoReady(true)}
          onPlay={() => setIsVideoPlaying(true)}
          onPause={() => setIsVideoPlaying(false)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            videoReady ? 'opacity-65' : 'opacity-0'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/65 to-[#070B14]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/85 via-[#070B14]/40 to-transparent" />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-10 flex-1 flex flex-col justify-between gap-10">
        {/* Top Unboxed Metadata Line + Currency Control */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 text-[11px] uppercase tracking-[0.16em] text-slate-300">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-medium">
            <span className="text-amber-300 font-semibold">Overseas Travel Assistance</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>Kathmandu &amp; Sitamarhi</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono text-slate-200">Govt. Regd 10ICYPM6628G1Z4</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={toggleVideoPlayback}
              aria-label={isVideoPlaying ? 'Pause background mountain video' : 'Play background mountain video'}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white normal-case tracking-normal font-semibold text-xs py-1.5 px-2.5 rounded-md border border-white/15 bg-slate-900/75 hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isVideoPlaying ? (
                <>
                  <Pause className="w-3 h-3 text-amber-300" aria-hidden="true" />
                  <span>Pause Video</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-amber-300" aria-hidden="true" />
                  <span>Play Video</span>
                </>
              )}
            </button>

            <a
              href="https://wa.me/9157655752?text=Hello%20Overseas%20Travel%20Assistance,%20I%20would%20like%20to%20plan%20a%20journey."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 transition-colors normal-case tracking-normal font-semibold text-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">+91 9157655752</span>
            </a>

            <div className="flex items-center gap-2">
              <label htmlFor="hero-currency-select" className="text-slate-300">
                Tariff
              </label>
              <select
                id="hero-currency-select"
                value={currentCurrency.code}
                onChange={(e) => {
                  const found = currencies.find((c) => c.code === e.target.value);
                  if (found) onCurrencyChange(found);
                }}
                className="bg-slate-900 border border-white/20 rounded-md px-2.5 py-1.5 text-xs font-semibold text-white tracking-normal focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                {currencies.map((curr) => (
                  <option key={curr.code} value={curr.code} className="bg-slate-900 text-white">
                    {curr.code} ({curr.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Display Typography & Primary Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end my-auto">
          <div className="lg:col-span-8 space-y-5">
            <h1 id="hero-heading" className="font-display font-extrabold tracking-tight text-white leading-[1.03] text-[clamp(2.5rem,5.2vw,4.75rem)]">
              Explore the Himalayas.{' '}
              <span className="text-amber-200 block sm:inline">
                Travel with clinical confidence.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-200 font-normal max-w-2xl leading-relaxed">
              High-altitude trekking expeditions, Kailash Mansarovar Yatra, pure Sattvic hospitality, and physician-guided acclimatization across Nepal &amp; Tibet.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigateSection('kailash-mansarovar')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors duration-150 cursor-pointer"
              >
                <span>Kailash Yatra 2027-28</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('indian-tourists')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors duration-150 cursor-pointer"
              >
                <span>Indian Tourist Packages</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenInquiry('Custom Himalayan Expedition Consultation')}
                className="agency-underline px-2 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-amber-200 hover:text-white cursor-pointer"
              >
                Speak With Kathmandu Desk
              </button>
            </div>
          </div>

          {/* Right Editorial Spec Card */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-5 lg:pt-0 lg:pl-7 space-y-3 text-xs text-slate-300">
            <div className="text-[11px] uppercase tracking-[0.16em] text-amber-300 font-semibold">
              Expedition Standards
            </div>
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div>
                <div className="text-2xl font-display font-bold text-white tabular-nums">5,630m</div>
                <div className="text-[11px] text-slate-400">Max Pass Elevation</div>
              </div>
              <div>
                <div className="text-2xl font-display font-bold text-white tabular-nums">24 / 7</div>
                <div className="text-[11px] text-slate-400">Heli Medevac Dispatch</div>
              </div>
              <div>
                <div className="text-2xl font-display font-bold text-white tabular-nums">100%</div>
                <div className="text-[11px] text-slate-400">Pure Veg &amp; Jain Kitchen</div>
              </div>
              <div>
                <div className="text-2xl font-display font-bold text-white tabular-nums">16+ Yrs</div>
                <div className="text-[11px] text-slate-400">Himalayan Operations</div>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Expedition Finder + 4-Pillar Hairline Matrix */}
        <div className="space-y-4">
          <form
            onSubmit={handleSubmit}
            toolname="filter_trek_catalog"
            tooldescription="Filter Himalayan trekking expeditions by region, difficulty grade, and duration window"
            className="bg-[#0C1322]/95 border border-white/15 rounded-xl p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end"
          >
            <div>
              <label htmlFor="hero-region" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.14em] mb-1">
                Destination Region
              </label>
              <select
                id="hero-region"
                name="region"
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

            <button
              type="submit"
              className="w-full bg-white hover:bg-amber-200 text-slate-950 font-bold py-2.5 px-4 rounded-lg text-xs uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Filter Expeditions</span>
            </button>
          </form>

          {/* Architectural Hairline Anchor Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/10 rounded-xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-white/10 bg-[#0A101D]/95">
            {anchorCards.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onNavigateSection(card.id)}
                  className="text-left p-3.5 sm:p-4 hover:bg-white/[0.05] transition-colors duration-150 group cursor-pointer flex items-start justify-between gap-2"
                >
                  <span className="block">
                    <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-slate-300 mb-1">
                      <span className="font-mono text-slate-300">{card.num}</span>
                      <Icon className={`w-3.5 h-3.5 ${card.accent}`} aria-hidden="true" />
                    </span>
                    <span className="block text-xs sm:text-sm font-bold text-white group-hover:text-amber-200 transition-colors">
                      {card.label}
                    </span>
                    <span className="block text-[11px] text-slate-300 mt-0.5">{card.meta}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
