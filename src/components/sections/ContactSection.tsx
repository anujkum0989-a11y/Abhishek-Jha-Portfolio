"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA } from "@/data/resumeData";
import confetti from "canvas-confetti";
import { Mail, MapPin, Send, CheckCircle2, Clock, Globe, Sparkles } from "lucide-react";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Strategic Advisory",
    budget: "£10k - £25k",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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

      // Cards Entrance Reveal
      gsap.utils.toArray<HTMLElement>(".contact-anim").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      confetti({ particleCount: 95, spread: 75, origin: { y: 0.6 } });

      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          name: "",
          email: "",
          subject: "Strategic Advisory",
          budget: "£10k - £25k",
          message: "",
        });
      }, 5000);
    }, 1200);
  };

  const fieldStyle: React.CSSProperties = {
    backgroundColor: "rgba(255, 255, 255, 0.04)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    color: "#FFFFFF",
    fontSize: "16px",
    fontFamily: "var(--font-body)",
    backdropFilter: "blur(12px)",
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-28 sm:py-36 px-6 sm:px-10 overflow-hidden"
    >
      {/* Studio Spotlight Atmosphere Background */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[750px] h-[750px] rounded-full animate-mesh-slow-1 pointer-events-none opacity-40"
          style={{
            background: "radial-gradient(circle, rgba(255, 205, 117, 0.05) 0%, rgba(9, 9, 11, 0) 70%)",
            filter: "blur(85px)",
          }}
        />
      </div>

      <div className="max-w-[1240px] mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-xs mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FFCD75] shrink-0" />
            <span className="section-eyebrow">Executive Inquiries</span>
          </div>

          <h2 className="section-title">
            <span className="clip-mask block">
              <span ref={titleLine1Ref} className="block text-white">
                Initiate Strategic
              </span>
            </span>
            <span className="clip-mask block">
              <span ref={titleLine2Ref} className="block text-[#FFCD75]">
                Advisory.
              </span>
            </span>
          </h2>

          <p className="section-desc">
            Directly available for board-level advisory, cross-border commercial development, and quantitative research tool architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form - 7 cols */}
          <div className="contact-anim lg:col-span-7 premium-card p-6 sm:p-8 space-y-6 glass-sheen">
            <h3 className="font-heading font-extrabold text-xl text-white">
              Transmit Direct Proposal
            </h3>

            {isSuccess ? (
              <div className="p-8 rounded-xl bg-white/5 border border-white/10 text-center space-y-3 shadow-xs">
                <div className="w-12 h-12 rounded-full bg-[#FFCD75] flex items-center justify-center mx-auto text-zinc-950 shadow-md">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-extrabold text-lg text-white">
                  Proposal Transmitted
                </h4>
                <p className="font-body text-[13px] text-zinc-400 leading-[1.7]">
                  Thank you. Abhishek will review your strategic objective and respond promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Eleanor Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFCD75]/20 focus:border-[#FFCD75] transition-all font-body shadow-xs"
                      style={fieldStyle}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFCD75]/20 focus:border-[#FFCD75] transition-all font-body shadow-xs"
                      style={fieldStyle}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
                      Advisory Domain
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFCD75]/20 focus:border-[#FFCD75] transition-all font-body shadow-xs bg-zinc-900 text-white"
                      style={fieldStyle}
                    >
                      <option className="bg-zinc-900 text-white">Strategic Board Advisory</option>
                      <option className="bg-zinc-900 text-white">Research Tool Architecture</option>
                      <option className="bg-zinc-900 text-white">Commercial Alliance</option>
                      <option className="bg-zinc-900 text-white">Executive Inquiry</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
                      Target Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFCD75]/20 focus:border-[#FFCD75] transition-all font-body shadow-xs bg-zinc-900 text-white"
                      style={fieldStyle}
                    >
                      <option className="bg-zinc-900 text-white">&lt; £10,000</option>
                      <option className="bg-zinc-900 text-white">£10k - £25k</option>
                      <option className="bg-zinc-900 text-white">£25k - £50k</option>
                      <option className="bg-zinc-900 text-white">£50,000+</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
                    Strategic Objective *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Outline your strategic objectives, requirements, or commercial timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFCD75]/20 focus:border-[#FFCD75] transition-all resize-none font-body shadow-xs"
                    style={fieldStyle}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-cursor="TRANSMIT"
                  className="w-full btn-accent py-4 min-h-[44px]"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? "Transmitting..." : "Transmit Proposal"}
                </button>
              </form>
            )}
          </div>

          {/* Details Sidebar - 5 cols */}
          <div className="contact-anim lg:col-span-5 space-y-6">
            <div className="p-8 rounded-2xl bg-zinc-950/80 border border-white/10 text-white space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-[#FFCD75]/5 blur-xl pointer-events-none" />

              <h3 className="font-heading font-extrabold text-xl text-white">Direct Executive Channel</h3>

              <div className="space-y-4 font-mono text-[12px]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#FFCD75] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase tracking-wider">Email</span>
                    <a
                      href={`mailto:${RESUME_DATA.personalInfo.email}`}
                      className="text-white hover:text-[#FFCD75] transition-colors font-bold"
                    >
                      {RESUME_DATA.personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FFCD75] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase tracking-wider">Base Location</span>
                    <span className="text-white font-bold">Edinburgh, UK & Global</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#FFCD75] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase tracking-wider">Status</span>
                    <span className="text-[#FFCD75] font-bold">Open for Q3/Q4 Strategic Advisory</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2 shadow-xs">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#FFCD75]" />
                <span className="font-mono text-[10px] font-bold text-[#FFCD75] uppercase tracking-widest">
                  International Capability
                </span>
              </div>
              <p className="font-body text-[13px] text-zinc-400 leading-[1.7]">
                Proven operational adaptability across European, Asian, and UK market dynamics with multi-lingual fluency.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
