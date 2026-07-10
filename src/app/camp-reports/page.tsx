"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  FileText, Download, CheckCircle, Tent, Users, 
  MapPin, HelpCircle, FileDown, Sparkles 
} from "lucide-react";
import useNssData from "@/hooks/use-nss-data";

export default function CampReportsPage() {
  const { campReports } = useNssData();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const triggerDownloadSimulate = (id: string, filename: string) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
      // Simulate file download by creating a virtual link
      alert(`Download started: ${filename}\n(Simulated PDF Archive)`);
    }, 1500);
  };

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-red bg-nss-red/10 px-4 py-1.5 rounded-full">
            Unit Archives
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground">
            Camp Reports Archive
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Review detailed outcomes of residential and weekend camps organized under the village adoption program of the JIT NSS Unit.
          </p>
        </div>

        {/* Camp reports list */}
        <div className="space-y-8">
          {campReports.map((report) => (
            <div 
              key={report.id}
              className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row gap-8 hover:shadow-md transition-shadow group"
            >
              {/* Left Side: Summary Meta */}
              <div className="lg:w-1/3 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Tent className="h-5 w-5 text-nss-blue dark:text-blue-400" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-nss-red">
                      {report.type}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground leading-tight group-hover:text-primary">
                    {report.title}
                  </h3>
                  
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-nss-red flex-shrink-0" />
                      <span>{report.village}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-nss-blue flex-shrink-0 dark:text-blue-400" />
                      <span>{report.volunteersCount} Volunteers Participated</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                      <span>{report.beneficiariesCount}+ Rural Beneficiaries</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => triggerDownloadSimulate(report.id, report.pdfUrl.split("/").pop() || "camp-report.pdf")}
                  disabled={downloadingId !== null}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-nss-blue px-5 py-3 text-xs font-bold text-white shadow hover:bg-blue-800 disabled:opacity-50 transition-colors w-full"
                >
                  <FileDown className="h-4 w-4" />
                  {downloadingId === report.id ? "Generating PDF..." : "Download Full PDF Report"}
                </button>
              </div>

              {/* Right Side: Highlights & Rural Outcomes */}
              <div className="flex-1 space-y-4 bg-muted/30 border border-border rounded-xl p-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Key Highlights</h4>
                <ul className="space-y-2.5 text-xs text-muted-foreground list-none">
                  {report.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-nss-red flex-shrink-0 mt-1.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Outcomes stat blocks */}
                <div className="pt-4 border-t border-border grid grid-cols-3 gap-3">
                  {report.stats.treesPlanted && (
                    <div className="text-center bg-card border border-border p-2 rounded-lg">
                      <p className="text-sm font-extrabold text-primary">{report.stats.treesPlanted}</p>
                      <p className="text-[8px] uppercase font-bold text-slate-500">Trees Planted</p>
                    </div>
                  )}
                  {report.stats.healthCampAttendees && (
                    <div className="text-center bg-card border border-border p-2 rounded-lg">
                      <p className="text-sm font-extrabold text-primary">{report.stats.healthCampAttendees}</p>
                      <p className="text-[8px] uppercase font-bold text-slate-500">Patients Treated</p>
                    </div>
                  )}
                  {report.stats.cleaningAreas && (
                    <div className="text-center bg-card border border-border p-2 rounded-lg">
                      <p className="text-sm font-extrabold text-primary">{report.stats.cleaningAreas}</p>
                      <p className="text-[8px] uppercase font-bold text-slate-500">Clean Zones</p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
