'use client';

import React, { useState, useEffect } from 'react';
import { X, User, Phone, Mail, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';

export default function HomeLeadModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem('glory_home_lead_shown');
    if (!alreadyShown) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem('glory_home_lead_shown', '1');
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Please enter your name, phone number, and email address.');
      return;
    }
    setErrorMsg('');
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl border border-[#EAE2DB] shadow-elevated p-6 sm:p-8 animate-in zoom-in-95 duration-200">
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-full text-[#747B76] hover:bg-[#F8F8F5] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div className="space-y-4">
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#573011]">
                Get a Callback from Our Specialists
              </h3>
              <p className="text-xs sm:text-sm text-[#747B76] mt-1">
                Leave your contact details and our clinic desk will call you back to help plan your visit.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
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
                    value={name}
                    onChange={(e) => setName(e.target.value)}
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

              {errorMsg && (
                <p className="text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#573011] hover:opacity-90 text-white text-sm font-semibold shadow-subtle transition-all"
              >
                Request Callback
              </button>

              <p className="text-[11px] text-[#747B76] flex items-center justify-center gap-1.5 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#573011]" />
                100% private. Zero spam.
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#573011] mx-auto" />
            <h4 className="font-heading text-xl font-bold text-[#573011]">
              Thank You, {name}!
            </h4>
            <p className="text-xs sm:text-sm text-[#343A36]">
              Our clinic team will contact you shortly on <strong>{phone}</strong>.
            </p>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="mt-2 px-6 py-2.5 rounded-full bg-[#573011] text-white text-xs font-semibold"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
