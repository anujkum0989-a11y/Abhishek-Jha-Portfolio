"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileText, ExternalLink, Sparkles } from "lucide-react";

export default function ResumeSection({
  onOpenResumeModal,
}: {
  onOpenResumeModal: () => void;
}) {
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

      // Card Entrance Reveal
      gsap.fromTo(
        ".resume-card-anim",
        { y: 36, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".resume-card-anim",
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="resume"
      className="relative py-28 sm:py-36 px-6 sm:px-10 border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-xs mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
            <span className="section-eyebrow">Curriculum Vitae</span>
          </div>

          <h2 className="section-title">
            <span className="clip-mask block">
              <span ref={titleLine1Ref} className="block text-white">
                Executive Summary &
              </span>
            </span>
            <span className="clip-mask block">
              <span ref={titleLine2Ref} className="block text-[#FFCD75]">
                Full Qualifications.
              </span>
            </span>
          </h2>
        </div>

        <div className="resume-card-anim">
          <div className="premium-card p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-8 bg-zinc-950/80 text-white relative overflow-hidden shadow-2xl glass-sheen">
            {/* Background Glow Orb */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#FFCD75]/5 blur-3xl pointer-events-none" />

            <div className="space-y-4 max-w-2xl relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-[#FFCD75] flex items-center justify-center text-zinc-950 shadow-lg shadow-[#FFCD75]/20">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                  Executive Dossier — Abhishek Jha
                </h3>
                <p className="font-body text-sm text-zinc-400 leading-[1.8]">
                  Access full breakdown of commercial leadership milestones, quantitative research achievements, academic qualifications, and strategic project deliverables.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 relative z-10">
              <button
                onClick={onOpenResumeModal}
                data-cursor="DOSSIER"
                className="btn-accent py-4 px-8 shadow-[#FFCD75]/20"
              >
                <ExternalLink className="w-4 h-4" />
                Launch Interactive CV
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
