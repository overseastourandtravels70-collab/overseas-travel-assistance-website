import React, { useState, useEffect } from 'react';
import { Logo } from './Logo.tsx';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';

interface HeaderProps {
  onOpenInquiry: (subject?: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenInquiry,
  onNavigateSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (sectionId: string) => {
    onNavigateSection(sectionId);
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'treks', label: 'Expeditions' },
    { id: 'kailash-mansarovar', label: 'Kailash Yatra' },
    { id: 'indian-tourists', label: 'Indian Tours' },
    { id: 'medical', label: 'Safety & Medical' },
    { id: 'price-list', label: 'Tariffs' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,padding] duration-200 ease-out ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 py-3'
          : 'bg-white/90 backdrop-blur-md border-b border-slate-200/70 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('hero')}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-lg cursor-pointer shrink-0 whitespace-nowrap"
          aria-label="Overseas Travel Assistance Home"
        >
          <Logo size="sm" lightText={false} />
        </button>

        {/* Zone 2: Single-line Primary Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8 text-[13px] font-semibold text-slate-700">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="agency-underline whitespace-nowrap py-1 hover:text-slate-950 transition-colors duration-150 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry('General Expedition Inquiry')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] bg-slate-950 hover:bg-rose-600 text-white rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <span>Plan Journey</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-800 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-6 space-y-5 shadow-xl">
          <div className="space-y-1 text-sm font-semibold text-slate-800">
            {[
              { id: 'kailash-mansarovar', label: '01 / Kailash Mansarovar Yatra' },
              { id: 'indian-tourists', label: '02 / Special Indian Packages' },
              { id: 'treks', label: '03 / Himalayan Mountain Treks' },
              { id: 'price-list', label: '04 / Official Tariff Catalog' },
              { id: 'medical', label: '05 / Safety & Altitude Care' },
              { id: 'wellness', label: '06 / Himalayan Wellness Retreats' },
              { id: 'medical-tourism', label: '07 / Clinical Care in Kathmandu' },
              { id: 'contact', label: '08 / Operations Desk & Contact' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="w-full text-left py-2.5 px-2 border-b border-slate-100 hover:text-rose-600 transition-colors cursor-pointer flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            ))}
          </div>

          <div className="pt-2 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry('General Expedition Inquiry');
              }}
              className="py-3 px-4 rounded-lg bg-slate-950 text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              Plan Journey
            </button>
            <a
              href="https://wa.me/9157655752?text=Hello%20Overseas%20Travel%20Assistance,%20I%20am%20chatting%20from%20mobile."
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 rounded-lg bg-emerald-600 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
