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
} from './types';

export const initialSchoolInfo: SchoolInfo = {
  name: "Golden Future Public School",
  tagline: "Empowering Minds, Shaping Brighter Futures",
  affiliation: "Recognised by Govt. & CBSE Pattern English Medium School",
  affiliationNumber: "CBSE/AFF/2130982",
  schoolCode: "60412",
  address: "Village Aghapur, H Block Road, Sector 41",
  city: "Noida",
  state: "Uttar Pradesh",
  pincode: "201303",
  phonePrimary: "+91 98914 05845",
  phoneSecondary: "+91 93124 78794",
  email: "goldenfuturesschool@gmail.com",
  notificationEmail: "hsahu8061@gmail.com",
  officeTimings: "Monday - Saturday: 8:00 AM - 3:30 PM",
  principalName: "Mrs. Savita Sharma (M.A., B.Ed.)",
  chairmanName: "Shri R. K. Rathore / Dir. Umesh Jee",
  whatsappNumber: "919891405845",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.6063510255146!2d77.3621431!3d28.5515431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5e326aa33cd%3A0x86bb66a877be1c15!2sGolden%20Future%20Public%20School!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  facebookUrl: "https://facebook.com",
  youtubeUrl: "https://youtube.com",
  instagramUrl: "https://instagram.com"
};

export const initialSlides: SlideItem[] = [
  {
    id: "slide-1",
    title: "Nurturing Future Leaders with Academic Excellence",
    subtitle: "State-of-the-art smart classrooms, computer education, and holistic development in Noida Sector 41.",
    badge: "ADMISSIONS OPEN 2026-27",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600&auto=format&fit=crop",
    ctaText: "Apply Online Now",
    ctaLink: "#admission"
  },
  {
    id: "slide-2",
    title: "Modern Computer Labs & Digital Education",
    subtitle: "Empowering students with Rajiv Gandhi Computer Saksharta Mission courses, DTP, and modern coding skills.",
    badge: "TECH & INNOVATION",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop",
    ctaText: "Explore Facilities",
    ctaLink: "#facilities"
  },
  {
    id: "slide-3",
    title: "Co-Curricular, Sports & Personality Growth",
    subtitle: "Encouraging sports, creative arts, dance, music, and public speaking for confidence and leadership.",
    badge: "HOLISTIC GROWTH",
    imageUrl: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1600&auto=format&fit=crop",
    ctaText: "View Campus Life",
    ctaLink: "#gallery"
  }
];

export const initialNews: NewsNotice[] = [
  {
    id: "news-1",
    title: "Registration & Admissions Open for Academic Session 2026-2027 (Nursery to Class X)",
    date: "July 20, 2026",
    category: "Important Notice",
    description: "Parents seeking admission for their wards can fill out the online enquiry form or visit the school administrative office during working hours.",
    isImportant: true,
    pdfUrl: "#"
  },
  {
    id: "news-2",
    title: "Annual Sports Day Competition & Athletic Championship Announced",
    date: "July 18, 2026",
    category: "Event Alert",
    description: "The inter-house sports events will be held next month. All house captains and participants must submit their entries to the sports department.",
    isImportant: true,
    pdfUrl: "#"
  },
  {
    id: "news-3",
    title: "Circular Regarding Periodic Test-1 Datesheet and Syllabus",
    date: "July 12, 2026",
    category: "Examination",
    description: "Download the complete subject-wise syllabus and exam datesheet for Classes I to X from the Downloads section.",
    isImportant: false,
    pdfUrl: "#"
  },
  {
    id: "news-4",
    title: "Spoken English & Computer Skill Certification Workshop",
    date: "July 05, 2026",
    category: "Circular",
    description: "In collaboration with RGCSM, special weekend certification modules in computer applications and spoken English commence this Saturday.",
    isImportant: false,
    pdfUrl: "#"
  },
  {
    id: "news-5",
    title: "Mandatory Parent-Teacher Meeting (PTM) for Classes VI to X",
    date: "June 28, 2026",
    category: "General",
    description: "PTM is scheduled for Saturday from 8:30 AM to 11:30 AM. Attendance is compulsory to review academic progress.",
    isImportant: false,
    pdfUrl: "#"
  }
];

export const initialEvents: SchoolEvent[] = [
  {
    id: "event-1",
    title: "Independence Day Cultural Extravaganza & Parade",
    date: "August 15, 2026",
    time: "08:30 AM - 12:30 PM",
    venue: "School Main Grounds",
    description: "Flag hoisting ceremony followed by patriotic song performances, traditional dance, skit on freedom fighters, and prize distribution.",
    category: "Celebrations",
    imageUrl: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=800&auto=format&fit=crop",
    isUpcoming: true
  },
  {
    id: "event-2",
    title: "Annual Science & Technology Innovation Expo 2026",
    date: "September 10, 2026",
    time: "09:30 AM - 02:00 PM",
    venue: "Activity Hall & Science Lab",
    description: "Students display working models on renewable energy, robotics, AI applications, and environmental sustainability.",
    category: "Exhibition",
    imageUrl: "https://images.unsplash.com/photo-1564069114553-7215e1ff1890?q=80&w=800&auto=format&fit=crop",
    isUpcoming: true
  },
  {
    id: "event-3",
    title: "Inter-House Drama, Music & Dance Competition",
    date: "October 02, 2026",
    time: "10:00 AM - 01:30 PM",
    venue: "Auditorium Hall",
    description: "A grand showcase of classical music, folk dance, and theatrical plays celebrating Indian heritage and unity in diversity.",
    category: "Annual Function",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop",
    isUpcoming: true
  },
  {
    id: "event-4",
    title: "Annual Sports Day & Athletic Meet",
    date: "February 20, 2026",
    time: "08:00 AM - 03:00 PM",
    venue: "Sports Complex & Track Field",
    description: "Track races, march past, gymnastics display, tug of war, and trophy distribution for champions.",
    category: "Sports Day",
    imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800&auto=format&fit=crop",
    isUpcoming: false
  }
];

export const initialFacilities: FacilityItem[] = [
  {
    id: "fac-1",
    title: "Smart Digital Classrooms",
    iconName: "Monitor",
    shortDesc: "Interactive flat boards, visualizers, and multimedia lessons to make learning intuitive.",
    fullDesc: "Every classroom at Golden Future Public School is equipped with high-definition interactive smart boards, audio-visual technology, and rich animated curricula aligned with CBSE standards.",
    imageUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=800&auto=format&fit=crop",
    features: ["Interactive Whiteboards", "Audio-Visual Modules", "Ergonomic Furniture", "Climate Control & Ventilation"]
  },
  {
    id: "fac-2",
    title: "Modern Computer Lab (RGCSM)",
    iconName: "Laptop",
    shortDesc: "High-speed internet workstations, coding, DTP, and computer saksharta mission modules.",
    fullDesc: "Our computer laboratory features dual-core and i5 systems, high-speed fiber internet, graphics software, coding tools (Python, HTML, C++), and skill certifications.",
    imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop",
    features: ["1:1 Computer Ratio during lab hours", "High Speed Optical Fiber", "Spoken English & DTP Software", "UPS Power Backup"]
  },
  {
    id: "fac-3",
    title: "Enriched Library & Reading Hall",
    iconName: "BookOpen",
    shortDesc: "Thousands of books, encyclopedias, reference guides, journals, and quiet reading zones.",
    fullDesc: "A treasure trove of knowledge housing academic references, fiction, storybooks, competitive exam guides, national newspapers, and educational magazines.",
    imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800&auto=format&fit=crop",
    features: ["5,000+ Books & Periodicals", "e-Library Portal", "Quiet Reading Cubicles", "Monthly Book Club & Quiz"]
  },
  {
    id: "fac-4",
    title: "Composite Science Laboratory",
    iconName: "FlaskConical",
    shortDesc: "Hands-on Physics, Chemistry, and Biology equipment adhering to safety standards.",
    fullDesc: "Equipped with modern apparatus, microscopes, chemical reagents, skeletal models, and safety gear, allowing students to conduct experiments safely under teacher supervision.",
    imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop",
    features: ["Full Safety Apparatus & First Aid", "Precision Measuring Equipment", "Interactive Demonstration Table", "Individual Student Workstations"]
  },
  {
    id: "fac-5",
    title: "Sports & Fitness Infrastructure",
    iconName: "Trophy",
    shortDesc: "Badminton, Volleyball, Cricket nets, Table Tennis, Chess, Carrom, and Taekwondo training.",
    fullDesc: "Physical fitness is an integral core of our curriculum. Trained sports coaches mentor students in indoor and outdoor games, emphasizing team spirit and discipline.",
    imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623266010b?q=80&w=800&auto=format&fit=crop",
    features: ["Qualified Physical Instructors", "Outdoor Turf Arena", "Indoor Games Arena", "Annual Athletic Tournaments"]
  },
  {
    id: "fac-6",
    title: "Music & Performing Arts Room",
    iconName: "Music",
    shortDesc: "Keyboard, Harmonium, Tabla, Drums, and vocal training under expert instruction.",
    fullDesc: "Unleashing creative potential through Indian classical vocals, western instruments, patriotic songs, and choir performances.",
    imageUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop",
    features: ["Acoustically Treated Studio", "Traditional & Modern Instruments", "Choir Training", "Stage Performance Opportunities"]
  },
  {
    id: "fac-7",
    title: "Creative Dance & Drama Studio",
    iconName: "Sparkles",
    shortDesc: "Classical, Folk, and contemporary dance choreography with mirrors and sound setup.",
    fullDesc: "Spacious dance room where students build flexibility, rhythm, expression, and cultural appreciation.",
    imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop",
    features: ["Full Length Practice Mirrors", "Surround Sound Audio", "Folk & Classical Choreography", "Costume Wardrobe Support"]
  },
  {
    id: "fac-8",
    title: "Safe Transport Fleet (GPS Enabled)",
    iconName: "Bus",
    shortDesc: "Covering Noida sectors, Greater Noida West, and surrounding areas with attendant.",
    fullDesc: "Our school buses and vans are fitted with real-time GPS tracking, speed governors, first aid kits, and verified lady attendants for complete student security.",
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop",
    features: ["GPS Live Location Tracking", "CCTV Inside Vehicles", "Female Bus Attendants", "Emergency Communication System"]
  },
  {
    id: "fac-9",
    title: "24x7 CCTV Monitored Secure Campus",
    iconName: "ShieldCheck",
    shortDesc: "Over 64 HD night-vision cameras monitoring all entry, exit, corridors, and play fields.",
    fullDesc: "Student safety is non-negotiable. Continuous surveillance, visitor gate passes, and security guards ensure a protected environment.",
    imageUrl: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=800&auto=format&fit=crop",
    features: ["64+ HD Surveillance Cameras", "Visitor Verification Portal", "Fire Extinguishers & Evacuation Routes", "First Aid Room & Nurse"]
  },
  {
    id: "fac-10",
    title: "Activity & Craft Creative Hub",
    iconName: "Palette",
    shortDesc: "Art, Craft, Clay Modeling, Origami, Public Speaking, and Club activities.",
    fullDesc: "Hands-on creative expression room where children paint, build models, design posters, and develop fine motor skills.",
    imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop",
    features: ["Exhibition Wall Displays", "Sculpting & Drawing Supplies", "Debate & Drama Rehearsal Area", "Eco Club Workshops"]
  }
];

export const initialGallery: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Students Receiving Learning Kits & Awards",
    category: "Annual Function",
    type: "photo",
    url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    date: "2026-03-15"
  },
  {
    id: "gal-2",
    title: "Main School Building Gate & Reception View",
    category: "Campus Life",
    type: "photo",
    url: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1200&auto=format&fit=crop",
    date: "2026-02-10"
  },
  {
    id: "gal-3",
    title: "Interactive Smart Class Session in Progress",
    category: "Campus Life",
    type: "photo",
    url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1200&auto=format&fit=crop",
    date: "2026-04-05"
  },
  {
    id: "gal-4",
    title: "Independence Day Cultural Dance Performance",
    category: "Celebrations",
    type: "photo",
    url: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=1200&auto=format&fit=crop",
    date: "2025-08-15"
  },
  {
    id: "gal-5",
    title: "Annual Sports Meet Track Race Champions",
    category: "Sports Day",
    type: "photo",
    url: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1200&auto=format&fit=crop",
    date: "2026-02-20"
  },
  {
    id: "gal-6",
    title: "Science Exhibition Robotics Working Model",
    category: "Science Fair",
    type: "photo",
    url: "https://images.unsplash.com/photo-1564069114553-7215e1ff1890?q=80&w=1200&auto=format&fit=crop",
    date: "2025-11-10"
  },
  {
    id: "gal-7",
    title: "Computer Saksharta Mission Practical Exam",
    category: "Campus Life",
    type: "photo",
    url: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop",
    date: "2026-01-18"
  },
  {
    id: "gal-8",
    title: "Republic Day Parade & Flag Hoisting Highlights",
    category: "Celebrations",
    type: "photo",
    url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop",
    date: "2026-01-26"
  }
];

export const initialJobs: CareerJob[] = [
  {
    id: "job-1",
    title: "TGT Mathematics (Class VI - X)",
    department: "Academics - Secondary",
    qualification: "M.Sc. / B.Sc. with B.Ed. and CTET Qualified",
    experience: "2-5 years teaching experience in CBSE English Medium School",
    lastDate: "August 10, 2026",
    status: "Open",
    description: "Looking for an energetic, CTET-qualified Math teacher proficient in conceptual teaching, lesson planning, and smart board technology integration.",
    responsibilities: [
      "Conduct daily interactive mathematics lessons for classes VI to X",
      "Prepare diagnostic test papers, worksheets, and remedial strategies",
      "Maintain student academic performance records and participate in PTMs"
    ]
  },
  {
    id: "job-2",
    title: "Computer Teacher & Lab Incharge",
    department: "Computer Science",
    qualification: "BCA / MCA / B.Tech Computer Science / PGDCA",
    experience: "1-3 years experience in school computer lab & DTP training",
    lastDate: "August 15, 2026",
    status: "Open",
    description: "Responsible for teaching basic computer concepts, Python/HTML, managing computer lab hardware, and coordinating RGCSM skill modules.",
    responsibilities: [
      "Teach computer syllabus to primary and middle classes",
      "Maintain computer hardware, network, and software installations",
      "Assist administrative office with digital documentation"
    ]
  },
  {
    id: "job-3",
    title: "PRT Primary Teacher (All Subjects)",
    department: "Primary Section",
    qualification: "Graduate with D.El.Ed / NTT / B.Ed",
    experience: "Minimum 1 year teaching primary students",
    lastDate: "August 20, 2026",
    status: "Open",
    description: "Dynamic primary educator with excellent command over English and child psychology to handle foundational learning.",
    responsibilities: [
      "Class teacher responsibilities for primary section",
      "Organize activity-based learning and creative projects",
      "Maintain close liaison with parents regarding child development"
    ]
  },
  {
    id: "job-4",
    title: "Physical Education Instructor (PTI)",
    department: "Sports Department",
    qualification: "B.P.Ed / M.P.Ed",
    experience: "2+ years coaching experience in sports & athletics",
    lastDate: "August 25, 2026",
    status: "Open",
    description: "Energetic sports teacher to train students in athletics, basketball, volleyball, taekwondo, and march past.",
    responsibilities: [
      "Conduct daily physical drill and sports coaching",
      "Organize annual sports day and inter-school tournament participations",
      "Maintain sports equipment inventory and health fitness logs"
    ]
  }
];

export const initialDownloads: DownloadFile[] = [
  {
    id: "dl-1",
    title: "School Prospectus & Information Brochure 2026-27",
    category: "Prospectus",
    size: "2.8 MB",
    date: "July 2026",
    fileUrl: "#",
    type: "PDF"
  },
  {
    id: "dl-2",
    title: "Class I to X Complete Subject-Wise Syllabus 2026-27",
    category: "Syllabus",
    size: "1.4 MB",
    date: "April 2026",
    fileUrl: "#",
    type: "PDF"
  },
  {
    id: "dl-3",
    title: "Student Admission & Registration Application Form",
    category: "Forms",
    size: "450 KB",
    date: "2026-27",
    fileUrl: "#",
    type: "PDF"
  },
  {
    id: "dl-4",
    title: "Periodic Test-1 Date Sheet & Exam Guidelines",
    category: "Date Sheet",
    size: "320 KB",
    date: "July 2026",
    fileUrl: "#",
    type: "PDF"
  },
  {
    id: "dl-5",
    title: "School Uniform Code & Book List Guidelines",
    category: "Forms",
    size: "680 KB",
    date: "April 2026",
    fileUrl: "#",
    type: "PDF"
  },
  {
    id: "dl-6",
    title: "Summer Vacation Holiday Homework Worksheet Package",
    category: "Homework",
    size: "3.1 MB",
    date: "May 2026",
    fileUrl: "#",
    type: "PDF"
  }
];

export const initialTestimonials: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Mr. Rajesh Verma",
    role: "Parent of Class VIII Student",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
    text: "Golden Future Public School has transformed my child's confidence. The smart classes and personal attention from teachers are outstanding. Truly the best school in Sector 41 Noida!",
    rating: 5
  },
  {
    id: "test-2",
    name: "Mrs. Meenakshi Gupta",
    role: "Parent of Class V Student",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop",
    text: "The combination of strict discipline, computer courses, and affectionate guidance makes this school unique. The transport and security facilities give total peace of mind.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Aman Preet Singh",
    role: "Alumnus (Batch 2022) - Software Engineer",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
    text: "My foundation in computers started in the school's RGCSM lab. The values and discipline instilled by Rathore Sir and the teachers guided my career to success.",
    rating: 5
  }
];

export const initialAdmissionEnquiries: AdmissionEnquiry[] = [
  {
    id: "enq-101",
    studentName: "Aarav Sharma",
    parentName: "Sanjay Sharma",
    email: "sanjay.sharma@example.com",
    phone: "9876543210",
    grade: "Class VI",
    message: "Interested in admission for session 2026-27. Seeking bus facility from Sector 45 Noida.",
    date: "2026-07-22 10:15 AM",
    status: "Contacted"
  },
  {
    id: "enq-102",
    studentName: "Ananya Patel",
    parentName: "Vikram Patel",
    email: "vikram.p@example.com",
    phone: "9123456789",
    grade: "Class I",
    message: "Query regarding age eligibility and fee structure details.",
    date: "2026-07-23 02:40 PM",
    status: "Pending"
  }
];

export const initialContactMessages: ContactMessage[] = [
  {
    id: "msg-201",
    name: "Deepak Kumar",
    email: "deepak.k@example.com",
    phone: "9811223344",
    subject: "School Transport Route Enquiry",
    message: "Does your school van cover Agahpur village inner roads and Sector 50 Noida?",
    date: "2026-07-21 11:20 AM",
    isRead: true
  }
];
