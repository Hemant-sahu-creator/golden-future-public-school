'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { CareerJob } from '@/lib/types';
import { Briefcase, Calendar, CheckCircle2, Upload, Send, GraduationCap, Clock } from 'lucide-react';

export const CareerView: React.FC = () => {
  const { jobs } = useSchool();
  const [selectedJob, setSelectedJob] = useState<CareerJob | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    qualification: '',
    experience: '1-3 Years',
    position: jobs[0]?.title || 'TGT Mathematics',
    coverLetter: '',
    fileName: ''
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, fileName: e.target.files[0].name });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.email) return;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedJob(null);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        qualification: '',
        experience: '1-3 Years',
        position: jobs[0]?.title || 'TGT Mathematics',
        coverLetter: '',
        fileName: ''
      });
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
      
      {/* Header */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-8 rounded-3xl shadow-xl border border-[#D4AF37]/30 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/20 px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
          Work With Us
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold font-serif text-[#FDFBF7]">Career Opportunities at Golden Future</h1>
        <p className="text-xs sm:text-sm text-[#E8E2D5]">Join a dedicated team of educators passionate about shaping young minds in Noida Sector 41.</p>
      </div>

      {/* Job Listing Grid */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold font-serif text-[#1A2E4C]">Current Teaching & Staff Openings</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-4 hover:shadow-lg transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1A2E4C] bg-[#F5F2EA] px-2.5 py-1 rounded border border-[#E8E2D5]">
                    {job.department}
                  </span>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                    job.status === 'Open' ? 'bg-[#F5F2EA] text-[#1A2E4C] border-[#D4AF37]' : 'bg-[#F5F2EA] text-[#6B655B] border-[#E8E2D5]'
                  }`}>
                    {job.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#1A2E4C] font-serif">{job.title}</h3>
                <p className="text-xs text-[#6B655B] leading-relaxed">{job.description}</p>

                <div className="space-y-1.5 pt-1 text-xs text-[#2D2A26]">
                  <p className="flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span><strong>Qualification:</strong> {job.qualification}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#1A2E4C] shrink-0" />
                    <span><strong>Experience:</strong> {job.experience}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span><strong>Last Date:</strong> {job.lastDate}</span>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8E2D5]">
                <button
                  onClick={() => {
                    setSelectedJob(job);
                    setFormData({ ...formData, position: job.title });
                  }}
                  className="w-full bg-[#1A2E4C] hover:bg-[#0A1629] text-[#FDFBF7] font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Briefcase className="w-4 h-4 text-[#D4AF37]" />
                  <span>Apply For This Position</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Application Form Section */}
      <div id="apply-section" className="bg-[#FDFBF7] rounded-3xl p-6 md:p-10 border border-[#E8E2D5] shadow-xl space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Online Job Application</span>
          <h2 className="text-2xl font-bold font-serif text-[#1A2E4C]">Submit Your Resume</h2>
          <p className="text-xs text-[#6B655B]">Apply for open positions or send a general application for future teacher openings.</p>
        </div>

        {submitted ? (
          <div className="p-8 bg-[#F5F2EA] rounded-2xl border border-[#D4AF37]/50 text-center space-y-3">
            <CheckCircle2 className="w-16 h-16 text-[#D4AF37] mx-auto animate-bounce" />
            <h3 className="text-xl font-bold font-serif text-[#1A2E4C]">Application Submitted Successfully!</h3>
            <p className="text-xs text-[#6B655B] max-w-md mx-auto">
              Thank you for applying to Golden Future Public School. Our recruitment panel will review your profile and contact you for an interview.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2D2A26] mb-1">
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Savita Verma"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D2A26] mb-1">
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. teacher@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

              <div>
                <label className="block text-xs font-bold text-[#2D2A26] mb-1">
                  Applying For Position <span className="text-red-600">*</span>
                </label>
                <select
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                >
                  {jobs.map((j) => (
                    <option key={j.id} value={j.title}>{j.title}</option>
                  ))}
                  <option value="General Teacher Application">General Teacher / Staff Application</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2D2A26] mb-1">Highest Qualification</label>
                <input
                  type="text"
                  placeholder="e.g. M.Sc. Math, B.Ed, CTET"
                  value={formData.qualification}
                  onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D2A26] mb-1">Total Teaching Experience</label>
                <select
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
                >
                  <option value="Fresher">Fresher</option>
                  <option value="1-3 Years">1 - 3 Years</option>
                  <option value="3-5 Years">3 - 5 Years</option>
                  <option value="5+ Years">5+ Years</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2D2A26] mb-1">Attach Resume / CV (PDF or DOC)</label>
              <div className="border-2 border-dashed border-[#E8E2D5] rounded-xl p-4 text-center hover:border-[#D4AF37] transition-colors bg-[#F5F2EA]">
                <input
                  type="file"
                  id="resume-upload"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="resume-upload" className="cursor-pointer space-y-1 block">
                  <Upload className="w-6 h-6 text-[#1A2E4C] mx-auto" />
                  <p className="text-xs font-semibold text-[#1A2E4C]">
                    {formData.fileName ? `Selected: ${formData.fileName}` : 'Click to Upload Resume'}
                  </p>
                  <p className="text-[10px] text-[#6B655B]">Supported formats: PDF, DOCX (Max 5MB)</p>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2D2A26] mb-1">Brief Profile Statement</label>
              <textarea
                rows={3}
                placeholder="Briefly state your teaching philosophy, subjects handled, and CTET status..."
                value={formData.coverLetter}
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                className="w-full px-3.5 py-2 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none resize-none bg-[#FDFBF7]"
              />
            </div>

            <div className="pt-2 text-center">
              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-8 py-3 rounded-xl text-xs uppercase tracking-wider shadow-lg transition-transform active:scale-95 inline-flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Job Application</span>
              </button>
            </div>
          </form>
        )}
      </div>

    </div>
  );
};

