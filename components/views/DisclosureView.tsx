'use client';

import React from 'react';
import { useSchool } from '@/context/SchoolContext';
import { ShieldCheck, FileText, ExternalLink, Printer, CheckCircle2 } from 'lucide-react';

export const DisclosureView: React.FC = () => {
  const { schoolInfo } = useSchool();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      
      {/* Header Banner */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-8 rounded-3xl shadow-xl border border-[#D4AF37]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/20 px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
            CBSE Annexure IX Compliance
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold font-serif text-[#FDFBF7]">Mandatory Public Disclosure</h1>
          <p className="text-xs sm:text-sm text-[#E8E2D5]">Statutory information disclosed as per CBSE regulations for public transparency.</p>
        </div>

        <button
          onClick={handlePrint}
          className="no-print bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 shadow-md shrink-0 transition-colors"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* A. GENERAL INFORMATION */}
      <div className="bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-4">
        <h2 className="text-base font-bold font-serif text-[#1A2E4C] flex items-center gap-2 border-b border-[#E8E2D5] pb-2">
          <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
          <span>A. GENERAL INFORMATION</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse border border-[#E8E2D5]">
            <thead>
              <tr className="bg-[#F5F2EA] text-[#1A2E4C] font-bold">
                <th className="p-3 border border-[#E8E2D5] w-12">S.NO.</th>
                <th className="p-3 border border-[#E8E2D5]">INFORMATION</th>
                <th className="p-3 border border-[#E8E2D5]">DETAILS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E2D5]">
              <tr>
                <td className="p-3 border border-[#E8E2D5] font-bold text-[#1A2E4C]">1</td>
                <td className="p-3 border border-[#E8E2D5] font-semibold text-[#2D2A26]">NAME OF THE SCHOOL</td>
                <td className="p-3 border border-[#E8E2D5] uppercase font-bold text-[#1A2E4C]">{schoolInfo.name}</td>
              </tr>
              <tr>
                <td className="p-3 border border-[#E8E2D5] font-bold text-[#1A2E4C]">2</td>
                <td className="p-3 border border-[#E8E2D5] font-semibold text-[#2D2A26]">AFFILIATION NO. / RECOGNITION</td>
                <td className="p-3 border border-[#E8E2D5] font-bold text-[#D4AF37]">Govt. Recognised & CBSE Pattern ({schoolInfo.affiliationNumber})</td>
              </tr>
              <tr>
                <td className="p-3 border border-[#E8E2D5] font-bold text-[#1A2E4C]">3</td>
                <td className="p-3 border border-[#E8E2D5] font-semibold text-[#2D2A26]">SCHOOL CODE</td>
                <td className="p-3 border border-[#E8E2D5] font-bold text-[#1A2E4C]">{schoolInfo.schoolCode}</td>
              </tr>
              <tr>
                <td className="p-3 border border-[#E8E2D5] font-bold text-[#1A2E4C]">4</td>
                <td className="p-3 border border-[#E8E2D5] font-semibold text-[#2D2A26]">COMPLETE ADDRESS WITH PIN CODE</td>
                <td className="p-3 border border-[#E8E2D5] text-[#2D2A26]">{schoolInfo.address}, {schoolInfo.city}, {schoolInfo.state} - {schoolInfo.pincode}</td>
              </tr>
              <tr>
                <td className="p-3 border border-[#E8E2D5] font-bold text-[#1A2E4C]">5</td>
                <td className="p-3 border border-[#E8E2D5] font-semibold text-[#2D2A26]">PRINCIPAL NAME & QUALIFICATION</td>
                <td className="p-3 border border-[#E8E2D5] font-bold text-[#1A2E4C]">{schoolInfo.principalName}</td>
              </tr>
              <tr>
                <td className="p-3 border border-[#E8E2D5] font-bold text-[#1A2E4C]">6</td>
                <td className="p-3 border border-[#E8E2D5] font-semibold text-[#2D2A26]">SCHOOL EMAIL ID</td>
                <td className="p-3 border border-[#E8E2D5] text-[#1A2E4C] font-semibold">{schoolInfo.email}</td>
              </tr>
              <tr>
                <td className="p-3 border border-[#E8E2D5] font-bold text-[#1A2E4C]">7</td>
                <td className="p-3 border border-[#E8E2D5] font-semibold text-[#2D2A26]">CONTACT DETAILS (LANDLINE/MOBILE)</td>
                <td className="p-3 border border-[#E8E2D5] font-bold text-[#1A2E4C]">{schoolInfo.phonePrimary} / {schoolInfo.phoneSecondary}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* B. DOCUMENTS AND INFORMATION */}
      <div className="bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-4">
        <h2 className="text-base font-bold font-serif text-[#1A2E4C] flex items-center gap-2 border-b border-[#E8E2D5] pb-2">
          <FileText className="w-5 h-5 text-[#1A2E4C]" />
          <span>B. DOCUMENTS AND INFORMATION</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse border border-[#E8E2D5]">
            <thead>
              <tr className="bg-[#F5F2EA] text-[#1A2E4C] font-bold">
                <th className="p-3 border border-[#E8E2D5] w-12">S.NO.</th>
                <th className="p-3 border border-[#E8E2D5]">DOCUMENTS / INFORMATION</th>
                <th className="p-3 border border-[#E8E2D5]">VERIFICATION STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E2D5]">
              {[
                { no: 1, title: 'COPIES OF AFFILIATION / RECOGNITION LETTER AND RECENT EXTENSION' },
                { no: 2, title: 'COPIES OF SOCIETIES / TRUST / COMPANY REGISTRATION CERTIFICATE' },
                { no: 3, title: 'COPY OF NO OBJECTION CERTIFICATE (NOC) ISSUED BY STATE GOVT.' },
                { no: 4, title: 'COPIES OF RECOGNITION CERTIFICATE UNDER RTE ACT, 2009' },
                { no: 5, title: 'COPY OF VALID BUILDING SAFETY CERTIFICATE AS PER NATIONAL BUILDING CODE' },
                { no: 6, title: 'COPY OF VALID FIRE SAFETY CERTIFICATE ISSUED BY COMPETENT AUTHORITY' },
                { no: 7, title: 'COPY OF DEO CERTIFICATE SUBMITTED BY SCHOOL FOR AFFILIATION' },
                { no: 8, title: 'COPIES OF VALID WATER, HEALTH AND SANITATION CERTIFICATES' },
              ].map((row) => (
                <tr key={row.no} className="hover:bg-[#F5F2EA]">
                  <td className="p-3 border border-[#E8E2D5] font-bold text-[#1A2E4C]">{row.no}</td>
                  <td className="p-3 border border-[#E8E2D5] font-semibold text-[#2D2A26]">{row.title}</td>
                  <td className="p-3 border border-[#E8E2D5]">
                    <span className="inline-flex items-center gap-1 text-[#1A2E4C] font-bold bg-[#F5F2EA] px-2 py-1 rounded border border-[#E8E2D5]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Verified & Uploaded</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* C. RESULT AND ACADEMICS */}
      <div className="bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-4">
        <h2 className="text-base font-bold font-serif text-[#1A2E4C] border-b border-[#E8E2D5] pb-2">
          C. RESULT AND ACADEMICS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-[#F5F2EA] rounded-xl border border-[#E8E2D5] space-y-1">
            <h3 className="font-bold text-[#1A2E4C]">FEE STRUCTURE</h3>
            <p className="text-[#6B655B]">Approved by School Management Committee as per UP Fee Regulation Act.</p>
          </div>
          <div className="p-4 bg-[#F5F2EA] rounded-xl border border-[#E8E2D5] space-y-1">
            <h3 className="font-bold text-[#1A2E4C]">ACADEMIC CALENDAR</h3>
            <p className="text-[#6B655B]">Published annually in April covering terms, holidays & sports schedule.</p>
          </div>
          <div className="p-4 bg-[#F5F2EA] rounded-xl border border-[#E8E2D5] space-y-1">
            <h3 className="font-bold text-[#1A2E4C]">SCHOOL MANAGEMENT COMMITTEE</h3>
            <p className="text-[#6B655B]">Constituted with parent, teacher, DEO nominees, and management representatives.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

