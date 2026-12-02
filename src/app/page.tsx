"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import MobileNav from "@/components/layout/MobileNav";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import CivilSocietySection from "@/components/sections/CivilSocietySection";
import EducationSection from "@/components/sections/EducationSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BlogsSection from "@/components/sections/BlogsSection";
import GallerySection from "@/components/sections/GallerySection";
import ResumeSection from "@/components/sections/ResumeSection";
import ContactSection from "@/components/sections/ContactSection";

import ProjectDetailModal from "@/components/modals/ProjectDetailModal";
import BlogDetailModal from "@/components/modals/BlogDetailModal";
import GalleryLightboxModal from "@/components/modals/GalleryLightboxModal";
import ResumeModal from "@/components/modals/ResumeModal";

import { Project, BlogPost, GalleryItem } from "@/data/resumeData";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <div className="relative min-h-screen text-slate-900 overflow-x-hidden selection:bg-indigo-600 selection:text-white">
      {/* Main Full-Width Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen w-full transition-all duration-300">
        {/* Sticky Top Navbar */}
        <Navbar onToggleMobileNav={() => setIsMobileNavOpen(true)} />

        {/* Core Sections */}
        <main className="flex-1 w-full">
          <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
          <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
          <ServicesSection />
          <ExperienceSection />
          <CivilSocietySection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <AchievementsSection />
          <TestimonialsSection />
          <BlogsSection onSelectBlog={setSelectedBlog} />
          <GallerySection onSelectGalleryItem={setSelectedGalleryItem} />
          <ResumeSection onOpenResumeModal={() => setIsResumeOpen(true)} />
          <ContactSection />
        </main>

        <Footer />
      </div>

      {/* Mobile Navigation Drawer */}
      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        onOpenResumeModal={() => setIsResumeOpen(true)}
      />

      {/* Interactive Modals */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <BlogDetailModal post={selectedBlog} onClose={() => setSelectedBlog(null)} />
      <GalleryLightboxModal item={selectedGalleryItem} onClose={() => setSelectedGalleryItem(null)} />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
