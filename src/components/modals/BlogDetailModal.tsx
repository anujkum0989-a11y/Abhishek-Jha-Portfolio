"use client";

import React from "react";
import Image from "next/image";
import { BlogPost } from "@/data/resumeData";
import { X, Calendar, Clock } from "lucide-react";

export default function BlogDetailModal({
  post,
  onClose,
}: {
  post: BlogPost | null;
  onClose: () => void;
}) {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 lg:p-10 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="relative w-full max-w-3xl bg-[#0C0C0F] text-white rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] sm:max-h-[90vh] flex flex-col border border-white/10">
        <div className="sticky top-0 bg-[#0C0C0F]/95 backdrop-blur-md px-5 sm:px-6 py-3.5 sm:py-4 border-b border-white/10 flex items-center justify-between z-20">
          <span className="text-xs font-bold uppercase tracking-wider font-mono text-[#FFCD75]">
            {post.category} Article
          </span>
          <button
            onClick={onClose}
            aria-label="Close article"
            className="w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center shrink-0 min-w-[44px] min-h-[44px]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 lg:p-10 overflow-y-auto space-y-5 sm:space-y-6 text-white">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-sm bg-zinc-900">
            <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
          </div>

          <div className="flex items-center space-x-4 text-xs text-zinc-400 font-mono">
            <div className="flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-[#FFCD75]" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-[#FFCD75]" />
              <span>{post.readTime}</span>
            </div>
          </div>

          <h2 className="font-heading font-bold text-xl sm:text-3xl text-white tracking-tight">
            {post.title}
          </h2>

          <p className="text-xs sm:text-sm font-medium text-zinc-300 leading-relaxed italic p-4 rounded-xl bg-white/5 border-l-4 border-[#FFCD75]">
            "{post.excerpt}"
          </p>

          <div className="prose prose-invert max-w-none text-xs sm:text-sm text-zinc-300 leading-relaxed space-y-4 pt-4 border-t border-white/10">
            <p>{post.content}</p>
            <p>
              Strategic research tools and data methodologies must continuously adapt to real-time market signals. When enterprise leaders systematically combine quantitative analytics with qualitative stakeholder feedback, they unlock sustained competitive advantage and long-term asset value.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
