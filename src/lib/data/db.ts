// Official Central Data Store for JIT NSS Unit

export interface Statistic {
  id: string;
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

export interface Benefit {
  id: string;
  text: string;
}

export interface Activity {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

export interface CampTimelineItem {
  id: string;
  title: string;
  description: string;
}

export interface AdoptedVillage {
  id: string;
  name: string;
  initiatives: string[];
}

export interface DownloadItem {
  id: string;
  title: string;
  category: "Forms" | "Manuals" | "Reports" | "Certificates" | "Notices";
  fileSize: string;
  fileType: string;
  url: string;
}

export interface FacultyLeader {
  id: string;
  name: string;
  position: string;
  email?: string;
  bio?: string;
  photo?: string;
}

export interface PastEvent {
  id: string;
  title: string;
  category: string;
  description: string;
  date: string;
  location: string;
  imageUrl: string;
  time?: string;
  participants?: number;
  hoursServed?: number;
  isUpcoming?: boolean;
  status?: string;
}

export interface UpcomingObservance {
  id: string;
  title: string;
  date: string; // e.g. "June 21" (annual calendar format)
  description: string;
}

export interface Certificate {
  id: string;
  studentName: string;
  department: string;
  year: string;
  event: string;
  hoursServed: number;
  issueDate: string;
  qrCodeValue?: string;
  status?: string;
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

// 1. Official Statistics
export const OFFICIAL_STATISTICS: Statistic[] = [
  { id: "stat-1", label: "Official Volunteer Strength", value: 100, suffix: " Students", icon: "Users" },
  { id: "stat-2", label: "NSS Unit Status", value: 1, suffix: " Unit (RTMNU Registered)", icon: "ShieldCheck" },
  { id: "stat-3", label: "Adopted Villages", value: 2, suffix: " Villages", icon: "Tent" },
  { id: "stat-4", label: "Special Camp", value: 1, suffix: " Annual Camp", icon: "Tent" },
];

// 2. Student Benefits
export const STUDENT_BENEFITS: Benefit[] = [
  { id: "ben-1", text: "10 RTMNU incentive marks for regular NSS participation." },
  { id: "ben-2", text: "25 RTMNU incentive marks for National Level participation." },
  { id: "ben-3", text: "Leadership development opportunities." },
  { id: "ben-4", text: "Personality development." },
  { id: "ben-5", text: "Event management experience." },
  { id: "ben-6", text: "Teamwork and communication skills." },
  { id: "ben-7", text: "Rural exposure and community engagement." },
  { id: "ben-8", text: "Participation certificates." },
  { id: "ben-9", text: "Opportunities to attend State Level NSS Camps." },
  { id: "ben-10", text: "Opportunities to attend National Level NSS Camps." },
];

// 3. Official 15 Activities
export const OFFICIAL_ACTIVITIES: Activity[] = [
  { id: "act-1", title: "Swachh Bharat Abhiyan", category: "Cleanliness", description: "Voluntary cleanliness drives inside JIT campus and in surrounding rural localities to spread general hygiene awareness.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.14 PM (1).jpeg" },
  { id: "act-2", title: "Tree Plantation Drives", category: "Environment", description: "Sapling plantations in campus zones and adopted villages to enrich biodiversity and fight deforestation.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.14 PM.jpeg" },
  { id: "act-3", title: "Blood Donation Camps", category: "Health", description: "Regular donor camps organized in association with blood banks to support blood banks and save lives.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.15 PM.jpeg" },
  { id: "act-4", title: "Health Check-up Camps", category: "Health", description: "Free health screening camps addressing general health diagnostics in rural adopted communities.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.16 PM (1).jpeg" },
  { id: "act-5", title: "Campus Cleanliness Drives", category: "Cleanliness", description: "Internal college campus cleanups coordinated regularly to maintain a hygienic learning environment.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.45.20 PM.jpeg" },
  { id: "act-6", title: "Environmental Awareness Campaigns", category: "Environment", description: "Door-to-door counseling in rural communities regarding composting and eliminating single-use plastics.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.07 PM.jpeg" },
  { id: "act-7", title: "Traffic Awareness Programmes", category: "Awareness", description: "Seminars and street drives highlighting basic safety guidelines, license compliance, and road traffic laws.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.16 PM.jpeg" },
  { id: "act-8", title: "Yoga Day Celebrations", category: "Health", description: "Active assemblies observing International Day of Yoga to cultivate physical and mental wellness in students.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.44.11 PM.jpeg" },
  { id: "act-9", title: "Road Safety Awareness", category: "Awareness", description: "Rallies organized with placards to sensitize commuters to wear helmets and follow lane discipline.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.06 PM.jpeg" },
  { id: "act-10", title: "Digital Literacy Drives", category: "Education", description: "Training sessions to introduce cashless payments, bank account safety, and essential online tools to villagers.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.45.04 PM.jpeg" },
  { id: "act-11", title: "Rural Education", category: "Education", description: "Student-led primary schooling workshops and dynamic study groups organized in rural public schools.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.15 PM (1).jpeg" },
  { id: "act-12", title: "Women Empowerment Initiatives", category: "Social Welfare", description: "Dedicated lectures and assemblies emphasizing self-help bank groups, rural health, and skill training.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.07 PM (1).jpeg" },
  { id: "act-13", title: "Social Awareness Campaigns", category: "Awareness", description: "Advocacy programs addressing social issues, constitutional principles, and community integration.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.45.05 PM (1).jpeg" },
  { id: "act-14", title: "Annadan (Food Distribution)", category: "Social Welfare", description: "Organized distribution of cooked meals to marginalized groups and rural families during camp campaigns.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.08 PM.jpeg" },
  { id: "act-15", title: "Joy of Giving Activities", category: "Social Welfare", description: "Voluntary donations of books, stationery, and warm clothes to support local municipal school students.", imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.08 PM (1).jpeg" }
];

// 4. Special NSS Camp Timeline Items
export const CAMP_TIMELINE_ITEMS: CampTimelineItem[] = [
  { id: "ct-1", title: "Village Adoption", description: "Inducting Lonara and Ghumthala as adopted villages to coordinate structured improvements." },
  { id: "ct-2", title: "Rural Development", description: "Working on public infrastructure like wall-painting, school repairs, and clean spaces." },
  { id: "ct-3", title: "Community Health", description: "Facilitating basic check-up arrays, medicines distribution, and medical professional support." },
  { id: "ct-4", title: "Hygiene Awareness", description: "Counseling local communities on waste dumping, washroom setups, and sanitation." },
  { id: "ct-5", title: "Environmental Conservation", description: "Sapling plantations, compost creation, and plastics elimination campaigns." },
  { id: "ct-6", title: "Digital Literacy", description: "Introducing digital transactions, smartphone utilities, and safe net bank operations." },
  { id: "ct-7", title: "Youth Empowerment", description: "Engaging rural youth in leadership, sports activities, and civic values debates." },
  { id: "ct-8", title: "Social Surveys", description: "Conducting household audits to detail village sanitation, literacy levels, and public needs." },
  { id: "ct-9", title: "Community Engagement", description: "Organizing evening assemblies (Prabhat Pheri & Chaupals) to discuss community priorities." },
  { id: "ct-10", title: "Village Outreach", description: "Constructing strong personal linkages between volunteers and rural adopted residents." }
];

// 5. Adopted Villages Information
export const ADOPTED_VILLAGES: AdoptedVillage[] = [
  {
    id: "v-1",
    name: "Lonara",
    initiatives: [
      "Rural Education",
      "Digital Literacy",
      "School Beautification",
      "Health & Hygiene Awareness",
      "Tree Plantation",
      "Community Cleanliness",
      "Joy of Giving",
      "Environmental Conservation"
    ]
  },
  {
    id: "v-2",
    name: "Ghumthala (Gumtala)",
    initiatives: [
      "Rural Education",
      "Digital Literacy",
      "School Beautification",
      "Health & Hygiene Awareness",
      "Tree Plantation",
      "Community Cleanliness",
      "Joy of Giving",
      "Environmental Conservation"
    ]
  }
];

// 6. Major Campaigns
export const MAJOR_CAMPAIGNS = [
  "Swachh Bharat Abhiyan",
  "Nasha Mukt Bharat Abhiyan",
  "Blood Donation Drives",
  "Tree Plantation Drives",
  "International Yoga Day",
  "Health Check-up Camps",
  "Constitution Awareness",
  "Rural Development Programmes",
  "Annadan Seva",
  "Joy of Giving",
  "Environmental Awareness Campaigns"
];

// 7. Leadership Profiles
export const LEADERSHIP_PROFILES: FacultyLeader[] = [
  {
    id: "lead-1",
    name: "Dr. Narendra Bawane",
    position: "Principal",
    bio: "Principal Details Coming Soon"
  },
  {
    id: "lead-2",
    name: "Dr. Uma Thakur",
    position: "Dean Student Development",
    email: "dean.studentdevp@jitnagpur.edu.in",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=UmaThakur"
  },
  {
    id: "lead-3",
    name: "Prof. Rani Rewatkar",
    position: "NSS Programme Officer",
    email: "r.rewatkar@jitnagpur.edu.in",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=RaniRewatkar"
  }
];

// 8. Verified Past Events (ONLY using available media)
export const VERIFIED_PAST_EVENTS: PastEvent[] = [
  {
    id: "pe-1",
    title: "Special NSS Camp - Village Adoption Lonara",
    category: "Special Camp",
    description: "Launch of rural outreach camp activities in Lonara adoption zone to conduct school repairs, local surveys, and digital literacy classes.",
    date: "2026-01-12",
    location: "Lonara Village, Nagpur",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.34.56 PM.jpeg"
  },
  {
    id: "pe-2",
    title: "NSS Volunteer Assembly and Group Briefing",
    category: "Assembly",
    description: "NSS student volunteers gathering for briefing and activity delegation before community campaigns.",
    date: "2026-01-13",
    location: "JIT Main Ground, Nagpur",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.45.20 PM.jpeg"
  },
  {
    id: "pe-3",
    title: "Campus Cleanliness Drive - Swachh Bharat Abhiyan",
    category: "Cleanliness",
    description: "JIT NSS volunteers cleaning secondary school compound to raise hygiene awareness among young students.",
    date: "2026-02-22",
    location: "Lonara Z.P. School",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.14 PM (1).jpeg"
  },
  {
    id: "pe-4",
    title: "Community Saplings Plantation Drive",
    category: "Environment",
    description: "Tree plantation drive executed in the campus perimeter and surrounding village borders by NSS officers and volunteers.",
    date: "2026-03-05",
    location: "JIT Campus perimeter",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.14 PM.jpeg"
  },
  {
    id: "pe-5",
    title: "Mega Blood Donation Camp",
    category: "Health",
    description: "Institutional blood collection drive hosted in JIT auditorium. Student and staff volunteers donating blood.",
    date: "2026-03-12",
    location: "JIT Main Auditorium",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.15 PM.jpeg"
  },
  {
    id: "pe-6",
    title: "Rural Health Check-up and Medicines Advisory",
    category: "Health",
    description: "Providing free health screening and wellness checkups for rural women and elderly in adopted villages.",
    date: "2025-11-10",
    location: "Lonara Community Center",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.16 PM (1).jpeg"
  },
  {
    id: "pe-7",
    title: "Traffic Awareness Seminar & Safety Assembly",
    category: "Awareness",
    description: "Briefing student volunteers on road laws, traffic safety signs, and safe defensive driving behavior.",
    date: "2025-12-05",
    location: "JIT Seminar Hall",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.16 PM.jpeg"
  },
  {
    id: "pe-8",
    title: "NSS Volunteers Road Safety Rally",
    category: "Awareness",
    description: "Volunteers carrying safety slogans and posters in public spaces to advocate for helmet use.",
    date: "2026-01-20",
    location: "Nagpur Square borders",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.06 PM.jpeg"
  },
  {
    id: "pe-9",
    title: "Women Empowerment Awareness Campaign",
    category: "Social Welfare",
    description: "Seminars guiding rural women about financial banking, micro-financing schemes, and digital literacy.",
    date: "2026-03-08",
    location: "Lonara Panchayat Bhavan",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.07 PM (1).jpeg"
  },
  {
    id: "pe-10",
    title: "NSS Youth Cleanliness Rally",
    category: "Cleanliness",
    description: "Youth week campaign marching for clean spaces and nasha mukti themes in rural wards.",
    date: "2026-01-12",
    location: "Lonara adopted Village Streets",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.07 PM (2).jpeg"
  },
  {
    id: "pe-11",
    title: "Environmental Conservation Rally",
    category: "Environment",
    description: "Outreach march spreading environment protection awareness with student posters and slogans.",
    date: "2026-06-05",
    location: "Nagpur Tech Park perimeter",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.07 PM.jpeg"
  },
  {
    id: "pe-12",
    title: "Joy of Giving - Books & Stationery Distribution",
    category: "Social Welfare",
    description: "Volunteers distributing stationery, books, and clothes to village primary school kids.",
    date: "2026-01-15",
    location: "Lonara Primary School",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.08 PM (1).jpeg"
  },
  {
    id: "pe-13",
    title: "Annadan Seva - Food Distribution Camp",
    category: "Social Welfare",
    description: "Volunteers coordinating cooked meals distribution to needy rural families.",
    date: "2026-01-16",
    location: "Lonara outer community hubs",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.43.08 PM.jpeg"
  },
  {
    id: "pe-14",
    title: "International Yoga Day Assembly",
    category: "Health",
    description: "Observing Yoga Day with structured breathing techniques and yoga postures inside campus assemblies.",
    date: "2025-06-21",
    location: "JIT Main Hall",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.44.11 PM.jpeg"
  },
  {
    id: "pe-15",
    title: "Yoga Day Wellness Session",
    category: "Health",
    description: "Collective physical postures demo session coordinated by NSS officer for JIT students.",
    date: "2025-06-21",
    location: "JIT Assembly Grounds",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.44.12 PM.jpeg"
  },
  {
    id: "pe-16",
    title: "Digital Literacy & Village Mobile Survey",
    category: "Education",
    description: "Teaching smartphone functions, bank logins, and net safety tips to adopted village residents.",
    date: "2026-01-14",
    location: "Lonara Village blocks",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.45.04 PM.jpeg"
  },
  {
    id: "pe-17",
    title: "Rural Development Programme Seminar",
    category: "Social Welfare",
    description: "Discussion with local gram panchayat representatives detailing village development roadmaps.",
    date: "2026-01-15",
    location: "Lonara Village Hall",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.45.05 PM (1).jpeg"
  },
  {
    id: "pe-18",
    title: "Village adopted Camp Assembly",
    category: "Special Camp",
    description: "Evening community interactive session regarding clean sanitation and school beautification.",
    date: "2026-01-16",
    location: "Ghumthala Panchayat Area",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.45.05 PM (2).jpeg"
  },
  {
    id: "pe-19",
    title: "Rural School Wall Painting and Beautification",
    category: "Education",
    description: "Volunteers painting educational charts and graphics on the school perimeter walls.",
    date: "2026-01-17",
    location: "Lonara Public Primary School",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.45.05 PM.jpeg"
  },
  {
    id: "pe-20",
    title: "Special Camp Lonara Volunteers Group Photo",
    category: "Special Camp",
    description: "Group photo of student coordinators and program officer in Lonara special camp assembly.",
    date: "2026-01-18",
    location: "Lonara adopted Village Center",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.36.13 PM.jpeg"
  },
  {
    id: "pe-21",
    title: "JIT NSS Main Banner Group Assembly",
    category: "Assembly",
    description: "Official banner group portrait of active volunteers during the launching of special camps.",
    date: "2026-01-12",
    location: "JIT Campus Grounds",
    imageUrl: "/images/gallery/WhatsApp Image 2026-07-10 at 8.34.56 PM.jpeg"
  }
];

// 9. Upcoming Observances (Annual Calendar format)
export const UPCOMING_OBSERVANCES: UpcomingObservance[] = [
  { id: "uo-1", title: "International Yoga Day", date: "June 21", description: "Yoga sessions and wellness programs conducted for students and faculty." },
  { id: "uo-2", title: "Independence Day", date: "August 15", description: "Flag hoisting ceremony, patriotic assemblies, and social drives." },
  { id: "uo-3", title: "National Sports Day", date: "August 29", description: "Promoting physical fitness, sports activities, and outdoor health camps." },
  { id: "uo-4", title: "NSS Day", date: "September 24", description: "Centenary foundation day celebrations, volunteer inductions, and awards." },
  { id: "uo-5", title: "Gandhi Jayanti & Swachh Bharat", date: "October 02", description: "Mega cleanliness shramdaan drives in honor of Mahatma Gandhi's birth anniversary." },
  { id: "uo-6", title: "Constitution Day", date: "November 26", description: "Reading of the Preamble, seminars on fundamental duties and civic rights." },
  { id: "uo-7", title: "Armed Forces Flag Day", date: "December 07", description: "Fund collection campaigns and tribute events for military martyrs." },
  { id: "uo-8", title: "Kargil Vijay Divas", date: "July 26", description: "Observing assemblies to pay respects to the heroic armed forces of India." },
  { id: "uo-9", title: "Republic Day", date: "January 26", description: "Flag hoisting, national integration rallies, and social awareness campaigns." },
  { id: "uo-10", title: "National Youth Day", date: "January 12", description: "Observing Swami Vivekananda's birth anniversary, holding youth empowerment rallies." },
  { id: "uo-11", title: "International Women's Day", date: "March 08", description: "Celebrating women empowerment with guest lectures and local self-help group programs." },
  { id: "uo-12", title: "World Environment Day", date: "June 05", description: "Environmental awareness drives, sapling plantation, and cleanup marches." }
];

// 10. Official Downloads
export const OFFICIAL_DOWNLOADS: DownloadItem[] = [
  { id: "dl-1", title: "JIT NSS Enrollment Registration Form", category: "Forms", fileSize: "148 KB", fileType: "PDF", url: "/documents/jit-nss-registration.pdf" },
  { id: "dl-2", title: "NSS Hand Book & Guideline Manual - Government of India", category: "Manuals", fileSize: "2.4 MB", fileType: "PDF", url: "/documents/nss-manual.pdf" },
  { id: "dl-3", title: "Constitution of India Fundamental Duties Circular", category: "Notices", fileSize: "92 KB", fileType: "PDF", url: "/documents/constitution-circular.pdf" },
  { id: "dl-4", title: "Special NSS Camp Rural Survey Sheet", category: "Reports", fileSize: "115 KB", fileType: "PDF", url: "/documents/rural-survey-sheet.pdf" }
];

// 11. Verified Verification Certificates
export const VERIFIED_CERTIFICATES: Certificate[] = [
  { id: "JITNSS-2026-001", studentName: "Sujal Dev", department: "Computer Science & Engineering", year: "3rd Year", event: "Swachh Bharat Abhiyan", hoursServed: 24, issueDate: "2026-02-23" },
  { id: "JITNSS-2026-002", studentName: "Rohan Vyas", department: "Mechanical Engineering", year: "4th Year", event: "Blood Donation Camps", hoursServed: 12, issueDate: "2026-03-13" },
  { id: "JITNSS-2026-003", studentName: "Ishita Patil", department: "Information Technology", year: "3rd Year", event: "Tree Plantation Drives", hoursServed: 16, issueDate: "2026-03-06" }
];

// 12. News Bulletin Board
export const OFFICIAL_NEWS: NewsItem[] = [
  {
    id: "n-1",
    title: "Official Enrollment Notice: NSS Unit JIT Registrations Open",
    content: "Jhulelal Institute of Technology NSS Unit announces fresh volunteer enrollment. Registrations are open to technical and management department candidates. Selected candidates will participate in community services. Enroll online or submit physical forms to the Program Office by August 10, 2026.",
    date: "2026-07-10",
    category: "Recruitment",
    isFeatured: true
  },
  {
    id: "n-2",
    title: "Constitution Awareness Drive and Reading Assembly",
    content: "In compliance with the official guidelines, the JIT NSS Unit will coordinate a campus-wide reading of the Preamble to promote fundamental values and civic responsibilities among students.",
    date: "2026-07-05",
    category: "Circular",
    isFeatured: false
  }
];
