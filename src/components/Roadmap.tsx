import React from 'react';
import { roadmapPhases } from '../data/roadmap.ts';
import { Reveal } from './Reveal.tsx';
import { Check } from 'lucide-react';

export const Roadmap: React.FC = () => {
  return (
    <section id="roadmap" aria-labelledby="roadmap-heading" className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-700 mb-2">
                11 / Governance &amp; Rollout
              </div>
              <h2 id="roadmap-heading" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight">
                Phased Growth &amp; Clinical Separation
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Trekking expedition logistics and licensed healthcare oversight operate with strict professional governance under accredited medical partnerships.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-white">
          {roadmapPhases.map((phase, idx) => (
            <Reveal
              key={phase.phase}
              delay={idx * 0.05}
              className="p-6 sm:p-7 hover:bg-slate-50/70 transition-colors duration-150 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 text-[11px] font-mono">
                  <span className="font-bold text-slate-950">0{phase.phase}</span>
                  <span
                    className={`uppercase font-bold tracking-[0.12em] ${
                      phase.phase === 1 ? 'text-emerald-700' : 'text-slate-600'
                    }`}
                  >
                    {phase.status}
                  </span>
                </div>

                <span className="text-[10px] font-bold text-rose-700 uppercase tracking-[0.14em] block mb-1">
                  {phase.tag}
                </span>

                <h3 className="text-lg font-bold text-slate-950 font-display mb-2">
                  {phase.name}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed mb-5">{phase.summary}</p>

                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-800">
                    Core Milestones
                  </h4>
                  {phase.milestones.map((ms, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{ms}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-600 leading-relaxed">
                <strong className="text-slate-800">Goal:</strong> {phase.commercialGoal}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
