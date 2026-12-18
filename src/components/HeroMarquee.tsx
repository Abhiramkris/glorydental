'use client';

import React from 'react';

interface AccreditationItem {
  id: string;
  name: string;
  subtext: string;
  badge: string;
  imageSrc: string;
  imageAlt: string;
}

const accreditations: AccreditationItem[] = [
  {
    id: 'iso',
    name: 'ISO 9001:2015',
    subtext: 'Quality Healthcare Standards',
    badge: 'Certified',
    imageSrc: '/images/certs/iso-9001.svg',
    imageAlt: 'ISO 9001:2015 Quality Management Certified',
  },
  {
    id: 'dci',
    name: 'Dental Council of India',
    subtext: 'Statutory Regulatory Authority',
    badge: 'Govt. Recognised',
    imageSrc: '/images/certs/dci.png',
    imageAlt: 'Dental Council of India Official Emblem',
  },
  {
    id: 'ida',
    name: 'Indian Dental Assoc.',
    subtext: 'Official National Member',
    badge: 'Life Member',
    imageSrc: '/images/certs/ida.png',
    imageAlt: 'Indian Dental Association Official Logo',
  },
  {
    id: 'invisalign',
    name: 'Invisalign Certified',
    subtext: 'Align Technology Provider',
    badge: 'Certified Provider',
    imageSrc: '/images/certs/invisalign.svg',
    imageAlt: 'Invisalign Certified Provider Logo',
  },
];

export default function HeroMarquee() {
  const marqueeList = [...accreditations, ...accreditations, ...accreditations];

  return (
    <div className="relative w-full overflow-hidden bg-white/90 backdrop-blur-md border-t border-[#573011]/15 shadow-sm py-2.5 sm:py-3 select-none">
      
      {/* Left/Right Smooth Vignette Fade Masks */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

      {/* Marquee Track with Smooth Infinite Animation */}
      <div className="animate-marquee-smooth flex items-center gap-6 sm:gap-10">
        {marqueeList.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className="flex items-center gap-3.5 px-3.5 py-1.5 rounded-xl bg-white/95 hover:bg-white border border-[#EAE2DB] shadow-xs hover:shadow-subtle transition-all duration-200 shrink-0 cursor-default group"
          >
            {/* Real Certification Logo */}
            <div className="w-10 h-10 rounded-lg bg-white border border-[#EAE2DB]/80 p-1 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 overflow-hidden">
              <img
                src={item.imageSrc}
                alt={item.imageAlt}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Accreditation Name and Subtext */}
            <div className="flex flex-col text-left pr-2">
              <div className="flex items-center gap-2">
                <span className="font-heading text-xs sm:text-[13px] font-bold text-[#573011] tracking-tight whitespace-nowrap">
                  {item.name}
                </span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#F5EDE6] text-[#573011] tracking-tight whitespace-nowrap hidden sm:inline-block">
                  {item.badge}
                </span>
              </div>
              <span className="text-[11px] text-[#747B76] font-medium tracking-tight whitespace-nowrap">
                {item.subtext}
              </span>
            </div>

            {/* Subtle Divider dot */}
            <span className="w-1.5 h-1.5 rounded-full bg-[#D5BCA8]/70 ml-2 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
