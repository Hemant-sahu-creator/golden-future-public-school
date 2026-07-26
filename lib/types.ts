export interface SchoolInfo {
  name: string;
  tagline: string;
  affiliation: string;
  affiliationNumber: string;
  schoolCode: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phonePrimary: string;
  phoneSecondary: string;
  email: string;
  notificationEmail: string;
  officeTimings: string;
  principalName: string;
  chairmanName: string;
  whatsappNumber: string;
  mapsEmbedUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
}

export interface SlideItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
}

export interface NewsNotice {
  id: string;
  title: string;
  date: string;
  category: 'Circular' | 'Important Notice' | 'Examination' | 'General' | 'Event Alert';
  description: string;
  isImportant: boolean;
  pdfUrl?: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  category: 'Annual Function' | 'Sports Day' | 'Celebrations' | 'Exhibition' | 'Academic';
  imageUrl: string;
  isUpcoming: boolean;
}

export interface FacilityItem {
  id: string;
  title: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  imageUrl: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Annual Function' | 'Sports Day' | 'Celebrations' | 'Science Fair' | 'Campus Life';
  type: 'photo' | 'video';
  url: string;
  thumbnailUrl?: string;
  date: string;
}

export interface CareerJob {
  id: string;
  title: string;
  department: string;
  qualification: string;
  experience: string;
  lastDate: string;
  status: 'Open' | 'Closed';
  description: string;
  responsibilities: string[];
}

export interface DownloadFile {
  id: string;
  title: string;
  category: 'Prospectus' | 'Syllabus' | 'Sample Papers' | 'Homework' | 'Forms' | 'Date Sheet';
  size: string;
  date: string;
  fileUrl: string;
  type: string;
}

export interface AdmissionEnquiry {
  id: string;
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  grade: string;
  message: string;
  date: string;
  status: 'Pending' | 'Contacted' | 'Admitted' | 'Closed';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  isRead: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  text: string;
  rating: number;
}
