"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Tent, Eye, Target, Award, ArrowRight, Volume2, Calendar, MapPin
} from "lucide-react";
import useNssData from "@/hooks/use-nss-data";
import { STUDENT_BENEFITS, MAJOR_CAMPAIGNS } from "@/lib/data/db";

export default function HomePage() {
  const { pastEvents, news } = useNssData();
  const [heroIndex, setHeroIndex] = useState(0);

  const heroBanners = [
    "/images/gallery/7days nss camp.jpeg",
    "/images/gallery/independence day.jpeg"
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
      <section className="relative h-[85vh] min-h-[550px] w-full bg-slate-950 flex items-center justify-center overflow-hidden animate-fade-in">
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.45, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.2 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${heroBanners[heroIndex]}')` }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-slate-950/40 to-slate-950/75" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-white space-y-6">
          {/* Logo & Accreditation Badges Row */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 bg-slate-900/60 backdrop-blur-md border border-white/10 px-5 py-3 rounded-2xl max-w-xl sm:max-w-2xl mx-auto shadow-2xl"
          >
            {/* JIT Badge */}
            <div className="flex items-center gap-1.5">
              <img src="/images/logos/jit.png" alt="JIT Logo" className="h-9 sm:h-11 w-auto object-contain" />
              <div className="text-left hidden sm:block">
                <p className="text-[9px] font-extrabold leading-none text-white uppercase">JIT</p>
                <p className="text-[7px] text-slate-400 leading-none">Nagpur</p>
              </div>
            </div>

            {/* NSS Badge */}
            <div className="flex items-center gap-1.5 border-l border-white/10 pl-4">
              <img src="/images/logos/nss.png" alt="NSS Logo" className="h-9 sm:h-11 w-auto object-contain" />
              <div className="text-left hidden sm:block">
                <p className="text-[9px] font-extrabold leading-none text-white uppercase">NSS</p>
                <p className="text-[7px] text-slate-400 leading-none">Unit</p>
              </div>
            </div>

            {/* NAAC A+ Badge */}
            <div className="flex items-center gap-1.5 border-l border-white/10 pl-4">
              <img src="/images/logos/naac.png" alt="NAAC A+ Badge" className="h-9 sm:h-11 w-auto object-contain" />
              <div className="text-left hidden sm:block">
                <p className="text-[9px] font-extrabold leading-none text-nss-gold uppercase">NAAC A+</p>
                <p className="text-[7px] text-slate-400 leading-none">Grade</p>
              </div>
            </div>

            {/* NBA Badge */}
            <div className="flex items-center gap-1.5 border-l border-white/10 pl-4">
              <img src="/images/logos/nba.png" alt="NBA Badge" className="h-9 sm:h-11 w-auto object-contain" />
              <div className="text-left hidden sm:block">
                <p className="text-[9px] font-extrabold leading-none text-blue-400 uppercase">NBA</p>
                <p className="text-[7px] text-slate-400 leading-none">Accredited</p>
              </div>
            </div>
          </motion.div>

          {/* Full College Name Banner */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="space-y-1.5 max-w-2xl mx-auto pt-2"
          >
            <span className="text-[9px] uppercase font-bold tracking-widest text-nss-red bg-nss-red/10 border border-nss-red/20 px-3.5 py-1 rounded-full">
              National Service Scheme
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-white leading-tight uppercase mt-2">
              Jhulelal Institute of Technology, Nagpur
            </h2>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
              Autonomous Institute &bull; Affiliated to RTMNU Nagpur
            </p>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight uppercase pt-2"
          >
            <span className="text-white block">Not Me</span>
            <span className="text-nss-gold text-outline block text-5xl sm:text-7xl mt-1">But You</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <Link
              href="/join-nss"
              className="rounded-full bg-nss-red px-8 py-3 text-xs font-bold text-white shadow-lg transition-all hover:bg-red-700 hover:scale-105"
            >
              Join NSS Unit
            </Link>
            <Link
              href="/activities"
              className="rounded-full bg-white/10 border border-white/20 px-8 py-3 text-xs font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              Explore Activities
            </Link>
          </motion.div>
        </div>

        {/* Stats card banner at bottom */}
        <div className="absolute bottom-6 left-0 right-0 z-20 hidden lg:block">
          <div className="mx-auto max-w-5xl px-4">
            <div className="grid grid-cols-4 gap-4 bg-slate-900/85 backdrop-blur-md rounded-2xl p-5 border border-white/10 shadow-2xl">
              <div className="text-center border-r border-white/10">
                <p className="text-xl font-bold text-nss-gold">100 Students</p>
                <p className="text-[9px] uppercase tracking-widest text-slate-400">Official Strength</p>
              </div>
              <div className="text-center border-r border-white/10">
                <p className="text-xl font-bold text-nss-gold">Registered</p>
                <p className="text-[9px] uppercase tracking-widest text-slate-400">Under RTMNU Nagpur</p>
              </div>
              <div className="text-center border-r border-white/10">
                <p className="text-xl font-bold text-nss-gold">2 adopted</p>
                <p className="text-[9px] uppercase tracking-widest text-slate-400">Villages (Lonara & Ghumthala)</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-nss-gold">Regular & Special</p>
                <p className="text-[9px] uppercase tracking-widest text-slate-400">NSS Camp Campaigns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10">
          <svg className="relative block w-full h-[40px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,16.18,83.47,21.57,175.76,39,263.85,67.21,321.39,56.44Z" className="fill-background" />
          </svg>
        </div>
      </section>

      {/* Mobile Stats */}
      <section className="bg-background py-6 border-b border-border lg:hidden">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-2 gap-3 text-center">
          <div className="bg-card border border-border p-3.5 rounded-xl">
            <p className="text-xl font-extrabold text-nss-blue dark:text-blue-400">100 Students</p>
            <p className="text-[9px] text-muted-foreground uppercase">Volunteer Strength</p>
          </div>
          <div className="bg-card border border-border p-3.5 rounded-xl">
            <p className="text-xl font-extrabold text-nss-blue dark:text-blue-400">RTMNU</p>
            <p className="text-[9px] text-muted-foreground uppercase">NSS Registered Unit</p>
          </div>
          <div className="bg-card border border-border p-3.5 rounded-xl">
            <p className="text-xl font-extrabold text-nss-blue dark:text-blue-400">2 Villages</p>
            <p className="text-[9px] text-muted-foreground uppercase">Lonara & Ghumthala</p>
          </div>
          <div className="bg-card border border-border p-3.5 rounded-xl">
            <p className="text-xl font-extrabold text-nss-blue dark:text-blue-400">Annual Camp</p>
            <p className="text-[9px] text-muted-foreground uppercase">Special NSS Camp</p>
          </div>
        </div>
      </section>

      {/* 2. Vision & Mission Cards */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-xs uppercase tracking-widest font-extrabold text-nss-red">Core Ideology</h2>
            <p className="text-3xl font-extrabold text-foreground">Vision & Mission</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-lg bg-nss-blue/10 flex items-center justify-center text-nss-blue dark:text-blue-400">
                  <Eye className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Our Vision</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  To nurture socially responsible, compassionate, and dynamic youth who actively contribute to nation-building through community service.
                </p>
              </div>
              <div className="h-1 bg-gradient-to-r from-nss-blue to-transparent rounded-full mt-6" />
            </div>

            {/* Mission */}
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-lg bg-nss-red/10 flex items-center justify-center text-nss-red">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Our Mission</h3>
                <ul className="space-y-2 text-xs text-muted-foreground list-disc pl-4 leading-relaxed">
                  <li>Develop students&apos; personalities through community service.</li>
                  <li>Promote volunteerism and responsible citizenship.</li>
                  <li>Foster leadership, teamwork, and social commitment.</li>
                  <li>Encourage environmental sustainability and rural development.</li>
                </ul>
              </div>
              <div className="h-1 bg-gradient-to-r from-nss-red to-transparent rounded-full mt-6" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Official Announcements Banner */}
      {featuredNews.length > 0 && (
        <section className="py-10 bg-slate-50 dark:bg-slate-900/40 border-y border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 items-start">
            <div className="lg:w-1/3 space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-widest text-nss-red bg-nss-red/10 px-3 py-1 rounded-full">
                Verified Notifications
              </span>
              <h3 className="text-2xl font-bold">Official Announcements</h3>
              <p className="text-xs text-muted-foreground">
                Get circulars and notifications released by the Jhulelal Institute of Technology NSS Unit office.
              </p>
              <Link href="/news" className="inline-flex items-center gap-1.5 text-xs text-nss-blue dark:text-blue-400 font-semibold hover:underline pt-2">
                View All Announcements <ArrowRight className="h-3 w-3 text-nss-red" />
              </Link>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {featuredNews.map((item) => (
                <div key={item.id} className="bg-card border border-border p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-[9px] text-muted-foreground font-semibold">
                      <span>{new Date(item.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                      <span className="bg-muted px-2 py-0.5 rounded text-primary">{item.category}</span>
                    </div>
                    <h4 className="font-bold text-sm text-foreground line-clamp-2 leading-snug">{item.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">{item.content}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-muted">
                    <Link href="/news" className="text-xs font-bold text-nss-red hover:underline flex items-center gap-1">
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
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-nss-red">Incentives</span>
            <h2 className="text-3xl font-extrabold">Student Volunteer Benefits</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {STUDENT_BENEFITS.map((benefit, i) => (
              <div 
                key={benefit.id} 
                className="bg-card border border-border rounded-xl p-4 flex flex-col justify-between hover:border-nss-blue transition-all"
              >
                <div className="h-8 w-8 rounded-lg bg-nss-blue/10 flex items-center justify-center text-nss-blue dark:text-blue-400 mb-3">
                  <Award className="h-4.5 w-4.5" />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed font-semibold">
                  {benefit.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Major Campaigns Tags Panel */}
      <section className="py-12 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-nss-blue to-[#060b19] opacity-90 z-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold text-nss-gold uppercase tracking-widest">Flagship Drives</span>
            <h3 className="text-2xl font-extrabold sm:text-3xl">Official Major Campaigns</h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
            {MAJOR_CAMPAIGNS.map((campaign, i) => (
              <span 
                key={i} 
                className="bg-white/10 border border-white/10 rounded-full px-4 py-2 text-xs font-bold text-white tracking-wide"
              >
                {campaign}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Past Events (Only verified with images) */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div className="space-y-2">
              <span className="text-xs font-extrabold text-nss-red uppercase tracking-widest">Visual Records</span>
              <h2 className="text-3xl font-extrabold">Recent Campaigns</h2>
            </div>
            <Link 
              href="/gallery" 
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-bold hover:bg-muted"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4 text-nss-red" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPastEvents.map((evt) => (
              <div key={evt.id} className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col group">
                <div className="relative h-60 bg-slate-950 overflow-hidden">
                  <img 
                    src={evt.imageUrl} 
                    alt={evt.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-nss-blue text-white text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                    {evt.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-extrabold text-sm leading-snug group-hover:text-primary">{evt.title}</h3>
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
      <section className="py-16 bg-slate-50 dark:bg-slate-900/30 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase font-extrabold text-nss-red">Village Adoption</span>
            <h2 className="text-3xl font-extrabold">Adopted Villages Focus</h2>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              NSS volunteers are actively deployed in adopt village communities to run rural education, literacy, hygiene, and cleanliness actions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Lonara */}
            <div className="bg-card border border-border p-6 sm:p-8 rounded-2xl shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Tent className="h-5 w-5 text-nss-blue dark:text-blue-400" />
                <h3 className="text-lg font-bold">Lonara adopted Village</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Focused rural outreach camp center where JIT NSS volunteers execute community cleaning, school paintings, and environment check-ups.
              </p>
              <div className="pt-2 border-t border-muted space-y-2">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Key Rural Initiatives:</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Rural Education", "Digital Literacy", "School Beautification", "Health & Hygiene", 
                    "Tree Plantation", "Community Cleanliness", "Joy of Giving", "Environmental Conservation"
                  ].map((init) => (
                    <span key={init} className="bg-muted text-foreground text-[9px] font-bold px-2 py-0.5 rounded">
                      {init}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Ghumthala */}
            <div className="bg-card border border-border p-6 sm:p-8 rounded-2xl shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Tent className="h-5 w-5 text-nss-blue dark:text-blue-400" />
                <h3 className="text-lg font-bold">Ghumthala (Gumtala) adopted Village</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Coordinated rural surveys and community assemblies addressing digital transactions awareness and hygiene drives.
              </p>
              <div className="pt-2 border-t border-muted space-y-2">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Key Rural Initiatives:</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Rural Education", "Digital Literacy", "School Beautification", "Health & Hygiene", 
                    "Tree Plantation", "Community Cleanliness", "Joy of Giving", "Environmental Conservation"
                  ].map((init) => (
                    <span key={init} className="bg-muted text-foreground text-[9px] font-bold px-2 py-0.5 rounded">
                      {init}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Join Call Banner */}
      <section className="bg-gradient-to-r from-nss-blue to-[#0b132b] py-16 text-white text-center relative overflow-hidden">
        <div className="relative z-10 mx-auto max-w-3xl px-4 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-none">Become an NSS Volunteer</h2>
          <p className="text-slate-350 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
            Participate in nation building and rural service. Inductions are open annually. Get ready to earn incentive marks and build core leadership traits.
          </p>
          <div className="pt-2">
            <Link
              href="/join-nss"
              className="rounded-full bg-nss-red px-8 py-3.5 text-xs font-bold text-white shadow-xl hover:bg-red-700"
            >
              Enroll Online Application
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
