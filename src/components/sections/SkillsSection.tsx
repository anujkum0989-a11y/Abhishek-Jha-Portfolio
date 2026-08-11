"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA } from "@/data/resumeData";
import { BarChart2, Globe, Sparkles } from "lucide-react";

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);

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

      // Staggered Skill Cards Reveal
      gsap.utils.toArray<HTMLElement>(".skill-anim").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            delay: i * 0.06,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Progress Bar Fills with Smooth GSAP Scaling
      gsap.utils.toArray<HTMLElement>(".skill-bar-inner").forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 92%",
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
      id="skills"
      className="relative py-28 sm:py-36 px-6 sm:px-10 border-b border-white/10 overflow-hidden"
    >
      {/* Background Atmosphere: Subtle Particles & Radial Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-35">
        <div
          className="absolute top-1/3 left-10 w-[600px] h-[600px] rounded-full animate-mesh-slow-4 pointer-events-none opacity-40"
          style={{
            background: "radial-gradient(circle, rgba(255, 205, 117, 0.05) 0%, rgba(9, 9, 11, 0) 70%)",
            filter: "blur(75px)",
          }}
        />
      </div>

      <div className="max-w-[1240px] mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-xs mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
            <span className="section-eyebrow">Professional Matrix</span>
          </div>

          <h2 className="section-title">
            <span className="clip-mask block">
              <span ref={titleLine1Ref} className="block text-white">
                Core Competencies &
              </span>
            </span>
            <span className="clip-mask block">
              <span ref={titleLine2Ref} className="block text-[#FFCD75]">
                Global Reach.
              </span>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Skills Evaluation Grid - 7 cols */}
          <div className="lg:col-span-7 space-y-4">
            <div className="skill-anim flex items-center gap-2 mb-4">
              <BarChart2 className="w-5 h-5 text-[#FFCD75]" />
              <h3 className="font-heading font-extrabold text-lg text-white">
                Quantitative & Strategic Skill Evaluation
              </h3>
            </div>

            <div className="space-y-4">
              {RESUME_DATA.skills.map((skill) => (
                <div key={skill.name} className="skill-anim premium-card p-5 space-y-3 glass-sheen">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-heading font-extrabold text-sm text-white">
                        {skill.name}
                      </h4>
                      <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                        {skill.category}
                      </span>
                    </div>
                    <span className="number-display text-base text-[#FFCD75]">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="skill-bar-inner h-full rounded-full bg-[#FFCD75] origin-left shadow-glow-sm"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>

                  <p className="font-body text-[12px] text-zinc-400 leading-[1.7]">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Multilingual Cards - 5 cols */}
          <div className="lg:col-span-5 space-y-6">
            <div className="skill-anim p-8 rounded-2xl bg-zinc-950/80 border border-white/10 text-white space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-[#FFCD75]/5 blur-xl pointer-events-none" />

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFCD75] flex items-center justify-center text-zinc-950 shadow-md">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-extrabold text-lg">Multilingual Proficiency</h3>
              </div>

              <div className="space-y-3">
                {RESUME_DATA.languages.map((lang) => (
                  <div key={lang.name} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-bold text-sm text-white">{lang.name}</span>
                      <span className="font-mono text-[11px] font-bold text-[#FFCD75]">
                        {lang.proficiency}%
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-white/50">{lang.level}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="skill-anim p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <span className="font-mono text-[10px] font-bold text-[#FFCD75] uppercase tracking-widest block">
                Methodological Governance
              </span>
              <p className="font-body text-[13px] text-zinc-400 leading-[1.7]">
                Combining quantitative research tool design with qualitative strategic alliance frameworks to maximize enterprise valuation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
