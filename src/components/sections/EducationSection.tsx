"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA } from "@/data/resumeData";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";

export default function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Clip-Mask Heading Reveal
      const lines = [titleLine1Ref.current, titleLine2Ref.current].filter(Boolean);
      gsap.fromTo(
        lines,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.14,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Card Entrance Reveal
      gsap.fromTo(
        cardRef.current,
        { y: 36, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    // 3D Tilt Mouse Interaction (Fine Pointer Devices Only)
    const card = cardRef.current;
    if (card && window.matchMedia("(pointer: fine)").matches) {
      const handleMouseMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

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
      id="education"
      className="relative py-28 sm:py-36 px-6 sm:px-10 border-b border-white/10 overflow-hidden"
    >
      {/* Background Atmosphere: Soft Blueprint Grid & Radial Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 205, 117, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 205, 117, 0.03) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div
          className="absolute top-1/2 right-10 w-[550px] h-[550px] rounded-full animate-mesh-slow-3 pointer-events-none opacity-40"
          style={{
            background: "radial-gradient(circle, rgba(255, 205, 117, 0.05) 0%, rgba(9, 9, 11, 0) 70%)",
            filter: "blur(70px)",
          }}
        />
      </div>

      <div className="max-w-[1240px] mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-xs mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
            <span className="section-eyebrow">Academic Foundation</span>
          </div>

          <h2 className="section-title">
            <span className="clip-mask block">
              <span ref={titleLine1Ref} className="block text-white">
                International Commerce &
              </span>
            </span>
            <span className="clip-mask block">
              <span ref={titleLine2Ref} className="block text-[#FFCD75]">
                Trade Strategy.
              </span>
            </span>
          </h2>
        </div>

        {/* Prestigious University Card */}
        <div
          ref={cardRef}
          className="perspective-container"
        >
          <div className="premium-card p-5 sm:p-10 space-y-6 sm:space-y-8 relative overflow-hidden glass-sheen">
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#FFCD75]/5 pointer-events-none -mr-20 -mt-20 blur-2xl" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6 pb-6 border-b border-white/10 relative z-10">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#FFCD75] flex items-center justify-center text-zinc-950 shadow-lg shadow-[#FFCD75]/20 shrink-0">
                  <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                    Edinburgh Napier University
                  </h3>
                  <p className="font-mono text-[11px] sm:text-[13px] font-bold text-[#FFCD75] uppercase tracking-wider mt-0.5">
                    Bachelor of Science in International Business
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 font-mono text-[10px] sm:text-[11px] font-bold text-zinc-300 shadow-xs self-start sm:self-auto">
                <MapPin className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
                <span>Edinburgh, United Kingdom</span>
              </div>
            </div>

            <p className="font-body text-base text-zinc-400 leading-[1.8] max-w-3xl relative z-10">
              {RESUME_DATA.education[0].description}
            </p>

            {/* Academic Specializations */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 relative z-10">
              {[
                { label: "Strategic Domain", value: "Global Commercial & Trade Policy" },
                { label: "Quantitative Focus", value: "Statistical Modeling & Market Metrics" },
                { label: "Research Field", value: "Research Tool Architecture & UX" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-xs space-y-1 hover:border-[#FFCD75]/40 transition-all duration-300"
                >
                  <span className="font-mono text-[10px] font-bold text-[#FFCD75] uppercase tracking-widest block">
                    {item.label}
                  </span>
                  <p className="font-heading font-extrabold text-xs text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
