import React from 'react';
import { medicalServices } from '../data/medical.ts';
import { Reveal } from './Reveal.tsx';
import { ArrowUpRight, Building, Check, Clock } from 'lucide-react';

interface MedicalFacilitationProps {
  onOpenInquiry: (subject?: string) => void;
}

export const MedicalFacilitation: React.FC<MedicalFacilitationProps> = ({ onOpenInquiry }) => {
  return (
    <section id="medical-tourism" aria-labelledby="medical-tourism-heading" className="py-20 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-700 mb-2">
                10 / International Patient Facilitation
              </div>
              <h2 id="medical-tourism-heading" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight">
                Clinical Care in Kathmandu
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Accredited private hospitals and specialist physicians at 60%–80% lower cost than Western care, paired with VIP airport escort and mountain recovery.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {medicalServices.map((service, idx) => (
            <Reveal key={service.id} delay={(idx % 2) * 0.06}>
              <div className="h-full p-7 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-slate-400 transition-colors duration-200 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-cyan-700 font-bold">
                      {service.costSavings}
                    </span>
                    <span className="text-[11px] font-mono text-slate-600 font-semibold">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-950 font-display mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-800">
                      Clinical Scope &amp; Inclusions
                    </h4>
                    {service.features.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-cyan-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                    <span className="flex items-center gap-1.5 font-medium tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                      Turnaround: {service.turnaround}
                    </span>
                    <span className="flex items-center gap-1.5 font-medium text-slate-700">
                      <Building className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
                      Partner Accredited Facilities
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`Medical Tourism: ${service.title}`)}
                    className="w-full py-2.5 px-4 rounded-lg bg-slate-950 hover:bg-cyan-700 text-white font-bold text-xs uppercase tracking-[0.1em] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
