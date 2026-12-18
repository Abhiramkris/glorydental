'use client';

import React, { useState } from 'react';
import Link from 'next/navigation';
import { 
  ShieldCheck, 
  Sparkles, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Star, 
  Play, 
  Award, 
  ChevronRight, 
  Download, 
  Plus, 
  Minus,
  MessageSquare,
  Phone,
  HeartHandshake,
  Activity,
  Microscope,
  Cpu
} from 'lucide-react';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import SmileAssessmentQuiz from '@/components/SmileAssessmentQuiz';
import SectionHeading from '@/components/SectionHeading';
import GuideDownloadModal from '@/components/GuideDownloadModal';
import VideoModal from '@/components/VideoModal';
import HeroMarquee from '@/components/HeroMarquee';
import HomeLeadModal from '@/components/HomeLeadModal';
import Reveal from '@/components/Reveal';
import MasonryGallery from '@/components/MasonryGallery';
import ClinicVideoPlayer from '@/components/ClinicVideoPlayer';
import { useBooking } from '@/components/AppShell';

import { servicesData } from '@/data/services';
import { doctorsData } from '@/data/doctors';
import { beforeAfterCases } from '@/data/beforeAfterCases';
import { treatmentPackages } from '@/data/pricing';
import { 
  videoTestimonials, 
  textTestimonials, 
  GOOGLE_REVIEWS_URL, 
  VideoTestimonial 
} from '@/data/testimonials';
import { caseStudiesData } from '@/data/caseStudies';
import { faqsData } from '@/data/faqs';
import { interiorAndTeamPhotos, posterPhotos } from '@/data/gallery';

export default function HomePage() {
  const { openBooking } = useBooking();
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Top 5 FAQs for Homepage
  const topFaqs = faqsData.filter((f) => f.featuredOnHome);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // The 5 primary signature services with the 3D blue crystal elements matching the reference design
  const primaryServices = [
    {
      title: 'Aesthetic Dentistry',
      slug: 'cosmetic-aesthetic-dentistry',
      image: '/images/service-aesthetic-3d.jpg',
    },
    {
      title: 'Orthodontics',
      slug: 'orthodontics-braces-aligners',
      image: '/images/service-orthodontics-3d.jpg',
    },
    {
      title: 'Implantology',
      slug: 'dental-implants-laser-dentistry',
      image: '/images/service-implantology-3d.jpg',
    },
    {
      title: 'Whitening',
      slug: 'cosmetic-aesthetic-dentistry',
      image: '/images/service-whitening-3d.jpg',
    },
    {
      title: 'Surgical Dentistry',
      slug: 'oral-minor-surgical-procedures',
      image: '/images/service-surgical-3d.jpg',
    },
  ];

  return (
    <div className="w-full">
      
      {/* =========================================================================
          SECTION 01: FULL-SCREEN WIDTH HERO (Edge-to-Edge 100vw, Height 605px)
          with Live Accreditation Marquee at Bottom
          ========================================================================= */}
      <section className="relative w-full h-[605px] min-h-[605px] flex flex-col justify-between bg-[#FAF5F0] overflow-hidden">
        
        {/* Full Screen High-Res Clinic Operatory Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-clinic-real.jpg"
            alt="Glory Speciality Dental Care clinical operatory suite"
            className="w-full h-full object-cover object-center scale-x-[-1]"
          />
          {/* Elegant light gradient overlay to keep typography razor-sharp while showcasing the clinic */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 sm:via-white/75 to-white/20 sm:to-transparent lg:via-white/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />
        </div>

        {/* Content Container aligned with site grid */}
        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 w-full pt-8 sm:pt-10 pb-4 flex flex-col justify-center flex-1">
          <div className="max-w-2xl space-y-3.5 sm:space-y-4">
            <h1
              className="font-heading text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-[#573011] tracking-tight leading-[1.1] animate-text-in"
              style={{ animationDelay: '60ms' }}
            >
              Dental Care <br />
              <span className="text-[#573011]">for Every Smile</span>
            </h1>

            <p
              className="text-sm sm:text-base lg:text-[17px] text-[#343A36] leading-relaxed max-w-xl font-medium animate-text-in"
              style={{ animationDelay: '160ms' }}
            >
              At Glory Speciality Dental Care, we believe everyone deserves a healthy, confident smile with expert, personalised dental care.
            </p>

            <div
              className="flex flex-wrap items-center gap-3.5 pt-1 animate-spring-in"
              style={{ animationDelay: '260ms' }}
            >
              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#573011] hover:opacity-90 text-white text-sm sm:text-base font-semibold shadow-subtle hover:shadow-card transition-all duration-300 spring-ease hover:-translate-y-0.5 group"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/95 hover:bg-white text-[#573011] border border-[#573011]/25 text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-300 spring-ease hover:-translate-y-0.5"
              >
                <span>Explore Services</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            {/* Micro Trust Stats */}
            <div
              className="pt-3 border-t border-[#573011]/15 grid grid-cols-3 gap-4 max-w-lg animate-text-in"
              style={{ animationDelay: '360ms' }}
            >
              <div>
                <p className="font-heading text-lg sm:text-xl font-black text-[#573011]">15,000+</p>
                <p className="text-[11px] text-[#747B76] font-medium">Smiles Preserved</p>
              </div>
              <div>
                <p className="font-heading text-lg sm:text-xl font-black text-[#573011]">13+ Years</p>
                <p className="text-[11px] text-[#747B76] font-medium">Specialist Experience</p>
              </div>
              <div>
                <p className="font-heading text-lg sm:text-xl font-black text-[#573011]">4.9 / 5.0 ★</p>
                <p className="text-[11px] text-[#747B76] font-medium">Patient Satisfaction</p>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Bottom Accreditation Marquee */}
        <div className="relative z-20 w-full">
          <HeroMarquee />
        </div>

      </section>

      {/* Main Content Sections with standard container */}
      <div className="space-y-20 sm:space-y-28 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">

      {/* =========================================================================
          MID SECTION: "A Clinic that provides top-quality care in your smile"
          (Exact Split Layout with Vertical Divider matching Reference Screenshot)
          ========================================================================= */}
      <section className="pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10">
          
          {/* Left Headline */}
          <div className="lg:col-span-6">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#573011] tracking-tight leading-[1.25]">
              A Clinic that provides <br className="hidden sm:inline" />
              top-quality care in your smile
            </h2>
          </div>

          {/* Right Supporting Text with Vertical Divider Line */}
          <div className="lg:col-span-6 flex items-center">
            <div className="hidden lg:block w-[1.5px] h-14 bg-[#D5BCA8] mr-8 shrink-0" />
            <p className="text-xs sm:text-sm text-[#343A36] leading-relaxed">
              At Glory Speciality Dental Care, we are dedicated to enhancing your smile with expert treatments, advanced technology, and a compassionate, patient-first approach.
            </p>
          </div>

        </div>
      </section>

      {/* =========================================================================
          ABOUT US SECTION (Exact Doctors Card with Green Border + Copy)
          ========================================================================= */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
          
          {/* Left: The Doctors Photo Card with rounded green border */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="rounded-[28px] p-1 border-2 border-[#573011] bg-white shadow-card overflow-hidden max-w-[420px] w-full">
              <div className="rounded-[22px] overflow-hidden aspect-[4/3] sm:aspect-[1.35/1] bg-[#F5EDE6]">
                <img
                  src="/images/gallery/interior/reception-desk.jpg"
                  alt="Glory Speciality Dental Care modern clinic reception and interior"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right: ABOUT US copy & pill button */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#747B76] block">
              ABOUT US • GLORY SPECIALITY DENTAL CARE
            </span>

            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#573011] tracking-tight leading-[1.25]">
              Where Expertise Meets Compassionate Dental Care
            </h2>

            <p className="text-sm sm:text-[15px] text-[#343A36] leading-relaxed max-w-xl pt-1">
              At Glory Speciality Dental Care, we believe that a healthy smile is an essential part of a healthy and confident life. Our goal is to provide comprehensive, ethical, and patient-centred dental care in a comfortable and welcoming environment.
            </p>

            <p className="text-xs sm:text-sm font-semibold text-[#573011] tracking-wide">
              Glory Speciality Dental Care — Caring for your smile, every step of the way.
            </p>

            <div className="pt-2">
              <a
                href="/about"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#573011] hover:bg-[#573011] text-white text-sm font-semibold transition-colors group"
              >
                <span>About Us</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          OUR SERVICES: "Expert care for every smile"
          (Exact 5 Blue 3D Crystal Cards matching Reference Screenshot)
          ========================================================================= */}
      <section id="services" className="space-y-10 scroll-mt-28">
        
        {/* Section Heading with flanking lines */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <span className="w-10 h-[1px] bg-[#7A4820]/40 inline-block" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#573011]">
              OUR SERVICES
            </span>
            <span className="w-10 h-[1px] bg-[#7A4820]/40 inline-block" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#573011] tracking-tight">
            Expert care for every smile
          </h2>

          <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed max-w-xl mx-auto">
            We offer a full spectrum of treatments — each tailored to elevate your oral health, confidence, and natural smile.
          </p>
        </div>

        {/* The 5 Cards Grid with the Blue 3D illustrations */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {primaryServices.map((service) => (
            <a
              key={service.title}
              href={`/services/${service.slug}`}
              className="rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#EBF3F8] via-[#E2EDF4] to-[#DBE8F0] border border-[#CCDCE6] p-3.5 sm:p-4 flex flex-col justify-between hover:shadow-card hover:border-[#573011]/60 transition-all duration-300 group"
            >
              {/* 3D Blue Element Illustration */}
              <div className="w-full aspect-square rounded-xl overflow-hidden flex items-center justify-center mb-2">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Title & Arrow Button matching screenshot */}
              <div className="flex items-center justify-between gap-1 pt-2">
                <span className="font-heading text-xs sm:text-[13px] font-bold text-[#573011] group-hover:text-[#573011] transition-colors leading-tight">
                  {service.title}
                </span>
                
                {/* Circle Arrow Button */}
                <div className="w-6 h-6 rounded-full border border-[#573011]/40 flex items-center justify-center text-[#573011] group-hover:bg-[#573011] group-hover:text-white transition-all shrink-0">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Auxiliary link to view all 10 clinical disciplines */}
        <div className="text-center pt-2">
          <a
            href="/services"
            className="text-xs font-semibold text-[#573011] hover:underline inline-flex items-center gap-1.5"
          >
            <span>Explore all 10 specialized clinical disciplines & procedures</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </section>

      {/* =========================================================================
          SECTION 4: CLINIC INTERIOR & TEAM GROUP GALLERY (Pinterest Masonry)
          ========================================================================= */}
      <Reveal>
        <section className="space-y-8">
          <SectionHeading
            title="Inside Glory Speciality Dental Care"
            subtitle="Explore our modern clinical operatories, Glory's Play Villa kids zone, CBCT imaging suite, and our dedicated care team."
          />
          <MasonryGallery
            photos={interiorAndTeamPhotos}
            showFilters={true}
            collapsedHeightClass="max-h-[560px] sm:max-h-[650px]"
          />
        </section>
      </Reveal>



      {/* =========================================================================
          CLINIC TOUR VIDEO & AWARENESS POSTERS
          ========================================================================= */}
      <Reveal>
        <section className="space-y-12">
          {/* Optimized Lazy-Loading Clinic Tour Video */}
          <div className="rounded-3xl bg-white border border-[#EAE2DB] shadow-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="max-w-[320px] sm:max-w-[350px] mx-auto">
                <ClinicVideoPlayer
                  src="/videos/glory-clinic-tour.mp4"
                  poster="/videos/glory-clinic-tour-poster.jpg"
                  title="Walk Inside Glory Dental"
                  subtitle="A closer look at our operatories, sterilization room & patient lounge."
                  badge="Clinic Tour"
                  aspectClass="aspect-[9/16]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#573011] leading-tight">
                Designed for Comfort, Precision & Family Care
              </h2>
              <p className="text-sm sm:text-base text-[#343A36] leading-relaxed">
                Step inside our Karyavattom clinic—featuring dedicated adult and paediatric operatories, Glory’s Play Villa for children, a private Mother’s Lounge, NewTom 3D CBCT digital imaging, and Class B hospital-grade sterilization.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  'Dedicated Paediatric Suite & Play Villa',
                  'NewTom 3D CBCT & Digital Scanning',
                  'Class B Autoclave Sterilization Zone',
                  'Private Mother’s Lounge & Family Seating',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#573011] bg-[#FAF5F0] p-3 rounded-xl border border-[#EAE2DB]">
                    <CheckCircle2 className="w-4 h-4 text-[#573011] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#573011] hover:opacity-90 text-white text-xs sm:text-sm font-semibold shadow-subtle transition-all"
                >
                  <span>Book a Clinic Visit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#573011] text-[#573011] hover:bg-[#F5EDE6] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Watch Inauguration & Story</span>
                </a>
              </div>
            </div>
          </div>

          {/* Patient Awareness Posters (Pinterest Masonry) */}
          <div className="space-y-6">
            <SectionHeading
              title="Patient Education & Smile Care Guides"
              subtitle="Helpful visual guides from our specialists on clear aligners, retainers, and everyday oral care."
            />
            <MasonryGallery
              photos={posterPhotos}
              showFilters={false}
              defaultExpanded={true}
            />
          </div>
        </section>
      </Reveal>

      {/* =========================================================================
          FREE SMILE ASSESSMENT (Interactive 3-step Quiz)
          ========================================================================= */}
      <Reveal>
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#573011]">
              Take the Free Smile Assessment
            </h2>
            <p className="text-xs sm:text-sm text-[#747B76]">
              Answer 3 quick questions in 30 seconds to get a personalised specialist recommendation.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#573011] bg-[#F5EDE6] px-3 py-1 rounded-full border border-[#EAE2DB]">
                <Clock className="w-3 h-3" />
                <span>Tap an option below to begin</span>
              </span>
            </div>
          </div>

          <SmileAssessmentQuiz />
        </section>
      </Reveal>

      {/* =========================================================================
          BEFORE & AFTER TRANSFORMATIONS (Interactive Sliders)
          ========================================================================= */}
      <Reveal>
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <SectionHeading
                title="Real Smiles, Real Transformations"
                subtitle="Ethical, documented patient transformations. Drag the center handle left or right to compare before and after."
                centered={false}
              />
            </div>
            <div className="shrink-0 flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#573011] bg-[#F5EDE6] px-3.5 py-2 rounded-full border border-[#EAE2DB]">
                <span>↔ Drag sliders to compare</span>
              </span>
              <a
                href="/before-and-after"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#573011] text-[#573011] hover:bg-[#F5EDE6] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {beforeAfterCases.slice(0, 4).map((c) => (
            <div
              key={c.id}
              className="rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle p-5 sm:p-6 space-y-4 hover:shadow-card transition-shadow"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F5EDE6] text-[#573011]">
                  {c.treatmentType}
                </span>
                <span className="text-xs text-[#747B76] font-medium">
                  Duration: {c.durationText}
                </span>
              </div>

              <h3 className="font-heading text-lg font-bold text-[#573011] line-clamp-1">
                {c.title}
              </h3>

              <BeforeAfterSlider
                beforeImage={c.beforeImage}
                afterImage={c.afterImage}
                aspectRatio="aspect-[16/10]"
              />

              <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed line-clamp-2">
                {c.shortSummary}
              </p>

              <div className="pt-2 border-t border-[#EAE2DB] flex items-center justify-between text-xs">
                <span className="text-[#343A36] font-medium">
                  Specialist: {c.consultantName}
                </span>
                <a
                  href="/before-and-after"
                  className="text-[#573011] font-bold hover:underline flex items-center gap-1"
                >
                  View Case Details <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
      </Reveal>

      {/* =========================================================================
          MEET THE CONSULTANTS (Specialist Preview)
          ========================================================================= */}
      <section className="space-y-8">
        <SectionHeading
          badge="Specialist Team"
          title="The Specialists Behind Your Smile"
          subtitle="Our consultants are seasoned university-affiliated dental surgeons, each holding post-graduate MDS degrees and dedicated to gentle, biological care."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {doctorsData.map((doc) => (
            <div
              key={doc.slug}
              className="rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle overflow-hidden flex flex-col justify-between hover:shadow-card transition-shadow group"
            >
              <div>
                <div className="aspect-[4/5] overflow-hidden bg-[#F5EDE6] relative">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#573011]/90 backdrop-blur-sm text-white text-[11px] font-bold">
                    {doc.experienceYears} Experience
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-heading text-base font-extrabold text-[#573011]">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#573011]">
                    {doc.designation}
                  </p>
                  <p className="text-[11px] text-[#747B76]">
                    {doc.qualifications}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <a
                  href={`/specialists/${doc.slug}`}
                  className="w-full py-2.5 rounded-full border border-[#573011] text-[#573011] hover:bg-[#573011] hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>View Specialist Profile</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          PATIENT REVIEWS & TESTIMONIAL CARDS + GOOGLE REVIEWS
          ========================================================================= */}
      <Reveal>
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <SectionHeading
                title="Trusted by Patients Across Thiruvananthapuram"
                subtitle="Read real patient feedback on our specialist care, clinic hygiene, and comfortable treatment experience."
                centered={false}
              />
            </div>

            {/* Google Reviews Card CTA */}
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white border border-[#EAE2DB] shadow-subtle hover:shadow-card hover:border-[#573011] transition-all group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#FAF5F0] border border-[#EAE2DB] flex items-center justify-center font-heading font-extrabold text-base text-[#573011]">
                G
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="font-heading font-extrabold text-sm text-[#573011]">4.8 / 5.0</span>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#747B76] group-hover:text-[#573011] transition-colors flex items-center gap-1">
                  <span>View Google Reviews &amp; Rate Us</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </a>
          </div>

          {/* Written Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {textTestimonials.map((review) => (
              <div
                key={review.id}
                className="rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle hover:shadow-card hover:border-[#573011]/40 transition-all p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex text-amber-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#573011] bg-[#F5EDE6] px-2.5 py-0.5 rounded-full">
                      <ShieldCheck className="w-3 h-3" />
                      {review.source || 'Google Review'}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#343A36] leading-relaxed">
                    &ldquo;{review.review}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EAE2DB] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#573011] text-white font-heading font-bold text-xs flex items-center justify-center shrink-0">
                    {review.patientName
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <div className="min-w-0">
                    <span className="font-heading font-bold text-xs sm:text-sm text-[#573011] block truncate">
                      {review.patientName}
                    </span>
                    <span className="text-[11px] text-[#747B76] block truncate">
                      {review.treatment} • {review.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#573011] hover:opacity-90 text-white text-xs sm:text-sm font-semibold shadow-subtle transition-all"
            >
              <span>Leave a Google Review</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/testimonials"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#573011] text-[#573011] hover:bg-[#F5EDE6] text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>All Patient Stories &amp; Videos</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </Reveal>

      {/* =========================================================================
          CHARGES & PACKAGES PREVIEW
          ========================================================================= */}
      <section>
        <div className="bg-[#F5EDE6]/60 rounded-3xl p-8 sm:p-12 border border-[#7A4820]/15">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#573011] block mb-1">
                Transparent Pricing
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#573011]">
                Transparent Pricing, No Surprises
              </h2>
              <p className="text-sm text-[#747B76] max-w-xl mt-2">
                We believe in ethical, upfront cost communication. Every patient receives an itemized proposal with clear inclusions and zero hidden fees.
              </p>
            </div>

            <a
              href="/pricing"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#573011] text-white text-xs sm:text-sm font-semibold hover:bg-[#573011] transition-colors"
            >
              <span>See Full Price List (22 Procedures)</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {treatmentPackages.slice(0, 3).map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle p-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#573011] bg-[#F5EDE6] px-2.5 py-0.5 rounded-full">
                      {pkg.badge}
                    </span>
                    <span className="text-sm font-extrabold text-[#573011]">
                      From {pkg.startingPrice}
                    </span>
                  </div>

                  <h4 className="font-heading text-lg font-bold text-[#573011]">
                    {pkg.name}
                  </h4>

                  <p className="text-xs text-[#747B76] leading-relaxed">
                    {pkg.description}
                  </p>

                  <ul className="space-y-2 text-xs text-[#343A36] pt-2 border-t border-[#EAE2DB]">
                    {pkg.inclusions.slice(0, 3).map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#573011] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <a
                    href="/pricing"
                    className="w-full py-2.5 rounded-full bg-[#F8F8F5] hover:bg-[#F5EDE6] text-[#573011] text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                  >
                    <span>View Package Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          THE GLORY EXPERIENCE (4-Step Journey)
          ========================================================================= */}
      <section>
        <div className="bg-white rounded-3xl border border-[#EAE2DB] shadow-card p-8 sm:p-12 lg:p-16">
          <SectionHeading
            badge="The Patient Journey"
            title="Your Anxiety-Free Journey"
            subtitle="Designed from the ground up to eradicate dental fear, guarantee clinical transparency, and ensure lasting health."
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-12 relative">
            {[
              {
                step: '01',
                title: 'Consultation & Diagnosis',
                desc: 'Digital 3D intraoral scan, ultra-low radiation X-rays, and unhurried consultation with your specialist.',
              },
              {
                step: '02',
                title: 'Personalised Treatment Plan',
                desc: 'Clear, itemized proposal detailing procedure alternatives, expected visits, and upfront transparent pricing.',
              },
              {
                step: '03',
                title: 'Comfort-First Treatment',
                desc: 'Computerized painless numbing, Swiss warm-water air-polishing, and calming sensory environment.',
              },
              {
                step: '04',
                title: 'Aftercare & Follow-Up',
                desc: 'Dedicated concierge follow-up, 24/7 emergency support, and lifelong preventive maintenance recall.',
              },
            ].map((st) => (
              <div key={st.step} className="space-y-3 relative">
                <span className="font-heading text-4xl font-extrabold text-[#F5EDE6] block">
                  {st.step}
                </span>
                <h4 className="font-heading text-base font-bold text-[#573011]">
                  {st.title}
                </h4>
                <p className="text-xs text-[#747B76] leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          ADVANCED TECHNOLOGY & SAFETY
          ========================================================================= */}
      <section className="space-y-8">
        <SectionHeading
          badge="Advanced Technology & Safety"
          title="Where Advanced Dentistry Meets Human Empathy"
          subtitle="At Glory Speciality Dental Care, we combine specialist expertise with modern dental technology to make diagnosis and treatment more precise, comfortable, and efficient."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          
          {/* Card 1: Digital Intraoral Scanning */}
          <div className="rounded-3xl bg-white border border-[#EAE2DB] p-6 sm:p-8 shadow-subtle hover:shadow-card hover:border-[#573011] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F5EDE6] text-[#573011] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#573011] block">
                  Precision 3D Diagnostics
                </span>
                <h3 className="font-heading text-xl font-bold text-[#573011]">
                  Digital Intraoral Scanning
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
                We use digital intraoral scanning technology to capture highly accurate three-dimensional impressions of the teeth and oral structures. This provides a more comfortable alternative to conventional impression techniques and supports precise treatment planning for procedures including restorative dentistry, crowns, orthodontic and aligner treatments, and other digital dental workflows.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-[#EAE2DB] space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#573011]">
                <CheckCircle2 className="w-4 h-4 text-[#573011] shrink-0" />
                <span>No messy, gag-inducing putty impressions</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#573011]">
                <CheckCircle2 className="w-4 h-4 text-[#573011] shrink-0" />
                <span>Instant 3D digital visualization & planning</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#573011]">
                <CheckCircle2 className="w-4 h-4 text-[#573011] shrink-0" />
                <span>Flawless fit for crowns, inlays & aligners</span>
              </div>
            </div>
          </div>

          {/* Card 2: Advanced Sterilization & Infection Control */}
          <div className="rounded-3xl bg-white border border-[#EAE2DB] p-6 sm:p-8 shadow-subtle hover:shadow-card hover:border-[#573011] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F5EDE6] text-[#573011] flex items-center justify-center group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#573011] block">
                  Hospital-Grade Hygiene
                </span>
                <h3 className="font-heading text-xl font-bold text-[#573011]">
                  Advanced Sterilization & Infection Control
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
                Patient safety is at the heart of our clinical practice. Our clinic follows stringent infection-control and sterilization protocols, including the use of a Class B autoclave for sterilization of reusable dental instruments. Class B sterilization provides a high standard of instrument sterilization, supporting our commitment to maintaining a clean, safe, and hygienic clinical environment for every patient.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-[#EAE2DB] space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#573011]">
                <CheckCircle2 className="w-4 h-4 text-[#573011] shrink-0" />
                <span>Medical Class B vacuum autoclave cycle</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#573011]">
                <CheckCircle2 className="w-4 h-4 text-[#573011] shrink-0" />
                <span>Vacuum-sealed pouches opened in your presence</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#573011]">
                <CheckCircle2 className="w-4 h-4 text-[#573011] shrink-0" />
                <span>Zero cross-contamination protocols</span>
              </div>
            </div>
          </div>

          {/* Card 3: Technology with a Human Touch */}
          <div className="rounded-3xl bg-white border border-[#EAE2DB] p-6 sm:p-8 shadow-subtle hover:shadow-card hover:border-[#573011] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F5EDE6] text-[#573011] flex items-center justify-center group-hover:scale-110 transition-transform">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#573011] block">
                  Patient-Centred Philosophy
                </span>
                <h3 className="font-heading text-xl font-bold text-[#573011]">
                  Technology with a Human Touch
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
                While we embrace advanced dental technology, our care philosophy is always centred around the patient. We believe that technology should support, not replace, personalized attention, clear communication, and compassionate care. Every treatment plan is thoughtfully designed to meet each patient’s unique oral health needs, ensuring a comfortable and reassuring dental experience.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-[#EAE2DB] space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#573011]">
                <CheckCircle2 className="w-4 h-4 text-[#573011] shrink-0" />
                <span>Personalized, unhurried specialist consultation</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#573011]">
                <CheckCircle2 className="w-4 h-4 text-[#573011] shrink-0" />
                <span>100% upfront transparency & clear dialogue</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#573011]">
                <CheckCircle2 className="w-4 h-4 text-[#573011] shrink-0" />
                <span>Compassionate, comforting chairside manner</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          LEAD MAGNET NO. 2 (Free Dental Health Guide)
          ========================================================================= */}
      <section>
        <div className="rounded-3xl bg-[#573011] text-white p-8 sm:p-12 shadow-card flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-200 block">
              Free Lead Magnet Guide (Downloadable PDF)
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
              10 Things Every Parent Should Know About Their Child’s Dental Health
            </h3>
            <p className="text-xs sm:text-sm text-[#F5EDE6]/90 leading-relaxed">
              Written by Dr. Ananya Sharma, MDS. Learn how airway screening, diet timing, and painless sealants prevent complex orthodontic braces and dental decay.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsGuideModalOpen(true)}
            className="shrink-0 px-6 py-3.5 rounded-full bg-white text-[#573011] hover:bg-[#F5EDE6] text-xs sm:text-sm font-bold flex items-center gap-2 shadow-elevated transition-transform hover:scale-105"
          >
            <Download className="w-4 h-4 text-[#573011]" />
            <span>Download Free Parent Guide</span>
          </button>
        </div>
      </section>

      {/* =========================================================================
          FAQS (Top 5 Accordion)
          ========================================================================= */}
      <section className="space-y-8">
        <SectionHeading
          badge="Answers & Guidance"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about working with Glory Speciality Dental Care."
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {topFaqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-[#EAE2DB] bg-white overflow-hidden shadow-subtle transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-[#573011] hover:text-[#573011]"
                >
                  <span>{faq.question}</span>
                  <div className="shrink-0 w-8 h-8 rounded-full bg-[#F5EDE6] flex items-center justify-center text-[#573011]">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#747B76] leading-relaxed border-t border-[#EAE2DB]/60 bg-[#F8F8F5]/50 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <a
            href="/faqs"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#573011] hover:underline"
          >
            <span>See All Frequently Asked Questions (10+ Topics)</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* =========================================================================
          FOOTER CONSULTATION INTAKE
          ========================================================================= */}
      <section className="pb-12">
        <div className="rounded-3xl lg:rounded-[2.5rem] bg-[#573011] text-white p-8 sm:p-12 lg:p-16 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Let’s Start Your Smile Journey
              </h2>
              <p className="text-xs sm:text-sm text-[#F5EDE6]/80 leading-relaxed max-w-md">
                Book a no-obligation clinical consultation with our specialist team. We will examine your teeth, answer your questions, and formulate a clear, comfortable plan.
              </p>

              <div className="pt-4 space-y-2 text-xs text-[#F5EDE6]/80">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-300" />
                  <span>Direct Line: +91 98765 43210</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-amber-300" />
                  <span>WhatsApp Concierge: +91 98765 43210</span>
                </div>
              </div>
            </div>

            {/* Quick Consultation Request Form */}
            <div className="lg:col-span-6 bg-white text-[#343A36] rounded-2xl p-6 sm:p-8 shadow-card">
              <h4 className="font-heading font-bold text-base text-[#573011] mb-4">
                Request a Consultation
              </h4>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you! Our patient concierge has received your request and will contact you shortly.');
                }}
                className="space-y-3"
              >
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE2DB] text-xs sm:text-sm focus:outline-none focus:border-[#573011]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE2DB] text-xs sm:text-sm focus:outline-none focus:border-[#573011]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE2DB] text-xs sm:text-sm focus:outline-none focus:border-[#573011]"
                  />
                </div>
                <div>
                  <select
                    defaultValue="Choose best for me"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE2DB] text-xs sm:text-sm bg-white focus:outline-none focus:border-[#573011]"
                  >
                    <option value="Choose best for me">Choose best for me</option>
                    {doctorsData.map((doc) => (
                      <option key={doc.slug} value={doc.name}>
                        {doc.name} ({doc.designation.split('|')[0].trim()})
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#573011] hover:opacity-90 text-white text-xs sm:text-sm font-bold shadow-subtle transition-all"
                >
                  Request My Consultation
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Modals */}
      <GuideDownloadModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />

      <VideoModal
        testimonial={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

      <HomeLeadModal />

      </div>
    </div>
  );
}
