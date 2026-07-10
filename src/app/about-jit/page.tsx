"use client";

import React, { useState, useEffect } from "react";
import { 
  Eye, Target, ShieldCheck, Award, Heart, HelpCircle, 
  Sparkles, Compass, Users, Lock, Clock, Mail, Info 
} from "lucide-react";

export default function AboutJitPage() {
  const [countdown, setCountdown] = useState({ days: 30, hours: 12, minutes: 45, seconds: 0 });

  // Simple simulated countdown to the committee reveal (e.g. NSS Day Sept 24)
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        clearInterval(timer);
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const objectivesList = [
    "Develop students' personalities through community service.",
    "Promote social welfare and responsible citizenship.",
    "Encourage selfless service and volunteerism.",
    "Build leadership and teamwork skills.",
    "Foster empathy and respect for diversity.",
    "Promote environmental conservation.",
    "Strengthen national integration and civic values."
  ];

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-blue bg-nss-blue/10 px-4 py-1.5 rounded-full dark:text-blue-400">
            JIT Unit Profile
          </span>
          <h1 className="text-4xl font-extrabold text-foreground">
            JIT NSS Unit
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Official National Service Scheme Unit registered under Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU). Jhulelal Institute of Technology (JIT), Nagpur is an Autonomous Institute, Accredited with Grade A+ by NAAC, and has NBA Accredited programs.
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
                To nurture socially responsible, compassionate, and dynamic youth who actively contribute to nation-building through community service.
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
                <li>Develop students&apos; personalities through community service.</li>
                <li>Promote volunteerism and responsible citizenship.</li>
                <li>Foster leadership, teamwork, and social commitment.</li>
                <li>Encourage environmental sustainability and rural development.</li>
              </ul>
            </div>
            <div className="h-1 bg-gradient-to-r from-nss-red to-transparent rounded-full mt-4" />
          </div>
        </div>

        {/* Objectives (Icon cards) */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-nss-red">Aims</span>
            <h2 className="text-2xl font-extrabold text-foreground">Core Objectives</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {objectivesList.map((obj, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-4 space-y-2 flex flex-col justify-between">
                <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center text-nss-blue dark:text-blue-400">
                  <Award className="h-4.5 w-4.5" />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed font-semibold">
                  {obj}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership & Faculty */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-nss-blue dark:text-blue-400">Administration</span>
            <h2 className="text-2xl font-extrabold text-foreground">Faculty Officers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Principal Placeholder Card */}
            <div className="bg-card border border-border rounded-2xl p-6 flex flex-col justify-between items-center text-center shadow-sm relative overflow-hidden min-h-[220px]">
              <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center text-slate-400 mb-4">
                <Users className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-sm">Principal JIT</h3>
                <p className="text-[10px] text-nss-red font-bold uppercase tracking-wider">Patron</p>
              </div>
              <p className="text-xs text-muted-foreground mt-4 italic font-semibold">
                Principal Details Coming Soon
              </p>
            </div>

            {/* Dean Student Development */}
            <div className="bg-card border border-border rounded-2xl p-6 flex flex-col justify-between items-center text-center shadow-sm min-h-[220px]">
              <div className="h-16 w-16 bg-slate-100 dark:bg-slate-800 rounded-full border overflow-hidden mb-4">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=UmaThakur" alt="Dr. Uma Thakur" className="h-full w-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-sm">Dr. Uma Thakur</h3>
                <p className="text-[10px] text-nss-red font-bold uppercase tracking-wider">Dean Student Development</p>
              </div>
              <a href="mailto:dean.studentdevp@jitnagpur.edu.in" className="text-[10px] text-nss-blue dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1 mt-4">
                <Mail className="h-3 w-3" /> dean.studentdevp@jitnagpur.edu.in
              </a>
            </div>

            {/* NSS Programme Officer */}
            <div className="bg-card border border-border rounded-2xl p-6 flex flex-col justify-between items-center text-center shadow-sm min-h-[220px]">
              <div className="h-16 w-16 bg-slate-100 dark:bg-slate-800 rounded-full border overflow-hidden mb-4">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=RaniRewatkar" alt="Prof. Rani Rewatkar" className="h-full w-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-sm">Prof. Rani Rewatkar</h3>
                <p className="text-[10px] text-nss-red font-bold uppercase tracking-wider">NSS Programme Officer</p>
              </div>
              <a href="mailto:r.rewatkar@jitnagpur.edu.in" className="text-[10px] text-nss-blue dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1 mt-4">
                <Mail className="h-3 w-3" /> r.rewatkar@jitnagpur.edu.in
              </a>
            </div>
          </div>
        </div>

        {/* Exclusive premium Committee Reveal Coming Soon */}
        <div className="border border-border/80 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden bg-slate-900 text-white min-h-[380px] flex flex-col justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-950 via-slate-900 to-slate-950 opacity-95 z-0" />
          
          <div className="relative z-10 text-center space-y-4 max-w-xl mx-auto">
            <span className="inline-flex items-center gap-1 bg-nss-gold text-slate-950 text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full animate-pulse">
              <Lock className="h-3.5 w-3.5" />
              Exclusive Announcement
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase leading-none text-outline-white">
              Student Committee 2026–27
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold">
              Official unveil and digital inauguration of the student executive body. Future structure is pre-configured and will deploy instantly upon official board confirmation.
            </p>
          </div>

          {/* Blurred silhouettes block */}
          <div className="relative z-10 grid grid-cols-4 gap-3 max-w-md mx-auto py-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex flex-col items-center space-y-2 opacity-30 blur-[2px] transition-all hover:opacity-50 hover:blur-[0.5px]">
                <div className="h-10 w-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-500">
                  <Users className="h-5 w-5" />
                </div>
                <div className="h-2 w-12 bg-slate-700 rounded" />
              </div>
            ))}
          </div>

          {/* Reveal Countdown placeholder */}
          <div className="relative z-10 flex flex-col items-center gap-2">
            <span className="text-[9px] font-bold text-nss-gold uppercase tracking-widest">Inauguration Reveal Countdown</span>
            <div className="flex gap-2 text-center justify-center">
              {[
                { label: "Days", val: countdown.days },
                { label: "Hrs", val: countdown.hours },
                { label: "Mins", val: countdown.minutes },
                { label: "Secs", val: countdown.seconds }
              ].map((unit) => (
                <div key={unit.label} className="bg-white/5 rounded-xl p-2 min-w-[55px] border border-white/10">
                  <p className="text-lg font-extrabold text-white">{String(unit.val).padStart(2, "0")}</p>
                  <p className="text-[8px] uppercase font-semibold text-slate-500 mt-0.5">{unit.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
