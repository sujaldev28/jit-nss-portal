"use client";

import { useState, useEffect } from "react";
import {
  getStatistics,
  setStatistics,
  getTestimonials,
  setTestimonials,
  getDownloads,
  setDownloads,
  getCampReports,
  setCampReports,
  getNews,
  setNews,
  getAchievements,
  setAchievements,
  getGallery,
  setGallery,
  getTeam,
  setTeam,
  getEvents,
  setEvents,
  getCertificates,
  setCertificates,
  getJoinRequests,
  setJoinRequests,
  addJoinRequest as storageAddJoinRequest,
  updateJoinRequestStatus as storageUpdateJoinRequestStatus,
  initializeStorage
} from "@/lib/data/storage";
import {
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
} from "@/lib/data/db";

export default function useNssData() {
  const [loading, setLoading] = useState(true);
  const [statistics, setStatsState] = useState<Statistic[]>([]);
  const [testimonials, setTestimonialsState] = useState<Testimonial[]>([]);
  const [downloads, setDownloadsState] = useState<DownloadItem[]>([]);
  const [campReports, setCampReportsState] = useState<CampReport[]>([]);
  const [news, setNewsState] = useState<NewsItem[]>([]);
  const [achievements, setAchievementsState] = useState<Achievement[]>([]);
  const [gallery, setGalleryState] = useState<GalleryItem[]>([]);
  const [team, setTeamState] = useState<TeamMember[]>([]);
  const [events, setEventsState] = useState<NSSEvent[]>([]);
  const [certificates, setCertificatesState] = useState<Certificate[]>([]);
  const [joinRequests, setJoinRequestsState] = useState<JoinRequest[]>([]);

  const refreshData = () => {
    initializeStorage();
    setStatsState(getStatistics());
    setTestimonialsState(getTestimonials());
    setDownloadsState(getDownloads());
    setCampReportsState(getCampReports());
    setNewsState(getNews());
    setAchievementsState(getAchievements());
    setGalleryState(getGallery());
    setTeamState(getTeam());
    setEventsState(getEvents());
    setCertificatesState(getCertificates());
    setJoinRequestsState(getJoinRequests());
  };

  useEffect(() => {
    refreshData();
    setLoading(false);

    // Listen to storage event to sync tabs/windows
    const handleStorageChange = (e: StorageEvent) => {
      refreshData();
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Update methods
  const updateEvents = (newEvents: NSSEvent[]) => {
    setEvents(newEvents);
    setEventsState(newEvents);
  };

  const updateNews = (newNews: NewsItem[]) => {
    setNews(newNews);
    setNewsState(newNews);
  };

  const updateTeam = (newTeam: TeamMember[]) => {
    setTeam(newTeam);
    setTeamState(newTeam);
  };

  const updateGallery = (newGallery: GalleryItem[]) => {
    setGallery(newGallery);
    setGalleryState(newGallery);
  };

  const updateCertificates = (newCerts: Certificate[]) => {
    setCertificates(newCerts);
    setCertificatesState(newCerts);
  };

  const submitJoinRequest = (req: JoinRequest) => {
    storageAddJoinRequest(req);
    refreshData();
  };

  const approveOrRejectRequest = (id: string, status: "Approved" | "Rejected") => {
    storageUpdateJoinRequestStatus(id, status);
    refreshData();
  };

  return {
    loading,
    statistics,
    testimonials,
    downloads,
    campReports,
    news,
    achievements,
    gallery,
    team,
    events,
    certificates,
    joinRequests,
    refreshData,
    updateEvents,
    updateNews,
    updateTeam,
    updateGallery,
    updateCertificates,
    submitJoinRequest,
    approveOrRejectRequest
  };
}
