'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X, Expand } from 'lucide-react';

export interface GalleryPhoto {
  src: string;
  alt: string;
  category: 'Interior' | 'Team' | 'Posters';
  caption: string;
}

interface MasonryGalleryProps {
  photos: GalleryPhoto[];
  showFilters?: boolean;
  defaultExpanded?: boolean;
  collapsedHeightClass?: string;
}

export default function MasonryGallery({
  photos,
  showFilters = false,
  defaultExpanded = false,
  collapsedHeightClass = 'max-h-[540px] sm:max-h-[640px]',
}: MasonryGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Interior' | 'Team' | 'Posters'>('All');
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const filteredPhotos =
    selectedCategory === 'All'
      ? photos
      : photos.filter((p) => p.category === selectedCategory);

  const categories = Array.from(new Set(photos.map((p) => p.category)));

  return (
    <div className="space-y-6">
      {/* Optional Scrollable Filter Strip */}
      {showFilters && categories.length > 1 && (
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1.5 px-2 bg-[#FAF5F0] rounded-2xl border border-[#EAE2DB]">
            {(['All', ...categories] as const).map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setIsExpanded(false);
                  }}
                  className={`shrink-0 px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-300 spring-ease ${
                    isActive
                      ? 'bg-[#573011] text-white shadow-sm scale-[1.03]'
                      : 'text-[#343A36] hover:bg-white hover:text-[#573011]'
                  }`}
                >
                  {cat === 'All' ? `All (${photos.length})` : cat}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Pinterest Masonry Grid with Bottom-Up Light Blur & Expand Button */}
      <div className="relative">
        <div
          className={`transition-all duration-500 ${
            !isExpanded ? `${collapsedHeightClass} overflow-hidden` : ''
          }`}
        >
          <div className="columns-2 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredPhotos.map((photo, idx) => (
              <div
                key={`${photo.src}-${idx}`}
                onClick={() => setLightboxPhoto(photo)}
                className="break-inside-avoid rounded-2xl overflow-hidden bg-white border border-[#EAE2DB] shadow-subtle hover:shadow-card transition-all duration-300 spring-ease hover:-translate-y-1 cursor-pointer group relative"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="p-3 bg-white border-t border-[#EAE2DB]/70 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#573011] line-clamp-1">
                    {photo.caption}
                  </span>
                  <Expand className="w-3.5 h-3.5 text-[#747B76] group-hover:text-[#573011] shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Light Blur Below-to-Up Overlay + Expand Button */}
        {!isExpanded && filteredPhotos.length > 3 && (
          <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#F8F8F5] via-[#F8F8F5]/90 to-transparent backdrop-blur-[2px] flex items-end justify-center pb-4 z-10 pointer-events-none">
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="pointer-events-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#573011] hover:opacity-90 text-white text-xs sm:text-sm font-bold shadow-elevated transition-all duration-300 spring-ease hover:scale-105"
            >
              <span>Expand Gallery ({filteredPhotos.length} Photos)</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Collapse Button when Expanded */}
        {isExpanded && filteredPhotos.length > 3 && (
          <div className="pt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border border-[#573011] text-[#573011] hover:bg-[#F5EDE6] text-xs font-bold shadow-sm transition-all"
            >
              <span>Show Less</span>
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Preview Modal */}
      {lightboxPhoto && (
        <div
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-elevated border border-[#EAE2DB]"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#FAF5F0] flex items-center justify-center max-h-[80vh] overflow-hidden">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                className="max-h-[80vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 bg-white border-t border-[#EAE2DB] flex items-center justify-between gap-4">
              <p className="font-heading font-bold text-sm text-[#573011]">
                {lightboxPhoto.caption}
              </p>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F5EDE6] text-[#573011]">
                {lightboxPhoto.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
