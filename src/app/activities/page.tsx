"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, MapPin, Users, Clock, Info, CheckCircle2, 
  HelpCircle, Sparkles, Filter, ChevronRight, X
} from "lucide-react";
import Link from "next/link";
import useNssData from "@/hooks/use-nss-data";
import { NSSEvent } from "@/lib/data/db";

export default function ActivitiesPage() {
  const { events } = useNssData();
  const [filter, setFilter] = useState<string>("All");
  const [selectedEvent, setSelectedEvent] = useState<NSSEvent | null>(null);

  // Group events/activities categories
  const categories = ["All", "Blood Donation", "Tree Plantation", "Cleanliness Drive", "Health Awareness", "Village Adoption", "Women Empowerment"];

  const filteredEvents = events.filter(evt => {
    if (filter === "All") return true;
    return evt.category === filter;
  });

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-red bg-nss-red/10 px-4 py-1.5 rounded-full">
            Unit Activities
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground">
            Social Service Campaigns
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Explore the regular and special camp initiatives executed by Jhulelal Institute of Technology NSS Unit. We combine engineering intellect with social empathy.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-y border-border py-4">
          <Filter className="h-4 w-4 text-muted-foreground mr-2 hidden sm:block" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                filter === cat 
                  ? "bg-nss-blue text-white shadow-sm" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((evt) => (
              <motion.div
                layout
                key={evt.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group"
              >
                <div className="relative h-56 bg-slate-900 overflow-hidden">
                  <img 
                    src={evt.imageUrl} 
                    alt={evt.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-nss-blue/95 text-white text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                    {evt.category}
                  </div>
                  <div className={`absolute top-3 right-3 text-[9px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded text-white ${
                    evt.status === "Completed" ? "bg-emerald-600" : evt.status === "Ongoing" ? "bg-orange-500" : "bg-blue-600"
                  }`}>
                    {evt.status}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-extrabold text-base text-foreground group-hover:text-primary leading-snug">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                      {evt.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-muted">
                    <div className="grid grid-cols-2 gap-3 text-[11px] text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-nss-red" />
                        <span>{new Date(evt.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-nss-red" />
                        <span className="truncate">{evt.location.split(",")[0]}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedEvent(evt)}
                      className="w-full inline-flex items-center justify-center gap-1 rounded-xl bg-muted py-2.5 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all mt-2"
                    >
                      <Info className="h-4 w-4" />
                      View Outcomes & Metrics
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-16 bg-muted/30 border border-dashed border-border rounded-2xl space-y-3">
            <HelpCircle className="h-10 w-10 text-muted-foreground mx-auto" />
            <h3 className="font-bold text-sm">No Campaigns Found</h3>
            <p className="text-xs text-muted-foreground">There are currently no events registered in this specific category.</p>
          </div>
        )}

      </div>

      {/* Details Dialog Modal Backdrop */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setSelectedEvent(null)}
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-lg rounded-2xl shadow-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-48 bg-slate-900">
                <img 
                  src={selectedEvent.imageUrl} 
                  alt={selectedEvent.title} 
                  className="w-full h-full object-cover opacity-80"
                />
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-3 right-3 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-[9px] uppercase font-bold tracking-widest bg-nss-red px-2 py-0.5 rounded-full">
                    {selectedEvent.category}
                  </span>
                  <h3 className="text-lg font-bold mt-1.5 drop-shadow-md">{selectedEvent.title}</h3>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Description</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{selectedEvent.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-y border-muted py-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-semibold">Date & Time</span>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                      <Calendar className="h-4 w-4 text-nss-blue dark:text-blue-400" />
                      <span>{new Date(selectedEvent.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground block pl-5.5">{selectedEvent.time}</span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-semibold">Venue</span>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                      <MapPin className="h-4 w-4 text-nss-blue dark:text-blue-400" />
                      <span className="truncate">{selectedEvent.location}</span>
                    </div>
                  </div>
                </div>

                {/* Outcomes / Statistics */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Impact Statistics</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-muted p-3 rounded-xl text-center space-y-1">
                      <Users className="h-4 w-4 text-nss-red mx-auto" />
                      <p className="text-sm font-extrabold text-foreground">{selectedEvent.participants}</p>
                      <p className="text-[9px] uppercase tracking-wider text-muted-foreground">Participants</p>
                    </div>
                    <div className="bg-muted p-3 rounded-xl text-center space-y-1">
                      <Clock className="h-4 w-4 text-nss-red mx-auto" />
                      <p className="text-sm font-extrabold text-foreground">{selectedEvent.hoursServed}h</p>
                      <p className="text-[9px] uppercase tracking-wider text-muted-foreground">Service Hours</p>
                    </div>
                    <div className="bg-muted p-3 rounded-xl text-center space-y-1">
                      <CheckCircle2 className="h-4 w-4 text-nss-red mx-auto" />
                      <p className="text-sm font-extrabold text-foreground">100%</p>
                      <p className="text-[9px] uppercase tracking-wider text-muted-foreground">Execution</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  {selectedEvent.isUpcoming ? (
                    <Link
                      href={`/join-nss`}
                      className="rounded-full bg-nss-red px-6 py-2.5 text-xs font-bold text-white hover:bg-red-700 hover:scale-105 transition-transform"
                    >
                      Register to Participate
                    </Link>
                  ) : (
                    <button
                      onClick={() => setSelectedEvent(null)}
                      className="rounded-full bg-secondary px-6 py-2.5 text-xs font-bold text-foreground hover:bg-muted"
                    >
                      Close Window
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
