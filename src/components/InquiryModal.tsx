import React, { useState, useEffect } from 'react';
import { Check, MessageCircle, Send, X } from 'lucide-react';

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

  useEffect(() => {
    if (initialSubject) {
      setDetails(`Inquiring regarding: ${initialSubject}`);
      setSubmitted(false);
    }
  }, [initialSubject]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppSend = (number?: '9157655752' | '9779812117278' | React.MouseEvent) => {
    const target = typeof number === 'string' ? number : '9157655752';
    const text = `Hello Overseas Travel Assistance!\nI am inquiring from your website:\nName: ${name || 'Guest'}\nEmail: ${email || 'N/A'}\nPhone: ${phone || 'N/A'}\nDetails: ${details || initialSubject || 'I would like to discuss a customized Himalayan trekking & wellness trip.'}`;
    const url = `https://wa.me/${target}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#070B14] border border-white/15 rounded-2xl shadow-2xl p-6 sm:p-8 my-8 text-white">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Close inquiry modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <span className="text-[11px] font-bold text-rose-400 uppercase tracking-[0.16em] block mb-1">
            Quick Consultation &amp; Booking
          </span>
          <h3 className="text-2xl font-bold font-display">Inquire With Our Team</h3>
          <p className="text-xs text-slate-400 mt-1 tabular-nums">
            WhatsApp: +91 9157655752 (India) · +977 9812117278 (Nepal)
          </p>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold">Inquiry Logged Successfully</h4>
            <p className="text-xs text-slate-300">
              Our travel specialists will connect with you on WhatsApp or email shortly.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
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
              <label htmlFor="modal-name" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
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
                <label htmlFor="modal-email" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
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
                <label htmlFor="modal-phone" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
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
              <label htmlFor="modal-details" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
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
                className="w-full py-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleWhatsAppSend('9157655752')}
                  className="py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  title="Send to India Desk"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp (IN)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleWhatsAppSend('9779812117278')}
                  className="py-2.5 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  title="Send to Nepal Desk"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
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
