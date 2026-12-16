import React from 'react';
import { galleryItems } from '../data/gallery.ts';
import { MediaFrame } from './MediaFrame.tsx';
import { Reveal } from './Reveal.tsx';
import { MapPin } from 'lucide-react';

export const VisualGallery: React.FC = () => {
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="py-20 sm:py-24 bg-[#070B14] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400 mb-2">
                13 / Expedition Visual Archive
              </div>
              <h2 id="gallery-heading" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight">
                The Living Magic of the Himalayas
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-300 leading-relaxed">
              Field frames across Everest, Machhapuchhre, sacred Kathmandu Valley sanctuaries, and high-altitude glacial lakes.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[240px]">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl overflow-hidden group border border-white/10 ${item.span}`}
            >
              <MediaFrame
                src={item.image}
                alt={`${item.title} photographed at ${item.location} during Himalayan expedition`}
                className="w-full h-full"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-[#070B14]/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[11px] text-amber-300 font-semibold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {item.location}
                </span>
                <h3 className="text-base sm:text-lg font-bold font-display mt-0.5">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
