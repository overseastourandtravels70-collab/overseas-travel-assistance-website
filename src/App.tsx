import React, { useState } from 'react';
import { Currency, Trek } from './types.ts';
import { currencies } from './data/currencies.ts';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { Accreditations } from './components/Accreditations.tsx';
import { KailashYatra } from './components/KailashYatra.tsx';
import { IndianPackages } from './components/IndianPackages.tsx';
import { FourPillars } from './components/FourPillars.tsx';
import { PatientJourney } from './components/PatientJourney.tsx';
import { PriceCatalog } from './components/PriceCatalog.tsx';
import { TrekCatalog } from './components/TrekCatalog.tsx';
import { SafetyStandards } from './components/SafetyStandards.tsx';
import { WellnessRetreats } from './components/WellnessRetreats.tsx';
import { MedicalFacilitation } from './components/MedicalFacilitation.tsx';
import { Roadmap } from './components/Roadmap.tsx';
import { Testimonials } from './components/Testimonials.tsx';
import { VisualGallery } from './components/VisualGallery.tsx';
import { ContactDesk } from './components/ContactDesk.tsx';
import { Footer } from './components/Footer.tsx';
import { TrekModal } from './components/TrekModal.tsx';
import { InquiryModal } from './components/InquiryModal.tsx';
import { WhatsAppWidget } from './components/WhatsAppWidget.tsx';
import { ScrollProgressBar } from './components/Reveal.tsx';

export default function App() {
  const [currentCurrency, setCurrentCurrency] = useState<Currency>(currencies[0]);
  const [selectedTrek, setSelectedTrek] = useState<Trek | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);
  const [inquirySubject, setInquirySubject] = useState<string>('');
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<string>('all');
  const [selectedDifficultyFilter, setSelectedDifficultyFilter] = useState<string>('all');
  const [selectedDurationFilter, setSelectedDurationFilter] = useState<string>('all');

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

      <main id="main-content" className="flex-1 bg-white">
        <Hero
          currentCurrency={currentCurrency}
          onCurrencyChange={setCurrentCurrency}
          onSearch={handleSearch}
          onOpenInquiry={openInquiry}
          onNavigateSection={scrollToSection}
        />

        <div id="why-choose-us">
          <Accreditations />
        </div>

        <KailashYatra currentCurrency={currentCurrency} onOpenInquiry={openInquiry} />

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
          onCurrencyChange={setCurrentCurrency}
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

        <ContactDesk initialSubject={inquirySubject} />
      </main>

      <Footer onNavigateSection={scrollToSection} onOpenInquiry={openInquiry} />

      <TrekModal
        trek={selectedTrek}
        currency={currentCurrency}
        onClose={() => setSelectedTrek(null)}
        onBookInquiry={(trek) => {
          setSelectedTrek(null);
          openInquiry(`Booking Request for: ${trek.title}`);
        }}
      />

      <InquiryModal
        isOpen={isInquiryOpen}
        initialSubject={inquirySubject}
        onClose={() => setIsInquiryOpen(false)}
      />

      <WhatsAppWidget />
    </div>
  );
}
