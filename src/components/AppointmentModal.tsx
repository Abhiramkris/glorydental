'use client';

import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  Phone, 
  Mail, 
  MessageSquare, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle,
  Stethoscope
} from 'lucide-react';
import { doctorsData } from '@/data/doctors';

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
}: AppointmentModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(preselectedDoctor || 'Choose best for me');
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSelectedDoctor(preselectedDoctor || 'Choose best for me');
      setIsSuccess(false);
      setErrorMessage('');
    }
  }, [isOpen, preselectedDoctor]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage('Please fill in your name, email, and phone number.');
      return;
    }
    setErrorMessage('');
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl border border-[#EAE2DB] shadow-elevated p-6 sm:p-8 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-full text-[#747B76] hover:bg-[#F8F8F5] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#573011] mb-1.5">
              Book an Appointment
            </h3>

            <p className="text-xs sm:text-sm text-[#747B76] mb-6">
              Enter your details below and our clinic desk will confirm your visit shortly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#573011] mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EAE2DB] text-sm focus:outline-none focus:border-[#573011]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#573011] mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EAE2DB] text-sm focus:outline-none focus:border-[#573011]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#573011] mb-1">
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
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EAE2DB] text-sm focus:outline-none focus:border-[#573011]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#573011] mb-1">
                  Doctor Name
                </label>
                <div className="relative">
                  <Stethoscope className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3" />
                  <select
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EAE2DB] text-sm bg-white focus:outline-none focus:border-[#573011]"
                  >
                    <option value="Choose best for me">Choose best for me</option>
                    {doctorsData.map((doc) => (
                      <option key={doc.slug} value={doc.name}>
                        {doc.name} ({doc.designation.split('|')[0].trim()})
                      </option>
                    ))}
                  </select>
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
                className="w-full py-3 rounded-full bg-[#573011] hover:opacity-90 text-white text-sm font-semibold shadow-subtle transition-all"
              >
                Confirm Appointment Request
              </button>

              <div className="flex items-center justify-between text-[11px] text-[#747B76] pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#573011]" />
                  No-obligation consultation
                </span>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#573011] hover:underline font-medium flex items-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  WhatsApp Concierge
                </a>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-14 h-14 text-[#573011] mx-auto" />
            <h4 className="font-heading text-2xl font-bold text-[#573011]">
              Appointment Request Received!
            </h4>
            <p className="text-xs sm:text-sm text-[#747B76] max-w-sm mx-auto leading-relaxed">
              Thank you, <strong>{fullName}</strong>. Our clinic desk has received your request for <strong>{selectedDoctor}</strong> and will reach out on <strong>{phone}</strong> shortly.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#573011] text-white text-xs font-semibold"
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
