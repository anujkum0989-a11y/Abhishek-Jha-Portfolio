"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA } from "@/data/resumeData";
import { TrendingUp, Kanban, BarChart3, Handshake, Megaphone, CheckCircle2, ChevronDown, Sparkles } from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  TrendingUp,
  Kanban,
  BarChart3,
  Handshake,
  Megaphone,
};

export default function ServicesSection() {
  const [activeId, setActiveId] = useState("srv-1");
  const sectionRef = useRef<HTMLElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Header Clip-Mask Reveal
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

      // Staggered Cards Reveal
      gsap.utils.toArray<HTMLElement>(".service-anim").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            delay: i * 0.08,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-28 sm:py-36 px-6 sm:px-10 border-b border-white/10 overflow-hidden"
    >
      {/* Background Atmosphere: Subtle Blueprint Grid & Moving Radial Lighting */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 205, 117, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 205, 117, 0.03) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] rounded-full animate-mesh-slow-1 pointer-events-none opacity-50"
          style={{
            background: "radial-gradient(circle, rgba(255, 205, 117, 0.05) 0%, rgba(9, 9, 11, 0) 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="max-w-[1240px] mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-xs mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
            <span className="section-eyebrow">Strategic Advisory</span>
          </div>

          <h2 className="section-title">
            <span className="clip-mask block">
              <span ref={titleLine1Ref} className="block text-white">
                Executive Capabilities &
              </span>
            </span>
            <span className="clip-mask block">
              <span ref={titleLine2Ref} className="block text-[#FFCD75]">
                Commercial Solutions.
              </span>
            </span>
          </h2>

          <p className="section-desc">
            Delivering high-precision project frameworks, quantitative analytics tools, and market expansion strategies for growth enterprises.
          </p>
        </div>

        {/* Services Accordion List */}
        <div className="space-y-4">
          {RESUME_DATA.services.map((service) => {
            const isActive = activeId === service.id;
            const IconComponent = ICON_MAP[service.icon] || TrendingUp;

            return (
              <div
                key={service.id}
                onClick={() => setActiveId(service.id)}
                data-cursor="EXPAND"
                className="service-anim group relative rounded-2xl border transition-all duration-500 overflow-hidden cursor-pointer glass-sheen"
                style={{
                  backgroundColor: isActive
                    ? "rgba(255, 255, 255, 0.05)"
                    : "rgba(255, 255, 255, 0.025)",
                  borderColor: isActive
                    ? "rgba(255, 205, 117, 0.40)"
                    : "rgba(255, 255, 255, 0.08)",
                  boxShadow: isActive
                    ? "0 12px 40px -4px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
                    : "0 4px 20px -2px rgba(0, 0, 0, 0.3)",
                  backdropFilter: "blur(20px) saturate(180%)",
                }}
              >
                {/* Accordion Header Bar */}
                <div className="p-4 sm:p-7 flex items-center justify-between gap-3 sm:gap-4 relative z-10">
                  <div className="flex items-center gap-3 sm:gap-6">
                    {/* Oversized Number Label with Active Transition */}
                    <span
                      className="font-heading font-extrabold text-sm sm:text-base tracking-wider transition-colors duration-400 shrink-0"
                      style={{
                        color: isActive ? "var(--accent-primary)" : "var(--text-subtle)",
                      }}
                    >
                      {service.number}
                    </span>

                    <div>
                      <h3 className="font-heading font-extrabold text-base sm:text-xl text-white group-hover:text-[#FFCD75] transition-colors">
                        {service.title}
                      </h3>
                      <p className="font-mono text-[10px] sm:text-[11px] font-bold text-[#FFCD75] uppercase tracking-wider mt-0.5">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    {/* Active Icon Pill */}
                    <div
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-all duration-400 shadow-xs"
                      style={{
                        backgroundColor: isActive ? "var(--accent-primary)" : "rgba(255, 255, 255, 0.05)",
                        color: isActive ? "#09090B" : "var(--text-muted)",
                        boxShadow: isActive ? "0 4px 14px rgba(255, 205, 117, 0.3)" : "none",
                      }}
                    >
                      <IconComponent className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    </div>

                    {/* Chevron Icon with Micro-Bounce Rotation */}
                    <div
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border border-white/10 bg-white/5 text-zinc-400 transition-transform duration-500"
                      style={{
                        transform: isActive ? "rotate(180deg)" : "rotate(0deg)",
                        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                      }}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Expanded Content with Sequential Clip/Fade Reveal */}
                {isActive && (
                  <div className="px-4 sm:px-8 pb-6 sm:pb-8 pt-3 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 animate-fadeIn relative z-10">
                    <p className="lg:col-span-7 font-body text-sm text-zinc-400 leading-[1.8]">
                      {service.description}
                    </p>

                    {/* Deliverables Glass Panel */}
                    <div className="lg:col-span-5 p-5 rounded-xl bg-zinc-950/80 backdrop-blur-md border border-white/10 shadow-sm space-y-3 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#FFCD75]/5 blur-xl pointer-events-none" />

                      <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#FFCD75] uppercase block">
                        Core Deliverables
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 relative z-10">
                        {service.deliverables.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-[12px] font-medium text-zinc-300 transition-all duration-300"
                            style={{ animationDelay: `${idx * 0.06}s` }}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
