import React from 'react';
import { testimonials } from '../data/testimonials.ts';
import { Reveal } from './Reveal.tsx';
import { Star } from 'lucide-react';

function getInitials(name: string): string {
  const words = name.replace(/Dr\.\s*/i, '').split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'OT';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

export const Testimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-20 sm:py-24 bg-white border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-700 mb-2">
                12 / Traveler Voices
              </div>
              <h2
                id="testimonials-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight"
              >
                Trusted by Physicians &amp; Explorers
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Verified perspectives from international doctors, trekkers, and wellness travelers who crossed high Himalayan passes with our team.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((review, idx) => (
            <Reveal key={idx} delay={idx * 0.06}>
              <article className="h-full p-7 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-slate-400 transition-colors duration-200 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="flex items-center gap-1 text-amber-600"
                      role="img"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-600" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono text-slate-600">0{idx + 1}</span>
                  </div>

                  <blockquote className="text-sm text-slate-800 leading-relaxed">
                    &ldquo;{review.content}&rdquo;
                  </blockquote>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-slate-200">
                  <div
                    aria-hidden="true"
                    className="w-10 h-10 rounded-lg bg-slate-950 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0"
                  >
                    {getInitials(review.name)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-950 truncate">{review.name}</h3>
                    <p className="text-[11px] text-slate-600 truncate">{review.role}</p>
                    <p className="text-[11px] text-rose-700 font-semibold mt-0.5 truncate">
                      {review.trip}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
