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
      <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#573011] tracking-tight leading-[1.2]">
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
