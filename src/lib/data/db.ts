// Central CMS Data Store for JIT NSS Unit

export interface Statistic {
  id: string;
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: "Forms" | "Manuals" | "Reports" | "Guidelines" | "Posters";
  fileSize: string;
  fileType: string;
  url: string;
}

export interface CampReport {
  id: string;
  title: string;
  type: "Annual Camp" | "Special Camp" | "Village Adoption";
  village: string;
  year: string;
  dates: string;
  volunteersCount: number;
  beneficiariesCount: number;
  highlights: string[];
  pdfUrl: string;
  stats: {
    treesPlanted?: number;
    healthCampAttendees?: number;
    cleaningAreas?: number;
  };
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  category: "Circular" | "Announcement" | "Camp" | "Recruitment";
  isFeatured?: boolean;
  fileUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  year: string;
  awardee: string;
  category: "Individual" | "Unit" | "University" | "Special";
  description: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Photos" | "Camps" | "Events" | "Awards";
  imageUrl: string;
  date: string;
  location: string;
}

export interface TeamMember {
  id: string;
  name: string;
  position: "Programme Officer" | "Assistant Programme Officer" | "Student Coordinator" | "Core Member" | "Committee Head" | "Volunteer Leader";
  department: string;
  year?: string;
  photo: string;
  bio: string;
  socials: {
    linkedin?: string;
    email?: string;
    instagram?: string;
  };
}

export interface NSSEvent {
  id: string;
  title: string;
  description: string;
  category: "Blood Donation" | "Tree Plantation" | "Cleanliness Drive" | "Health Awareness" | "Village Adoption" | "Women Empowerment" | "National Celebration" | "Disaster Relief";
  date: string;
  time: string;
  location: string;
  participants: number;
  hoursServed: number;
  imageUrl: string; // instagram post size images (1080x1350 or 4:5 ratio) where possible
  isUpcoming: boolean;
  status: "Completed" | "Scheduled" | "Ongoing";
}

export interface Certificate {
  id: string; // Certificate ID like JITNSS-2026-XXXX
  studentName: string;
  department: string;
  year: string;
  event: string;
  hoursServed: number;
  issueDate: string;
  qrCodeValue: string;
  status: "Valid" | "Revoked" | "Expired";
}

export interface JoinRequest {
  id: string;
  name: string;
  department: string;
  year: string;
  email: string;
  phone: string;
  skills: string;
  interests: string[];
  availability: string;
  whyJoin: string;
  photoUrl: string;
  submittedAt: string;
  status: "Pending" | "Approved" | "Rejected";
}

export const DEFAULT_STATISTICS: Statistic[] = [
  { id: "stat-1", label: "Active Volunteers", value: 1000, suffix: "+", icon: "Users" },
  { id: "stat-2", label: "Activities Conducted", value: 100, suffix: "+", icon: "CalendarRange" },
  { id: "stat-3", label: "Camps Organized", value: 50, suffix: "+", icon: "Tent" },
  { id: "stat-4", label: "Service Hours", value: 10000, suffix: "+", icon: "Clock" },
  { id: "stat-5", label: "Trees Planted", value: 2500, suffix: "+", icon: "Trees" },
  { id: "stat-6", label: "Blood Units Donated", value: 450, suffix: "+", icon: "HeartHandshake" },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Amit Sharma",
    role: "NSS Volunteer (BE CSE, Final Year)",
    quote: "NSS at JIT changed my perspective on life. From organizing blood camps to staying in adopted villages, the experience taught me leadership, humility, and what it truly means to serve society.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amit"
  },
  {
    id: "test-2",
    name: "Dr. Madhavi Wairagade",
    role: "Director, JIT Nagpur",
    quote: "Our NSS Unit has consistently demonstrated commitment to community upliftment. They inspire our students to look beyond academic achievements and cultivate strong moral character.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Madhavi"
  },
  {
    id: "test-3",
    name: "Ramesh Patil",
    role: "Sarpanch, Adopted Village (Lonara)",
    quote: "The NSS volunteers from Jhulelal Institute of Technology spent 7 days in our village. They constructed soak pits, cleaned the school compound, and spread digital literacy. We are deeply grateful.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh"
  },
  {
    id: "test-4",
    name: "Sneha Deshmukh",
    role: "NSS Core Coordinator (BE ETC, Third Year)",
    quote: "Being a student coordinator of NSS JIT helped me discover my potential. Working as a team on the Clean India Drive was both challenging and incredibly rewarding.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha"
  }
];

export const DEFAULT_DOWNLOADS: DownloadItem[] = [
  { id: "dl-1", title: "NSS Registration Form (Fresh Enrollment)", category: "Forms", fileSize: "124 KB", fileType: "PDF", url: "/documents/nss-registration.pdf" },
  { id: "dl-2", title: "Official NSS Manual & Guidelines - Govt of India", category: "Manuals", fileSize: "2.4 MB", fileType: "PDF", url: "/documents/nss-manual-2026.pdf" },
  { id: "dl-3", title: "Annual NSS Activity Report 2025-26", category: "Reports", fileSize: "1.8 MB", fileType: "PDF", url: "/documents/annual-report-25-26.pdf" },
  { id: "dl-4", title: "Cleanliness Drive Campaign Poster template", category: "Posters", fileSize: "840 KB", fileType: "PNG", url: "/documents/cleanliness-poster.png" },
  { id: "dl-5", title: "Volunteer Merit Certificate Application Guidelines", category: "Guidelines", fileSize: "320 KB", fileType: "PDF", url: "/documents/certificate-guidelines.pdf" }
];

export const DEFAULT_CAMP_REPORTS: CampReport[] = [
  {
    id: "camp-1",
    title: "Special 7-Day Residential Youth Camp 2026",
    type: "Special Camp",
    village: "Lonara Village, Nagpur",
    year: "2026",
    dates: "Jan 12, 2026 - Jan 18, 2026",
    volunteersCount: 75,
    beneficiariesCount: 450,
    highlights: [
      "Digital Literacy drive for village schoolchildren",
      "Free medical checkup camp & distribution of essential medicines",
      "Street plays (Nukkad Natak) on Superstition and Hygiene Awareness",
      "Construction of 12 soak pits for wastewater management"
    ],
    pdfUrl: "/documents/reports/special-camp-lonara-2026.pdf",
    stats: { treesPlanted: 150, healthCampAttendees: 180, cleaningAreas: 5 }
  },
  {
    id: "camp-2",
    title: "Village Cleanliness & Water Literacy Camp 2025",
    type: "Village Adoption",
    village: "Gumthi Village, Nagpur",
    year: "2025",
    dates: "Oct 02, 2025 - Oct 08, 2025",
    volunteersCount: 50,
    beneficiariesCount: 320,
    highlights: [
      "Plastic-Free village campaign and collection drive",
      "Rainwater harvesting awareness assemblies",
      "Renovation of the village community library and wall-painting",
      "Health & Hygiene checkup for village women"
    ],
    pdfUrl: "/documents/reports/clean-camp-gumthi-2025.pdf",
    stats: { treesPlanted: 80, healthCampAttendees: 95, cleaningAreas: 3 }
  }
];

export const DEFAULT_NEWS: NewsItem[] = [
  {
    id: "news-1",
    title: "Join JIT NSS Unit - Enrollment Open for 2026-27 Batch",
    content: "Jhulelal Institute of Technology NSS Unit invites registrations from fresh batches of BE, MBA, and Polytechnic courses. Grab the opportunity to serve the community, build leadership skills, and earn 10 university incentive marks. Submit online application forms by July 30, 2026.",
    date: "2026-07-10",
    category: "Recruitment",
    isFeatured: true
  },
  {
    id: "news-2",
    title: "Mega Blood Donation Camp on Independence Day",
    content: "In association with GS Medical Hospital & Blood Bank, JIT NSS Unit is organizing a Mega Blood Donation Drive in the Campus Auditorium on August 15, 2026. Free health check-ups and certificates will be provided to all donors. Let us make Independence Day meaningful by donating blood.",
    date: "2026-07-08",
    category: "Camp",
    isFeatured: true
  },
  {
    id: "news-3",
    title: "University Recognition: JIT NSS Awarded Outstanding Unit",
    content: "We are proud to announce that RTM Nagpur University has recognized JIT NSS Unit as the Outstanding NSS Unit for the academic year 2024-25. The Programme Officer and Student Coordinators will receive the award from the Vice-Chancellor on the upcoming Foundation Day ceremony.",
    date: "2026-06-25",
    category: "Announcement"
  },
  {
    id: "news-4",
    title: "Important Circular: Mandatory Meeting for Special Camp Volunteers",
    content: "All selected volunteers for the upcoming weekend health awareness campaign are requested to assemble in Seminar Hall-2 at 2:00 PM on July 14, 2026. Program guidelines, logistics, and duties will be allocated during this briefing session.",
    date: "2026-07-09",
    category: "Circular",
    fileUrl: "/documents/meetings/meeting-circular-14-07.pdf"
  }
];

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    title: "Outstanding NSS Unit Award",
    year: "2025",
    awardee: "JIT NSS Unit",
    category: "University",
    description: "Awarded by RTM Nagpur University for exemplary service in rural community empowerment and successful execution of cleanliness and blood donation drives.",
    icon: "Award"
  },
  {
    id: "ach-2",
    title: "Best NSS Volunteer Award",
    year: "2025",
    awardee: "Sneha Deshmukh (CSE Dept)",
    category: "Individual",
    description: "Awarded at the university level for completing over 240 service hours and spearheading digital literacy campaigns in adopted villages.",
    icon: "UserCheck"
  },
  {
    id: "ach-3",
    title: "Highest Blood Units Collection Trophy",
    year: "2024",
    awardee: "JIT NSS Unit",
    category: "Special",
    description: "Honored by the Government Blood Bank, Nagpur for mobilizing 212 units of blood during a single donation drive, the highest among technical colleges.",
    icon: "Heart"
  },
  {
    id: "ach-4",
    title: "Swachh Bharat Clean Campus Recognition",
    year: "2024",
    awardee: "Jhulelal Institute of Technology",
    category: "Unit",
    description: "Received special citation from local civic authorities for our solid waste management and campus beautification initiatives led by NSS volunteers.",
    icon: "Sparkles"
  }
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  { id: "gal-1", title: "NSS Mega Volunteers Banner", category: "Photos", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.34.56 PM.jpeg", date: "2026-01-15", location: "JIT Ground" },
  { id: "gal-2", title: "Volunteers Group Photo - Lonara Special Camp", category: "Camps", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.13 PM.jpeg", date: "2026-01-16", location: "Lonara Village" },
  { id: "gal-3", title: "Cleanliness Drive Team Assembly", category: "Events", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.14 PM (1).jpeg", date: "2026-02-22", location: "JIT Main Entrance" },
  { id: "gal-4", title: "Tree Plantation Ceremony by Dignitaries", category: "Events", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.14 PM.jpeg", date: "2026-03-05", location: "JIT Gardens" },
  { id: "gal-5", title: "Volunteers Cleaning adopted village school", category: "Camps", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.15 PM (1).jpeg", date: "2026-01-14", location: "Lonara Z.P. School" },
  { id: "gal-6", title: "Blood Donation Camp Volunteers with Medical Team", category: "Events", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.15 PM.jpeg", date: "2026-08-15", location: "JIT Auditorium" },
  { id: "gal-7", title: "Dignitaries lighting lamp for Health Awareness Seminar", category: "Events", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.16 PM (1).jpeg", date: "2025-11-10", location: "JIT Seminar Hall" },
  { id: "gal-8", title: "Volunteer Leadership Training Group", category: "Photos", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.16 PM.jpeg", date: "2025-12-05", location: "RTMNU NSS Office" },
  { id: "gal-9", title: "Road Safety Campaign Rally Banner", category: "Awards", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.06 PM.jpeg", date: "2026-01-20", location: "Nagpur Zero Mile" },
  { id: "gal-10", title: "Women Empowerment Awareness Campaign", category: "Events", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.07 PM (1).jpeg", date: "2026-03-08", location: "Lonara Panchayat Bhavan" },
  { id: "gal-11", title: "NSS Youth Week Rally", category: "Camps", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.07 PM (2).jpeg", date: "2026-01-12", location: "Lonara Village Road" },
  { id: "gal-12", title: "Volunteers holding Save Environment Posters", category: "Events", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.07 PM.jpeg", date: "2026-06-05", location: "Nagpur Tech Park Area" },
  { id: "gal-13", title: "NSS Banner Group Photo", category: "Photos", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.45.20 PM.jpeg", date: "2026-01-17", location: "Adopted Village Center" }
];

export const DEFAULT_TEAM: TeamMember[] = [
  {
    id: "team-1",
    name: "Dr. Manoj Pande",
    position: "Programme Officer",
    department: "Applied Sciences & Humanities",
    bio: "Dedicated academician with 12+ years of experience. Leading the JIT NSS Unit with the philosophy of student empowerment and social responsibility.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=ManojPande",
    socials: {
      linkedin: "https://linkedin.com",
      email: "manoj.pande@jit.edu.in",
      instagram: "https://instagram.com"
    }
  },
  {
    id: "team-2",
    name: "Prof. Priya Borkar",
    position: "Assistant Programme Officer",
    department: "Computer Science & Engineering",
    bio: "Passionate about rural development and mentoring. Coordinates the women empowerment and cleanliness campaigns of the JIT NSS Unit.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=PriyaBorkar",
    socials: {
      linkedin: "https://linkedin.com",
      email: "priya.borkar@jit.edu.in"
    }
  },
  {
    id: "team-3",
    name: "Amit Sharma",
    position: "Student Coordinator",
    department: "Computer Science & Engineering",
    year: "4th Year",
    bio: "Senior NSS Volunteer. Enthusiastic about logistics, community engagement, and making a visual impact through ground level activities.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=AmitSharma",
    socials: {
      linkedin: "https://linkedin.com",
      email: "amit.sharma@student.jit.edu.in",
      instagram: "https://instagram.com"
    }
  },
  {
    id: "team-4",
    name: "Sneha Deshmukh",
    position: "Student Coordinator",
    department: "Electronics & Telecommunication",
    year: "4th Year",
    bio: "Recognized as Best NSS Volunteer. Believes in the power of digital education to transform lives in rural India.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=SnehaDesh",
    socials: {
      linkedin: "https://linkedin.com",
      email: "sneha.deshmukh@student.jit.edu.in"
    }
  },
  {
    id: "team-5",
    name: "Yash Mohite",
    position: "Core Member",
    department: "Mechanical Engineering",
    year: "3rd Year",
    bio: "Leads the Blood Donation Logistics committee. Focused on maximizing community blood bank support and emergency response.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=YashMohite",
    socials: {
      email: "yash.mohite@student.jit.edu.in"
    }
  },
  {
    id: "team-6",
    name: "Nisha Patel",
    position: "Committee Head",
    department: "Information Technology",
    year: "3rd Year",
    bio: "Heads the Creative & PR committee. Managing banners, notifications, newsletters, and official event coverage.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=NishaPatel",
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com"
    }
  }
];

export const DEFAULT_EVENTS: NSSEvent[] = [
  {
    id: "event-1",
    title: "Mega Blood Donation Camp 2026",
    description: "Join hands with GS Hospital and JIT NSS to donate blood. Every drop counts. Let us bring hope and celebrate service this Independence Day.",
    category: "Blood Donation",
    date: "2026-08-15",
    time: "09:00 AM - 04:30 PM",
    location: "JIT Main Auditorium",
    participants: 250,
    hoursServed: 1500,
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.06 PM.jpeg", // portrait size
    isUpcoming: true,
    status: "Scheduled"
  },
  {
    id: "event-2",
    title: "Haritha Haram - Tree Plantation Drive",
    description: "Planting native trees to build a greener campus and raise awareness about environmental degradation. Aiming to plant 300 saplings in the local forest reserve.",
    category: "Tree Plantation",
    date: "2026-07-25",
    time: "08:30 AM - 12:30 PM",
    location: "adopted Village Borders & JIT Campus",
    participants: 120,
    hoursServed: 480,
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.07 PM (2).jpeg", // portrait size
    isUpcoming: true,
    status: "Scheduled"
  },
  {
    id: "event-3",
    title: "Swachh Bharat Cleanliness & Awareness Drive",
    description: "Mega cleanliness drive at local railway and bus terminal zones. Focus on segregating wet and dry wastes and educating merchants against plastic use.",
    category: "Cleanliness Drive",
    date: "2026-06-15",
    time: "07:30 AM - 11:30 AM",
    location: "Nagpur Central Bus Stop Area",
    participants: 90,
    hoursServed: 360,
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.07 PM.jpeg", // portrait size
    isUpcoming: false,
    status: "Completed"
  },
  {
    id: "event-4",
    title: "Road Safety Awareness Rally & Play",
    description: "Demonstrating defensive driving rules and helmet mandates through a walkathon and street play performance at key city squares.",
    category: "Health Awareness",
    date: "2026-05-18",
    time: "09:00 AM - 01:00 PM",
    location: "Nagpur Square Intersection",
    participants: 110,
    hoursServed: 440,
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.07 PM (1).jpeg", // portrait size
    isUpcoming: false,
    status: "Completed"
  },
  {
    id: "event-5",
    title: "Rural Women Skill Development & Empowerment Seminar",
    description: "Special interactive sessions on financial planning, micro-business setup (like sewing and crafts), and self-help group loans for adopted village women.",
    category: "Women Empowerment",
    date: "2026-04-12",
    time: "10:30 AM - 03:30 PM",
    location: "Gumthi adopted Village Community Hall",
    participants: 80,
    hoursServed: 400,
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.08 PM.jpeg", // portrait size
    isUpcoming: false,
    status: "Completed"
  }
];

export const DEFAULT_CERTIFICATES: Certificate[] = [
  {
    id: "JITNSS-2026-001",
    studentName: "Amit Sharma",
    department: "Computer Science & Engineering",
    year: "4th Year",
    event: "7-Day Special Camp (Lonara)",
    hoursServed: 60,
    issueDate: "2026-01-20",
    qrCodeValue: "https://jitnss.edu/verify/JITNSS-2026-001",
    status: "Valid"
  },
  {
    id: "JITNSS-2026-002",
    studentName: "Sneha Deshmukh",
    department: "Electronics & Telecommunication",
    year: "4th Year",
    event: "7-Day Special Camp (Lonara)",
    hoursServed: 60,
    issueDate: "2026-01-20",
    qrCodeValue: "https://jitnss.edu/verify/JITNSS-2026-002",
    status: "Valid"
  },
  {
    id: "JITNSS-2026-003",
    studentName: "Yash Mohite",
    department: "Mechanical Engineering",
    year: "3rd Year",
    event: "Mega Blood Donation Camp",
    hoursServed: 12,
    issueDate: "2025-08-18",
    qrCodeValue: "https://jitnss.edu/verify/JITNSS-2026-003",
    status: "Valid"
  },
  {
    id: "JITNSS-2026-004",
    studentName: "Nisha Patel",
    department: "Information Technology",
    year: "3rd Year",
    event: "Swachh Bharat Cleanliness Drive",
    hoursServed: 8,
    issueDate: "2026-06-16",
    qrCodeValue: "https://jitnss.edu/verify/JITNSS-2026-004",
    status: "Valid"
  }
];
