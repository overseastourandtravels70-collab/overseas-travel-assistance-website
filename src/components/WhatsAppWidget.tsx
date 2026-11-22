import React, { useState } from 'react';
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

  const handleQuickSend = (msg: string) => {
    const url = `https://wa.me/${targetNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl bg-[#070B14] border border-white/15 shadow-2xl overflow-hidden p-5 text-white animate-scaleUp">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold leading-tight">Overseas Travel Assistance</h4>
                <div className="text-[11px] text-emerald-400 font-medium">
                  Direct Desk · Fast Reply
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close WhatsApp concierge"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="my-3 p-1 rounded-lg bg-slate-900 flex items-center gap-1 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setTargetNumber('9157655752')}
              className={`flex-1 py-1.5 px-2 rounded-md transition-colors cursor-pointer text-center ${
                targetNumber === '9157655752'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              India Desk (+91)
            </button>
            <button
              type="button"
              onClick={() => setTargetNumber('9779812117278')}
              className={`flex-1 py-1.5 px-2 rounded-md transition-colors cursor-pointer text-center ${
                targetNumber === '9779812117278'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white'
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
                label: 'Kailash Mansarovar Yatra 2026/27',
                msg: 'Namaste, please provide complete booking details and available dates for Kailash Mansarovar Yatra.',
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
                  <div className="flex items-center gap-2">
                    <Icon className={`w-3.5 h-3.5 ${item.color}`} />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </button>
              );
            })}
          </div>

          <div className="pt-2.5 border-t border-white/10 flex flex-col gap-1 text-[11px] text-slate-400 tabular-nums">
            <div className="flex items-center justify-between">
              <span>
                India: <strong className="text-slate-200">+91 9157655752</strong>
              </span>
              <span className="text-emerald-400 font-semibold">Sitamarhi</span>
            </div>
            <div className="flex items-center justify-between">
              <span>
                Nepal: <strong className="text-slate-200">+977 9812117278</strong>
              </span>
              <span className="text-emerald-400 font-semibold">Kathmandu</span>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-13 h-13 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl flex items-center justify-center transition-transform duration-150 hover:scale-105 cursor-pointer"
        aria-label="Open WhatsApp concierge"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
};
