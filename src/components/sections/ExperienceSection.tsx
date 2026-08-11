"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA } from "@/data/resumeData";
import { Building2, Calendar, MapPin, CheckCircle2, Sparkles } from "lucide-react";

export default function ExperienceSection() {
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

      // Scroll-Driven Progressive Timeline Fill (Scrubbed across scroll)
      gsap.fromTo(
        ".timeline-progress-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-container",
            start: "top 75%",
            end: "bottom 80%",
            scrub: 0.8,
          },
        }
      );

      // Experience Cards & Nodes Entrance
      gsap.utils.toArray<HTMLElement>(".exp-anim").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            delay: i * 0.08,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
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
      id="experience"
      className="relative py-28 sm:py-36 px-6 sm:px-10 border-b border-white/10 overflow-hidden"
    >
      {/* Background Atmosphere: Blueprint Grid & Moving Ambient Radial Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-35">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 205, 117, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 205, 117, 0.03) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          className="absolute top-1/3 right-10 w-[650px] h-[650px] rounded-full animate-mesh-slow-2 pointer-events-none opacity-45"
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
            <span className="section-eyebrow">Career Timeline</span>
          </div>

          <h2 className="section-title">
            <span className="clip-mask block">
              <span ref={titleLine1Ref} className="block text-white">
                Commercial Leadership &
              </span>
            </span>
            <span className="clip-mask block">
              <span ref={titleLine2Ref} className="block text-[#FFCD75]">
                Executive History.
              </span>
            </span>
          </h2>
        </div>

        {/* Timeline Container */}
        <div className="timeline-container relative pl-6 sm:pl-10 ml-1 sm:ml-2">
          {/* Vertical Progress Line Track */}
          <div className="absolute left-0 top-3 bottom-3 w-0.5 bg-white/10">
            {/* Scroll-Illuminated Progress Fill */}
            <div className="timeline-progress-fill w-full h-full bg-gradient-to-b from-[#EABF6A] via-[#FFCD75] to-[#FFE0A3] origin-top shadow-glow" />
          </div>

          <div className="space-y-8 sm:space-y-10">
            {RESUME_DATA.experience.map((exp) => (
              <div key={exp.id} className="exp-anim relative group">
                {/* Illuminated Timeline Node */}
                <div className="absolute -left-[29px] sm:-left-[45px] top-6 flex items-center justify-center">
                  {/* Pulse Ring for Current / Active Role */}
                  {exp.isCurrent && (
                    <span className="absolute inline-flex h-6 w-6 rounded-full bg-[#FFCD75]/40 animate-ping" />
                  )}
                  <div
                    className="relative w-4 h-4 rounded-full border-4 border-zinc-950 transition-all duration-500 group-hover:scale-125"
                    style={{
                      backgroundColor: exp.isCurrent ? "var(--accent-primary)" : "#71717A",
                      boxShadow: exp.isCurrent
                        ? "0 0 18px rgba(255, 205, 117, 0.7), 0 0 4px rgba(255, 205, 117, 0.9)"
                        : "0 0 8px rgba(0, 0, 0, 0.5)",
                    }}
                  />
                </div>

                {/* Executive Profile Card */}
                <div className="premium-card p-4 sm:p-8 space-y-4 sm:space-y-5 glass-sheen">
                  {/* Header Details */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <Building2 className="w-4 h-4 text-[#FFCD75] shrink-0" />
                        <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white group-hover:text-[#FFCD75] transition-colors">
                          {exp.company}
                        </h3>
                        {exp.isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold tracking-wider uppercase bg-[#FFCD75]/10 text-[#FFCD75] border border-[#FFCD75]/30 shadow-xs">
                            Current Active
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-[11px] sm:text-[12px] font-bold text-[#FFCD75] uppercase tracking-wider">
                        {exp.role}
                      </p>
                    </div>

                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-4 font-mono text-[11px] font-semibold text-zinc-400 shrink-0">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#FFCD75]" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#FFCD75]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="font-body text-sm text-zinc-400 leading-[1.8]">
                    {exp.description}
                  </p>

                  {/* Executive Deliverables & Milestones */}
                  <div className="space-y-2.5 pt-3 border-t border-white/10">
                    <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-[0.18em] block">
                      Executive Deliverables & Milestones
                    </span>
                    <div className="space-y-2">
                      {exp.highlights.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 text-[13px] text-zinc-300 leading-snug group/item transition-transform duration-300 hover:translate-x-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FFCD75] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Glass Tech Skill Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.skillsUsed.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-lg font-mono text-[10px] font-bold text-zinc-300 bg-white/5 border border-white/10 shadow-xs hover:border-[#FFCD75]/40 hover:text-[#FFCD75] hover:bg-white/10 transition-all duration-300 uppercase tracking-wider"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
