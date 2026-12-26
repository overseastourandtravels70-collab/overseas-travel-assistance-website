import React, { useEffect, useState } from 'react';
import { getAttribution } from '../utils/attribution.ts';
import { trackEvent } from '../utils/analytics.ts';
import {
  ChevronRight,
  Compass,
  Flame,
  MessageCircle,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';

export const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [targetNumber, setTargetNumber] = useState<'9157655752' | '9779812117278'>('9157655752');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleQuickSend = (msg: string) => {
    const attr = getAttribution();
    const enrichedMsg = `${msg}\n[Source: ${attr.source} · ${attr.device}]`;
    trackEvent('whatsapp_click', {
      placement: 'floating_widget',
      desk: targetNumber === '9779812117278' ? 'nepal' : 'india',
      source: attr.source,
    });
    const url = `https://wa.me/${targetNumber}?text=${encodeURIComponent(enrichedMsg)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {isOpen && (
        <div
          id="whatsapp-concierge-panel"
          role="dialog"
          aria-label="WhatsApp quick concierge"
          className="mb-3 w-80 sm:w-96 rounded-2xl bg-[#070B14] border border-white/15 shadow-2xl overflow-hidden p-5 text-white animate-scaleUp"
        >
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-emerald-700 flex items-center justify-center text-white">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">Overseas Travel Assistance</p>
                <div className="text-[11px] text-emerald-400 font-medium">
                  Direct Desk · Fast Reply
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="min-w-[40px] min-h-[40px] rounded-lg text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close WhatsApp concierge"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="my-3 p-1 rounded-lg bg-slate-900 flex items-center gap-1 text-[11px] font-bold">
            <button
              type="button"
              aria-pressed={targetNumber === '9157655752'}
              onClick={() => setTargetNumber('9157655752')}
              className={`flex-1 py-2 px-2 rounded-md transition-colors cursor-pointer text-center ${
                targetNumber === '9157655752'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              India Desk (+91)
            </button>
            <button
              type="button"
              aria-pressed={targetNumber === '9779812117278'}
              onClick={() => setTargetNumber('9779812117278')}
              className={`flex-1 py-2 px-2 rounded-md transition-colors cursor-pointer text-center ${
                targetNumber === '9779812117278'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Nepal Desk (+977)
            </button>
          </div>

          <div className="py-2 text-xs text-slate-300">
            Select a topic below to open a pre-filled WhatsApp chat:
          </div>

          <div className="space-y-2 mb-4">
            {[
              {
                icon: Compass,
                color: 'text-rose-400',
                label: 'Himalayan Trekking Packages',
                msg: 'Hello Overseas Travel Assistance, I would like to inquire about Everest Base Camp and Annapurna trek packages.',
              },
              {
                icon: Sparkles,
                color: 'text-amber-400',
                label: 'Special Indian Tourist Packages',
                msg: 'Namaste! I am interested in Special Packages for Indian Tourists (Muktinath & Pashupatinath).',
              },
              {
                icon: Stethoscope,
                color: 'text-emerald-400',
                label: 'Pre-Trek Medical Consultation',
                msg: 'Hello Medical Team, I would like to schedule a pre-trek altitude consultation & review my medical readiness.',
              },
              {
                icon: Flame,
                color: 'text-orange-400',
                label: 'Kailash Mansarovar Yatra 2027-28',
                msg: 'Namaste, please provide complete booking details and available 2027-28 dates for Kailash Mansarovar Yatra.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleQuickSend(item.msg)}
                  className="w-full text-left p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/10 text-xs text-slate-200 flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Icon className={`w-3.5 h-3.5 ${item.color}`} aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="pt-2.5 border-t border-white/10 flex flex-col gap-1 text-[11px] text-slate-300 tabular-nums">
            <div className="flex items-center justify-between">
              <span>
                India: <strong className="text-white">+91 9157655752</strong>
              </span>
              <span className="text-emerald-400 font-semibold">Sitamarhi</span>
            </div>
            <div className="flex items-center justify-between">
              <span>
                Nepal: <strong className="text-white">+977 9812117278</strong>
              </span>
              <span className="text-emerald-400 font-semibold">Kathmandu</span>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'whatsapp-concierge-panel' : undefined}
        className="w-14 h-14 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white shadow-xl flex items-center justify-center transition-transform duration-150 hover:scale-105 cursor-pointer"
        aria-label={isOpen ? 'Close WhatsApp concierge' : 'Open WhatsApp concierge'}
      >
        <MessageCircle className="w-6 h-6" aria-hidden="true" />
      </button>
    </div>
  );
};
