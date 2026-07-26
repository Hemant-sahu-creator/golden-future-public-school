'use client';

import React from 'react';
import { useSchool } from '@/context/SchoolContext';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Facebook,
  Youtube,
  Instagram,
  Heart
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { schoolInfo, setActiveTab } = useSchool();

  const handleNav = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A1629] text-[#E8E2D5] pt-16 pb-8 border-t border-[#1A2E4C]">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Column 1: School Brand & Identity */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNav('home')}>
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F7EFD2] p-0.5 flex-shrink-0">
              <div className="w-full h-full bg-[#1A2E4C] rounded-full flex flex-col items-center justify-center text-[#D4AF37]">
                <GraduationCap className="w-6 h-6" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif text-[#FDFBF7] tracking-wide uppercase">
                Golden Future
              </h3>
              <p className="text-[11px] text-[#D4AF37] font-semibold tracking-wider">PUBLIC SCHOOL NOIDA</p>
            </div>
          </div>

          <p className="text-xs text-[#B0A898] leading-relaxed">
            {schoolInfo.tagline}. Committed to academic excellence, digital computer literacy, character formation, and holistic personality development.
          </p>

          <div className="p-3 bg-[#1A2E4C]/60 rounded-lg border border-[#2A4368] text-xs space-y-1">
            <div className="flex items-center gap-2 text-[#D4AF37] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Affiliation Details</span>
            </div>
            <p className="text-[11px] text-[#E8E2D5]">Recognised Govt. & CBSE Pattern English Medium School</p>
            <p className="text-[11px] text-[#E8E2D5]">Computer Center: Rajiv Gandhi Computer Saksharta Mission</p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a href={schoolInfo.facebookUrl} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-[#1A2E4C] hover:bg-[#D4AF37] hover:text-[#0A1629] flex items-center justify-center text-[#E8E2D5] transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href={schoolInfo.youtubeUrl} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-[#1A2E4C] hover:bg-[#D4AF37] hover:text-[#0A1629] flex items-center justify-center text-[#E8E2D5] transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href={schoolInfo.instagramUrl} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-[#1A2E4C] hover:bg-[#D4AF37] hover:text-[#0A1629] flex items-center justify-center text-[#E8E2D5] transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-sm font-bold text-[#FDFBF7] uppercase tracking-wider mb-4 border-b border-[#D4AF37]/40 pb-2 inline-block">
            Quick Navigation
          </h4>
          <ul className="space-y-2 text-xs">
            {[
              { id: 'about', label: 'About School' },
              { id: 'chairman', label: "Chairman's Message" },
              { id: 'principal', label: "Principal's Message" },
              { id: 'academics', label: 'Academic Curriculum' },
              { id: 'admission', label: 'Admission Process & Fees' },
              { id: 'facilities', label: 'Campus Facilities' },
              { id: 'career', label: 'Career & Job Vacancies' },
              { id: 'disclosure', label: 'Mandatory Public Disclosure' },
            ].map(link => (
              <li key={link.id}>
                <button
                  onClick={() => handleNav(link.id)}
                  className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors text-[#B0A898] hover:translate-x-1 transform duration-150"
                >
                  <ChevronRight className="w-3 h-3 text-[#D4AF37]" />
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Portals & Downloads */}
        <div>
          <h4 className="text-sm font-bold text-[#FDFBF7] uppercase tracking-wider mb-4 border-b border-[#D4AF37]/40 pb-2 inline-block">
            Resources & Downloads
          </h4>
          <ul className="space-y-2 text-xs">
            {[
              { id: 'downloads', label: 'School Prospectus 2026-27' },
              { id: 'downloads', label: 'Class Syllabus & Datesheet' },
              { id: 'downloads', label: 'Admission Application Form' },
              { id: 'news', label: 'Latest Circulars & Notices' },
              { id: 'events', label: 'Annual Sports & Events' },
              { id: 'gallery', label: 'Photo & Video Gallery' },
              { id: 'contact', label: 'School Location & Route' },
              { id: 'admin', label: 'Staff CMS Admin Portal' },
            ].map((link, idx) => (
              <li key={idx}>
                <button
                  onClick={() => handleNav(link.id)}
                  className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors text-[#B0A898] hover:translate-x-1 transform duration-150"
                >
                  <ChevronRight className="w-3 h-3 text-[#D4AF37]" />
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact & Location */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-[#FDFBF7] uppercase tracking-wider mb-4 border-b border-[#D4AF37]/40 pb-2 inline-block">
            School Address
          </h4>
          
          <div className="space-y-2 text-xs text-[#B0A898]">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                {schoolInfo.address}, {schoolInfo.city}, {schoolInfo.state} - {schoolInfo.pincode}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <div className="flex flex-col">
                <a href={`tel:${schoolInfo.phonePrimary}`} className="hover:text-[#D4AF37]">{schoolInfo.phonePrimary}</a>
                <a href={`tel:${schoolInfo.phoneSecondary}`} className="hover:text-[#D4AF37]">{schoolInfo.phoneSecondary}</a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href={`mailto:${schoolInfo.email}`} className="hover:text-[#D4AF37]">{schoolInfo.email}</a>
            </div>

            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>{schoolInfo.officeTimings}</span>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="https://maps.google.com/?q=Golden+Future+Public+School+Aghapur+Sector+41+Noida"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs bg-[#1A2E4C] hover:bg-[#2A4368] text-[#D4AF37] font-semibold px-3 py-1.5 rounded border border-[#D4AF37]/30 transition-colors"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Bar & Copyright */}
      <div className="max-w-7xl mx-auto px-4 pt-10 mt-10 border-t border-[#1A2E4C] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#8C8476]">
        <p>© {new Date().getFullYear()} Golden Future Public School, Noida. All Rights Reserved.</p>
        
        <div className="flex flex-wrap items-center gap-4">
          <button onClick={() => handleNav('disclosure')} className="hover:text-[#E8E2D5]">Mandatory Disclosure</button>
          <span>•</span>
          <button onClick={() => handleNav('contact')} className="hover:text-[#E8E2D5]">Privacy Policy</button>
          <span>•</span>
          <button onClick={() => handleNav('admin')} className="hover:text-[#E8E2D5]">Admin Login</button>
        </div>

        <p className="flex items-center gap-1">
          Designed with <Heart className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37] inline" /> for Excellence in Education
        </p>
      </div>
    </footer>
  );
};
