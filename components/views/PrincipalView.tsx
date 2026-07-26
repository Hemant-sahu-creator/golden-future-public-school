'use client';

import React from 'react';
import { useSchool } from '@/context/SchoolContext';
import { Quote, BookOpen, Award, CheckCircle2 } from 'lucide-react';

export const PrincipalView: React.FC = () => {
  const { schoolInfo, setActiveTab } = useSchool();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      
      {/* Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-[#1A2E4C] uppercase tracking-widest bg-[#F5F2EA] px-3.5 py-1 rounded-full border border-[#E8E2D5]">
          Academic Direction
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold font-serif text-[#1A2E4C]">Principal&apos;s Message</h1>
        <p className="text-xs text-[#6B655B]">Academic Leadership & Pedagogy</p>
      </div>

      {/* Main Message Card */}
      <div className="bg-[#FDFBF7] rounded-3xl p-6 md:p-10 border border-[#E8E2D5] shadow-xl space-y-8">
        <div className="flex flex-col md:flex-row items-center gap-8 border-b border-[#E8E2D5] pb-8">
          <div className="w-36 h-36 rounded-2xl bg-[#F5F2EA] border-4 border-[#1A2E4C] overflow-hidden shadow-md shrink-0">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
              alt="Principal"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl font-bold font-serif text-[#1A2E4C]">{schoolInfo.principalName}</h2>
            <p className="text-xs font-bold text-[#1A2E4C] uppercase tracking-wider">Principal</p>
            <p className="text-xs text-[#6B655B]">M.A., B.Ed. • Senior Educational Administrator</p>
            <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-2">
              <span className="text-[11px] bg-[#F5F2EA] text-[#1A2E4C] px-2.5 py-1 rounded font-medium border border-[#E8E2D5]">Child Psychology Expert</span>
              <span className="text-[11px] bg-[#F5F2EA] text-[#1A2E4C] px-2.5 py-1 rounded font-medium border border-[#E8E2D5]">CBSE Curriculum Specialist</span>
            </div>
          </div>
        </div>

        {/* Message Content */}
        <div className="space-y-5 text-[#2D2A26] text-xs sm:text-sm leading-relaxed">
          <div className="flex items-start gap-3">
            <Quote className="w-10 h-10 text-[#1A2E4C]/30 shrink-0 mt-1" />
            <p className="text-base font-serif italic text-[#1A2E4C] font-semibold">
              &quot;When children are encouraged to ask questions, experiment without fear, and celebrate curiosity, learning transforms from a requirement into an empowering joy.&quot;
            </p>
          </div>

          <p>
            Dear Parents &amp; Students,
          </p>

          <p>
            As Principal of <strong>Golden Future Public School</strong>, I take pride in leading a passionate faculty committed to nurturing well-rounded personalities. Our educational model rests on three pillars: <strong>conceptual academic rigor, technological literacy, and co-curricular creativity</strong>.
          </p>

          <p>
            In our smart classrooms, abstract concepts in mathematics and science become vivid through interactive visual aids. Through our dedicated sports instructors, dance &amp; music studios, and computer labs, students discover their talents early. Regular parent-teacher meetings ensure we work seamlessly with families to track every student&apos;s individual growth.
          </p>

          <p>
            I extend a warm welcome to prospective parents to visit our vibrant campus in Sector 41 Noida and witness firsthand the joyous environment we nurture every day.
          </p>

          <div className="pt-6 border-t border-[#E8E2D5] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-serif font-bold text-[#1A2E4C] text-sm">Sincerely,</p>
              <p className="font-bold text-[#D4AF37] text-xs">{schoolInfo.principalName}</p>
            </div>

            <button
              onClick={() => setActiveTab('academics')}
              className="bg-[#1A2E4C] hover:bg-[#0A1629] text-[#FDFBF7] font-bold px-5 py-2.5 rounded-xl text-xs transition-colors"
            >
              Explore Curriculum & Pedagogy
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

