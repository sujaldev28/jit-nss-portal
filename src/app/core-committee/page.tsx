"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { 
  Search, Award, ShieldCheck, Download, Share2, Copy, 
  RotateCcw, Sparkles, Check, Info, ChevronRight, X, Image as ImageIcon, Upload, Move, ZoomIn,
  Mail, Shield, GraduationCap, Star, ArrowRight, Users, ChevronDown, ChevronUp
} from "lucide-react";
import useNssData from "@/hooks/use-nss-data";
import { CommitteeMember } from "@/lib/data/db";

const CATEGORY_ORDER = ["Advisory", "Core Committee", "Junior Committee", "Executive Members"];

const CATEGORY_META: Record<string, { color: string; bg: string; border: string; desc: string }> = {
  "Advisory": { color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/25", desc: "Senior mentor guiding the unit with experience and strategic vision." },
  "Core Committee": { color: "text-nss-blue dark:text-blue-400", bg: "bg-nss-blue/10", border: "border-nss-blue/25", desc: "Core leadership driving all major campaigns and decisions of the NSS Unit." },
  "Junior Committee": { color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/25", desc: "Rising leaders managing operations, outreach, design, and documentation." },
  "Executive Members": { color: "text-violet-500", bg: "bg-violet-500/10", border: "border-violet-500/25", desc: "Active volunteers powering every event and community service drive." }
};

const FACULTY_CONFIG: Record<string, { gradient: string; border: string; accent: string; icon: string }> = {
  "NSS Programme Officer": { gradient: "from-rose-600 to-red-700", border: "border-rose-500/30", accent: "text-rose-400", icon: "shield" },
};

export type CardThemeId = "classic-blue" | "nss-maroon" | "emerald-green" | "dark-professional" | "light-minimal" | "royal-purple";
export type CardBgType = "solid" | "gradient" | "pattern" | "texture";

export interface CardThemeConfig {
  name: string;
  cardBgClass: Record<CardBgType, string>;
  cardBorderClass: string;
  headerBorderClass: string;
  badgeClass: string;
  accentTextClass: string;
  titleTextClass: string;
  subTextClass: string;
  quoteBoxClass: string;
  canvasColors: {
    primaryAccent: string;
    secondaryAccent: string;
    textMain: string;
    textSub: string;
    badgeBg: string;
    badgeBorder: string;
    borderMain: string;
    fillBackground: (ctx: CanvasRenderingContext2D, width: number, height: number, bgType: CardBgType) => void;
  };
}

export const CARD_THEMES: Record<CardThemeId, CardThemeConfig> = {
  "classic-blue": {
    name: "Classic Blue",
    cardBgClass: {
      solid: "bg-[#0a1128] text-white",
      gradient: "bg-gradient-to-b from-[#101f42] via-[#0a1128] to-[#060a17] text-white",
      pattern: "bg-[#0a1128] bg-[radial-gradient(#1e3a8a_1.5px,transparent_1.5px)] [background-size:18px_18px] text-white",
      texture: "bg-[#0a1128] bg-[linear-gradient(to_right,#1e3a8a18_1px,transparent_1px),linear-gradient(to_bottom,#1e3a8a18_1px,transparent_1px)] bg-[size:24px_24px] text-white"
    },
    cardBorderClass: "border border-blue-500/30 border-t-4 border-t-amber-400 shadow-2xl",
    headerBorderClass: "border-blue-500/20",
    badgeClass: "bg-amber-400/10 border border-amber-400/30 text-amber-300",
    accentTextClass: "text-amber-400 font-bold",
    titleTextClass: "text-white font-extrabold",
    subTextClass: "text-blue-200/80 font-medium",
    quoteBoxClass: "bg-blue-950/40 border border-blue-500/20 text-blue-100 italic",
    canvasColors: {
      primaryAccent: "#fbbf24",
      secondaryAccent: "#60a5fa",
      textMain: "#ffffff",
      textSub: "#bfdbfe",
      badgeBg: "rgba(251, 191, 36, 0.15)",
      badgeBorder: "rgba(251, 191, 36, 0.4)",
      borderMain: "#1e3a8a",
      fillBackground: (ctx, w, h, bgType) => {
        if (bgType === "solid") {
          ctx.fillStyle = "#0a1128";
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "gradient") {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, "#101f42");
          g.addColorStop(0.5, "#0a1128");
          g.addColorStop(1, "#060a17");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "pattern") {
          ctx.fillStyle = "#0a1128";
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "rgba(30, 58, 138, 0.35)";
          for (let x = 0; x < w; x += 28) {
            for (let y = 0; y < h; y += 28) {
              ctx.beginPath();
              ctx.arc(x, y, 2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        } else {
          ctx.fillStyle = "#0a1128";
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = "rgba(30, 58, 138, 0.22)";
          ctx.lineWidth = 1;
          for (let i = 0; i < w; i += 36) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
          }
          for (let j = 0; j < h; j += 36) {
            ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(w, j); ctx.stroke();
          }
        }
      }
    }
  },
  "nss-maroon": {
    name: "NSS Maroon",
    cardBgClass: {
      solid: "bg-[#1a050c] text-white",
      gradient: "bg-gradient-to-b from-[#330a16] via-[#1a050c] to-[#0d0205] text-white",
      pattern: "bg-[#1a050c] bg-[radial-gradient(#881337_1.5px,transparent_1.5px)] [background-size:18px_18px] text-white",
      texture: "bg-[#1a050c] bg-[linear-gradient(to_right,#88133718_1px,transparent_1px),linear-gradient(to_bottom,#88133718_1px,transparent_1px)] bg-[size:24px_24px] text-white"
    },
    cardBorderClass: "border border-rose-500/30 border-t-4 border-t-[#ffd54f] shadow-2xl",
    headerBorderClass: "border-rose-500/20",
    badgeClass: "bg-[#ffd54f]/10 border border-[#ffd54f]/30 text-[#ffd54f]",
    accentTextClass: "text-[#ffd54f] font-bold",
    titleTextClass: "text-white font-extrabold",
    subTextClass: "text-rose-200/80 font-medium",
    quoteBoxClass: "bg-rose-950/40 border border-rose-500/20 text-rose-100 italic",
    canvasColors: {
      primaryAccent: "#ffd54f",
      secondaryAccent: "#f43f5e",
      textMain: "#ffffff",
      textSub: "#fecdd3",
      badgeBg: "rgba(255, 213, 79, 0.15)",
      badgeBorder: "rgba(255, 213, 79, 0.4)",
      borderMain: "#881337",
      fillBackground: (ctx, w, h, bgType) => {
        if (bgType === "solid") {
          ctx.fillStyle = "#1a050c";
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "gradient") {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, "#330a16");
          g.addColorStop(0.5, "#1a050c");
          g.addColorStop(1, "#0d0205");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "pattern") {
          ctx.fillStyle = "#1a050c";
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "rgba(136, 19, 55, 0.35)";
          for (let x = 0; x < w; x += 28) {
            for (let y = 0; y < h; y += 28) {
              ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
            }
          }
        } else {
          ctx.fillStyle = "#1a050c";
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = "rgba(136, 19, 55, 0.22)";
          ctx.lineWidth = 1;
          for (let i = 0; i < w; i += 36) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
          }
          for (let j = 0; j < h; j += 36) {
            ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(w, j); ctx.stroke();
          }
        }
      }
    }
  },
  "emerald-green": {
    name: "Emerald Green",
    cardBgClass: {
      solid: "bg-[#04140e] text-white",
      gradient: "bg-gradient-to-b from-[#0a291d] via-[#04140e] to-[#020a07] text-white",
      pattern: "bg-[#04140e] bg-[radial-gradient(#065f46_1.5px,transparent_1.5px)] [background-size:18px_18px] text-white",
      texture: "bg-[#04140e] bg-[linear-gradient(to_right,#065f4618_1px,transparent_1px),linear-gradient(to_bottom,#065f4618_1px,transparent_1px)] bg-[size:24px_24px] text-white"
    },
    cardBorderClass: "border border-emerald-500/30 border-t-4 border-t-emerald-400 shadow-2xl",
    headerBorderClass: "border-emerald-500/20",
    badgeClass: "bg-emerald-400/10 border border-emerald-400/30 text-emerald-300",
    accentTextClass: "text-emerald-400 font-bold",
    titleTextClass: "text-white font-extrabold",
    subTextClass: "text-emerald-200/80 font-medium",
    quoteBoxClass: "bg-emerald-950/40 border border-emerald-500/20 text-emerald-100 italic",
    canvasColors: {
      primaryAccent: "#34d399",
      secondaryAccent: "#10b981",
      textMain: "#ffffff",
      textSub: "#a7f3d0",
      badgeBg: "rgba(52, 211, 153, 0.15)",
      badgeBorder: "rgba(52, 211, 153, 0.4)",
      borderMain: "#065f46",
      fillBackground: (ctx, w, h, bgType) => {
        if (bgType === "solid") {
          ctx.fillStyle = "#04140e";
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "gradient") {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, "#0a291d");
          g.addColorStop(0.5, "#04140e");
          g.addColorStop(1, "#020a07");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "pattern") {
          ctx.fillStyle = "#04140e";
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "rgba(6, 95, 70, 0.35)";
          for (let x = 0; x < w; x += 28) {
            for (let y = 0; y < h; y += 28) {
              ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
            }
          }
        } else {
          ctx.fillStyle = "#04140e";
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = "rgba(6, 95, 70, 0.22)";
          ctx.lineWidth = 1;
          for (let i = 0; i < w; i += 36) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
          }
          for (let j = 0; j < h; j += 36) {
            ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(w, j); ctx.stroke();
          }
        }
      }
    }
  },
  "dark-professional": {
    name: "Dark Professional",
    cardBgClass: {
      solid: "bg-[#09090b] text-white",
      gradient: "bg-gradient-to-b from-[#18181b] via-[#09090b] to-[#000000] text-white",
      pattern: "bg-[#09090b] bg-[radial-gradient(#3f3f46_1.5px,transparent_1.5px)] [background-size:18px_18px] text-white",
      texture: "bg-[#09090b] bg-[linear-gradient(to_right,#3f3f4618_1px,transparent_1px),linear-gradient(to_bottom,#3f3f4618_1px,transparent_1px)] bg-[size:24px_24px] text-white"
    },
    cardBorderClass: "border border-zinc-700/50 border-t-4 border-t-amber-400 shadow-2xl",
    headerBorderClass: "border-zinc-800",
    badgeClass: "bg-zinc-800 border border-zinc-600 text-amber-400",
    accentTextClass: "text-amber-400 font-bold",
    titleTextClass: "text-white font-extrabold",
    subTextClass: "text-zinc-400 font-medium",
    quoteBoxClass: "bg-zinc-900/60 border border-zinc-800 text-zinc-300 italic",
    canvasColors: {
      primaryAccent: "#facc15",
      secondaryAccent: "#60a5fa",
      textMain: "#ffffff",
      textSub: "#d1d5db",
      badgeBg: "rgba(250, 204, 21, 0.15)",
      badgeBorder: "rgba(250, 204, 21, 0.4)",
      borderMain: "#3f3f46",
      fillBackground: (ctx, w, h, bgType) => {
        if (bgType === "solid") {
          ctx.fillStyle = "#09090b";
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "gradient") {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, "#18181b");
          g.addColorStop(0.5, "#09090b");
          g.addColorStop(1, "#000000");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "pattern") {
          ctx.fillStyle = "#09090b";
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "rgba(63, 63, 70, 0.35)";
          for (let x = 0; x < w; x += 28) {
            for (let y = 0; y < h; y += 28) {
              ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
            }
          }
        } else {
          ctx.fillStyle = "#09090b";
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = "rgba(63, 63, 70, 0.25)";
          ctx.lineWidth = 1;
          for (let i = 0; i < w; i += 36) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
          }
          for (let j = 0; j < h; j += 36) {
            ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(w, j); ctx.stroke();
          }
        }
      }
    }
  },
  "light-minimal": {
    name: "Light Minimal",
    cardBgClass: {
      solid: "bg-white text-slate-900",
      gradient: "bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900",
      pattern: "bg-white bg-[radial-gradient(#cbd5e1_1.5px,transparent_1.5px)] [background-size:18px_18px] text-slate-900",
      texture: "bg-slate-50 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:24px_24px] text-slate-900"
    },
    cardBorderClass: "border border-slate-200 border-t-4 border-t-slate-900 shadow-2xl",
    headerBorderClass: "border-slate-200",
    badgeClass: "bg-slate-100 border border-slate-300 text-slate-900",
    accentTextClass: "text-amber-700 font-bold",
    titleTextClass: "text-slate-950 font-extrabold",
    subTextClass: "text-slate-600 font-medium",
    quoteBoxClass: "bg-slate-50 border border-slate-200 text-slate-700 italic",
    canvasColors: {
      primaryAccent: "#d97706",
      secondaryAccent: "#0f172a",
      textMain: "#0f172a",
      textSub: "#475569",
      badgeBg: "rgba(15, 23, 42, 0.08)",
      badgeBorder: "rgba(15, 23, 42, 0.25)",
      borderMain: "#cbd5e1",
      fillBackground: (ctx, w, h, bgType) => {
        if (bgType === "solid") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "gradient") {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, "#f8fafc");
          g.addColorStop(0.5, "#ffffff");
          g.addColorStop(1, "#f1f5f9");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "pattern") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "rgba(203, 213, 225, 0.6)";
          for (let x = 0; x < w; x += 28) {
            for (let y = 0; y < h; y += 28) {
              ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
            }
          }
        } else {
          ctx.fillStyle = "#f8fafc";
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = "rgba(226, 232, 240, 0.8)";
          ctx.lineWidth = 1;
          for (let i = 0; i < w; i += 36) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
          }
          for (let j = 0; j < h; j += 36) {
            ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(w, j); ctx.stroke();
          }
        }
      }
    }
  },
  "royal-purple": {
    name: "Royal Purple",
    cardBgClass: {
      solid: "bg-[#130722] text-white",
      gradient: "bg-gradient-to-b from-[#250d42] via-[#130722] to-[#0a0314] text-white",
      pattern: "bg-[#130722] bg-[radial-gradient(#581c87_1.5px,transparent_1.5px)] [background-size:18px_18px] text-white",
      texture: "bg-[#130722] bg-[linear-gradient(to_right,#581c8718_1px,transparent_1px),linear-gradient(to_bottom,#581c8718_1px,transparent_1px)] bg-[size:24px_24px] text-white"
    },
    cardBorderClass: "border border-purple-500/30 border-t-4 border-t-purple-400 shadow-2xl",
    headerBorderClass: "border-purple-500/20",
    badgeClass: "bg-purple-400/10 border border-purple-400/30 text-purple-300",
    accentTextClass: "text-purple-400 font-bold",
    titleTextClass: "text-white font-extrabold",
    subTextClass: "text-purple-200/80 font-medium",
    quoteBoxClass: "bg-purple-950/40 border border-purple-500/20 text-purple-100 italic",
    canvasColors: {
      primaryAccent: "#c084fc",
      secondaryAccent: "#a855f7",
      textMain: "#ffffff",
      textSub: "#e9d5ff",
      badgeBg: "rgba(192, 132, 252, 0.15)",
      badgeBorder: "rgba(192, 132, 252, 0.4)",
      borderMain: "#581c87",
      fillBackground: (ctx, w, h, bgType) => {
        if (bgType === "solid") {
          ctx.fillStyle = "#130722";
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "gradient") {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, "#250d42");
          g.addColorStop(0.5, "#130722");
          g.addColorStop(1, "#0a0314");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        } else if (bgType === "pattern") {
          ctx.fillStyle = "#130722";
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "rgba(88, 28, 135, 0.35)";
          for (let x = 0; x < w; x += 28) {
            for (let y = 0; y < h; y += 28) {
              ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
            }
          }
        } else {
          ctx.fillStyle = "#130722";
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = "rgba(88, 28, 135, 0.22)";
          ctx.lineWidth = 1;
          for (let i = 0; i < w; i += 36) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
          }
          for (let j = 0; j < h; j += 36) {
            ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(w, j); ctx.stroke();
          }
        }
      }
    }
  }
};

const MemberAvatar = ({ name }: { name: string }) => {
  const [imgSrc, setImgSrc] = useState(`/images/commitee/${name}.png`);
  
  return (
    <div className="h-24 w-24 bg-slate-800 rounded-full border-2 border-white/10 overflow-hidden mx-auto mb-4 shadow-lg shrink-0 flex items-center justify-center relative">
      <img 
        src={imgSrc} 
        alt={name} 
        className="h-full w-full object-cover z-10"
        onError={() => setImgSrc(`https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0f172a&color=fff&size=256`)}
      />
    </div>
  );
};
export default function CommitteeRevealPage() {
  const { committeeMembers = [], leadership = [] } = useNssData();
  const [showFullTeam, setShowFullTeam] = useState(false);
  const teamSectionRef = useRef<HTMLDivElement>(null);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    "Advisory": true,
    "Core Committee": true,
    "Junior Committee": false,
    "Executive Members": false,
  });

  const toggleCategory = (cat: string) => {
    setExpandedCategories(prev => ({ ...prev, [cat]: !prev[cat] }));
  };

  const grouped = CATEGORY_ORDER.reduce<Record<string, typeof committeeMembers>>((acc, cat) => {
    acc[cat] = committeeMembers.filter(m => m.category === cat);
    return acc;
  }, {});
  
  // Interaction states
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [selectedMember, setSelectedMember] = useState<CommitteeMember | null>(null);
  
  // Reveal steps: "search" | "verifying" | "reveal"
  const [step, setStep] = useState<"search" | "verifying" | "reveal">("search");
  const [notFound, setNotFound] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isCopied, setIsCopied] = useState(false);

  // Card customizer states
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageZoom, setImageZoom] = useState<number>(1.2);
  const [imageOffsetX, setImageOffsetX] = useState<number>(0);
  const [imageOffsetY, setImageOffsetY] = useState<number>(0);
  const [customDept, setCustomDept] = useState("");
  const [customYear, setCustomYear] = useState("3rd Year");
  const [aspectRatio, setAspectRatio] = useState<"id" | "post" | "story" | "linkedin">("id"); // id = 3:4, post = 1:1, story = 9:16, linkedin = 1.91:1
  const [cardTheme, setCardTheme] = useState<CardThemeId>("classic-blue");
  const [cardBg, setCardBg] = useState<CardBgType>("gradient");

  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter suggestions (only show matches when user is typing)
  const filteredSuggestions = searchQuery.trim() === "" 
    ? [] 
    : committeeMembers.filter(member => 
        member.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

  // Close suggestions dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation for search dropdown
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown || filteredSuggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredSuggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredSuggestions.length) % filteredSuggestions.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < filteredSuggestions.length) {
        handleSelectMember(filteredSuggestions[selectedIndex]);
      } else {
        const exactMatch = committeeMembers.find(
          m => m.name.toLowerCase().trim() === searchQuery.toLowerCase().trim()
        );
        if (exactMatch) {
          handleSelectMember(exactMatch);
        } else {
          handleSearchTrigger();
        }
      }
    } else if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  const handleSelectMember = (member: CommitteeMember) => {
    setSearchQuery(member.name);
    setShowDropdown(false);
    setSelectedMember(member);
    setNotFound(false);
    
    // Attempt to extract year from position, e.g. "President (3rd Year)"
    const yearMatch = member.position.match(/\((\d+(?:st|nd|rd|th)\s+Year)\)/i);
    if (yearMatch) {
      setCustomYear(yearMatch[1]);
    } else {
      setCustomYear("3rd Year");
    }
    // Set default department
    setCustomDept("Computer Science & Engineering");
    
    triggerVerificationSequence();
  };

  const handleSearchTrigger = () => {
    setShowDropdown(false);
    const matched = committeeMembers.find(
      m => m.name.toLowerCase().trim() === searchQuery.toLowerCase().trim()
    );
    if (matched) {
      handleSelectMember(matched);
    } else if (searchQuery.trim() !== "") {
      setNotFound(true);
      setSelectedMember(null);
    }
  };

  const triggerVerificationSequence = () => {
    setStep("verifying");
    setProgress(0);
    
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 4;
      setProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setStep("reveal");
          
          // Tactile vibration feedback on mobile
          if (typeof navigator !== "undefined" && navigator.vibrate) {
            navigator.vibrate([100, 50, 100]);
          }
          
          triggerConfettiCelebration();
        }, 200);
      }
    }, 70);
  };

  const triggerConfettiCelebration = () => {
    // Massive confetti burst
    const end = Date.now() + 3 * 1000;
    const colors = ["#C8102E", "#FFD54F", "#0f766e", "#ffffff"];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: colors
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  // Image Upload handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setUploadedImage(url);
      setImageZoom(1.2);
      setImageOffsetX(0);
      setImageOffsetY(0);
    }
  };

  // HTML5 Canvas Card Renderer (Theme & Ratio Aware)
  const handleDownloadCard = () => {
    if (!selectedMember) return;

    let width = 1080;
    let height = 1440; // Default ID (3:4)

    if (aspectRatio === "post") {
      width = 1080;
      height = 1080;
    } else if (aspectRatio === "story") {
      width = 1080;
      height = 1920;
    } else if (aspectRatio === "linkedin") {
      width = 1200;
      height = 630;
    } else if (aspectRatio === "id") {
      width = 1080;
      height = 1440;
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const theme = CARD_THEMES[cardTheme] || CARD_THEMES["classic-blue"];

    // Draw background using active theme and background type
    theme.canvasColors.fillBackground(ctx, width, height, cardBg);

    // Draw professional border frame
    ctx.strokeStyle = theme.canvasColors.cardBorder;
    ctx.lineWidth = 4;
    ctx.strokeRect(30, 30, width - 60, height - 60);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 1;
    ctx.strokeRect(42, 42, width - 84, height - 84);

    // Load Logos & Photos and draw remaining layout
    const nssLogo = new Image();
    const jitLogo = new Image();
    const memberPhoto = new Image();

    let assetsLoaded = 0;
    const checkAssetsAndDraw = () => {
      assetsLoaded++;
      if (assetsLoaded === 3) {
        drawAllLayout();
      }
    };

    nssLogo.onload = checkAssetsAndDraw;
    jitLogo.onload = checkAssetsAndDraw;
    memberPhoto.onload = checkAssetsAndDraw;

    nssLogo.onerror = checkAssetsAndDraw;
    jitLogo.onerror = checkAssetsAndDraw;
    memberPhoto.onerror = () => {
      memberPhoto.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedMember.name)}&background=0d2b27&color=fff&size=256`;
    };

    nssLogo.src = "/images/logos/nss.png";
    jitLogo.src = "/images/logos/jit.png";
    memberPhoto.src = uploadedImage || `/images/commitee/${selectedMember.name}.png`;

    const drawAllLayout = () => {
      const logoY = aspectRatio === "story" ? 140 : (aspectRatio === "id" ? 110 : 80);
      
      // Draw Logos
      ctx.drawImage(nssLogo, 75, logoY - 10, 85, 85);
      ctx.drawImage(jitLogo, width - 160, logoY - 10, 85, 75);

      // Header Text
      ctx.textAlign = "center";
      ctx.fillStyle = theme.canvasColors.textPrimary;
      ctx.font = "bold 17px sans-serif";
      ctx.fillText("JHULELAL INSTITUTE OF TECHNOLOGY, NAGPUR", width / 2, logoY + 15);
      
      ctx.font = "bold 19px sans-serif";
      ctx.fillStyle = theme.canvasColors.accent;
      ctx.fillText("NATIONAL SERVICE SCHEME (NSS) UNIT", width / 2, logoY + 44);

      ctx.font = "bold 13px sans-serif";
      ctx.fillStyle = theme.canvasColors.textSecondary;
      ctx.fillText("OFFICIAL APPOINTMENT & IDENTITY CARD · 2026–2027", width / 2, logoY + 68);

      // Motto divider
      ctx.strokeStyle = theme.canvasColors.cardBorder;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(120, logoY + 95);
      ctx.lineTo(width - 120, logoY + 95);
      ctx.stroke();

      ctx.font = "bold 14px sans-serif";
      ctx.fillStyle = theme.canvasColors.accent;
      ctx.fillText(`MOTTO: "NOT ME BUT YOU"`, width / 2, logoY + 120);

      if (aspectRatio === "id" || aspectRatio === "story") {
        const photoSize = aspectRatio === "id" ? 340 : 380;
        const photoY = aspectRatio === "id" ? 330 : 380;
        const photoX = width / 2 - photoSize / 2;

        ctx.strokeStyle = theme.canvasColors.accent;
        ctx.lineWidth = 4;
        ctx.strokeRect(photoX, photoY, photoSize, photoSize);

        ctx.save();
        ctx.beginPath();
        ctx.rect(photoX + 2, photoY + 2, photoSize - 4, photoSize - 4);
        ctx.clip();

        const drawW = photoSize * imageZoom;
        const drawH = photoSize * imageZoom;
        const canvasOffsetX = imageOffsetX * (photoSize / 150);
        const canvasOffsetY = imageOffsetY * (photoSize / 150);
        const drawX = (photoX + photoSize / 2 - drawW / 2) + canvasOffsetX;
        const drawY = (photoY + photoSize / 2 - drawH / 2) + canvasOffsetY;
        
        ctx.drawImage(memberPhoto, drawX, drawY, drawW, drawH);
        ctx.restore();

        const textStartY = photoY + photoSize + 60;
        ctx.fillStyle = theme.canvasColors.textPrimary;
        ctx.font = "bold 38px sans-serif";
        ctx.fillText(selectedMember.name.toUpperCase(), width / 2, textStartY);

        ctx.fillStyle = theme.canvasColors.accent;
        ctx.font = "bold 24px sans-serif";
        ctx.fillText(selectedMember.position, width / 2, textStartY + 45);

        ctx.fillStyle = theme.canvasColors.textSecondary;
        ctx.font = "17px sans-serif";
        ctx.fillText(`Department: ${customDept}`, width / 2, textStartY + 85);
        ctx.fillText(`Academic Year: ${customYear}`, width / 2, textStartY + 115);

        const badgeY = textStartY + 155;
        ctx.fillStyle = theme.canvasColors.cardBorder;
        ctx.fillRect(width / 2 - 170, badgeY, 340, 44);
        ctx.strokeStyle = theme.canvasColors.accent;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(width / 2 - 170, badgeY, 340, 44);
        
        ctx.fillStyle = theme.canvasColors.textPrimary;
        ctx.font = "bold 13px sans-serif";
        ctx.fillText("⭐ OFFICIALLY APPOINTED LEADER ⭐", width / 2, badgeY + 27);

        const sigY = height - 150;
        ctx.strokeStyle = theme.canvasColors.cardBorder;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(110, sigY); ctx.lineTo(360, sigY);
        ctx.moveTo(width - 360, sigY); ctx.lineTo(width - 110, sigY);
        ctx.stroke();

        ctx.fillStyle = theme.canvasColors.textSecondary;
        ctx.font = "13px sans-serif";
        ctx.fillText("PROF. RANI REWATKAR", 235, sigY + 25);
        ctx.font = "11px sans-serif";
        ctx.fillText("NSS PROGRAM OFFICER", 235, sigY + 44);

        ctx.font = "13px sans-serif";
        ctx.fillText("DR. NARENDRA BAWANE", width - 235, sigY + 25);
        ctx.font = "11px sans-serif";
        ctx.fillText("PRINCIPAL / JIT HEAD", width - 235, sigY + 44);

        ctx.font = "11px sans-serif";
        ctx.fillStyle = theme.canvasColors.textSecondary;
        ctx.fillText("JIT NSS Student Committee 2026–2027 · Verified Official Appointment Document", width / 2, height - 45);

      } else if (aspectRatio === "post") {
        const photoSize = 300;
        const photoX = 100;
        const photoY = 280;

        ctx.strokeStyle = theme.canvasColors.accent;
        ctx.lineWidth = 3;
        ctx.strokeRect(photoX, photoY, photoSize, photoSize);

        ctx.save();
        ctx.beginPath();
        ctx.rect(photoX + 2, photoY + 2, photoSize - 4, photoSize - 4);
        ctx.clip();

        const drawW = photoSize * imageZoom;
        const drawH = photoSize * imageZoom;
        const canvasOffsetX = imageOffsetX * (photoSize / 150);
        const canvasOffsetY = imageOffsetY * (photoSize / 150);
        const drawX = (photoX + photoSize / 2 - drawW / 2) + canvasOffsetX;
        const drawY = (photoY + photoSize / 2 - drawH / 2) + canvasOffsetY;
        
        ctx.drawImage(memberPhoto, drawX, drawY, drawW, drawH);
        ctx.restore();

        ctx.textAlign = "left";
        ctx.fillStyle = theme.canvasColors.textPrimary;
        ctx.font = "bold 34px sans-serif";
        ctx.fillText(selectedMember.name.toUpperCase(), 440, 340);

        ctx.fillStyle = theme.canvasColors.accent;
        ctx.font = "bold 22px sans-serif";
        ctx.fillText(selectedMember.position, 440, 385);

        ctx.fillStyle = theme.canvasColors.textSecondary;
        ctx.font = "16px sans-serif";
        ctx.fillText(`Dept: ${customDept}`, 440, 435);
        ctx.fillText(`Year: ${customYear}`, 440, 465);

        ctx.fillStyle = theme.canvasColors.cardBorder;
        ctx.fillRect(440, 505, 260, 40);
        ctx.strokeStyle = theme.canvasColors.accent;
        ctx.lineWidth = 1;
        ctx.strokeRect(440, 505, 260, 40);
        
        ctx.fillStyle = theme.canvasColors.textPrimary;
        ctx.font = "bold 12px sans-serif";
        ctx.fillText("⭐ OFFICIALLY APPOINTED ⭐", 460, 530);

        ctx.textAlign = "center";
        ctx.strokeStyle = theme.canvasColors.cardBorder;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(110, 830); ctx.lineTo(360, 830);
        ctx.moveTo(width - 360, 830); ctx.lineTo(width - 110, 830);
        ctx.stroke();

        ctx.fillStyle = theme.canvasColors.textSecondary;
        ctx.font = "12px sans-serif";
        ctx.fillText("PROF. RANI REWATKAR", 235, 855);
        ctx.font = "11px sans-serif";
        ctx.fillText("NSS PROGRAM OFFICER", 235, 870);

        ctx.font = "12px sans-serif";
        ctx.fillText("DR. NARENDRA BAWANE", width - 235, 855);
        ctx.font = "11px sans-serif";
        ctx.fillText("PRINCIPAL / JIT HEAD", width - 235, 870);

        ctx.font = "11px sans-serif";
        ctx.fillStyle = theme.canvasColors.textSecondary;
        ctx.fillText("JIT NSS Student Committee 2026–2027 · Verified Official Document", width / 2, 1020);

      } else {
        const photoSize = 240;
        const photoX = 110;
        const photoY = 240;

        ctx.strokeStyle = theme.canvasColors.accent;
        ctx.lineWidth = 3;
        ctx.strokeRect(photoX, photoY, photoSize, photoSize);

        ctx.save();
        ctx.beginPath();
        ctx.rect(photoX + 2, photoY + 2, photoSize - 4, photoSize - 4);
        ctx.clip();

        const drawW = photoSize * imageZoom;
        const drawH = photoSize * imageZoom;
        const canvasOffsetX = imageOffsetX * (photoSize / 150);
        const canvasOffsetY = imageOffsetY * (photoSize / 150);
        const drawX = (photoX + photoSize / 2 - drawW / 2) + canvasOffsetX;
        const drawY = (photoY + photoSize / 2 - drawH / 2) + canvasOffsetY;
        
        ctx.drawImage(memberPhoto, drawX, drawY, drawW, drawH);
        ctx.restore();

        ctx.textAlign = "left";
        ctx.fillStyle = theme.canvasColors.textPrimary;
        ctx.font = "bold 32px sans-serif";
        ctx.fillText(selectedMember.name.toUpperCase(), 390, 280);

        ctx.fillStyle = theme.canvasColors.accent;
        ctx.font = "bold 20px sans-serif";
        ctx.fillText(selectedMember.position, 390, 320);

        ctx.fillStyle = theme.canvasColors.textSecondary;
        ctx.font = "15px sans-serif";
        ctx.fillText(`Dept: ${customDept}`, 390, 365);
        ctx.fillText(`Year: ${customYear}`, 390, 390);

        ctx.fillStyle = theme.canvasColors.cardBorder;
        ctx.fillRect(390, 425, 260, 38);
        ctx.strokeStyle = theme.canvasColors.accent;
        ctx.lineWidth = 1;
        ctx.strokeRect(390, 425, 260, 38);
        ctx.fillStyle = theme.canvasColors.textPrimary;
        ctx.font = "bold 11px sans-serif";
        ctx.fillText("⭐ OFFICIALLY APPOINTED ⭐", 410, 448);

        ctx.textAlign = "center";
        ctx.strokeStyle = theme.canvasColors.cardBorder;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(110, 535); ctx.lineTo(310, 535);
        ctx.moveTo(width - 310, 535); ctx.lineTo(width - 110, 535);
        ctx.stroke();

        ctx.fillStyle = theme.canvasColors.textSecondary;
        ctx.font = "11px sans-serif";
        ctx.fillText("PROF. RANI REWATKAR", 210, 555);
        ctx.fillText("NSS PROGRAM OFFICER", 210, 568);

        ctx.fillText("DR. NARENDRA BAWANE", width - 210, 555);
        ctx.fillText("PRINCIPAL / JIT HEAD", width - 210, 568);

        ctx.font = "11px sans-serif";
        ctx.fillStyle = theme.canvasColors.textSecondary;
        ctx.fillText("JIT NSS Student Committee 2026–2027 · Official Record", width / 2, 605);
      }

      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `JIT_NSS_Appointment_${selectedMember.name.replace(/\s+/g, "_")}_${aspectRatio}.png`;
      link.href = dataUrl;
      link.click();
    };
  };

  const handleCopyLink = () => {
    if (!selectedMember) return;
    const shareText = `🎉 I have been officially appointed as "${selectedMember.position}" in the NSS JIT Student Committee for 2026–27! 🚩 Join us in serving the community. "Not Me But You." Check out JIT NSS: ${window.location.origin}`;
    navigator.clipboard.writeText(shareText).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  const handleSocialShare = (platform: string) => {
    if (!selectedMember) return;
    const shareText = encodeURIComponent(`🎉 I have been appointed as "${selectedMember.position}" in the JIT NSS Student Committee 2026–27! 🚩 "Not Me But You."`);
    const websiteUrl = encodeURIComponent(window.location.origin);
    
    let url = "";
    switch (platform) {
      case "whatsapp":
        url = `https://api.whatsapp.com/send?text=${shareText}%20${websiteUrl}`;
        break;
      case "linkedin":
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${websiteUrl}`;
        break;
      case "x":
        url = `https://x.com/intent/tweet?text=${shareText}&url=${websiteUrl}`;
        break;
      case "facebook":
        url = `https://www.facebook.com/sharer/sharer.php?u=${websiteUrl}`;
        break;
    }
    
    if (url) {
      window.open(url, "_blank");
    }
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedMember(null);
    setUploadedImage(null);
    setStep("search");
    setNotFound(false);
  };

  return (
    <div className="bg-[#030807] text-slate-100 min-h-screen relative overflow-x-hidden py-16 px-4">
      {/* Dynamic Obsidian & Sage-Teal mesh gradients background */}
      <style>{`
        @keyframes float-particle {
          0% { transform: translateY(0px) scale(1); opacity: 0.15; }
          50% { transform: translateY(-50px) scale(1.2); opacity: 0.35; }
          100% { transform: translateY(-100px) scale(1); opacity: 0; }
        }
        .animate-float {
          animation: float-particle 10s infinite linear;
        }
      `}</style>

      {/* Floating ambient halo lighting */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[120px] pointer-events-none z-0" />

      {/* Simulated floating sparkles/particles */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i} 
            className="absolute h-1.5 w-1.5 bg-accent/20 rounded-full animate-float"
            style={{
              top: `${Math.random() * 90 + 5}%`,
              left: `${Math.random() * 95}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${Math.random() * 6 + 7}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-12">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: MYSTERIOUS ENTRY SEARCH EXPERIENCE */}
          {step === "search" && (
            <motion.div
              key="search"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="space-y-10 text-center py-10"
            >
              {/* Header */}
              <div className="space-y-4 max-w-2xl mx-auto">
                <span className="inline-flex items-center gap-1.5 bg-accent/10 border border-accent/20 text-accent text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse" /> Official Appointment Ceremony
                </span>
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none font-heading">
                  OFFICIAL STUDENT COMMITTEE REVEAL 2026–27
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium">
                  Search your name to discover your official role in the JIT NSS Student Committee.
                </p>
              </div>

              {/* Central Search Box Card */}
              <div className="max-w-lg mx-auto bg-card/40 backdrop-blur-xl border border-border/80 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6 relative">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
                
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white tracking-tight">Identity Search</h3>
                  <p className="text-xs text-muted-foreground">Type your name exactly as specified in JIT enrollment databases.</p>
                </div>

                <div className="relative" ref={dropdownRef}>
                  <div className="flex items-center bg-muted/50 border border-border/80 focus-within:border-accent rounded-2xl px-4 py-3.5 transition-colors">
                    <Search className="h-5 w-5 text-muted-foreground mr-3" />
                    <input
                      ref={inputRef}
                      type="text"
                      placeholder="Enter Your Full Name"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setShowDropdown(true);
                        setSelectedIndex(-1);
                      }}
                      onFocus={() => setShowDropdown(true)}
                      onKeyDown={handleKeyDown}
                      className="bg-transparent border-none text-white focus:outline-none w-full text-sm font-semibold placeholder:text-muted-foreground/60"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => {
                          setSearchQuery("");
                          setSelectedIndex(-1);
                        }}
                        className="text-muted-foreground hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Autocomplete dropdown suggestions */}
                  <AnimatePresence>
                    {showDropdown && filteredSuggestions.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute left-0 right-0 mt-2 bg-[#040c0b] border border-border rounded-2xl max-h-48 overflow-y-auto z-50 shadow-2xl text-left"
                      >
                        {filteredSuggestions.map((member, i) => (
                          <button
                            key={member.id}
                            onClick={() => handleSelectMember(member)}
                            className={`w-full px-4 py-3.5 text-xs text-left font-bold text-white border-b border-border/20 last:border-none flex items-center justify-between transition-colors ${
                              i === selectedIndex ? "bg-accent" : "hover:bg-muted"
                            }`}
                          >
                            <span>{member.name}</span>
                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  onClick={handleSearchTrigger}
                  className="w-full rounded-2xl bg-accent px-8 py-3.5 text-xs font-bold text-white shadow-lg shadow-accent/25 hover:bg-accent/90 transition-all hover:scale-[1.01] cursor-pointer"
                >
                  Reveal Selection Status
                </button>

                {/* Error status card */}
                {notFound && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-muted/40 border border-border/80 flex gap-3 text-left"
                  >
                    <Info className="h-5 w-5 text-nss-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-white">Record Not Found</p>
                      <p className="text-[10px] text-muted-foreground mt-1 leading-relaxed font-semibold">
                        This name is not listed on the JIT NSS Student Committee 2026–27 directory. Please check spelling or contact the NSS program PO.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* STEP 2: VERIFYING APPOINTMENT LOADER */}
          {step === "verifying" && (
            <motion.div
              key="verifying"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center space-y-6 max-w-sm mx-auto"
            >
              <div className="relative flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border-4 border-muted border-t-accent animate-spin" />
                <Award className="h-6 w-6 text-accent absolute animate-pulse" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Verifying Appointment Keys...</h3>
                <p className="text-[9px] tracking-wider uppercase text-muted-foreground font-bold">NSS JIT Program Cell Query</p>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="text-muted-foreground text-[10px] font-mono leading-none">
                {progress < 40 && "CONNECTING CELL GATEWAY..."}
                {progress >= 40 && progress < 85 && "AUTHENTICATING OFFICE SIGNATURES..."}
                {progress >= 85 && "DECRYPTING SELECTION RESULTS..."}
              </div>
            </motion.div>
          )}

          {/* STEP 3: GRAND REVEAL EXPERIENCE */}
          {step === "reveal" && selectedMember && !showFullTeam && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-12"
            >
              {/* Congratulatory Title */}
              <div className="text-center space-y-3">
                <motion.h2 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-accent uppercase tracking-tight font-heading"
                >
                  🎉 CONGRATULATIONS!
                </motion.h2>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">
                  Welcome to the Leadership Team of JIT NSS.
                </p>
              </div>

              {/* Two Column Layout: Preview Card (Left) & Controls (Right) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                
                {/* 1. Official Preview Appointment Card */}
                <div className="space-y-4">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block text-center md:text-left">
                    Live Appointment Card Preview
                  </span>
                  
                  {/* Appointment Certificate Design Box */}
                  <div className="border border-border/80 rounded-3xl p-6 sm:p-8 relative overflow-hidden bg-card/50 shadow-2xl flex flex-col justify-between min-h-[420px] border-t-accent">
                    <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-white/[0.03] pointer-events-none" />
                    
                    {/* Officially Appointed Badge */}
                    <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-full text-emerald-400">
                      <ShieldCheck className="h-4 w-4" />
                      <span className="text-[8px] uppercase tracking-wider font-bold">Officially Appointed</span>
                    </div>

                    {/* Logo & Institution Header */}
                    <div className="flex items-center gap-4 border-b border-border/30 pb-4">
                      <img src="/images/logos/nss.png" alt="NSS Logo" className="h-10 w-10 object-contain shrink-0" />
                      <div className="text-left leading-none space-y-1">
                        <h4 className="text-[10px] font-bold text-white">JHULELAL INSTITUTE OF TECHNOLOGY</h4>
                        <p className="text-[9px] text-muted-foreground font-semibold">National Service Scheme (NSS) Unit</p>
                        <p className="text-[8px] text-accent/80 font-bold uppercase tracking-wider">Student Committee Appointment 2026–27</p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 my-6 items-center sm:items-start text-center sm:text-left">
                      {/* Interactive Crop Image Frame */}
                      <div className="relative h-28 w-28 rounded-2xl border border-white/10 overflow-hidden bg-slate-950/80 flex items-center justify-center shrink-0 shadow-lg">
                        <img 
                          src={uploadedImage || `/images/commitee/${selectedMember.name}.png`} 
                          alt={selectedMember.name}
                          style={{
                            transform: `scale(${imageZoom}) translate(${imageOffsetX}px, ${imageOffsetY}px)`,
                            transition: "none"
                          }}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedMember.name)}&background=0d2b27&color=fff&size=256`;
                          }}
                        />
                      </div>

                      {/* Detail attributes */}
                      <div className="space-y-3 min-w-0">
                        <div className="space-y-1">
                          <h3 className="text-xl font-bold tracking-tight text-white leading-tight">
                            {selectedMember.name}
                          </h3>
                          <p className="text-xs font-bold text-accent uppercase tracking-wider">
                            {selectedMember.position}
                          </p>
                        </div>
                        <div className="text-[10px] text-muted-foreground font-semibold space-y-1">
                          <p>Department: <strong className="text-white">{customDept || "Computer Science & Engineering"}</strong></p>
                          <p>Academic Year: <strong className="text-white">{customYear}</strong></p>
                        </div>
                      </div>
                    </div>

                    {/* Motto and Signatures Footer */}
                    <div className="border-t border-border/30 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="text-center sm:text-left space-y-1 leading-none">
                        <p className="text-[8px] uppercase tracking-wider text-muted-foreground font-bold">Official Motto</p>
                        <p className="text-xs font-bold text-accent">&ldquo;NOT ME BUT YOU&rdquo;</p>
                      </div>

                      <div className="flex gap-1.5 items-center">
                        <img src="/images/logos/jit.png" alt="JIT Logo" className="h-8 object-contain" />
                        <span className="h-4 w-[1px] bg-border/40" />
                        <div className="h-8 w-8 bg-white/10 rounded flex items-center justify-center p-1 select-none">
                          <span className="text-[8px] font-bold text-white leading-none text-center">QR</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Customization Panel Controls */}
                <div className="space-y-6 bg-card/30 border border-border/80 rounded-3xl p-6 sm:p-8 shadow-lg">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Sparkles className="h-4.5 w-4.5 text-accent" /> Customize Share Card
                  </h3>

                  {/* Photo Uploader */}
                  <div className="space-y-3">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
                      Add or Change Your Photo
                    </label>
                    <input 
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full rounded-2xl bg-muted border border-border/80 hover:bg-muted/70 px-4 py-3 text-xs font-bold text-white transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Upload className="h-4.5 w-4.5 text-accent" />
                      {uploadedImage ? "Upload Different Photo" : "Upload Portrait Picture"}
                    </button>
                  </div>

                  {/* Cropper Sliders (only if custom photo/avatar is used) */}
                  <div className="space-y-4 pt-1">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase text-muted-foreground">
                        <span className="flex items-center gap-1"><ZoomIn className="h-3.5 w-3.5" /> Photo Zoom ({imageZoom.toFixed(1)}x)</span>
                      </div>
                      <input 
                        type="range"
                        min="1"
                        max="3.5"
                        step="0.1"
                        value={imageZoom}
                        onChange={(e) => setImageZoom(parseFloat(e.target.value))}
                        className="w-full accent-accent bg-muted h-1 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-1"><Move className="h-3.5 w-3.5" /> Shift X</span>
                        <input 
                          type="range"
                          min="-120"
                          max="120"
                          value={imageOffsetX}
                          onChange={(e) => setImageOffsetX(parseInt(e.target.value))}
                          className="w-full accent-accent bg-muted h-1 rounded-lg cursor-pointer"
                        />
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-1"><Move className="h-3.5 w-3.5" /> Shift Y</span>
                        <input 
                          type="range"
                          min="-120"
                          max="120"
                          value={imageOffsetY}
                          onChange={(e) => setImageOffsetY(parseInt(e.target.value))}
                          className="w-full accent-accent bg-muted h-1 rounded-lg cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Detail Customization */}
                  <div className="space-y-4 pt-2 border-t border-border/30">
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground mb-1">
                        Department
                      </label>
                      <input 
                        type="text"
                        value={customDept}
                        onChange={(e) => setCustomDept(e.target.value)}
                        placeholder="e.g. Computer Science & Engineering"
                        className="w-full bg-muted border border-border/80 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-accent focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground mb-1">
                        Academic Year
                      </label>
                      <select 
                        value={customYear}
                        onChange={(e) => setCustomYear(e.target.value)}
                        className="w-full bg-muted border border-border/80 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-accent focus:border-transparent"
                      >
                        <option>1st Year</option>
                        <option>2nd Year</option>
                        <option>3rd Year</option>
                        <option>4th Year</option>
                      </select>
                    </div>
                  </div>

                  {/* Canvas Aspect Ratio Selector */}
                  <div className="space-y-3 pt-2">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
                      Select Download Ratio
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "post", name: "Instagram Post (1:1)" },
                        { id: "story", name: "Instagram Story (9:16)" },
                        { id: "linkedin", name: "LinkedIn Post" }
                      ].map((ratio) => (
                        <button
                          key={ratio.id}
                          onClick={() => setAspectRatio(ratio.id as "post" | "story" | "linkedin")}
                          className={`rounded-xl border px-3 py-2 text-[10px] font-bold text-center transition-all cursor-pointer ${
                            aspectRatio === ratio.id 
                              ? "bg-accent border-accent text-white" 
                              : "bg-muted border-border/80 text-muted-foreground hover:text-white"
                          }`}
                        >
                          {ratio.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleDownloadCard}
                    className="w-full rounded-2xl bg-accent px-6 py-3.5 text-xs font-bold text-white shadow-lg shadow-accent/25 hover:bg-accent/90 transition-all inline-flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <Download className="h-4.5 w-4.5" /> Download Appointment Card
                  </button>
                </div>
              </div>

              {/* Share actions & Reset button container */}
              <div className="border-t border-border/30 pt-8 max-w-2xl mx-auto space-y-6 text-center">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white flex items-center justify-center gap-2">
                    <Share2 className="h-4.5 w-4.5 text-accent" /> Share Your Achievement
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Let your peers know about your appointment to the JIT NSS Student Committee.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => handleSocialShare("linkedin")}
                    className="rounded-full bg-white/5 border border-border/80 hover:bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    LinkedIn
                  </button>
                  <button
                    onClick={() => handleSocialShare("whatsapp")}
                    className="rounded-full bg-white/5 border border-border/80 hover:bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    WhatsApp
                  </button>
                  <button
                    onClick={() => handleSocialShare("x")}
                    className="rounded-full bg-white/5 border border-border/80 hover:bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    X (Twitter)
                  </button>
                  <button
                    onClick={() => handleSocialShare("facebook")}
                    className="rounded-full bg-white/5 border border-border/80 hover:bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    Facebook
                  </button>
                  <button
                    onClick={handleCopyLink}
                    className="rounded-full bg-white/5 border border-border/80 hover:bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="h-4.5 w-4.5" />
                    {isCopied ? "Copied Link!" : "Copy Share Link"}
                  </button>
                </div>

                                <div className="pt-2 flex flex-wrap justify-center gap-4">
                  <button
                    onClick={handleReset}
                    className="rounded-full bg-muted border border-border hover:bg-muted/75 px-6 py-3 text-xs font-bold text-white shadow-md transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" /> Reveal Another Committee Officer
                  </button>

                  {!showFullTeam && (
                    <button
                      onClick={() => {
                        setShowFullTeam(true);
                        setTimeout(() => {
                          teamSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                      }}
                      className="rounded-full bg-accent px-6 py-3 text-xs font-bold text-white shadow-lg transition-all hover:scale-105 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      Meet the Complete NSS Team <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {showFullTeam && (
          <div ref={teamSectionRef} className="pt-16 border-t border-border/30 mt-16 space-y-20 fade-in">
        {/* ΓöÇΓöÇ Faculty Members ΓöÇΓöÇ */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-muted-foreground px-3">Faculty Members</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {leadership.map((member, idx) => {
              const cfg = FACULTY_CONFIG[member.position] ?? {
                gradient: "from-slate-600 to-slate-700",
                border: "border-border",
                accent: "text-muted-foreground",
                icon: "users",
              };
              const initials = member.name.split(" ").map((w: string) => w[0]).slice(0, 2).join("");

              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 * idx }}
                  className={`relative rounded-3xl border ${cfg.border} bg-card shadow-lg overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${cfg.gradient}`} />
                  <div className={`absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-br ${cfg.gradient} opacity-[0.08] blur-3xl pointer-events-none group-hover:opacity-[0.15] transition-opacity`} />

                  <div className="p-7 space-y-5">
                    <div className="flex items-center gap-5">
                      <div className={`relative flex-shrink-0 h-[76px] w-[76px] rounded-2xl bg-gradient-to-br ${cfg.gradient} p-0.5 shadow-md`}>
                        <div className="h-full w-full rounded-[14px] bg-card flex items-center justify-center overflow-hidden">
                          {member.photo ? (
                            <img src={member.photo} alt={member.name} className="h-full w-full object-cover rounded-[14px]" />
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

                    <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

                    {member.bio && (
                      <p className="text-xs text-muted-foreground leading-relaxed italic">&ldquo;{member.bio}&rdquo;</p>
                    )}

                    {member.email && (
                      <a href={`mailto:${member.email}`} className="flex items-center gap-2.5 text-[11px] font-semibold text-muted-foreground hover:text-foreground transition-colors group/mail">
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
        </section>

        {/* ΓöÇΓöÇ Student Committee ΓöÇΓöÇ */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-muted-foreground px-3">Student Committee 2026ΓÇô27</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="space-y-6">
            {CATEGORY_ORDER.map((cat) => {
              const members = grouped[cat] ?? [];
              if (members.length === 0) return null;
              const meta = CATEGORY_META[cat];
              const isOpen = expandedCategories[cat];

              return (
                <div key={cat} className={`rounded-2xl border ${meta.border} overflow-hidden`}>
                  {/* Category header */}
                  <button
                    onClick={() => toggleCategory(cat)}
                    className="w-full flex items-center justify-between px-6 py-4 bg-card hover:bg-muted/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center justify-center h-7 w-7 rounded-lg ${meta.bg} ${meta.color}`}>
                        <Users className="h-3.5 w-3.5" />
                      </span>
                      <div className="text-left">
                        <p className={`text-sm font-extrabold ${meta.color}`}>{cat}</p>
                        <p className="text-[10px] text-muted-foreground font-semibold">{members.length} member{members.length > 1 ? "s" : ""} ┬╖ {meta.desc}</p>
                      </div>
                    </div>
                    <div className={`h-6 w-6 rounded-full ${meta.bg} flex items-center justify-center flex-shrink-0`}>
                      {isOpen ? <ChevronUp className={`h-3.5 w-3.5 ${meta.color}`} /> : <ChevronDown className={`h-3.5 w-3.5 ${meta.color}`} />}
                    </div>
                  </button>

                  {/* Members grid */}
                  {isOpen && (
                    <div className="p-4 bg-background border-t border-border">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {members.map((member, i) => (
                          <motion.div
                            key={member.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className={`bg-card rounded-xl border ${meta.border} p-4 space-y-2 hover:shadow-sm transition-shadow group`}
                          >
                            {/* Initials + name */}
                            <div className="flex items-center gap-3">
                              <div className={`h-9 w-9 rounded-xl ${meta.bg} flex items-center justify-center flex-shrink-0`}>
                                <span className={`text-xs font-black ${meta.color}`}>
                                  {member.name.split(" ").map((w: string) => w[0]).slice(0, 2).join("")}
                                </span>
                              </div>
                              <div className="min-w-0">
                                <p className="font-bold text-sm text-foreground leading-tight truncate">{member.name}</p>
                                <p className={`text-[10px] font-semibold uppercase tracking-wide ${meta.color} leading-tight`}>{member.position}</p>
                              </div>
                            </div>
                            {/* Description */}
                            <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2 pl-12">{member.description}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Directory Listing section (browse complete committee) */}
        <div className="space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white uppercase tracking-tight">
              Explore the Entire Committee
            </h2>
                        <p className="text-xs text-slate-400 mb-6">
              Browse the officially designated leaders serving JIT NSS for the academic year 2026–27.
            </p>
            <div className="pt-4 flex justify-center">
              <a 
                href="/results/NSS_Committee_Results_2026_27.pdf" 
                download
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/10 border border-white/20 hover:bg-white/20 hover:border-nss-gold px-6 py-2.5 text-xs font-bold text-white shadow-lg transition-all inline-flex items-center gap-2 group"
              >
                <Download className="h-4 w-4 group-hover:text-nss-gold transition-colors" />
                Download Official Results PDF
              </a>
            </div>
          </div>

          {/* HIERARCHICAL LAYOUT */}
          <div className="space-y-10">
            
            {/* Faculty Coordinators Section */}
            {leadership && leadership.length > 0 && (
              <div className="pb-8 border-b border-white/10">
                <div className="text-center space-y-2 mb-8">
                  <h3 className="text-lg sm:text-xl font-bold text-nss-gold uppercase tracking-widest">
                    Programme Officers & Administration
                  </h3>
                </div>
                <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
                  {leadership.map(leader => (
                    <motion.div
                      key={leader.id}
                      whileHover={{ y: -3, scale: 1.02 }}
                      className="border border-nss-gold/40 rounded-3xl p-6 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-350 shadow-[0_0_15px_rgba(251,191,36,0.1)] text-center relative overflow-hidden w-full max-w-[280px]"
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-nss-gold/5 to-transparent pointer-events-none" />
                      <div className="h-24 w-24 bg-slate-800 rounded-full border-2 border-nss-gold overflow-hidden mx-auto mb-4 shadow-lg shrink-0">
                        <img 
                          src={leader.photo} 
                          alt={leader.name} 
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <h4 className="font-extrabold text-base text-white mb-1">
                        {leader.name}
                      </h4>
                      <p className="text-[11px] font-extrabold text-nss-gold uppercase mb-3">
                        {leader.position}
                      </p>
                      <a href={`mailto:${leader.email}`} className="text-[10px] text-slate-400 hover:text-white transition-colors">
                        {leader.email}
                      </a>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* TIER 1: Advisory (Sujal Hadge) */}
            {(() => {
              const tier1 = committeeMembers.filter(m => m.name === "Sujal Hadge");
              if (tier1.length === 0) return null;
              return (
                <div className="flex justify-center">
                  {tier1.map(member => (
                    <div key={member.id} className="w-full max-w-sm">
                      <motion.div
                        whileHover={{ y: -3, scale: 1.02 }}
                        className="border border-nss-gold/30 rounded-3xl p-8 bg-white/[0.03] hover:bg-white/[0.05] transition-all duration-350 shadow-2xl text-center relative overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-b from-nss-gold/5 to-transparent pointer-events-none" />
                        <MemberAvatar name={member.name} />
                        <h4 className="font-extrabold text-lg text-white mb-1">
                          {member.name}
                        </h4>
                        <p className="text-xs font-extrabold text-nss-gold uppercase mb-3">
                          {member.position}
                        </p>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                          {member.description}
                        </p>
                      </motion.div>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* TIER 2: President and Vice-President */}
            {(() => {
              const tier2 = committeeMembers.filter(m => 
                m.position.includes("President") && !m.name.includes("Sujal")
              );
              if (tier2.length === 0) return null;
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                  {tier2.map(member => (
                    <motion.div
                      key={member.id}
                      whileHover={{ y: -3, scale: 1.02 }}
                      className="border border-white/10 rounded-3xl p-6 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-350 shadow-xl text-center"
                    >
                      <MemberAvatar name={member.name} />
                      <h4 className="font-extrabold text-base text-white mb-1">
                        {member.name}
                      </h4>
                      <p className="text-[11px] font-extrabold text-nss-gold uppercase mb-3">
                        {member.position}
                      </p>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                        {member.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              );
            })()}

            {/* TIER 3: General Secretary, Treasurer, Chief Coordinator, Joint Secretary */}
            {(() => {
              const tier3Positions = ["General Secretary", "Treasurer", "Chief Coordinator", "Joint Secretary"];
              const tier3 = committeeMembers.filter(m => 
                tier3Positions.some(p => m.position.includes(p))
              ).sort((a, b) => {
                const aPos = tier3Positions.findIndex(p => a.position.includes(p));
                const bPos = tier3Positions.findIndex(p => b.position.includes(p));
                return aPos - bPos;
              });
              if (tier3.length === 0) return null;
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {tier3.map(member => (
                    <motion.div
                      key={member.id}
                      whileHover={{ y: -3, scale: 1.02 }}
                      className="border border-white/5 rounded-3xl p-6 bg-white/[0.015] hover:bg-white/[0.03] transition-all duration-350 shadow-lg flex flex-col justify-between text-center"
                    >
                      <div className="space-y-1">
                        <MemberAvatar name={member.name} />
                        <h4 className="font-extrabold text-sm text-white mb-1">
                          {member.name}
                        </h4>
                        <p className="text-[10px] font-extrabold text-nss-gold uppercase mb-3">
                          {member.position}
                        </p>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                        {member.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              );
            })()}

            {/* TIER 4: Rest of Core Committee */}
            {(() => {
              const usedIds = new Set(
                committeeMembers.filter(m => 
                  m.name === "Sujal Hadge" || 
                  (m.position.includes("President") && !m.name.includes("Sujal")) ||
                  m.position.includes("General Secretary") || 
                  m.position.includes("Treasurer") ||
                  m.position.includes("Chief Coordinator") || 
                  m.position.includes("Joint Secretary")
                ).map(m => m.id)
              );
              
              const tier4 = committeeMembers.filter(m => 
                m.category === "Core Committee" && !usedIds.has(m.id)
              );
              
              if (tier4.length === 0) return null;
              return (
                <div className="pt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {tier4.map((member) => (
                      <motion.div
                        key={member.id}
                        whileHover={{ y: -3, scale: 1.01 }}
                        className="border border-white/5 hover:border-nss-gold/30 rounded-2xl p-5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-350 shadow-md flex flex-col items-center text-center justify-between"
                      >
                        <div className="space-y-1 w-full">
                          <MemberAvatar name={member.name} />
                          <h4 className="font-extrabold text-sm text-white transition-colors">
                            {member.name}
                          </h4>
                          <p className="text-[10px] font-extrabold text-nss-gold uppercase mt-1 mb-2">
                            {member.position}
                          </p>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                          {member.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Categorized lists for Junior and Executive */}
          <div className="pt-10">
            {["Junior Committee", "Executive Members"].map((category) => {
              const members = committeeMembers.filter(m => m.category === category);
              if (members.length === 0) return null;

              return (
                <div key={category} className="space-y-4 mt-8">
                  <h3 className="text-xs uppercase font-extrabold tracking-widest text-nss-gold border-b border-white/5 pb-2">
                    {category} ({members.length})
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {members.map((member) => (
                      <motion.div
                        key={member.id}
                        whileHover={{ y: -3, scale: 1.01 }}
                        className="border border-white/5 hover:border-nss-gold/30 rounded-2xl p-5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-350 shadow-md flex flex-col items-center text-center justify-between"
                      >
                        <div className="space-y-1 w-full">
                          <MemberAvatar name={member.name} />
                          <h4 className="font-extrabold text-sm text-white transition-colors">
                            {member.name}
                          </h4>
                          <p className="text-[10px] font-extrabold text-nss-gold uppercase mt-1 mb-2">
                            {member.position}
                          </p>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                          {member.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
          </div>
        )}

      </div>
    </div>
  );
}