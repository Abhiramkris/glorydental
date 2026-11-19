'use client';

import React, { useState } from 'react';
import { notFound } from 'next/navigation';
import { 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  Calendar, 
  GraduationCap, 
  BookOpen, 
  ArrowRight,
  User,
  Phone,
  Mail,
  Clock,
  Star
} from 'lucide-react';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import SectionHeading from '@/components/SectionHeading';
import { doctorsData, DoctorData } from '@/data/doctors';
import { beforeAfterCases } from '@/data/beforeAfterCases';
import { textTestimonials } from '@/data/testimonials';
import { useBooking } from '@/components/AppShell';

export default function DoctorProfilePage({ params }: { params: { slug: string } }) {
  const { openBooking } = useBooking();
  const doctor = doctorsData.find((d) => d.slug === params.slug);

  if (!doctor) {
    notFound();
  }

  // Doctor cases
  const doctorCases = beforeAfterCases.filter((c) => c.consultantSlug === doctor.slug);

  // Booking Form State
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleDirectBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) return;
    setIsSuccess(true);
  };

  return (
    <div className="py-10 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Breadcrumb Navigation */}
      <nav className="text-xs text-[#747B76] flex items-center gap-2">
        <a href="/" className="hover:text-[#075638]">Home</a>
        <span>/</span>
        <a href="/specialists" className="hover:text-[#075638]">Specialists</a>
        <span>/</span>
        <span className="text-[#06452F] font-semibold">{doctor.name}</span>
      </nav>

      {/* Hero Section */}
      <div className="rounded-3xl bg-white border border-[#E5EAE5] shadow-card p-8 sm:p-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-4 flex justify-center">
            <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden bg-[#E7F0E9] border-2 border-[#075638]/30 shadow-card">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-8 space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7F0E9] text-[#075638] text-xs font-bold uppercase tracking-wider">
              <span>{doctor.experienceYears} Clinical Mastery</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#06452F]">
              {doctor.name}
            </h1>

            <p className="text-base font-semibold text-[#267653]">
              {doctor.designation}
            </p>

            <p className="text-xs sm:text-sm text-[#747B76]">
              {doctor.qualifications}
            </p>

            <p className="text-xs text-[#343A36] font-medium bg-[#F8F8F5] p-3 rounded-xl border border-[#E5EAE5] inline-block">
              Current Role: {doctor.currentRole}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                type="button"
                onClick={() => openBooking(doctor.name)}
                className="px-6 py-3 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs sm:text-sm font-semibold shadow-subtle transition-all"
              >
                Book a Consultation with {doctor.name.split(' ')[1]}
              </button>
              <a
                href="#booking"
                className="px-5 py-3 rounded-full border border-[#E5EAE5] hover:bg-[#F8F8F5] text-[#343A36] text-xs sm:text-sm font-medium transition-colors"
              >
                Send Direct Message
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Main 2-Column: Clinical Bio & Credentials vs Direct Booking Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Bio, Expertise, Certifications, Cases */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Professional Summary */}
          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-[#06452F]">
              Professional Summary & Clinical Philosophy
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#343A36] leading-relaxed">
              {doctor.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          {/* Areas of Expertise */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5EAE5] shadow-subtle space-y-4">
            <h3 className="font-heading text-xl font-bold text-[#06452F]">
              Areas of Specialised Clinical Focus
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {doctor.areasOfExpertise.map((exp, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#343A36]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{exp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Qualifications & Certifications */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5EAE5] shadow-subtle space-y-4">
            <h3 className="font-heading text-xl font-bold text-[#06452F] flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#075638]" />
              Academic Degrees & Post-Graduate Certifications
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#343A36]">
              {doctor.qualificationsAndCertifications.map((q, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#075638] mt-2 shrink-0"></span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical Affiliations */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#E7F0E9]/60 border border-[#267653]/15 space-y-3">
            <h3 className="font-heading text-lg font-bold text-[#06452F] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#075638]" />
              Recognised Clinical Council Affiliations
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#06452F] font-medium pt-1">
              {doctor.clinicalAffiliations.map((aff, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{aff}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Before & After Cases Treated by this Doctor */}
          {doctorCases.length > 0 && (
            <div className="space-y-6">
              <h3 className="font-heading text-2xl font-bold text-[#06452F]">
                Documented Cases Treated by {doctor.name}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {doctorCases.map((c) => (
                  <div key={c.id} className="p-5 rounded-3xl bg-white border border-[#E5EAE5] shadow-subtle space-y-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#075638] bg-[#E7F0E9] px-2.5 py-0.5 rounded-full">
                      {c.treatmentType}
                    </span>
                    <h4 className="font-heading text-sm font-bold text-[#06452F] line-clamp-1">{c.title}</h4>
                    <BeforeAfterSlider
                      beforeImage={c.beforeImage}
                      afterImage={c.afterImage}
                      aspectRatio="aspect-[4/3]"
                    />
                    <p className="text-xs text-[#747B76] line-clamp-2">{c.shortSummary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Sticky Column: Dedicated Direct Booking Form */}
        <div id="booking" className="lg:col-span-4">
          <div className="rounded-3xl bg-white border border-[#E5EAE5] shadow-card p-6 sm:p-8 space-y-4 sticky top-28">
            <span className="text-xs font-bold uppercase tracking-wider text-[#075638] block">
              Consultant Schedule
            </span>
            <h3 className="font-heading text-xl font-bold text-[#06452F]">
              Book Appointment with {doctor.name.split(' ')[1]}
            </h3>
            <p className="text-xs text-[#747B76] leading-relaxed">
              Reserve your 45-minute clinical consultation. Direct examination, digital radiography review, and diagnostic discussion.
            </p>

            {!isSuccess ? (
              <form onSubmit={handleDirectBooking} className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Meera Nair"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5EAE5] text-xs focus:outline-none focus:border-[#075638]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5EAE5] text-xs focus:outline-none focus:border-[#075638]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="meera@example.com"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5EAE5] text-xs focus:outline-none focus:border-[#075638]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">Preferred Date</label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5EAE5] text-xs bg-white focus:outline-none focus:border-[#075638]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs font-bold shadow-subtle transition-all mt-2"
                >
                  Request Consultation Slot
                </button>

                <p className="text-[11px] text-[#747B76] text-center pt-1">
                  By appointment only. No waiting room queues.
                </p>
              </form>
            ) : (
              <div className="p-4 rounded-2xl bg-[#E7F0E9] border border-[#267653]/30 text-center space-y-2 animate-in zoom-in-95">
                <CheckCircle2 className="w-8 h-8 text-[#075638] mx-auto" />
                <h5 className="font-bold text-sm text-[#06452F]">Slot Requested!</h5>
                <p className="text-xs text-[#343A36]">
                  Thank you, {patientName}. Our concierge will confirm your appointment with {doctor.name} within 2 hours.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
