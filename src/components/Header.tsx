import React, { useState, useEffect } from 'react';
import { Logo } from './Logo.tsx';
import { ArrowUpRight, Lock, Menu, MessageCircle, X } from 'lucide-react';

interface HeaderProps {
  onOpenInquiry: (subject?: string) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenAdmin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenInquiry,
  onNavigateSection,
  onOpenAdmin,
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

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNav = (sectionId: string) => {
    onNavigateSection(sectionId);
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'treks', label: 'Expeditions' },
    { id: 'kailash-mansarovar', label: 'Kailash Yatra' },
    { id: 'indian-tourists', label: 'Indian Tours' },
    { id: 'price-list', label: 'Tariffs' },
    { id: 'blog', label: 'Journal' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,padding] duration-200 ease-out ${
        scrolled
          ? 'bg-white border-b border-slate-200 py-3'
          : 'bg-white/95 border-b border-slate-200/70 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            if (window.location.pathname === '/') {
              e.preventDefault();
              handleNav('hero');
            }
          }}
          className="text-left rounded-lg cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Logo size="sm" lightText={false} />
          <span className="sr-only"> — Home</span>
        </a>

        {/* Zone 2: Single-line Primary Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8 text-[13px] font-semibold text-slate-800">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="agency-underline whitespace-nowrap shrink-0 py-1.5 hover:text-rose-700 transition-colors duration-150 cursor-pointer"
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
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] bg-slate-950 hover:bg-rose-700 text-white rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Plan Journey</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden min-w-[44px] min-h-[44px] p-2.5 rounded-lg text-slate-900 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuOpen ? 'mobile-nav-drawer' : undefined}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-white border-t border-slate-200 px-6 py-6 space-y-5 shadow-xl"
        >
          <div className="space-y-1 text-sm font-semibold text-slate-800">
            {[
              { id: 'kailash-mansarovar', label: '01. Kailash Mansarovar Yatra' },
              { id: 'indian-tourists', label: '02. Special Indian Packages' },
              { id: 'treks', label: '03. Himalayan Mountain Treks' },
              { id: 'price-list', label: '04. Official Tariff Catalog' },
              { id: 'medical', label: '05. Safety & Altitude Care' },
              { id: 'wellness', label: '06. Himalayan Wellness Retreats' },
              { id: 'medical-tourism', label: '07. Clinical Care in Kathmandu' },
              { id: 'blog', label: '08. Field Journal & Blog' },
              { id: 'contact', label: '09. Operations Desk & Contact' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="w-full text-left py-2.5 px-2 border-b border-slate-100 hover:text-rose-700 transition-colors cursor-pointer flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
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
              className="py-3 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          {onOpenAdmin && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-2.5 px-3 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-800 font-semibold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-slate-700" aria-hidden="true" />
              <span>Admin Login &amp; Password</span>
            </button>
          )}
        </nav>
      )}
    </header>
  );
};
