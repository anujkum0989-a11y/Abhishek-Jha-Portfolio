"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA } from "@/data/resumeData";
import { ArrowDownRight, Download, Sparkles, Award } from "lucide-react";
import LuxuryBackground from "@/components/ui/LuxuryBackground";

export default function HeroSection({ onOpenResume }: { onOpenResume?: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const statsGroupRef = useRef<HTMLDivElement>(null);
  const imageCompositionRef = useRef<HTMLDivElement>(null);
  const tiltCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });

      // Clip-mask line slide-up entrance (Awwwards motion style)
      const lines = [line1Ref.current, line2Ref.current, line3Ref.current].filter(Boolean);

      tl.fromTo(
        lines,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.14,
          ease: "power4.out",
        }
      );

      tl.fromTo(
        subtextRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
        "-=0.7"
      );

      tl.fromTo(
        ctaGroupRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.5"
      );

      if (statsGroupRef.current) {
        tl.fromTo(
          statsGroupRef.current.children,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power2.out" },
          "-=0.4"
        );
      }

      // Right Column Entrance
      tl.fromTo(
        imageCompositionRef.current,
        { scale: 0.92, opacity: 0, y: 30 },
        { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
        "-=1.0"
      );

      // Counter Animations
      RESUME_DATA.personalInfo.stats.forEach((stat, i) => {
        const el = document.getElementById(`hero-counter-${i}`);
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.value,
          duration: 2.2,
          delay: 0.8 + i * 0.12,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.floor(obj.val) + stat.suffix;
          },
        });
      });
    }, sectionRef);

    // 3D Tilt & Parallax Mouse Physics (Fine Pointer Devices Only)
    const card = tiltCardRef.current;
    if (card && window.matchMedia("(pointer: fine)").matches) {
      const handleMouseMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        gsap.to(card, {
          rotateX,
          rotateY,
          duration: 0.4,
          ease: "power2.out",
          transformPerspective: 1000,
        });
      };

      const handleMouseLeave = () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.7,
          ease: "power3.out",
        });
      };

      card.addEventListener("mousemove", handleMouseMove);
      card.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        card.removeEventListener("mousemove", handleMouseMove);
        card.removeEventListener("mouseleave", handleMouseLeave);
        ctx.revert();
      };
    }

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[88vh] flex flex-col justify-center py-12 sm:py-24 px-4 sm:px-10 lg:px-12 overflow-hidden"
    >
      {/* Hero-scoped background visual layer (absolute, behind content) */}
      <LuxuryBackground />

      <div className="max-w-[1240px] mx-auto w-full relative z-10">
        {/* CSS Grid Hero Layout: 55% Left (7 cols), 45% Right (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Executive Messaging */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 order-2 lg:order-1">
            
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-b from-white/[0.09] via-white/[0.04] to-white/[0.02] border border-white/[0.14] shadow-md shadow-black/20 backdrop-blur-xl hover:border-[#FFCD75]/30 transition-all">
              <Sparkles className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
              <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.18em] sm:tracking-[0.2em] text-[#FFCD75] uppercase">
                Business Entrepreneur & Strategist
              </span>
            </div>

            {/* Main Luxury Heading with Clip-Mask Line Reveals */}
            <div className="space-y-4 sm:space-y-6">
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-[-0.035em] text-white leading-[1.12]">
                <span className="clip-mask block">
                  <span ref={line1Ref} className="block">
                    Scaling enterprises through
                  </span>
                </span>
                <span className="clip-mask block">
                  <span ref={line2Ref} className="block text-[#FFCD75] underline decoration-[#FFCD75]/40 decoration-4 underline-offset-8">
                    strategic vision
                  </span>
                </span>
                <span className="clip-mask block">
                  <span ref={line3Ref} className="block">
                    , data intelligence & execution.
                  </span>
                </span>
              </h1>

              {/* Executive Subtext */}
              <p
                ref={subtextRef}
                className="font-body text-sm sm:text-lg text-zinc-400 max-w-[620px] leading-[1.8]"
              >
                Architecting high-growth commercial frameworks, quantitative research models, and cross-border strategic alliances for international market expansion.
              </p>
            </div>

            {/* CTA Buttons */}
            <div ref={ctaGroupRef} className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a href="#projects" data-cursor="PROJECTS" className="btn-accent py-3.5 px-6 sm:px-7 min-h-[44px]">
                <span>Explore Case Studies</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button onClick={onOpenResume} data-cursor="DOSSIER" className="btn-secondary py-3.5 px-6 sm:px-7 min-h-[44px] bg-gradient-to-b from-white/[0.09] via-white/[0.04] to-white/[0.02] border border-white/[0.14] backdrop-blur-xl hover:border-[#FFCD75]/50 shadow-md">
                <Download className="w-4 h-4 text-[#FFCD75]" />
                <span>Executive Dossier</span>
              </button>
            </div>

            {/* Stat Counters Grid */}
            <div
              ref={statsGroupRef}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-white/10"
            >
              {RESUME_DATA.personalInfo.stats.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <span
                    id={`hero-counter-${i}`}
                    className="number-display text-2xl sm:text-4xl lg:text-[2.6rem] text-white"
                  >
                    0{stat.suffix}
                  </span>
                  <span className="font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.15em] sm:tracking-[0.18em] text-zinc-500 uppercase block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Integrated Profile Composition */}
          <div
            ref={imageCompositionRef}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[440px] aspect-[4/5] perspective-container">
              {/* Soft Gradient Backdrop Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#FFCD75]/10 via-[#EABF6A]/5 to-transparent blur-2xl transform scale-105" />

              {/* Main Image Frame with 3D Tilt */}
              <div
                ref={tiltCardRef}
                className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-white/[0.14] bg-zinc-950/40 backdrop-blur-sm group cursor-pointer transition-all duration-500 hover:border-[#FFCD75]/30 hover:shadow-[#FFCD75]/10 glass-sheen"
                style={{ transformStyle: "preserve-3d" }}
              >
                <Image
                  src={RESUME_DATA.personalInfo.profileImage || "/profile.jpg"}
                  alt={RESUME_DATA.personalInfo.name}
                  fill
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  priority
                />

                {/* Glass Light Reflection Sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-white/10 opacity-80 pointer-events-none" />

                {/* Glass Availability Badge */}
                <div className="absolute top-3 left-3 sm:top-5 sm:left-5 flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-b from-zinc-950/80 via-zinc-950/65 to-zinc-950/50 backdrop-blur-xl shadow-lg border border-white/[0.14] max-w-[calc(100%-24px)]">
                  <span className="relative flex h-2 sm:h-2.5 w-2 sm:w-2.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex rounded-full h-2 sm:h-2.5 w-2 sm:w-2.5 bg-emerald-500" />
                  </span>
                  <span className="font-mono text-[9.5px] sm:text-[11px] font-bold text-white tracking-wide uppercase truncate">
                    Available for Strategic Advisory
                  </span>
                </div>

                {/* Bottom Floating Identity Pill */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-b from-zinc-950/85 via-zinc-950/70 to-zinc-950/55 backdrop-blur-xl shadow-xl border border-white/[0.14] flex items-center justify-between">
                  <div>
                    <h3 className="font-heading font-extrabold text-xs sm:text-sm text-white">
                      {RESUME_DATA.personalInfo.name}
                    </h3>
                    <p className="font-mono text-[9px] sm:text-[10px] text-[#FFCD75] font-bold tracking-wider uppercase">
                      Edinburgh Napier Alumnus
                    </p>
                  </div>
                  <div className="w-7 sm:w-8 h-7 sm:h-8 rounded-full bg-[#FFCD75] text-zinc-950 flex items-center justify-center font-heading font-bold text-[10px] sm:text-xs shadow-sm shrink-0">
                    AJ
                  </div>
                </div>
              </div>

              {/* Floating Element 1: Rotating Circular SVG Text Badge */}
              <div className="absolute -top-6 -right-6 w-28 h-28 pointer-events-none z-20 hidden sm:block">
                <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
                  <defs>
                    <path id="heroCirclePath" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                  </defs>
                  <text className="fill-[#FFCD75] font-mono text-[8.5px] font-bold tracking-[0.24em] uppercase">
                    <textPath href="#heroCirclePath">
                      • STRATEGY • ANALYTICS • GROWTH • VISION •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 m-auto w-10 h-10 rounded-xl bg-gradient-to-b from-[#FFCD75] to-[#EABF6A] flex items-center justify-center font-heading font-bold text-zinc-950 text-xs shadow-lg shadow-[#FFCD75]/20">
                  AJ
                </div>
              </div>

              {/* Floating Element 2: Leadership Badge */}
              <div className="absolute -bottom-4 -left-6 px-4 py-2.5 rounded-2xl bg-gradient-to-b from-zinc-900/90 via-zinc-900/75 to-zinc-950/60 backdrop-blur-xl text-white shadow-2xl flex items-center gap-3 border border-white/[0.14] pointer-events-none z-20 hidden sm:flex">
                <Award className="w-4 h-4 text-[#FFCD75] shrink-0" />
                <div>
                  <span className="font-heading font-bold text-xs block">14+ Years</span>
                  <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block">
                    Leadership
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
