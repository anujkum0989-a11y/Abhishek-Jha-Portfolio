"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA, Project } from "@/data/resumeData";
import { ArrowUpRight, Eye, Sparkles } from "lucide-react";

export default function ProjectsSection({
  onSelectProject,
}: {
  onSelectProject: (project: Project) => void;
}) {
  const [filter, setFilter] = useState("All");
  const sectionRef = useRef<HTMLElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);

  const categories = ["All", "Strategic Growth", "Data & Analytics", "Operations", "Enterprise Transformation"];
  const filteredProjects =
    filter === "All"
      ? RESUME_DATA.projects
      : RESUME_DATA.projects.filter((p) => p.category === filter);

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

      // Staggered Projects Reveal
      gsap.utils.toArray<HTMLElement>(".project-anim").forEach((el, i) => {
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
      id="projects"
      className="relative py-28 sm:py-36 px-6 sm:px-10 border-b border-white/10 overflow-hidden"
    >
      {/* Background Atmosphere: Animated Mesh Gradient */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div
          className="absolute top-1/4 right-10 w-[700px] h-[700px] rounded-full animate-mesh-slow-1 pointer-events-none opacity-40"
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
            <span className="section-eyebrow">Case Studies</span>
          </div>

          <h2 className="section-title">
            <span className="clip-mask block">
              <span ref={titleLine1Ref} className="block text-white">
                Selected Strategic
              </span>
            </span>
            <span className="clip-mask block">
              <span ref={titleLine2Ref} className="block text-[#FFCD75]">
                Impact & Case Studies.
              </span>
            </span>
          </h2>

          <p className="section-desc">
            Executive case studies detailing quantitative outcomes, process frameworks, and cross-border commercial results.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="project-anim flex flex-wrap gap-2 max-w-full pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              data-cursor="FILTER"
              className="px-3.5 sm:px-4 py-2 rounded-full font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all duration-300 shrink-0 min-h-[38px]"
              style={{
                backgroundColor: filter === cat ? "var(--accent-primary)" : "rgba(255, 255, 255, 0.05)",
                color: filter === cat ? "#09090B" : "var(--text-muted)",
                border: filter === cat ? "1px solid var(--accent-primary)" : "1px solid rgba(255, 255, 255, 0.10)",
                boxShadow: filter === cat ? "0 4px 14px rgba(255, 205, 117, 0.3)" : "none",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              data-cursor="DOSSIER"
              className="project-anim group premium-card overflow-hidden cursor-pointer flex flex-col justify-between glass-sheen"
            >
              {/* Parallax Image Container */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-zinc-900">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Hover Reveal Overlay */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-5 py-2.5 rounded-full bg-[#FFCD75] text-zinc-950 font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-[#FFCD75]/20">
                    <Eye className="w-3.5 h-3.5" />
                    Read Case Study
                  </span>
                </div>

                {/* Glass Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-zinc-950/80 backdrop-blur-md border border-white/10 font-mono text-[10px] font-bold text-[#FFCD75] tracking-wider uppercase shadow-xs">
                  {project.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
                    <span>
                      {project.client} • {project.year}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#FFCD75] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <h3 className="font-heading font-extrabold text-xl text-white group-hover:text-[#FFCD75] transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="font-body text-[13px] text-zinc-400 leading-[1.7] line-clamp-2">
                    {project.tagline}
                  </p>
                </div>

                {/* Impact Badges */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                  {project.impact.map((metric, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-md bg-[#FFCD75]/10 border border-[#FFCD75]/30 text-[#FFCD75] font-mono text-[10px] font-bold tracking-wide"
                    >
                      {metric.metric} {metric.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
