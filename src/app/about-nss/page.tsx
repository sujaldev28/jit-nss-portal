"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Flag, Heart, Users, CheckCircle, Shield,
  Calendar, Landmark, BookOpen, Globe, Sun, Star
} from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5, ease: "easeOut" as const }
});

export default function AboutNssPage() {
  const keyFacts = [
    {
      icon: Calendar,
      label: "Founded",
      value: "1969",
      sub: "Gandhi Centenary Year"
    },
    {
      icon: Landmark,
      label: "Launched by",
      value: "Dr. V.K.R.V. Rao",
      sub: "Union Education Minister"
    },
    {
      icon: Calendar,
      label: "NSS Day",
      value: "September 24",
      sub: "Celebrated annually"
    },
    {
      icon: Globe,
      label: "Reach Today",
      value: "3.8 Million+",
      sub: "Student Volunteers nationwide"
    },
    {
      icon: BookOpen,
      label: "Universities",
      value: "198+",
      sub: "& 41 (+2) Councils"
    },
    {
      icon: Star,
      label: "Institutions",
      value: "16,659+",
      sub: "Adopted institutions"
    }
  ];

  const mottoRepresentations = [
    { title: "Selfless Service", desc: "Upholding volunteer actions above personal priorities to address societal needs.", icon: Heart },
    { title: "Democratic Living", desc: "Fostering inclusive participation, collective decisions, and community leadership.", icon: Users },
    { title: "Empathy", desc: "Developing a deep, compassionate understanding of different social realities.", icon: Shield },
    { title: "Responsibility", desc: "Taking proactive charge of civic duties and public infrastructure maintenance.", icon: CheckCircle },
    { title: "Community Welfare", desc: "Nurturing commitment toward the progress of rural villages and underprivileged sections.", icon: Flag }
  ];

  return (
    <div className="min-h-screen bg-background">

      {/* Hero Banner */}
      <div className="relative bg-[#0B1F4D] overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-[#112a66] to-[#060f28] pointer-events-none" />
        <div className="absolute inset-0 opacity-5 bg-[url('/images/logos/nss.png')] bg-no-repeat bg-center bg-contain pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5">
          <motion.span
            {...fadeUp(0)}
            className="inline-block text-[10px] uppercase font-extrabold tracking-widest text-nss-red bg-nss-red/10 border border-nss-red/25 px-4 py-1.5 rounded-full"
          >
            National Perspective
          </motion.span>
          <motion.h1
            {...fadeUp(0.1)}
            className="text-4xl sm:text-5xl font-extrabold text-white leading-tight"
          >
            The NSS <span className="text-nss-gold">Movement</span>
          </motion.h1>
          <motion.p
            {...fadeUp(0.2)}
            className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            The National Service Scheme is a public service program run by India&apos;s Ministry of Youth Affairs and Sports, 
            aimed at developing the personality and civic sense of student volunteers through community service.
          </motion.p>

          {/* NSS Logo */}
          <motion.div {...fadeUp(0.3)} className="flex justify-center pt-4">
            <img src="/images/logos/nss.png" alt="NSS Logo" className="h-20 object-contain drop-shadow-lg" />
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* Key Facts Grid */}
        <motion.div {...fadeUp(0)} className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-nss-red">At a Glance</span>
            <h2 className="text-2xl font-extrabold text-foreground">NSS in Numbers</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {keyFacts.map((fact, i) => {
              const Icon = fact.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.45 }}
                  className="bg-card border border-border rounded-2xl p-5 flex flex-col gap-3 hover:border-nss-gold/50 transition-colors group"
                >
                  <div className="h-9 w-9 rounded-xl bg-nss-gold/10 flex items-center justify-center text-nss-gold group-hover:bg-nss-gold/20 transition-colors">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">{fact.label}</p>
                    <p className="text-lg font-extrabold text-foreground leading-tight">{fact.value}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{fact.sub}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Origin Story */}
        <motion.div {...fadeUp(0.05)} className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-nss-red">Origin & Purpose</span>
            <h2 className="text-2xl font-extrabold text-foreground">Why Was NSS Founded?</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              NSS was launched on <strong className="text-foreground">September 24, 1969</strong>, during the <strong className="text-foreground">Gandhi Centenary Year</strong>, 
              by Union Education Minister Dr. V.K.R.V. Rao — initially in 37 universities across all states, with the cooperation of state Chief Ministers.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              It was inspired by <strong className="text-foreground">Gandhi&apos;s belief</strong> in youth participation for national development and the social upliftment 
              of the underprivileged. The core idea: students should not treat their study period as intellectual luxury, 
              but <strong className="text-foreground">dedicate themselves to serving the nation</strong>.
            </p>
          </div>
          <div className="bg-[#0B1F4D] rounded-2xl p-6 text-white space-y-4 border border-white/10 shadow-lg">
            <p className="text-[10px] uppercase font-bold tracking-widest text-nss-gold">The Founding Philosophy</p>
            <blockquote className="text-sm italic text-slate-300 leading-relaxed border-l-2 border-nss-gold pl-4">
              &ldquo;Education through Service — that the student shall not treat the period of study as a period of 
              intellectual luxury, but shall dedicate themselves to serving the nation and community.&rdquo;
            </blockquote>
            <p className="text-[10px] text-slate-500 font-semibold">— Guiding Principle of NSS</p>
          </div>
        </motion.div>

        {/* Motto Section */}
        <motion.div {...fadeUp(0.05)} className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-nss-red">Core Motto</span>
            <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
              &ldquo;Not Me, But You&rdquo;
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Reflecting that an NSS volunteer places <strong>community before self</strong> — 
              the welfare of society above personal gain.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            {mottoRepresentations.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-card border border-border rounded-xl p-4 flex flex-col gap-3 hover:border-nss-red/40 transition-colors group"
                >
                  <div className="h-8 w-8 rounded-lg bg-nss-red/10 flex items-center justify-center text-nss-red group-hover:bg-nss-red/20 transition-colors">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-foreground mb-1">{item.title}</h3>
                    <p className="text-[10px] text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Symbol Section */}
        <motion.div
          {...fadeUp(0.05)}
          className="bg-card border border-border rounded-2xl p-6 sm:p-10 grid md:grid-cols-2 gap-8 items-center"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sun className="h-5 w-5 text-nss-gold" />
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-nss-gold">The NSS Symbol</span>
            </div>
            <h2 className="text-xl font-extrabold text-foreground">Konark Sun Temple Wheel</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The NSS symbol is based on the <strong className="text-foreground">Konark Sun Temple Wheel</strong> — 
              one of the most magnificent architectural works of ancient India. The wheel&apos;s 
              <strong className="text-foreground"> 8 bars represent the 24 hours of a day</strong>, 
              signifying that NSS volunteers are ready and willing to serve the community 
              <strong className="text-foreground"> round the clock, at any hour</strong>.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              It symbolises the cycle of life — movement, progress, and the relentless march 
              of service toward a better society.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="relative flex items-center justify-center">
              <div className="absolute h-44 w-44 rounded-full bg-nss-gold/10 animate-pulse" />
              <img
                src="/images/logos/nss.png"
                alt="NSS Symbol — Konark Wheel"
                className="h-36 w-36 object-contain relative z-10 drop-shadow-xl"
              />
            </div>
          </div>
        </motion.div>

        {/* NSS Day + Reach Today */}
        <motion.div {...fadeUp(0.05)} className="grid md:grid-cols-2 gap-6">
          <div className="bg-nss-red/5 border border-nss-red/20 rounded-2xl p-6 space-y-3">
            <Calendar className="h-6 w-6 text-nss-red" />
            <h3 className="text-lg font-extrabold text-foreground">NSS Day</h3>
            <p className="text-3xl font-extrabold text-nss-red">September 24</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Celebrated every year on September 24 to commemorate the founding day of NSS in 1969, 
              a day of renewed commitment to community service across India.
            </p>
          </div>
          <div className="bg-nss-gold/5 border border-nss-gold/20 rounded-2xl p-6 space-y-3">
            <Globe className="h-6 w-6 text-nss-gold" />
            <h3 className="text-lg font-extrabold text-foreground">NSS Today</h3>
            <p className="text-3xl font-extrabold text-nss-gold">3.8 Million+</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Grown to more than <strong className="text-foreground">3.8 million student volunteers</strong> across 
              198 universities and 41 (+2) councils, adopted in over 
              <strong className="text-foreground"> 16,659 institutions</strong> across the country.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
