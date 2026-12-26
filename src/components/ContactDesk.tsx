import React, { useState, useEffect } from 'react';
import { Reveal } from './Reveal.tsx';
import { getAttribution } from '../utils/attribution.ts';
import { trackEvent } from '../utils/analytics.ts';
import {
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';

interface ContactDeskProps {
  initialSubject?: string;
}

export const ContactDesk: React.FC<ContactDeskProps> = ({ initialSubject = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceInterest: 'Special Indian Tourist Package',
    travelMonth: 'Spring 2027 (Mar–May)',
    travelers: '2',
    medicalNotes: '',
    message: initialSubject ? `Inquiring about: ${initialSubject}` : '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      setFormData((prev) => ({
        ...prev,
        message: `Inquiring about: ${initialSubject}`,
      }));
    }
  }, [initialSubject]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const attribution = getAttribution();
    try {
      await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          service: formData.serviceInterest,
          notes: `Travel Window: ${formData.travelMonth} | Travelers: ${formData.travelers} | ${formData.message || formData.medicalNotes || ''}`.trim(),
          attribution,
        }),
      });
    } catch {
      // Fall back smoothly to local confirmation + WhatsApp dispatch
    } finally {
      trackEvent('generate_lead', {
        form_name: 'contact_desk',
        service_interest: formData.serviceInterest,
        source: attribution.source,
      });
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const handleWhatsAppSend = (number?: '9157655752' | '9779812117278' | React.MouseEvent) => {
    const target = typeof number === 'string' ? number : '9157655752';
    const attr = getAttribution();
    const text = `Hello Overseas Travel Assistance!\nName: ${formData.name || 'Guest'}\nEmail: ${formData.email || 'N/A'}\nPhone/WhatsApp: ${formData.phone || 'N/A'}\nInterest: ${formData.serviceInterest}\nTravel Month: ${formData.travelMonth}\nTravelers: ${formData.travelers}\nSpecial Requests: ${formData.medicalNotes || 'None'}\nMessage: ${formData.message || 'I would like to inquire about your trekking & wellness packages.'}\n[Source: ${attr.source} (${attr.device})]`;
    trackEvent('whatsapp_click', {
      placement: 'contact_desk_form',
      desk: target === '9779812117278' ? 'nepal' : 'india',
      source: attr.source,
    });
    const url = `https://wa.me/${target}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-700 mb-2">
                15. Direct Operations Desk
              </div>
              <h2 id="contact-heading" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight">
                Connect With Sitamarhi &amp; Kathmandu
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Start planning your Himalayan trek, Kailash pilgrimage, or wellness program directly with our operations specialists.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details & Official Registration */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#070B14] text-white space-y-6">
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-[0.16em] block mb-1">
                  Official Communication
                </span>
                <h3 className="text-2xl font-bold font-display">Direct Operations Lines</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Rapid WhatsApp and email response across both regional hubs.
                </p>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <a
                  href="https://wa.me/9157655752?text=Hello%20Overseas%20Travel%20Assistance,%20I%20am%20inquiring%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { placement: 'contact_desk_card', desk: 'india' })}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="text-slate-300 text-[11px] block">
                      India Operations Desk (Sitamarhi)
                    </span>
                    <span className="font-bold text-emerald-400 text-sm tabular-nums">
                      +91 9157655752
                    </span>
                  </div>
                </a>

                <a
                  href="https://wa.me/9779812117278?text=Hello%20Overseas%20Travel%20Assistance%20Nepal,%20I%20am%20inquiring%20about%20trekking%20and%20yatra%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { placement: 'contact_desk_card', desk: 'nepal' })}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="text-slate-300 text-[11px] block">
                      Nepal Operations Hub (Kathmandu)
                    </span>
                    <span className="font-bold text-emerald-400 text-sm tabular-nums">
                      +977 9812117278
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:overseastourandtravels70@gmail.com"
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 transition-colors"
                >
                  <Mail className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="text-slate-300 text-[11px] block">Official Email</span>
                    <span className="font-bold text-white break-all">
                      overseastourandtravels70@gmail.com
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900 border border-white/10">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="text-slate-300 text-[11px] block">
                      Registered Head Office
                    </span>
                    <span className="text-slate-200 text-xs leading-relaxed">
                      Ground Floor, Bldg No. 00, Shrikhandi Bhitta, Bhithamore, Sitamarhi, Bihar – 843331
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-200 space-y-1.5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    Government of India Registration
                  </span>
                </div>
                <div className="font-mono text-xs text-white font-bold tracking-wider">
                  Registration Number : 10ICYPM6628G1Z4
                </div>
                <p className="text-[11px] text-amber-200 leading-relaxed">
                  Legally registered cross-border expedition, pilgrimage, and wellness enterprise.
                </p>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-slate-200">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-slate-950 font-display">
                  Inquiry Logged
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong>{formData.name || 'traveler'}</strong>. Use WhatsApp below for immediate live dispatch or wait for our desk reply.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="py-3 px-6 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp Now</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="py-3 px-5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs cursor-pointer"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                toolname="submit_travel_inquiry"
                tooldescription="Submit a customized Nepal or Tibet expedition inquiry to Overseas Travel Assistance Nepal"
                toolautosubmit="false"
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-[11px] font-bold text-slate-700 uppercase tracking-[0.12em] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      toolparamtitle="Full Name"
                      toolparamdescription="Full name of the lead traveler"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-slate-950"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-[11px] font-bold text-slate-700 uppercase tracking-[0.12em] mb-1.5">
                      WhatsApp / Phone *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      toolparamtitle="WhatsApp or Phone"
                      toolparamdescription="WhatsApp or mobile phone number including country code"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-slate-950"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[11px] font-bold text-slate-700 uppercase tracking-[0.12em] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    toolparamtitle="Email Address"
                    toolparamdescription="Traveler email address for receiving the itinerary and quote"
                    placeholder="you@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-slate-950"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-service" className="block text-[11px] font-bold text-slate-700 uppercase tracking-[0.12em] mb-1.5">
                      Service / Tour of Interest
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      toolparamtitle="Service or Tour Package"
                      toolparamdescription="Selected Himalayan trek, Kailash Mansarovar Yatra, or Indian pilgrimage package"
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-slate-950 cursor-pointer"
                    >
                      <option value="Special Indian Tourist Package">Special Indian Tourist Package</option>
                      <option value="Kailash Mansarovar Yatra (Tibet)">Kailash Mansarovar Yatra (Tibet)</option>
                      <option value="Muktinath & Jomsom Sacred Darshan">Muktinath &amp; Jomsom Sacred Darshan</option>
                      <option value="Pashupatinath & Everest Panorama">Pashupatinath &amp; Everest Panorama</option>
                      <option value="Kathmandu Valley & Pokhara Family Tour">Kathmandu Valley &amp; Pokhara Family Tour</option>
                      <option value="Everest Base Camp & Kala Patthar (15 Days)">Everest Base Camp (15 Days)</option>
                      <option value="Annapurna Circuit & Thorong La (15 Days)">Annapurna Circuit (15 Days)</option>
                      <option value="Annapurna Base Camp Sanctuary (12 Days)">Annapurna Base Camp (12 Days)</option>
                      <option value="Mardi Himal Ridge Trek (9 Days)">Mardi Himal Ridge Trek (9 Days)</option>
                      <option value="Manaslu Circuit Remote Expedition (16 Days)">Manaslu Circuit Expedition (16 Days)</option>
                      <option value="Langtang Valley & Gosaikunda Lakes (11 Days)">Langtang Valley &amp; Lakes (11 Days)</option>
                      <option value="Himalayan Sound Healing & Prana Yoga Retreat">Sound Healing &amp; Yoga Retreat</option>
                      <option value="Post-Trek Ayurvedic Recovery Retreat">Post-Trek Ayurvedic Recovery</option>
                      <option value="Executive Health & Altitude Diagnostics">Executive Health Diagnostics</option>
                      <option value="Other Custom Journey">Other Custom Journey</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-month" className="block text-[11px] font-bold text-slate-700 uppercase tracking-[0.12em] mb-1.5">
                      Target Travel Window
                    </label>
                    <select
                      id="contact-month"
                      name="travelMonth"
                      toolparamtitle="Target Travel Window"
                      toolparamdescription="Preferred departure season and year"
                      value={formData.travelMonth}
                      onChange={(e) => setFormData({ ...formData, travelMonth: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-slate-950 cursor-pointer"
                    >
                      <option value="Winter 2026–27 (Dec–Feb)">Winter 2026–27 (Dec–Feb)</option>
                      <option value="Spring 2027 (Mar–May)">Spring 2027 (Mar–May)</option>
                      <option value="Summer / Kailash 2027 (Jun–Aug)">Summer / Kailash 2027 (Jun–Aug)</option>
                      <option value="Autumn 2027 (Oct–Nov)">Autumn 2027 (Oct–Nov)</option>
                      <option value="Spring / Kailash 2028 (May–Jun)">Spring / Kailash 2028 (May–Jun)</option>
                      <option value="Autumn 2028 (Sep–Nov)">Autumn 2028 (Sep–Nov)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-travelers" className="block text-[11px] font-bold text-slate-700 uppercase tracking-[0.12em] mb-1.5">
                    Number of Travelers
                  </label>
                  <input
                    id="contact-travelers"
                    name="travelers"
                    type="number"
                    min="1"
                    max="50"
                    toolparamtitle="Number of Travelers"
                    toolparamdescription="Total headcount in the traveling group (1 to 50)"
                    value={formData.travelers}
                    onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-slate-950 tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[11px] font-bold text-slate-700 uppercase tracking-[0.12em] mb-1.5">
                    Custom Requests &amp; Dietary Preferences (Veg / Jain)
                  </label>
                  <textarea
                    id="contact-message"
                    name="notes"
                    rows={3}
                    toolparamtitle="Custom Requests and Dietary Preferences"
                    toolparamdescription="Fitness notes, preferred dates, and Pure Veg or strict Jain meal preferences"
                    placeholder="Share your fitness level, dietary notes, or preferred dates..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-slate-950"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 py-3 px-5 rounded-lg bg-slate-950 hover:bg-rose-700 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Submit Online'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleWhatsAppSend('9157655752')}
                    className="py-3 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    title="Send via India Desk"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp (IN)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleWhatsAppSend('9779812117278')}
                    className="py-3 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    title="Send via Nepal Desk"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp (NP)</span>
                  </button>
                </div>

                <p className="text-[11px] text-slate-600 pt-2 leading-relaxed">
                  Review our{' '}
                  <a href="/contact" className="text-rose-700 hover:text-slate-950 font-semibold underline underline-offset-2">
                    Sitamarhi &amp; Kathmandu Operations Guide
                  </a>
                  ,{' '}
                  <a href="/about" className="text-slate-800 hover:text-rose-700 font-semibold underline underline-offset-2">
                    Company Credentials
                  </a>
                  ,{' '}
                  <a href="/terms" className="text-slate-800 hover:text-rose-700 font-semibold underline underline-offset-2">
                    Cancellation &amp; Permit Terms
                  </a>
                  , and{' '}
                  <a href="/privacy-policy" className="text-slate-800 hover:text-rose-700 font-semibold underline underline-offset-2">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
