'use client';

import React from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  centered = true,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`space-y-3 ${centered ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'} ${className}`}>
      {badge && (
        <div className={`flex items-center gap-2 ${centered ? 'justify-center' : 'justify-start'}`}>
          <span className="w-8 h-[1px] bg-[#267653]/40 inline-block"></span>
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#075638]">
            {badge}
          </span>
          <span className="w-8 h-[1px] bg-[#267653]/40 inline-block"></span>
        </div>
      )}

      <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#06452F] tracking-tight leading-[1.2]">
        {title}
      </h2>

      {subtitle && (
        <p className="text-sm sm:text-base text-[#747B76] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
