"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, UserCheck, Heart, Sparkles, Trophy, Star, ShieldCheck } from "lucide-react";
import useNssData from "@/hooks/use-nss-data";

export default function AchievementsPage() {
  const { achievements } = useNssData();

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-red bg-nss-red/10 px-4 py-1.5 rounded-full">
            Unit Honors
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground">
            Awards & Recognitions
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Celebrated achievements of the JIT NSS Unit, recognizing outstanding volunteers, blood camp accomplishments, and community development merits.
          </p>
        </div>

        {/* Counter Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-nss-blue to-[#060b19] opacity-95 z-0" />
          
          <div className="relative z-10 text-center space-y-2 border-b sm:border-b-0 sm:border-r border-white/10 pb-4 sm:pb-0">
            <Trophy className="h-8 w-8 text-nss-gold mx-auto" />
            <h3 className="text-3xl font-extrabold text-white">05+</h3>
            <p className="text-[10px] uppercase font-bold tracking-widest text-slate-350">University Awards</p>
          </div>
          <div className="relative z-10 text-center space-y-2 border-b sm:border-b-0 sm:border-r border-white/10 pb-4 sm:pb-0">
            <UserCheck className="h-8 w-8 text-nss-gold mx-auto" />
            <h3 className="text-3xl font-extrabold text-white">12+</h3>
            <p className="text-[10px] uppercase font-bold tracking-widest text-slate-350">Best Volunteers</p>
          </div>
          <div className="relative z-10 text-center space-y-2">
            <ShieldCheck className="h-8 w-8 text-nss-gold mx-auto" />
            <h3 className="text-3xl font-extrabold text-white">100%</h3>
            <p className="text-[10px] uppercase font-bold tracking-widest text-slate-350">Govt Compliant</p>
          </div>
        </div>

        {/* Timeline Layout */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-nss-blue dark:text-blue-400">Timeline</h2>
            <p className="text-2xl sm:text-3xl font-extrabold">Chronological Honors</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((item, index) => (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                key={item.id}
                className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-extrabold tracking-widest text-nss-gold bg-nss-gold/10 px-3 py-1 rounded-full">
                      Year {item.year}
                    </span>
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">{item.category} Category</span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-extrabold text-base text-foreground leading-tight flex items-start gap-2">
                      <Award className="h-5 w-5 text-nss-red flex-shrink-0 mt-0.5" />
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-nss-blue dark:text-blue-400 font-bold uppercase">Awardee: {item.awardee}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-muted mt-6 flex items-center gap-1 text-[10px] text-muted-foreground font-semibold">
                  <Sparkles className="h-4 w-4 text-nss-gold flex-shrink-0" />
                  RTM Nagpur University official award list
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
