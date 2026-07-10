"use client";

import React from "react";
import { Flag, Heart, Users, CheckCircle, Shield } from "lucide-react";

export default function AboutNssPage() {
  const mottoRepresentations = [
    { title: "Selfless Service", desc: "Upholding volunteer actions above personal priorities to address societal needs.", icon: Heart },
    { title: "Democratic Living", desc: "Fostering inclusive participation, collective decisions, and community leadership.", icon: Users },
    { title: "Empathy", desc: "Developing a deep, compassionate understanding of different social realities.", icon: Shield },
    { title: "Responsibility", desc: "Taking proactive charge of civic duties and public infrastructure maintenance.", icon: CheckCircle },
    { title: "Community Welfare", desc: "Nurturing commitment toward the progress of rural villages and underprivileged sections.", icon: Flag }
  ];

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-red bg-nss-red/10 px-4 py-1.5 rounded-full">
            National Perspective
          </span>
          <h1 className="text-4xl font-extrabold text-foreground">
            About NSS
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            The National Service Scheme (NSS) is a flagship youth development programme under the Ministry of Youth Affairs & Sports, Government of India.
          </p>
        </div>

        {/* Narrative Section */}
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
          <h2 className="text-lg font-bold text-foreground">Institutional Outreach</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            The NSS Unit at Jhulelal Institute of Technology provides students with opportunities to develop leadership, social responsibility, and civic awareness through meaningful community service.
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Guided by the motto <span className="font-extrabold text-nss-red">&ldquo;Not Me But You,&rdquo;</span> the unit encourages students to become responsible citizens while contributing to the welfare of society through voluntary service.
          </p>
        </div>

        {/* Motto Section */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-nss-red">Core Motto</span>
            <h2 className="text-2xl font-extrabold text-foreground">NOT ME BUT YOU</h2>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              Our motto represents the fundamental essence of democratic living and the necessity of selfless community service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            {mottoRepresentations.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-card border border-border rounded-xl p-4 flex flex-col justify-between hover:border-nss-blue transition-colors">
                  <div className="h-8 w-8 rounded-lg bg-nss-blue/10 flex items-center justify-center text-nss-blue dark:text-blue-400 mb-3">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-foreground mb-1">{item.title}</h3>
                    <p className="text-[10px] text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
