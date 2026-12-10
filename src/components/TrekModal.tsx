import React, { useEffect, useRef, useState } from 'react';
import { Currency, Trek } from '../types.ts';
import { MediaFrame } from './MediaFrame.tsx';
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';

interface TrekModalProps {
  trek: Trek | null;
  currency: Currency;
  onClose: () => void;
  onBookInquiry: (trek: Trek) => void;
}

export const TrekModal: React.FC<TrekModalProps> = ({
  trek,
  currency,
  onClose,
  onBookInquiry,
}) => {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'altitude' | 'medical' | 'inclusions'>('itinerary');
  const [expandedDay, setExpandedDay] = useState<number>(1);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!trek) return;
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      lastTriggerRef.current?.focus();
    };
  }, [trek, onClose]);

  if (!trek) return null;

  const convertedPrice = Math.round(trek.priceUSD * currency.rateToUSD);
  const maxAltitude = Math.max(
    ...trek.itinerary.map((d) => (typeof d.altitude === 'number' ? d.altitude : 0)),
    trek.maxAltitudeMeters || 5500
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="trek-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl bg-[#070B14] border border-white/15 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col text-white">
        {/* Modal Banner Header */}
        <div className="relative h-60 sm:h-72 shrink-0 overflow-hidden">
          <MediaFrame src={trek.image} alt={trek.title} className="w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/65 to-transparent" />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-lg bg-slate-900/90 hover:bg-slate-800 text-white backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close details"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-8">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300 mb-2">
              <span>{trek.region} Region</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="text-slate-200">{trek.difficulty}</span>
              {trek.badge && (
                <>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span className="text-emerald-300">{trek.badge}</span>
                </>
              )}
            </div>

            <h2 id="trek-modal-title" className="text-2xl sm:text-4xl font-extrabold text-white font-display">
              {trek.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">{trek.subtitle}</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Expedition details sections"
          className="flex items-center gap-2 px-4 sm:px-8 bg-[#0C1322] border-b border-white/10 overflow-x-auto shrink-0"
        >
          {[
            { id: 'itinerary' as const, label: `Daily Itinerary (${trek.itinerary.length} Days)` },
            { id: 'altitude' as const, label: 'Elevation Profile' },
            { id: 'medical' as const, label: 'Altitude Medical Protocol' },
            { id: 'inclusions' as const, label: 'Inclusions & Exclusions' },
          ].map((tab) => (
            <button
              key={tab.id}
              id={`trek-tab-${tab.id}`}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls="trek-tabpanel"
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-3.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-rose-500 text-white'
                  : 'border-transparent text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Scrollable Body */}
        <div
          id="trek-tabpanel"
          role="tabpanel"
          aria-labelledby={`trek-tab-${activeTab}`}
          className="p-4 sm:p-8 overflow-y-auto space-y-6 flex-1"
        >
          {activeTab === 'itinerary' && (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                {trek.overview}
              </p>

              <div className="space-y-2.5">
                {trek.itinerary.map((dayItem, idx) => {
                  const dayNum = typeof dayItem.day === 'number' ? dayItem.day : idx + 1;
                  const isExpanded = expandedDay === dayNum;
                  return (
                    <div
                      key={dayNum}
                      className="rounded-xl bg-[#0C1322] border border-white/10 overflow-hidden"
                    >
                      <h3 className="m-0">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={isExpanded ? `trek-day-panel-${dayNum}` : undefined}
                          onClick={() => setExpandedDay(isExpanded ? 0 : dayNum)}
                          className="w-full text-left p-4 flex items-center justify-between hover:bg-white/[0.03] cursor-pointer"
                        >
                          <span className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-lg bg-slate-900 border border-white/10 text-amber-300 font-mono font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
                              D{dayNum}
                            </span>
                            <span className="block">
                              <span className="block text-sm font-bold text-white">{dayItem.title}</span>
                              <span className="flex flex-wrap items-center gap-3 text-[11px] font-normal text-slate-300 mt-0.5 tabular-nums">
                                {dayItem.altitude && (
                                  <span className="text-cyan-300 font-medium">
                                    Altitude: {dayItem.altitude.toLocaleString()}m
                                  </span>
                                )}
                                {dayItem.distanceKm && (
                                  <span>Distance: {dayItem.distanceKm} km</span>
                                )}
                                {dayItem.walkingHours && (
                                  <span>Walking: {dayItem.walkingHours}</span>
                                )}
                              </span>
                            </span>
                          </span>

                          <span className="shrink-0 ml-2 text-slate-300">
                            {isExpanded ? <ChevronUp className="w-4 h-4" aria-hidden="true" /> : <ChevronDown className="w-4 h-4" aria-hidden="true" />}
                          </span>
                        </button>
                      </h3>

                      {isExpanded && (
                        <div id={`trek-day-panel-${dayNum}`} className="px-4 pb-4 pt-2 border-t border-white/10 space-y-3">
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {dayItem.description}
                          </p>

                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-slate-300 pt-2 border-t border-white/10">
                            {dayItem.accommodation && (
                              <div>
                                <strong className="text-white">Lodging:</strong>{' '}
                                {dayItem.accommodation}
                              </div>
                            )}
                            {dayItem.meals && (
                              <div>
                                <strong className="text-white">Meals:</strong> {dayItem.meals}
                              </div>
                            )}
                          </div>

                          {dayItem.medicalNote && (
                            <div className="p-3 rounded-lg bg-emerald-950/50 border border-emerald-700/40 text-emerald-200 text-xs flex items-start gap-2">
                              <Stethoscope className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                              <span>
                                <strong>Physician Note:</strong> {dayItem.medicalNote}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'altitude' && (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-[#0C1322] border border-white/10">
                <h3 className="text-sm font-bold text-white mb-1">
                  Elevation Curve Across Expedition Days
                </h3>
                <p className="text-xs text-slate-300 mb-6">
                  Visualizes gradual ascent pacing. Bars above 4,000m trigger twice-daily SpO2 vitals logging.
                </p>

                <div className="h-64 flex items-end gap-2 pt-6 pb-2 border-b border-white/10 overflow-x-auto">
                  {trek.itinerary.map((dayItem, idx) => {
                    const dayNum = typeof dayItem.day === 'number' ? dayItem.day : idx + 1;
                    const alt = typeof dayItem.altitude === 'number' ? dayItem.altitude : 2000;
                    const heightPercent = Math.round((alt / maxAltitude) * 100);
                    const isHigh = alt >= 4000;
                    return (
                      <div
                        key={dayNum}
                        className="flex-1 min-w-[28px] flex flex-col items-center justify-end h-full group relative"
                      >
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-10 bg-slate-900 border border-slate-700 text-[10px] text-white px-2 py-1 rounded shadow-lg pointer-events-none whitespace-nowrap z-20 tabular-nums">
                          Day {dayNum}: {alt}m
                        </div>
                        <span className="text-[9px] font-mono text-slate-400 mb-1 tabular-nums">
                          {alt > 2000 ? `${(alt / 1000).toFixed(1)}k` : alt}
                        </span>
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className={`w-full rounded-t-sm transition-all duration-200 ${
                            isHigh
                              ? 'bg-gradient-to-t from-cyan-600 to-rose-500'
                              : 'bg-gradient-to-t from-blue-700 to-cyan-400'
                          }`}
                        />
                        <span className="text-[10px] font-bold text-slate-300 mt-2 tabular-nums">
                          D{dayNum}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mt-4 text-xs text-slate-400">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-xs bg-cyan-500" />
                      Below 4,000m
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-xs bg-rose-500" />
                      Above 4,000m (Vitals Protocol)
                    </span>
                  </div>
                  <span className="font-mono text-rose-400 font-bold tabular-nums">
                    Peak: {trek.maxAltitudeMeters.toLocaleString()}m
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'medical' && (
            <div className="p-6 rounded-xl bg-[#0C1322] border border-white/10 space-y-5">
              <h3 className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                <span>Clinical Governance for {trek.title}</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Every trekking party operates under wilderness medicine protocols designed with Nepalese travel medicine specialists.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    <span>Pre-Trek Clinical Screen</span>
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    1-on-1 telemedicine health profile check covering cardiopulmonary fitness and prophylactic pacing guidance.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-rose-400" aria-hidden="true" />
                    <span>On-Trail Vitals Protocol</span>
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Twice-daily blood oxygen (SpO2) and pulse measurement paired with Lake Louise AMS symptom checks.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inclusions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-[#0C1322] border border-white/10 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Included in Expedition</span>
                </h3>
                <div className="space-y-2.5 text-xs text-slate-300">
                  {[
                    'Certified government-licensed English-speaking Sherpa Mountain Guide',
                    'Porters (1 porter per 2 trekkers, 12.5 kg allowance)',
                    'High-altitude lodges and teahouse accommodations',
                    'Three freshly prepared meals daily (breakfast, lunch, dinner)',
                    'Domestic flights and airport ground transfers',
                    'National Park entrance permits and TIMS documentation',
                    'Trail pulse oximetry kit, emergency oxygen & altitude pharmacy',
                    'Post-trek Ayurvedic recovery & sound bath session',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#0C1322] border border-white/10 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Excluded</span>
                </h3>
                <div className="space-y-2.5 text-xs text-slate-300">
                  {[
                    'International flights to and from Kathmandu',
                    'Nepal entry tourist visa ($30 to $50 payable on arrival for non-SAARC)',
                    'Travel insurance covering high-altitude helicopter evacuation',
                    'Personal trekking gear (boots, down layers, poles)',
                    'Hot showers, battery charging, and Wi-Fi on high mountain trails',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Bottom Bar */}
        <div className="px-4 sm:px-8 py-4 bg-[#0C1322] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <div>
            <span className="text-xs text-slate-300 block">Package Tariff</span>
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-2xl font-bold text-white font-display">
                ${trek.priceUSD.toLocaleString()} USD
              </span>
              {currency.code !== 'USD' && (
                <span className="text-xs text-rose-400 font-semibold">
                  (≈ {currency.symbol}
                  {convertedPrice.toLocaleString()} {currency.code})
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onBookInquiry(trek)}
              className="flex-1 sm:flex-initial py-3 px-6 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book Expedition</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
