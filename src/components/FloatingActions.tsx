'use client';

import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Calendar, ChevronUp } from 'lucide-react';

interface FloatingActionsProps {
  onOpenBooking: () => void;
}

export default function FloatingActions({ onOpenBooking }: FloatingActionsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating Bottom Quick Action Bar for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-white/95 backdrop-blur-md border-t border-[#E5EAE5] px-4 py-2.5 shadow-elevated">
        <div className="grid grid-cols-3 gap-2">
          <a
            href="tel:+919876543210"
            className="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl text-[#343A36] hover:bg-[#F8F8F5] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#075638] mb-0.5" />
            <span className="text-[10px] font-semibold">Call Clinic</span>
          </a>

          <a
            href="https://wa.me/919876543210?text=Hello%20Glory%20Speciality%20Dental%20Care,%20I%20would%20like%20to%20enquire%20about%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl text-[#075638] bg-[#E7F0E9] hover:bg-[#D3E2D6] transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#075638] mb-0.5" />
            <span className="text-[10px] font-bold">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onOpenBooking}
            className="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl text-white bg-[#075638] hover:bg-[#06452F] transition-colors shadow-subtle"
          >
            <Calendar className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] font-semibold">Book Visit</span>
          </button>
        </div>
      </div>

      {/* Desktop Floating WhatsApp Shortcut & Scroll to Top */}
      <div className="fixed bottom-6 right-6 z-30 hidden md:flex flex-col gap-3">
        {showScrollTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-11 h-11 rounded-full bg-white border border-[#E5EAE5] shadow-card flex items-center justify-center text-[#343A36] hover:text-[#075638] hover:bg-[#E7F0E9] transition-all"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        )}

        <a
          href="https://wa.me/919876543210?text=Hello%20Glory%20Speciality%20Dental%20Care,%20I%20would%20like%20to%20enquire%20about%20a%20consultation."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-13 h-13 p-3.5 rounded-full bg-[#25D366] text-white shadow-card hover:scale-105 transition-all flex items-center justify-center group relative"
        >
          <MessageSquare className="w-6 h-6 fill-white" />
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-[#06452F] text-white text-xs font-semibold whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Chat with Concierge
          </span>
        </a>
      </div>
    </>
  );
}
