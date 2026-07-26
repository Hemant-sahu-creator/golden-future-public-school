'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { BookOpen, Award, CheckCircle2, Users, FileText, Sparkles, GraduationCap } from 'lucide-react';

export const AcademicsView: React.FC = () => {
  const { setActiveTab } = useSchool();
  const [activeSection, setActiveSection] = useState<'overview' | 'curriculum' | 'evaluation' | 'faculty' | 'uniform'>('overview');

  const facultyMembers = [
    { name: "Mrs. Savita Sharma", role: "Principal / Academic Head", qual: "M.A. English, B.Ed. (20+ Yrs Exp)" },
    { name: "Mr. R. K. Rathore", role: "Senior Administrator", qual: "M.Sc., B.Ed." },
    { name: "Mr. S. K. Singh", role: "TGT Mathematics", qual: "M.Sc. Math, B.Ed., CTET" },
    { name: "Mrs. Anita Verma", role: "TGT Science & Biology", qual: "M.Sc. Zoology, B.Ed." },
    { name: "Mr. Rajeev Kumar", role: "Computer & RGCSM Instructor", qual: "MCA, PGDCA" },
    { name: "Mrs. Sunita Pandey", role: "PRT Primary Coordinator", qual: "B.A., B.Ed., NTT" },
    { name: "Mr. Vikram Sharma", role: "Sports & Physical Coach", qual: "B.P.Ed., Taekwondo Black Belt" },
    { name: "Mrs. Deepa Rani", role: "Art & Craft Instructor", qual: "B.F.A. Fine Arts" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      
      {/* Title */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-8 rounded-3xl shadow-xl border border-[#D4AF37]/30 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/20 px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
          Academic Excellence
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold font-serif">Curriculum, Pedagogy & Assessment</h1>
        <p className="text-xs sm:text-sm text-[#E8E2D5]">CBSE Aligned English Medium Education for Foundational, Middle & Secondary Stages.</p>
      </div>

      {/* Tabs Filter */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E8E2D5] pb-2">
        {[
          { id: 'overview', label: 'Academic Overview' },
          { id: 'curriculum', label: 'Subject Matrix' },
          { id: 'evaluation', label: 'Assessment Scheme' },
          { id: 'faculty', label: 'Faculty Directory' },
          { id: 'uniform', label: 'Uniform & Books' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSection === tab.id
                ? 'bg-[#D4AF37] text-[#0A1629] shadow-md'
                : 'bg-[#F5F2EA] text-[#1A2E4C] hover:bg-[#EFEADF] border border-[#E8E2D5]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Overview */}
      {activeSection === 'overview' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FDFBF7] p-6 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F5F2EA] text-[#1A2E4C] flex items-center justify-center font-bold border border-[#E8E2D5]">
                01
              </div>
              <h3 className="text-base font-bold text-[#1A2E4C] font-serif">Pre-Primary (Nursery - UKG)</h3>
              <p className="text-xs text-[#6B655B] leading-relaxed">
                Play-way experiential learning, phonics, motor skill exercises, art, storytelling, and digital rhymes.
              </p>
            </div>

            <div className="bg-[#FDFBF7] p-6 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F5F2EA] text-[#1A2E4C] flex items-center justify-center font-bold border border-[#E8E2D5]">
                02
              </div>
              <h3 className="text-base font-bold text-[#1A2E4C] font-serif">Primary (Classes I - V)</h3>
              <p className="text-xs text-[#6B655B] leading-relaxed">
                Strengthening language skills in English and Hindi, conceptual mathematics, environmental science, and computer basics.
              </p>
            </div>

            <div className="bg-[#FDFBF7] p-6 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F5F2EA] text-[#1A2E4C] flex items-center justify-center font-bold border border-[#E8E2D5]">
                03
              </div>
              <h3 className="text-base font-bold text-[#1A2E4C] font-serif">Middle & Secondary (VI - X)</h3>
              <p className="text-xs text-[#6B655B] leading-relaxed">
                Advanced CBSE curriculum in Physics, Chemistry, Biology, Mathematics, Social Science, Information Technology, and Sanskrit/Third Language.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Curriculum / Subject Matrix */}
      {activeSection === 'curriculum' && (
        <div className="bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-6 animate-fadeIn">
          <h3 className="text-lg font-bold font-serif text-[#1A2E4C]">Class-Wise Subject Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#1A2E4C] text-[#FDFBF7]">
                  <th className="p-3 font-semibold rounded-tl-lg">Grade Level</th>
                  <th className="p-3 font-semibold">Core Subjects</th>
                  <th className="p-3 font-semibold">Skill & Vocational</th>
                  <th className="p-3 font-semibold rounded-tr-lg">Co-Curricular</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E2D5] text-[#2D2A26]">
                <tr className="hover:bg-[#F5F2EA]">
                  <td className="p-3 font-bold text-[#D4AF37]">Pre-Primary (Nur-UKG)</td>
                  <td className="p-3">English, Hindi, Mathematics, EVS Concepts</td>
                  <td className="p-3">Rhymes, Drawing, Clay Work</td>
                  <td className="p-3">Dance, Music, Outdoor Play</td>
                </tr>
                <tr className="hover:bg-[#F5F2EA]">
                  <td className="p-3 font-bold text-[#1A2E4C]">Classes I - V</td>
                  <td className="p-3">English, Hindi, Mathematics, EVS, General Knowledge</td>
                  <td className="p-3">Computer Fundamentals, Spoken English</td>
                  <td className="p-3">Taekwondo, Art & Craft, Choir</td>
                </tr>
                <tr className="hover:bg-[#F5F2EA]">
                  <td className="p-3 font-bold text-[#1A2E4C]">Classes VI - VIII</td>
                  <td className="p-3">English, Hindi, Sanskrit/Third Lang, Science, Math, Social Studies</td>
                  <td className="p-3">RGCSM Computer, DTP Basics, IT</td>
                  <td className="p-3">Debates, Drama, Cricket, Badminton</td>
                </tr>
                <tr className="hover:bg-[#F5F2EA]">
                  <td className="p-3 font-bold text-[#1A2E4C]">Classes IX - X</td>
                  <td className="p-3">English Language & Lit, Hindi Course A, Mathematics Standard/Basic, Science, Social Science</td>
                  <td className="p-3">Information Technology (402), Computer Applications</td>
                  <td className="p-3">Science Expo, Sports Meets, Youth Parliament</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Evaluation Scheme */}
      {activeSection === 'evaluation' && (
        <div className="bg-[#F5F2EA] rounded-2xl p-6 border border-[#E8E2D5] space-y-4 animate-fadeIn">
          <h3 className="text-lg font-bold font-serif text-[#1A2E4C]">CBSE Assessment & Examination Pattern</h3>
          <p className="text-xs text-[#6B655B]">
            Assessment is continuous and comprehensive, evaluated through Periodic Tests, Subject Enrichment Activities, Portfolio, and Term Examinations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-[#FDFBF7] p-4 rounded-xl border border-[#E8E2D5] space-y-2">
              <h4 className="text-sm font-bold text-[#1A2E4C]">Term-I (April - September)</h4>
              <ul className="text-xs text-[#6B655B] space-y-1">
                <li>• Periodic Test 1 (10 Marks)</li>
                <li>• Notebook & Homework Evaluation (5 Marks)</li>
                <li>• Subject Enrichment / Lab Practical (5 Marks)</li>
                <li>• Half-Yearly Exam (80 Marks)</li>
              </ul>
            </div>

            <div className="bg-[#FDFBF7] p-4 rounded-xl border border-[#E8E2D5] space-y-2">
              <h4 className="text-sm font-bold text-[#1A2E4C]">Term-II (October - March)</h4>
              <ul className="text-xs text-[#6B655B] space-y-1">
                <li>• Periodic Test 2 (10 Marks)</li>
                <li>• Portfolio & Project Assignment (5 Marks)</li>
                <li>• Science / Computer Practical (5 Marks)</li>
                <li>• Annual Term Exam (80 Marks)</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Faculty Directory */}
      {activeSection === 'faculty' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-serif text-[#1A2E4C]">Qualified Teaching Staff</h3>
            <span className="text-xs text-[#6B655B] font-semibold">100% CTET & B.Ed Certified Faculty</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {facultyMembers.map((fac, idx) => (
              <div key={idx} className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-1.5">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37] text-[#0A1629] font-bold flex items-center justify-center text-xs">
                  {fac.name.split(' ')[1]?.[0] || 'T'}
                </div>
                <h4 className="text-xs font-bold text-[#1A2E4C]">{fac.name}</h4>
                <p className="text-[11px] text-[#D4AF37] font-semibold">{fac.role}</p>
                <p className="text-[10px] text-[#6B655B]">{fac.qual}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Uniform & Books */}
      {activeSection === 'uniform' && (
        <div className="bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-4 animate-fadeIn">
          <h3 className="text-lg font-bold font-serif text-[#1A2E4C]">School Dress Code & Booklists</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#2D2A26]">
            <div className="p-4 bg-[#F5F2EA] rounded-xl border border-[#E8E2D5] space-y-2">
              <h4 className="font-bold text-[#1A2E4C] uppercase">Summer Uniform</h4>
              <p>• <strong>Boys:</strong> White shirt, navy blue trousers/shorts, school tie, belt, black leather shoes, white socks.</p>
              <p>• <strong>Girls:</strong> White shirt, navy blue tunic/skirt, school tie, belt, black leather shoes, white socks.</p>
            </div>
            <div className="p-4 bg-[#F5F2EA] rounded-xl border border-[#E8E2D5] space-y-2">
              <h4 className="font-bold text-[#1A2E4C] uppercase">Winter Uniform</h4>
              <p>• Navy blue blazer with school crest, maroon pullover, full-sleeve white shirt, grey trousers/skirt, woollen socks.</p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setActiveTab('downloads')}
              className="bg-[#1A2E4C] hover:bg-[#0A1629] text-[#FDFBF7] text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
            >
              <FileText className="w-4 h-4 text-[#D4AF37]" />
              <span>Download Complete Booklist PDF</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

