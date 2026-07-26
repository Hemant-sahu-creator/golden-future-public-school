'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { X, CheckCircle, GraduationCap, Send, PhoneCall } from 'lucide-react';

export const AdmissionModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { addAdmissionEnquiry } = useSchool();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    grade: 'Class I',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.phone || !formData.parentName) return;

    addAdmissionEnquiry({
      studentName: formData.studentName,
      parentName: formData.parentName,
      email: formData.email || 'N/A',
      phone: formData.phone,
      grade: formData.grade,
      message: formData.message || 'Admission enquiry submitted via website modal'
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setFormData({
        studentName: '',
        parentName: '',
        email: '',
        phone: '',
        grade: 'Class I',
        message: ''
      });
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0A1629]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FDFBF7] rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-[#E8E2D5] animate-fadeIn">
        
        {/* Modal Header */}
        <div className="bg-[#1A2E4C] text-[#FDFBF7] p-5 flex items-center justify-between border-b border-[#D4AF37]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-[#0A1629] font-bold">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-[#FDFBF7]">Online Admission Enquiry</h3>
              <p className="text-xs text-[#D4AF37]">Session 2026 - 2027 • Golden Future Public School</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded bg-[#0A1629] text-[#E8E2D5] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto animate-bounce" />
              <h4 className="text-xl font-bold text-[#1A2E4C] font-serif">Enquiry Submitted Successfully!</h4>
              <p className="text-xs text-[#6B655B] max-w-sm mx-auto">
                Thank you for reaching out to Golden Future Public School. Our admission counselor will contact you shortly on <strong>{formData.phone}</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2D2A26] mb-1">
                    Student Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aarav Sharma"
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#F5F2EA] border border-[#E8E2D5] text-[#2D2A26] rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2D2A26] mb-1">
                    Parent / Guardian Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sanjay Sharma"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#F5F2EA] border border-[#E8E2D5] text-[#2D2A26] rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2D2A26] mb-1">
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#F5F2EA] border border-[#E8E2D5] text-[#2D2A26] rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2D2A26] mb-1">
                    Seeking Class <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#F5F2EA] border border-[#E8E2D5] text-[#2D2A26] rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                  >
                    {['Nursery', 'LKG', 'UKG', 'Class I', 'Class II', 'Class III', 'Class IV', 'Class V', 'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X'].map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2D2A26] mb-1">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="e.g. parent@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-[#F5F2EA] border border-[#E8E2D5] text-[#2D2A26] rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2D2A26] mb-1">
                  Specific Query or Bus Route Requirement
                </label>
                <textarea
                  rows={2}
                  placeholder="Mention transport needs, previous school, or specific questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-[#F5F2EA] border border-[#E8E2D5] text-[#2D2A26] rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B655B]">
                  <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Direct Help: +91 98914 05845</span>
                </div>

                <button
                  type="submit"
                  className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-5 py-2 rounded-lg text-xs flex items-center gap-2 shadow-md transition-all active:scale-95"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Enquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
