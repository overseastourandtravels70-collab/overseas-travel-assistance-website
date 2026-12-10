import React, { useState } from 'react';
import { journeySteps } from '../data/journey.ts';
import { Reveal } from './Reveal.tsx';
import {
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  HeartPulse,
  Hotel,
  MapPin,
  Plane,
  Quote,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

interface PatientJourneyProps {
  onOpenInquiry: (subject?: string) => void;
}

export const PatientJourney: React.FC<PatientJourneyProps> = ({ onOpenInquiry }) => {
  const [activeStep, setActiveStep] = useState(0);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope':
        return Stethoscope;
      case 'Hotel':
        return Hotel;
      case 'Compass':
        return Compass;
      case 'Sparkles':
        return Sparkles;
      case 'HeartPulse':
        return HeartPulse;
      case 'Plane':
        return Plane;
      default:
        return Compass;
    }
  };

  const current = journeySteps[activeStep];

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="py-20 sm:py-24 bg-[#F8FAFC] border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-600 mb-2">
                05 / End-to-End Methodology
              </div>
              <h2
                id="journey-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight"
              >
                The 6-Step Traveler &amp; Patient Arc
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              From initial telemedicine altitude screening to alpine summit, restorative sound healing, and Kathmandu clinical debrief.
            </p>
          </div>
        </Reveal>

        {/* Interactive 6-Step Selector Bar */}
        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border border-slate-200 rounded-xl bg-white overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 mb-8"
          role="tablist"
          aria-label="Traveler Journey Steps"
        >
          {journeySteps.map((item, idx) => {
            const isSelected = activeStep === idx;
            const Icon = getStepIcon(item.iconName);
            return (
              <button
                key={item.step}
                id={`journey-tab-${item.step}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="journey-tabpanel"
                onClick={() => setActiveStep(idx)}
                className={`relative text-left p-4 transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-slate-950 text-white'
                    : 'bg-white hover:bg-slate-50 text-slate-800'
                }`}
              >
                {isSelected && (
                  <span aria-hidden="true" className="block absolute inset-x-0 top-0 h-[2px] bg-rose-500" />
                )}
                <span className="flex items-center justify-between w-full text-[10px] font-mono uppercase tracking-[0.14em]">
                  <span className={isSelected ? 'text-rose-400 font-bold' : 'text-slate-600 font-bold'}>
                    0{item.step}
                  </span>
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-rose-400' : 'text-slate-600'}`} aria-hidden="true" />
                </span>
                <span className="block text-xs font-bold leading-snug line-clamp-2">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Panel */}
        <div
          key={current.step}
          id="journey-tabpanel"
          role="tabpanel"
          aria-labelledby={`journey-tab-${current.step}`}
          className="p-6 sm:p-10 rounded-2xl bg-white border border-slate-200 animate-fadeIn"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.14em] text-slate-500 font-semibold">
                  <span className="text-rose-600 font-bold tabular-nums">
                    Stage 0{current.step} / 06
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    {current.duration}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" aria-hidden="true" />
                    {current.location}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-display">
                    {current.title}
                  </h3>
                  <p className="text-sm font-semibold text-rose-600 mt-1">{current.subtitle}</p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{current.description}</p>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-800">
                    Key Deliverables &amp; Safety Benchmarks
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {current.deliverables.map((deliv, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 relative">
                  <Quote className="w-6 h-6 text-rose-300 mb-3" aria-hidden="true" />
                  <p className="text-sm italic text-slate-700 leading-relaxed mb-4">
                    {current.quote}
                  </p>
                  <div className="flex items-center gap-3 pt-3 border-t border-slate-200">
                    <div className="w-8 h-8 rounded-lg bg-slate-950 flex items-center justify-center text-white font-bold text-[11px] font-mono">
                      OTA
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">
                        Verified Expedition Traveler
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Clinical &amp; Alpine Cohort
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-slate-950 text-white space-y-3">
                  <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400">
                    Clinical Concierge Standby
                  </div>
                  <h4 className="text-base font-bold font-display">
                    Map your personalized expedition arc
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Consult directly with our travel medicine team and Sherpa director before booking flights.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`Step ${current.step}: ${current.title}`)}
                    className="w-full py-2.5 px-4 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Consult on Stage 0{current.step}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};
