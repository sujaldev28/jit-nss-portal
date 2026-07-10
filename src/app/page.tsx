"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, Tent, Clock, Calendar, ChevronRight, Award, 
  ArrowRight, HeartHandshake, BookOpen, Quote, Star, 
  MapPin, CheckCircle, Volume2
} from "lucide-react";
import useNssData from "@/hooks/use-nss-data";

export default function HomePage() {
  const { statistics, events, news, testimonials } = useNssData();
  const [heroIndex, setHeroIndex] = useState(0);

  const heroBanners = [
    "/images/gallery/WhatsApp Image 2026-07-10 at 8.34.56 PM.jpeg",
    "/images/gallery/WhatsApp Image 2026-07-10 at 8.45.20 PM.jpeg"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroBanners.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  // Filter featured news and latest events
  const latestEvents = events.slice(0, 3);
  const featuredNews = news.filter(item => item.isFeatured).slice(0, 2);

  // Active testimonial slider state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-scroll testimonials
  useEffect(() => {
    if (testimonials.length === 0) return;
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials]);

  // Statistics animation helper
  function Counter({ value, suffix }: { value: number; suffix: string }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const end = value;
      if (start === end) return;

      const duration = 2.0; // 2 seconds
      const totalSteps = 50;
      const stepTime = (duration * 1000) / totalSteps;
      const increment = Math.ceil(end / totalSteps);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }, [value]);

    return (
      <span className="text-3xl font-extrabold md:text-5xl text-nss-gold">
        {count.toLocaleString()}{suffix}
      </span>
    );
  }

  return (
    <div className="relative w-full overflow-hidden">
      
      {/* 1. Fullscreen Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] w-full bg-slate-950 flex items-center justify-center overflow-hidden">
        {/* Background Image Carousel with zoom */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.45, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${heroBanners[heroIndex]}')` }}
            />
          </AnimatePresence>
          {/* Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-slate-950/40 to-slate-950/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-white space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 bg-nss-red/90 border border-nss-red text-xs uppercase tracking-widest font-bold px-4 py-1.5 rounded-full"
          >
            <Volume2 className="h-4 w-4 animate-bounce" />
            National Service Scheme Portal
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-7xl font-extrabold tracking-tight uppercase"
          >
            <span className="text-white block">Not Me</span>
            <span className="text-nss-gold text-outline block text-6xl sm:text-8xl">But You</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto max-w-2xl text-base sm:text-xl text-slate-300 font-medium leading-relaxed"
          >
            Jhulelal Institute of Technology, Nagpur
            <span className="block text-sm text-slate-400 font-normal mt-1">
              Affiliated to RTM Nagpur University | Approved by AICTE
            </span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <Link
              href="/join-nss"
              className="rounded-full bg-nss-red px-8 py-3 text-sm font-bold text-white shadow-lg shadow-nss-red/30 transition-all hover:bg-red-700 hover:scale-105"
            >
              Join NSS Unit
            </Link>
            <Link
              href="/activities"
              className="rounded-full bg-white/10 border border-white/20 px-8 py-3 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              Explore Activities
            </Link>
            {latestEvents.length > 0 && (
              <Link
                href={`/events#${latestEvents[0].id}`}
                className="rounded-full bg-nss-blue px-6 py-3 text-sm font-bold text-white hover:bg-blue-800 transition-all text-xs"
              >
                Latest Event Info
              </Link>
            )}
          </motion.div>
        </div>

        {/* Parallax Stats Cards embedded at the bottom */}
        <div className="absolute bottom-10 left-0 right-0 z-20 hidden lg:block">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid grid-cols-4 gap-4 bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl">
              <div className="text-center border-r border-white/10">
                <p className="text-2xl font-bold text-nss-gold">1000+</p>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Registered Volunteers</p>
              </div>
              <div className="text-center border-r border-white/10">
                <p className="text-2xl font-bold text-nss-gold">100+</p>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Activities Conducted</p>
              </div>
              <div className="text-center border-r border-white/10">
                <p className="text-2xl font-bold text-nss-gold">50+</p>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Residential Camps</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-nss-gold">10,000+</p>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Hours of Service</p>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10">
          <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path 
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,16.18,83.47,21.57,175.76,39,263.85,67.21,321.39,56.44Z" 
              className="fill-background"
            />
          </svg>
        </div>
      </section>

      {/* Mobile Stats grid */}
      <section className="relative bg-background py-8 lg:hidden border-b border-border">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-2 gap-4">
          <div className="bg-card rounded-xl p-4 border border-border text-center shadow-sm">
            <p className="text-3xl font-extrabold text-nss-blue dark:text-blue-400">1000+</p>
            <p className="text-xs text-muted-foreground mt-1">Volunteers</p>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border text-center shadow-sm">
            <p className="text-3xl font-extrabold text-nss-blue dark:text-blue-400">100+</p>
            <p className="text-xs text-muted-foreground mt-1">Activities</p>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border text-center shadow-sm">
            <p className="text-3xl font-extrabold text-nss-blue dark:text-blue-400">50+</p>
            <p className="text-xs text-muted-foreground mt-1">Special Camps</p>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border text-center shadow-sm">
            <p className="text-3xl font-extrabold text-nss-blue dark:text-blue-400">10k+</p>
            <p className="text-xs text-muted-foreground mt-1">Service Hours</p>
          </div>
        </div>
      </section>

      {/* 2. Brand Statements / Motto Infographic */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-xs uppercase tracking-widest font-extrabold text-nss-red">About National Service Scheme</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-foreground leading-tight">
              Inspiring Youth Toward Selfless Service
            </p>
            <p className="text-sm text-muted-foreground">
              The JIT NSS Unit offers student volunteers a vibrant platform to address community challenges, create social change, and build critical life competencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {/* Cards */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-nss-blue/10 flex items-center justify-center text-nss-blue dark:text-blue-400">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Social Development</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Participating in cleanliness campaigns, tree sapling plantations, health care, and disaster relief work to construct a sustainable environment for all.
                </p>
              </div>
              <Link href="/about-nss" className="text-xs font-semibold text-nss-blue dark:text-blue-400 flex items-center gap-1 mt-6 hover:underline">
                NSS Ideology <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-nss-red/10 flex items-center justify-center text-nss-red">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Leadership Development</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Formulating community surveys, team management, and coordinating large-scale camps designed to make students proactive leaders.
                </p>
              </div>
              <Link href="/about-jit" className="text-xs font-semibold text-nss-red flex items-center gap-1 mt-6 hover:underline">
                JIT Mission <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-nss-gold/10 flex items-center justify-center text-nss-gold">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">National Integration</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Collaborating across regions, visiting villages, organizing workshops, and celebrating national days to promote unity and diversity.
                </p>
              </div>
              <Link href="/join-nss" className="text-xs font-semibold text-nss-gold flex items-center gap-1 mt-6 hover:underline">
                Become a Volunteer <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 3. Live Notification / News & Announcements */}
      {featuredNews.length > 0 && (
        <section className="py-10 bg-slate-50 dark:bg-slate-900/40 border-y border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              
              <div className="lg:w-1/3 space-y-3">
                <span className="text-[10px] uppercase font-bold tracking-widest text-nss-red bg-nss-red/10 px-3 py-1 rounded-full">
                  Announcements
                </span>
                <h3 className="text-2xl font-bold">News & Circulars</h3>
                <p className="text-xs text-muted-foreground">
                  Stay updated with the latest events, recruitment deadlines, and official announcements from the JIT Program Office.
                </p>
                <Link href="/news" className="inline-flex items-center gap-1.5 text-xs text-nss-blue dark:text-blue-400 font-semibold hover:underline pt-2">
                  View All Bulletins <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                {featuredNews.map((item) => (
                  <div 
                    key={item.id}
                    className="bg-card border border-border p-5 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-3 font-semibold">
                        <span>{new Date(item.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                        <span className="bg-muted px-2 py-0.5 rounded text-primary">{item.category}</span>
                      </div>
                      <h4 className="font-bold text-sm text-foreground mb-2 leading-snug line-clamp-2">{item.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">{item.content}</p>
                    </div>
                    <div className="pt-4 mt-2 border-t border-muted">
                      <Link href="/news" className="text-xs font-bold text-nss-red hover:underline flex items-center gap-1">
                        Read details <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>
      )}

      {/* 4. Active Statistics Counters Panel */}
      <section className="py-16 bg-[#003A8C] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900 via-nss-blue to-[#060b19] opacity-90 z-0" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-12">
            <h3 className="text-xs font-bold uppercase tracking-widest text-nss-gold">Our Social Impact</h3>
            <p className="text-3xl font-extrabold sm:text-4xl">Service Hours & Environmental Actions</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {statistics.map((stat) => (
              <div 
                key={stat.id} 
                className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center backdrop-blur-sm"
              >
                <div className="mx-auto h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                  {stat.icon === "Users" && <Users className="h-5 w-5 text-nss-gold" />}
                  {stat.icon === "CalendarRange" && <Calendar className="h-5 w-5 text-nss-gold" />}
                  {stat.icon === "Tent" && <Tent className="h-5 w-5 text-nss-gold" />}
                  {stat.icon === "Clock" && <Clock className="h-5 w-5 text-nss-gold" />}
                  {stat.icon === "Trees" && <Award className="h-5 w-5 text-nss-gold" />}
                  {stat.icon === "HeartHandshake" && <HeartHandshake className="h-5 w-5 text-nss-gold" />}
                </div>
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className="text-[10px] text-slate-300 font-semibold uppercase tracking-wider mt-2 leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Activities Cards Section */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <span className="text-xs font-extrabold text-nss-red uppercase tracking-widest">NSS Endeavors</span>
              <h2 className="text-3xl font-extrabold text-foreground">Featured Activities & Campaigns</h2>
            </div>
            <Link 
              href="/activities"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-bold hover:bg-muted transition-colors"
            >
              See All Activities
              <ArrowRight className="h-4 w-4 text-nss-red" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestEvents.map((evt) => (
              <div 
                key={evt.id}
                className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col group"
              >
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <img 
                    src={evt.imageUrl} 
                    alt={evt.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-nss-blue/95 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                    {evt.category}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg text-foreground group-hover:text-nss-blue leading-snug">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                      {evt.description}
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t border-muted flex items-center justify-between text-[11px] text-muted-foreground font-semibold">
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

      {/* 6. Testimonial Carousels */}
      {testimonials.length > 0 && (
        <section className="py-16 bg-slate-50 dark:bg-slate-950 border-t border-border">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-2 mb-10">
              <span className="text-xs uppercase font-extrabold text-nss-red tracking-widest">Feedback</span>
              <h2 className="text-3xl font-extrabold">Voices of JIT NSS Community</h2>
            </div>

            <div className="relative bg-card border border-border rounded-3xl p-6 sm:p-10 shadow-lg min-h-[250px] flex flex-col justify-between overflow-hidden">
              {/* Giant quote background decoration */}
              <Quote className="absolute -top-4 -left-4 h-32 w-32 text-slate-100 dark:text-slate-900 pointer-events-none z-0" />
              
              <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                <div className="flex gap-1 text-nss-gold">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-nss-gold text-nss-gold" />
                  ))}
                </div>
                
                <p className="text-sm sm:text-base text-foreground italic leading-relaxed max-w-3xl">
                  &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-muted w-full justify-center">
                  <img 
                    src={testimonials[activeTestimonial].avatar} 
                    alt={testimonials[activeTestimonial].name}
                    className="h-12 w-12 rounded-full border border-nss-blue bg-muted object-cover"
                  />
                  <div className="text-left">
                    <h4 className="font-bold text-sm text-foreground leading-none">
                      {testimonials[activeTestimonial].name}
                    </h4>
                    <span className="text-[10px] text-muted-foreground font-semibold uppercase mt-1 block">
                      {testimonials[activeTestimonial].role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Slider dots indicators */}
              <div className="flex justify-center gap-2 mt-6 relative z-10">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`h-2.5 w-2.5 rounded-full transition-all ${
                      activeTestimonial === i ? "bg-nss-blue w-6" : "bg-slate-350"
                    }`}
                    aria-label={`Slide testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. Call To Action Footer Banner */}
      <section className="bg-gradient-to-r from-nss-blue to-[#0b132b] py-16 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url('${heroBanners[0]}')` }} />
        
        <div className="relative z-10 mx-auto max-w-4xl px-4 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-none">
            Ready to Make a Real Impact?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Become a part of the JIT National Service Scheme Unit. Learn life values, build cooperative partnerships, and lead key campaigns in our adopted communities.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              href="/join-nss"
              className="rounded-full bg-nss-red px-8 py-3.5 text-sm font-bold text-white shadow-xl hover:bg-red-700 transition-transform hover:scale-105 active:scale-95"
            >
              Apply Online Registration
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-white/10 border border-white/20 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-all"
            >
              Get Office Address
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
