'use client';

import React from 'react';
import { X, Play, ShieldCheck, User } from 'lucide-react';
import { VideoTestimonial } from '@/data/testimonials';

interface VideoModalProps {
  testimonial: VideoTestimonial | null;
  onClose: () => void;
}

export default function VideoModal({ testimonial, onClose }: VideoModalProps) {
  if (!testimonial) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-[#EAE2DB] shadow-elevated overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video / Player Container */}
        <div className="relative aspect-video bg-[#573011] flex items-center justify-center">
          <img
            src={testimonial.thumbnailUrl}
            alt={testimonial.patientName}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-white bg-gradient-to-t from-black/80 via-black/30 to-black/30">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center mb-3 shadow-lg hover:scale-105 transition-transform">
              <Play className="w-8 h-8 text-white fill-white translate-x-0.5" />
            </div>
            <span className="text-xs uppercase tracking-widest text-[#F5EDE6] font-semibold">
              Verified Video Story ({testimonial.duration})
            </span>
            <p className="text-sm font-medium mt-1 text-white/90">
              {testimonial.treatment}
            </p>
          </div>
        </div>

        {/* Story Transcript & Patient Details */}
        <div className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE2DB] pb-4">
            <div>
              <h4 className="font-heading text-lg font-bold text-[#573011]">
                {testimonial.patientName}
              </h4>
              <p className="text-xs text-[#747B76]">
                Supervised by {testimonial.doctorInCharge}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EDE6] text-xs font-semibold text-[#573011]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Patient Review
            </span>
          </div>

          <div className="space-y-2">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-[#747B76]">
              Patient Experience Transcript
            </h5>
            <p className="text-xs sm:text-sm text-[#343A36] leading-relaxed italic bg-[#F8F8F5] p-4 rounded-2xl border border-[#EAE2DB]">
              "{testimonial.fullQuote}"
            </p>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-[#573011] text-white text-xs font-semibold"
            >
              Close Story
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
