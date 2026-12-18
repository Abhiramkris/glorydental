'use client';

import React, { useState } from 'react';
import Link from 'next/navigation';
import { ArrowRight, Sparkles, CheckCircle2, Calendar, Phone, Check, ShieldCheck, HeartHandshake, Cpu } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import MasonryGallery from '@/components/MasonryGallery';
import { servicesData } from '@/data/services';
import { posterPhotos } from '@/data/gallery';
import { useBooking } from '@/components/AppShell';

export default function ServicesPage() {
  const { openBooking } = useBooking();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'For Children', 'For Adults', 'Cosmetic', 'Surgical', 'Preventive'];

  const filteredServices = activeCategory === 'All'
    ? servicesData
    : servicesData.filter((s) => s.category === activeCategory);

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <SectionHeading
          badge="Our Treatments & Services"
          title="Comprehensive Care. Specialised Expertise. Modern Dentistry."
          subtitle="At Glory Speciality Dental Care, we offer comprehensive dental care for children, teenagers, adults, and families, bringing preventive, restorative, aesthetic, orthodontic, surgical, and specialised dental treatments together under one roof."
        />

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-[#573011] text-white shadow-subtle'
                  : 'bg-white text-[#343A36] border border-[#EAE2DB] hover:border-[#573011]/40 hover:bg-[#F5EDE6]/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div
            key={service.slug}
            className="rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle overflow-hidden flex flex-col justify-between hover:shadow-card hover:border-[#573011] transition-all group"
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden bg-[#F5EDE6] relative">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#573011]/90 backdrop-blur-sm text-white text-[11px] font-bold">
                  {service.category}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <span className="text-[11px] font-semibold text-[#573011] uppercase tracking-wider block">
                  {service.specialtyTag}
                </span>

                <h3 className="font-heading text-lg font-bold text-[#573011] group-hover:text-[#573011] transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed line-clamp-2">
                  {service.shortSummary}
                </p>

                {/* Procedures & Sub-Treatments List */}
                <div className="pt-3 border-t border-[#EAE2DB] space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#573011] block">
                    Featured Procedures:
                  </span>
                  <ul className="space-y-1.5">
                    {service.whatsIncluded.slice(0, 4).map((proc, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[#343A36]">
                        <Check className="w-3.5 h-3.5 text-[#573011] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{proc}</span>
                      </li>
                    ))}
                  </ul>
                  {service.whatsIncluded.length > 4 && (
                    <span className="text-[11px] font-bold text-[#573011] block pt-0.5">
                      + {service.whatsIncluded.length - 4} more specialized treatments
                    </span>
                  )}
                </div>

                <div className="pt-2 text-xs text-[#343A36] font-medium flex items-center justify-between border-t border-[#EAE2DB]">
                  <span>Lead: {service.leadDoctorName.split(',')[0]}</span>
                  <span className="font-bold text-[#573011]">From {service.startingPrice}</span>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 flex gap-2">
              <a
                href={`/services/${service.slug}`}
                className="flex-1 py-2.5 rounded-full bg-[#F5EDE6] group-hover:bg-[#573011] text-[#573011] group-hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Explore Discipline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => openBooking(service.leadDoctorName, service.title)}
                className="px-4 py-2.5 rounded-full border border-[#EAE2DB] hover:border-[#573011] text-[#573011] text-xs font-semibold transition-colors"
              >
                Book
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Advanced Technology & Safety */}
      <div className="space-y-8 pt-4">
        <SectionHeading
          badge="Technology & Clinical Safety"
          title="Advanced Technology & Safety"
          subtitle="At Glory Speciality Dental Care, we combine specialist expertise with modern dental technology to make diagnosis and treatment more precise, comfortable, and efficient."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          
          <div className="rounded-3xl bg-white border border-[#EAE2DB] p-6 sm:p-8 shadow-subtle space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F5EDE6] text-[#573011] flex items-center justify-center">
              <Cpu className="w-6 h-6" />
            </div>
            <h4 className="font-heading text-lg font-bold text-[#573011]">
              Digital Intraoral Scanning
            </h4>
            <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
              We use digital intraoral scanning technology to capture highly accurate three-dimensional impressions of the teeth and oral structures. This provides a more comfortable alternative to conventional impression techniques and supports precise treatment planning for procedures including restorative dentistry, crowns, orthodontic and aligner treatments, and other digital dental workflows.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-[#EAE2DB] p-6 sm:p-8 shadow-subtle space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F5EDE6] text-[#573011] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-heading text-lg font-bold text-[#573011]">
              Advanced Sterilization & Infection Control
            </h4>
            <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
              Patient safety is at the heart of our clinical practice. Our clinic follows stringent infection-control and sterilization protocols, including the use of a Class B autoclave for sterilization of reusable dental instruments. Class B sterilization provides a high standard of instrument sterilization, supporting our commitment to maintaining a clean, safe, and hygienic clinical environment for every patient.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-[#EAE2DB] p-6 sm:p-8 shadow-subtle space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F5EDE6] text-[#573011] flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h4 className="font-heading text-lg font-bold text-[#573011]">
              Technology with a Human Touch
            </h4>
            <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
              While we embrace advanced dental technology, our care philosophy is always centred around the patient. We believe that technology should support, not replace, personalized attention, clear communication, and compassionate care. Every treatment plan is thoughtfully designed to meet each patient’s unique oral health needs, ensuring a comfortable and reassuring dental experience.
            </p>
          </div>

        </div>
      </div>

      {/* Patient Awareness Posters */}
      <div className="space-y-6">
        <SectionHeading
          title="Patient Awareness & Treatment Guides"
          subtitle="Visual guides from our clinical specialists on clear aligners, retainers, and preventive dental care."
        />
        <MasonryGallery photos={posterPhotos} showFilters={false} defaultExpanded={true} />
      </div>

      {/* Official Closing Brand Philosophy Banner */}
      <div className="rounded-3xl bg-[#573011] text-white p-8 sm:p-12 shadow-card flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl text-center lg:text-left">
          <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
            Comprehensive Care. Specialised Expertise. Modern Dentistry.
          </h3>
          <p className="text-xs sm:text-sm text-[#F5EDE6]/90 leading-relaxed">
            At Glory Speciality Dental Care, we believe that every patient deserves treatment that is evidence-based, personalised, precise, and compassionate. From preventive care and children&apos;s dentistry to advanced endodontics, orthodontics, aesthetic dentistry, implants, laser procedures, and minor oral surgery, our aim is to provide comprehensive dental care in a modern and patient-friendly environment.
          </p>
          <p className="text-sm sm:text-base font-bold text-amber-200 pt-1">
            Your smile deserves specialised care.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openBooking()}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-[#573011] hover:bg-[#F5EDE6] font-bold text-xs sm:text-sm shadow-elevated transition-transform hover:scale-105"
          >
            Book a Consultation
          </button>
          <a
            href="/smile-assessment"
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 transition-colors text-center"
          >
            Free Smile Assessment
          </a>
        </div>
      </div>

    </div>
  );
}
