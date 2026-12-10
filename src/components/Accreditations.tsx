import React from 'react';
import { Reveal } from './Reveal.tsx';

export const Accreditations: React.FC = () => {
  const stats = [
    {
      index: '01',
      number: '500K+',
      title: 'Verified Travelers',
      subtitle: 'Across 60+ Himalayan corridors',
    },
    {
      index: '02',
      number: '100+',
      title: 'Expedition Routes',
      subtitle: 'Everest, Annapurna & Tibet',
    },
    {
      index: '03',
      number: '20+',
      title: 'Safety Citations',
      subtitle: 'TAAN & wilderness bodies',
    },
    {
      index: '04',
      number: '16+',
      title: 'Years Active',
      subtitle: 'Cross-border Nepal–India desk',
    },
    {
      index: '05',
      number: '1,238+',
      title: 'Clean-Trail Drives',
      subtitle: 'Sustained Himalayan conservation',
    },
  ];

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="py-16 sm:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-600 mb-2">
                01 / Proven Himalayan Track Record
              </div>
              <h2
                id="why-choose-us-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight"
              >
                Why Choose Overseas Travel Assistance?
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Trusted by over 5 lakh pilgrims and alpine trekkers with licensed Sherpa teams, physician oversight, and verified Government of India registration.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-slate-50/60">
          {stats.map((item, idx) => (
            <Reveal
              key={item.index}
              delay={idx * 0.05}
              className="p-6 sm:p-7 hover:bg-white transition-colors duration-150 flex flex-col justify-between gap-5 group"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-600">
                <span>{item.index}</span>
                <span aria-hidden="true" className="h-px w-6 bg-slate-200 group-hover:bg-rose-500 transition-colors" />
              </div>

              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight tabular-nums group-hover:text-rose-600 transition-colors">
                  {item.number}
                </div>
                <div className="text-sm font-bold text-slate-900 mt-1.5">{item.title}</div>
                <div className="text-xs text-slate-500 mt-1">{item.subtitle}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
