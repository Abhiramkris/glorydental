'use client';

import React, { useState } from 'react';
import { Filter, ArrowRight, CheckCircle2, User, Clock, ShieldCheck } from 'lucide-react';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import SectionHeading from '@/components/SectionHeading';
import { caseStudiesData, CaseStudyData } from '@/data/caseStudies';
import { useBooking } from '@/components/AppShell';

export default function CaseStudiesPage() {
  const { openBooking } = useBooking();
  const [selectedTreatment, setSelectedTreatment] = useState('All');
  const [selectedComplexity, setSelectedComplexity] = useState('All');
  const [activeCase, setActiveCase] = useState<CaseStudyData>(caseStudiesData[0]);

  const treatments = ['All', 'Cosmetic & Aesthetic Dentistry', 'Root Canal & Conservative Dentistry', 'Dental Implants & Laser Dentistry', 'Interceptive & Myofunctional Therapy', 'Orthodontics (Braces & Aligners)'];
  const complexities = ['All', 'Routine', 'Complex', 'Full-Mouth Rehabilitation'];

  const filteredCases = caseStudiesData.filter((c) => {
    if (selectedTreatment !== 'All' && c.treatment !== selectedTreatment) return false;
    if (selectedComplexity !== 'All' && c.complexity !== selectedComplexity) return false;
    return true;
  });

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <SectionHeading
          badge="Clinical Documentation"
          title="Documented Results, Ethical Dentistry"
          subtitle="Real patient journeys, complete clinical diagnostic context, and verifiable biological outcomes. Preserving natural dentition through evidence-based science."
        />
      </div>

      {/* Featured Clinical Case Study Deep Dive */}
      <div className="rounded-3xl bg-white border border-[#EAE2DB] shadow-card p-6 sm:p-10 space-y-8">
        <div className="flex items-center justify-between gap-4 border-b border-[#EAE2DB] pb-4">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#573011] bg-[#F5EDE6] px-3 py-1 rounded-full">
              {activeCase.treatment}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F8F8F5] text-[#747B76] border border-[#EAE2DB]">
              {activeCase.complexity}
            </span>
          </div>
          <span className="text-xs text-[#747B76]">
            Supervising Specialist: <strong className="text-[#573011]">{activeCase.consultantName}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6">
            <BeforeAfterSlider
              beforeImage={activeCase.beforeImage}
              afterImage={activeCase.afterImage}
              aspectRatio="aspect-[16/11]"
            />
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#573011] leading-snug">
              {activeCase.title}
            </h3>

            {/* Patient Profile */}
            <div className="p-4 rounded-2xl bg-[#F8F8F5] border border-[#EAE2DB] grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[#747B76] block">Patient Profile:</span>
                <span className="font-semibold text-[#343A36]">{activeCase.patientProfile.age} yrs, {activeCase.patientProfile.gender} ({activeCase.patientProfile.occupation})</span>
              </div>
              <div>
                <span className="text-[#747B76] block">Total Clinical Timeline:</span>
                <span className="font-semibold text-[#573011]">{activeCase.timeline}</span>
              </div>
            </div>

            {/* Chief Complaint */}
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#573011] uppercase tracking-wider block">Chief Complaint:</span>
              <p className="text-xs text-[#747B76] italic bg-white p-3 rounded-xl border border-[#EAE2DB]">
                {activeCase.chiefComplaint}
              </p>
            </div>

            {/* Diagnosis */}
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#573011] uppercase tracking-wider block">Clinical Diagnosis:</span>
              <p className="text-xs text-[#343A36]">{activeCase.diagnosis}</p>
            </div>

            {/* Outcome */}
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#573011] uppercase tracking-wider block">Clinical Outcome:</span>
              <p className="text-xs text-[#343A36] font-medium">{activeCase.outcome}</p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => openBooking(activeCase.consultantName, activeCase.treatment)}
                className="px-6 py-2.5 rounded-full bg-[#573011] hover:bg-[#573011] text-white text-xs font-bold transition-all shadow-subtle"
              >
                Discuss Similar Case with {activeCase.consultantName.split(' ')[1]}
              </button>
            </div>
          </div>

        </div>

        {/* Step-by-Step Treatment Plan Protocol */}
        <div className="pt-6 border-t border-[#EAE2DB] space-y-3">
          <h4 className="font-heading text-base font-bold text-[#573011]">
            Step-by-Step Clinical Treatment Protocol:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeCase.treatmentPlan.map((step, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#F8F8F5] border border-[#EAE2DB] text-xs text-[#343A36] flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#F5EDE6] text-[#573011] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl border border-[#EAE2DB] p-6 shadow-subtle space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#573011]">
          <Filter className="w-4 h-4 text-[#573011]" />
          <span>Filter Clinical Case Studies</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {treatments.map((tr) => (
            <button
              key={tr}
              type="button"
              onClick={() => setSelectedTreatment(tr)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedTreatment === tr
                  ? 'bg-[#573011] text-white'
                  : 'bg-[#F8F8F5] text-[#343A36] border border-[#EAE2DB] hover:bg-[#F5EDE6]'
              }`}
            >
              {tr}
            </button>
          ))}
        </div>
      </div>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCases.map((cs) => (
          <div
            key={cs.id}
            className={`rounded-3xl bg-white border p-6 flex flex-col justify-between shadow-subtle hover:shadow-card transition-all cursor-pointer ${
              activeCase.id === cs.id ? 'border-[#573011] ring-2 ring-[#573011]/20' : 'border-[#EAE2DB]'
            }`}
            onClick={() => {
              setActiveCase(cs);
              window.scrollTo({ top: 400, behavior: 'smooth' });
            }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#573011] bg-[#F5EDE6] px-2.5 py-0.5 rounded-full">
                  {cs.treatment.split('&')[0]}
                </span>
                <span className="text-[#747B76]">{cs.duration}</span>
              </div>

              <h4 className="font-heading text-base font-bold text-[#573011] line-clamp-2">
                {cs.title}
              </h4>

              <p className="text-xs text-[#747B76] line-clamp-2">
                {cs.chiefComplaint}
              </p>
            </div>

            <div className="pt-4 mt-3 border-t border-[#EAE2DB] flex items-center justify-between text-xs font-semibold text-[#573011]">
              <span>Specialist: {cs.consultantName.split(',')[0]}</span>
              <span className="flex items-center gap-1">
                Deep Dive <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="rounded-3xl bg-[#573011] text-white p-8 sm:p-12 text-center space-y-4">
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
          Book a Consultation to Discuss Your Case
        </h3>
        <p className="text-xs sm:text-sm text-[#F5EDE6]/80 max-w-xl mx-auto leading-relaxed">
          Every smile requires an individual biological assessment. Schedule your unhurried consultation with our specialist faculty.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => openBooking()}
            className="px-8 py-3.5 rounded-full bg-white text-[#573011] hover:bg-[#F5EDE6] font-bold text-xs sm:text-sm shadow-elevated transition-transform hover:scale-105"
          >
            Request Private Consultation
          </button>
        </div>
      </div>

    </div>
  );
}
