"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ExternalLink, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const officialLinks = [
    { name: "National NSS Portal", url: "https://nss.gov.in" },
    { name: "My Bharat Youth Portal", url: "https://mybharat.gov.in" },
    { name: "RTM Nagpur University", url: "https://www.nagpuruniversity.ac.in" },
    { name: "Jhulelal Institute of Technology", url: "https://www.jitnagpur.edu.in" }
  ];

  const quickLinks = [
    { name: "Home Dashboard", href: "/" },
    { name: "About JIT NSS", href: "/about-jit" },
    { name: "NSS Core Team", href: "/team" },
    { name: "NSS Activities", href: "/activities" },
    { name: "Event Calendar", href: "/events" },
    { name: "Join NSS Unit", href: "/join-nss" }
  ];

  const portals = [
    { name: "Certificate Verification", href: "/certificates-verification" },
    { name: "Camp Reports Archive", href: "/camp-reports" },
    { name: "Downloads & Forms", href: "/downloads" },
    { name: "Latest Circulars", href: "/news" },
    { name: "Contact & Support", href: "/contact" }
  ];

  return (
    <footer className="w-full bg-neutral-950 text-slate-300 border-t border-border/80">
      
      {/* Top Banner: Accreditations & Partnerships */}
      <div className="bg-white/[0.02] py-6 border-b border-white/[0.05]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6">
            <span className="text-xs uppercase font-bold tracking-widest text-slate-500">Recognitions</span>
            <div className="flex gap-4 items-center">
              <img src="/images/logos/naac.png" alt="Accredited with Grade A+ by NAAC" className="h-10 object-contain brightness-95 opacity-80" />
              <img src="/images/logos/nba.png" alt="Accredited by National Board of Accreditation (NBA)" className="h-10 object-contain brightness-95 opacity-80" />
              <img src="/images/logos/mybharatlogo_opt_2x.png" alt="My Bharat Partner" className="h-8 object-contain brightness-95 opacity-80" />
            </div>
          </div>
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            Authorized Official Digital Presence
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: JIT NSS Unit Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/images/logos/jit.png" alt="JIT Logo" className="h-10 w-10 object-contain" />
              <img src="/images/logos/nss.png" alt="NSS Logo" className="h-10 w-10 object-contain" />
              <div>
                <h3 className="font-bold text-white tracking-wider text-sm">JIT NSS UNIT</h3>
                <p className="text-[10px] text-slate-500">Not Me But You</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Serving the community, building leaders. The JIT NSS Unit instills social consciousness and civic responsibilities in students through voluntary services.
            </p>
            <div className="flex gap-3">
              <a href="#" className="h-8 w-8 rounded-full bg-slate-800 hover:bg-nss-blue hover:text-white transition-colors flex items-center justify-center" aria-label="Facebook">F</a>
              <a href="#" className="h-8 w-8 rounded-full bg-slate-800 hover:bg-nss-red hover:text-white transition-colors flex items-center justify-center" aria-label="YouTube">Y</a>
              <a href="#" className="h-8 w-8 rounded-full bg-slate-800 hover:bg-pink-600 hover:text-white transition-colors flex items-center justify-center" aria-label="Instagram">I</a>
              <a href="#" className="h-8 w-8 rounded-full bg-slate-800 hover:bg-emerald-600 hover:text-white transition-colors flex items-center justify-center" aria-label="WhatsApp">W</a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Quick Navigation</h3>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-nss-red"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Portals & Resources */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Portals & Info</h3>
            <ul className="space-y-2 text-xs">
              {portals.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-nss-blue"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Address / Official External Link */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Contact Info</h3>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-nss-red flex-shrink-0 mt-0.5" />
                <span className="text-slate-400">
                  Jhulelal Institute of Technology, Lonara, off Koradi Road, Nagpur, Maharashtra 441111.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-nss-blue flex-shrink-0" />
                <span className="text-slate-400">+91 92847 47863, 0712-2668233</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-nss-gold flex-shrink-0" />
                <span className="text-slate-400">nss@jitnagpur.edu.in</span>
              </li>
            </ul>

            <div className="pt-2 border-t border-slate-800">
              <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">Government Links</h4>
              <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                {officialLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="hover:text-white text-slate-400 flex items-center gap-0.5"
                  >
                    {link.name}
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright and Credits */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {currentYear} JIT NSS Unit. All Rights Reserved. Designed & Developed for Jhulelal Institute of Technology.
          </div>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-slate-400">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-400">Terms of Use</Link>
            <span className="flex items-center gap-0.5 text-slate-600">
              Made with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> by NSS Tech Team
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
