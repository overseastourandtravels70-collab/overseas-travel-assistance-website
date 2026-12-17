import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Currency, Trek } from './types.ts';
import { currencies } from './data/currencies.ts';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { Accreditations } from './components/Accreditations.tsx';
import { ScrollProgressBar } from './components/Reveal.tsx';
import {
  captureAttribution,
  loadUserPreferences,
  saveUserPreferences,
} from './utils/attribution.ts';
import { registerWebMcpTools } from './utils/webmcp.ts';

const KailashYatra = lazy(() =>
  import('./components/KailashYatra.tsx').then((m) => ({ default: m.KailashYatra }))
);
const IndianPackages = lazy(() =>
  import('./components/IndianPackages.tsx').then((m) => ({ default: m.IndianPackages }))
);
const FourPillars = lazy(() =>
  import('./components/FourPillars.tsx').then((m) => ({ default: m.FourPillars }))
);
const PatientJourney = lazy(() =>
  import('./components/PatientJourney.tsx').then((m) => ({ default: m.PatientJourney }))
);
const PriceCatalog = lazy(() =>
  import('./components/PriceCatalog.tsx').then((m) => ({ default: m.PriceCatalog }))
);
const TrekCatalog = lazy(() =>
  import('./components/TrekCatalog.tsx').then((m) => ({ default: m.TrekCatalog }))
);
const SafetyStandards = lazy(() =>
  import('./components/SafetyStandards.tsx').then((m) => ({ default: m.SafetyStandards }))
);
const WellnessRetreats = lazy(() =>
  import('./components/WellnessRetreats.tsx').then((m) => ({ default: m.WellnessRetreats }))
);
const MedicalFacilitation = lazy(() =>
  import('./components/MedicalFacilitation.tsx').then((m) => ({ default: m.MedicalFacilitation }))
);
const Roadmap = lazy(() =>
  import('./components/Roadmap.tsx').then((m) => ({ default: m.Roadmap }))
);
const Testimonials = lazy(() =>
  import('./components/Testimonials.tsx').then((m) => ({ default: m.Testimonials }))
);
const VisualGallery = lazy(() =>
  import('./components/VisualGallery.tsx').then((m) => ({ default: m.VisualGallery }))
);
const BlogSection = lazy(() =>
  import('./components/BlogSection.tsx').then((m) => ({ default: m.BlogSection }))
);
const ContactDesk = lazy(() =>
  import('./components/ContactDesk.tsx').then((m) => ({ default: m.ContactDesk }))
);
const Footer = lazy(() =>
  import('./components/Footer.tsx').then((m) => ({ default: m.Footer }))
);
const WhatsAppWidget = lazy(() =>
  import('./components/WhatsAppWidget.tsx').then((m) => ({ default: m.WhatsAppWidget }))
);
const TrekModal = lazy(() =>
  import('./components/TrekModal.tsx').then((m) => ({ default: m.TrekModal }))
);
const InquiryModal = lazy(() =>
  import('./components/InquiryModal.tsx').then((m) => ({ default: m.InquiryModal }))
);

export default function App() {
  const savedPrefs = loadUserPreferences();
  const initialCurrency =
    currencies.find((c) => c.code === savedPrefs.currencyCode) || currencies[0];

  const [currentCurrency, setCurrentCurrency] = useState<Currency>(initialCurrency);
  const [selectedTrek, setSelectedTrek] = useState<Trek | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);
  const [inquirySubject, setInquirySubject] = useState<string>('');
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<string>(
    savedPrefs.region || 'all'
  );
  const [selectedDifficultyFilter, setSelectedDifficultyFilter] = useState<string>(
    savedPrefs.difficulty || 'all'
  );
  const [selectedDurationFilter, setSelectedDurationFilter] = useState<string>(
    savedPrefs.duration || 'all'
  );

  useEffect(() => {
    captureAttribution();
    const cleanupWebMcp = registerWebMcpTools({
      onSelectSection: (sectionId) => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
      onSelectCurrency: (currencyCode) => {
        const matched = currencies.find((c) => c.code === currencyCode);
        if (matched) {
          setCurrentCurrency(matched);
          saveUserPreferences({ currencyCode: matched.code });
        }
      },
      onFilterTreks: (region, difficulty, duration) => {
        setSelectedRegionFilter(region);
        setSelectedDifficultyFilter(difficulty);
        setSelectedDurationFilter(duration);
        saveUserPreferences({ region, difficulty, duration });
      },
      onOpenInquiry: (subject) => {
        setInquirySubject(subject || 'General Expedition Inquiry');
        setIsInquiryOpen(true);
      },
    });
    return cleanupWebMcp;
  }, []);

  const handleCurrencyChange = (currency: Currency) => {
    setCurrentCurrency(currency);
    saveUserPreferences({ currencyCode: currency.code });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearch = (region: string, difficulty: string, duration: string) => {
    setSelectedRegionFilter(region);
    setSelectedDifficultyFilter(difficulty);
    setSelectedDurationFilter(duration);
    saveUserPreferences({ region, difficulty, duration });
  };

  const openInquiry = (subject: string = 'General Expedition Inquiry') => {
    setInquirySubject(subject);
    setIsInquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-rose-600 selection:text-white">
      <ScrollProgressBar />

      <Header
        onOpenInquiry={openInquiry}
        onNavigateSection={scrollToSection}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 bg-white outline-none">
        <Hero
          currentCurrency={currentCurrency}
          onCurrencyChange={handleCurrencyChange}
          onSearch={handleSearch}
          onOpenInquiry={openInquiry}
          onNavigateSection={scrollToSection}
        />

        <Suspense fallback={<div className="min-h-screen bg-[#09101d]" aria-hidden="true" />}>
          <KailashYatra currentCurrency={currentCurrency} onOpenInquiry={openInquiry} />

          <Accreditations />

          <IndianPackages onOpenInquiry={openInquiry} />

          <FourPillars
            onSelectPillar={(pillar) => {
              if (pillar === 'trekking') scrollToSection('treks');
              else if (pillar === 'medical') scrollToSection('medical');
              else if (pillar === 'wellness') scrollToSection('wellness');
              else if (pillar === 'tourism') scrollToSection('medical-tourism');
            }}
            onOpenInquiry={openInquiry}
          />

          <PatientJourney onOpenInquiry={openInquiry} />

          <PriceCatalog
            currentCurrency={currentCurrency}
            onCurrencyChange={handleCurrencyChange}
            onOpenInquiry={openInquiry}
          />

          <TrekCatalog
            currentCurrency={currentCurrency}
            selectedRegionFilter={selectedRegionFilter}
            selectedDifficultyFilter={selectedDifficultyFilter}
            selectedDurationFilter={selectedDurationFilter}
            onSelectTrek={(trek) => setSelectedTrek(trek)}
            onOpenInquiry={openInquiry}
          />

          <SafetyStandards onOpenInquiry={openInquiry} />

          <WellnessRetreats currentCurrency={currentCurrency} onOpenInquiry={openInquiry} />

          <MedicalFacilitation onOpenInquiry={openInquiry} />

          <Roadmap />

          <Testimonials />

          <VisualGallery />

          <BlogSection onOpenInquiry={openInquiry} />

          <ContactDesk initialSubject={inquirySubject} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer
          onNavigateSection={scrollToSection}
          onOpenInquiry={openInquiry}
        />
      </Suspense>

      <Suspense fallback={null}>
        {selectedTrek && (
          <TrekModal
            trek={selectedTrek}
            currency={currentCurrency}
            onClose={() => setSelectedTrek(null)}
            onBookInquiry={(trek) => {
              setSelectedTrek(null);
              openInquiry(`Booking Request for: ${trek.title}`);
            }}
          />
        )}

        {isInquiryOpen && (
          <InquiryModal
            isOpen={isInquiryOpen}
            initialSubject={inquirySubject}
            onClose={() => setIsInquiryOpen(false)}
          />
        )}

        <WhatsAppWidget />
      </Suspense>
    </div>
  );
}
