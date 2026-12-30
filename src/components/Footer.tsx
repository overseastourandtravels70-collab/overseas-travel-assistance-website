import React from 'react';
import { Logo } from './Logo.tsx';
import {
  Compass,
  Globe,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenInquiry: (subject?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onOpenInquiry,
}) => {
  return (
    <footer className="bg-[#070B14] border-t border-white/10 text-slate-300 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand & Contact */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" lightText={true} />
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-sm mt-3">
              Nepal’s Premier Trekking &amp; Overseas Travel Assistance Wellness Company. Explore the Himalayas with clinical confidence.
            </p>

            <div className="space-y-2.5 pt-2">
              <a
                href="https://wa.me/9157655752?text=Hello%20Overseas%20Travel%20Assistance,%20I%20am%20inquiring%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span className="font-semibold">WhatsApp (India): +91 9157655752</span>
              </a>

              <a
                href="https://wa.me/9779812117278?text=Hello%20Overseas%20Travel%20Assistance%20Nepal,%20I%20am%20inquiring%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span className="font-semibold">WhatsApp (Nepal): +977 9812117278</span>
              </a>

              <a
                href="mailto:overseastourandtravels70@gmail.com"
                className="flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-rose-400" aria-hidden="true" />
                <span>overseastourandtravels70@gmail.com</span>
              </a>

              <a
                href="https://overseastravelsassistance.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-amber-300 hover:text-amber-200 transition-colors font-semibold"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>overseastravelsassistance.com</span>
              </a>

              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Ground Floor, Bldg No. 00, Shrikhandi Bhitta, Bhithamore, Sitamarhi, Bihar – 843331
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-white/10 text-slate-300 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-300 font-semibold text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Government of India Registration Certificate</span>
                </div>
                <div className="font-mono text-[11px] text-white font-bold">
                  Registration Number : 10ICYPM6628G1Z4
                </div>
              </div>
            </div>
          </div>

          {/* 4 Pillars Column */}
          <nav aria-labelledby="footer-pillars-heading" className="space-y-3">
            <h2 id="footer-pillars-heading" className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              The 4 Pillars
            </h2>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('treks')}
                  className="hover:text-rose-400 transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                  <span>01. Himalayan Trekking</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('medical')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <Stethoscope className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <span>02. Medical Altitude Support</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('wellness')}
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  <span>03. Wellness Retreats</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('medical-tourism')}
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <HeartPulse className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                  <span>04. Medical Facilitation</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('journey')}
                  className="hover:text-white transition-colors text-left cursor-pointer pt-1"
                >
                  6-Step Traveler Arc
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('roadmap')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Phased Governance
                </button>
              </li>
            </ul>
          </nav>

          {/* Featured Regions */}
          <nav aria-labelledby="footer-regions-heading" className="space-y-3">
            <h2 id="footer-regions-heading" className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Expedition Regions
            </h2>
            <ul className="space-y-2">
              {[
                'Everest Base Camp & Kala Patthar',
                'Annapurna Circuit & Thorong La',
                'Annapurna Sanctuary (ABC)',
                'Mardi Himal High Ridge Trek',
                'Manaslu Circuit Expedition',
                'Langtang Valley & Gosaikunda',
              ].map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('treks')}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Safety & Planning Tools */}
          <nav aria-labelledby="footer-safety-heading" className="space-y-3">
            <h2 id="footer-safety-heading" className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Safety &amp; Planning
            </h2>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('kailash-mansarovar')}
                  className="text-amber-300 hover:text-amber-200 font-bold transition-colors text-left cursor-pointer"
                >
                  Kailash Mansarovar Yatra
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('indian-tourists')}
                  className="text-orange-300 hover:text-orange-200 font-semibold transition-colors text-left cursor-pointer"
                >
                  Special Indian Packages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('why-choose-us')}
                  className="text-slate-300 hover:text-white transition-colors text-left cursor-pointer"
                >
                  Track Record (500K+ Trekkers)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('price-list')}
                  className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors text-left cursor-pointer"
                >
                  Official Price Catalog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('medical')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Sherpa Leadership &amp; Safety
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Helicopter Rescue & Insurance Inquiry')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  24/7 Helicopter Medevac
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('blog')}
                  className="text-slate-200 hover:text-white transition-colors text-left cursor-pointer"
                >
                  Himalayan Field Journal (Blog)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('contact')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Head Office Contact Desk
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <nav
          aria-label="Dedicated Package and Guide Pages"
          className="mb-8 p-4 sm:p-5 rounded-xl bg-slate-900/70 border border-white/10"
        >
          <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300 mb-3">
            Direct Expedition, Pilgrimage &amp; Guide Pages
          </h2>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] sm:text-xs">
            <a href="/everest-base-camp-trek" className="text-slate-200 hover:text-amber-300 transition-colors font-semibold">
              Everest Base Camp Trek
            </a>
            <a href="/annapurna-circuit-trek" className="text-slate-200 hover:text-amber-300 transition-colors font-semibold">
              Annapurna Circuit Trek
            </a>
            <a href="/manaslu-circuit-trek" className="text-slate-200 hover:text-amber-300 transition-colors font-semibold">
              Manaslu Circuit Trek
            </a>
            <a href="/kailash-mansarovar-yatra" className="text-amber-200 hover:text-amber-100 transition-colors font-semibold">
              Kailash Mansarovar Yatra 2027–28
            </a>
            <a href="/muktinath-jomsom-yatra" className="text-slate-200 hover:text-amber-300 transition-colors font-semibold">
              Muktinath &amp; Jomsom Yatra
            </a>
            <a href="/jain-vegetarian-tours" className="text-slate-200 hover:text-amber-300 transition-colors font-semibold">
              Pure Veg &amp; Jain Tours
            </a>
            <a href="/pashupatinath-pokhara-tour" className="text-slate-200 hover:text-amber-300 transition-colors font-semibold">
              Pashupatinath &amp; Pokhara Tour
            </a>
            <a href="/guides/himalayan-trekking-teahouses-seasons-manaslu-everest-guide" className="text-emerald-300 hover:text-emerald-200 transition-colors font-semibold">
              Teahouses, Seasons &amp; Manaslu vs Everest Guide
            </a>
            <a href="/guides/post-trek-ayurveda-sound-healing-recovery" className="text-emerald-300 hover:text-emerald-200 transition-colors font-semibold">
              Post-Trek Ayurveda &amp; Sound Healing Guide
            </a>
          </div>
        </nav>

        <div className="mb-8 p-4 sm:p-5 rounded-xl bg-slate-900/70 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2
              id="footer-payment-heading"
              className="text-sm font-bold text-amber-400 tracking-wide"
            >
              We Accept for Payment
            </h2>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Secure international card payments and direct bank wire transfers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* MasterCard */}
            <div className="w-[88px] h-[52px] rounded-md bg-[#1a237e] border border-white/20 flex items-center justify-center p-1.5">
              <svg viewBox="0 0 80 48" className="w-full h-full" aria-hidden="true">
                <circle cx="29" cy="24" r="16" fill="#EB001B" />
                <circle cx="51" cy="24" r="16" fill="#F79E1B" fillOpacity="0.92" />
                <text
                  x="40"
                  y="27"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fontStyle="italic"
                  fontFamily="sans-serif"
                  fill="#ffffff"
                >
                  MasterCard
                </text>
              </svg>
              <span className="sr-only">MasterCard</span>
            </div>

            {/* VISA */}
            <div className="w-[88px] h-[52px] rounded-md bg-white border border-slate-300 flex items-center justify-center p-1.5">
              <svg viewBox="0 0 80 48" className="w-full h-full" aria-hidden="true">
                <polygon points="10,16 19,16 14,22" fill="#F79E1B" />
                <text
                  x="42"
                  y="32"
                  textAnchor="middle"
                  fontSize="21"
                  fontWeight="900"
                  fontStyle="italic"
                  fontFamily="sans-serif"
                  letterSpacing="0.5"
                  fill="#1A1F71"
                >
                  VISA
                </text>
              </svg>
              <span className="sr-only">VISA</span>
            </div>

            {/* Wire Transfer */}
            <div className="w-[88px] h-[52px] rounded-md bg-[#1976D2] border border-sky-300/30 flex items-center justify-center p-1.5">
              <svg viewBox="0 0 80 48" className="w-full h-full" aria-hidden="true">
                <text
                  x="10"
                  y="22"
                  fontSize="15"
                  fontWeight="800"
                  fontFamily="sans-serif"
                  fill="#ffffff"
                >
                  wire
                </text>
                <polygon points="48,14 55,18 48,22" fill="#bae6fd" />
                <polygon points="56,14 63,18 56,22" fill="#bae6fd" />
                <text
                  x="10"
                  y="36"
                  fontSize="13.5"
                  fontWeight="700"
                  fontFamily="sans-serif"
                  fill="#ffffff"
                >
                  transfer
                </text>
              </svg>
              <span className="sr-only">Wire Transfer</span>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-xl bg-slate-900/70 border border-white/10 text-[11px] text-slate-300 leading-relaxed mb-8">
          <span className="font-semibold text-white block mb-1">
            Clinical Governance &amp; Legal Notice:
          </span>
          Overseas Travel Assistance operates mountain trekking and expedition logistics as a licensed travel enterprise. Medical consultations, altitude screenings, and international patient procedures are coordinated under clinical arrangements with registered travel medicine practitioners and accredited Kathmandu hospital partners.
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 text-[11px] text-slate-300">
          <div className="space-y-0.5 text-center sm:text-left">
            <div>
              © {new Date().getFullYear()} Overseas Travel Assistance. All rights reserved.
            </div>
            <div className="text-amber-300 font-mono text-[10px]">
              Government of India Registration Certificate · Registration Number : 10ICYPM6628G1Z4
            </div>
            <div className="text-slate-200 font-medium text-[10px]">
              Official Email: overseastourandtravels70@gmail.com
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-slate-300 text-xs">
            <span className="text-emerald-300 font-medium flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Verified Government of India Enterprise
            </span>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <a
              href="/"
              className="text-slate-200 hover:text-amber-300 transition-colors font-semibold"
            >
              Home
            </a>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <a
              href="/nepal-travel-checklist"
              className="text-amber-300 hover:text-amber-200 transition-colors font-semibold"
            >
              Travel Checklist
            </a>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <a
              href="/guides"
              className="text-slate-200 hover:text-amber-300 transition-colors font-semibold"
            >
              Field Guides
            </a>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <a
              href="/about"
              className="text-slate-200 hover:text-amber-300 transition-colors font-semibold"
            >
              About Us
            </a>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <a
              href="/contact"
              className="text-slate-200 hover:text-amber-300 transition-colors font-semibold"
            >
              Contact
            </a>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <a
              href="/privacy-policy"
              className="text-slate-200 hover:text-amber-300 transition-colors font-semibold"
            >
              Privacy Policy
            </a>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <a
              href="/terms"
              className="text-slate-200 hover:text-amber-300 transition-colors font-semibold"
            >
              Terms &amp; Legal
            </a>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <a
              href="/sitemap.html"
              className="text-slate-200 hover:text-amber-300 transition-colors font-semibold"
            >
              HTML Sitemap
            </a>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <a
              href="/sitemap.xml"
              className="text-slate-200 hover:text-amber-300 transition-colors font-semibold"
            >
              XML Sitemap
            </a>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <a
              href="/llms.txt"
              className="text-slate-200 hover:text-amber-300 transition-colors font-semibold"
            >
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
