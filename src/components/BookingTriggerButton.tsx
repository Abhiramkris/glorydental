'use client';

import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { useBooking } from './AppShell';

interface BookingTriggerButtonProps {
  label?: string;
  className?: string;
  doctorName?: string;
  serviceName?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export default function BookingTriggerButton({
  label = 'Book an Appointment',
  className = '',
  doctorName,
  serviceName,
  variant = 'primary',
}: BookingTriggerButtonProps) {
  const { openBooking } = useBooking();

  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold transition-all rounded-xl py-3 px-6 text-sm cursor-pointer';
  const variantStyles = {
    primary: 'bg-[#573011] text-white hover:bg-[#573011] shadow-sm hover:shadow-md hover:translate-y-[-1px]',
    secondary: 'bg-[#F5EDE6] text-[#573011] hover:bg-[#EADBD0]',
    outline: 'border border-[#573011] text-[#573011] hover:bg-[#F5EDE6]/40',
  };

  return (
    <button
      type="button"
      onClick={() => openBooking(doctorName, serviceName)}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      <Calendar className="w-4 h-4 text-amber-300" />
      <span>{label}</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}
