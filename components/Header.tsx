'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import {
  Phone,
  Mail,
  Clock,
  GraduationCap,
  Menu,
  X,
  ChevronDown,
  Lock,
  Search,
  BellRing,
  Award,
  BookOpen
} from 'lucide-react';

export const Header: React.FC<{ onOpenEnquiryModal: () => void }> = ({ onOpenEnquiryModal }) => {
  const { schoolInfo, news, activeTab, setActiveTab, isAdminLoggedIn } = useSchool();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navItems = [
    { id: 'home', label: 'Home' },
    {
      id: 'about-group',
      label: 'About Us',
      dropdown: [
        { id: 'about', label: 'About School' },
        { id: 'chairman', label: "Chairman's Message" },
        { id: 'principal', label: "Principal's Message" },
      ]
    },
    { id: 'academics', label: 'Academics' },
    { id: 'admission', label: 'Admission' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'events', label: 'Programmes & Events' },
    { id: 'news', label: 'News & Notices' },
    { id: 'career', label: 'Career' },
    { id: 'disclosure', label: 'Mandatory Disclosure' },
    { id: 'downloads', label: 'Downloads' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveTab('news');
    }
  };

  const urgentNews = news.filter(n => n.isImportant)[0] || news[0];

  return (
    <header className="w-full relative z-40 shadow-sm border-b border-[#E8E2D5]">
      {/* 1. Emergency Announcement / Admission Ticker Bar */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] text-xs font-medium py-1.5 px-4 flex items-center overflow-hidden border-b border-[#2A4368]">
        <div className="flex items-center gap-2 bg-[#D4AF37] text-[#0A1629] px-2.5 py-0.5 rounded font-bold uppercase tracking-wider shrink-0 text-[10px]">
          <BellRing className="w-3 h-3 animate-bounce" />
          Notice
        </div>
        <div className="overflow-hidden whitespace-nowrap w-full ml-3">
          <div className="animate-marquee cursor-pointer hover:underline text-[#FDFBF7]" onClick={() => handleNavClick('news')}>
            <span>🌟 ADMISSIONS OPEN 2026-2027 FOR NURSERY TO CLASS X — ENQUIRE TODAY FOR SPECIAL SCHOLARSHIPS! &nbsp;&nbsp; | &nbsp;&nbsp; </span>
            {urgentNews && (
              <span>📢 LATEST: {urgentNews.title} ({urgentNews.date}) &nbsp;&nbsp; | &nbsp;&nbsp; </span>
            )}
            <span>🏆 GOVT. RECOGNISED & CBSE PATTERN ENGLISH MEDIUM SCHOOL — SECTOR 41 NOIDA &nbsp;&nbsp; | &nbsp;&nbsp; </span>
            <span>💻 RAJIV GANDHI COMPUTER SAKSHARTA MISSION CERTIFICATIONS AVAILABLE</span>
          </div>
        </div>
      </div>

      {/* 2. Top Utility Contact Bar */}
      <div className="bg-[#0A1629] text-[#E8E2D5] text-xs py-2 px-4 border-b border-[#1A2E4C]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <a href={`tel:${schoolInfo.phonePrimary}`} className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{schoolInfo.phonePrimary}</span>
            </a>
            <a href={`mailto:${schoolInfo.email}`} className="hidden sm:flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{schoolInfo.email}</span>
            </a>
            <div className="hidden lg:flex items-center gap-1.5 text-[#B0A898]">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{schoolInfo.officeTimings}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1 bg-[#1A2E4C] text-[#F7EFD2] px-2.5 py-0.5 rounded-full text-[11px] border border-[#D4AF37]/30">
              <Award className="w-3 h-3 text-[#D4AF37]" />
              <span>Recognised Govt. & CBSE Pattern</span>
            </div>

            <button
              onClick={onOpenEnquiryModal}
              className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-3 py-1 rounded text-xs transition-transform active:scale-95 shadow-sm"
            >
              Enquire Now
            </button>

            <button
              onClick={() => handleNavClick('admin')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs transition-colors ${
                isAdminLoggedIn
                  ? 'bg-emerald-700 text-white font-medium'
                  : 'bg-[#1A2E4C] hover:bg-[#2A4368] text-[#E8E2D5]'
              }`}
            >
              <Lock className="w-3 h-3 text-[#D4AF37]" />
              <span>{isAdminLoggedIn ? 'Admin Panel' : 'Staff Login'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Brand & Crest Banner */}
      <div className="bg-[#FDFBF7] py-3.5 px-4 border-b border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo & School Title */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-tr from-[#1A2E4C] via-[#2A4368] to-[#D4AF37] p-0.5 shadow-md flex-shrink-0 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0A1629] rounded-full flex flex-col items-center justify-center text-[#D4AF37] border border-[#D4AF37]/30">
                <GraduationCap className="w-6 h-6 md:w-7 md:h-7" />
                <span className="text-[8px] font-bold text-[#D4AF37] tracking-tighter">GFPS</span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-extrabold text-[#1A2E4C] tracking-tight font-serif uppercase group-hover:text-[#D4AF37] transition-colors">
                  Golden Future Public School
                </h1>
              </div>
              <p className="text-xs text-[#6B655B] font-semibold tracking-wide flex items-center gap-2">
                <span className="text-[#1A2E4C]">SECTOR 41, AGHAPUR, NOIDA</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline text-[#6B655B] font-normal">{schoolInfo.tagline}</span>
              </p>
            </div>
          </div>

          {/* Quick Search & Fee Button */}
          <div className="hidden md:flex items-center gap-3">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search circulars, events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-[#F5F2EA] border border-[#E8E2D5] text-[#2D2A26] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] w-44 lg:w-56"
              />
              <Search className="w-3.5 h-3.5 text-[#6B655B] absolute left-2.5 top-2.5" />
            </form>

            <button
              onClick={() => handleNavClick('admission')}
              className="flex items-center gap-1.5 bg-[#1A2E4C] hover:bg-[#0A1629] text-[#FDFBF7] text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-colors border border-[#1A2E4C] shadow-sm"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Prospectus & Fees</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-[#F5F2EA] hover:bg-[#EFEADF] text-[#1A2E4C] transition-colors border border-[#E8E2D5]"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 4. Desktop Navigation Bar (Sticky) */}
      <nav className="hidden lg:block bg-[#1A2E4C] text-[#FDFBF7] shadow-lg sticky top-0">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center justify-between text-xs font-semibold tracking-wide uppercase">
            {navItems.map((item) => {
              if (item.dropdown) {
                const isGroupActive = item.dropdown.some(d => d.id === activeTab);
                return (
                  <li
                    key={item.id}
                    className="relative group py-3 px-2"
                    onMouseEnter={() => setActiveDropdown(item.id)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      className={`flex items-center gap-1 transition-colors hover:text-[#D4AF37] ${
                        isGroupActive ? 'text-[#D4AF37] font-bold border-b-2 border-[#D4AF37] pb-1' : ''
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3 h-3 text-[#D4AF37] group-hover:rotate-180 transition-transform" />
                    </button>

                    {/* Dropdown Menu */}
                    {activeDropdown === item.id && (
                      <div className="absolute top-full left-0 w-48 bg-[#0A1629] text-[#E8E2D5] shadow-xl border border-[#1A2E4C] rounded-b-lg py-2 z-50 animate-fadeIn">
                        {item.dropdown.map((drop) => (
                          <button
                            key={drop.id}
                            onClick={() => handleNavClick(drop.id)}
                            className={`w-full text-left px-4 py-2 hover:bg-[#1A2E4C] hover:text-[#D4AF37] text-xs transition-colors flex items-center justify-between ${
                              activeTab === drop.id ? 'text-[#D4AF37] font-bold bg-[#1A2E4C]/80' : ''
                            }`}
                          >
                            <span>{drop.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.id} className="py-3 px-2">
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`transition-colors hover:text-[#D4AF37] ${
                      activeTab === item.id
                        ? 'text-[#D4AF37] font-bold border-b-2 border-[#D4AF37] pb-1'
                        : 'text-[#FDFBF7]'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* 5. Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#0A1629]/80 backdrop-blur-sm flex justify-end">
          <div className="w-4/5 max-w-xs bg-[#0A1629] text-[#FDFBF7] h-full overflow-y-auto p-5 shadow-2xl flex flex-col justify-between border-l border-[#1A2E4C]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#1A2E4C] mb-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-[#D4AF37]" />
                  <span className="font-bold font-serif text-sm text-white">Golden Future</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded bg-[#1A2E4C] text-[#E8E2D5] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Navigation List */}
              <div className="space-y-1 text-sm font-medium">
                {navItems.map((item) => {
                  if (item.dropdown) {
                    return (
                      <div key={item.id} className="py-2 border-b border-[#1A2E4C]/60">
                        <span className="text-xs uppercase font-bold text-[#D4AF37] px-2 block mb-1">
                          {item.label}
                        </span>
                        <div className="pl-3 space-y-1">
                          {item.dropdown.map((drop) => (
                            <button
                              key={drop.id}
                              onClick={() => handleNavClick(drop.id)}
                              className={`w-full text-left py-1.5 px-2 rounded hover:bg-[#1A2E4C] text-xs ${
                                activeTab === drop.id ? 'bg-[#D4AF37]/20 text-[#D4AF37] font-bold' : 'text-[#E8E2D5]'
                              }`}
                            >
                              {drop.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left py-2 px-3 rounded text-xs transition-colors flex items-center justify-between border-b border-[#1A2E4C]/40 ${
                        activeTab === item.id
                          ? 'bg-[#D4AF37] text-[#0A1629] font-bold'
                          : 'text-[#FDFBF7] hover:bg-[#1A2E4C]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-[#1A2E4C] space-y-3">
              <button
                onClick={() => {
                  onOpenEnquiryModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold py-2.5 rounded-lg text-xs text-center shadow-md"
              >
                Online Admission Enquiry
              </button>
              <a
                href={`tel:${schoolInfo.phonePrimary}`}
                className="w-full flex items-center justify-center gap-2 bg-[#1A2E4C] hover:bg-[#2A4368] text-[#FDFBF7] py-2 rounded-lg text-xs text-center border border-[#D4AF37]/30"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Call School Office</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
