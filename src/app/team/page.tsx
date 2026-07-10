"use client";

import React, { useState, useEffect } from "react";
import { Mail, Users, Lock } from "lucide-react";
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
