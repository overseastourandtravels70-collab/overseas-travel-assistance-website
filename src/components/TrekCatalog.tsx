import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Currency, Trek } from '../types.ts';
import { treks } from '../data/treks.ts';
import { MediaFrame } from './MediaFrame.tsx';
import { Reveal } from './Reveal.tsx';
import {
  Calendar,
  Check,
  Clock,
  Filter,
  Mountain,
} from 'lucide-react';

interface TrekCatalogProps {
  currentCurrency: Currency;
  selectedRegionFilter?: string;
  selectedDifficultyFilter?: string;
  selectedDurationFilter?: string;
  onSelectTrek: (trek: Trek) => void;
  onOpenInquiry: (subject?: string) => void;
}

export const TrekCatalog: React.FC<TrekCatalogProps> = ({
  currentCurrency,
  selectedRegionFilter = 'all',
  selectedDifficultyFilter = 'all',
  selectedDurationFilter = 'all',
  onSelectTrek,
  onOpenInquiry,
}) => {
  const [regionFilter, setRegionFilter] = useState(selectedRegionFilter || 'all');
  const [difficultyFilter, setDifficultyFilter] = useState(selectedDifficultyFilter || 'all');
  const [durationFilter, setDurationFilter] = useState(selectedDurationFilter || 'all');

  useEffect(() => {
    setRegionFilter(selectedRegionFilter || 'all');
  }, [selectedRegionFilter]);

  useEffect(() => {
    setDifficultyFilter(selectedDifficultyFilter || 'all');
  }, [selectedDifficultyFilter]);

  useEffect(() => {
    setDurationFilter(selectedDurationFilter || 'all');
  }, [selectedDurationFilter]);

  const regionTabs = [
    { id: 'all', label: 'All Regions' },
    { id: 'Everest', label: 'Everest' },
    { id: 'Annapurna', label: 'Annapurna' },
    { id: 'Manaslu', label: 'Manaslu' },
    { id: 'Langtang', label: 'Langtang' },
    { id: 'Mustang', label: 'Mustang' },
  ];

  const filteredTreks = treks.filter((trek) => {
    const matchesRegion =
      regionFilter === 'all' ||
      trek.region.toLowerCase().includes(regionFilter.toLowerCase()) ||
      trek.title.toLowerCase().includes(regionFilter.toLowerCase());
    const matchesDiff =
      difficultyFilter === 'all' ||
      trek.difficulty.toLowerCase() === difficultyFilter.toLowerCase();
    const matchesDuration =
      durationFilter === 'all' ||
      (durationFilter === 'short' && trek.durationDays <= 7) ||
      (durationFilter === 'medium' && trek.durationDays >= 8 && trek.durationDays <= 12) ||
      (durationFilter === 'long' && trek.durationDays >= 13);
    return matchesRegion && matchesDiff && matchesDuration;
  });

  return (
    <section id="treks" className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-600 mb-2">
                07 / Expedition Portfolio
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight">
                Featured Himalayan Treks
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                Every expedition includes progressive acclimatization pacing, government-licensed Sherpa guides, and twice-daily medical pulse oximetry.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className="text-xs text-slate-500 font-semibold tabular-nums">
                {filteredTreks.length} routes shown
              </span>
              <button
                type="button"
                onClick={() => {
                  setRegionFilter('all');
                  setDifficultyFilter('all');
                  setDurationFilter('all');
                }}
                className="px-3.5 py-2 text-xs rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>
        </Reveal>

        {/* Animated Filters Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-5 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-1.5">
            {regionTabs.map((tab) => {
              const active = regionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRegionFilter(tab.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="trekRegionActiveBg"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 bg-slate-950 rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              aria-label="Filter by difficulty"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 font-semibold focus:outline-none focus:border-slate-950 cursor-pointer"
            >
              <option value="all">All Difficulties</option>
              <option value="Moderate">Moderate</option>
              <option value="Challenging">Challenging</option>
              <option value="Strenuous">Strenuous</option>
            </select>

            <select
              aria-label="Filter by duration"
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value)}
              className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 font-semibold focus:outline-none focus:border-slate-950 cursor-pointer"
            >
              <option value="all">Any Duration</option>
              <option value="short">1 – 7 Days</option>
              <option value="medium">8 – 12 Days</option>
              <option value="long">13 – 17 Days</option>
            </select>
          </div>
        </div>

        {/* Treks Grid */}
        {filteredTreks.length === 0 ? (
          <div className="p-12 rounded-2xl bg-white border border-slate-200 text-center space-y-3">
            <p className="text-base font-bold text-slate-900">
              No expeditions matched that exact filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setRegionFilter('all');
                setDifficultyFilter('all');
                setDurationFilter('all');
              }}
              className="px-4 py-2 rounded-lg bg-slate-950 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Show All Expeditions
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTreks.map((trek, idx) => {
              const convertedPrice = Math.round(trek.priceUSD * currentCurrency.rateToUSD);
              return (
                <Reveal key={trek.id} delay={(idx % 3) * 0.05}>
                  <article className="bg-white rounded-2xl border border-slate-200 hover:border-slate-400 transition-colors duration-200 overflow-hidden flex flex-col justify-between h-full group">
                    <div>
                      <div className="relative h-56 overflow-hidden">
                        <MediaFrame
                          src={trek.image}
                          alt={trek.title}
                          className="w-full h-full"
                          imgClassName="group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white tabular-nums">
                          <span className="flex items-center gap-1.5 font-semibold">
                            <Clock className="w-3.5 h-3.5 text-amber-300" />
                            {trek.durationDays} Days
                          </span>
                          <span className="flex items-center gap-1.5 font-semibold">
                            <Mountain className="w-3.5 h-3.5 text-cyan-300" />
                            {trek.maxAltitudeMeters.toLocaleString()}m
                          </span>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] mb-2">
                          <span className="text-slate-900">{trek.region}</span>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span
                            className={
                              trek.difficulty === 'Moderate'
                                ? 'text-blue-700'
                                : trek.difficulty === 'Challenging'
                                ? 'text-amber-700'
                                : 'text-rose-700'
                            }
                          >
                            {trek.difficulty}
                          </span>
                          {trek.badge && (
                            <>
                              <span aria-hidden="true" className="text-slate-300">·</span>
                              <span className="text-emerald-700">{trek.badge}</span>
                            </>
                          )}
                        </div>

                        <h3 className="text-xl font-bold text-slate-950 font-display group-hover:text-rose-600 transition-colors leading-snug">
                          {trek.title}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium mt-1 mb-3">{trek.subtitle}</p>

                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                          {trek.overview}
                        </p>

                        <div className="space-y-1.5">
                          {trek.highlights.slice(0, 3).map((item, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="pt-4 border-t border-slate-100 flex items-baseline justify-between mb-4 tabular-nums">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase tracking-[0.14em] block">
                            From Tariff
                          </span>
                          <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-extrabold text-slate-950 font-display">
                              ${trek.priceUSD.toLocaleString()}
                            </span>
                            <span className="text-xs text-slate-500">USD</span>
                          </div>
                        </div>

                        {currentCurrency.code !== 'USD' && (
                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 block">Approx. Local</span>
                            <span className="text-sm font-bold text-rose-600 font-display">
                              {currentCurrency.symbol}
                              {convertedPrice.toLocaleString()} {currentCurrency.code}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectTrek(trek)}
                          className="flex-1 py-2.5 px-3 rounded-lg bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          <span>View Itinerary</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenInquiry(`Booking Request for: ${trek.title}`)}
                          className="py-2.5 px-4 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer"
                        >
                          Book
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
