"use client";

import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA } from "@/data/resumeData";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  // Resolved after mount so the prerendered HTML and the first client render
  // agree, even once the calendar moves past the build year.
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Footer Entrance Reveal
      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
            toggleActions: "play none none none",
          },
        }
      );

      // Title Text Reveal
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 95%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="w-full bg-[#050507] text-white rounded-t-[36px] mt-16 py-20 px-6 sm:px-10 lg:px-12 relative overflow-hidden border-t border-white/10"
    >
      {/* Ambient Radial Lighting & Grain Texture Overlay */}
      <div className="absolute top-0 right-1/3 w-[600px] h-[600px] rounded-full bg-[#FFCD75]/05 blur-[100px] pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="max-w-[1240px] mx-auto relative z-10 space-y-16">
        {/* Top Callout Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-[11px] font-bold text-[#FFCD75] uppercase tracking-[0.22em] block">
              Strategic Partnership
            </span>
            <h2
              ref={titleRef}
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.15]"
            >
              Let&apos;s build something{" "}
              <span className="text-[#FFCD75] underline decoration-[#FFCD75]/50 underline-offset-4">
                exceptional
              </span>{" "}
              together.
            </h2>
          </div>

          <button
            onClick={scrollToTop}
            data-cursor="TOP"
            aria-label="Scroll to top"
            className="w-12 h-12 rounded-full bg-[#FFCD75] hover:bg-[#F5D18A] flex items-center justify-center text-zinc-950 transition-all duration-300 shadow-lg shadow-[#FFCD75]/20 hover:scale-110 shrink-0"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>

        {/* Footer Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#FFCD75] flex items-center justify-center font-heading font-bold text-zinc-950 text-xs shadow-md">
                AJ
              </div>
              <span className="font-heading font-extrabold text-lg text-white">
                Abhishek Jha
              </span>
            </div>
            <p className="font-body text-[13px] text-zinc-400 max-w-sm leading-[1.7]">
              Business Entrepreneur specializing in project architecture, quantitative research tools, and cross-border commercial strategy.
            </p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] block">
              Navigation
            </span>
            {["About", "Services", "Experience", "Projects"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block font-body text-[13px] text-zinc-300 hover:text-[#FFCD75] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] block">
              Direct Contact
            </span>
            <a
              href={`mailto:${RESUME_DATA.personalInfo.email}`}
              className="block font-mono text-[12px] font-bold text-zinc-300 hover:text-[#FFCD75] transition-colors truncate"
            >
              {RESUME_DATA.personalInfo.email}
            </a>
            <span className="block font-mono text-[11px] text-zinc-400">
              Edinburgh, UK & Global
            </span>
          </div>
        </div>

        {/* Copyright & Technical Signature */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-zinc-500">
          <p>© {year} Abhishek Jha. All Rights Reserved.</p>
          <p>Crafted with Next.js 15 & GSAP</p>
        </div>
      </div>
    </footer>
  );
}
