"use client";

import React from "react";
import Image from "next/image";
import { Project } from "@/data/resumeData";
import { X, ExternalLink, Github, CheckCircle2, TrendingUp } from "lucide-react";

export default function ProjectDetailModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 lg:p-10 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#0C0C0F] text-white rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] sm:max-h-[90vh] flex flex-col border border-white/10">
        {/* Modal Header */}
        <div className="sticky top-0 bg-[#0C0C0F]/95 backdrop-blur-md px-5 sm:px-6 py-3.5 sm:py-4 border-b border-white/10 flex items-center justify-between z-20">
          <div className="max-w-[calc(100%-50px)]">
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider font-mono text-[#FFCD75]">
              {project.category} Case Study
            </span>
            <h2 className="font-heading font-bold text-base sm:text-xl text-white truncate">
              {project.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close case study"
            className="w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center shrink-0 min-w-[44px] min-h-[44px]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 lg:p-10 overflow-y-auto space-y-6 sm:space-y-8 text-white">
          {/* Main Hero Image */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-sm bg-zinc-900">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Quick Meta Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 text-xs">
            <div>
              <span className="text-zinc-500 font-mono block text-[10px]">Client</span>
              <span className="font-semibold text-white">{project.client}</span>
            </div>
            <div>
              <span className="text-zinc-500 font-mono block text-[10px]">Role</span>
              <span className="font-semibold text-white">{project.role}</span>
            </div>
            <div>
              <span className="text-zinc-500 font-mono block text-[10px]">Year</span>
              <span className="font-semibold text-white">{project.year}</span>
            </div>
            <div>
              <span className="text-zinc-500 font-mono block text-[10px]">Category</span>
              <span className="font-semibold text-[#FFCD75]">{project.category}</span>
            </div>
          </div>

          {/* Overview */}
          <div className="space-y-2.5">
            <h3 className="font-heading text-base sm:text-lg font-bold text-white">Project Overview</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{project.overview}</p>
          </div>

          {/* Measurable Impact Metrics */}
          <div className="space-y-3.5">
            <h3 className="font-heading text-base sm:text-lg font-bold text-white flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-[#FFCD75] shrink-0" />
              <span>Measurable Business Impact</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {project.impact.map((imp, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-2xl bg-[#FFCD75]/10 border border-[#FFCD75]/30 flex flex-col justify-center space-y-1"
                >
                  <span className="font-heading text-2xl sm:text-3xl font-extrabold text-[#FFCD75]">{imp.metric}</span>
                  <span className="text-xs font-medium text-zinc-300">{imp.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="space-y-3.5">
            <h3 className="font-heading text-base sm:text-lg font-bold text-white">Key Features & Deliverables</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat, idx) => (
                <div key={idx} className="flex items-start space-x-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#FFCD75] shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-zinc-300 leading-normal">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <h4 className="font-heading font-bold text-sm text-white">Strategic Challenges</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">{project.challenges}</p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FFCD75]/10 border border-[#FFCD75]/30 space-y-2">
              <h4 className="font-heading font-bold text-sm text-[#FFCD75]">Executed Solution</h4>
              <p className="text-xs text-zinc-300 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {/* Tech & Tool Stack */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500">
              Tech & Analytics Tools Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-zinc-300 text-xs font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Gallery Carousel Grid if present */}
          {project.galleryImages && project.galleryImages.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-heading text-lg font-bold text-white">Project Gallery</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {project.galleryImages.map((img, idx) => (
                  <div key={idx} className="relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-sm">
                    <Image src={img} alt={`${project.title} screenshot ${idx}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-6 border-t border-white/10">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-5 sm:px-6 rounded-xl bg-[#FFCD75] hover:bg-[#F5D18A] text-zinc-950 text-xs font-bold font-mono uppercase tracking-wider flex items-center space-x-2 shadow-sm transition-all min-h-[44px]"
              >
                <ExternalLink className="w-4 h-4" />
                <span>View Live Demonstration</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-5 sm:px-6 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold font-mono uppercase tracking-wider flex items-center space-x-2 shadow-sm transition-all min-h-[44px]"
              >
                <Github className="w-4 h-4" />
                <span>Documentation / Repository</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
