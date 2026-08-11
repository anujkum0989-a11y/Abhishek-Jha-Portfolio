"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  // Resolved after mount only, so the first client render matches the server render.
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  useEffect(() => {
    setIsCoarsePointer(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [data-cursor], [role='button'], input, textarea, select");

      if (interactive) {
        setIsHovered(true);
        const cursorText = interactive.getAttribute("data-cursor");
        if (cursorText) {
          setLabel(cursorText);
          setIsExpanded(true);
        } else {
          setLabel("");
          setIsExpanded(false);
        }
      } else {
        setIsHovered(false);
        setIsExpanded(false);
        setLabel("");
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible]);

  if (isCoarsePointer) {
    return null;
  }

  return (
    <>
      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[99999] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{
          width: isHovered ? 0 : 6,
          height: isHovered ? 0 : 6,
          borderRadius: "50%",
          backgroundColor: "var(--accent-primary)",
          opacity: isVisible ? 1 : 0,
        }}
      />

      {/* Outer Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[99998] pointer-events-none -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-300 ease-out"
        style={{
          width: isExpanded ? 90 : isHovered ? 52 : 36,
          height: isExpanded ? 90 : isHovered ? 52 : 36,
          borderRadius: "50%",
          border: isExpanded ? "none" : `1.5px solid ${isHovered ? "var(--accent-primary)" : "rgba(255, 255, 255, 0.25)"}`,
          backgroundColor: isExpanded ? "var(--accent-primary)" : isHovered ? "rgba(255, 205, 117, 0.12)" : "transparent",
          opacity: isVisible ? 1 : 0,
        }}
      >
        {label && (
          <span className="font-mono text-[9px] font-bold tracking-[0.16em] uppercase text-zinc-950 text-center px-1">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
