"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Mail, Users, Lock, Sparkles } from "lucide-react";
import useNssData from "@/hooks/use-nss-data";

export default function TeamPage() {
  const { leadership } = useNssData();
  const [countdown, setCountdown] = useState({ days: 30, hours: 12, minutes: 45, seconds: 0 });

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

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-blue bg-nss-blue/10 px-4 py-1.5 rounded-full dark:text-blue-400">
            NSS Administration
          </span>
          <h1 className="text-4xl font-extrabold text-foreground">
            Our Program Team
          </h1>
          <p className="text-sm text-muted-foreground">
            Faculty officers advising, managing, and guiding the JIT NSS student unit campaigns.
          </p>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadership.map((member) => (
            <div 
              key={member.id}
              className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group relative overflow-hidden text-center"
            >
              <div className="space-y-4">
                <div className="h-20 w-20 bg-slate-100 dark:bg-slate-800 rounded-full border border-border overflow-hidden mx-auto flex items-center justify-center">
                  {member.photo ? (
                    <img 
                      src={member.photo} 
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Users className="h-8 w-8 text-slate-400" />
                  )}
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-foreground leading-tight">{member.name}</h3>
                  <p className="text-[10px] text-nss-red font-bold uppercase mt-1.5 tracking-wider">{member.position}</p>
                </div>

                {member.bio && (
                  <p className="text-xs text-muted-foreground leading-relaxed italic pt-2">
                    &ldquo;{member.bio}&rdquo;
                  </p>
                )}
              </div>

              {member.email && (
                <div className="pt-4 border-t border-muted mt-6 flex justify-center">
                  <a
                    href={`mailto:${member.email}`}
                    className="text-[10px] text-nss-blue dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1"
                    title="Send Email"
                  >
                    <Mail className="h-3 w-3" /> {member.email}
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Student Committee 2026–27 Reveal Banner */}
        <div className="border border-border/85 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden bg-slate-900 text-white min-h-[250px] flex flex-col justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-950 via-slate-900 to-slate-950 opacity-95 z-0" />
          
          <div className="relative z-10 text-center space-y-4 max-w-xl mx-auto flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 bg-nss-gold text-slate-950 text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full animate-bounce">
              <Sparkles className="h-3 w-3" />
              Official Selected Committee
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase leading-none text-white mt-1">
              Student Committee 2026–27
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold max-w-md mx-auto mt-2">
              Congratulations to the student volunteers selected to lead JIT NSS Unit. Discover your official appointment letter and explore the complete committee board.
            </p>
            <Link
              href="/committee"
              className="mt-4 rounded-full bg-nss-red px-8 py-3 text-xs font-bold text-white shadow-lg transition-all hover:bg-red-700 hover:scale-105 inline-flex items-center gap-1.5"
            >
              Enter Interactive Committee Reveal
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
