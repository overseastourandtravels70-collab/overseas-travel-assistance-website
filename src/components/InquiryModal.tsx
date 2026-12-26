import React, { useState, useEffect, useRef } from 'react';
import { Check, MessageCircle, Send, X } from 'lucide-react';
import { getAttribution } from '../utils/attribution.ts';
import { trackEvent } from '../utils/analytics.ts';

interface InquiryModalProps {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  initialSubject = '',
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (initialSubject) {
      setDetails(`Inquiring regarding: ${initialSubject}`);
      setSubmitted(false);
    }
  }, [initialSubject]);

  useEffect(() => {
    if (!isOpen) return;
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      lastTriggerRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const attribution = getAttribution();
    try {
      await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          service: initialSubject || 'Quick Modal Inquiry',
          notes: details,
          attribution,
        }),
      });
    } catch {
      // Fall back smoothly to local confirmation + WhatsApp dispatch
    } finally {
      trackEvent('generate_lead', {
        form_name: 'inquiry_modal',
        service_interest: initialSubject || 'Quick Modal Inquiry',
        source: attribution.source,
      });
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const handleWhatsAppSend = (number?: '9157655752' | '9779812117278' | React.MouseEvent) => {
    const target = typeof number === 'string' ? number : '9157655752';
    const attr = getAttribution();
    const text = `Hello Overseas Travel Assistance!\nI am inquiring from your website:\nName: ${name || 'Guest'}\nEmail: ${email || 'N/A'}\nPhone: ${phone || 'N/A'}\nDetails: ${details || initialSubject || 'I would like to discuss a customized Himalayan trekking & wellness trip.'}\n[Source: ${attr.source} (${attr.device})]`;
    trackEvent('whatsapp_click', {
      placement: 'inquiry_modal',
      desk: target === '9779812117278' ? 'nepal' : 'india',
      source: attr.source,
    });
    const url = `https://wa.me/${target}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg bg-[#070B14] border border-white/15 rounded-2xl shadow-2xl p-6 sm:p-8 my-8 text-white">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-lg bg-slate-900 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close inquiry modal"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="mb-6 pr-12">
          <span className="text-[11px] font-bold text-rose-400 uppercase tracking-[0.16em] block mb-1">
            Quick Consultation &amp; Booking
          </span>
          <h2 id="inquiry-modal-title" className="text-2xl font-bold font-display">
            Inquire With Our Team
          </h2>
          <p className="text-xs text-slate-300 mt-1 tabular-nums">
            WhatsApp: +91 9157655752 (India) · +977 9812117278 (Nepal)
          </p>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold">Inquiry Logged Successfully</h3>
            <p className="text-xs text-slate-300">
              Our travel specialists will connect with you on WhatsApp or email shortly.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="w-full py-3 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp Directly</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="modal-name" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Your Name
              </label>
              <input
                id="modal-name"
                type="text"
                required
                placeholder="e.g. Maya Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="modal-email" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Email
                </label>
                <input
                  id="modal-email"
                  type="email"
                  required
                  placeholder="name@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label htmlFor="modal-phone" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  WhatsApp / Phone
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  placeholder="+91..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="modal-details" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Trip Details or Questions
              </label>
              <textarea
                id="modal-details"
                rows={3}
                placeholder="Tell us what trek, dates, or wellness services you are seeking..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Submit Inquiry'}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleWhatsAppSend('9157655752')}
                  className="py-2.5 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  title="Send to India Desk"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp (IN)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleWhatsAppSend('9779812117278')}
                  className="py-2.5 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  title="Send to Nepal Desk"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp (NP)</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
