'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import {
  Lock,
  Unlock,
  Sliders,
  Bell,
  Calendar,
  Camera,
  Briefcase,
  Download,
  Users,
  MessageSquare,
  Plus,
  Trash2,
  Check,
  Eye,
  LogOut,
  Database,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

export const AdminView: React.FC = () => {
  const {
    schoolInfo,
    slides,
    news,
    events,
    gallery,
    jobs,
    downloads,
    enquiries,
    messages,
    isAdminLoggedIn,
    loginAdmin,
    logoutAdmin,
    addNews,
    deleteNews,
    addEvent,
    deleteEvent,
    addGalleryItem,
    deleteGalleryItem,
    addSlide,
    deleteSlide,
    addJob,
    deleteJob,
    addDownload,
    deleteDownload,
    updateEnquiryStatus,
    markMessageRead,
    deleteMessage,
    resetToDefaultData
  } = useSchool();

  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [activeCmsTab, setActiveCmsTab] = useState<'stats' | 'slides' | 'news' | 'events' | 'gallery' | 'jobs' | 'downloads' | 'enquiries' | 'messages' | 'db'>('stats');

  // Form states for creating new items
  const [newNews, setNewNews] = useState({ title: '', category: 'Circular' as any, description: '', isImportant: false, date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) });
  const [newEvent, setNewEvent] = useState({ title: '', date: '', time: '09:00 AM', venue: 'School Grounds', description: '', category: 'Academic' as any, imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop', isUpcoming: true });
  const [newGal, setNewGal] = useState({ title: '', category: 'Campus Life' as any, type: 'photo' as any, url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop', date: new Date().toISOString().split('T')[0] });
  const [newSlide, setNewSlide] = useState({ title: '', subtitle: '', badge: 'NEW SESSION', imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600&auto=format&fit=crop', ctaText: 'Enquire Now', ctaLink: '#admission' });
  const [newJob, setNewJob] = useState({ title: '', department: 'Academics', qualification: 'B.Ed / CTET', experience: '1-3 Years', lastDate: 'Open', status: 'Open' as any, description: '', responsibilities: [] });
  const [newDl, setNewDl] = useState({ title: '', category: 'Forms' as any, size: '500 KB', date: '2026', fileUrl: '#', type: 'PDF' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAdmin(loginPass)) {
      setLoginError(false);
      setLoginPass('');
    } else {
      setLoginError(true);
    }
  };

  // Export JSON Backup
  const handleExportJson = () => {
    const data = { schoolInfo, slides, news, events, gallery, jobs, downloads, enquiries, messages };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gfps_cms_backup_${Date.now()}.json`;
    a.click();
  };

  if (!isAdminLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-[#FDFBF7] rounded-3xl p-8 border border-[#E8E2D5] shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-[#1A2E4C] text-[#D4AF37] mx-auto flex items-center justify-center shadow-lg border border-[#D4AF37]/30">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold font-serif text-[#1A2E4C]">Administrative CMS Login</h1>
            <p className="text-xs text-[#6B655B]">Golden Future Public School Staff Portal</p>
          </div>

          {loginError && (
            <div className="p-3 bg-[#F5F2EA] border border-red-300 text-red-700 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Invalid Password. (Demo Password: <strong>admin123</strong>)</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#2D2A26] mb-1">Passcode / Secret Key</label>
              <input
                type="password"
                required
                placeholder="Enter admin passcode (admin123)"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="w-full px-4 py-2.5 text-xs border border-[#E8E2D5] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none bg-[#FDFBF7]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#1A2E4C] hover:bg-[#0A1629] text-[#D4AF37] font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-lg transition-transform active:scale-95"
            >
              Sign In To CMS Dashboard
            </button>
          </form>

          <p className="text-[11px] text-[#6B655B] text-center">
            Demo credentials: Password is <strong>admin123</strong> or <strong>admin</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      
      {/* Top Bar */}
      <div className="bg-[#1A2E4C] text-[#FDFBF7] p-6 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-[#D4AF37]/30">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#D4AF37] text-[#0A1629] flex items-center justify-center font-bold shadow">
            <Unlock className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-serif text-[#FDFBF7]">School CMS Admin Panel</h1>
            <p className="text-xs text-[#D4AF37]">Logged in as Administrator • Golden Future Public School</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExportJson}
            className="bg-[#0A1629] hover:bg-[#1A2E4C] text-[#FDFBF7] font-semibold px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-1.5 border border-[#D4AF37]/30"
          >
            <Database className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Backup Data</span>
          </button>

          <button
            onClick={logoutAdmin}
            className="bg-red-900/30 hover:bg-red-900/50 text-red-200 font-semibold px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-1.5 border border-red-500/30 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* CMS Nav Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E8E2D5] pb-3">
        {[
          { id: 'stats', label: 'Dashboard Stats', icon: Database },
          { id: 'enquiries', label: `Admission Enquiries (${enquiries.filter(e => e.status === 'Pending').length})`, icon: Users },
          { id: 'messages', label: `Messages (${messages.filter(m => !m.isRead).length})`, icon: MessageSquare },
          { id: 'news', label: 'News & Circulars', icon: Bell },
          { id: 'events', label: 'School Events', icon: Calendar },
          { id: 'slides', label: 'Hero Slider', icon: Sliders },
          { id: 'gallery', label: 'Photo Gallery', icon: Camera },
          { id: 'jobs', label: 'Job Vacancies', icon: Briefcase },
          { id: 'downloads', label: 'Downloads', icon: Download },
          { id: 'db', label: 'PHP / MySQL Code', icon: RefreshCw }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveCmsTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCmsTab === tab.id
                  ? 'bg-[#D4AF37] text-[#0A1629] shadow-md'
                  : 'bg-[#F5F2EA] text-[#1A2E4C] hover:bg-[#EFEADF] border border-[#E8E2D5]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* CMS Content Panes */}

      {/* Pane 1: Dashboard Stats */}
      {activeCmsTab === 'stats' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-1">
              <span className="text-xs font-bold text-[#6B655B]">Enquiries</span>
              <h3 className="text-2xl font-extrabold text-[#D4AF37] font-serif">{enquiries.length}</h3>
            </div>
            <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-1">
              <span className="text-xs font-bold text-[#6B655B]">Messages</span>
              <h3 className="text-2xl font-extrabold text-[#1A2E4C] font-serif">{messages.length}</h3>
            </div>
            <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-1">
              <span className="text-xs font-bold text-[#6B655B]">Notices</span>
              <h3 className="text-2xl font-extrabold text-[#2D2A26] font-serif">{news.length}</h3>
            </div>
            <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-1">
              <span className="text-xs font-bold text-[#6B655B]">Events</span>
              <h3 className="text-2xl font-extrabold text-[#1A2E4C] font-serif">{events.length}</h3>
            </div>
            <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-1">
              <span className="text-xs font-bold text-[#6B655B]">Gallery</span>
              <h3 className="text-2xl font-extrabold text-[#D4AF37] font-serif">{gallery.length}</h3>
            </div>
            <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-1">
              <span className="text-xs font-bold text-[#6B655B]">Job Openings</span>
              <h3 className="text-2xl font-extrabold text-red-700 font-serif">{jobs.length}</h3>
            </div>
          </div>

          <div className="bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-4">
            <h3 className="text-base font-bold font-serif text-[#1A2E4C]">Recent Admission Enquiries</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-[#1A2E4C] text-[#FDFBF7]">
                    <th className="p-2.5">Student</th>
                    <th className="p-2.5">Parent</th>
                    <th className="p-2.5">Phone</th>
                    <th className="p-2.5">Class</th>
                    <th className="p-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E2D5]">
                  {enquiries.slice(0, 5).map((enq) => (
                    <tr key={enq.id}>
                      <td className="p-2.5 font-bold text-[#1A2E4C]">{enq.studentName}</td>
                      <td className="p-2.5 text-[#2D2A26]">{enq.parentName}</td>
                      <td className="p-2.5 text-[#2D2A26]">{enq.phone}</td>
                      <td className="p-2.5 font-semibold text-[#D4AF37]">{enq.grade}</td>
                      <td className="p-2.5">
                        <span className="bg-[#F5F2EA] text-[#1A2E4C] px-2 py-0.5 rounded font-bold text-[10px] border border-[#E8E2D5]">
                          {enq.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Pane 2: Admission Enquiries Manager */}
      {activeCmsTab === 'enquiries' && (
        <div className="bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-4 animate-fadeIn">
          <h3 className="text-base font-bold font-serif text-[#1A2E4C]">Manage Submitted Admission Enquiries</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#1A2E4C] text-[#FDFBF7]">
                  <th className="p-2.5">Date</th>
                  <th className="p-2.5">Student & Parent</th>
                  <th className="p-2.5">Contact</th>
                  <th className="p-2.5">Class</th>
                  <th className="p-2.5">Message / Route</th>
                  <th className="p-2.5">Status</th>
                  <th className="p-2.5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E2D5]">
                {enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-[#F5F2EA]">
                    <td className="p-2.5 text-[#6B655B]">{enq.date}</td>
                    <td className="p-2.5 font-bold text-[#1A2E4C]">
                      {enq.studentName}
                      <span className="block text-[10px] text-[#6B655B] font-normal">P: {enq.parentName}</span>
                    </td>
                    <td className="p-2.5">
                      <a href={`tel:${enq.phone}`} className="text-[#1A2E4C] font-bold">{enq.phone}</a>
                      <span className="block text-[10px] text-[#6B655B]">{enq.email}</span>
                    </td>
                    <td className="p-2.5 font-bold text-[#D4AF37]">{enq.grade}</td>
                    <td className="p-2.5 text-[#2D2A26] max-w-xs truncate">{enq.message}</td>
                    <td className="p-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                        enq.status === 'Pending' ? 'bg-[#F5F2EA] text-[#D4AF37] border-[#D4AF37]' :
                        enq.status === 'Contacted' ? 'bg-[#F5F2EA] text-[#1A2E4C] border-[#1A2E4C]' : 'bg-[#F5F2EA] text-emerald-800 border-emerald-300'
                      }`}>
                        {enq.status}
                      </span>
                    </td>
                    <td className="p-2.5">
                      <select
                        value={enq.status}
                        onChange={(e) => updateEnquiryStatus(enq.id, e.target.value as any)}
                        className="text-[10px] p-1 border border-[#E8E2D5] rounded bg-[#FDFBF7] font-semibold"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Admitted">Admitted</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pane 3: Contact Messages Manager */}
      {activeCmsTab === 'messages' && (
        <div className="bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-4 animate-fadeIn">
          <h3 className="text-base font-bold font-serif text-[#1A2E4C]">Manage Parent Messages</h3>

          <div className="space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`p-4 rounded-xl border space-y-2 ${msg.isRead ? 'bg-[#F5F2EA] border-[#E8E2D5]' : 'bg-[#F5F2EA] border-[#D4AF37]'}`}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#1A2E4C]">{msg.name} ({msg.phone})</span>
                  <span className="text-[#6B655B]">{msg.date}</span>
                </div>
                <p className="text-xs font-bold text-[#D4AF37]">Subject: {msg.subject}</p>
                <p className="text-xs text-[#2D2A26]">{msg.message}</p>

                <div className="pt-2 flex items-center justify-between border-t border-[#E8E2D5] text-[11px]">
                  <button
                    onClick={() => markMessageRead(msg.id)}
                    className="text-[#1A2E4C] font-bold hover:underline"
                  >
                    {msg.isRead ? 'Marked Read' : 'Mark as Read'}
                  </button>

                  <button
                    onClick={() => deleteMessage(msg.id)}
                    className="text-red-700 font-bold hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pane 4: News Manager */}
      {activeCmsTab === 'news' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-[#FDFBF7] rounded-2xl p-6 border border-[#E8E2D5] shadow-sm space-y-4">
            <h3 className="text-base font-bold font-serif text-[#1A2E4C] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#D4AF37]" />
              <span>Post New Notice / Circular</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <input
                type="text"
                placeholder="Notice Title"
                value={newNews.title}
                onChange={(e) => setNewNews({ ...newNews, title: e.target.value })}
                className="p-2.5 border border-[#E8E2D5] rounded-xl bg-[#FDFBF7]"
              />
              <select
                value={newNews.category}
                onChange={(e) => setNewNews({ ...newNews, category: e.target.value as any })}
                className="p-2.5 border border-[#E8E2D5] rounded-xl bg-[#FDFBF7]"
              >
                <option value="Circular">Circular</option>
                <option value="Important Notice">Important Notice</option>
                <option value="Examination">Examination</option>
                <option value="Event Alert">Event Alert</option>
                <option value="General">General</option>
              </select>
            </div>

            <textarea
              rows={2}
              placeholder="Notice Body Description..."
              value={newNews.description}
              onChange={(e) => setNewNews({ ...newNews, description: e.target.value })}
              className="w-full p-2.5 border border-[#E8E2D5] rounded-xl text-xs bg-[#FDFBF7]"
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-bold text-[#2D2A26]">
                <input
                  type="checkbox"
                  checked={newNews.isImportant}
                  onChange={(e) => setNewNews({ ...newNews, isImportant: e.target.checked })}
                  className="rounded text-[#D4AF37]"
                />
                <span>Mark as Urgent Notice (Ticker / Red Badge)</span>
              </label>

              <button
                onClick={() => {
                  if (newNews.title) {
                    addNews(newNews);
                    setNewNews({ title: '', category: 'Circular', description: '', isImportant: false, date: 'Today' });
                  }
                }}
                className="bg-[#D4AF37] hover:bg-[#B89528] text-[#0A1629] font-bold px-4 py-2 rounded-xl text-xs"
              >
                Publish Notice
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {news.map((n) => (
              <div key={n.id} className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E8E2D5] flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#D4AF37]">{n.category}</span> - <span className="font-bold text-[#1A2E4C]">{n.title}</span>
                  <p className="text-[11px] text-[#6B655B]">{n.date}</p>
                </div>
                <button
                  onClick={() => deleteNews(n.id)}
                  className="text-red-700 p-2 hover:bg-[#F5F2EA] rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pane 10: PHP & MySQL Database Files Overview */}
      {activeCmsTab === 'db' && (
        <div className="bg-[#1A2E4C] text-[#FDFBF7] rounded-2xl p-6 border border-[#D4AF37]/30 space-y-4 animate-fadeIn">
          <h3 className="text-lg font-bold font-serif text-[#FDFBF7] flex items-center gap-2">
            <Database className="w-5 h-5 text-[#D4AF37]" />
            <span>LAMP / PHP & MySQL Database Files</span>
          </h3>

          <p className="text-xs leading-relaxed text-[#E8E2D5]">
            For native cPanel or LAMP server deployments, clean database schema scripts and PDO connection helpers are automatically generated in the workspace root directory:
          </p>

          <div className="p-4 bg-[#0A1629] rounded-xl space-y-2 text-xs font-mono border border-[#D4AF37]/30">
            <p className="text-[#D4AF37]">📂 /database/schema.sql (Complete MySQL database structure for golden_future_school)</p>
            <p className="text-[#D4AF37]">📂 /includes/db.php (PDO Connection & CSRF / XSS Security Helper)</p>
          </div>

          <div className="pt-2 flex items-center gap-4">
            <button
              onClick={resetToDefaultData}
              className="bg-red-700 hover:bg-red-800 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors"
            >
              Reset CMS Data To Factory Defaults
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

