"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA } from "@/data/resumeData";
import { Quote, Star, Sparkles } from "lucide-react";

export default function TestimonialsSection() {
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
      gsap.utils.toArray<HTMLElement>(".testimonial-anim").forEach((el, i) => {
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
      id="testimonials"
      className="relative py-28 sm:py-36 px-6 sm:px-10 border-b border-white/10 overflow-hidden"
    >
      {/* Background Atmosphere: Soft Aurora Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div
          className="absolute bottom-10 left-1/3 w-[650px] h-[650px] rounded-full animate-mesh-slow-3 pointer-events-none opacity-40"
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
            <span className="section-eyebrow">Executive Endorsements</span>
          </div>

          <h2 className="section-title">
            <span className="clip-mask block">
              <span ref={titleLine1Ref} className="block text-white">
                Trusted by Commercial
              </span>
            </span>
            <span className="clip-mask block">
              <span ref={titleLine2Ref} className="block text-[#FFCD75]">
                Partners Worldwide.
              </span>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESUME_DATA.testimonials.map((item) => (
            <div
              key={item.id}
              className="testimonial-anim premium-card p-6 sm:p-7 space-y-6 flex flex-col justify-between glass-sheen"
            >
              <div className="space-y-4">
                <Quote className="w-7 h-7 text-[#FFCD75]/80" />
                <p className="font-body text-[13.5px] text-zinc-400 leading-[1.8] italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="flex items-center gap-1">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-[#FFCD75] text-[#FFCD75]" />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 shadow-xs shrink-0">
                  <Image src={item.avatar} alt={item.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-sm text-white">{item.name}</h4>
                  <p className="font-mono text-[10px] font-bold text-[#FFCD75] uppercase tracking-wider">
                    {item.title}, {item.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
