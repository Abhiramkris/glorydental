'use client';

import React from 'react';
import { 
  ShieldCheck, 
  HeartHandshake, 
  Award, 
  CheckCircle2, 
  Sparkles, 
  Calendar,
  Building,
  Activity,
  ArrowRight,
  Smile,
  Users,
  Target,
  Cpu
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { useBooking } from '@/components/AppShell';

export default function AboutPage() {
  const { openBooking } = useBooking();

  const whyChoosePoints = [
    {
      title: 'Patient-Focused Planning',
      desc: 'Patient-focused and personalised treatment planning tailored to your unique anatomical and lifestyle needs.',
      icon: Users,
    },
    {
      title: 'Modern Technology',
      desc: 'Modern technology and contemporary dental techniques including microscopic operating tools and 3D digital imaging.',
      icon: Sparkles,
    },
    {
      title: 'Comprehensive Care',
      desc: 'Comprehensive dental care for children and adults under one coordinated specialist roof.',
      icon: Building,
    },
    {
      title: 'Early Intervention',
      desc: 'Emphasis on prevention and early intervention to protect natural dentition and guide healthy airway development.',
      icon: Activity,
    },
    {
      title: 'Family Environment',
      desc: 'Comfortable, friendly, and family-oriented environment designed to make every visit calm and welcoming.',
      icon: HeartHandshake,
    },
    {
      title: 'Safety & Precision',
      desc: 'Focus on safety, precision, and long-term results through hospital-grade sterilization and evidence-based protocols.',
      icon: ShieldCheck,
    },
    {
      title: 'Clear Communication',
      desc: 'Clear communication and ethical treatment recommendations with 100% upfront transparency and zero overtreatment.',
      icon: Target,
    },
  ];

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <SectionHeading
          badge="About Us • Glory Speciality Dental Care"
          title="Where Expertise Meets Compassionate Dental Care"
          subtitle="Glory Speciality Dental Care — Caring for your smile, every step of the way."
        />
      </div>

      {/* Split Hero Story */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-[#343A36] leading-relaxed">
          <span className="text-xs font-bold uppercase tracking-wider text-[#075638] block">
            Our Purpose & Philosophy
          </span>

          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#06452F] leading-snug">
            At Glory Speciality Dental Care, we believe that a healthy smile is an essential part of a healthy and confident life.
          </h2>

          <p className="text-[#343A36] leading-relaxed">
            Our goal is to provide comprehensive, ethical, and patient-centred dental care in a comfortable and welcoming environment.
          </p>

          <p className="text-[#343A36] leading-relaxed">
            We combine modern dental technology, advanced treatment techniques, and personalised care to deliver high-quality dental treatment for patients of all age groups. From preventive and routine dental care to specialised procedures, our approach focuses on accurate diagnosis, minimally invasive treatment, and long-term oral health.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#06452F] hover:bg-[#075638] text-white text-sm font-semibold transition-all shadow-subtle group"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl overflow-hidden border-2 border-[#075638] shadow-card aspect-[4/3] bg-[#E7F0E9]">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80"
              alt="Glory Speciality Dental Care contemporary clinical operatory"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>

      {/* Comprehensive Dental Care Under One Roof */}
      <div className="rounded-3xl bg-white border border-[#E5EAE5] shadow-card p-8 sm:p-12 space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#075638] block">
            Integrated Clinical Services
          </span>
          <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#06452F]">
            Comprehensive Dental Care Under One Roof
          </h3>
          <p className="text-sm sm:text-base text-[#343A36] leading-relaxed">
            Our services include preventive dentistry, restorative treatments, root canal therapy, dental implants, orthodontic and aligner treatments, paediatric dentistry, aesthetic dentistry, gum care, and advanced dental procedures. We also place special emphasis on early diagnosis and treatment, particularly in children, helping establish healthy dental habits and preventing future dental problems.
          </p>
        </div>

        {/* Highlight Quote Box */}
        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-[#E7F0E9] via-[#F0F5F1] to-[#E7F0E9] border border-[#267653]/20">
          <p className="font-heading text-base sm:text-xl font-bold text-[#06452F] leading-relaxed italic text-center">
            &ldquo;For us, dentistry is not simply about treating teeth—it is about understanding each patient’s individual needs and creating a treatment experience built on trust, transparency, comfort, and excellence.&rdquo;
          </p>
        </div>
      </div>

      {/* Why Choose Glory Speciality Dental Care? */}
      <div className="space-y-8">
        <SectionHeading
          badge="The Glory Difference"
          title="Why Choose Glory Speciality Dental Care?"
          subtitle="Seven core pillars that define our commitment to excellence for you and your family."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
          {whyChoosePoints.map((point, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-[#E5EAE5] shadow-subtle space-y-3.5 hover:border-[#075638] hover:shadow-card transition-all"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#E7F0E9] text-[#075638] flex items-center justify-center">
                <point.icon className="w-5 h-5" />
              </div>
              <h4 className="font-heading text-base font-bold text-[#06452F]">
                {point.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
                {point.desc}
              </p>
            </div>
          ))}

          {/* 7th pillar / summary card spanning on larger displays */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-[#06452F] to-[#075638] text-white shadow-card flex flex-col justify-between md:col-span-2 lg:col-span-2 space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A7F3D0]">
                Our Continuous Pledge
              </span>
              <h4 className="font-heading text-lg sm:text-xl font-extrabold text-white">
                Every Smile Matters at Glory Speciality Dental Care
              </h4>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                We are committed to making quality dental care accessible, comfortable, and reassuring—while helping our patients achieve and maintain a healthy, beautiful smile for years to come.
              </p>
            </div>
            <p className="text-xs font-bold text-[#E7F0E9] tracking-wide pt-2 border-t border-white/20">
              Glory Speciality Dental Care — Caring for your smile, every step of the way.
            </p>
          </div>
        </div>
      </div>

      {/* Advanced Technology & Safety */}
      <div className="space-y-8">
        <SectionHeading
          badge="Clinical Excellence & Protocols"
          title="Advanced Technology & Safety"
          subtitle="At Glory Speciality Dental Care, we combine specialist expertise with modern dental technology to make diagnosis and treatment more precise, comfortable, and efficient."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          
          {/* Digital Intraoral Scanning */}
          <div className="rounded-3xl bg-white border border-[#E5EAE5] p-6 sm:p-8 shadow-subtle space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#E7F0E9] text-[#075638] flex items-center justify-center">
              <Cpu className="w-6 h-6" />
            </div>
            <h4 className="font-heading text-lg sm:text-xl font-bold text-[#06452F]">
              Digital Intraoral Scanning
            </h4>
            <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
              We use digital intraoral scanning technology to capture highly accurate three-dimensional impressions of the teeth and oral structures. This provides a more comfortable alternative to conventional impression techniques and supports precise treatment planning for procedures including restorative dentistry, crowns, orthodontic and aligner treatments, and other digital dental workflows.
            </p>
          </div>

          {/* Advanced Sterilization & Infection Control */}
          <div className="rounded-3xl bg-white border border-[#E5EAE5] p-6 sm:p-8 shadow-subtle space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#E7F0E9] text-[#075638] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-heading text-lg sm:text-xl font-bold text-[#06452F]">
              Advanced Sterilization & Infection Control
            </h4>
            <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
              Patient safety is at the heart of our clinical practice. Our clinic follows stringent infection-control and sterilization protocols, including the use of a Class B autoclave for sterilization of reusable dental instruments. Class B sterilization provides a high standard of instrument sterilization, supporting our commitment to maintaining a clean, safe, and hygienic clinical environment for every patient.
            </p>
          </div>

          {/* Technology with a Human Touch */}
          <div className="rounded-3xl bg-white border border-[#E5EAE5] p-6 sm:p-8 shadow-subtle space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#E7F0E9] text-[#075638] flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h4 className="font-heading text-lg sm:text-xl font-bold text-[#06452F]">
              Technology with a Human Touch
            </h4>
            <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
              While we embrace advanced dental technology, our care philosophy is always centred around the patient. We believe that technology should support, not replace, personalized attention, clear communication, and compassionate care. Every treatment plan is thoughtfully designed to meet each patient’s unique oral health needs, ensuring a comfortable and reassuring dental experience.
            </p>
          </div>

        </div>
      </div>

      {/* Verified Accreditations */}
      <div className="rounded-3xl bg-[#E7F0E9]/60 border border-[#267653]/15 p-8 sm:p-12 space-y-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#075638] block text-center">
          Recognised & Certified Standards
        </span>
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#06452F] text-center">
          Our Certifications & Clinical Affiliations
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center justify-items-center text-center pt-2">
          {[
            'ISO 9001:2015 Quality Management',
            'Dental Council of India (DCI)',
            'Indian Dental Association (IDA)',
            'Indian Endodontic Society (IES)',
            'Indian Society of Periodontology',
            'Certified Invisalign Provider',
          ].map((cert, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white border border-[#E5EAE5] shadow-subtle w-full text-xs font-semibold text-[#06452F]">
              <ShieldCheck className="w-5 h-5 text-emerald-600 mx-auto mb-1.5" />
              <span>{cert}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Facility Gallery */}
      <div className="space-y-6">
        <SectionHeading
          badge="Tour Our Centre"
          title="Modern Experience Centre & Operating Suites"
          subtitle="Engineered with hospital-grade clean air standards, acoustic noise reduction, and sterile instrument zoning."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
          <div className="rounded-3xl overflow-hidden aspect-[4/3] bg-[#E7F0E9] border border-[#E5EAE5]">
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80"
              alt="Waiting Lounge at Glory Dental"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-3xl overflow-hidden aspect-[4/3] bg-[#E7F0E9] border border-[#E5EAE5]">
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80"
              alt="Microscopic Operatory"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-3xl overflow-hidden aspect-[4/3] bg-[#E7F0E9] border border-[#E5EAE5]">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80"
              alt="Sterilization Wing"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="rounded-3xl bg-[#06452F] text-white p-8 sm:p-12 text-center space-y-4">
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
          Experience the Difference in Person
        </h3>
        <p className="text-xs sm:text-sm text-[#E7F0E9]/80 max-w-xl mx-auto leading-relaxed">
          Step into our clinic. Feel the care, see the technology, and experience the comfort of a Glory Speciality Dental Care visit firsthand.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => openBooking()}
            className="px-8 py-3.5 rounded-full bg-white text-[#06452F] hover:bg-[#E7F0E9] font-bold text-xs sm:text-sm shadow-elevated transition-transform hover:scale-105"
          >
            Book a Visit to Our Clinic
          </button>
        </div>
      </div>

    </div>
  );
}
