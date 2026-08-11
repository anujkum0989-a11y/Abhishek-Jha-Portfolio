"use client";

import React from "react";
import Image from "next/image";
import { GalleryItem } from "@/data/resumeData";
import { X } from "lucide-react";

export default function GalleryLightboxModal({
  item,
  onClose,
}: {
  item: GalleryItem | null;
  onClose: () => void;
}) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 lg:p-10 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/90 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="relative w-full max-w-4xl bg-[#0C0C0F] rounded-3xl overflow-hidden z-10 p-4 sm:p-6 flex flex-col space-y-4 border border-white/10 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFCD75]">
            {item.category}
          </span>
          <button
            onClick={onClose}
            aria-label="Close photo preview"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-center shrink-0 min-w-[44px] min-h-[44px]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative w-full aspect-[16/10] sm:aspect-video rounded-2xl overflow-hidden bg-black">
          <Image src={item.image} alt={item.title} fill className="object-contain" />
        </div>

        <div className="p-2">
          <h3 className="font-heading text-base sm:text-lg font-bold text-white">{item.title}</h3>
          <p className="text-xs text-zinc-400 mt-1">{item.caption}</p>
        </div>
      </div>
    </div>
  );
}
