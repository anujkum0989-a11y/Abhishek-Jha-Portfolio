"use client";

import React from "react";
import { RESUME_DATA } from "@/data/resumeData";
import { X, Download, Printer, CheckCircle2, Briefcase, GraduationCap, Globe } from "lucide-react";

export default function ResumeModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    // Generate text/markdown resume blob for direct download
    const resumeText = `ABHISHEK JHA - BUSINESS ENTREPRENEUR
Email: ${RESUME_DATA.personalInfo.email}
Location: ${RESUME_DATA.personalInfo.location}

ABOUT ME:
${RESUME_DATA.personalInfo.bio}

WORK EXPERIENCE:
${RESUME_DATA.experience
  .map(
    (exp) =>
      `• ${exp.role} at ${exp.company} (${exp.period})\n  ${exp.description}\n  Key Achievements:\n  ${exp.highlights.map((h) => `   - ${h}`).join("\n")}`
  )
  .join("\n\n")}

EDUCATION:
${RESUME_DATA.education
  .map((edu) => `• ${edu.institution} - ${edu.field} (${edu.degree})\n  Location: ${edu.location}`)
  .join("\n")}

SKILLS:
${RESUME_DATA.skills.map((s) => `• ${s.name} (${s.level}%)`).join("\n")}

LANGUAGES:
${RESUME_DATA.languages.map((l) => `• ${l.name}: ${l.level}`).join("\n")}
`;

    const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Abhishek_Jha_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 lg:p-10 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#0C0C0F] text-white rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] sm:max-h-[90vh] flex flex-col border border-white/10">
        {/* Sticky Header Actions */}
        <div className="sticky top-0 bg-[#0C0C0F]/95 backdrop-blur-md px-5 sm:px-6 py-3.5 sm:py-4 border-b border-white/10 flex items-center justify-between z-20 gap-2">
          <div className="flex items-center space-x-2.5 sm:space-x-3 truncate">
            <div className="w-8 h-8 rounded-lg bg-[#FFCD75] flex items-center justify-center text-zinc-950 font-heading font-bold text-xs shrink-0">
              AJ.
            </div>
            <div className="truncate">
              <h2 className="font-heading font-bold text-sm sm:text-base text-white truncate">Curriculum Vitae</h2>
              <p className="text-[9.5px] sm:text-[10px] text-zinc-400 font-mono truncate">Abhishek Jha • Official Profile</p>
            </div>
          </div>

          <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
            <button
              onClick={handlePrint}
              aria-label="Print resume"
              className="p-2 sm:p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center space-x-1.5 text-xs font-semibold min-h-[40px]"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button
              onClick={handleDownloadPDF}
              className="py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl bg-[#FFCD75] hover:bg-[#F5D18A] text-zinc-950 text-[11px] sm:text-xs font-bold font-mono uppercase tracking-wider flex items-center space-x-1.5 sm:space-x-2 shadow-sm transition-all min-h-[40px]"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Download</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center shrink-0 min-w-[44px] min-h-[44px]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div className="p-5 sm:p-10 lg:p-12 overflow-y-auto space-y-8 sm:space-y-10 text-white print:p-0">
          {/* Header */}
          <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {RESUME_DATA.personalInfo.name}
              </h1>
              <p className="text-xs sm:text-sm font-bold text-[#FFCD75] uppercase tracking-widest font-mono">
                {RESUME_DATA.personalInfo.title}
              </p>
            </div>
            <div className="text-xs text-zinc-400 space-y-1 font-mono">
              <p>Email: {RESUME_DATA.personalInfo.email}</p>
              <p>Location: {RESUME_DATA.personalInfo.location}</p>
            </div>
          </div>

          {/* Executive Summary */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-widest font-mono text-[#FFCD75]">
              Executive Profile
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
              {RESUME_DATA.personalInfo.bio}
            </p>
          </div>

          {/* Work Experience */}
          <div className="space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-widest font-mono text-[#FFCD75] flex items-center space-x-2">
              <Briefcase className="w-4 h-4" />
              <span>Professional Experience</span>
            </h3>
            <div className="space-y-6">
              {RESUME_DATA.experience.map((exp) => (
                <div key={exp.id} className="space-y-2 border-l-2 border-[#FFCD75]/40 pl-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="font-heading font-bold text-sm sm:text-base text-white">
                      {exp.role} — <span className="text-[#FFCD75]">{exp.company}</span>
                    </h4>
                    <span className="text-xs font-mono font-semibold text-zinc-500">{exp.period}</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{exp.description}</p>
                  <ul className="space-y-1.5 pt-1">
                    {exp.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FFCD75] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest font-mono text-[#FFCD75] flex items-center space-x-2">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </h3>
            {RESUME_DATA.education.map((edu) => (
              <div key={edu.id} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="font-heading font-bold text-sm text-white">{edu.institution}</h4>
                <p className="text-xs font-semibold text-[#FFCD75]">{edu.field} ({edu.degree})</p>
                <p className="text-xs text-zinc-400 mt-1">{edu.description}</p>
              </div>
            ))}
          </div>

          {/* Skills & Languages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest font-mono text-[#FFCD75]">
                Core Competencies
              </h3>
              <div className="flex flex-wrap gap-2">
                {RESUME_DATA.skills.map((s) => (
                  <span
                    key={s.name}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-semibold"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest font-mono text-[#FFCD75] flex items-center space-x-1.5">
                <Globe className="w-4 h-4" />
                <span>Languages</span>
              </h3>
              <div className="space-y-2">
                {RESUME_DATA.languages.map((l) => (
                  <div key={l.name} className="flex items-center justify-between text-xs p-2 rounded-xl bg-white/5">
                    <span className="font-semibold text-white">{l.name}</span>
                    <span className="text-zinc-400 font-mono">{l.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
