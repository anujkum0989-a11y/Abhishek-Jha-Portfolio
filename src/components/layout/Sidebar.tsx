"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { RESUME_DATA } from "@/data/resumeData";
import gsap from "gsap";
import {
  Download, Mail, MapPin, Send,
  Linkedin, Twitter, Github, Globe
} from "lucide-react";

export default function Sidebar({ onOpenResume }: { onOpenResume?: () => void }) {
  const { personalInfo } = RESUME_DATA;
  const imageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = imageContainerRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -9;
      const rotateY = ((x - centerX) / centerX) * 9;

      gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.4,
        ease: "power2.out",
        transformPerspective: 800,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: "power3.out",
      });
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <aside
      className="hidden lg:flex flex-col fixed left-6 top-6 bottom-6 z-40 overflow-y-auto overflow-x-hidden backdrop-blur-xl"
      style={{
        width: "var(--sidebar-width)",
        backgroundColor: "rgba(255, 255, 255, 0.035)",
        border: "1px solid rgba(255, 255, 255, 0.10)",
        borderRadius: "24px",
        boxShadow: "0 8px 30px rgba(0, 0, 0, 0.5)",
      }}
    >
      <div className="flex flex-col h-full p-6 space-y-5">
        {/* Profile Image with 3D Tilt */}
        <div
          ref={imageContainerRef}
          className="relative w-full aspect-[4/4.2] rounded-2xl overflow-hidden group cursor-pointer"
          style={{
            transformStyle: "preserve-3d",
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.4)",
            border: "1px solid rgba(255, 255, 255, 0.10)",
          }}
        >
          <Image
            src={personalInfo.profileImage || "/profile.jpg"}
            alt={personalInfo.name}
            fill
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            priority
          />

          {/* Animated Border Glow Overlay */}
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              boxShadow: "inset 0 0 0 2px rgba(255, 205, 117, 0.4), inset 0 0 20px rgba(255, 205, 117, 0.2)",
            }}
          />

          {/* Availability Badge */}
          <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-950/80 backdrop-blur-md shadow-sm border border-white/10">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[10px] font-semibold text-white tracking-tight">
              Available
            </span>
          </div>
        </div>

        {/* Identity & Bio */}
        <div className="space-y-1">
          <h1 className="font-heading text-xl font-bold tracking-tight text-white leading-tight">
            {personalInfo.name}
          </h1>
          <p className="font-mono text-[11px] font-semibold tracking-wide text-[#FFCD75] uppercase">
            {personalInfo.title}
          </p>
          <p className="text-[13px] leading-relaxed text-zinc-400 pt-2 line-clamp-3">
            {personalInfo.bio}
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10" />

        {/* Contact Links */}
        <div className="space-y-2.5">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-3 text-[12px] text-zinc-400 hover:text-[#FFCD75] transition-colors group/item"
          >
            <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#FFCD75] group-hover/item:bg-[#FFCD75] group-hover/item:text-zinc-950 transition-all">
              <Mail className="w-3.5 h-3.5" />
            </div>
            <span className="truncate">{personalInfo.email}</span>
          </a>

          <div className="flex items-center gap-3 text-[12px] text-zinc-400">
            <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#FFCD75]">
              <MapPin className="w-3.5 h-3.5" />
            </div>
            <span className="truncate">Edinburgh, UK & Global</span>
          </div>
        </div>

        {/* Social Icons Row */}
        <div className="flex items-center justify-between pt-1">
          {[
            { icon: Linkedin, url: "https://linkedin.com", label: "LinkedIn" },
            { icon: Github, url: "https://github.com", label: "GitHub" },
            { icon: Twitter, url: "https://twitter.com", label: "Twitter" },
            { icon: Globe, url: `mailto:${personalInfo.email}`, label: "Website" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor={item.label}
              aria-label={item.label}
              className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-zinc-400 hover:text-zinc-950 hover:bg-[#FFCD75] hover:border-[#FFCD75] transition-all duration-300 hover:-translate-y-0.5"
            >
              <item.icon className="w-4 h-4" />
            </a>
          ))}
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-2">
          <button
            onClick={onOpenResume}
            data-cursor="RESUME"
            className="w-full btn-accent"
          >
            <Download className="w-3.5 h-3.5" />
            Download CV
          </button>

          <a
            href="#contact"
            data-cursor="CONTACT"
            className="w-full btn-secondary"
          >
            <Send className="w-3.5 h-3.5 text-[#FFCD75]" />
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </aside>
  );
}
