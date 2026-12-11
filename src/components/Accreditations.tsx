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

        {/* Official Himalayan & Tourism Associations */}
        <Reveal delay={0.1}>
          <div className="mt-10 pt-8 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <h3
                id="associated-with-heading"
                className="text-xs font-bold uppercase tracking-[0.16em] text-slate-700"
              >
                Associated With
              </h3>
              <span className="text-xs text-slate-600">
                Accredited Himalayan Trekking, Mountaineering &amp; Tourism Bodies
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* 1. TAAN */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3.5 hover:border-emerald-300 transition-colors">
                <svg
                  viewBox="0 0 80 80"
                  className="w-14 h-14 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M18 14 Q40 4 64 14 L58 20 Q40 13 24 20 Z" fill="#15803d" />
                  <rect x="38" y="14" width="4" height="56" rx="1" transform="rotate(14 40 42)" fill="#15803d" />
                  <circle cx="40" cy="40" r="22" fill="#15803d" />
                  <path d="M23 36 L33 25 L41 33 L49 24 L57 36 Z" fill="#ffffff" />
                  <rect x="20" y="37" width="40" height="9" fill="#ffffff" />
                  <text
                    x="40"
                    y="44"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="800"
                    fontFamily="sans-serif"
                    fill="#15803d"
                  >
                    TAAN
                  </text>
                  <path d="M28 54 L40 47 L52 54 Z" fill="none" stroke="#ffffff" strokeWidth="2" />
                </svg>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-emerald-800 leading-tight">
                    Trekking Agencies&apos; Association Nepal
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 mt-0.5">
                    TAAN Member Agency
                  </div>
                </div>
              </div>

              {/* 2. NTB */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3.5 hover:border-blue-300 transition-colors">
                <svg
                  viewBox="0 0 88 70"
                  className="w-14 h-14 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M8 50 L36 18 L52 38 L66 26 L80 50 Z" fill="#233876" />
                  <polygon points="36,8 40,22 32,22" fill="#233876" />
                  <rect x="28" y="22" width="16" height="6" fill="#dc2626" />
                  <path d="M22 38 L50 38 L46 31 L26 31 Z" fill="#dc2626" />
                  <path d="M16 48 L56 48 L50 40 L22 40 Z" fill="#233876" />
                  <text
                    x="44"
                    y="64"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="900"
                    fontFamily="sans-serif"
                    letterSpacing="3"
                    fill="#1e3a8a"
                  >
                    NTB
                  </text>
                </svg>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-blue-950 leading-tight">
                    Nepal Tourism Board
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 mt-0.5">
                    Official NTB Listed
                  </div>
                </div>
              </div>

              {/* 3. NMA */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3.5 hover:border-rose-300 transition-colors">
                <svg
                  viewBox="0 0 80 72"
                  className="w-14 h-14 shrink-0"
                  aria-hidden="true"
                >
                  <polygon points="40,6 74,64 6,64" fill="#0284c7" />
                  <polygon points="40,14 66,58 14,58" fill="#ffffff" />
                  <polygon points="40,18 60,56 40,56" fill="#dc2626" />
                  <polygon points="40,18 40,56 20,56" fill="#0284c7" />
                  <circle cx="49" cy="46" r="4" fill="#ffffff" />
                  <path d="M44 33 A4 4 0 0 0 53 33 A3 3 0 0 1 44 33 Z" fill="#ffffff" />
                  <rect x="10" y="57" width="60" height="8" fill="#0369a1" />
                  <text
                    x="40"
                    y="63.5"
                    textAnchor="middle"
                    fontSize="6.5"
                    fontWeight="800"
                    fontFamily="sans-serif"
                    letterSpacing="2"
                    fill="#ffffff"
                  >
                    NMA
                  </text>
                </svg>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-950 leading-tight">
                    Nepal Mountaineering Association
                  </div>
                  <div className="text-[11px] font-semibold text-rose-700 mt-0.5">
                    नेपाल पर्वतारोहण संघ
                  </div>
                </div>
              </div>

              {/* 4. PATA */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3.5 hover:border-cyan-300 transition-colors">
                <svg
                  viewBox="0 0 100 60"
                  className="w-14 h-14 shrink-0"
                  aria-hidden="true"
                >
                  <text
                    x="50"
                    y="38"
                    textAnchor="middle"
                    fontSize="28"
                    fontWeight="800"
                    fontFamily="sans-serif"
                    letterSpacing="1"
                    fill="#0f172a"
                  >
                    PATA
                  </text>
                  <path
                    d="M12 31 Q50 18 88 30"
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-950 leading-tight">
                    Pacific Asia Travel Association
                  </div>
                  <div className="text-[11px] font-bold text-sky-700 uppercase tracking-wider mt-0.5">
                    Nepal Chapter
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
