'use client';

import React, { useState } from 'react';
import { SchoolProvider, useSchool } from '@/context/SchoolContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingControls } from '@/components/FloatingControls';
import { AdmissionModal } from '@/components/AdmissionModal';

// Views
import { HomeView } from '@/components/views/HomeView';
import { AboutView } from '@/components/views/AboutView';
import { ChairmanView } from '@/components/views/ChairmanView';
import { PrincipalView } from '@/components/views/PrincipalView';
import { AcademicsView } from '@/components/views/AcademicsView';
import { AdmissionView } from '@/components/views/AdmissionView';
import { FacilitiesView } from '@/components/views/FacilitiesView';
import { GalleryView } from '@/components/views/GalleryView';
import { EventsView } from '@/components/views/EventsView';
import { NewsView } from '@/components/views/NewsView';
import { CareerView } from '@/components/views/CareerView';
import { DisclosureView } from '@/components/views/DisclosureView';
import { DownloadsView } from '@/components/views/DownloadsView';
import { ContactView } from '@/components/views/ContactView';
import { AdminView } from '@/components/views/AdminView';

function MainAppContent() {
  const { activeTab } = useSchool();
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView onOpenEnquiryModal={() => setIsEnquiryModalOpen(true)} />;
      case 'about':
        return <AboutView />;
      case 'chairman':
        return <ChairmanView />;
      case 'principal':
        return <PrincipalView />;
      case 'academics':
        return <AcademicsView />;
      case 'admission':
        return <AdmissionView onOpenEnquiryModal={() => setIsEnquiryModalOpen(true)} />;
      case 'facilities':
        return <FacilitiesView />;
      case 'gallery':
        return <GalleryView />;
      case 'events':
        return <EventsView />;
      case 'news':
        return <NewsView />;
      case 'career':
        return <CareerView />;
      case 'disclosure':
        return <DisclosureView />;
      case 'downloads':
        return <DownloadsView />;
      case 'contact':
        return <ContactView />;
      case 'admin':
        return <AdminView />;
      default:
        return <HomeView onOpenEnquiryModal={() => setIsEnquiryModalOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D2A26] flex flex-col justify-between selection:bg-[#D4AF37] selection:text-[#0A1629] font-sans antialiased">
      <div>
        {/* Sticky Header with Ticker & Navigation */}
        <Header onOpenEnquiryModal={() => setIsEnquiryModalOpen(true)} />

        {/* Dynamic Page Content */}
        <main className="w-full">
          {renderActiveView()}
        </main>
      </div>

      {/* Multi-column Footer */}
      <Footer />

      {/* Floating Action Buttons (WhatsApp, Quick Call, Back to top) */}
      <FloatingControls onOpenEnquiryModal={() => setIsEnquiryModalOpen(true)} />

      {/* Quick Admission Enquiry Popup Modal */}
      <AdmissionModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
      />
    </div>
  );
}

export default function Page() {
  return (
    <SchoolProvider>
      <MainAppContent />
    </SchoolProvider>
  );
}
