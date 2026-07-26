'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { SchoolEvent } from '@/lib/types';
import { Calendar, Clock, MapPin, Search, Tag, X, Sparkles } from 'lucide-react';

export const EventsView: React.FC = () => {
  const { events } = useSchool();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'upcoming' | 'past'>('upcoming');
  const [selectedEvent, setSelectedEvent] = useState<SchoolEvent | null>(null);

  const filteredEvents = events.filter((ev) => {
    if (activeTab === 'upcoming' && !ev.isUpcoming) return false;
    if (activeTab === 'past' && ev.isUpcoming) return false;
    if (searchQuery.trim()) {
      return (
        ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ev.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ev.venue.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      
      {/* Header */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-8 rounded-3xl shadow-xl border border-[#D4AF37]/30 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/20 px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
          School Calendar
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold font-serif text-[#FDFBF7]">Programmes & Events</h1>
        <p className="text-xs sm:text-sm text-[#E8E2D5]">Annual sports days, science expos, independence day celebrations, and cultural competitions.</p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#E8E2D5] pb-4">
        <div className="flex items-center gap-2">
          {(['upcoming', 'all', 'past'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                activeTab === tab
                  ? 'bg-[#D4AF37] text-[#0A1629] shadow-md'
                  : 'bg-[#F5F2EA] text-[#1A2E4C] hover:bg-[#EFEADF] border border-[#E8E2D5]'
              }`}
            >
              {tab === 'all' ? 'All Events' : `${tab} Events`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Search events or venue..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
          />
          <Search className="w-4 h-4 text-[#6B655B] absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Events List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvents.map((ev) => (
          <div
            key={ev.id}
            onClick={() => setSelectedEvent(ev)}
            className="bg-[#FDFBF7] rounded-2xl border border-[#E8E2D5] shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col sm:flex-row cursor-pointer group"
          >
            <div className="sm:w-2/5 h-48 sm:h-auto relative overflow-hidden shrink-0">
              <img
                src={ev.imageUrl}
                alt={ev.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase ${
                ev.isUpcoming ? 'bg-[#D4AF37] text-[#0A1629]' : 'bg-[#1A2E4C] text-[#FDFBF7]'
              }`}>
                {ev.isUpcoming ? 'Upcoming' : 'Completed'}
              </span>
            </div>

            <div className="p-5 space-y-3 sm:w-3/5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">{ev.category}</span>
                <h3 className="text-sm font-bold text-[#1A2E4C] font-serif group-hover:text-[#D4AF37] transition-colors">
                  {ev.title}
                </h3>
                <p className="text-xs text-[#6B655B] line-clamp-2">{ev.description}</p>
              </div>

              <div className="space-y-1 pt-2 border-t border-[#E8E2D5] text-[11px] text-[#6B655B]">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="font-semibold text-[#1A2E4C]">{ev.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1A2E4C]" />
                  <span>{ev.time}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{ev.venue}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-[#0A1629]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#D4AF37]/40 animate-fadeIn">
            <div className="relative h-56">
              <img
                src={selectedEvent.imageUrl}
                alt={selectedEvent.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 bg-[#0A1629]/80 text-[#FDFBF7] p-2 rounded-full hover:bg-[#0A1629]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1A2E4C] uppercase bg-[#F5F2EA] px-2.5 py-1 rounded border border-[#E8E2D5]">
                  {selectedEvent.category}
                </span>
                <span className="text-xs font-bold text-[#6B655B]">{selectedEvent.date}</span>
              </div>

              <h3 className="text-xl font-bold font-serif text-[#1A2E4C]">{selectedEvent.title}</h3>
              <p className="text-xs text-[#6B655B] leading-relaxed">{selectedEvent.description}</p>

              <div className="p-4 bg-[#F5F2EA] rounded-xl space-y-2 text-xs text-[#2D2A26] border border-[#E8E2D5]">
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D4AF37]" />
                  <span><strong>Time:</strong> {selectedEvent.time}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  <span><strong>Venue:</strong> {selectedEvent.venue}</span>
                </p>
              </div>

              <div className="pt-2 text-right">
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="bg-[#1A2E4C] text-[#FDFBF7] font-bold px-5 py-2 rounded-lg text-xs hover:bg-[#0A1629] transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

