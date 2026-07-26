'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { GalleryItem } from '@/lib/types';
import { Camera, Video, X, Calendar, Search } from 'lucide-react';

export const GalleryView: React.FC = () => {
  const { gallery } = useSchool();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Annual Function', 'Sports Day', 'Celebrations', 'Science Fair', 'Campus Life'];

  const filteredItems = gallery.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      
      {/* Header */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-8 rounded-3xl shadow-xl border border-[#D4AF37]/30 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/20 px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
          School Memories
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold font-serif text-[#FDFBF7]">Photo & Event Gallery</h1>
        <p className="text-xs sm:text-sm text-[#E8E2D5]">Moments of achievement, cultural celebrations, sports day, and classroom learning at Golden Future Public School.</p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E8E2D5] pb-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeCategory === cat
                ? 'bg-[#D4AF37] text-[#0A1629] shadow-md'
                : 'bg-[#F5F2EA] text-[#1A2E4C] hover:bg-[#EFEADF] border border-[#E8E2D5]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="group relative bg-[#FDFBF7] rounded-2xl overflow-hidden border border-[#E8E2D5] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <div className="h-52 overflow-hidden relative">
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-[#0A1629]/80 backdrop-blur-md text-[#D4AF37] p-1.5 rounded-lg text-[10px] font-bold uppercase flex items-center gap-1 border border-[#D4AF37]/30">
                {item.type === 'video' ? <Video className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
                <span>{item.category}</span>
              </div>
            </div>

            <div className="p-3.5 space-y-1 bg-[#FDFBF7]">
              <h4 className="text-xs font-bold text-[#1A2E4C] line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
                {item.title}
              </h4>
              <p className="text-[10px] text-[#6B655B] flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#D4AF37]" />
                <span>{item.date}</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-[#0A1629]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-[#1A2E4C] rounded-2xl overflow-hidden shadow-2xl border border-[#D4AF37]/40 text-[#FDFBF7] animate-fadeIn">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 bg-[#0A1629] hover:bg-[#0A1629]/80 text-[#FDFBF7] p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[70vh] overflow-hidden flex items-center justify-center bg-[#0A1629]">
              <img
                src={selectedItem.url}
                alt={selectedItem.title}
                className="max-h-[70vh] w-auto object-contain mx-auto"
              />
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#1A2E4C] border-t border-[#2A4368]">
              <div>
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest">
                  {selectedItem.category}
                </span>
                <h3 className="text-base font-bold text-[#FDFBF7] font-serif">{selectedItem.title}</h3>
              </div>
              <span className="text-xs text-[#E8E2D5]">Recorded: {selectedItem.date}</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

