"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA, CivilSocietyMetric, CreativeWorkDiscipline } from "@/data/resumeData";
import {
  HeartHandshake,
  Building2,
  Calendar,
  MapPin,
  Clock,
  CheckCircle2,
  Layers,
  Users,
  Megaphone,
  IndianRupee,
  Clapperboard,
  Theater,
  Drama,
  Sparkles,
} from "lucide-react";

const METRIC_ICON_MAP: Record<CivilSocietyMetric["icon"], React.ElementType> = {
  Layers,
  Users,
  HeartHandshake,
  MapPin,
  Megaphone,
  IndianRupee,
};

const DISCIPLINE_ICON_MAP: Record<CreativeWorkDiscipline["icon"], React.ElementType> = {
  Theater,
  Clapperboard,
  Drama,
  Megaphone,
};

export default function CivilSocietySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);

  const { eyebrow, intro, communityLeadership, creativeWork } = RESUME_DATA.civilSociety;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia(sectionRef);

    mm.add("(prefers-reduced-motion: reduce)", () => {
      const lines = [titleLine1Ref.current, titleLine2Ref.current].filter(Boolean);
      gsap.set(lines, { yPercent: 0, opacity: 1 });
      gsap.set([".cs-anim", ".cs-metric", ".cs-timeline-item"], {
        y: 0,
        scale: 1,
        opacity: 1,
      });
      gsap.set(".cs-timeline-fill", { scaleY: 1 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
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

      // Section Card & Subsection Entrances
      gsap.utils.toArray<HTMLElement>(".cs-anim").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            delay: Math.min(i * 0.06, 0.24),
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Staggered Metric Tiles Entrance
      const metrics = gsap.utils.toArray<HTMLElement>(".cs-metric");
      if (metrics.length > 0) {
        gsap.fromTo(
          metrics,
          { y: 24, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".cs-metrics-grid",
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Creative Continuity Timeline Progress Fill
      gsap.fromTo(
        ".cs-timeline-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".cs-timeline-container",
            start: "top 86%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".cs-timeline-item").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            delay: i * 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".cs-timeline-container",
              start: "top 86%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="civil-society"
      aria-labelledby="civil-society-heading"
      className="relative py-28 sm:py-36 px-6 sm:px-10 border-b border-white/10 overflow-hidden"
    >
      {/* Background Atmosphere: Blueprint Grid & Ambient Radial Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-35" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 205, 117, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 205, 117, 0.03) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          className="absolute top-1/4 left-10 w-[600px] h-[600px] rounded-full animate-mesh-slow-3 pointer-events-none opacity-45"
          style={{
            background: "radial-gradient(circle, rgba(255, 205, 117, 0.05) 0%, rgba(9, 9, 11, 0) 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-10 w-[550px] h-[550px] rounded-full animate-mesh-slow-1 pointer-events-none opacity-35"
          style={{
            background: "radial-gradient(circle, rgba(255, 205, 117, 0.045) 0%, rgba(9, 9, 11, 0) 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="max-w-[1240px] mx-auto space-y-14 relative z-10">
        {/* Section Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-xs mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" aria-hidden="true" />
            <span className="section-eyebrow">{eyebrow}</span>
          </div>

          <h2 id="civil-society-heading" className="section-title">
            <span className="clip-mask block">
              <span ref={titleLine1Ref} className="block text-white">
                Civil Society &amp;
              </span>
            </span>
            <span className="clip-mask block">
              <span ref={titleLine2Ref} className="block text-[#FFCD75]">
                Creative Work.
              </span>
            </span>
          </h2>

          <p className="cs-anim section-desc max-w-[680px]">{intro}</p>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            PART A: COMMUNITY LEADERSHIP & SOCIAL IMPACT
           ════════════════════════════════════════════════════════════════ */}
        <div className="space-y-5">
          {/* Subsection Divider Header */}
          <div className="cs-anim flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-lg bg-[#FFCD75]/10 border border-[#FFCD75]/30 font-mono text-[10px] font-bold tracking-[0.18em] text-[#FFCD75] uppercase shrink-0">
              01
            </span>
            <h3 className="font-heading font-bold text-sm sm:text-base tracking-wide text-white uppercase">
              {communityLeadership.heading}
            </h3>
            <div className="h-px flex-1 bg-white/10" aria-hidden="true" />
          </div>

          {/* Community Impact Card */}
          <article
            data-cursor="IMPACT"
            className="cs-anim premium-card p-5 sm:p-8 lg:p-10 space-y-8 relative overflow-hidden glass-sheen"
          >
            {/* Subtle Ambient Corner Glow */}
            <div
              className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#FFCD75]/5 pointer-events-none -mr-20 -mt-20 blur-2xl"
              aria-hidden="true"
            />

            {/* Organization & Position Identification Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-white/10 relative z-10">
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#FFCD75] flex items-center justify-center text-zinc-950 shadow-lg shadow-[#FFCD75]/20 shrink-0">
                  <HeartHandshake className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <Building2 className="w-4 h-4 text-[#FFCD75] shrink-0" aria-hidden="true" />
                    <h4 className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-tight">
                      {communityLeadership.organization}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2.5 flex-wrap pt-0.5">
                    <span className="font-mono text-[11px] sm:text-[13px] font-bold text-[#FFCD75] uppercase tracking-wider">
                      {communityLeadership.position}
                    </span>
                    <span className="text-zinc-600" aria-hidden="true">
                      •
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider bg-white/5 text-zinc-300 border border-white/15">
                      <Clock className="w-3 h-3 text-[#FFCD75]" aria-hidden="true" />
                      {communityLeadership.engagement}
                    </span>
                  </div>
                </div>
              </div>

              {/* Duration & Location Metadata Pills */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 font-mono text-[11px] font-semibold text-zinc-300">
                  <Calendar className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" aria-hidden="true" />
                  <span>{communityLeadership.period}</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 font-mono text-[11px] font-semibold text-zinc-300">
                  <MapPin className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" aria-hidden="true" />
                  <span>{communityLeadership.location}</span>
                </div>
              </div>
            </div>

            {/* Measurable Social Impact Metrics */}
            <div className="space-y-3 relative z-10">
              <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] block">
                Measurable Community Impact
              </span>

              <div className="cs-metrics-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {communityLeadership.metrics.map((metric) => {
                  const IconComponent = METRIC_ICON_MAP[metric.icon];
                  return (
                    <div
                      key={metric.label}
                      className="cs-metric group/metric p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#FFCD75]/40 hover:bg-white/[0.055] transition-all duration-300 flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <span className="number-display text-2xl sm:text-[1.85rem] text-white group-hover/metric:text-[#FFCD75] transition-colors block">
                          {metric.value}
                        </span>
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-zinc-400 block leading-snug">
                          {metric.label}
                        </span>
                      </div>

                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FFCD75] group-hover/metric:bg-[#FFCD75] group-hover/metric:text-zinc-950 transition-all duration-300 shrink-0">
                        <IconComponent className="w-4 h-4" aria-hidden="true" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Responsibilities & Achievements */}
            <div className="space-y-4 pt-5 border-t border-white/10 relative z-10">
              <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] block">
                Responsibilities &amp; Achievements
              </span>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5">
                {communityLeadership.responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[13.5px] text-zinc-300 leading-[1.65] transition-transform duration-300 hover:translate-x-1"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#FFCD75] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Programme Pillars Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-2 relative z-10">
              {communityLeadership.focusAreas.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1 rounded-lg font-mono text-[10px] font-bold text-zinc-300 bg-white/5 border border-white/10 hover:border-[#FFCD75]/40 hover:text-[#FFCD75] hover:bg-white/10 transition-all duration-300 uppercase tracking-wider"
                >
                  {area}
                </span>
              ))}
            </div>
          </article>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            PART B: FILM PRODUCTION, ACTING & THEATRE
           ════════════════════════════════════════════════════════════════ */}
        <div className="space-y-5">
          {/* Subsection Divider Header */}
          <div className="cs-anim flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-lg bg-[#FFCD75]/10 border border-[#FFCD75]/30 font-mono text-[10px] font-bold tracking-[0.18em] text-[#FFCD75] uppercase shrink-0">
              02
            </span>
            <h3 className="font-heading font-bold text-sm sm:text-base tracking-wide text-white uppercase">
              {creativeWork.heading}
            </h3>
            <div className="h-px flex-1 bg-white/10" aria-hidden="true" />
          </div>

          {/* Cinematic Creative-Work Card */}
          <article
            data-cursor="CREATIVE"
            className="cs-anim premium-card p-5 sm:p-8 lg:p-10 space-y-8 relative overflow-hidden glass-sheen"
          >
            {/* Subtle Stage Spotlight Glow & Editorial Frame Marks */}
            <div
              className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#FFCD75]/[0.05] pointer-events-none blur-3xl"
              aria-hidden="true"
            />
            <div
              className="hidden sm:block absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-[#FFCD75]/25 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="hidden sm:block absolute top-4 right-4 w-3.5 h-3.5 border-t border-r border-[#FFCD75]/25 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="hidden sm:block absolute bottom-4 left-4 w-3.5 h-3.5 border-b border-l border-[#FFCD75]/25 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="hidden sm:block absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-[#FFCD75]/25 pointer-events-none"
              aria-hidden="true"
            />

            {/* Header Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-white/10 relative z-10">
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/5 border border-[#FFCD75]/35 flex items-center justify-center text-[#FFCD75] shadow-lg shadow-black/30 shrink-0">
                  <Clapperboard className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
                </div>

                <div className="space-y-1 min-w-0">
                  <h4 className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-tight">
                    Film Production, Acting and Theatre
                  </h4>
                  <p className="font-mono text-[11px] sm:text-[13px] font-bold text-[#FFCD75] uppercase tracking-wider">
                    Social Activism • Actor &amp; Producer
                  </p>
                </div>
              </div>

              {/* Duration & Ongoing Status Pills */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 font-mono text-[11px] font-semibold text-zinc-300">
                  <Calendar className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" aria-hidden="true" />
                  <span>{creativeWork.period}</span>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FFCD75]/10 border border-[#FFCD75]/30 font-mono text-[10.5px] font-bold text-[#FFCD75] uppercase tracking-wider">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#FFCD75] opacity-75 animate-ping" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFCD75]" />
                  </span>
                  <span>{creativeWork.status}</span>
                </div>
              </div>
            </div>

            {/* Editorial Split: Contributions & Mediums (7 cols) + Continuity Timeline (5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              {/* Left Column: Contributions & Thematic Mediums */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] block">
                    Creative Practice &amp; Public Engagement
                  </span>

                  <ul className="space-y-3.5">
                    {creativeWork.contributions.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[13.5px] sm:text-sm text-zinc-300 leading-[1.75] transition-transform duration-300 hover:translate-x-1"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#FFCD75] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Thematic Creative Discipline Tiles */}
                <div className="space-y-3 pt-2">
                  <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] block">
                    Mediums &amp; Focus
                  </span>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {creativeWork.disciplines.map((item) => {
                      const IconComponent = DISCIPLINE_ICON_MAP[item.icon];
                      return (
                        <div
                          key={item.title}
                          className="group/disc p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#FFCD75]/40 hover:bg-white/[0.055] hover:-translate-y-0.5 transition-all duration-300 space-y-2.5"
                        >
                          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#FFCD75] group-hover/disc:bg-[#FFCD75] group-hover/disc:text-zinc-950 transition-all duration-300">
                            <IconComponent className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="space-y-0.5">
                            <p className="font-heading font-bold text-xs text-white leading-snug">
                              {item.title}
                            </p>
                            <p className="font-mono text-[9.5px] text-zinc-400 uppercase tracking-wider">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Refined Continuity Timeline (2017 – Present) */}
              <div className="lg:col-span-5">
                <div className="p-5 sm:p-6 rounded-2xl bg-zinc-950/75 border border-white/10 space-y-5 relative overflow-hidden">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                    <span className="font-mono text-[10px] font-bold text-[#FFCD75] uppercase tracking-[0.2em]">
                      Creative Trajectory
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-zinc-400">
                      2017 – Present
                    </span>
                  </div>

                  <div className="cs-timeline-container relative pl-6 ml-1.5">
                    {/* Vertical Track */}
                    <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-white/10" aria-hidden="true">
                      <div className="cs-timeline-fill w-full h-full bg-gradient-to-b from-zinc-500 via-[#EABF6A] to-[#FFCD75] origin-top" />
                    </div>

                    <div className="space-y-6">
                      {creativeWork.timeline.map((step) => (
                        <div key={step.period} className="cs-timeline-item relative group/node">
                          {/* Timeline Node */}
                          <div className="absolute -left-[29px] top-1.5 flex items-center justify-center">
                            {step.isOngoing && (
                              <span className="absolute inline-flex h-5 w-5 rounded-full bg-[#FFCD75]/35 animate-ping" />
                            )}
                            <div
                              className="relative w-3.5 h-3.5 rounded-full border-[3px] border-zinc-950 transition-transform duration-300 group-hover/node:scale-125"
                              style={{
                                backgroundColor: step.isOngoing ? "var(--accent-primary)" : "#71717A",
                                boxShadow: step.isOngoing
                                  ? "0 0 14px rgba(255, 205, 117, 0.7)"
                                  : "none",
                              }}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#FFCD75] block">
                              {step.period}
                            </span>
                            <h5 className="font-heading font-bold text-sm text-white leading-snug">
                              {step.title}
                            </h5>
                            <p className="font-body text-[12.5px] text-zinc-400 leading-[1.7]">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
