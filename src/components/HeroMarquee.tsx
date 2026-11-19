'use client';

import React from 'react';

interface AccreditationItem {
  id: string;
  name: string;
  subtext: string;
  badge: string;
  logo: React.ReactNode;
}

const accreditations: AccreditationItem[] = [
  {
    id: 'iso',
    name: 'ISO 9001:2015',
    subtext: 'Quality Healthcare Standards',
    badge: 'Certified',
    logo: (
      <svg className="w-9 h-9 shrink-0 drop-shadow-sm" viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="9" fill="#0C4A6E" />
        <circle cx="20" cy="20" r="14.5" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="3 1.5" />
        <path d="M10 20h20M20 10v20" stroke="#7DD3FC" strokeWidth="0.8" opacity="0.4" />
        <ellipse cx="20" cy="20" rx="9" ry="14" stroke="#7DD3FC" strokeWidth="0.8" opacity="0.5" />
        <rect x="8" y="14" width="24" height="12" rx="4" fill="#0369A1" />
        <text x="20" y="22.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.5">ISO</text>
        <rect x="10" y="27" width="20" height="6" rx="2.5" fill="#0284C7" />
        <text x="20" y="31.2" textAnchor="middle" fill="#FFFFFF" fontSize="4.8" fontWeight="800" letterSpacing="0.4">9001:2015</text>
      </svg>
    ),
  },
  {
    id: 'dci',
    name: 'Dental Council of India',
    subtext: 'Statutory Regulatory Authority',
    badge: 'Govt. Recognised',
    logo: (
      <svg className="w-9 h-9 shrink-0 drop-shadow-sm" viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="9" fill="#1E3A8A" />
        <circle cx="20" cy="20" r="15" stroke="#F59E0B" strokeWidth="1.2" />
        <circle cx="20" cy="20" r="12" stroke="#FBBF24" strokeWidth="0.75" strokeDasharray="2 2" />
        {/* Caduceus / Medical Staff Emblem */}
        <path d="M20 9v22M16 15c2.5-2.5 5.5-2.5 8 0s-2.5 4.5-4 4.5-4 2-4 4.5 5.5 2.5 8 0" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="20" cy="9" r="1.5" fill="#FBBF24" />
        <path d="M13 18c1-1 3-1.5 4 0M27 18c-1-1-3-1.5-4 0" stroke="#FBBF24" strokeWidth="1" strokeLinecap="round" />
        <text x="20" y="36.5" textAnchor="middle" fill="#FDE68A" fontSize="4.6" fontWeight="900" letterSpacing="0.8">DCI • INDIA</text>
      </svg>
    ),
  },
  {
    id: 'ida',
    name: 'Indian Dental Assoc.',
    subtext: 'Official National Member',
    badge: 'Life Member',
    logo: (
      <svg className="w-9 h-9 shrink-0 drop-shadow-sm" viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="9" fill="#991B1B" />
        <circle cx="20" cy="20" r="14.5" stroke="#F87171" strokeWidth="1.2" />
        {/* IDA Clinical Tooth & Laurel Emblem */}
        <path d="M16 13c-2.2 0-3.5 2-3.5 4.2 0 4.5 3 9.5 7.5 12.8 4.5-3.3 7.5-8.3 7.5-12.8 0-2.2-1.3-4.2-3.5-4.2-1.8 0-2.8 1.4-4 1.4s-2.2-1.4-4-1.4z" fill="#FFFFFF" />
        <path d="M18.5 16h3v8h-3z" fill="#DC2626" opacity="0.35" />
        <path d="M16 20h8" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M20 16v8" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
        <text x="20" y="36" textAnchor="middle" fill="#FECACA" fontSize="5.2" fontWeight="900" letterSpacing="0.8">IDA</text>
      </svg>
    ),
  },
  {
    id: 'ies',
    name: 'Indian Endodontics',
    subtext: 'Specialist Endodontic Care',
    badge: 'Specialist Society',
    logo: (
      <svg className="w-9 h-9 shrink-0 drop-shadow-sm" viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="9" fill="#06452F" />
        <circle cx="20" cy="20" r="14.5" stroke="#34D399" strokeWidth="1.2" />
        {/* Endodontic Microscopic Tooth Cross-Section */}
        <path d="M15 12c-2 0-3.5 1.5-3.5 4 0 4 2 11.5 6 15 1.5-3 2.5-8.5 2.5-11.5 0 3 1 8.5 2.5 11.5 4-3.5 6-11 6-15 0-2.5-1.5-4-3.5-4-2 0-3 1.5-5 1.5s-3-1.5-5-1.5z" fill="#FFFFFF" />
        {/* Root Canal Pulp System */}
        <path d="M20 15c-.8 0-1.5 1.2-1.5 2.8 0 3 1 6.5 1.5 9 .5-2.5 1.5-6 1.5-9 0-1.6-.7-2.8-1.5-2.8z" fill="#10B981" />
        <circle cx="20" cy="10.5" r="1.5" fill="#6EE7B7" />
        <text x="20" y="36" textAnchor="middle" fill="#A7F3D0" fontSize="4.6" fontWeight="900" letterSpacing="0.8">IES • INDIA</text>
      </svg>
    ),
  },
  {
    id: 'invisalign',
    name: 'Invisalign Certified',
    subtext: 'Align Technology Platinum',
    badge: 'Certified Provider',
    logo: (
      <svg className="w-9 h-9 shrink-0 drop-shadow-sm" viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="9" fill="#0F172A" />
        <circle cx="20" cy="20" r="14.5" stroke="#38BDF8" strokeWidth="0.8" opacity="0.3" />
        {/* Invisalign Iconic Flower / Starburst Dot Cluster */}
        <circle cx="20" cy="11" r="1.6" fill="#38BDF8" />
        <circle cx="26" cy="13.5" r="1.6" fill="#38BDF8" />
        <circle cx="29" cy="19.5" r="1.6" fill="#38BDF8" />
        <circle cx="26.5" cy="25.5" r="1.6" fill="#38BDF8" />
        <circle cx="20" cy="28.5" r="1.6" fill="#38BDF8" />
        <circle cx="13.5" cy="25.5" r="1.6" fill="#38BDF8" />
        <circle cx="11" cy="19.5" r="1.6" fill="#38BDF8" />
        <circle cx="14" cy="13.5" r="1.6" fill="#38BDF8" />
        {/* Inner spiral ring */}
        <circle cx="20" cy="15.5" r="1.2" fill="#7DD3FC" />
        <circle cx="24" cy="17.5" r="1.2" fill="#7DD3FC" />
        <circle cx="24" cy="22" r="1.2" fill="#7DD3FC" />
        <circle cx="20" cy="24" r="1.2" fill="#7DD3FC" />
        <circle cx="16" cy="22" r="1.2" fill="#7DD3FC" />
        <circle cx="16" cy="17.5" r="1.2" fill="#7DD3FC" />
        <circle cx="20" cy="19.8" r="1.5" fill="#FFFFFF" />
        <text x="20" y="36.5" textAnchor="middle" fill="#BAE6FD" fontSize="4.4" fontWeight="800" letterSpacing="0.6">INVISALIGN</text>
      </svg>
    ),
  },
];

export default function HeroMarquee() {
  // We duplicate the list 3 times to ensure infinite smooth seamless looping across any ultra-wide screen
  const marqueeList = [...accreditations, ...accreditations, ...accreditations];

  return (
    <div className="relative w-full overflow-hidden bg-white/85 sm:bg-white/90 backdrop-blur-md border-t border-[#075638]/15 shadow-sm py-2.5 sm:py-3 select-none">
      
      {/* Left/Right Smooth Vignette Fade Masks */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

      {/* Marquee Track with Smooth Infinite Animation */}
      <div className="animate-marquee-smooth flex items-center gap-6 sm:gap-10">
        {marqueeList.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className="flex items-center gap-3.5 px-3.5 py-1.5 rounded-xl bg-white/90 hover:bg-white border border-[#E5EAE5] shadow-xs hover:shadow-subtle transition-all duration-200 shrink-0 cursor-default group"
          >
            {/* Logo */}
            <div className="transition-transform duration-200 group-hover:scale-105">
              {item.logo}
            </div>

            {/* Accreditation Name and Subtext */}
            <div className="flex flex-col text-left pr-2">
              <div className="flex items-center gap-2">
                <span className="font-heading text-xs sm:text-[13px] font-bold text-[#06452F] tracking-tight group-hover:text-[#075638] transition-colors whitespace-nowrap">
                  {item.name}
                </span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#E7F0E9] text-[#075638] tracking-tight whitespace-nowrap hidden sm:inline-block">
                  {item.badge}
                </span>
              </div>
              <span className="text-[11px] text-[#747B76] font-medium tracking-tight whitespace-nowrap">
                {item.subtext}
              </span>
            </div>

            {/* Subtle Divider dot */}
            <span className="w-1.5 h-1.5 rounded-full bg-[#B4CDBA]/60 ml-2 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
