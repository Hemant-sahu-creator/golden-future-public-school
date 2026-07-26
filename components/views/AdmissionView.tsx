'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { GraduationCap, CheckCircle2, FileText, Download, Send, PhoneCall, Sparkles, HelpCircle } from 'lucide-react';

export const AdmissionView: React.FC<{ onOpenEnquiryModal: () => void }> = ({ onOpenEnquiryModal }) => {
  const { schoolInfo, addAdmissionEnquiry, setActiveTab } = useSchool();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    grade: 'Nursery',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.phone || !formData.parentName) return;

    addAdmissionEnquiry({
      studentName: formData.studentName,
      parentName: formData.parentName,
      email: formData.email || 'N/A',
      phone: formData.phone,
      grade: formData.grade,
      message: formData.message || 'Direct submission from Admission Page'
    });

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        studentName: '',
        parentName: '',
        email: '',
        phone: '',
        grade: 'Nursery',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
      
      {/* Header Banner */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-8 md:p-12 rounded-3xl shadow-xl space-y-3 relative overflow-hidden border border-[#D4AF37]/30">
        <span className="bg-[#D4AF37] text-[#0A1629] text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider">
          Academic Session 2026 - 2027
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold font-serif text-[#FDFBF7]">Admissions Open (Nursery to Class X)</h1>
        <p className="text-xs md:text-sm font-medium max-w-2xl text-[#E8E2D5] leading-relaxed">
          Join Golden Future Public School — Noida&apos;s premier Govt. Recognised & CBSE Pattern English Medium school with smart classrooms and computer education.
        </p>

        <div className="pt-4 flex flex-wrap gap-3">
          <a
            href="#enquiry-form"
            className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition-transform hover:scale-105"
          >
            Fill Online Application
          </a>
          <button
            onClick={() => setActiveTab('downloads')}
            className="bg-[#F5F2EA] hover:bg-[#EFEADF] text-[#1A2E4C] font-bold px-5 py-2.5 rounded-xl text-xs border border-[#E8E2D5] shadow-sm"
          >
            Download Prospectus & Form
          </button>
        </div>
      </div>

      {/* Step by Step Admission Process */}
      <div className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Simple & Transparent</span>
          <h2 className="text-2xl font-bold font-serif text-[#1A2E4C]">4-Step Admission Journey</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Enquiry & Registration', desc: 'Fill out the online enquiry form or collect registration form from the administrative office.' },
            { step: '02', title: 'Campus Interaction', desc: 'Visit the school for a friendly interaction with the Principal and campus walk-through.' },
            { step: '03', title: 'Document Verification', desc: 'Submit birth certificate, previous report cards, TC, Aadhar copies, and passport photos.' },
            { step: '04', title: 'Seat Confirmation', desc: 'Deposit admission fee and collect welcome kit, booklist, and uniform guidelines.' }
          ].map((item) => (
            <div key={item.step} className="bg-[#FDFBF7] p-6 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-2 relative">
              <span className="text-3xl font-extrabold font-serif text-[#D4AF37]">{item.step}</span>
              <h3 className="text-sm font-bold text-[#1A2E4C] font-serif">{item.title}</h3>
              <p className="text-xs text-[#6B655B] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Eligibility Criteria & Fee Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Age Eligibility */}
        <div className="lg:col-span-6 bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-4">
          <h3 className="text-lg font-bold font-serif text-[#1A2E4C] flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#D4AF37]" />
            <span>Age Eligibility Criteria (As of 31st March 2026)</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#1A2E4C] text-[#FDFBF7]">
                  <th className="p-2.5 font-bold rounded-tl-lg">Class / Grade</th>
                  <th className="p-2.5 font-bold rounded-tr-lg">Minimum Age Required</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E2D5] text-[#2D2A26]">
                <tr><td className="p-2.5 font-semibold text-[#1A2E4C]">Nursery</td><td className="p-2.5 text-[#6B655B]">3 Years +</td></tr>
                <tr><td className="p-2.5 font-semibold text-[#1A2E4C]">L.K.G.</td><td className="p-2.5 text-[#6B655B]">4 Years +</td></tr>
                <tr><td className="p-2.5 font-semibold text-[#1A2E4C]">U.K.G.</td><td className="p-2.5 text-[#6B655B]">5 Years +</td></tr>
                <tr><td className="p-2.5 font-semibold text-[#1A2E4C]">Class I</td><td className="p-2.5 text-[#6B655B]">6 Years +</td></tr>
                <tr><td className="p-2.5 font-semibold text-[#1A2E4C]">Classes II to X</td><td className="p-2.5 text-[#6B655B]">Based on previous passed report card & TC</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Required Documents */}
        <div className="lg:col-span-6 bg-[#F5F2EA] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-4">
          <h3 className="text-lg font-bold font-serif text-[#1A2E4C] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#1A2E4C]" />
            <span>Required Documents Checklist</span>
          </h3>

          <ul className="text-xs text-[#2D2A26] space-y-2.5">
            {[
              'Original Birth Certificate issued by Municipal Corporation (Nursery to Class I)',
              'Transfer Certificate (TC) from previous recognized school (Class II onwards)',
              'Attested copy of previous academic Report Card / Marksheet',
              'Photocopy of Aadhaar Card of Student and Both Parents',
              '4 passport-size recent photographs of the Student',
              '2 passport-size photographs of Mother & Father / Guardian',
              'Address proof copy (Electricity Bill / Rent Agreement / Ration Card)'
            ].map((doc, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Online Enquiry Form Section */}
      <div id="enquiry-form" className="bg-[#FDFBF7] rounded-3xl p-6 md:p-10 border border-[#E8E2D5] shadow-xl space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Instant Callback</span>
          <h2 className="text-2xl md:text-3xl font-extrabold font-serif text-[#1A2E4C]">Online Admission Enquiry Form</h2>
          <p className="text-xs text-[#6B655B]">Fill out your details below. Our admissions office will get back to you within 24 working hours.</p>
        </div>

        {formSubmitted ? (
          <div className="p-8 bg-[#F5F2EA] rounded-2xl border border-[#D4AF37]/50 text-center space-y-3">
            <CheckCircle2 className="w-16 h-16 text-[#D4AF37] mx-auto animate-bounce" />
            <h3 className="text-xl font-bold font-serif text-[#1A2E4C]">Enquiry Submitted Successfully!</h3>
            <p className="text-xs text-[#6B655B] max-w-md mx-auto">
              Your registration enquiry has been recorded in our database. You can also visit our administrative office at Sector 41 Noida during working hours (8:00 AM - 3:30 PM).
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2D2A26] mb-1">
                  Student Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aarav Sharma"
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D2A26] mb-1">
                  Parent / Guardian Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sanjay Sharma"
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2D2A26] mb-1">
                  Contact Mobile Number <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  placeholder="10 digit mobile number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D2A26] mb-1">
                  Seeking Admission Class <span className="text-red-600">*</span>
                </label>
                <select
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                >
                  {['Nursery', 'L.K.G.', 'U.K.G.', 'Class I', 'Class II', 'Class III', 'Class IV', 'Class V', 'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X'].map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2D2A26] mb-1">Email Address</label>
              <input
                type="email"
                placeholder="e.g. parent@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2D2A26] mb-1">Remarks / Transport Requirement</label>
              <textarea
                rows={3}
                placeholder="Mention bus pickup location, previous school name, or specific query..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none resize-none bg-[#FDFBF7]"
              />
            </div>

            <div className="pt-2 text-center">
              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-8 py-3 rounded-xl text-xs uppercase tracking-wider shadow-lg transition-transform active:scale-95 inline-flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Admission Enquiry</span>
              </button>
            </div>
          </form>
        )}
      </div>

    </div>
  );
};

