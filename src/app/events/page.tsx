"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, MapPin, Clock, ArrowRight, Bell, 
  ChevronRight, CalendarDays, CheckCircle, Hourglass, Sparkles 
} from "lucide-react";
import useNssData from "@/hooks/use-nss-data";
import { NSSEvent } from "@/lib/data/db";

export default function EventsPage() {
  const { events } = useNssData();
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [nextEvent, setNextEvent] = useState<NSSEvent | null>(null);

  // Find next upcoming event
  useEffect(() => {
    const upcoming = events
      .filter(e => e.isUpcoming && new Date(e.date) >= new Date())
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    if (upcoming.length > 0) {
      setNextEvent(upcoming[0]);
    } else {
      // Fallback to any upcoming if none sorted
      const fallback = events.find(e => e.isUpcoming);
      if (fallback) setNextEvent(fallback);
    }
  }, [events]);

  // Countdown timer calculations
  useEffect(() => {
    if (!nextEvent) return;

    const eventDate = new Date(`${nextEvent.date}T${nextEvent.time.split(" - ")[0] || "09:00 AM"}`).getTime();
    
    const calculateTime = () => {
      const now = new Date().getTime();
      const distance = eventDate - now;

      if (distance < 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [nextEvent]);

  const upcomingEvents = events.filter(e => e.isUpcoming);
  const pastEvents = events.filter(e => !e.isUpcoming);

  const activeEvents = tab === "upcoming" ? upcomingEvents : pastEvents;

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-red bg-nss-red/10 px-4 py-1.5 rounded-full">
            NSS Schedule
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground">
            Activity Calendar
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Stay informed about our upcoming blood donation camps, village activities, plantation drives, and review records of successfully accomplished works.
          </p>
        </div>

        {/* Countdown Banner to Next Major Event */}
        {nextEvent && (
          <div className="bg-[#003A8C] text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-nss-blue to-[#0b132b] opacity-95 z-0" />
            
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between">
              <div className="space-y-4 text-center md:text-left max-w-md">
                <span className="inline-flex items-center gap-1.5 bg-nss-gold text-slate-950 text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full">
                  <Bell className="h-3.5 w-3.5 animate-swing" />
                  Upcoming Event
                </span>
                <h2 className="text-2xl font-extrabold leading-tight">{nextEvent.title}</h2>
                
                <div className="flex flex-col sm:flex-row gap-3 text-xs text-slate-350">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-nss-gold" />
                    <span>{new Date(nextEvent.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-nss-gold" />
                    <span>{nextEvent.location}</span>
                  </div>
                </div>
              </div>

              {/* Countdown Timer Display */}
              <div className="flex flex-col items-center gap-3">
                <span className="text-[10px] font-bold text-nss-gold uppercase tracking-widest">Starts In</span>
                <div className="flex gap-2 text-center">
                  {[
                    { label: "Days", val: countdown.days },
                    { label: "Hours", val: countdown.hours },
                    { label: "Mins", val: countdown.minutes },
                    { label: "Secs", val: countdown.seconds }
                  ].map((unit) => (
                    <div key={unit.label} className="bg-white/10 rounded-xl p-2.5 min-w-[65px] border border-white/15">
                      <p className="text-2xl font-extrabold text-white">{String(unit.val).padStart(2, "0")}</p>
                      <p className="text-[9px] uppercase font-semibold text-slate-400 mt-1">{unit.label}</p>
                    </div>
                  ))}
                </div>
                <Link
                  href="/join-nss"
                  className="rounded-full bg-nss-red px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-red-700 hover:scale-105 transition-all w-full text-center mt-2"
                >
                  Register Now
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Tab Selection */}
        <div className="flex items-center justify-center border-b border-border">
          <div className="flex gap-6">
            <button
              onClick={() => setTab("upcoming")}
              className={`pb-4 text-sm font-bold tracking-wider relative transition-colors ${
                tab === "upcoming" ? "text-primary border-b-2 border-nss-red" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Hourglass className="h-4 w-4" />
                Upcoming Campaigns ({upcomingEvents.length})
              </span>
            </button>
            <button
              onClick={() => setTab("past")}
              className={`pb-4 text-sm font-bold tracking-wider relative transition-colors ${
                tab === "past" ? "text-primary border-b-2 border-nss-red" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4" />
                Completed Events ({pastEvents.length})
              </span>
            </button>
          </div>
        </div>

        {/* Events list */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="space-y-6"
            >
              {activeEvents.map((evt) => (
                <div 
                  key={evt.id} 
                  id={evt.id}
                  className="bg-card border border-border rounded-2xl p-5 flex flex-col md:flex-row gap-6 shadow-sm hover:shadow-md transition-shadow group"
                >
                  {/* Event image */}
                  <div className="w-full md:w-44 h-44 bg-slate-900 rounded-xl overflow-hidden flex-shrink-0">
                    <img 
                      src={evt.imageUrl} 
                      alt={evt.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Event details */}
                  <div className="flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase font-bold tracking-wider text-muted-foreground font-semibold">
                        <span className="bg-nss-blue/15 text-nss-blue dark:text-blue-400 px-2.5 py-0.5 rounded-full">
                          {evt.category}
                        </span>
                        <span>&bull;</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-nss-red" />
                          {evt.time}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary leading-tight">
                        {evt.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {evt.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-muted flex flex-wrap items-center justify-between gap-4">
                      <div className="flex gap-4 text-[11px] text-muted-foreground font-semibold">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 text-nss-red" />
                          {new Date(evt.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4 text-nss-red" />
                          {evt.location}
                        </span>
                      </div>

                      {evt.isUpcoming ? (
                        <Link
                          href="/join-nss"
                          className="rounded-xl bg-nss-red px-5 py-2 text-xs font-bold text-white hover:bg-red-700 hover:scale-105 transition-all flex items-center gap-1.5"
                        >
                          Register to Join
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                          <CheckCircle className="h-4 w-4" />
                          Successfully Executed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {activeEvents.length === 0 && (
                <div className="text-center py-16 bg-muted/30 border border-dashed border-border rounded-2xl space-y-3">
                  <CalendarDays className="h-10 w-10 text-muted-foreground mx-auto" />
                  <h3 className="font-bold text-sm">No Events Listed</h3>
                  <p className="text-xs text-muted-foreground">There are currently no events registered in this list.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
