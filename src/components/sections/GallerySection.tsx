"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA, GalleryItem } from "@/data/resumeData";
import { Maximize2, Sparkles } from "lucide-react";

export default function GallerySection({
  onSelectGalleryItem,
}: {
  onSelectGalleryItem: (item: GalleryItem) => void;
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

      // Staggered Cards Reveal
      gsap.utils.toArray<HTMLElement>(".gallery-anim").forEach((el, i) => {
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
      id="gallery"
      className="relative py-28 sm:py-36 px-6 sm:px-10 border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-xs mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
            <span className="section-eyebrow">Advisory & Engagements</span>
          </div>

          <h2 className="section-title">
            <span className="clip-mask block">
              <span ref={titleLine1Ref} className="block text-white">
                Keynote Addresses &
              </span>
            </span>
            <span className="clip-mask block">
              <span ref={titleLine2Ref} className="block text-[#FFCD75]">
                Executive Symposia.
              </span>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {RESUME_DATA.gallery.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectGalleryItem(item)}
              data-cursor="EXPAND"
              className="gallery-anim group relative aspect-[16/11] rounded-2xl overflow-hidden cursor-pointer border border-white/10 shadow-md glass-sheen"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 text-white z-10 space-y-1.5">
                <span className="font-mono text-[10px] font-bold text-[#FFCD75] uppercase tracking-widest block">
                  {item.category}
                </span>
                <h3 className="font-heading font-extrabold text-lg text-white leading-snug group-hover:text-[#FFCD75] transition-colors">
                  {item.title}
                </h3>
                <p className="font-body text-[12px] text-white/70 line-clamp-1">{item.caption}</p>
              </div>

              {/* Zoom Icon Badge */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-zinc-950/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                <Maximize2 className="w-4 h-4 text-[#FFCD75]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
