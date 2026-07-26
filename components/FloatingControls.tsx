'use client';

import React, { useState, useEffect } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { Phone, MessageCircle, ArrowUp, Sparkles } from 'lucide-react';

export const FloatingControls: React.FC<{ onOpenEnquiryModal: () => void }> = ({ onOpenEnquiryModal }) => {
  const { schoolInfo } = useSchool();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${schoolInfo.whatsappNumber}?text=${encodeURIComponent(
    'Hello Golden Future Public School Admin, I am interested in admission details for session 2026-27.'
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 no-print">
      {/* 1. Floating Quick Admission Enquiry Trigger Button */}
      <button
        onClick={onOpenEnquiryModal}
        className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 border-2 border-[#FDFBF7] ring-4 ring-[#D4AF37]/20"
        title="Quick Admission Enquiry"
      >
        <Sparkles className="w-4 h-4 animate-spin text-[#0A1629]" />
        <span className="text-xs uppercase tracking-wider font-extrabold hidden sm:inline">Admissions Open 2026-27</span>
        <span className="text-xs font-extrabold sm:hidden">Enquire</span>
      </button>

      {/* 2. Direct Call Button */}
      <a
        href={`tel:${schoolInfo.phonePrimary}`}
        className="w-11 h-11 bg-[#1A2E4C] hover:bg-[#0A1629] text-[#FDFBF7] rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 border-2 border-[#FDFBF7]"
        title="Call School Office"
      >
        <Phone className="w-5 h-5 text-[#D4AF37]" />
      </a>

      {/* 3. WhatsApp Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="w-12 h-12 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-110 border-2 border-[#FDFBF7] animate-bounce"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white stroke-emerald-600" />
      </a>

      {/* 4. Back To Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="w-10 h-10 bg-[#0A1629] hover:bg-[#1A2E4C] text-[#D4AF37] rounded-full flex items-center justify-center shadow-lg transition-opacity border border-[#2A4368]"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};
