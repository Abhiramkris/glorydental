'use client';

import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  ShieldCheck, 
  CheckCircle2, 
  Calendar,
  AlertCircle 
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { servicesData } from '@/data/services';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(servicesData[0].title);
  const [concern, setConcern] = useState('');
  const [contactMethod, setContactMethod] = useState<'Phone' | 'WhatsApp' | 'Email'>('WhatsApp');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMessage('Please fill in your name, phone, and email address.');
      return;
    }
    setErrorMessage('');
    setIsSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <SectionHeading
          badge="Patient Concierge"
          title="Contact Glory Speciality Dental Care"
          subtitle="Whether you are ready to book a consultation or simply have a question about our procedures, our clinical desk is here to assist you."
        />
      </div>

      {/* Main 2-Column: Booking Form vs Direct Contact & Clinic Visit */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Book a Private Consultation Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EAE2DB] shadow-card p-6 sm:p-10 space-y-6">
          <div className="space-y-1">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#573011]">
              Book a Private Consultation
            </h3>
            <p className="text-xs sm:text-sm text-[#747B76]">
              Appointments are strictly reserved one-on-one. Fill out your details below and our patient concierge will confirm your slot.
            </p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-[#573011] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikramaditya Sen"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EAE2DB] text-xs sm:text-sm focus:outline-none focus:border-[#573011]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#573011] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#EAE2DB] text-xs sm:text-sm focus:outline-none focus:border-[#573011]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#573011] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="vikram@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#EAE2DB] text-xs sm:text-sm focus:outline-none focus:border-[#573011]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#573011] mb-1">
                  Project Type / Treatment of Interest
                </label>
                <select
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EAE2DB] text-xs sm:text-sm bg-white focus:outline-none focus:border-[#573011]"
                >
                  {servicesData.map((s) => (
                    <option key={s.slug} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#573011] mb-1">
                  Tell us about your concern or symptoms
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Sensitivity to cold water on lower left side, or interested in adult smile makeover..."
                  value={concern}
                  onChange={(e) => setConcern(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EAE2DB] text-xs sm:text-sm focus:outline-none focus:border-[#573011]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#573011] mb-1.5">
                  Preferred Contact Method:
                </span>
                <div className="flex gap-4">
                  {(['WhatsApp', 'Phone', 'Email'] as const).map((method) => (
                    <label key={method} className="flex items-center gap-1.5 text-xs text-[#343A36] cursor-pointer">
                      <input
                        type="radio"
                        name="method"
                        checked={contactMethod === method}
                        onChange={() => setContactMethod(method)}
                        className="text-[#573011] focus:ring-[#573011]"
                      />
                      <span>{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              {errorMessage && (
                <p className="text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#573011] hover:bg-[#573011] text-white text-xs sm:text-sm font-bold shadow-subtle transition-all"
              >
                Request a Consultation
              </button>

              <p className="text-[11px] text-[#747B76] text-center pt-1 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#573011]" />
                Your contact details are strictly confidential under medical confidentiality laws.
              </p>
            </form>
          ) : (
            <div className="p-8 rounded-2xl bg-[#F5EDE6] border border-[#7A4820]/30 text-center space-y-3 animate-in zoom-in-95">
              <CheckCircle2 className="w-12 h-12 text-[#573011] mx-auto" />
              <h4 className="font-heading text-xl font-bold text-[#573011]">
                Thank You, {name}!
              </h4>
              <p className="text-xs sm:text-sm text-[#343A36]">
                Your consultation request for <strong>{treatment}</strong> has been received by our clinical desk.
              </p>
              <p className="text-xs text-[#747B76]">
                Our patient concierge will confirm your slot via {contactMethod} within 2 hours.
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Direct Contact Details & Visit Our Clinic */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Reach Us Directly Card */}
          <div className="rounded-3xl bg-white border border-[#EAE2DB] shadow-card p-6 sm:p-8 space-y-5">
            <h4 className="font-heading text-lg font-bold text-[#573011]">
              Reach Us Directly
            </h4>

            <div className="space-y-4 text-xs sm:text-sm text-[#343A36]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#573011] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#573011]">Clinical Address:</strong>
                  <address className="not-italic text-[#747B76] leading-relaxed">
                    Glory Speciality Dental Care<br />
                    Saas Plaza, near Rammus Supermarket,<br />
                    Pullanivila, Karyavattom,<br />
                    Thiruvananthapuram, Kerala 695581, India
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#573011] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#573011]">Telephone:</strong>
                  <a href="tel:+919876543210" className="text-[#747B76] hover:text-[#573011]">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#573011] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#573011]">Email:</strong>
                  <a href="mailto:care@glorydental.com" className="text-[#747B76] hover:text-[#573011]">
                    care@glorydental.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-[#573011] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#573011]">WhatsApp Concierge:</strong>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#573011] font-semibold hover:underline"
                  >
                    +91 98765 43210 (Direct Chat)
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EAE2DB] flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#573011] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="block text-[#573011]">Operating Hours:</strong>
                  <span className="text-[#573011] font-bold block">Strictly By Appointment Only</span>
                  <span className="text-[#747B76]">Monday – Saturday: 9:00 AM – 8:00 PM</span><br />
                  <span className="text-[#747B76]">Sunday: 10:00 AM – 2:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Visit Our Clinic Reassurance */}
          <div className="rounded-3xl bg-[#F5EDE6] border border-[#7A4820]/20 p-6 sm:p-8 space-y-3">
            <h4 className="font-heading text-base font-bold text-[#573011]">
              Visit Our Experience Centre
            </h4>
            <p className="text-xs sm:text-sm text-[#343A36] leading-relaxed">
              Step into our clinic. Feel the care, see the technology, and experience the comfort of a Glory Speciality Dental Care visit firsthand. Valet parking and wheelchair access are available on premises.
            </p>
          </div>

        </div>

      </div>

      {/* Embedded Map Section */}
      <div className="rounded-3xl bg-white border border-[#EAE2DB] shadow-card overflow-hidden">
        <div className="p-6 border-b border-[#EAE2DB] flex items-center justify-between">
          <div>
            <h4 className="font-heading font-bold text-base text-[#573011]">
              Location & Transit Map
            </h4>
            <p className="text-xs text-[#747B76]">
              Saas Plaza, near Rammus Supermarket, Pullanivila, Karyavattom, Thiruvananthapuram.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://share.google/1BicT6NzrYhEIBEvH"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#573011] hover:underline"
            >
              Google Reviews →
            </a>
            <a
              href="https://maps.app.goo.gl/h5v8EJ1pTq7HHLgj9?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#573011] hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
        <div className="w-full h-72 sm:h-96 bg-[#F5EDE6] relative flex items-center justify-center">
          <iframe
            title="Glory Speciality Dental Care Location Map"
            src="https://maps.google.com/maps?q=Glory%20Speciality%20Dental%20Care%2C%20Saas%20Plaza%2C%20Karyavattom%2C%20Thiruvananthapuram&t=&z=16&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0 transition-all"
            loading="lazy"
          />
        </div>
      </div>

    </div>
  );
}
