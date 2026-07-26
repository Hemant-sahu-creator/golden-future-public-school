'use client';

import React from 'react';
import { useSchool } from '@/context/SchoolContext';
import { BookOpen, ShieldCheck, Target, Compass, Award, CheckCircle2, Users, HeartHandshake } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { schoolInfo, setActiveTab } = useSchool();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
      
      {/* Header Banner */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-8 md:p-12 rounded-3xl shadow-xl border border-[#D4AF37]/30 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/20 px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
          About Our Institution
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold font-serif">Golden Future Public School</h1>
        <p className="text-sm md:text-base text-[#E8E2D5] max-w-2xl leading-relaxed">
          Established to deliver holistic, value-based, and technology-empowered English medium education in Noida Sector 41.
        </p>
      </div>

      {/* History & Foundation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-2xl font-bold font-serif text-[#1A2E4C]">Legacy of Educational Excellence</h2>
          <p className="text-xs sm:text-sm text-[#6B655B] leading-relaxed">
            Founded with a vision to nurture young minds from foundational nursery grades up to secondary classes, <strong>Golden Future Public School</strong> stands as a landmark of quality education in Aghapur, Sector 41 Noida. Recognised by the government and adhering strictly to the CBSE curriculum framework, the school provides an environment where discipline meets innovation.
          </p>
          <p className="text-xs sm:text-sm text-[#6B655B] leading-relaxed">
            In collaboration with the <strong>Rajiv Gandhi Computer Saksharta Mission (RGCSM)</strong>, we integrate digital literacy, DTP software skills, and spoken English training directly into the timetable, ensuring our students are equipped for the demands of the modern world.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#F5F2EA] border border-[#E8E2D5]">
              <h4 className="text-xl font-extrabold text-[#1A2E4C] font-serif">Govt. Recognised</h4>
              <p className="text-xs text-[#D4AF37] font-semibold">CBSE Pattern English Medium</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F5F2EA] border border-[#E8E2D5]">
              <h4 className="text-xl font-extrabold text-[#1A2E4C] font-serif">RGCSM Partner</h4>
              <p className="text-xs text-[#1A2E4C] font-semibold">Computer Saksharta Hub</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FDFBF7] ring-1 ring-[#E8E2D5]">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop"
              alt="Golden Future School Campus"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#FDFBF7] p-8 rounded-2xl border border-[#E8E2D5] shadow-md space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#F5F2EA] text-[#D4AF37] flex items-center justify-center border border-[#E8E2D5]">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold font-serif text-[#1A2E4C]">Our Vision</h3>
          <p className="text-xs sm:text-sm text-[#6B655B] leading-relaxed">
            To be a center of educational excellence that empowers every student with robust conceptual clarity, high ethical standards, creative problem-solving abilities, and global competence.
          </p>
        </div>

        <div className="bg-[#FDFBF7] p-8 rounded-2xl border border-[#E8E2D5] shadow-md space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#F5F2EA] text-[#1A2E4C] flex items-center justify-center border border-[#E8E2D5]">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold font-serif text-[#1A2E4C]">Our Mission</h3>
          <p className="text-xs sm:text-sm text-[#6B655B] leading-relaxed">
            To provide a safe, inclusive, and stimulating learning environment through interactive smart technology, individual teacher attention, co-curricular arts and sports, and character-building mentorship.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-[#0A1629] text-[#FDFBF7] rounded-3xl p-8 md:p-12 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Our Guiding Light</span>
          <h3 className="text-2xl md:text-3xl font-bold font-serif">Core School Values</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Award, title: 'Integrity & Ethics', desc: 'Instilling truthfulness, respect, and responsibility in every thought and action.' },
            { icon: BookOpen, title: 'Academic Rigor', desc: 'Focusing on conceptual depth, regular evaluation, and individual remedial guidance.' },
            { icon: Users, title: 'Inclusivity', desc: 'Creating an encouraging atmosphere where every student feels valued and motivated.' },
            { icon: HeartHandshake, title: 'Community Service', desc: 'Teaching empathy, environmental care, and respect for societal welfare.' }
          ].map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="bg-[#1A2E4C] p-5 rounded-2xl border border-[#2A4368] space-y-2">
                <Icon className="w-8 h-8 text-[#D4AF37]" />
                <h4 className="text-sm font-bold text-[#FDFBF7] font-serif">{val.title}</h4>
                <p className="text-xs text-[#E8E2D5]">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Call to action */}
      <div className="text-center pt-4">
        <button
          onClick={() => setActiveTab('admission')}
          className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-8 py-3 rounded-xl text-xs uppercase tracking-wider shadow-lg transition-transform hover:scale-105"
        >
          Proceed to Admission Guidelines
        </button>
      </div>

    </div>
  );
};

