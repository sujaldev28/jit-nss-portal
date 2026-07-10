// Storage wrapper for JIT NSS Unit dynamic CMS
import {
  DEFAULT_STATISTICS,
  DEFAULT_TESTIMONIALS,
  DEFAULT_DOWNLOADS,
  DEFAULT_CAMP_REPORTS,
  DEFAULT_NEWS,
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_GALLERY,
  DEFAULT_TEAM,
  DEFAULT_EVENTS,
  DEFAULT_CERTIFICATES,
  Statistic,
  Testimonial,
  DownloadItem,
  CampReport,
  NewsItem,
  Achievement,
  GalleryItem,
  TeamMember,
  NSSEvent,
  Certificate,
  JoinRequest
} from "./db";

// Helper to determine if we are running in the browser
const isClient = () => typeof window !== "undefined";

const KEYS = {
  STATISTICS: "jit_nss_statistics",
  TESTIMONIALS: "jit_nss_testimonials",
  DOWNLOADS: "jit_nss_downloads",
  CAMP_REPORTS: "jit_nss_camp_reports",
  NEWS: "jit_nss_news",
  ACHIEVEMENTS: "jit_nss_achievements",
  GALLERY: "jit_nss_gallery",
  TEAM: "jit_nss_team",
  EVENTS: "jit_nss_events",
  CERTIFICATES: "jit_nss_certificates",
  JOIN_REQUESTS: "jit_nss_join_requests"
};

// Initialize default data if not present
export function initializeStorage() {
  if (!isClient()) return;

  if (!localStorage.getItem(KEYS.STATISTICS)) {
    localStorage.setItem(KEYS.STATISTICS, JSON.stringify(DEFAULT_STATISTICS));
  }
  if (!localStorage.getItem(KEYS.TESTIMONIALS)) {
    localStorage.setItem(KEYS.TESTIMONIALS, JSON.stringify(DEFAULT_TESTIMONIALS));
  }
  if (!localStorage.getItem(KEYS.DOWNLOADS)) {
    localStorage.setItem(KEYS.DOWNLOADS, JSON.stringify(DEFAULT_DOWNLOADS));
  }
  if (!localStorage.getItem(KEYS.CAMP_REPORTS)) {
    localStorage.setItem(KEYS.CAMP_REPORTS, JSON.stringify(DEFAULT_CAMP_REPORTS));
  }
  if (!localStorage.getItem(KEYS.NEWS)) {
    localStorage.setItem(KEYS.NEWS, JSON.stringify(DEFAULT_NEWS));
  }
  if (!localStorage.getItem(KEYS.ACHIEVEMENTS)) {
    localStorage.setItem(KEYS.ACHIEVEMENTS, JSON.stringify(DEFAULT_ACHIEVEMENTS));
  }
  if (!localStorage.getItem(KEYS.GALLERY)) {
    localStorage.setItem(KEYS.GALLERY, JSON.stringify(DEFAULT_GALLERY));
  }
  if (!localStorage.getItem(KEYS.TEAM)) {
    localStorage.setItem(KEYS.TEAM, JSON.stringify(DEFAULT_TEAM));
  }
  if (!localStorage.getItem(KEYS.EVENTS)) {
    localStorage.setItem(KEYS.EVENTS, JSON.stringify(DEFAULT_EVENTS));
  }
  if (!localStorage.getItem(KEYS.CERTIFICATES)) {
    localStorage.setItem(KEYS.CERTIFICATES, JSON.stringify(DEFAULT_CERTIFICATES));
  }
  if (!localStorage.getItem(KEYS.JOIN_REQUESTS)) {
    localStorage.setItem(KEYS.JOIN_REQUESTS, JSON.stringify([]));
  }
}

// Generic storage getters and setters
function getList<T>(key: string, defaultData: T[]): T[] {
  if (!isClient()) return defaultData;
  initializeStorage();
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultData;
}

function setList<T>(key: string, data: T[]): void {
  if (!isClient()) return;
  localStorage.setItem(key, JSON.stringify(data));
}

// Statistics
export const getStatistics = () => getList<Statistic>(KEYS.STATISTICS, DEFAULT_STATISTICS);
export const setStatistics = (data: Statistic[]) => setList(KEYS.STATISTICS, data);

// Testimonials
export const getTestimonials = () => getList<Testimonial>(KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS);
export const setTestimonials = (data: Testimonial[]) => setList(KEYS.TESTIMONIALS, data);

// Downloads
export const getDownloads = () => getList<DownloadItem>(KEYS.DOWNLOADS, DEFAULT_DOWNLOADS);
export const setDownloads = (data: DownloadItem[]) => setList(KEYS.DOWNLOADS, data);

// Camp Reports
export const getCampReports = () => getList<CampReport>(KEYS.CAMP_REPORTS, DEFAULT_CAMP_REPORTS);
export const setCampReports = (data: CampReport[]) => setList(KEYS.CAMP_REPORTS, data);

// News
export const getNews = () => getList<NewsItem>(KEYS.NEWS, DEFAULT_NEWS);
export const setNews = (data: NewsItem[]) => setList(KEYS.NEWS, data);

// Achievements
export const getAchievements = () => getList<Achievement>(KEYS.ACHIEVEMENTS, DEFAULT_ACHIEVEMENTS);
export const setAchievements = (data: Achievement[]) => setList(KEYS.ACHIEVEMENTS, data);

// Gallery
export const getGallery = () => getList<GalleryItem>(KEYS.GALLERY, DEFAULT_GALLERY);
export const setGallery = (data: GalleryItem[]) => setList(KEYS.GALLERY, data);

// Team
export const getTeam = () => getList<TeamMember>(KEYS.TEAM, DEFAULT_TEAM);
export const setTeam = (data: TeamMember[]) => setList(KEYS.TEAM, data);

// Events
export const getEvents = () => getList<NSSEvent>(KEYS.EVENTS, DEFAULT_EVENTS);
export const setEvents = (data: NSSEvent[]) => setList(KEYS.EVENTS, data);

// Certificates
export const getCertificates = () => getList<Certificate>(KEYS.CERTIFICATES, DEFAULT_CERTIFICATES);
export const setCertificates = (data: Certificate[]) => setList(KEYS.CERTIFICATES, data);

// Join Requests (Volunteers enrollment)
export const getJoinRequests = () => getList<JoinRequest>(KEYS.JOIN_REQUESTS, []);
export const setJoinRequests = (data: JoinRequest[]) => setList(KEYS.JOIN_REQUESTS, data);
export const addJoinRequest = (req: JoinRequest) => {
  const current = getJoinRequests();
  setJoinRequests([req, ...current]);
};
export const updateJoinRequestStatus = (id: string, status: "Approved" | "Rejected") => {
  const current = getJoinRequests();
  const updated = current.map(item => {
    if (item.id === id) {
      const updatedItem = { ...item, status };
      
      // If approved, dynamically create a new Team Member under "Volunteer Leader" or "Core Member" or add certificate
      if (status === "Approved") {
        const team = getTeam();
        const nextId = `vol-${Date.now()}`;
        const newMember: TeamMember = {
          id: nextId,
          name: item.name,
          position: "Volunteer Leader",
          department: item.department,
          year: item.year,
          photo: item.photoUrl || "https://api.dicebear.com/7.x/avataaars/svg?seed=" + item.name,
          bio: item.whyJoin || "Active NSS JIT Volunteer dedicated to community service.",
          socials: {
            email: item.email
          }
        };
        // Avoid duplicate additions
        if (!team.some(t => t.socials.email === item.email)) {
          setTeam([...team, newMember]);
        }
      }
      return updatedItem;
    }
    return item;
  });
  setJoinRequests(updated);
};
