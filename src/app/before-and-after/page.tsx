'use client';

import React, { useState } from 'react';
import Link from 'next/navigation';
import { ShieldCheck, Filter, ArrowRight, Calendar, Sparkles, CheckCircle2 } from 'lucide-react';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import SectionHeading from '@/components/SectionHeading';
import { beforeAfterCases, BeforeAfterCase } from '@/data/beforeAfterCases';
import { useBooking } from '@/components/AppShell';

export default function BeforeAfterGalleryPage() {
  const { openBooking } = useBooking();
  const [selectedTreatment, setSelectedTreatment] = useState('All');
  const [selectedAge, setSelectedAge] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');

  const treatments = ['All', 'Smile Makeover', 'Braces', 'Aligners', 'Implants', 'Whitening', 'Veneers', 'Gum Treatment'];
  const ageGroups = ['All', 'Children', 'Teens', 'Adults', 'Seniors'];
  const durations = ['All', 'Under 3 Months', '3–6 Months', '6–12 Months', '12+ Months'];

  const filteredCases = beforeAfterCases.filter((c) => {
    if (selectedTreatment !== 'All' && c.treatmentType !== selectedTreatment) return false;
    if (selectedAge !== 'All' && c.ageGroup !== selectedAge) return false;
    if (selectedDuration !== 'All' && c.duration !== selectedDuration) return false;
    return true;
  });

  const featuredCase = beforeAfterCases[0];

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <SectionHeading
          badge="Documented Transformations"
          title="Real Smiles, Real Results"
          subtitle="Ethical, consent-based, documented transformations. No filters, no photographic retouching, and zero artificial post-processing."
        />
      </div>

      {/* Featured Case Study Hero Slider */}
      <div className="rounded-3xl bg-white border border-[#E5EAE5] shadow-card p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#075638] bg-[#E7F0E9] px-3 py-1 rounded-full inline-block mb-3">
              Featured Case Transformation
            </span>
            <BeforeAfterSlider
              beforeImage={featuredCase.beforeImage}
              afterImage={featuredCase.afterImage}
              aspectRatio="aspect-[16/10]"
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#06452F] leading-snug">
              {featuredCase.title}
            </h3>
            
            <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
              {featuredCase.shortSummary}
            </p>

            <div className="p-4 rounded-2xl bg-[#F8F8F5] border border-[#E5EAE5] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#747B76]">Treatment Discipline:</span>
                <span className="font-bold text-[#06452F]">{featuredCase.treatmentType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#747B76]">Clinical Timeline:</span>
                <span className="font-bold text-[#06452F]">{featuredCase.durationText}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#747B76]">Lead Specialist:</span>
                <span className="font-bold text-[#075638]">{featuredCase.consultantName}</span>
              </div>
            </div>

            <p className="text-[11px] text-[#747B76] italic bg-[#E7F0E9]/50 p-3 rounded-xl border border-[#267653]/10">
              "{featuredCase.clinicalNotes}"
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => openBooking(featuredCase.consultantName, featuredCase.treatmentType)}
                className="w-full py-3 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs font-bold shadow-subtle transition-all"
              >
                Book Similar Transformation Review
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl border border-[#E5EAE5] p-6 shadow-subtle space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#06452F]">
          <Filter className="w-4 h-4 text-[#075638]" />
          <span>Filter Gallery Cases</span>
        </div>

        {/* Treatment Filter */}
        <div className="space-y-1.5">
          <span className="text-xs text-[#747B76] block">Treatment Discipline:</span>
          <div className="flex flex-wrap gap-2">
            {treatments.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedTreatment(t)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedTreatment === t
                    ? 'bg-[#075638] text-white shadow-subtle'
                    : 'bg-[#F8F8F5] text-[#343A36] border border-[#E5EAE5] hover:bg-[#E7F0E9]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Age Group & Duration Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E5EAE5]">
          <div>
            <span className="text-xs text-[#747B76] block mb-1">Age Group:</span>
            <div className="flex flex-wrap gap-2">
              {ageGroups.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setSelectedAge(a)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    selectedAge === a
                      ? 'bg-[#267653] text-white'
                      : 'bg-[#F8F8F5] text-[#343A36] border border-[#E5EAE5]'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs text-[#747B76] block mb-1">Treatment Duration:</span>
            <div className="flex flex-wrap gap-2">
              {durations.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDuration(d)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    selectedDuration === d
                      ? 'bg-[#267653] text-white'
                      : 'bg-[#F8F8F5] text-[#343A36] border border-[#E5EAE5]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Cards Grid with Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCases.map((c) => (
          <div
            key={c.id}
            className="rounded-3xl bg-white border border-[#E5EAE5] shadow-subtle p-5 flex flex-col justify-between hover:shadow-card transition-shadow"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#075638] bg-[#E7F0E9] px-2.5 py-0.5 rounded-full">
                  {c.treatmentType}
                </span>
                <span className="text-[#747B76]">{c.durationText}</span>
              </div>

              <h4 className="font-heading text-base font-bold text-[#06452F] line-clamp-1">
                {c.title}
              </h4>

              <BeforeAfterSlider
                beforeImage={c.beforeImage}
                afterImage={c.afterImage}
                aspectRatio="aspect-[4/3]"
              />

              <p className="text-xs text-[#747B76] line-clamp-2 leading-relaxed">
                {c.shortSummary}
              </p>
            </div>

            <div className="pt-4 mt-3 border-t border-[#E5EAE5] flex items-center justify-between text-xs">
              <span className="text-[#343A36] font-medium">{c.consultantName.split(',')[0]}</span>
              <button
                type="button"
                onClick={() => openBooking(c.consultantName, c.treatmentType)}
                className="text-[#075638] font-bold hover:underline"
              >
                Consultation →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Consent & Ethics Note (Strict requirement from PDF Page 9) */}
      <div className="rounded-3xl bg-white border border-[#E5EAE5] p-6 sm:p-8 space-y-3 shadow-subtle">
        <div className="flex items-center gap-2.5 text-[#075638]">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <h4 className="font-heading text-base font-bold text-[#06452F]">
            Clinical Consent & Photography Ethics Statement
          </h4>
        </div>
        <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
          All before-and-after photographs presented on this platform depict genuine clinical cases treated by the consultant specialists at Glory Speciality Dental Care. Photographs are displayed with informed, written patient consent for educational transparency. In adherence to strict medical ethics guidelines, photographs are captured under standardized clinical lighting without deceptive focal length distortions, retouching, or cosmetic digital alterations. Individual biological responses and aesthetic outcomes naturally vary based on tooth anatomy, gum architecture, and patient compliance.
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="rounded-3xl bg-[#06452F] text-white p-8 sm:p-12 text-center space-y-4">
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
          Ready for Your Transformation?
        </h3>
        <p className="text-xs sm:text-sm text-[#E7F0E9]/80 max-w-xl mx-auto leading-relaxed">
          Book a private consultation to discuss your smile goals and review similar case studies with your specialist.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => openBooking()}
            className="px-8 py-3.5 rounded-full bg-white text-[#06452F] hover:bg-[#E7F0E9] font-bold text-xs sm:text-sm shadow-elevated transition-transform hover:scale-105"
          >
            Book a Free Smile Consultation
          </button>
        </div>
      </div>

    </div>
  );
}
