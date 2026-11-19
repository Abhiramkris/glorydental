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
    primary: 'bg-[#075638] text-white hover:bg-[#06452F] shadow-sm hover:shadow-md hover:translate-y-[-1px]',
    secondary: 'bg-[#E7F0E9] text-[#06452F] hover:bg-[#D4E4D7]',
    outline: 'border border-[#075638] text-[#075638] hover:bg-[#E7F0E9]/40',
  };

  return (
    <button
      type="button"
      onClick={() => openBooking(doctorName, serviceName)}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      <Calendar className="w-4 h-4 text-emerald-400" />
      <span>{label}</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}
