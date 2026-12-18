'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/navigation';
import { usePathname } from 'next/navigation';
import { 
  Calendar, 
  ChevronDown, 
  Menu, 
  X, 
  Phone, 
  MessageSquare,
  ArrowRight
} from 'lucide-react';
import { servicesData } from '@/data/services';

interface HeaderProps {
  onOpenBooking?: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services', hasDropdown: true },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Technology', href: '/technology' },
    { label: 'Specialists', href: '/specialists' },
    { label: 'Gallery', href: '/before-and-after' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header 
      className={`sticky top-0 z-40 transition-all duration-200 bg-white ${
        isScrolled ? 'shadow-subtle border-b border-[#EAE2DB]' : ''
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          
          {/* Logo with User's Original Logo Emblem & Typography */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="h-14 w-auto flex items-center">
              <img
                src="/images/glory-logo-transparent.png"
                alt="Glory Speciality Dental Care Official Logo"
                className="h-14 w-auto object-contain max-w-[200px] sm:max-w-[240px] transition-transform group-hover:scale-[1.02]"
              />
            </div>
          </a>

          {/* Desktop Navigation matching exact reference layout */}
          <nav className="hidden lg:flex items-center gap-8 text-[15px]">
            {navLinks.map((link) => {
              const isActive = link.href === '/' ? pathname === '/' : pathname?.startsWith(link.href);

              if (link.hasDropdown) {
                return (
                  <div 
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setIsServicesDropdownOpen(true)}
                    onMouseLeave={() => setIsServicesDropdownOpen(false)}
                  >
                    <a 
                      href={link.href}
                      className={`flex items-center gap-1 font-medium transition-colors py-1 ${
                        isActive
                          ? 'text-[#573011] font-bold'
                          : 'text-[#343A36] hover:text-[#573011]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-[#747B76]" />
                    </a>

                    {/* Services Dropdown */}
                    {isServicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-elevated border border-[#EAE2DB] p-3 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="px-3 py-1.5 border-b border-[#EAE2DB] mb-1.5 flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747B76]">
                            Clinical Treatments
                          </span>
                          <a href="/services" className="text-xs font-semibold text-[#573011] hover:underline">
                            All 10 Disciplines →
                          </a>
                        </div>
                        <div className="space-y-1 max-h-80 overflow-y-auto">
                          {servicesData.map((s) => (
                            <a
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              className="block p-2 rounded-xl hover:bg-[#F8F8F5] transition-colors"
                            >
                              <span className="text-xs font-bold text-[#573011] block">
                                {s.title}
                              </span>
                              <span className="text-[11px] text-[#747B76] line-clamp-1">
                                {s.shortSummary}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative py-1 font-medium transition-colors ${
                    isActive
                      ? 'text-[#573011] font-bold'
                      : 'text-[#343A36] hover:text-[#573011]'
                  }`}
                >
                  {link.label}
                  {/* Underline for active state matching reference screenshot */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#573011] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Action: Book Appointment pill button */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#573011] hover:bg-[#573011] text-white text-[13.5px] font-semibold shadow-subtle hover:shadow transition-all"
            >
              {/* Calendar outline icon with grid dots matching screenshot */}
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="w-4 h-4 text-white"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <circle cx="8" cy="14" r="0.8" fill="currentColor" />
                <circle cx="12" cy="14" r="0.8" fill="currentColor" />
                <circle cx="16" cy="14" r="0.8" fill="currentColor" />
                <circle cx="8" cy="18" r="0.8" fill="currentColor" />
                <circle cx="12" cy="18" r="0.8" fill="currentColor" />
                <circle cx="16" cy="18" r="0.8" fill="currentColor" />
              </svg>
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-4 py-2 rounded-full bg-[#573011] text-white text-xs font-semibold"
            >
              Book
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#343A36]"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#EAE2DB] px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#343A36] hover:bg-[#F8F8F5]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-[#EAE2DB]">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onOpenBooking) onOpenBooking();
              }}
              className="w-full py-2.5 rounded-full bg-[#573011] text-white text-xs font-semibold"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
