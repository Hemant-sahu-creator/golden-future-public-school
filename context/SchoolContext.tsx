'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SchoolInfo,
  SlideItem,
  NewsNotice,
  SchoolEvent,
  FacilityItem,
  GalleryItem,
  CareerJob,
  DownloadFile,
  AdmissionEnquiry,
  ContactMessage,
  TestimonialItem
} from '@/lib/types';

import {
  initialSchoolInfo,
  initialSlides,
  initialNews,
  initialEvents,
  initialFacilities,
  initialGallery,
  initialJobs,
  initialDownloads,
  initialTestimonials,
  initialAdmissionEnquiries,
  initialContactMessages
} from '@/lib/initialData';

interface SchoolContextType {
  schoolInfo: SchoolInfo;
  slides: SlideItem[];
  news: NewsNotice[];
  events: SchoolEvent[];
  facilities: FacilityItem[];
  gallery: GalleryItem[];
  jobs: CareerJob[];
  downloads: DownloadFile[];
  testimonials: TestimonialItem[];
  enquiries: AdmissionEnquiry[];
  messages: ContactMessage[];
  isAdminLoggedIn: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  loginAdmin: (pass: string) => boolean;
  logoutAdmin: () => void;
  addAdmissionEnquiry: (enquiry: Omit<AdmissionEnquiry, 'id' | 'date' | 'status'>) => void;
  addContactMessage: (msg: Omit<ContactMessage, 'id' | 'date' | 'isRead'>) => void;
  updateEnquiryStatus: (id: string, status: AdmissionEnquiry['status']) => void;
  markMessageRead: (id: string) => void;
  deleteMessage: (id: string) => void;
  addNews: (item: Omit<NewsNotice, 'id'>) => void;
  deleteNews: (id: string) => void;
  addEvent: (item: Omit<SchoolEvent, 'id'>) => void;
  deleteEvent: (id: string) => void;
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
  addSlide: (slide: Omit<SlideItem, 'id'>) => void;
  deleteSlide: (id: string) => void;
  addJob: (job: Omit<CareerJob, 'id'>) => void;
  deleteJob: (id: string) => void;
  addDownload: (file: Omit<DownloadFile, 'id'>) => void;
  deleteDownload: (id: string) => void;
  updateSchoolInfo: (info: Partial<SchoolInfo>) => void;
  resetToDefaultData: () => void;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTabState] = useState<string>('home');
  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gfps_school_info');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return initialSchoolInfo;
  });

  const [slides, setSlides] = useState<SlideItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gfps_slides');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return initialSlides;
  });

  const [news, setNews] = useState<NewsNotice[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gfps_news');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return initialNews;
  });

  const [events, setEvents] = useState<SchoolEvent[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gfps_events');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return initialEvents;
  });

  const [facilities, setFacilities] = useState<FacilityItem[]>(initialFacilities);

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gfps_gallery');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return initialGallery;
  });

  const [jobs, setJobs] = useState<CareerJob[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gfps_jobs');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return initialJobs;
  });

  const [downloads, setDownloads] = useState<DownloadFile[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gfps_downloads');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return initialDownloads;
  });

  const [testimonials] = useState<TestimonialItem[]>(initialTestimonials);

  const [enquiries, setEnquiries] = useState<AdmissionEnquiry[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gfps_enquiries');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return initialAdmissionEnquiries;
  });

  const [messages, setMessages] = useState<ContactMessage[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gfps_messages');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return initialContactMessages;
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('gfps_admin_auth') === 'true';
    }
    return false;
  });

  // Synchronize activeTab with URL hash for deep linking
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setActiveTabState(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    window.location.hash = tab;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync back to local storage
  useEffect(() => {
    try {
      localStorage.setItem('gfps_news', JSON.stringify(news));
      localStorage.setItem('gfps_events', JSON.stringify(events));
      localStorage.setItem('gfps_gallery', JSON.stringify(gallery));
      localStorage.setItem('gfps_slides', JSON.stringify(slides));
      localStorage.setItem('gfps_jobs', JSON.stringify(jobs));
      localStorage.setItem('gfps_downloads', JSON.stringify(downloads));
      localStorage.setItem('gfps_enquiries', JSON.stringify(enquiries));
      localStorage.setItem('gfps_messages', JSON.stringify(messages));
      localStorage.setItem('gfps_school_info', JSON.stringify(schoolInfo));
    } catch (e) {
      console.error('Error writing to localStorage:', e);
    }
  }, [news, events, gallery, slides, jobs, downloads, enquiries, messages, schoolInfo]);

  const loginAdmin = (pass: string) => {
    if (pass === 'admin123' || pass === 'admin') {
      setIsAdminLoggedIn(true);
      localStorage.setItem('gfps_admin_auth', 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('gfps_admin_auth');
  };

  const addAdmissionEnquiry = (enquiry: Omit<AdmissionEnquiry, 'id' | 'date' | 'status'>) => {
    const newEnquiry: AdmissionEnquiry = {
      ...enquiry,
      id: `enq-${Date.now()}`,
      date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      status: 'Pending'
    };
    setEnquiries(prev => [newEnquiry, ...prev]);

    // Send email notification to user's configured email (hsahu8061@gmail.com)
    fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...enquiry,
        recipientEmail: schoolInfo.notificationEmail || 'hsahu8061@gmail.com'
      })
    }).catch(err => console.error('Enquiry notification send failed:', err));
  };

  const addContactMessage = (msg: Omit<ContactMessage, 'id' | 'date' | 'isRead'>) => {
    const newMsg: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      isRead: false
    };
    setMessages(prev => [newMsg, ...prev]);
  };

  const updateEnquiryStatus = (id: string, status: AdmissionEnquiry['status']) => {
    setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status } : e));
  };

  const markMessageRead = (id: string) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, isRead: true } : m));
  };

  const deleteMessage = (id: string) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  const addNews = (item: Omit<NewsNotice, 'id'>) => {
    const newItem: NewsNotice = { ...item, id: `news-${Date.now()}` };
    setNews(prev => [newItem, ...prev]);
  };

  const deleteNews = (id: string) => {
    setNews(prev => prev.filter(n => n.id !== id));
  };

  const addEvent = (item: Omit<SchoolEvent, 'id'>) => {
    const newItem: SchoolEvent = { ...item, id: `event-${Date.now()}` };
    setEvents(prev => [newItem, ...prev]);
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = { ...item, id: `gal-${Date.now()}` };
    setGallery(prev => [newItem, ...prev]);
  };

  const deleteGalleryItem = (id: string) => {
    setGallery(prev => prev.filter(g => g.id !== id));
  };

  const addSlide = (slide: Omit<SlideItem, 'id'>) => {
    const newSlide: SlideItem = { ...slide, id: `slide-${Date.now()}` };
    setSlides(prev => [...prev, newSlide]);
  };

  const deleteSlide = (id: string) => {
    setSlides(prev => prev.filter(s => s.id !== id));
  };

  const addJob = (job: Omit<CareerJob, 'id'>) => {
    const newJob: CareerJob = { ...job, id: `job-${Date.now()}` };
    setJobs(prev => [newJob, ...prev]);
  };

  const deleteJob = (id: string) => {
    setJobs(prev => prev.filter(j => j.id !== id));
  };

  const addDownload = (file: Omit<DownloadFile, 'id'>) => {
    const newFile: DownloadFile = { ...file, id: `dl-${Date.now()}` };
    setDownloads(prev => [newFile, ...prev]);
  };

  const deleteDownload = (id: string) => {
    setDownloads(prev => prev.filter(d => d.id !== id));
  };

  const updateSchoolInfo = (info: Partial<SchoolInfo>) => {
    setSchoolInfo(prev => ({ ...prev, ...info }));
  };

  const resetToDefaultData = () => {
    setSchoolInfo(initialSchoolInfo);
    setSlides(initialSlides);
    setNews(initialNews);
    setEvents(initialEvents);
    setFacilities(initialFacilities);
    setGallery(initialGallery);
    setJobs(initialJobs);
    setDownloads(initialDownloads);
    setEnquiries(initialAdmissionEnquiries);
    setMessages(initialContactMessages);
    localStorage.clear();
  };

  return (
    <SchoolContext.Provider value={{
      schoolInfo,
      slides,
      news,
      events,
      facilities,
      gallery,
      jobs,
      downloads,
      testimonials,
      enquiries,
      messages,
      isAdminLoggedIn,
      activeTab,
      setActiveTab,
      loginAdmin,
      logoutAdmin,
      addAdmissionEnquiry,
      addContactMessage,
      updateEnquiryStatus,
      markMessageRead,
      deleteMessage,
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
      updateSchoolInfo,
      resetToDefaultData
    }}>
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
};
