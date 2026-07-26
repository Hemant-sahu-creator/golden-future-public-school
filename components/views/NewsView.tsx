'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { NewsNotice } from '@/lib/types';
import { Bell, Search, FileText, Download, Calendar, Filter, AlertCircle } from 'lucide-react';

export const NewsView: React.FC = () => {
  const { news } = useSchool();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Circular', 'Important Notice', 'Examination', 'Event Alert', 'General'];

  const filteredNews = news.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      return (
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      
      {/* Header */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-8 rounded-3xl shadow-xl border border-[#D4AF37]/30 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/20 px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
          Official Announcements
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold font-serif text-[#FDFBF7]">News & Notices Board</h1>
        <p className="text-xs sm:text-sm text-[#E8E2D5]">Stay updated with official CBSE circulars, exam datesheets, holiday announcements, and school events.</p>
      </div>

      {/* Filter and Search Bar */}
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
            placeholder="Search notices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
          />
          <Search className="w-4 h-4 text-[#6B655B] absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Notices List */}
      <div className="space-y-4">
        {filteredNews.length === 0 ? (
          <div className="p-12 text-center bg-[#FDFBF7] rounded-2xl border border-[#E8E2D5] space-y-2">
            <AlertCircle className="w-10 h-10 text-[#6B655B] mx-auto" />
            <p className="text-sm font-bold text-[#1A2E4C]">No matching notices found</p>
            <p className="text-xs text-[#6B655B]">Try adjusting your search terms or filter selection.</p>
          </div>
        ) : (
          filteredNews.map((item) => (
            <div
              key={item.id}
              className={`bg-[#FDFBF7] rounded-2xl p-6 border shadow-sm transition-all space-y-3 ${
                item.isImportant ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/20 bg-[#F5F2EA]' : 'border-[#E8E2D5]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold ${
                    item.isImportant ? 'bg-red-100 text-red-800' : 'bg-[#F5F2EA] text-[#1A2E4C] border border-[#E8E2D5]'
                  }`}>
                    {item.category}
                  </span>
                  {item.isImportant && (
                    <span className="text-[10px] bg-[#D4AF37] text-[#0A1629] px-2 py-0.5 rounded font-extrabold uppercase">
                      Urgent Notice
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 text-xs text-[#6B655B] font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{item.date}</span>
                </div>
              </div>

              <h3 className="text-base font-bold text-[#1A2E4C] font-serif">{item.title}</h3>
              <p className="text-xs text-[#6B655B] leading-relaxed">{item.description}</p>

              <div className="pt-2 flex items-center justify-between border-t border-[#E8E2D5]">
                <span className="text-[11px] text-[#6B655B]">Golden Future Administrative Office</span>
                <button
                  onClick={() => alert(`Downloading circular document: ${item.title}`)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A2E4C] hover:text-[#D4AF37] bg-[#F5F2EA] hover:bg-[#EFEADF] px-3 py-1.5 rounded-lg border border-[#E8E2D5] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Download Circular PDF</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

