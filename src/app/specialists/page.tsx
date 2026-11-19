'use client';

import React from 'react';
import Link from 'next/navigation';
import { Award, ShieldCheck, HeartHandshake, ArrowRight, Star, Calendar } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { doctorsData } from '@/data/doctors';
import { useBooking } from '@/components/AppShell';

export default function SpecialistsPage() {
  const { openBooking } = useBooking();

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <SectionHeading
          badge="Specialist Faculty"
          title="The Specialists Behind Your Smile"
          subtitle="Specialist expertise, advanced endodontic techniques, and compassionate patient care at Glory Speciality Dental Care."
        />
      </div>

      {/* Team Introduction Paragraph */}
      <div className="bg-white rounded-3xl border border-[#E5EAE5] shadow-subtle p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-[#075638]">
          Collective Multidisciplinary Philosophy
        </span>
        <p className="text-sm sm:text-base text-[#343A36] leading-relaxed">
          At Glory Speciality Dental Care, we do not believe in fragmented or isolated dentistry. Our clinical faculty convenes as a collaborative multidisciplinary board—seamlessly integrating Microscopic Endodontics, Paediatric Dentistry, Interceptive Airway Guidance, Clear Aligner Orthodontics, Periodontal Surgery, and 3D Computer-Guided Implantology. This collaborative review ensures every patient receives the most conservative, long-lasting, and biologically sound treatment pathway possible.
        </p>
      </div>

      {/* Consultant Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {doctorsData.map((doc) => (
          <div
            key={doc.slug}
            className="rounded-3xl bg-white border border-[#E5EAE5] shadow-card overflow-hidden flex flex-col justify-between hover:border-[#075638] transition-all"
          >
            <div className="p-6 sm:p-8 space-y-6">
              
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-[#E7F0E9] shrink-0 border border-[#075638]/20 shadow-subtle">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="space-y-1.5 text-center sm:text-left">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#075638] bg-[#E7F0E9] px-2.5 py-0.5 rounded-full inline-block">
                    {doc.experienceYears} Clinical Experience
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#06452F]">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#267653]">
                    {doc.designation}
                  </p>
                  <p className="text-[11px] text-[#747B76]">
                    {doc.qualifications}
                  </p>
                  <p className="text-[11px] font-medium text-[#075638] pt-1">
                    Over {doc.treatedCasesCount} documented cases treated
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs sm:text-sm text-[#343A36] leading-relaxed line-clamp-3">
                  {doc.bio[0]}
                </p>
                <p className="text-xs italic text-[#075638] bg-[#F8F8F5] p-3 rounded-xl border border-[#E5EAE5]">
                  "{doc.quote}"
                </p>
              </div>

              {/* Areas of Expertise Tags */}
              <div className="space-y-2 pt-2 border-t border-[#E5EAE5]">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#747B76] block">
                  Core Clinical Specialities:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {doc.areasOfExpertise.slice(0, 3).map((exp, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-[#E7F0E9] text-[11px] font-medium text-[#06452F]"
                    >
                      {exp}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            <div className="p-6 sm:p-8 pt-0 flex gap-3">
              <a
                href={`/specialists/${doc.slug}`}
                className="flex-1 py-3 rounded-full bg-[#E7F0E9] hover:bg-[#075638] text-[#075638] hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Full Clinical Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => openBooking(doc.name)}
                className="px-5 py-3 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs font-semibold transition-colors"
              >
                Book
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Our Commitment Section */}
      <div className="rounded-3xl bg-[#E7F0E9] border border-[#267653]/20 p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-4">
        <HeartHandshake className="w-10 h-10 text-[#075638] mx-auto" />
        <h3 className="font-heading text-2xl font-bold text-[#06452F]">
          Our Clinical Ethics Commitment
        </h3>
        <p className="text-xs sm:text-sm text-[#343A36] leading-relaxed">
          We strictly pledge never to prescribe unnecessary overtreatment or aggressive dental procedures. Every recommended crown, filling, or orthodontic appliance is clinically justified through digital diagnostic radiographs and magnified intraoral photographs shared transparently with you.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => openBooking()}
            className="px-8 py-3.5 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs sm:text-sm font-bold shadow-subtle transition-all"
          >
            Book a Consultation with Our Team
          </button>
        </div>
      </div>

    </div>
  );
}
