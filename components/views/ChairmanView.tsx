'use client';

import React from 'react';
import { useSchool } from '@/context/SchoolContext';
import { Quote, Sparkles, Award, CheckCircle2 } from 'lucide-react';

export const ChairmanView: React.FC = () => {
  const { schoolInfo, setActiveTab } = useSchool();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      
      {/* Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-[#1A2E4C] uppercase tracking-widest bg-[#F5F2EA] px-3.5 py-1 rounded-full border border-[#E8E2D5]">
          Leadership Vision
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold font-serif text-[#1A2E4C]">Chairman&apos;s Message</h1>
        <p className="text-xs text-[#6B655B]">Golden Future Educational Trust & Management</p>
      </div>

      {/* Main Message Card */}
      <div className="bg-[#FDFBF7] rounded-3xl p-6 md:p-10 border border-[#E8E2D5] shadow-xl space-y-8">
        <div className="flex flex-col md:flex-row items-center gap-8 border-b border-[#E8E2D5] pb-8">
          <div className="w-36 h-36 rounded-2xl bg-[#F5F2EA] border-4 border-[#D4AF37] overflow-hidden shadow-md shrink-0">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
              alt="Chairman"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl font-bold font-serif text-[#1A2E4C]">{schoolInfo.chairmanName}</h2>
            <p className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Chairman & Director</p>
            <p className="text-xs text-[#6B655B]">Golden Future Public School, Sector 41 Noida</p>
            <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-2">
              <span className="text-[11px] bg-[#F5F2EA] text-[#1A2E4C] px-2.5 py-1 rounded font-medium border border-[#E8E2D5]">Visionary Educator</span>
              <span className="text-[11px] bg-[#F5F2EA] text-[#1A2E4C] px-2.5 py-1 rounded font-medium border border-[#E8E2D5]">25+ Yrs Educational Leadership</span>
            </div>
          </div>
        </div>

        {/* Message Content */}
        <div className="space-y-5 text-[#2D2A26] text-xs sm:text-sm leading-relaxed">
          <div className="flex items-start gap-3">
            <Quote className="w-10 h-10 text-[#D4AF37] shrink-0 mt-1" />
            <p className="text-base font-serif italic text-[#1A2E4C] font-semibold">
              &quot;True education transcends textbooks; it is about building resilient character, fostering critical thought, and guiding young hearts toward service and self-reliance.&quot;
            </p>
          </div>

          <p>
            Dear Parents, Guardians, and Well-Wishers,
          </p>

          <p>
            It gives me immense pride to welcome you to <strong>Golden Future Public School</strong>. When we established this institution in Sector 41 Noida, our pledge was simple yet profound: to create a school where every child receives world-class English medium education rooted in Indian culture, discipline, and technological innovation.
          </p>

          <p>
            Over the years, we have continuously modernized our campus with smart digital boards, advanced science kits, and our flagship partnership with the <strong>Rajiv Gandhi Computer Saksharta Mission</strong>. We believe that technology combined with compassionate teaching transforms standard schooling into a life-changing experience.
          </p>

          <p>
            We invite you to join hands with us as partners in your child’s educational journey. Together, we shall ensure their future is indeed golden.
          </p>

          <div className="pt-6 border-t border-[#E8E2D5] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-serif font-bold text-[#1A2E4C] text-sm">Warm Regards,</p>
              <p className="font-bold text-[#D4AF37] text-xs">{schoolInfo.chairmanName}</p>
            </div>

            <button
              onClick={() => setActiveTab('admission')}
              className="bg-[#1A2E4C] hover:bg-[#0A1629] text-[#FDFBF7] font-bold px-5 py-2.5 rounded-xl text-xs transition-colors"
            >
              Explore Admissions
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

