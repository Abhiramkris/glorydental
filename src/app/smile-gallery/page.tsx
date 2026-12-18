'use client';

import React, { useState } from 'react';
import { Sparkles, Filter, ArrowRight, CheckCircle2, Star, Eye } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { smileGalleryData, SmileDesignItem } from '@/data/smileGallery';
import { useBooking } from '@/components/AppShell';

export default function SmileGalleryPage() {
  const { openBooking } = useBooking();
  const [selectedStyle, setSelectedStyle] = useState('All');
  const [selectedTreatment, setSelectedTreatment] = useState('All');
  const [selectedPopularity, setSelectedPopularity] = useState('All');

  const styles = ['All', 'Natural', 'Hollywood White', 'Subtle Enhancement', 'Character-Preserving', 'Youthful'];
  const treatments = ['All', 'Veneers', 'Whitening', 'Composite Bonding', 'Aligners', 'Full Makeover'];
  const popularities = ['All', 'Trending', 'Most Viewed', 'Recently Added'];

  const filteredDesigns = smileGalleryData.filter((item) => {
    if (selectedStyle !== 'All' && item.style !== selectedStyle) return false;
    if (selectedTreatment !== 'All' && item.treatment !== selectedTreatment) return false;
    if (selectedPopularity !== 'All' && item.popularity !== selectedPopularity) return false;
    return true;
  });

  const trendingDesigns = smileGalleryData.filter((item) => item.popularity === 'Trending');

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <SectionHeading
          badge="Aesthetic Design Inspiration"
          title="Smile Design Inspiration"
          subtitle="Browse curated aesthetic smile profiles, finished ceramic restorations, and dental possibilities designed to complement unique facial geometry."
        />
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl border border-[#EAE2DB] p-6 shadow-subtle space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#573011]">
          <Filter className="w-4 h-4 text-[#573011]" />
          <span>Curate By Aesthetics & Style</span>
        </div>

        {/* Style Filter */}
        <div className="space-y-1.5">
          <span className="text-xs text-[#747B76] block">Smile Architecture Style:</span>
          <div className="flex flex-wrap gap-2">
            {styles.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setSelectedStyle(style)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedStyle === style
                    ? 'bg-[#573011] text-white shadow-subtle'
                    : 'bg-[#F8F8F5] text-[#343A36] border border-[#EAE2DB] hover:bg-[#F5EDE6]'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#EAE2DB]">
          <div>
            <span className="text-xs text-[#747B76] block mb-1">Clinical Treatment:</span>
            <div className="flex flex-wrap gap-2">
              {treatments.map((tr) => (
                <button
                  key={tr}
                  type="button"
                  onClick={() => setSelectedTreatment(tr)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    selectedTreatment === tr
                      ? 'bg-[#7A4820] text-white'
                      : 'bg-[#F8F8F5] text-[#343A36] border border-[#EAE2DB]'
                  }`}
                >
                  {tr}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs text-[#747B76] block mb-1">Popularity Filter:</span>
            <div className="flex flex-wrap gap-2">
              {popularities.map((pop) => (
                <button
                  key={pop}
                  type="button"
                  onClick={() => setSelectedPopularity(pop)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    selectedPopularity === pop
                      ? 'bg-[#7A4820] text-white'
                      : 'bg-[#F8F8F5] text-[#343A36] border border-[#EAE2DB]'
                  }`}
                >
                  {pop}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Trending Smile Designs Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#573011]" />
          <h3 className="font-heading text-xl font-bold text-[#573011]">
            Trending Smile Designs
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trendingDesigns.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle overflow-hidden flex flex-col justify-between hover:shadow-card hover:border-[#573011] transition-all group"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#F5EDE6] relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#573011]/90 backdrop-blur-sm text-white text-[11px] font-bold">
                    {item.style}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <span className="text-[11px] font-semibold text-[#573011] uppercase tracking-wider block">
                    {item.treatment}
                  </span>
                  <h4 className="font-heading text-base font-bold text-[#573011]">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#747B76] leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                  <div className="p-3 rounded-xl bg-[#F8F8F5] border border-[#EAE2DB] text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-[#747B76]">Ceramic Shade:</span>
                      <span className="font-bold text-[#573011]">{item.shade}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#747B76]">Ceramist / Specialist:</span>
                      <span className="font-medium text-[#573011]">{item.specialist}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() => openBooking(item.specialist, 'Smile Design Consultation')}
                  className="w-full py-2.5 rounded-full bg-[#573011] hover:bg-[#573011] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Consult This Design Style</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Smile Design Grid */}
      <div className="space-y-6 pt-6 border-t border-[#EAE2DB]">
        <h3 className="font-heading text-xl font-bold text-[#573011]">
          Curated Smile Gallery Grid ({filteredDesigns.length} Styles)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDesigns.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle overflow-hidden flex flex-col justify-between hover:shadow-card transition-shadow group"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#F5EDE6] relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-[#573011]/80 backdrop-blur-sm text-white text-[10px] font-semibold">
                    {item.style}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#573011]">
                    {item.treatment}
                  </span>
                  <h4 className="font-heading text-sm font-bold text-[#573011] line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#747B76] line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => openBooking(item.specialist, item.title)}
                  className="w-full py-2 rounded-full border border-[#573011] text-[#573011] hover:bg-[#F5EDE6] text-xs font-semibold transition-colors"
                >
                  Explore In-Mouth Mockup
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Want a Custom Smile Design? Reassurance Banner */}
      <div className="rounded-3xl bg-[#573011] text-white p-8 sm:p-12 text-center space-y-4">
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
          Want a Custom Smile Design?
        </h3>
        <p className="text-xs sm:text-sm text-[#F5EDE6]/80 max-w-xl mx-auto leading-relaxed">
          Through Digital Smile Design (DSD), we design your teeth based on facial measurements and let you "test drive" an aesthetic mock-up in your mouth before any preparation.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => openBooking(undefined, 'Digital Smile Design Consultation')}
            className="px-8 py-3.5 rounded-full bg-white text-[#573011] hover:bg-[#F5EDE6] font-bold text-xs sm:text-sm shadow-elevated transition-transform hover:scale-105"
          >
            Book a Smile Design Consultation
          </button>
        </div>
      </div>

    </div>
  );
}
