"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Eye, Target, Compass, Heart, Award, ShieldAlert } from "lucide-react";

export default function AboutJitPage() {
  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-blue bg-nss-blue/10 px-4 py-1.5 rounded-full dark:text-blue-400">
            Institutional Unit
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground">
            JIT NSS Unit
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Established with a vision to build socially conscious engineers, the NSS Unit of Jhulelal Institute of Technology, Nagpur acts as the heart of community initiatives.
          </p>
        </div>

        {/* Vision & Mission Card Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="h-10 w-10 rounded-lg bg-nss-blue/10 flex items-center justify-center text-nss-blue dark:text-blue-400">
                <Eye className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-foreground">Our Vision</h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                To evolve as a leading technical student unit recognized for societal development, where young technocrats combine scientific wisdom with compassionate voluntary service to build an equitable, green, and self-reliant nation.
              </p>
            </div>
            <div className="h-1 bg-gradient-to-r from-nss-blue to-transparent rounded-full mt-4" />
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="h-10 w-10 rounded-lg bg-nss-red/10 flex items-center justify-center text-nss-red">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-foreground">Our Mission</h2>
              <ul className="space-y-2 text-xs text-muted-foreground list-disc pl-4 leading-relaxed">
                <li>Cultivate values of volunteerism, leadership, and rural social responsibility among engineering students.</li>
                <li>Design sustainable community development programs targeting digital literacy, energy auditing, and solid waste management.</li>
                <li>Mobilize community resources to respond rapidly to environmental conservation and national disasters.</li>
              </ul>
            </div>
            <div className="h-1 bg-gradient-to-r from-nss-red to-transparent rounded-full mt-4" />
          </div>
        </div>

        {/* Core Values grid */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-nss-red">Core Objectives</h2>
            <p className="text-2xl sm:text-3xl font-extrabold">Values That Guide Our JIT Unit</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { title: "Environmental Protection", desc: "Executing annual plantation drives, waste recycling audits, and clean energy promotions in adopted villages.", icon: Sparkles },
              { title: "Leadership & Integrity", desc: "Enabling students to take absolute ownership of campaigns, managing volunteers, resources, and reports.", icon: Compass },
              { title: "Social Responsibility", desc: "Constructing infrastructure (soak pits, libraries, water harvesting) in rural schools to support development.", icon: Heart }
            ].map((value, i) => {
              const Icon = value.icon;
              return (
                <div key={i} className="bg-card border border-border rounded-2xl p-5 space-y-3 shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-9 w-9 bg-muted rounded-xl flex items-center justify-center text-nss-blue dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-sm text-foreground">{value.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Institutional Messages from Dignitaries */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-nss-blue dark:text-blue-400">Messages</h2>
            <p className="text-2xl sm:text-3xl font-extrabold">Words from Our Leadership</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Principal Message */}
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
              <div className="space-y-4">
                <p className="text-xs text-muted-foreground italic leading-relaxed">
                  &ldquo;Technical education is complete only when our engineers are equipped with human values. The NSS Unit of JIT has done a phenomenal job in bridging the gap between technological innovation and community service, providing real solutions on the ground.&rdquo;
                </p>
                
                <div className="flex items-center gap-4 pt-4 border-t border-muted">
                  <div className="h-12 w-12 bg-slate-200 dark:bg-slate-800 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-slate-500">
                    PR
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-foreground">Dr. Narendra Bawane</h4>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold mt-0.5">Principal, JIT Nagpur</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Programme Officer Message */}
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
              <div className="space-y-4">
                <p className="text-xs text-muted-foreground italic leading-relaxed">
                  &ldquo;NSS JIT is not just a student committee; it is a movement that prepares students for life. We challenge our youth to leave their comfort zones, understand rural realities, and serve the community under the true spirit of &lsquo;Not Me But You&rsquo;.&rdquo;
                </p>
                
                <div className="flex items-center gap-4 pt-4 border-t border-muted">
                  <div className="h-12 w-12 bg-slate-200 dark:bg-slate-800 rounded-full flex-shrink-0 overflow-hidden border border-nss-blue">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=ManojPande" alt="Dr. Manoj Pande" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-foreground">Dr. Manoj Pande</h4>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold mt-0.5">Programme Officer, JIT NSS</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
