"use client";

import React, { useState, useEffect } from "react";
import { Menu, Send } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Civil Society", href: "#civil-society" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onToggleMobileNav }: { onToggleMobileNav: () => void }) {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    setActiveSection(id);
    window.history.replaceState(null, "", href);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 200;

      for (const item of NAV_ITEMS) {
        const id = item.href.slice(1);
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 w-full transition-all duration-300"
      style={{
        background: isScrolled
          ? "linear-gradient(180deg, rgba(18, 18, 24, 0.75) 0%, rgba(9, 9, 11, 0.65) 100%)"
          : "transparent",
        backdropFilter: isScrolled ? "blur(24px) saturate(180%)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(24px) saturate(180%)" : "none",
        borderBottom: isScrolled ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid transparent",
        boxShadow: isScrolled ? "0 8px 32px rgba(0, 0, 0, 0.35)" : "none",
      }}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-10 lg:px-12 flex items-center justify-between h-20">
        {/* Brand Logo / Initials */}
        <a href="#hero" className="flex items-center gap-2.5 group min-h-[44px]" data-cursor="HOME">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-b from-white/[0.12] to-white/[0.04] border border-white/[0.15] backdrop-blur-md flex items-center justify-center font-heading font-bold text-[#FFCD75] text-xs group-hover:bg-[#FFCD75] group-hover:text-zinc-950 transition-all shadow-sm">
            AJ
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-sm text-white group-hover:text-[#FFCD75] transition-colors leading-tight">
              Abhishek Blessed Jha
            </span>
            <span className="font-mono text-[10px] text-zinc-400 font-semibold tracking-wide">
              Entrepreneur
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden xl:flex items-center gap-1 p-1.5 rounded-full bg-gradient-to-b from-white/[0.08] via-white/[0.04] to-white/[0.02] border border-white/[0.14] shadow-lg shadow-black/20 backdrop-blur-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                data-cursor={item.label}
                className="px-3 2xl:px-4 py-1.5 font-mono text-[11px] font-semibold rounded-full transition-all duration-300 whitespace-nowrap"
                style={{
                  backgroundColor: isActive ? "var(--accent-primary)" : "transparent",
                  color: isActive ? "#09090B" : "var(--text-muted)",
                  boxShadow: isActive ? "0 2px 10px rgba(255, 205, 117, 0.3)" : "none",
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA / Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            data-cursor="HIRE"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-950 bg-[#FFCD75] hover:bg-[#F5D18A] transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 min-h-[44px]"
          >
            <Send className="w-3.5 h-3.5" />
            Hire Me
          </a>

          <button
            onClick={onToggleMobileNav}
            className="xl:hidden w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-white bg-white/5 hover:bg-white/10 transition-colors shrink-0 min-w-[44px] min-h-[44px]"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
