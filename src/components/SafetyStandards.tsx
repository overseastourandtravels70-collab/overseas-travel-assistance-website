import React from 'react';
import { Reveal } from './Reveal.tsx';
import {
  ArrowUpRight,
  HeartPulse,
  Mountain,
  Plane,
  ShieldCheck,
  Stethoscope,
  Users,
  Utensils,
} from 'lucide-react';

interface SafetyStandardsProps {
  onOpenInquiry: (subject?: string) => void;
}

export const SafetyStandards: React.FC<SafetyStandardsProps> = ({ onOpenInquiry }) => {
  const safetyFeatures = [
    {
      num: '01',
      title: 'Licensed Sherpa & Guide Leadership',
      icon: Users,
      description:
        'Government-certified NMA and TAAN mountain guides holding wilderness first-aid credentials and deep route familiarity.',
    },
    {
      num: '02',
      title: 'Progressive Acclimatization Pacing',
      icon: Mountain,
      description:
        'Scientifically paced ascent curves with mandatory rest days and structured acclimatization climbs above 3,400m.',
    },
    {
      num: '03',
      title: 'Expedition First-Aid & Oximetry',
      icon: Stethoscope,
      description:
        'Dual pulse oximeters, portable oxygen cylinders, Gamow hyperbaric PAC chambers on remote corridors, and altitude pharmacology.',
    },
    {
      num: '04',
      title: '24/7 Helicopter Evacuation Network',
      icon: Plane,
      description:
        'Direct cellular and satellite dispatch coordination with Kathmandu rescue helicopter operators for rapid medevac.',
    },
    {
      num: '05',
      title: 'High-Altitude Nutrition & Hydration',
      icon: Utensils,
      description:
        'Pure boiled drinking water protocols and freshly cooked Sattvic, vegetarian, or Jain meals tailored for altitude digestion.',
    },
    {
      num: '06',
      title: 'Leave No Trace Conservation',
      icon: ShieldCheck,
      description:
        'Responsible high-camp waste recovery, fair porter load limits, and continuous investment in local mountain communities.',
    },
  ];

  return (
    <section id="medical" aria-labelledby="medical-heading" className="py-20 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700 mb-2">
                07 / Wilderness Safety Governance
              </div>
              <h2 id="medical-heading" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight">
                Himalayan Safety Standards
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Every departure combines experienced Sherpa mountain leadership with disciplined altitude vitals monitoring and 24/7 air evacuation readiness.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-[#F8FAFC]">
          {safetyFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.num}
                delay={(idx % 3) * 0.05}
                className="p-7 bg-white hover:bg-slate-50/70 transition-colors duration-150 flex flex-col justify-between gap-6 border-b border-slate-200 lg:[&:nth-last-child(-n+3)]:border-b-0"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 mb-5">
                    <span>{item.num}</span>
                    <Icon className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 font-display mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Tele-Consultation Strip */}
        <Reveal delay={0.1}>
          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#070B14] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 text-[11px] font-bold uppercase tracking-[0.16em]">
                <HeartPulse className="w-4 h-4" aria-hidden="true" />
                <span>Wilderness Tele-Medicine Screen</span>
              </div>
              <h3 className="text-xl font-bold font-display">
                Have pre-existing cardiac, pulmonary, or altitude questions?
              </h3>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                Book a pre-departure review with our Kathmandu travel health practitioners before finalizing your high-pass itinerary.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenInquiry('Pre-Trek Medical & Altitude Consultation')}
              className="shrink-0 py-3 px-5 rounded-lg bg-white text-slate-950 hover:bg-emerald-200 font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Consult Medical Team</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
