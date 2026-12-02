"use client";

import React from "react";
import { RESUME_DATA } from "@/data/resumeData";
import { X, Download, Mail, MapPin } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "About Me", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work Experience", href: "#experience" },
  { label: "Civil Society", href: "#civil-society" },
  { label: "Education", href: "#education" },
  { label: "Skills & Languages", href: "#skills" },
  { label: "Projects Showcase", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blogs & Insights", href: "#blogs" },
  { label: "Photo Gallery", href: "#gallery" },
  { label: "Contact Me", href: "#contact" },
];

export default function MobileNav({
  isOpen,
  onClose,
  onOpenResumeModal,
}: {
  isOpen: boolean;
  onClose: () => void;
  onOpenResumeModal: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9995] flex justify-end xl:hidden">
      {/* Backdrop Overlay */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Offcanvas Content Drawer */}
      <div className="relative w-full max-w-[320px] sm:max-w-sm bg-[#09090B] h-full shadow-2xl p-5 sm:p-6 flex flex-col justify-between overflow-y-auto z-10 border-l border-white/10">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-5 sm:pb-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFCD75] flex items-center justify-center text-zinc-950 font-heading font-extrabold text-lg shadow-sm">
              AJ.
            </div>
            <div>
              <h3 className="font-heading font-bold text-white text-sm">{RESUME_DATA.personalInfo.name}</h3>
              <p className="text-[10px] text-[#FFCD75] font-mono tracking-wider uppercase font-bold">
                {RESUME_DATA.personalInfo.title}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close menu"
            className="w-10 h-10 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center shrink-0 min-w-[44px] min-h-[44px]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="py-5 sm:py-6 flex flex-col space-y-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                const target = document.getElementById(item.href.slice(1));
                if (target) {
                  e.preventDefault();
                  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  onClose();
                  target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
                  window.history.replaceState(null, "", item.href);
                } else {
                  onClose();
                }
              }}
              className="py-3 px-4 rounded-xl text-sm font-semibold text-zinc-300 hover:text-[#FFCD75] hover:bg-white/5 transition-all flex items-center justify-between min-h-[44px]"
            >
              <span>{item.label}</span>
              <span className="text-xs text-zinc-500 font-mono">→</span>
            </a>
          ))}
        </div>

        {/* Action Buttons & Socials */}
        <div className="pt-5 sm:pt-6 border-t border-white/10 flex flex-col space-y-4">
          <button
            onClick={() => {
              onClose();
              onOpenResumeModal();
            }}
            className="w-full min-h-[44px] py-3 px-4 rounded-xl bg-[#FFCD75] hover:bg-[#F5D18A] text-zinc-950 text-xs font-bold uppercase tracking-wider font-mono flex items-center justify-center space-x-2 shadow-sm transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </button>

          {/* Contact details */}
          <div className="text-xs text-zinc-400 space-y-1.5 pt-1 font-mono">
            <div className="flex items-center space-x-2 truncate">
              <Mail className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
              <span className="truncate">{RESUME_DATA.personalInfo.email}</span>
            </div>
            <div className="flex items-center space-x-2 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
              <span className="truncate">{RESUME_DATA.personalInfo.location}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
