"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export default function LuxuryBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Mouse Parallax & Spotlight GSAP setup (Desktop only)
    if (!isCoarse && !isReducedMotion) {
      const spotlight = spotlightRef.current;
      const parallaxLayer = parallaxRef.current;

      const spotXTo = spotlight ? gsap.quickTo(spotlight, "x", { duration: 0.6, ease: "power2.out" }) : null;
      const spotYTo = spotlight ? gsap.quickTo(spotlight, "y", { duration: 0.6, ease: "power2.out" }) : null;

      const paraXTo = parallaxLayer ? gsap.quickTo(parallaxLayer, "x", { duration: 0.9, ease: "power2.out" }) : null;
      const paraYTo = parallaxLayer ? gsap.quickTo(parallaxLayer, "y", { duration: 0.9, ease: "power2.out" }) : null;

      const handleMouseMove = (e: MouseEvent) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        const windowW = window.innerWidth;
        const windowH = window.innerHeight;

        if (spotXTo && spotYTo) {
          // The spotlight is positioned within this container, so rebase the
          // viewport cursor coords into container space to keep it under the cursor.
          const rect = containerRef.current?.getBoundingClientRect();
          spotXTo(rect ? mouseX - rect.left : mouseX);
          spotYTo(rect ? mouseY - rect.top : mouseY);
        }

        if (paraXTo && paraYTo) {
          const offsetX = ((mouseX - windowW / 2) / (windowW / 2)) * 12;
          const offsetY = ((mouseY - windowH / 2) / (windowH / 2)) * 12;
          paraXTo(offsetX);
          paraYTo(offsetY);
        }
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  // 2. Interactive Canvas Floating Particles System
  useEffect(() => {
    if (typeof window === "undefined") return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Match the drawing buffer to the container (not the viewport) so particles
    // stay circular and keep their density now that this layer is Hero-scoped.
    const container = containerRef.current;
    const measure = () => ({
      w: container?.clientWidth || window.innerWidth,
      h: container?.clientHeight || window.innerHeight,
    });

    let animationFrameId: number;
    const initial = measure();
    let width = (canvas.width = initial.w);
    let height = (canvas.height = initial.h);

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particleCount = isCoarse || isReducedMotion ? 12 : 32;

    const colors = [
      "rgba(255, 255, 255, 0.38)",
      "rgba(255, 205, 117, 0.50)",
      "rgba(234, 191, 106, 0.42)",
      "rgba(255, 255, 255, 0.25)",
    ];

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25 - 0.1,
      size: Math.random() * 2 + 1,
      alpha: Math.random() * 0.5 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const handleResize = () => {
      if (!canvas) return;
      const next = measure();
      width = canvas.width = next.w;
      height = canvas.height = next.h;
    };

    // The Hero can change height without a window resize (font load, image
    // settle), which would leave the drawing buffer stale. Observe the container.
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
    if (resizeObserver && container) resizeObserver.observe(container);

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.save();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      resizeObserver?.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Layer 1: Deep Near-Black Base (#070708) */}
      <div className="absolute inset-0 bg-[#070708]" />

      {/* Layer 2: Parallax Atmospheric Mesh & Orbits */}
      <div ref={parallaxRef} className="absolute inset-0 pointer-events-none">
        {/* Soft Warm Gold Radial Spot Lighting */}
        <div
          className="absolute -top-[15%] -left-[10%] w-[800px] h-[800px] rounded-full opacity-60 animate-mesh-slow-1"
          style={{
            background: "radial-gradient(circle at 65% 20%, rgba(255, 205, 117, 0.13) 0%, rgba(7, 7, 8, 0) 70%)",
            filter: "blur(90px)",
          }}
        />

        <div
          className="absolute top-[25%] -right-[10%] w-[750px] h-[750px] rounded-full opacity-50 animate-mesh-slow-2"
          style={{
            background: "radial-gradient(circle at 30% 70%, rgba(255, 205, 117, 0.11) 0%, rgba(7, 7, 8, 0) 70%)",
            filter: "blur(85px)",
          }}
        />

        <div
          className="absolute -bottom-[15%] left-[20%] w-[700px] h-[700px] rounded-full opacity-55 animate-mesh-slow-3"
          style={{
            background: "radial-gradient(circle, rgba(234, 191, 106, 0.10) 0%, rgba(7, 7, 8, 0) 70%)",
            filter: "blur(80px)",
          }}
        />

        {/* Architectural Rings */}
        <div className="absolute top-[12%] left-[8%] w-[420px] h-[420px] rounded-full border border-white/[0.09] animate-spin-ultra-slow" />
        <div className="absolute top-[18%] left-[10%] w-[320px] h-[320px] rounded-full border border-[#FFCD75]/[0.10] animate-spin-ultra-slow-reverse" />
        <div className="absolute bottom-[22%] right-[8%] w-[520px] h-[520px] rounded-full border border-[#FFCD75]/[0.085] animate-spin-ultra-slow" />
      </div>

      {/* Layer 3: Interactive Canvas Floating Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Layer 4: Ultra-Fine Film Grain Noise Overlay */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Layer 5: Interactive Mouse Spotlight */}
      <div
        ref={spotlightRef}
        className="absolute top-0 left-0 w-[650px] h-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255, 205, 117, 0.10) 0%, transparent 70%)",
          filter: "blur(65px)",
        }}
      />
    </div>
  );
}
