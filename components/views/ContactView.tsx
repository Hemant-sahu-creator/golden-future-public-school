'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, Facebook, Youtube, Instagram } from 'lucide-react';

export const ContactView: React.FC = () => {
  const { schoolInfo, addContactMessage } = useSchool();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) return;

    addContactMessage({
      name: formData.name,
      email: formData.email || 'N/A',
      phone: formData.phone,
      subject: formData.subject || 'General Enquiry',
      message: formData.message
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
      
      {/* Header */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-8 rounded-3xl shadow-xl border border-[#D4AF37]/30 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/20 px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
          Get In Touch
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold font-serif text-[#FDFBF7]">Contact Us & Campus Location</h1>
        <p className="text-xs sm:text-sm text-[#E8E2D5]">We are located in Sector 41 Aghapur Noida. Visit us or send your query online.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Contact Information Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FDFBF7] rounded-3xl p-6 border border-[#E8E2D5] shadow-md space-y-6">
            <h2 className="text-xl font-bold font-serif text-[#1A2E4C]">School Office Address</h2>

            <div className="space-y-4 text-xs text-[#2D2A26]">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F5F2EA] text-[#D4AF37] flex items-center justify-center shrink-0 border border-[#E8E2D5]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1A2E4C]">Address</h3>
                  <p className="text-[#6B655B]">{schoolInfo.address}, {schoolInfo.city}, {schoolInfo.state} - {schoolInfo.pincode}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F5F2EA] text-[#1A2E4C] flex items-center justify-center shrink-0 border border-[#E8E2D5]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1A2E4C]">Phone Contacts</h3>
                  <p className="text-[#6B655B]"><a href={`tel:${schoolInfo.phonePrimary}`} className="hover:text-[#D4AF37]">{schoolInfo.phonePrimary}</a></p>
                  <p className="text-[#6B655B]"><a href={`tel:${schoolInfo.phoneSecondary}`} className="hover:text-[#D4AF37]">{schoolInfo.phoneSecondary}</a></p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F5F2EA] text-[#1A2E4C] flex items-center justify-center shrink-0 border border-[#E8E2D5]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1A2E4C]">Email Address</h3>
                  <p className="text-[#6B655B]"><a href={`mailto:${schoolInfo.email}`} className="hover:text-[#D4AF37]">{schoolInfo.email}</a></p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F5F2EA] text-[#1A2E4C] flex items-center justify-center shrink-0 border border-[#E8E2D5]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1A2E4C]">Administrative Timings</h3>
                  <p className="text-[#6B655B]">{schoolInfo.officeTimings}</p>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E8E2D5] space-y-2">
              <h3 className="text-xs font-bold text-[#1A2E4C]">Connect On Social Media:</h3>
              <div className="flex items-center gap-3">
                <a href={schoolInfo.facebookUrl} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-[#F5F2EA] hover:bg-[#D4AF37] hover:text-[#0A1629] flex items-center justify-center text-[#1A2E4C] border border-[#E8E2D5] transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href={schoolInfo.youtubeUrl} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-[#F5F2EA] hover:bg-[#D4AF37] hover:text-[#0A1629] flex items-center justify-center text-[#1A2E4C] border border-[#E8E2D5] transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
                <a href={schoolInfo.instagramUrl} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-[#F5F2EA] hover:bg-[#D4AF37] hover:text-[#0A1629] flex items-center justify-center text-[#1A2E4C] border border-[#E8E2D5] transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form & Google Map */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Form */}
          <div className="bg-[#FDFBF7] rounded-3xl p-6 md:p-8 border border-[#E8E2D5] shadow-md space-y-4">
            <h2 className="text-xl font-bold font-serif text-[#1A2E4C] flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#D4AF37]" />
              <span>Send Us A Direct Message</span>
            </h2>

            {submitted ? (
              <div className="p-6 bg-[#F5F2EA] rounded-2xl border border-[#D4AF37]/50 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto animate-bounce" />
                <h3 className="text-lg font-bold font-serif text-[#1A2E4C]">Message Sent!</h3>
                <p className="text-xs text-[#6B655B]">
                  Thank you for contacting Golden Future Public School. We will respond promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2D2A26] mb-1">
                      Your Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Chandra"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2D2A26] mb-1">
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      placeholder="10 digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2D2A26] mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2D2A26] mb-1">Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. Bus route / Fee structure query"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2D2A26] mb-1">
                    Your Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your detailed query or message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none resize-none bg-[#FDFBF7]"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition-transform active:scale-95 inline-flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Map Embed */}
          <div className="bg-[#FDFBF7] rounded-3xl p-4 border border-[#E8E2D5] shadow-md space-y-3">
            <h3 className="text-xs font-bold text-[#1A2E4C] uppercase tracking-wider px-2">Interactive Location Map:</h3>
            <div className="w-full h-72 rounded-2xl overflow-hidden border border-[#E8E2D5] shadow-inner">
              <iframe
                src={schoolInfo.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Golden Future Public School Google Map Location"
              />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

