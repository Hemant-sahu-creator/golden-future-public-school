'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import {
  Monitor,
  Laptop,
  BookOpen,
  FlaskConical,
  Trophy,
  Music,
  Sparkles,
  Bus,
  ShieldCheck,
  Palette,
  CheckCircle2,
  X
} from 'lucide-react';
import { FacilityItem } from '@/lib/types';

export const FacilitiesView: React.FC = () => {
  const { facilities } = useSchool();
  const [selectedFacility, setSelectedFacility] = useState<FacilityItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Monitor': return Monitor;
      case 'Laptop': return Laptop;
      case 'BookOpen': return BookOpen;
      case 'FlaskConical': return FlaskConical;
      case 'Trophy': return Trophy;
      case 'Music': return Music;
      case 'Sparkles': return Sparkles;
      case 'Bus': return Bus;
      case 'ShieldCheck': return ShieldCheck;
      case 'Palette': return Palette;
      default: return Sparkles;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      
      {/* Header */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-8 rounded-3xl shadow-xl border border-[#D4AF37]/30 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/20 px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
          Campus Infrastructure
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold font-serif text-[#FDFBF7]">State-of-the-Art School Facilities</h1>
        <p className="text-xs sm:text-sm text-[#E8E2D5]">Equipped with smart classrooms, RGCSM computer labs, science apparatus, sports arenas, GPS transport, and 24x7 security.</p>
      </div>

      {/* Facilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {facilities.map((fac) => {
          const IconComp = getIcon(fac.iconName);
          return (
            <div
              key={fac.id}
              className="bg-[#FDFBF7] rounded-2xl overflow-hidden border border-[#E8E2D5] shadow-sm hover:shadow-xl transition-all duration-300 space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={fac.imageUrl}
                    alt={fac.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0A1629]/90 backdrop-blur-md text-[#D4AF37] p-2 rounded-xl border border-[#D4AF37]/30">
                    <IconComp className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold font-serif text-[#1A2E4C]">{fac.title}</h3>
                  <p className="text-xs text-[#6B655B] leading-relaxed">{fac.shortDesc}</p>

                  <div className="space-y-1.5 pt-1">
                    {fac.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-[#2D2A26] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => setSelectedFacility(fac)}
                  className="w-full bg-[#F5F2EA] hover:bg-[#1A2E4C] hover:text-[#FDFBF7] text-[#1A2E4C] font-bold py-2 rounded-xl text-xs border border-[#E8E2D5] transition-colors"
                >
                  View Facility Details
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selectedFacility && (
        <div className="fixed inset-0 z-50 bg-[#0A1629]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#D4AF37]/40 animate-fadeIn">
            <div className="relative h-60">
              <img
                src={selectedFacility.imageUrl}
                alt={selectedFacility.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedFacility(null)}
                className="absolute top-4 right-4 bg-[#0A1629]/80 text-[#FDFBF7] p-1.5 rounded-full hover:bg-[#0A1629]"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 right-4 bg-[#0A1629]/90 text-[#FDFBF7] p-3 rounded-xl backdrop-blur-md border border-[#D4AF37]/30">
                <h3 className="text-lg font-bold font-serif text-[#D4AF37]">{selectedFacility.title}</h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-[#2D2A26] leading-relaxed">{selectedFacility.fullDesc}</p>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-[#1A2E4C] uppercase tracking-wider">Key Specifications & Features:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedFacility.features.map((feat, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-[#F5F2EA] border border-[#E8E2D5] text-xs text-[#2D2A26] font-medium flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 text-right">
                <button
                  onClick={() => setSelectedFacility(null)}
                  className="bg-[#1A2E4C] text-[#FDFBF7] font-bold px-5 py-2 rounded-lg text-xs hover:bg-[#0A1629] transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

