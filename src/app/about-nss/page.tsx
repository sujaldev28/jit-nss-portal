"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck, Heart, Flag, Users, HelpCircle, History, Sparkles } from "lucide-react";

export default function AboutNssPage() {
  const timelineMilestones = [
    { year: "1969", title: "Launch of NSS", desc: "NSS was formally launched on September 24, 1969, by Union Education Minister Dr. V.K.R.V. Rao, on the centenary year of Mahatma Gandhi." },
    { year: "1974", title: "Rural Camps Introduction", desc: "Special Camping programs were introduced as a structural element to support rural construction, sanitation, and literacy." },
    { year: "1993", title: "AIDS Awareness Integration", desc: "Collaborated with Ministry of Health for nationwide student rallies regarding HIV/AIDS awareness." },
    { year: "2015", title: "Digital India Initiatives", desc: "NSS volunteers across technical institutions spearheaded digital banking, literacy, and smartphone training in villages." },
    { year: "2024", title: "My Bharat Platform Coordination", desc: "Transitioned volunteer coordination and achievements validation to the national MY Bharat Portal." }
  ];

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-red bg-nss-red/10 px-4 py-1.5 rounded-full">
            National Perspective
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground">
            The NSS Movement
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Discover the genesis, official motto, core objectives, and societal values of the National Service Scheme, launched under the Ministry of Youth Affairs & Sports, Government of India.
          </p>
        </div>

        {/* Info Grid - History & Importance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
            <div className="h-10 w-10 rounded-lg bg-nss-blue/10 flex items-center justify-center text-nss-blue dark:text-blue-400">
              <History className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Origins & Evolution</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              In India, the idea of involving students in tasks of national service dates back to the times of Mahatma Gandhi, who constantly urged students to realize their social responsibility. 
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Formally set up on September 24, 1969, with 37,000 student volunteers across 37 universities, NSS has grown into one of the largest student volunteer forces in the world, with over 3.8 million active volunteers nationwide.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="h-10 w-10 rounded-lg bg-nss-red/10 flex items-center justify-center text-nss-red">
                <Flag className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-foreground">The Official Motto</h2>
              <p className="text-sm font-semibold text-nss-red italic">
                &ldquo;Not Me But You&rdquo;
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                This motto reflects the essence of democratic living and upholds the need for selfless service. It underlines the belief that the welfare of an individual is ultimately dependent on the welfare of society as a whole.
              </p>
            </div>
            <div className="bg-muted rounded-xl p-3.5 flex items-center gap-3 mt-4 text-[10px] text-muted-foreground font-semibold">
              <Sparkles className="h-5 w-5 text-nss-gold flex-shrink-0" />
              The NSS symbol is inspired by the Giant Rath Wheel of the world-famous Konark Sun Temple in Odisha.
            </div>
          </div>
        </div>

        {/* NSS Objectives Section */}
        <div className="bg-[#003A8C] text-white rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-nss-blue to-[#0b132b] opacity-95 z-0" />
          <div className="relative z-10 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-nss-gold">Program Goals</h2>
              <p className="text-2xl sm:text-3xl font-extrabold">Core Objectives of NSS</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { title: "Understand Community", desc: "Gain critical awareness of the rural and urban environment where volunteers conduct service programs.", icon: HelpCircle },
                { title: "Identify Problems", desc: "Formulate logical methods to identify social problems and resolve them collaboratively.", icon: ShieldCheck },
                { title: "Develop Empathy", desc: "Cultivate civic responsibilities, practical values, and a strong sense of social compassion.", icon: Heart },
                { title: "Build Leadership", desc: "Acquire group leadership skills, emergency response capabilities, and civic management.", icon: Award }
              ].map((obj, i) => {
                const Icon = obj.icon;
                return (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
                    <div className="h-9 w-9 bg-white/10 rounded-lg flex items-center justify-center text-nss-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-bold text-sm text-white">{obj.title}</h3>
                    <p className="text-[11px] text-slate-300 leading-relaxed">{obj.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Milestone Timeline */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-nss-red">Historical Journey</h2>
            <p className="text-2xl sm:text-3xl font-extrabold">Milestones in the NSS Movement</p>
          </div>

          <div className="relative border-l border-border max-w-3xl mx-auto pl-6 sm:pl-8 space-y-10 py-4">
            {timelineMilestones.map((milestone, index) => (
              <div key={index} className="relative">
                {/* Connector point */}
                <div className="absolute -left-[37px] sm:-left-[45px] top-1.5 h-6 w-6 rounded-full border-4 border-background bg-nss-red flex items-center justify-center z-10" />
                
                <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                  <span className="text-xs font-extrabold text-nss-blue dark:text-blue-400 uppercase tracking-widest">
                    Year {milestone.year}
                  </span>
                  <h3 className="font-bold text-base text-foreground leading-tight">
                    {milestone.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {milestone.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
