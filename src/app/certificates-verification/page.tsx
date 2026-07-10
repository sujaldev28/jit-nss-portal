"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, ShieldAlert, Search, Download, Printer, 
  Award, QrCode, FileCheck, CheckCircle2, Clock 
} from "lucide-react";
import useNssData from "@/hooks/use-nss-data";
import { Certificate } from "@/lib/data/db";

export default function CertificateVerificationPage() {
  const { certificates } = useNssData();
  const [certId, setCertId] = useState("");
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<Certificate | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certId.trim()) return;

    const found = certificates.find(
      (c) => c.id.toLowerCase() === certId.trim().toLowerCase()
    );
    setResult(found || null);
    setSearched(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-12 bg-background min-h-screen print:bg-white print:py-0">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 space-y-8 print:max-w-none print:px-0">
        
        {/* Header (Hidden on Print) */}
        <div className="text-center space-y-4 print:hidden">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-blue bg-nss-blue/10 px-4 py-1.5 rounded-full dark:text-blue-400">
            NSS Portal
          </span>
          <h1 className="text-4xl font-extrabold text-foreground">
            Certificate Verification
          </h1>
          <p className="text-sm text-muted-foreground">
            Enter the unique Certificate ID printed on your JIT NSS certificate to verify its authenticity, hours served, and endorsement status.
          </p>
        </div>

        {/* Search Box (Hidden on Print) */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4 print:hidden">
          <form onSubmit={handleVerify} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="certificateId" className="text-xs font-bold text-muted-foreground uppercase tracking-wider block">
                Certificate ID
              </label>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  id="certificateId"
                  type="text"
                  placeholder="e.g. JITNSS-2026-001"
                  value={certId}
                  onChange={(e) => setCertId(e.target.value)}
                  className="w-full rounded-xl border border-border bg-muted/30 py-3 pl-11 pr-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-nss-blue py-3 text-sm font-bold text-white shadow hover:bg-blue-800 transition-colors"
            >
              <ShieldCheck className="h-4.5 w-4.5" />
              Verify Authenticity
            </button>
          </form>
        </div>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {searched && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="space-y-6"
            >
              {result ? (
                // SUCCESS CERTIFICATE DISPLAY
                <div className="space-y-6">
                  
                  {/* Verified Badge (Hidden on Print) */}
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3 text-emerald-700 dark:text-emerald-400 print:hidden">
                    <CheckCircle2 className="h-6 w-6 flex-shrink-0" />
                    <div>
                      <p className="font-extrabold text-sm leading-none">Authentication Successful</p>
                      <p className="text-[10px] opacity-80 mt-1">This JIT NSS Certificate is verified as authentic and valid.</p>
                    </div>
                  </div>

                  {/* The Certificate Layout (Styled for display & printing) */}
                  <div className="bg-card border-8 border-double border-nss-blue rounded-3xl p-6 sm:p-10 shadow-lg relative print:shadow-none print:border-nss-blue print:bg-white print:rounded-none">
                    
                    {/* Background emblems */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none">
                      <img src="/images/logos/nss.png" alt="NSS Logo water" className="h-96 w-96 object-contain" />
                    </div>

                    <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                      
                      {/* Logo header */}
                      <div className="flex justify-between items-center w-full max-w-md">
                        <img src="/images/logos/jit.png" alt="JIT Logo" className="h-12 w-12 object-contain" />
                        <div>
                          <h2 className="font-extrabold text-slate-800 text-xs tracking-wider dark:text-slate-200 print:text-slate-800 leading-none">
                            JHULELAL INSTITUTE OF TECHNOLOGY
                          </h2>
                          <p className="text-[9px] text-nss-red font-bold uppercase tracking-widest mt-1">
                            National Service Scheme (NSS) Unit
                          </p>
                        </div>
                        <img src="/images/logos/nss.png" alt="NSS Logo" className="h-12 w-12 object-contain" />
                      </div>

                      {/* Title */}
                      <div className="space-y-1">
                        <h3 className="font-serif text-2xl font-bold text-nss-blue dark:text-blue-400 print:text-nss-blue leading-none">
                          Certificate of Service
                        </h3>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                          Not Me But You
                        </p>
                      </div>

                      {/* Wording */}
                      <p className="text-xs text-muted-foreground leading-loose max-w-md print:text-slate-700">
                        This is to certify that <span className="font-extrabold text-foreground border-b border-dashed border-slate-400 pb-0.5 print:text-black">{result.studentName}</span>, a student of the <span className="font-semibold text-foreground print:text-black">{result.department}</span> department, has successfully completed voluntary services with the JIT NSS Unit under RTM Nagpur University during the event <span className="font-semibold text-foreground print:text-black">{result.event}</span>, serving a total of <span className="font-bold text-nss-red">{result.hoursServed} Hours</span>.
                      </p>

                      {/* Footer Details: Signatures and QR Code */}
                      <div className="grid grid-cols-3 gap-4 items-end w-full pt-6 border-t border-muted">
                        {/* Signature 1 */}
                        <div className="text-center space-y-1 text-[9px] text-muted-foreground">
                          <div className="h-10 flex items-end justify-center">
                            <span className="font-serif italic text-foreground opacity-75 print:text-black">Prof. Rani Rewatkar</span>
                          </div>
                          <p className="border-t border-slate-300 pt-1 font-bold">Programme Officer</p>
                        </div>

                        {/* QR Code */}
                        <div className="flex flex-col items-center justify-center space-y-1">
                          <div className="bg-white p-1.5 border border-slate-200 rounded-lg">
                            <QrCode className="h-12 w-12 text-slate-900" />
                          </div>
                          <span className="text-[8px] font-bold text-slate-400">{result.id}</span>
                        </div>

                        {/* Signature 2 */}
                        <div className="text-center space-y-1 text-[9px] text-muted-foreground">
                          <div className="h-10 flex items-end justify-center">
                            <span className="font-serif italic text-foreground opacity-75 print:text-black">Dr. Narendra Bawane</span>
                          </div>
                          <p className="border-t border-slate-300 pt-1 font-bold">Principal</p>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Actions (Hidden on Print) */}
                  <div className="flex gap-4 print:hidden">
                    <button
                      onClick={handlePrint}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-card py-2.5 text-xs font-bold hover:bg-muted"
                    >
                      <Printer className="h-4.5 w-4.5" />
                      Print Certificate
                    </button>
                    <button
                      onClick={() => alert("PDF download started!")}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-nss-blue py-2.5 text-xs font-bold text-white shadow hover:bg-blue-800"
                    >
                      <Download className="h-4.5 w-4.5" />
                      Download PDF
                    </button>
                  </div>

                </div>
              ) : (
                // NOT FOUND BADGE
                <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-center space-y-4">
                  <ShieldAlert className="h-10 w-10 text-red-500 mx-auto" />
                  <div className="space-y-1">
                    <h3 className="font-bold text-sm text-foreground">Verification Failed</h3>
                    <p className="text-xs text-muted-foreground">
                      No records found for Certificate ID &ldquo;{certId}&rdquo;. Please verify the ID and try again, or contact the JIT Program Office.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
