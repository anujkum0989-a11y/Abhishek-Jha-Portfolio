"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Animate the progress line
      tl.to(lineRef.current, {
        scaleX: 1,
        duration: 2.2,
        ease: "power2.inOut",
      });

      // Animate counter from 0-100
      const counter = { val: 0 };
      tl.to(counter, {
        val: 100,
        duration: 2.2,
        ease: "power2.inOut",
        onUpdate: () => setCount(Math.floor(counter.val)),
      }, 0);

      // Reveal the name text
      tl.fromTo(wordsRef.current, {
        y: 40,
        opacity: 0,
      }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }, 0.3);

      // Exit animation
      tl.to(wordsRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.4,
        ease: "power3.in",
      }, "+=0.2");

      tl.to(counterRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.4,
        ease: "power3.in",
      }, "<");

      // Curtain wipe out
      tl.to(containerRef.current, {
        yPercent: -100,
        duration: 1,
        ease: "power4.inOut",
        onComplete: () => onCompleteRef.current(),
      }, "-=0.1");
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#09090B]"
    >
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }}
      />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center space-y-8">
        {/* Name reveal */}
        <div ref={wordsRef} className="overflow-hidden">
          <span className="font-heading text-sm tracking-[0.3em] uppercase text-white/50 font-medium">
            Abhishek Jha — Portfolio
          </span>
        </div>

        {/* Counter */}
        <span
          ref={counterRef}
          className="font-heading text-[8rem] sm:text-[10rem] font-extrabold leading-none tracking-tighter text-[#FFCD75] tabular-nums"
        >
          {count}
        </span>

        {/* Progress line */}
        <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            ref={lineRef}
            className="h-full rounded-full origin-left scale-x-0"
            style={{ background: "var(--accent-primary)" }}
          />
        </div>
      </div>
    </div>
  );
}
