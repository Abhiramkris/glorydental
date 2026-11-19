'use client';

import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  MessageSquare, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { doctorsData } from '@/data/doctors';
import { servicesData } from '@/data/services';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedDoctor?: string;
  preselectedService?: string;
}

export default function AppointmentModal({
  isOpen,
  onClose,
  preselectedDoctor,
  preselectedService,
}: AppointmentModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState(preselectedService || servicesData[0].title);
  const [selectedDoctor, setSelectedDoctor] = useState(preselectedDoctor || 'Any Available Specialist');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (10:00 AM – 1:00 PM)');
  const [notes, setNotes] = useState('');
  const [contactMethod, setContactMethod] = useState<'Phone' | 'WhatsApp' | 'Email'>('WhatsApp');
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setErrorMessage('Please fill in your name, contact phone, and email.');
      return;
    }
    setErrorMessage('');
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-3xl border border-[#E5EAE5] shadow-elevated p-6 sm:p-8 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#747B76] hover:bg-[#F8F8F5] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div>
            <div className="flex items-center gap-2 text-[#075638] mb-1">
              <Calendar className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Priority Clinical Consultation</span>
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#06452F] mb-2">
              Book a Consultation
            </h3>

            <p className="text-xs sm:text-sm text-[#747B76] mb-6">
              Our clinical desk operates strictly by appointment to guarantee unhurried one-on-one attention and zero waiting time.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-semibold text-[#06452F] mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anand Murthy"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5EAE5] text-xs sm:text-sm focus:outline-none focus:border-[#075638]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5EAE5] text-xs sm:text-sm focus:outline-none focus:border-[#075638]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="anand@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5EAE5] text-xs sm:text-sm focus:outline-none focus:border-[#075638]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">
                    Treatment of Interest
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E5EAE5] text-xs sm:text-sm bg-white focus:outline-none focus:border-[#075638]"
                  >
                    {servicesData.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">
                    Preferred Specialist
                  </label>
                  <select
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E5EAE5] text-xs sm:text-sm bg-white focus:outline-none focus:border-[#075638]"
                  >
                    <option value="Any Available Specialist">Any Available Specialist</option>
                    {doctorsData.map((doc) => (
                      <option key={doc.slug} value={doc.name}>
                        {doc.name} ({doc.designation.split('&')[0]})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E5EAE5] text-xs sm:text-sm bg-white focus:outline-none focus:border-[#075638]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E5EAE5] text-xs sm:text-sm bg-white focus:outline-none focus:border-[#075638]"
                  >
                    <option value="Morning (10:00 AM – 1:00 PM)">Morning (10:00 AM – 1:00 PM)</option>
                    <option value="Afternoon (2:00 PM – 5:00 PM)">Afternoon (2:00 PM – 5:00 PM)</option>
                    <option value="Evening (5:00 PM – 8:00 PM)">Evening (5:00 PM – 8:00 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#06452F] mb-1">
                  Tell us about your dental concern or any specific symptoms
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Pain in lower left molar when biting, or interested in Invisalign..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5EAE5] text-xs sm:text-sm focus:outline-none focus:border-[#075638]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#06452F] mb-1.5">
                  Preferred Confirmation Channel:
                </span>
                <div className="flex gap-4">
                  {(['WhatsApp', 'Phone', 'Email'] as const).map((method) => (
                    <label key={method} className="flex items-center gap-1.5 text-xs text-[#343A36] cursor-pointer">
                      <input
                        type="radio"
                        name="contactMethod"
                        checked={contactMethod === method}
                        onChange={() => setContactMethod(method)}
                        className="text-[#075638] focus:ring-[#075638]"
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
                className="w-full py-3 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-sm font-semibold shadow-subtle transition-all"
              >
                Request My Consultation
              </button>

              <div className="flex items-center justify-between text-[11px] text-[#747B76] pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  No-obligation consultation
                </span>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:underline font-medium flex items-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Fast-track on WhatsApp
                </a>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-14 h-14 text-[#075638] mx-auto" />
            <h4 className="font-heading text-2xl font-bold text-[#06452F]">
              Consultation Request Received!
            </h4>
            <p className="text-xs sm:text-sm text-[#747B76] max-w-md mx-auto leading-relaxed">
              Thank you, <strong>{fullName}</strong>. Our clinical patient concierge has received your request for <strong>{selectedService}</strong> with <strong>{selectedDoctor}</strong>.
            </p>
            <p className="text-xs text-[#343A36] max-w-sm mx-auto bg-[#E7F0E9] p-3 rounded-xl">
              We will confirm your reserved time slot via {contactMethod} within 2 hours during clinic hours.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#075638] text-white text-xs font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
