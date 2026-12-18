import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { 
  Scan, 
  ShieldCheck, 
  HeartHandshake, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  Activity, 
  Clock, 
  Check, 
  HelpCircle,
  Stethoscope,
  Smile,
  Zap,
  Info
} from 'lucide-react';
import BookingTriggerButton from '@/components/BookingTriggerButton';

export const metadata: Metadata = {
  title: 'Advanced Dental Technology & Safety | Glory Speciality Dental Care',
  description: 'Discover modern digital dentistry at Glory Speciality Dental Care. High-precision 3D digital intraoral scanning and Class B autoclave hospital-grade sterilization.',
  alternates: {
    canonical: 'https://glorydental.com/technology',
  },
  openGraph: {
    title: 'Advanced Dental Technology & Safety | Glory Speciality Dental Care',
    description: 'Discover modern digital dentistry at Glory Speciality Dental Care. High-precision 3D digital intraoral scanning and Class B autoclave hospital-grade sterilization.',
    url: 'https://glorydental.com/technology',
    siteName: 'Glory Speciality Dental Care',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://glorydental.com/images/hero-clinic-fullscreen.jpg',
        width: 1200,
        height: 630,
        alt: 'Glory Speciality Dental Care Advanced Technology and Safety Operatory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Advanced Dental Technology & Safety | Glory Speciality Dental Care',
    description: 'Discover modern digital dentistry at Glory Speciality Dental Care. High-precision 3D digital intraoral scanning and Class B autoclave hospital-grade sterilization.',
    images: ['https://glorydental.com/images/hero-clinic-fullscreen.jpg'],
  },
};

export default function TechnologyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': 'https://glorydental.com/technology/#webpage',
        url: 'https://glorydental.com/technology',
        name: 'Advanced Dental Technology & Safety | Glory Speciality Dental Care',
        description:
          'Discover modern digital dentistry at Glory Speciality Dental Care. High-precision 3D digital intraoral scanning and Class B autoclave hospital-grade sterilization.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://glorydental.com/#website',
          name: 'Glory Speciality Dental Care',
          url: 'https://glorydental.com',
        },
        about: [
          {
            '@type': 'MedicalProcedure',
            name: 'Digital Intraoral 3D Scanning',
            description:
              'Accurate three-dimensional digital impressions of teeth and oral structures for restorative dentistry, crowns, and orthodontic aligners without conventional putty trays.',
          },
          {
            '@type': 'MedicalProcedure',
            name: 'Class B Autoclave Instrument Sterilization',
            description:
              'Hospital-grade fractionated vacuum steam sterilization ensuring 100% microbiological safety across all reusable dental instruments.',
          },
        ],
      },
      {
        '@type': 'Dentist',
        '@id': 'https://glorydental.com/#organization',
        name: 'Glory Speciality Dental Care',
        url: 'https://glorydental.com',
        telephone: '+91 98765 43210',
        hasMap: 'https://maps.app.goo.gl/h5v8EJ1pTq7HHLgj9?g_st=aw',
        sameAs: ['https://share.google/1BicT6NzrYhEIBEvH'],
        address: {
          '@type': 'PostalAddress',
          streetAddress: "SAAS Plaza, Near Rammu's Supermarket, Pullanivila, Karyavattom P.O.",
          addressLocality: 'Thiruvananthapuram',
          addressRegion: 'Kerala',
          postalCode: '695581',
          addressCountry: 'IN',
        },
        priceRange: '₹₹',
      },
    ],
  };

  return (
    <article className="space-y-16 py-10 sm:py-14">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Header Section */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#573011] rounded-3xl text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-elevated">
          {/* Subtle Ambient Background */}
          <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-amber-600/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 rounded-full bg-amber-700/10 blur-3xl pointer-events-none" />

          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="text-xs text-white/70 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-amber-300 font-medium">Technology & Safety</span>
          </nav>

          <div className="max-w-3xl space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-amber-200 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              <span>Modern Clinical Infrastructure</span>
            </div>

            {/* Exactly one H1 tag */}
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Advanced Dental Technology & Safety at Glory Speciality Dental Care
            </h1>

            {/* Exact introductory copy preserved */}
            <p className="text-white/85 text-base sm:text-lg lg:text-xl leading-relaxed">
              At Glory Speciality Dental Care, we combine specialist expertise with modern dental technology to make diagnosis and treatment more precise, comfortable, and efficient.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <BookingTriggerButton 
                label="Book Specialist Consultation" 
                variant="primary" 
                className="bg-[#573011] hover:bg-[#573011] text-white border border-amber-600/30" 
              />
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl py-3 px-6 text-sm font-semibold bg-white/10 text-white hover:bg-white/20 border border-white/15 transition-all"
              >
                <span>Explore All Treatments</span>
                <ArrowRight className="w-4 h-4 text-amber-200" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 1: Digital Intraoral Scanning */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#EAE2DB] p-8 sm:p-12 lg:p-14 shadow-subtle grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5EDE6] text-[#573011] text-xs font-bold uppercase tracking-wider">
              <Scan className="w-3.5 h-3.5" />
              <span>Diagnostic Precision</span>
            </div>

            {/* Exactly H2 tag */}
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#573011] tracking-tight">
              Digital Intraoral Scanning
            </h2>

            {/* Exact user copy preserved */}
            <p className="text-[#343A36] text-base sm:text-lg leading-relaxed">
              We use digital intraoral scanning technology to capture highly accurate three-dimensional impressions of the teeth and oral structures. This provides a more comfortable alternative to conventional impression techniques and supports precise treatment planning for procedures including restorative dentistry, crowns, orthodontic and aligner treatments, and other digital dental workflows.
            </p>

            {/* Diagnostic Clinical Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#F8F8F5] border border-[#EAE2DB]/70 space-y-2">
                <div className="flex items-center gap-2 text-[#573011] font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#573011] flex-shrink-0" />
                  <span>No Gag-Reflex Impressions</span>
                </div>
                <p className="text-xs text-[#747B76] leading-relaxed">
                  Eliminates messy impression putty and trays, providing a quick, gentle optical scan in minutes.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F8F5] border border-[#EAE2DB]/70 space-y-2">
                <div className="flex items-center gap-2 text-[#573011] font-bold text-sm">
                  <Layers className="w-4 h-4 text-[#573011] flex-shrink-0" />
                  <span>Sub-Millimetre Accuracy</span>
                </div>
                <p className="text-xs text-[#747B76] leading-relaxed">
                  Generates true-to-life 3D digital models for accurate crown margins and clear aligner simulation.
                </p>
              </div>
            </div>

            {/* Contextual Internal Links */}
            <div className="pt-2 border-t border-[#EAE2DB] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#747B76]">
              <span className="font-semibold text-[#573011]">Direct Treatment Applications:</span>
              <Link 
                href="/services/root-canal-conservative-dentistry" 
                className="font-medium text-[#573011] hover:underline"
              >
                Restorative Dentistry →
              </Link>
              <Link 
                href="/services/conservative-restorative-dentistry" 
                className="font-medium text-[#573011] hover:underline"
              >
                Crowns & Bridges →
              </Link>
              <Link 
                href="/services/orthodontics-braces-aligners" 
                className="font-medium text-[#573011] hover:underline"
              >
                Clear Aligners & Invisalign® →
              </Link>
            </div>
          </div>

          {/* Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated border border-[#EAE2DB] bg-[#573011]/5 group">
              <img
                src="/images/gallery/interior/cbct-opg-suite.jpg"
                alt="NewTom 3D CBCT and Digital Imaging Suite at Glory Speciality Dental Care"
                className="w-full h-80 sm:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#573011]/90 via-[#573011]/30 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-200">
                  Digital Dental Workflow
                </span>
                <p className="text-sm font-medium text-white/90 mt-1">
                  Immediate 3D visualisation for patient consultations and digital smile simulations.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Feature Section 2: Advanced Sterilization & Infection Control */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#EAE2DB] p-8 sm:p-12 lg:p-14 shadow-subtle grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Visual Showcase Card */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-[#EAE2DB] shadow-subtle">
              <img
                src="/images/gallery/interior/class-b-autoclave.jpg"
                alt="Woson Class B Autoclave and sterilization pouch sealing unit at Glory Speciality Dental Care"
                className="w-full h-56 object-cover"
                loading="lazy"
              />
            </div>
            <div className="rounded-2xl bg-[#573011] p-8 text-white space-y-6 shadow-elevated relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-300/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/15">
                  <ShieldCheck className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-white">Class B Autoclave Protocol</h3>
                  <span className="text-xs text-amber-200 font-medium">Hospital-Grade Sterilization</span>
                </div>
              </div>

              <p className="text-xs text-white/80 leading-relaxed">
                European Standard EN 13060 compliant fractionated vacuum technology. Deep steam penetration across hollow, porous, and complex surgical instruments.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  'Triple Fractionated Pulse Vacuum Cycle',
                  'Sealed sterile instrument pouches opened in front of patient',
                  'Strict chemical & biological spore monitoring indicators',
                  'Multi-barrier operatory surface sanitisation between visits',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-white/90">
                    <Check className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10">
                <div className="flex items-center justify-between text-xs text-amber-200">
                  <span className="font-semibold">Sterility Assurance Level (SAL)</span>
                  <span className="font-bold">10⁻⁶ Medical Standard</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5EDE6] text-[#573011] text-xs font-bold uppercase tracking-wider border border-[#EADBD0]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#573011]" />
              <span>Safety & Hygiene Standards</span>
            </div>

            {/* Exactly H2 tag */}
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#573011] tracking-tight">
              Advanced Sterilization & Infection Control
            </h2>

            {/* Exact user copy preserved */}
            <div className="space-y-4 text-[#343A36] text-base sm:text-lg leading-relaxed">
              <p>
                Patient safety is at the heart of our clinical practice. Our clinic follows stringent infection-control and sterilization protocols, including the use of a Class B autoclave for sterilization of reusable dental instruments.
              </p>
              <p>
                Class B sterilization provides a high standard of instrument sterilization, supporting our commitment to maintaining a clean, safe, and hygienic clinical environment for every patient.
              </p>
            </div>

            {/* Key Clinical Safety Factors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#F8F8F5] border border-[#EAE2DB] flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#EADBD0] flex items-center justify-center flex-shrink-0 text-[#573011] font-bold text-xs">
                  01
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#573011]">Class B Autoclave Cycle</h4>
                  <p className="text-[11px] text-[#747B76] mt-0.5 leading-relaxed">
                    Fractionated pre-vacuum eliminates cold air pockets for complete microbial eradication.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8F8F5] border border-[#EAE2DB] flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#EADBD0] flex items-center justify-center flex-shrink-0 text-[#573011] font-bold text-xs">
                  02
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#573011]">Single-Use Disposables</h4>
                  <p className="text-[11px] text-[#747B76] mt-0.5 leading-relaxed">
                    Gloves, suction tips, patient drapes, and bibs are 100% single-use and ethically discarded.
                  </p>
                </div>
              </div>
            </div>

            {/* Contextual Internal Links */}
            <div className="pt-2 border-t border-[#EAE2DB] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#747B76]">
              <span className="font-semibold text-[#573011]">Learn more about our standards:</span>
              <Link href="/about" className="font-medium text-[#573011] hover:underline">
                About Our Clinic Protocols →
              </Link>
              <Link href="/specialists" className="font-medium text-[#573011] hover:underline">
                Specialist Qualifications →
              </Link>
              <Link href="/faqs" className="font-medium text-[#573011] hover:underline">
                Sterilization FAQs →
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* Feature Section 3: Technology with a Human Touch */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#F8F8F5] to-[#F5EDE6]/60 rounded-3xl border border-[#EAE2DB] p-8 sm:p-12 lg:p-16 shadow-subtle">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#573011] text-xs font-bold uppercase tracking-wider shadow-sm border border-[#EAE2DB]">
              <HeartHandshake className="w-4 h-4 text-[#573011]" />
              <span>Compassionate Oral Healthcare</span>
            </div>

            {/* Exactly H2 tag */}
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#573011] tracking-tight">
              Technology with a Human Touch
            </h2>

            {/* Exact user copy preserved */}
            <p className="text-[#343A36] text-base sm:text-lg lg:text-xl leading-relaxed">
              While advanced technology plays an important role in modern dentistry, our priority remains patient-focused care. We take the time to explain treatment options clearly, understand patient concerns, and ensure that every visit is as comfortable, stress-free, and transparent as possible.
            </p>

            {/* Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 text-left">
              <div className="bg-white rounded-2xl p-6 border border-[#EAE2DB] shadow-sm space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#F5EDE6] flex items-center justify-center text-[#573011]">
                  <Smile className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-base text-[#573011]">Transparent Clarity</h3>
                <p className="text-xs text-[#747B76] leading-relaxed">
                  We walk you through high-definition 3D scans on-screen so you understand every diagnosis before starting.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[#EAE2DB] shadow-sm space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#F5EDE6] flex items-center justify-center text-[#573011]">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-base text-[#573011]">Unrushed Consultations</h3>
                <p className="text-xs text-[#747B76] leading-relaxed">
                  Dedicated specialist time allocated to every patient to answer questions and ensure comfortable, gentle treatment.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[#EAE2DB] shadow-sm space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#F5EDE6] flex items-center justify-center text-[#573011]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-base text-[#573011]">Ethical Treatment</h3>
                <p className="text-xs text-[#747B76] leading-relaxed">
                  Minimal intervention dentistry focused on preserving your natural teeth with clear, upfront cost transparency.
                </p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <BookingTriggerButton 
                label="Book an Appointment" 
                variant="primary" 
                className="w-full sm:w-auto text-base py-3.5 px-8" 
              />
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl py-3.5 px-8 text-base font-semibold bg-white text-[#573011] hover:bg-[#F8F8F5] border border-[#EAE2DB] shadow-sm transition-all"
              >
                <span>Visit Glory Dental Clinic</span>
                <ArrowRight className="w-4 h-4 text-[#573011]" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Structured FAQ Section */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-[#EAE2DB] pt-12 space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#573011]">
                Common Questions
              </span>
              <h3 className="font-heading text-2xl font-bold text-[#573011] mt-1">
                Technology & Safety Frequently Asked Questions
              </h3>
            </div>
            <Link
              href="/faqs"
              className="text-xs font-bold text-[#573011] hover:underline hidden sm:inline-flex items-center gap-1"
            >
              <span>View All 15+ Clinic FAQs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#EAE2DB] space-y-3">
              <h4 className="font-heading font-bold text-sm text-[#573011] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#573011] flex-shrink-0" />
                What is a Class B Autoclave?
              </h4>
              <p className="text-xs text-[#747B76] leading-relaxed">
                A Class B autoclave is the highest hospital-grade steam sterilizer standard in medical and dental care. It utilizes fractionated pre-vacuum pulses to guarantee total sterilization of all surgical and dental instruments.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#EAE2DB] space-y-3">
              <h4 className="font-heading font-bold text-sm text-[#573011] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#573011] flex-shrink-0" />
                How does 3D digital scanning feel?
              </h4>
              <p className="text-xs text-[#747B76] leading-relaxed">
                Intraoral scanning is completely painless, fast, and radiation-free. A handheld optical wand glides over your teeth, avoiding gooey impression paste and eliminating gag reflexes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#EAE2DB] space-y-3">
              <h4 className="font-heading font-bold text-sm text-[#573011] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#573011] flex-shrink-0" />
                How are instruments handled between patients?
              </h4>
              <p className="text-xs text-[#747B76] leading-relaxed">
                All reusable instruments undergo ultrasonic cleaning, thermal disinfection, sealed medical pouching, Class B autoclaving, and are unsealed strictly in the operatory in front of you.
              </p>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
