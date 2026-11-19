'use client';

import React from 'react';
import { notFound } from 'next/navigation';
import { 
  CheckCircle2, 
  Calendar, 
  Clock, 
  CreditCard, 
  ShieldCheck, 
  ArrowRight, 
  MessageSquare, 
  ChevronRight,
  HelpCircle,
  Sparkles,
  UserCheck,
  Cpu,
  HeartHandshake
} from 'lucide-react';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import SectionHeading from '@/components/SectionHeading';
import { servicesData, ServiceData } from '@/data/services';
import { doctorsData } from '@/data/doctors';
import { useBooking } from '@/components/AppShell';

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const { openBooking } = useBooking();
  const service = servicesData.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const doctor = doctorsData.find((d) => d.slug === service.leadDoctorSlug) || doctorsData[0];
  const relatedServices = servicesData.filter((s) => s.slug !== service.slug && s.category === service.category).slice(0, 3);

  return (
    <div className="py-10 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Breadcrumb Navigation */}
      <nav className="text-xs text-[#747B76] flex items-center gap-2">
        <a href="/" className="hover:text-[#075638]">Home</a>
        <span>/</span>
        <a href="/services" className="hover:text-[#075638]">Services</a>
        <span>/</span>
        <span className="text-[#06452F] font-semibold">{service.title}</span>
      </nav>

      {/* Hero Section */}
      <div className="rounded-3xl bg-gradient-to-br from-[#06452F] via-[#075638] to-[#267653] text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-card">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#E7F0E9] text-xs font-bold uppercase tracking-wider">
              {service.specialtyTag}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              {service.title}
            </h1>
            <p className="text-sm sm:text-base text-[#E7F0E9]/90 max-w-xl leading-relaxed">
              {service.shortSummary}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openBooking(doctor.name, service.title)}
                className="px-6 py-3.5 rounded-full bg-white text-[#06452F] hover:bg-[#E7F0E9] font-bold text-xs sm:text-sm flex items-center gap-2 shadow-elevated transition-transform hover:scale-105"
              >
                <Calendar className="w-4 h-4 text-[#075638]" />
                <span>Book Consultation for {service.title.split('&')[0]}</span>
              </button>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-medium text-xs sm:text-sm backdrop-blur-md flex items-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-300" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-white/20 shadow-elevated">
              <img
                src={service.heroImage}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Content: Detailed Clinical Info vs Quick Clinical Summary Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Clinical Description & Inclusions */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* What Is This Treatment? */}
          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-[#06452F]">
              What Is This Treatment?
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#343A36] leading-relaxed">
              {service.fullDescription.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          {/* Who Is It For? */}
          <div className="space-y-4 p-6 sm:p-8 rounded-3xl bg-white border border-[#E5EAE5] shadow-subtle">
            <h3 className="font-heading text-xl font-bold text-[#06452F] flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-[#075638]" />
              Who Is This Treatment Recommended For?
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 pt-2">
              {service.whoIsItFor.map((candidate, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[#343A36]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{candidate}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical Treatments & Procedures Included */}
          <div className="space-y-4 p-6 sm:p-8 rounded-3xl bg-white border border-[#E5EAE5] shadow-subtle">
            <h3 className="font-heading text-xl font-bold text-[#06452F] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#075638]" />
              Treatments & Specialized Clinical Procedures
            </h3>

            {service.philosophyIntro && (
              <p className="text-xs sm:text-sm font-semibold text-[#075638] bg-[#E7F0E9] p-4 rounded-2xl border border-[#267653]/15">
                {service.philosophyIntro}
              </p>
            )}

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {service.whatsIncluded.map((item, i) => (
                <li key={i} className="p-3.5 rounded-2xl bg-[#F8F8F5] border border-[#E5EAE5] text-xs sm:text-sm text-[#343A36] font-medium flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#E7F0E9] text-[#075638] text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Before & After Case for This Service */}
          {service.beforeAfter && (
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold text-[#06452F]">
                Documented Transformation (This Procedure)
              </h3>
              <p className="text-xs sm:text-sm text-[#747B76]">
                Interactive before and after comparison. Drag the center slider to inspect results.
              </p>
              <BeforeAfterSlider
                beforeImage={service.beforeAfter.beforeImage}
                afterImage={service.beforeAfter.afterImage}
                aspectRatio="aspect-[16/10]"
              />
              <p className="text-xs text-[#747B76] italic">
                {service.beforeAfter.caption}
              </p>
            </div>
          )}

          {/* Expected Clinical Outcomes */}
          <div className="space-y-4 p-6 sm:p-8 rounded-3xl bg-[#E7F0E9]/60 border border-[#267653]/15">
            <h3 className="font-heading text-xl font-bold text-[#06452F]">
              Expected Long-Term Clinical Outcomes
            </h3>
            <ul className="space-y-2.5">
              {service.expectedOutcomes.map((outcome, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#06452F] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQs Specific to This Treatment */}
          <div className="space-y-4">
            <h3 className="font-heading text-xl font-bold text-[#06452F] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#075638]" />
              Frequently Asked Questions for {service.title}
            </h3>
            <div className="space-y-3">
              {service.faqs.map((faq, i) => (
                <div key={i} className="p-5 rounded-2xl bg-white border border-[#E5EAE5] shadow-subtle space-y-2">
                  <h4 className="font-bold text-sm text-[#06452F]">{faq.question}</h4>
                  <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Sticky Column: Investment & Lead Specialist Card */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick Pricing & Duration Card */}
          <div className="rounded-3xl bg-white border border-[#E5EAE5] shadow-card p-6 space-y-5 sticky top-28">
            <span className="text-xs font-bold uppercase tracking-wider text-[#075638] block">
              Transparent Treatment Economics
            </span>

            <div className="space-y-1 pb-4 border-b border-[#E5EAE5]">
              <span className="text-xs text-[#747B76]">Starting Investment:</span>
              <div className="text-2xl font-extrabold text-[#06452F]">
                {service.startingPrice}*
              </div>
              <p className="text-[11px] text-[#747B76]">
                *Price is indicative and may vary based on clinical assessment and tooth location.
              </p>
            </div>

            <div className="space-y-3 text-xs text-[#343A36]">
              <div className="flex items-center justify-between">
                <span className="text-[#747B76] flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#075638]" /> Anticipated Visits:
                </span>
                <span className="font-bold text-[#06452F]">{service.numberVisits}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#747B76] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#075638]" /> Procedure Duration:
                </span>
                <span className="font-bold text-[#06452F]">{service.expectedDuration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#747B76] flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-[#075638]" /> 0% EMI Available:
                </span>
                <span className="font-bold text-emerald-700">3, 6 & 12 Months</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={() => openBooking(doctor.name, service.title)}
                className="w-full py-3 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs font-bold shadow-subtle transition-all"
              >
                Book a Consultation
              </button>
              <a
                href="/pricing"
                className="w-full py-2.5 rounded-full border border-[#E5EAE5] hover:bg-[#F8F8F5] text-[#06452F] text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
              >
                <span>View Full Price List</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Meet the Consultant for this service */}
            <div className="pt-4 border-t border-[#E5EAE5] space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#747B76] block">
                Specialist In-Charge
              </span>
              <div className="flex items-center gap-3">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-12 h-12 rounded-xl object-cover object-top border border-[#075638]/20"
                />
                <div>
                  <h5 className="font-bold text-xs text-[#06452F]">{doctor.name}</h5>
                  <p className="text-[11px] text-[#747B76]">{doctor.designation.split('&')[0]}</p>
                </div>
              </div>
              <a
                href={`/specialists/${doctor.slug}`}
                className="text-xs text-[#075638] font-bold hover:underline flex items-center gap-1 pt-1"
              >
                <span>View Specialist Credentials</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>

            {/* Clinical Safety & Technology Guarantee */}
            <div className="pt-4 border-t border-[#E5EAE5] space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#075638] block">
                Technology & Safety Standards
              </span>
              <div className="space-y-2 text-xs text-[#343A36]">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Class B Autoclave:</strong> Stringent infection control & sterilization of reusable dental instruments.</span>
                </div>
                <div className="flex items-start gap-2">
                  <Cpu className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Digital Intraoral Scanning:</strong> Comfortable, accurate 3D impressions without messy conventional putty.</span>
                </div>
                <div className="flex items-start gap-2">
                  <HeartHandshake className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Human Touch:</strong> Personalized attention, clear communication, and compassionate care.</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <div className="pt-8 border-t border-[#E5EAE5] space-y-6">
          <h3 className="font-heading text-xl font-bold text-[#06452F]">
            Related Clinical Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rs) => (
              <a
                key={rs.slug}
                href={`/services/${rs.slug}`}
                className="p-5 rounded-3xl bg-white border border-[#E5EAE5] shadow-subtle hover:border-[#075638] hover:shadow-card transition-all group"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#075638] block mb-1">
                  {rs.category}
                </span>
                <h4 className="font-heading text-base font-bold text-[#06452F] group-hover:text-[#075638] transition-colors mb-2">
                  {rs.title}
                </h4>
                <p className="text-xs text-[#747B76] line-clamp-2">
                  {rs.shortSummary}
                </p>
              </a>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
