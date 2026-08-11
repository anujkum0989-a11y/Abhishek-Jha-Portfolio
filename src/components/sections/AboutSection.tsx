"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Target, Lightbulb, GraduationCap, Download } from "lucide-react";

export default function AboutSection({ onOpenResume }: { onOpenResume?: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".about-anim").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            delay: i * 0.06,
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
      id="about"
      className="py-28 sm:py-36 px-6 sm:px-10 border-b border-white/10"
    >
      <div className="max-w-[1240px] mx-auto space-y-12">
        {/* Section Header */}
        <div className="about-anim space-y-3">
          <span className="section-eyebrow">Executive Background</span>
          <h2 className="section-title">
            Strategic Vision & <br className="hidden sm:block" />
            Operational Governance.
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Executive Copy - 7 cols */}
          <div className="lg:col-span-7 space-y-6">
            <p className="about-anim section-desc">
              Over 14 years of commercial leadership translating complex market dynamics into high-performance business frameworks, quantitative analytics, and scalable growth trajectories.
            </p>

            <p className="about-anim section-desc">
              Specialized in structuring cross-border commercial alliances, optimizing enterprise operations across UK and global markets, and designing custom research tools for executive decision-making.
            </p>

            {/* Core Capabilities */}
            <div className="about-anim grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                {
                  icon: Target,
                  title: "Project Architecture",
                  desc: "End-to-end framework planning, governance frameworks, and agile milestone execution.",
                },
                {
                  icon: Lightbulb,
                  title: "Quantitative Analytics",
                  desc: "Statistical modeling, performance research tools, and data-driven executive insights.",
                },
              ].map((item) => (
                <div key={item.title} className="premium-card p-6 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FFCD75]">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-white">{item.title}</h3>
                  <p className="font-body text-[13px] leading-[1.7] text-zinc-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Highlight Card - 5 cols */}
          <div className="about-anim lg:col-span-5">
            <div className="p-8 rounded-2xl bg-zinc-950/80 border border-white/10 text-white space-y-6 relative overflow-hidden shadow-2xl backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-[#FFCD75]/5 blur-2xl pointer-events-none" />

              <div className="w-11 h-11 rounded-xl bg-[#FFCD75] flex items-center justify-center text-zinc-950 shadow-md">
                <GraduationCap className="w-5 h-5" />
              </div>

              <div className="space-y-2">
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#FFCD75] uppercase">
                  Academic Foundation
                </span>
                <h3 className="font-heading text-xl font-bold leading-snug">
                  Edinburgh Napier University
                </h3>
                <p className="font-body text-[13px] leading-[1.7] text-zinc-400">
                  Degree in International Business specializing in global strategy, quantitative research design, and cross-border commercial dynamics.
                </p>
              </div>

              <div className="pt-2 border-t border-white/10">
                <button
                  onClick={onOpenResume}
                  data-cursor="DOSSIER"
                  className="w-full btn-accent py-3.5"
                >
                  <Download className="w-4 h-4" />
                  View Executive Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
