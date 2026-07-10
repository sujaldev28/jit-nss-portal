"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Linkedin, Instagram, Users, ShieldAlert, GraduationCap, ChevronRight } from "lucide-react";
import useNssData from "@/hooks/use-nss-data";

export default function TeamPage() {
  const { team } = useNssData();
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = ["All", "Faculty Officers", "Student Coordinators", "Committee Heads", "Volunteer Leaders"];

  // Filter team members based on position definitions
  const filteredTeam = team.filter(member => {
    if (activeTab === "All") return true;
    if (activeTab === "Faculty Officers") {
      return member.position === "Programme Officer" || member.position === "Assistant Programme Officer";
    }
    if (activeTab === "Student Coordinators") {
      return member.position === "Student Coordinator" || member.position === "Core Member";
    }
    if (activeTab === "Committee Heads") {
      return member.position === "Committee Head";
    }
    if (activeTab === "Volunteer Leaders") {
      return member.position === "Volunteer Leader";
    }
    return true;
  });

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-blue bg-nss-blue/10 px-4 py-1.5 rounded-full dark:text-blue-400">
            NSS Leadership
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground">
            Our Program Team
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Meet the faculty advisers and student coordinators directing community development, health campus assemblies, and rural outreach at JIT Nagpur.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-y border-border py-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                activeTab === cat 
                  ? "bg-nss-blue text-white shadow-sm" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredTeam.map((member) => (
              <motion.div
                layout
                key={member.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group relative overflow-hidden"
              >
                {/* Visual profile detail */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 bg-slate-100 dark:bg-slate-800 rounded-full border border-border overflow-hidden flex-shrink-0">
                      <img 
                        src={member.photo} 
                        alt={member.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base text-foreground leading-tight">{member.name}</h3>
                      <p className="text-[10px] text-nss-red font-bold uppercase mt-1 tracking-wider">{member.position}</p>
                      
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-semibold mt-0.5">
                        <GraduationCap className="h-3 w-3 flex-shrink-0" />
                        <span className="truncate">{member.department} {member.year ? `(${member.year})` : ""}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed italic pt-2">
                    &ldquo;{member.bio}&rdquo;
                  </p>
                </div>

                {/* Social links */}
                <div className="flex items-center gap-3 pt-4 border-t border-muted mt-6">
                  {member.socials.email && (
                    <a
                      href={`mailto:${member.socials.email}`}
                      className="rounded-full bg-muted p-2 text-foreground/70 hover:bg-nss-red hover:text-white transition-colors"
                      title="Send Email"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  )}
                  {member.socials.linkedin && (
                    <a
                      href={member.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-muted p-2 text-foreground/70 hover:bg-nss-blue hover:text-white transition-colors"
                      title="LinkedIn Profile"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                  {member.socials.instagram && (
                    <a
                      href={member.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-muted p-2 text-foreground/70 hover:bg-pink-600 hover:text-white transition-colors"
                      title="Instagram Profile"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredTeam.length === 0 && (
          <div className="text-center py-16 bg-muted/30 border border-dashed border-border rounded-2xl space-y-3">
            <Users className="h-10 w-10 text-muted-foreground mx-auto" />
            <h3 className="font-bold text-sm">No Team Members Listed</h3>
            <p className="text-xs text-muted-foreground">There are currently no personnel registered in this category.</p>
          </div>
        )}

      </div>
    </div>
  );
}
