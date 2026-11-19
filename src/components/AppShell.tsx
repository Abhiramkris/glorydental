'use client';

import React, { useState, createContext, useContext } from 'react';
import Header from './Header';
import Footer from './Footer';
import AppointmentModal from './AppointmentModal';
import FloatingActions from './FloatingActions';

interface BookingContextType {
  openBooking: (doctorName?: string, serviceName?: string) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextType>({
  openBooking: () => {},
  closeBooking: () => {},
});

export const useBooking = () => useContext(BookingContext);

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<string | undefined>();
  const [selectedService, setSelectedService] = useState<string | undefined>();

  const openBooking = (doctorName?: string, serviceName?: string) => {
    setSelectedDoctor(doctorName);
    setSelectedService(serviceName);
    setIsBookingOpen(true);
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
    setSelectedDoctor(undefined);
    setSelectedService(undefined);
  };

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      <div className="min-h-screen flex flex-col bg-[#F8F8F5] text-[#343A36]">
        <Header onOpenBooking={() => openBooking()} />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        
        {/* Global Consultation Modal */}
        <AppointmentModal
          isOpen={isBookingOpen}
          onClose={closeBooking}
          preselectedDoctor={selectedDoctor}
          preselectedService={selectedService}
        />

        {/* Global Floating Actions */}
        <FloatingActions onOpenBooking={() => openBooking()} />
      </div>
    </BookingContext.Provider>
  );
}
