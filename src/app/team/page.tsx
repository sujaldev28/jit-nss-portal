"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Sparkles, Shield, GraduationCap, Star, ArrowRight, Users } from "lucide-react";
import useNssData from "@/hooks/use-nss-data";

export default function TeamPage() {
  const { leadership } = useNssData();

  const roleConfig: Record<string, { gradient: string; border: string; accent: string; icon: string }> = {
    "Dean Student Development": {
      gradient: "from-blue-600 to-indigo-700",
      border: "border-blue-500/30",
      accent: "text-blue-400",
      icon: "grad",
    },
    "NSS Programme Officer": {
      gradient: "from-rose-600 to-red-700",
      border: "border-rose-500/30",
      accent: "text-rose-400",
      icon: "shield",
    },
  };

  return (
    <div className="py-14 bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-20">

        {/* Page Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[10px] uppercase font-extrabold tracking-widest text-nss-blue bg-nss-blue/10 border border-nss-blue/20 px-4 py-1.5 rounded-full dark:text-blue-400"
          >
            NSS Administration
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight"
          >
            Program Officers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-muted-foreground leading-relaxed"
          >
            Faculty leaders who advise, supervise, and mentor the JIT NSS Unit — guiding every campaign, camp, and community initiative.
          </motion.p>
        </div>

        {/* Faculty Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {leadership.map((member, idx) => {
            const cfg = roleConfig[member.position] ?? {
              gradient: "from-slate-600 to-slate-700",
              border: "border-border",
              accent: "text-muted-foreground",
              icon: "users",
            };

            const initials = member.name
              .split(" ")
              .map((w: string) => w[0])
              .slice(0, 2)
              .join("");

            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 * idx }}
                className={`relative rounded-3xl border ${cfg.border} bg-card shadow-lg overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
              >
                {/* Top accent strip */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${cfg.gradient}`} />

                {/* Ambient glow */}
                <div className={`absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-br ${cfg.gradient} opacity-[0.08] blur-3xl pointer-events-none group-hover:opacity-[0.15] transition-opacity`} />

                <div className="p-7 space-y-5">
                  {/* Avatar + name row */}
                  <div className="flex items-center gap-5">
                    {/* Gradient-bordered avatar */}
                    <div className={`relative flex-shrink-0 h-[76px] w-[76px] rounded-2xl bg-gradient-to-br ${cfg.gradient} p-0.5 shadow-md`}>
                      <div className="h-full w-full rounded-[14px] bg-card flex items-center justify-center overflow-hidden">
                        {member.photo ? (
                          <img
                            src={member.photo}
                            alt={member.name}
                            className="h-full w-full object-cover rounded-[14px]"
                          />
                        ) : (
                          <span className="text-2xl font-black text-foreground select-none">{initials}</span>
                        )}
                      </div>
                      <div className={`absolute -bottom-1.5 -right-1.5 h-5 w-5 rounded-full bg-gradient-to-br ${cfg.gradient} flex items-center justify-center shadow`}>
                        <Star className="h-2.5 w-2.5 text-white fill-white" />
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-extrabold text-[15px] text-foreground leading-snug">{member.name}</h3>
                      <div className={`inline-flex items-center gap-1.5 mt-1.5 text-[10px] font-bold uppercase tracking-wider ${cfg.accent}`}>
                        {cfg.icon === "grad" && <GraduationCap className="h-3.5 w-3.5" />}
                        {cfg.icon === "shield" && <Shield className="h-3.5 w-3.5" />}
                        {cfg.icon === "users" && <Users className="h-3.5 w-3.5" />}
                        <span>{member.position}</span>
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

                  {/* Bio */}
                  {member.bio && (
                    <p className="text-xs text-muted-foreground leading-relaxed italic">
                      &ldquo;{member.bio}&rdquo;
                    </p>
                  )}

                  {/* Email CTA */}
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2.5 text-[11px] font-semibold text-muted-foreground hover:text-foreground transition-colors group/mail"
                    >
                      <span className={`h-7 w-7 rounded-xl bg-gradient-to-br ${cfg.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                        <Mail className="h-3.5 w-3.5 text-white" />
                      </span>
                      <span className="truncate group-hover/mail:underline underline-offset-2">{member.email}</span>
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Student Committee Reveal Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,_#1e3a6e_0%,_#0b132b_65%,_#080d1a_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,_#7f1d1d30_0%,_transparent_55%)]" />

          {/* NSS watermark */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none select-none hidden lg:block">
            <img src="/images/logos/nss.png" alt="" className="h-52 w-52 object-contain" />
          </div>

          <div className="relative z-10 px-8 py-12 sm:px-12 flex flex-col sm:flex-row items-center gap-8 text-white">
            {/* Left */}
            <div className="flex-1 space-y-4 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 bg-nss-gold/20 text-nss-gold border border-nss-gold/30 text-[9px] uppercase font-extrabold tracking-widest px-3 py-1 rounded-full">
                <Sparkles className="h-3 w-3" />
                Official 2026–27 Selection
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                NSS Student Committee<br />
                <span className="text-nss-gold">2026–27</span>
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Congratulations to all volunteers officially selected to lead the JIT NSS Unit. Search your name to discover your personalised appointment letter.
              </p>
            </div>

            {/* Right */}
            <div className="flex-shrink-0 flex flex-col items-center gap-4">
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3">
                  <p className="text-xl font-extrabold text-nss-gold">63</p>
                  <p className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">Members</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3">
                  <p className="text-xl font-extrabold text-nss-gold">4</p>
                  <p className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">Tiers</p>
                </div>
              </div>
              <Link
                href="/core-committee"
                className="w-full rounded-full bg-nss-red px-6 py-3 text-xs font-extrabold text-white shadow-lg hover:bg-red-700 hover:scale-105 transition-all inline-flex items-center justify-center gap-2"
              >
                Enter Committee Reveal
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
