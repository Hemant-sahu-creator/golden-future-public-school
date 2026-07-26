'use client';

import React, { useState, useEffect } from 'react';
import { useSchool } from '@/context/SchoolContext';
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Award,
  BookOpen,
  Users,
  Monitor,
  Laptop,
  FlaskConical,
  Trophy,
  Bus,
  ShieldCheck,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Bell,
  Download,
  Quote,
  Star,
  MapPin,
  Phone,
  Mail,
  Sparkles
} from 'lucide-react';

export const HomeView: React.FC<{ onOpenEnquiryModal: () => void }> = ({ onOpenEnquiryModal }) => {
  const { schoolInfo, slides, news, events, facilities, gallery, testimonials, setActiveTab } = useSchool();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="space-y-16 pb-12">
      
      {/* 1. HERO SLIDER */}
      <section className="relative w-full h-[450px] sm:h-[520px] md:h-[600px] overflow-hidden bg-[#0A1629]">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Slide Background Image with Dark Overlay */}
            <div
              className="absolute inset-0 bg-cover bg-center transform scale-105 transition-transform duration-10000"
              style={{ backgroundImage: `url(${slide.imageUrl})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1629] via-[#0A1629]/65 to-[#0A1629]/40" />
            </div>

            {/* Slide Content */}
            <div className="relative max-w-7xl mx-auto h-full px-4 flex flex-col justify-center items-start text-white">
              <div className="max-w-2xl space-y-4 animate-fadeIn">
                <span className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0A1629] font-extrabold text-xs px-3.5 py-1 rounded-full uppercase tracking-wider shadow-lg">
                  <Sparkles className="w-3.5 h-3.5" />
                  {slide.badge}
                </span>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif leading-tight tracking-tight text-[#FDFBF7] drop-shadow-md">
                  {slide.title}
                </h2>

                <p className="text-sm sm:text-base text-[#E8E2D5] leading-relaxed font-normal max-w-xl">
                  {slide.subtitle}
                </p>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <button
                    onClick={onOpenEnquiryModal}
                    className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-6 py-3 rounded-xl text-sm shadow-xl flex items-center gap-2 transition-transform hover:scale-105 active:scale-95"
                  >
                    <span>{slide.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setActiveTab('about')}
                    className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-[#FDFBF7] font-semibold px-5 py-3 rounded-xl text-sm border border-white/20 transition-all hover:border-[#D4AF37]"
                  >
                    Explore Campus
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Nav Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#0A1629]/70 hover:bg-[#D4AF37] text-white hover:text-[#0A1629] flex items-center justify-center backdrop-blur-sm transition-colors border border-white/10"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#0A1629]/70 hover:bg-[#D4AF37] text-white hover:text-[#0A1629] flex items-center justify-center backdrop-blur-sm transition-colors border border-white/10"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentSlide ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-white/50'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. ADMISSION OPEN BANNER & QUICK STATS */}
      <section className="max-w-7xl mx-auto px-4 -mt-10 relative z-30">
        <div className="bg-[#1A2E4C] rounded-2xl shadow-2xl p-6 border border-[#D4AF37]/40 text-[#FDFBF7]">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-[#2A4368]">
            
            <div className="flex items-center gap-4 pb-4 md:pb-0">
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0 border border-[#D4AF37]/40">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-2xl font-extrabold text-[#D4AF37] font-serif">25+ Years</h4>
                <p className="text-xs text-[#E8E2D5]">Educational Excellence</p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/40">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-2xl font-extrabold text-emerald-400 font-serif">100% Pass</h4>
                <p className="text-xs text-[#E8E2D5]">CBSE Board Exam Result</p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0 border border-blue-500/40">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-2xl font-extrabold text-blue-300 font-serif">40+ Teachers</h4>
                <p className="text-xs text-[#E8E2D5]">CTET & Qualified Faculty</p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0 border border-[#D4AF37]/40">
                <Laptop className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-2xl font-extrabold text-[#D4AF37] font-serif">RGCSM</h4>
                <p className="text-xs text-[#E8E2D5]">Computer Literacy Center</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. WELCOME & ABOUT SCHOOL OVERVIEW */}
      <section className="max-w-7xl mx-auto px-4 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 bg-[#F5F2EA] text-[#1A2E4C] text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-[#E8E2D5]">
              <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
              Welcome to Golden Future Public School
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A2E4C] font-serif leading-tight">
              Inspiring Curious Minds, Building Character & Brighter Futures
            </h2>

            <p className="text-sm text-[#6B655B] leading-relaxed">
              Located in Village Aghapur, Sector 41, Noida, <strong>Golden Future Public School</strong> is a premier Govt. Recognised English Medium institution following the CBSE curriculum pattern. We combine traditional Indian values with cutting-edge smart digital classrooms, computer education (Rajiv Gandhi Computer Saksharta Mission), and comprehensive sports facilities.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Smart Digital Interactive Classrooms',
                'Rajiv Gandhi Computer Saksharta Mission',
                'Spoken English & DTP Skill Courses',
                'Comprehensive Science & Robotics Labs',
                'GPS Bus Transport & CCTV Safety',
                'Individual Student Mentorship Ratio'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-[#2D2A26]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setActiveTab('about')}
                className="bg-[#1A2E4C] hover:bg-[#0A1629] text-[#FDFBF7] font-bold px-6 py-2.5 rounded-lg text-xs flex items-center gap-2 shadow-md transition-colors"
              >
                <span>Read Full School History</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </button>

              <button
                onClick={() => setActiveTab('disclosure')}
                className="bg-[#F5F2EA] hover:bg-[#EFEADF] text-[#1A2E4C] font-semibold px-5 py-2.5 rounded-lg text-xs border border-[#E8E2D5] transition-colors"
              >
                Mandatory Public Disclosure
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FDFBF7] ring-1 ring-[#E8E2D5]">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop"
                alt="Golden Future Public School Campus"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1629]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white p-3 bg-[#0A1629]/85 backdrop-blur-md rounded-xl border border-white/20">
                <p className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Golden Future Public School</p>
                <p className="text-[11px] text-[#E8E2D5]">H Block Road, Village Aghapur, Sector 41, Noida - 201303</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. LEADERSHIP MESSAGES PREVIEW */}
      <section className="bg-[#F5F2EA] py-12 border-y border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-[#1A2E4C] uppercase tracking-wider">School Leadership</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A2E4C] font-serif">Words of Guidance & Vision</h3>
            <p className="text-xs text-[#6B655B]">Leading Golden Future Public School toward academic and moral supremacy.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Chairman Card */}
            <div className="bg-[#FDFBF7] rounded-2xl p-6 shadow-md border border-[#E8E2D5] space-y-4 relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#F5F2EA] border-2 border-[#D4AF37] overflow-hidden shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop"
                      alt="Chairman"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#1A2E4C] font-serif">{schoolInfo.chairmanName}</h4>
                    <p className="text-xs text-[#C59B27] font-semibold">Chairman / Director</p>
                    <p className="text-[11px] text-[#6B655B]">Golden Future Educational Trust</p>
                  </div>
                </div>

                <Quote className="w-8 h-8 text-[#D4AF37]/30" />

                <p className="text-xs text-[#6B655B] italic leading-relaxed">
                  &quot;Education is not merely the acquisition of knowledge; it is the illumination of character, discipline, and purpose. At Golden Future Public School, we nurture every child to become a confident, ethical, and visionary citizen of tomorrow.&quot;
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8E2D5] flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#6B655B]">Vision 2026</span>
                <button
                  onClick={() => setActiveTab('chairman')}
                  className="text-xs font-bold text-[#1A2E4C] hover:text-[#D4AF37] flex items-center gap-1 transition-colors"
                >
                  <span>Read Message</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>
              </div>
            </div>

            {/* Principal Card */}
            <div className="bg-[#FDFBF7] rounded-2xl p-6 shadow-md border border-[#E8E2D5] space-y-4 relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#F5F2EA] border-2 border-[#1A2E4C] overflow-hidden shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop"
                      alt="Principal"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#1A2E4C] font-serif">{schoolInfo.principalName}</h4>
                    <p className="text-xs text-[#1A2E4C] font-semibold">Principal</p>
                    <p className="text-[11px] text-[#6B655B]">M.A., B.Ed. (20+ Yrs Exp.)</p>
                  </div>
                </div>

                <Quote className="w-8 h-8 text-[#1A2E4C]/20" />

                <p className="text-xs text-[#6B655B] italic leading-relaxed">
                  &quot;We foster an atmosphere where learning is an enjoyable, lifelong journey. Our blended curriculum of smart technology, computer literacy, sports, and value education prepares students to conquer global challenges.&quot;
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8E2D5] flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#6B655B]">Academic Pedagogy</span>
                <button
                  onClick={() => setActiveTab('principal')}
                  className="text-xs font-bold text-[#1A2E4C] hover:text-[#D4AF37] flex items-center gap-1 transition-colors"
                >
                  <span>Read Message</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE OUR SCHOOL */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold text-[#D4AF37] uppercase tracking-wider">The Golden Advantage</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A2E4C] font-serif">Why Parents Choose Golden Future</h3>
          <p className="text-xs text-[#6B655B]">6 Core Pillars defining our commitment to every child&apos;s growth.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Monitor,
              title: 'Smart Class Technology',
              desc: 'Audio-visual animated learning modules aligned with CBSE standards for maximum conceptual retention.'
            },
            {
              icon: Laptop,
              title: 'RGCSM Computer Saksharta',
              desc: 'Hands-on training in computer basics, DTP, coding, internet safety, and spoken English certification.'
            },
            {
              icon: FlaskConical,
              title: 'Science & Activity Labs',
              desc: 'Practical experiment kits and composite laboratories encouraging scientific inquiry and innovation.'
            },
            {
              icon: Trophy,
              title: 'Sports & Martial Arts',
              desc: 'Physical education, taekwondo, badminton, cricket, and annual athletics meet for fitness and grit.'
            },
            {
              icon: Bus,
              title: 'GPS Monitored Transport',
              desc: 'Safe school van fleet with verified lady attendants and real-time location tracking for parents.'
            },
            {
              icon: ShieldCheck,
              title: '24x7 CCTV Campus Security',
              desc: 'Continuous surveillance across all entry points, corridors, and grounds with strict visitor verification.'
            }
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-[#F5F2EA] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 space-y-3 hover:border-[#D4AF37]"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1A2E4C] text-[#D4AF37] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-[#1A2E4C] font-serif">{pillar.title}</h4>
                <p className="text-xs text-[#6B655B] leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. FACILITIES PREVIEW GRID */}
      <section className="bg-[#0A1629] text-[#FDFBF7] py-16">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold text-[#D4AF37] uppercase tracking-wider">Infrastructure</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-[#FDFBF7] mt-1">World-Class Campus Facilities</h3>
            </div>
            <button
              onClick={() => setActiveTab('facilities')}
              className="text-xs font-bold text-[#D4AF37] hover:text-[#B89528] flex items-center gap-1.5 self-start md:self-auto"
            >
              <span>Explore All 10 Facilities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.slice(0, 4).map((fac) => (
              <div
                key={fac.id}
                onClick={() => setActiveTab('facilities')}
                className="bg-[#1A2E4C] rounded-2xl overflow-hidden border border-[#2A4368] shadow-lg hover:border-[#D4AF37] transition-all cursor-pointer group"
              >
                <div className="h-40 overflow-hidden relative">
                  <img
                    src={fac.imageUrl}
                    alt={fac.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1629] via-transparent to-transparent" />
                </div>
                <div className="p-4 space-y-2">
                  <h4 className="text-sm font-bold text-[#D4AF37] font-serif group-hover:text-white transition-colors">
                    {fac.title}
                  </h4>
                  <p className="text-xs text-[#E8E2D5] line-clamp-2">{fac.shortDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LATEST NEWS & UPCOMING EVENTS */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* News & Circulars Board */}
          <div className="lg:col-span-7 bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-md space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D5]">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#D4AF37] animate-bounce" />
                <h3 className="text-lg font-bold font-serif text-[#1A2E4C]">Latest Circulars & Notices</h3>
              </div>
              <button
                onClick={() => setActiveTab('news')}
                className="text-xs font-bold text-[#1A2E4C] hover:text-[#D4AF37]"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {news.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveTab('news')}
                  className="p-3.5 rounded-xl bg-[#F5F2EA] hover:bg-[#EFEADF] border border-[#E8E2D5] transition-colors cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={`font-bold px-2 py-0.5 rounded ${
                      item.isImportant ? 'bg-red-100 text-red-800' : 'bg-[#E8E2D5] text-[#1A2E4C]'
                    }`}>
                      {item.category}
                    </span>
                    <span className="text-[#6B655B] font-medium">{item.date}</span>
                  </div>
                  <h4 className="text-xs font-bold text-[#1A2E4C] line-clamp-1">{item.title}</h4>
                  <p className="text-[11px] text-[#6B655B] line-clamp-2">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events Box */}
          <div className="lg:col-span-5 bg-[#1A2E4C] text-[#FDFBF7] rounded-2xl p-6 border border-[#2A4368] shadow-md space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#2A4368]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="text-lg font-bold font-serif text-[#FDFBF7]">Upcoming Events</h3>
                </div>
                <button
                  onClick={() => setActiveTab('events')}
                  className="text-xs font-bold text-[#D4AF37] hover:underline"
                >
                  Full Calendar
                </button>
              </div>

              <div className="space-y-3">
                {events.filter(e => e.isUpcoming).slice(0, 3).map((event) => (
                  <div
                    key={event.id}
                    onClick={() => setActiveTab('events')}
                    className="flex gap-3 items-center p-3 rounded-xl bg-[#0A1629]/70 border border-[#2A4368] hover:border-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#D4AF37] text-[#0A1629] font-bold flex flex-col items-center justify-center shrink-0">
                      <span className="text-[10px] uppercase tracking-tighter leading-none font-extrabold">
                        {event.date.split(' ')[0]}
                      </span>
                      <span className="text-sm font-extrabold leading-none mt-0.5">
                        {event.date.split(' ')[1] || '15'}
                      </span>
                    </div>

                    <div className="space-y-0.5 overflow-hidden">
                      <h4 className="text-xs font-bold text-[#FDFBF7] truncate">{event.title}</h4>
                      <p className="text-[11px] text-[#E8E2D5] truncate">{event.venue} • {event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A4368] flex items-center justify-between text-xs">
              <span className="text-[#E8E2D5]">Join Annual Festivities</span>
              <button
                onClick={() => setActiveTab('events')}
                className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-3 py-1.5 rounded text-xs transition-colors"
              >
                Event Details
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 8. GALLERY PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-extrabold text-[#D4AF37] uppercase tracking-wider">Life at Golden Future</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A2E4C] font-serif">Photo & Event Highlights</h3>
          </div>
          <button
            onClick={() => setActiveTab('gallery')}
            className="text-xs font-bold text-[#1A2E4C] hover:text-[#D4AF37] flex items-center gap-1 transition-colors"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {gallery.slice(0, 4).map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveTab('gallery')}
              className="relative h-44 rounded-2xl overflow-hidden shadow-md group cursor-pointer border border-[#E8E2D5]"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1629]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end text-white">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase">{item.category}</span>
                <p className="text-xs font-bold truncate text-[#FDFBF7]">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. TESTIMONIALS CAROUSEL */}
      <section className="bg-[#F5F2EA] py-12 border-y border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <span className="text-xs font-extrabold text-[#1A2E4C] uppercase tracking-wider">Parent & Alumni Feedback</span>
            <h3 className="text-2xl font-extrabold text-[#1A2E4C] font-serif">What Our Community Says</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test) => (
              <div key={test.id} className="bg-[#FDFBF7] rounded-2xl p-6 shadow-sm border border-[#E8E2D5] space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#D4AF37]">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="text-xs text-[#6B655B] leading-relaxed italic">&quot;{test.text}&quot;</p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#E8E2D5]">
                  <img
                    src={test.photoUrl}
                    alt={test.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-[#1A2E4C]">{test.name}</h5>
                    <p className="text-[11px] text-[#D4AF37] font-semibold">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CALL TO ACTION & MAP FOOTER PREVIEW */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-[#1A2E4C] rounded-3xl p-8 md:p-12 text-[#FDFBF7] shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border border-[#D4AF37]/30">
          <div className="space-y-3 max-w-xl">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-[#D4AF37] text-[#0A1629] px-3.5 py-1 rounded-full">
              Session 2026 - 2027 Admissions
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold font-serif leading-tight text-[#FDFBF7]">
              Give Your Child the Foundation for a Golden Future!
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[#E8E2D5] leading-relaxed">
              Visit our administrative office at Sector 41 Aghapur Noida or submit an online enquiry for instant prospectus details.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button
              onClick={onOpenEnquiryModal}
              className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-extrabold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider shadow-xl transition-transform active:scale-95"
            >
              Apply Online Now
            </button>
            
            <button
              onClick={() => setActiveTab('contact')}
              className="bg-transparent hover:bg-white/10 text-[#FDFBF7] font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider border border-white/20 shadow-md transition-colors"
            >
              Visit School Office
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
