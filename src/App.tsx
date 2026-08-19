import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { EmergencySection } from './components/EmergencySection';
import { PricingSection } from './components/PricingSection';
import { HowItWorks } from './components/HowItWorks';
import { TrustSection } from './components/TrustSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

import { BookingModal } from './components/BookingModal';
import { TrackBookingModal } from './components/TrackBookingModal';
import { BecomeAProModal } from './components/BecomeAProModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ReviewModal } from './components/ReviewModal';
import { LegalModal } from './components/LegalModal';
import { AdminDashboard } from './components/AdminDashboard';
import { BecomeAProPage } from './components/BecomeAProPage';
import { ToastContainer } from './components/ToastContainer';

const MainContent: React.FC = () => {
  const { isAdminOpen, isBecomeProPageOpen } = useApp();

  if (isAdminOpen) {
    return (
      <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-teal-500 selection:text-white">
        <ToastContainer />
        <AdminDashboard />
      </div>
    );
  }

  if (isBecomeProPageOpen) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
        <ToastContainer />
        <BecomeAProPage />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-teal-600 selection:text-white flex flex-col">
      {/* Toast Notifications */}
      <ToastContainer />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Page Sections */}
      <main className="flex-grow">
        <Hero />
        <ServicesSection />
        <EmergencySection />
        <PricingSection />
        <HowItWorks />
        <TrustSection />
        <ReviewsSection />
        <ServiceAreaSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Floating WhatsApp Widget */}
      <FloatingWhatsApp />

      {/* Interactive Modals */}
      <BookingModal />
      <TrackBookingModal />
      <BecomeAProModal />
      <ServiceDetailModal />
      <ReviewModal />
      <LegalModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
