'use client';

import React from 'react';
import Link from 'next/navigation';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Award, 
  CheckCircle,
  MessageSquare,
  ArrowRight
} from 'lucide-react';
import { servicesData } from '@/data/services';

export default function Footer() {
  return (
    <footer className="bg-[#573011] text-white pt-16 pb-12 border-t border-[#573011]">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-column footer layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-white/10">
          
          {/* Col 1 & 2: Brand Profile & Philosophy */}
          <div className="lg:col-span-2 space-y-6">
            <a href="/" className="flex items-center gap-3">
              <div className="p-2 rounded-2xl bg-white/95 shadow-md flex items-center justify-center">
                <img
                  src="/images/glory-logo-cropped.png"
                  alt="Glory Speciality Dental Care"
                  className="h-12 w-auto object-contain"
                />
              </div>
            </a>

            <p className="text-white/80 text-sm leading-relaxed max-w-md">
              A premium, specialist-led dental healthcare centre committed to biological tooth preservation, anxiety-conscious treatment protocols, and ethical, transparent oral healthcare for adults and children.
            </p>

            {/* Certifications Badge Row */}
            <div className="pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F5EDE6]/60 block mb-3">
                Recognised & Certified Standards
              </span>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { name: 'ISO 9001:2015', img: '/images/certs/iso-9001.svg' },
                  { name: 'DCI', img: '/images/certs/dci.png' },
                  { name: 'IDA', img: '/images/certs/ida.png' },
                  { name: 'Invisalign Certified', img: '/images/certs/invisalign.svg' },
                ].map((cert) => (
                  <span
                    key={cert.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white text-xs font-semibold text-[#573011] shadow-sm border border-white/20"
                  >
                    <img
                      src={cert.img}
                      alt={cert.name}
                      className="w-5 h-5 object-contain shrink-0"
                    />
                    <span>{cert.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-base text-white uppercase tracking-wider text-xs">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About Our Centre</a></li>
              <li><a href="/services" className="hover:text-white transition-colors">Clinical Services</a></li>
              <li><a href="/technology" className="hover:text-white transition-colors">Technology & Safety</a></li>
              <li><a href="/specialists" className="hover:text-white transition-colors">Meet Our Specialists</a></li>
              <li><a href="/before-and-after" className="hover:text-white transition-colors">Before & After Gallery</a></li>
              <li><a href="/smile-gallery" className="hover:text-white transition-colors">Smile Design Gallery</a></li>
              <li><a href="/pricing" className="hover:text-white transition-colors">Charges & Packages</a></li>
              <li><a href="/case-studies" className="hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="/testimonials" className="hover:text-white transition-colors">Patient Testimonials</a></li>
              <li><a href="/faqs" className="hover:text-white transition-colors">Frequently Asked Questions</a></li>
              <li><a href="/blog" className="hover:text-white transition-colors">Dental Health Journal</a></li>
            </ul>
          </div>

          {/* Col 4: Clinical Services */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-base text-white uppercase tracking-wider text-xs">
              Speciality Treatments
            </h4>
            <ul className="space-y-2 text-sm text-white/75">
              {servicesData.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <a 
                    href={`/services/${s.slug}`} 
                    className="hover:text-white transition-colors line-clamp-1"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a 
                  href="/services" 
                  className="text-amber-300 hover:text-amber-200 font-medium inline-flex items-center gap-1 pt-1"
                >
                  View All 10 Disciplines <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Clinic Hours & Contact */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-base text-white uppercase tracking-wider text-xs">
              Clinic & Appointments
            </h4>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-1" />
                <address className="not-italic text-xs leading-relaxed">
                  Saas Plaza, near Rammus Supermarket,<br />
                  Pullanivila, Karyavattom,<br />
                  Thiruvananthapuram, Kerala 695581
                </address>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                <a href="tel:+919876543210" className="text-xs hover:text-white">
                  +91 98765 43210
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                <a href="mailto:care@glorydental.com" className="text-xs hover:text-white">
                  care@glorydental.com
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-amber-300 shrink-0" />
                <a 
                  href="https://wa.me/919876543210" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs text-amber-300 hover:underline font-medium"
                >
                  Chat with Concierge (WhatsApp)
                </a>
              </div>

              <div className="pt-2 border-t border-white/10">
                <div className="flex items-start gap-2.5 text-xs text-white/70">
                  <Clock className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">By Appointment Only:</span>
                    <span>Mon – Sat: 9:00 AM – 8:00 PM</span><br />
                    <span>Sunday: 10:00 AM – 2:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal, Ethics & Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} Glory Speciality Dental Care. All rights reserved. Registered under Clinical Establishments Act.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms-conditions" className="hover:text-white transition-colors">Terms of Care</a>
            <a href="/smile-assessment" className="hover:text-white transition-colors text-amber-300">Smile Assessment</a>
            <a href="https://maps.app.goo.gl/h5v8EJ1pTq7HHLgj9?g_st=aw" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Directions</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
