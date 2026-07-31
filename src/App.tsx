import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { VenueExplorer } from './components/VenueExplorer';
import { ServicesOverview } from './components/ServicesOverview';
import { DecorFloorPlanner } from './components/DecorFloorPlanner';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';
import { BudgetCalculatorModal } from './components/BudgetCalculatorModal';
import { GeminiConciergeModal } from './components/GeminiConciergeModal';
import { WebGLCanvas } from './components/WebGLCanvas';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';

export default function App() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);

  const [presetVenue, setPresetVenue] = useState<string>('');
  const [presetBudget, setPresetBudget] = useState<string>('');
  const [presetNotes, setPresetNotes] = useState<string>('');

  const handleOpenInquiry = (venue?: string, budget?: string, notes?: string) => {
    if (venue) setPresetVenue(venue);
    if (budget) setPresetBudget(budget);
    if (notes) setPresetNotes(notes);
    setIsInquiryOpen(true);
  };

  const handleOpenCalculatorWithVenue = (venueName: string, capacity: number) => {
    setPresetVenue(venueName);
    setIsCalculatorOpen(true);
  };

  const handleApplyBudgetToInquiry = (usdBudget: string) => {
    setPresetBudget(usdBudget);
    setIsInquiryOpen(true);
  };

  const handleOpenFloorplanner = () => {
    const floorplanSection = document.getElementById('floorplan');
    if (floorplanSection) {
      floorplanSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080B0E] text-slate-100 flex flex-col font-sans selection:bg-[#D4AF37] selection:text-black relative">
      {/* 3D WebGL Background Canvas */}
      <WebGLCanvas />

      {/* Awwwards Luxury Custom Gold Cursor */}
      <CustomCursor />

      {/* Vertical Scroll Progress Bar & Indicators */}
      <ScrollProgress />

      {/* Top Fixed Navigation */}
      <Navbar
        onOpenInquiry={() => handleOpenInquiry()}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenConcierge={() => setIsConciergeOpen(true)}
      />

      {/* Main Page Layout */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenInquiry={() => handleOpenInquiry()}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
          onOpenConcierge={() => setIsConciergeOpen(true)}
        />

        {/* Portfolio Showcase */}
        <PortfolioShowcase
          onOpenInquiry={(vName) => handleOpenInquiry(vName)}
        />

        {/* Venue Explorer */}
        <VenueExplorer
          onSelectVenueForInquiry={(vName) => handleOpenInquiry(vName)}
          onOpenCalculator={(vName, cap) => handleOpenCalculatorWithVenue(vName, cap)}
        />

        {/* Services Overview */}
        <ServicesOverview
          onOpenInquiry={() => handleOpenInquiry()}
          onOpenFloorplanner={handleOpenFloorplanner}
        />

        {/* 3D Visual Decor & Seating Planner */}
        <DecorFloorPlanner
          onOpenInquiryWithLayout={(summary) => handleOpenInquiry(undefined, undefined, summary)}
        />

        {/* Testimonials */}
        <Testimonials />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        presetVenue={presetVenue}
        presetBudget={presetBudget}
        presetNotes={presetNotes}
      />

      <BudgetCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        onApplyBudgetToInquiry={handleApplyBudgetToInquiry}
        initialVenue={presetVenue}
      />

      <GeminiConciergeModal
        isOpen={isConciergeOpen}
        onClose={() => setIsConciergeOpen(false)}
        onOpenInquiry={(notes) => handleOpenInquiry(undefined, undefined, notes)}
      />
    </div>
  );
}
