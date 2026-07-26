'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { DownloadFile } from '@/lib/types';
import { Download, Search, FileText, Calendar, Filter, CheckCircle2 } from 'lucide-react';

export const DownloadsView: React.FC = () => {
  const { downloads } = useSchool();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Prospectus', 'Syllabus', 'Sample Papers', 'Homework', 'Forms', 'Date Sheet'];

  const filteredDownloads = downloads.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      return item.title.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const handleDownload = (file: DownloadFile) => {
    // Generate simulated PDF text download
    const element = document.createElement('a');
    const fileContent = `GOLDEN FUTURE PUBLIC SCHOOL - OFFICIAL DOCUMENT\nTitle: ${file.title}\nCategory: ${file.category}\nDate: ${file.date}\nSchool Address: Sector 41, Aghapur, Noida UP 201303\nContact: +91 98914 05845 / goldenfuturesschool@gmail.com\n\nThis is an official document from Golden Future Public School.`;
    const blob = new Blob([fileContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(blob);
    element.download = `${file.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      
      {/* Header */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-8 rounded-3xl shadow-xl border border-[#D4AF37]/30 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/20 px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
          Resource Center
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold font-serif text-[#FDFBF7]">Downloads & Student Forms</h1>
        <p className="text-xs sm:text-sm text-[#E8E2D5]">Download school prospectus, class syllabi, sample question papers, holiday homework, and TC application forms.</p>
      </div>

      {/* Category Filter & Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-[#E8E2D5] pb-4">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#D4AF37] text-[#0A1629] shadow-md'
                  : 'bg-[#F5F2EA] text-[#1A2E4C] hover:bg-[#EFEADF] border border-[#E8E2D5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
          />
          <Search className="w-4 h-4 text-[#6B655B] absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Downloads Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDownloads.map((file) => (
          <div
            key={file.id}
            className="bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm hover:shadow-lg transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#1A2E4C] bg-[#F5F2EA] px-2.5 py-0.5 rounded border border-[#E8E2D5] uppercase">
                  {file.category}
                </span>
                <span className="text-[10px] bg-[#F5F2EA] font-semibold px-2 py-0.5 rounded text-[#6B655B] border border-[#E8E2D5]">
                  {file.size}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F5F2EA] text-[#1A2E4C] flex items-center justify-center shrink-0 border border-[#E8E2D5]">
                  <FileText className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <h3 className="text-xs font-bold text-[#1A2E4C] font-serif leading-snug">{file.title}</h3>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8E2D5] flex items-center justify-between text-xs">
              <span className="text-[#6B655B]">{file.date}</span>
              <button
                onClick={() => handleDownload(file)}
                className="bg-[#1A2E4C] hover:bg-[#0A1629] text-[#FDFBF7] font-bold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Download</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

