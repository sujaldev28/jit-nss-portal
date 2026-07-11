"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Tent, Eye, Target, Award, ArrowRight, Calendar, MapPin, X, Clock, Send, Check, Sparkles
} from "lucide-react";
import useNssData from "@/hooks/use-nss-data";
import { STUDENT_BENEFITS, MAJOR_CAMPAIGNS } from "@/lib/data/db";
import confetti from "canvas-confetti";

export default function HomePage() {
  const { pastEvents, news, upcomingObservances } = useNssData();
  const [heroIndex, setHeroIndex] = useState(0);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showParticipateModal, setShowParticipateModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState("");
  const [participantForm, setParticipantForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    year: "1st Year",
  });
  const [isRegistered, setIsRegistered] = useState(false);

  const heroBanners = [
    "/images/gallery/7days nss camp.jpeg",
    "/images/gallery/cyber awarness program.jpeg",
    "/images/gallery/environment day.jpeg",
    "/images/gallery/harit maharashtra campaign.jpeg",
    "/images/gallery/children day x infocepts foundation.jpeg"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroBanners.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroBanners.length]);

  const latestPastEvents = pastEvents.slice(0, 3);
  const featuredNews = news.filter(item => item.isFeatured).slice(0, 2);

  return (
    <div className="relative w-full overflow-hidden">
      
      {/* 1. Fullscreen Hero Section */}
      <section className="relative min-h-[90vh] w-full bg-mesh-gradient-premium flex items-center justify-center overflow-hidden py-16 lg:py-20">
        {/* Animated Aurora blobs in the background */}
        <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-accent/10 blur-[120px] pointer-events-none" />
        
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.35, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${heroBanners[heroIndex]}')` }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/80" />
        </div>

        {/* Shimmer and Pulse animations for custom highlight button */}
        <style>{`
          @keyframes reveal-btn-shimmer {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes reveal-btn-pulse {
            0% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.4); }
            70% { box-shadow: 0 0 0 10px rgba(251, 191, 36, 0); }
            100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0); }
          }
          .btn-reveal-shimmer-pulse {
            background-size: 200% auto;
            animation: reveal-btn-shimmer 3s ease infinite, reveal-btn-pulse 2s infinite;
          }
        `}</style>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          {/* 1. Top Identity Bar */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 md:gap-6 max-w-5xl mx-auto"
          >
            {[
              { src: "/images/logos/jit.png", alt: "JIT Logo" },
              { src: "/images/logos/nss.png", alt: "NSS Logo" },
              { src: "/images/logos/mybharatlogo_opt_2x.png", alt: "MY Bharat Logo" },
              { src: "/images/logos/naac.png", alt: "NAAC Logo" },
              { src: "/images/logos/nba.png", alt: "NBA Logo" }
            ].map((logo) => (
              <div
                key={logo.alt}
                className="bg-card/75 dark:bg-card/35 backdrop-blur-md px-5 py-3 sm:px-6 sm:py-4 rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-all hover:scale-105 duration-305 flex items-center justify-center min-w-[70px] sm:min-w-[90px]"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-10 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300 hover:scale-110 hover:-translate-y-0.5"
                />
              </div>
            ))}
          </motion.div>

          {/* 2. Institution Name */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="space-y-1 text-center"
          >
            <h2 className="text-xl sm:text-2xl font-bold tracking-wider text-foreground">
              Jhulelal Institute of Technology
            </h2>
            <p className="text-[10px] sm:text-xs uppercase font-extrabold tracking-widest text-muted-foreground/80">
              Nagpur • Autonomous Institute
            </p>
          </motion.div>

          {/* 3. NSS Identity */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="space-y-1 text-center"
          >
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground uppercase leading-none font-heading">
              National Service Scheme (NSS)
            </h1>
            <p className="text-[11px] sm:text-xs uppercase font-extrabold tracking-widest text-accent font-bold">
              Official NSS Unit
            </p>
          </motion.div>

          {/* 4. Motto & Subline */}
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-none text-center"
            >
              <span className="text-foreground block font-heading">Not Me</span>
              <span className="text-gradient-accent block text-5xl md:text-7xl lg:text-8xl mt-1 font-heading">But You</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="text-xs sm:text-sm text-muted-foreground italic font-semibold leading-relaxed"
            >
              &ldquo;The spirit of selfless service.&rdquo;
            </motion.p>
          </div>

          {/* 5. Call To Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-2 max-w-4xl mx-auto w-full px-2"
          >
            <Link
              href="/join-nss"
              className="rounded-full bg-accent px-8 py-3.5 text-xs font-bold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent/90 hover:scale-105 hover:shadow-accent/40 hover:-translate-y-0.5 text-center w-full sm:w-auto"
            >
              Join NSS
            </Link>
            
            <Link
              href="/activities"
              className="rounded-full bg-card/45 border border-border px-8 py-3.5 text-xs font-bold text-foreground backdrop-blur-md transition-all hover:bg-card hover:-translate-y-0.5 hover:scale-105 text-center w-full sm:w-auto"
            >
              Explore Our Journey
            </Link>

            {/* Shimmering Pulsing Highlight Reveal Button */}
            <Link
              href="/core-committee"
              className="rounded-full border border-nss-gold/30 px-6 sm:px-8 py-3.5 text-xs font-bold text-white shadow-lg btn-reveal-shimmer-pulse bg-gradient-to-r from-accent via-nss-gold to-accent transition-all hover:-translate-y-1 hover:scale-105 inline-flex items-center justify-center gap-2 text-center w-full sm:w-auto"
            >
              <Sparkles className="h-4 w-4 text-white shrink-0 animate-pulse" />
              Reveal Student Committee 2026–27
            </Link>
          </motion.div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10">
          <svg className="relative block w-full h-[50px] fill-background" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,16.18,83.47,21.57,175.76,39,263.85,67.21,321.39,56.44Z" />
          </svg>
        </div>
      </section>

      {/* Stats card banner — below hero, not overlapping buttons */}
      <div className="hidden lg:block bg-background pt-2 pb-8">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid grid-cols-4 gap-4 bg-card/75 backdrop-blur-xl rounded-3xl p-6 border border-border shadow-xl">
            <div className="text-center border-r border-border/80">
              <p className="text-2xl font-extrabold text-gradient-primary">100 Students</p>
              <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mt-1">Official Strength</p>
            </div>
            <div className="text-center border-r border-border/80">
              <p className="text-2xl font-extrabold text-gradient-primary">Registered</p>
              <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mt-1">Under RTMNU Nagpur</p>
            </div>
            <div className="text-center border-r border-border/80">
              <p className="text-2xl font-extrabold text-gradient-primary">5 Adopted</p>
              <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mt-1">Villages across Nagpur</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-extrabold text-gradient-primary">Regular & Special</p>
              <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mt-1">NSS Camp Campaigns</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Stats */}
      <section className="bg-background py-6 border-b border-border lg:hidden">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-2 gap-3 text-center">
          <div className="bg-card border border-border p-4.5 rounded-2xl shadow-sm">
            <p className="text-xl font-extrabold text-primary">100 Students</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mt-0.5">Volunteer Strength</p>
          </div>
          <div className="bg-card border border-border p-4.5 rounded-2xl shadow-sm">
            <p className="text-xl font-extrabold text-primary">RTMNU</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mt-0.5">Registered Unit</p>
          </div>
          <div className="bg-card border border-border p-4.5 rounded-2xl shadow-sm">
            <p className="text-xl font-extrabold text-primary">5 Villages</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mt-0.5">Adopted</p>
          </div>
          <div className="bg-card border border-border p-4.5 rounded-2xl shadow-sm">
            <p className="text-xl font-extrabold text-primary">Annual Camp</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mt-0.5">Special Camp</p>
          </div>
        </div>
      </section>

      {/* Team Reveal Banner */}
      <section className="relative border-y border-border py-16 overflow-hidden bg-mesh-gradient-premium">
        <div className="absolute inset-0 bg-background/90 dark:bg-background/92 z-0" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
        
        <div className="mx-auto max-w-4xl px-4 relative z-10 text-center space-y-6">
          <span className="text-xs uppercase font-extrabold tracking-widest text-accent bg-accent/10 px-4 py-1.5 rounded-full">
            Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
            Meet the Core Committee — <span className="text-gradient-accent font-heading">Tenure 2026-27</span>
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
            Discover the dedicated student leaders driving our vision forward this academic year through civic commitment and local action.
          </p>
          <div className="pt-2">
            <Link
              href="/core-committee"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-xs font-bold text-white shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all hover:scale-105 hover:-translate-y-0.5"
            >
              Reveal the Team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Vision & Mission Cards */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Subtle decorative aurora blobs */}
        <div className="absolute top-1/3 left-10 h-64 w-64 rounded-full bg-primary/5 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-10 h-72 w-72 rounded-full bg-accent/5 blur-[90px] pointer-events-none" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/10 px-4 py-1.5 rounded-full">
              Core Ideology
            </span>
            <p className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">Vision & Mission</p>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              We operate under a shared compass of community commitment, youth leadership, and active citizenship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="glass-card-premium rounded-3xl p-8 sm:p-10 space-y-6 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                  To nurture socially responsible, compassionate, and dynamic youth who actively contribute to nation-building through sustainable community service.
                </p>
              </div>
              <div className="h-1 bg-gradient-to-r from-primary to-transparent rounded-full mt-6" />
            </div>

            {/* Mission */}
            <div className="glass-card-premium rounded-3xl p-8 sm:p-10 space-y-6 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
                <ul className="space-y-3.5 text-sm text-muted-foreground list-disc pl-4 leading-relaxed font-medium">
                  <li>Develop students&apos; personalities through voluntary community service.</li>
                  <li>Promote volunteerism and responsible citizenship values.</li>
                  <li>Foster collaborative leadership, teamwork, and social commitment.</li>
                  <li>Encourage environmental sustainability and rural development.</li>
                </ul>
              </div>
              <div className="h-1 bg-gradient-to-r from-accent to-transparent rounded-full mt-6" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Official Announcements Banner */}
      {featuredNews.length > 0 && (
        <section className="py-16 bg-secondary/40 border-y border-border/85 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-primary/5 blur-[70px] pointer-events-none" />
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-12 items-start relative z-10">
            <div className="lg:w-1/3 space-y-4">
              <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent/10 px-3.5 py-1.5 rounded-full">
                Verified Notifications
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Official Announcements</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Get circulars and notifications released by the Jhulelal Institute of Technology NSS Unit office.
              </p>
              <div className="pt-2">
                <Link href="/news" className="inline-flex items-center gap-1.5 text-xs text-primary font-bold hover:underline">
                  View All Announcements <ArrowRight className="h-3.5 w-3.5 text-accent" />
                </Link>
              </div>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              {featuredNews.map((item) => (
                <div key={item.id} className="bg-card border border-border p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] text-muted-foreground font-bold">
                      <span>{new Date(item.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                      <span className="bg-muted px-2.5 py-0.5 rounded text-primary">{item.category}</span>
                    </div>
                    <h4 className="font-bold text-sm sm:text-base text-foreground line-clamp-2 leading-snug">{item.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">{item.content}</p>
                  </div>
                  <div className="pt-4 mt-6 border-t border-muted">
                    <Link href="/news" className="text-xs font-bold text-accent hover:underline flex items-center gap-1">
                      Read Circular <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Student Benefits */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase font-extrabold tracking-widest text-accent bg-accent/10 px-4.5 py-1.5 rounded-full">
              Incentives
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">Student Volunteer Benefits</h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Earn academic credits, gain leadership credentials, and develop invaluable project management skills through local social service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {STUDENT_BENEFITS.map((benefit, i) => (
              <div 
                key={benefit.id} 
                className="glass-card-premium rounded-3xl p-6 flex flex-col justify-between"
              >
                <div className="h-10 w-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Award className="h-5 w-5" />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed font-bold">
                  {benefit.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Major Campaigns Tags Panel */}
      <section className="relative py-20 overflow-hidden bg-mesh-gradient-premium">
        <div className="absolute inset-0 bg-neutral-950/80 dark:bg-neutral-950/85 z-0" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-accent/10 blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center space-y-10">
          <div className="space-y-4">
            <span className="text-xs font-bold text-nss-gold bg-nss-gold/10 border border-nss-gold/20 rounded-full px-4 py-1.5 uppercase tracking-widest">
              Flagship Drives
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">Official Major Campaigns</h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 max-w-4xl mx-auto">
            {MAJOR_CAMPAIGNS.map((campaign, i) => (
              <span 
                key={i} 
                className="bg-white/5 border border-white/10 backdrop-blur-md rounded-full px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 hover:text-white transition-all cursor-default"
              >
                {campaign}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Past Events (Only verified with images) */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
            <div className="space-y-4">
              <span className="text-xs font-extrabold text-accent bg-accent/10 px-4.5 py-1.5 rounded-full uppercase tracking-widest">
                Visual Records
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Recent Campaigns</h2>
            </div>
            <Link 
              href="/gallery" 
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-xs font-bold hover:bg-muted transition-all"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4 text-accent" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPastEvents.map((evt) => (
              <div key={evt.id} className="glass-card-premium rounded-3xl overflow-hidden shadow-sm flex flex-col group">
                <div className="relative h-60 bg-neutral-950 overflow-hidden">
                  <img 
                    src={evt.imageUrl} 
                    alt={evt.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-primary text-white text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow">
                    {evt.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-extrabold text-base leading-snug group-hover:text-primary transition-colors">{evt.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">{evt.description}</p>
                  </div>
                  <div className="pt-3 border-t border-muted flex items-center justify-between text-[10px] text-muted-foreground font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-nss-red" />
                      {new Date(evt.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-nss-red" />
                      {evt.location.split(",")[0]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Adopted Villages Interactive Section */}
      <section className="py-24 bg-secondary/35 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase font-extrabold text-accent bg-accent/10 px-4.5 py-1.5 rounded-full tracking-widest">
              Village Adoption
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Adopted Villages Focus</h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              NSS volunteers are actively deployed in adopt village communities to run rural education, literacy, hygiene, and cleanliness actions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto justify-center">
            {[
              {
                name: "Gumthala",
                sarpanch: "Shibiraj Thakre",
                desc: "Coordinated rural surveys and community assemblies addressing digital transactions awareness and hygiene drives.",
                initiatives: ["Digital Literacy", "Rural Education", "Health & Hygiene", "Community Cleanliness"]
              },
              {
                name: "Gumthi",
                sarpanch: "Seema More",
                desc: "Site of the 2025 Special Residential Camp, focusing on healthcare access, youth mentoring, and public sanitation.",
                initiatives: ["Healthcare Access", "Youth Mentoring", "Public Sanitation", "Cleanliness Drive"]
              },
              {
                name: "Bailwada",
                sarpanch: "Nikita Shete",
                desc: "Targeted community development campaigns covering tree plantations, primary school tutoring, and social audits.",
                initiatives: ["Tree Plantation", "Primary School Tutoring", "Social Audits", "Environment Care"]
              },
              {
                name: "Lonara",
                sarpanch: "(TBD)",
                desc: "Focused rural outreach camp center where JIT NSS volunteers execute community cleaning, school paintings, and environment check-ups.",
                initiatives: ["Community Cleaning", "School Beautification", "Environment Check-ups", "Joy of Giving"]
              },
              {
                name: "Chakkikhapa",
                sarpanch: "Rajendra Dhepe",
                desc: "Ongoing rural empowerment program including health check-ups, waste management awareness, and street plays.",
                initiatives: ["Health Check-ups", "Waste Management", "Street Plays", "Rural Empowerment"]
              }
            ].map((village) => (
              <div key={village.name} className="glass-card-premium p-8 rounded-3xl space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                      <Tent className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{village.name} Village</h3>
                      <p className="text-[10px] text-nss-gold font-bold uppercase tracking-wider">Sarpanch: {village.sarpanch}</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {village.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-border space-y-3">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wide block">Key Initiatives:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {village.initiatives.map((init) => (
                      <span key={init} className="bg-primary/5 text-primary text-[9px] font-bold px-2.5 py-1 rounded-md">
                        {init}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Join Call Banner */}
      <section className="relative py-24 text-center overflow-hidden bg-mesh-gradient-premium">
        <div className="absolute inset-0 bg-neutral-950/75 dark:bg-neutral-950/85 z-0" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-primary/15 blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-3xl px-4 space-y-8">
          <span className="text-xs uppercase font-extrabold tracking-widest text-accent bg-accent/15 border border-accent/20 px-4 py-1.5 rounded-full">
            Get Involved
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-none tracking-tight">Become an NSS Volunteer</h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto font-medium">
            Participate in nation building and rural service. Inductions are open annually. Get ready to earn incentive marks and build core leadership traits.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setShowJoinModal(true)}
              className="rounded-full bg-accent px-8 py-3.5 text-xs font-bold text-white shadow-xl shadow-accent/20 hover:shadow-accent/45 transition-all hover:scale-105 hover:-translate-y-0.5"
            >
              Enroll Online Application
            </button>
          </div>
        </div>
      </section>

      {/* Join NSS Closed Modal */}
      <AnimatePresence>
        {showJoinModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-sm"
            onClick={() => setShowJoinModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border/80 rounded-3xl p-8 max-w-sm w-full text-center space-y-6 shadow-2xl relative"
            >
              <button
                onClick={() => setShowJoinModal(false)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex justify-center">
                <div className="h-16 w-16 rounded-2xl bg-nss-gold/10 border border-nss-gold/25 flex items-center justify-center">
                  <Clock className="h-8 w-8 text-nss-gold" />
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-extrabold text-foreground tracking-tight">Registrations Closed</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  NSS inductions for <strong className="text-foreground">2026–27</strong> are now closed.
                </p>
                <p className="text-xs text-muted-foreground/80 leading-relaxed font-medium">
                  Please wait for the next academic year&apos;s enrollment cycle. New inductions will be announced on this portal.
                </p>
              </div>
              <button
                onClick={() => setShowJoinModal(false)}
                className="w-full rounded-2xl bg-accent px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-accent/90 transition-all"
              >
                Got it, I&apos;ll wait!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Event Participation Modal */}
      <AnimatePresence>
        {showParticipateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-neutral-950/65 backdrop-blur-sm"
            onClick={() => setShowParticipateModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border/85 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setShowParticipateModal(false)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              {!isRegistered ? (
                <div className="space-y-5">
                  <div className="text-center space-y-2">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-accent/10 px-3.5 py-1 rounded-full">
                      Event Induction
                    </span>
                    <h3 className="text-2xl font-extrabold text-foreground tracking-tight">Event Registration</h3>
                    <p className="text-xs text-muted-foreground">
                      Fill out the form below to secure your volunteer seat in our upcoming social drives.
                    </p>
                  </div>

                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      // Trigger confetti celebration!
                      confetti({
                        particleCount: 120,
                        spread: 70,
                        origin: { y: 0.6 }
                      });
                      setIsRegistered(true);
                    }}
                    className="space-y-4 pt-2 text-left"
                  >
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground mb-1">
                        Full Name
                      </label>
                      <input 
                        type="text" 
                        required
                        value={participantForm.name}
                        onChange={(e) => setParticipantForm({...participantForm, name: e.target.value})}
                        placeholder="John Doe"
                        className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground mb-1">
                          Email Address
                        </label>
                        <input 
                          type="email" 
                          required
                          value={participantForm.email}
                          onChange={(e) => setParticipantForm({...participantForm, email: e.target.value})}
                          placeholder="johndoe@email.com"
                          className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground mb-1">
                          Phone Number
                        </label>
                        <input 
                          type="tel" 
                          required
                          value={participantForm.phone}
                          onChange={(e) => setParticipantForm({...participantForm, phone: e.target.value})}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground mb-1">
                          Department
                        </label>
                        <input 
                          type="text" 
                          required
                          value={participantForm.department}
                          onChange={(e) => setParticipantForm({...participantForm, department: e.target.value})}
                          placeholder="e.g. CSE, IT"
                          className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground mb-1">
                          Year of Study
                        </label>
                        <select 
                          value={participantForm.year}
                          onChange={(e) => setParticipantForm({...participantForm, year: e.target.value})}
                          className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        >
                          <option>1st Year</option>
                          <option>2nd Year</option>
                          <option>3rd Year</option>
                          <option>4th Year</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground mb-1">
                        Select Upcoming Event
                      </label>
                      <select 
                        required
                        value={selectedEvent}
                        onChange={(e) => setSelectedEvent(e.target.value)}
                        className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      >
                        <option value="" disabled>-- Choose an Event --</option>
                        {upcomingObservances && upcomingObservances.map((obs) => (
                          <option key={obs.id} value={obs.title}>
                            {obs.title} ({obs.date})
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-accent py-3.5 text-xs font-bold text-white shadow-lg shadow-accent/25 hover:bg-accent/90 transition-all hover:scale-[1.01] mt-2 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      Submit Participation Request
                    </button>
                  </form>
                </div>
              ) : (
                <div className="text-center py-6 space-y-6">
                  <div className="flex justify-center">
                    <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                      <Check className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-extrabold text-foreground tracking-tight">Registration Complete!</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Thank you, <strong className="text-foreground">{participantForm.name}</strong>! Your seat request for <strong className="text-primary">{selectedEvent}</strong> has been logged.
                    </p>
                    <p className="text-xs text-muted-foreground/80 leading-relaxed font-medium">
                      Our NSS Program Coordinator will email the details and schedule coordinates to your registered email address shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowParticipateModal(false)}
                    className="w-full rounded-2xl bg-primary text-primary-foreground py-3 text-xs font-bold shadow-md hover:opacity-90 transition-all cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
