"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA } from "@/data/resumeData";
import { Trophy, Award, Star, ShieldCheck, Sparkles } from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = { Trophy, Award, Star };

export default function AchievementsSection() {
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

      // Staggered Cards Reveal
      gsap.utils.toArray<HTMLElement>(".achieve-anim").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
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
      id="achievements"
      className="relative py-28 sm:py-36 px-6 sm:px-10 border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-xs mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
            <span className="section-eyebrow">Recognition</span>
          </div>

          <h2 className="section-title">
            <span className="clip-mask block">
              <span ref={titleLine1Ref} className="block text-white">
                Distinction & Proven
              </span>
            </span>
            <span className="clip-mask block">
              <span ref={titleLine2Ref} className="block text-[#FFCD75]">
                Milestones.
              </span>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESUME_DATA.achievements.map((item) => {
            const IconComponent = ICON_MAP[item.badge] || Trophy;

            return (
              <div
                key={item.id}
                className="achieve-anim premium-card p-6 space-y-5 flex flex-col justify-between glass-sheen"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FFCD75] shadow-xs">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <div className="space-y-1">
                    <span className="font-mono text-[10px] font-bold text-[#FFCD75] uppercase tracking-widest block">
                      {item.year} • {item.organization}
                    </span>
                    <h3 className="font-heading font-extrabold text-base text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <p className="font-body text-[13px] text-zinc-400 leading-[1.7]">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-white/10 font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FFCD75]" />
                  <span>Verified Distinction</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
