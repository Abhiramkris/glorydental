'use client';

import React, { useState } from 'react';
import { Star, Play, ShieldCheck, Quote, Calendar, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import VideoModal from '@/components/VideoModal';
import { 
  videoTestimonials, 
  textTestimonials, 
  GOOGLE_REVIEWS_URL, 
  VideoTestimonial 
} from '@/data/testimonials';
import { useBooking } from '@/components/AppShell';

export default function TestimonialsPage() {
  const { openBooking } = useBooking();
  const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-5">
        <SectionHeading
          title="Voices of Our Patients"
          subtitle="Real stories and Google Reviews from patients across Thiruvananthapuram."
        />
        <div className="flex justify-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-[#EAE2DB] shadow-subtle hover:shadow-card hover:border-[#573011] transition-all text-xs sm:text-sm font-bold text-[#573011]"
          >
            <span className="w-6 h-6 rounded-full bg-[#F5EDE6] flex items-center justify-center font-extrabold">G</span>
            <span>4.8 / 5.0 on Google • View & Leave a Review</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Video Testimonials Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Play className="w-5 h-5 text-[#573011]" />
          <h3 className="font-heading text-xl font-bold text-[#573011]">
            Video Patient Documentaries ({videoTestimonials.length} Stories)
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videoTestimonials.map((video) => (
            <div
              key={video.id}
              className="rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle overflow-hidden flex flex-col justify-between group hover:shadow-card transition-shadow"
            >
              <div
                onClick={() => setActiveVideo(video)}
                className="aspect-video relative overflow-hidden bg-[#573011] cursor-pointer"
              >
                <img
                  src={video.thumbnailUrl}
                  alt={video.patientName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 text-[#573011] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-[#573011] translate-x-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/75 text-white text-[11px] font-semibold">
                  {video.duration}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#573011] bg-[#F5EDE6] px-2.5 py-0.5 rounded-full">
                    {video.treatment}
                  </span>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#343A36] italic line-clamp-3 leading-relaxed">
                  "{video.quoteSnippet}"
                </p>

                <div className="pt-3 border-t border-[#EAE2DB] flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#573011] block">{video.patientName}</span>
                    <span className="text-[11px] text-[#747B76]">Consultant: {video.doctorInCharge}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="text-[#573011] font-semibold hover:underline"
                  >
                    Watch Story →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Written Reviews Section */}
      <div className="space-y-6 pt-6 border-t border-[#EAE2DB]">
        <div className="flex items-center gap-2">
          <Quote className="w-5 h-5 text-[#573011]" />
          <h3 className="font-heading text-xl font-bold text-[#573011]">
            Verified Written Reviews
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {textTestimonials.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#573011] bg-[#F5EDE6] px-2.5 py-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3" />
                    Verified
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#343A36] leading-relaxed italic">
                  "{review.review}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#EAE2DB] text-xs">
                <span className="font-bold text-[#573011] block">{review.patientName}</span>
                <div className="flex items-center justify-between text-[#747B76] text-[11px] mt-0.5">
                  <span>{review.treatment}</span>
                  <span>{review.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="rounded-3xl bg-[#573011] text-white p-8 sm:p-12 text-center space-y-4">
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
          Ready to Write Your Own Smile Story?
        </h3>
        <p className="text-xs sm:text-sm text-[#F5EDE6]/80 max-w-xl mx-auto leading-relaxed">
          Join thousands of patients who have restored their confidence and oral vitality through anxiety-free specialist dental care.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => openBooking()}
            className="px-8 py-3.5 rounded-full bg-white text-[#573011] hover:bg-[#F5EDE6] font-bold text-xs sm:text-sm shadow-elevated transition-transform hover:scale-105"
          >
            Book a Free Consultation
          </button>
        </div>
      </div>

      {/* Video Modal */}
      <VideoModal
        testimonial={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

    </div>
  );
}
