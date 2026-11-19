'use client';

import React, { useState } from 'react';
import { Plus, Minus, HelpCircle, MessageSquare, Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { faqsData } from '@/data/faqs';
import { useBooking } from '@/components/AppShell';

export default function FAQsPage() {
  const { openBooking } = useBooking();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'General & Experience',
    'Pain Management & Anxiety',
    'Pricing & Financials',
    'Paediatric & Habits',
    'Orthodontics & Aligners',
    'Implants & Surgery',
    'Hygiene & Sterilization',
  ];

  const filteredFaqs = selectedCategory === 'All'
    ? faqsData
    : faqsData.filter((f) => f.category === selectedCategory);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <SectionHeading
          badge="Answers & Guidance"
          title="Frequently Asked Questions"
          subtitle="Clear, honest answers to help you feel informed, confident, and completely at ease before your visit."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#075638] text-white shadow-subtle'
                  : 'bg-white text-[#343A36] border border-[#E5EAE5] hover:bg-[#E7F0E9]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List */}
      <div className="max-w-3xl mx-auto space-y-3">
        {filteredFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.id}
              className="rounded-2xl border border-[#E5EAE5] bg-white overflow-hidden shadow-subtle transition-all"
            >
              <button
                type="button"
                onClick={() => toggleFaq(index)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-[#06452F] hover:text-[#075638]"
              >
                <span>{faq.question}</span>
                <div className="shrink-0 w-8 h-8 rounded-full bg-[#E7F0E9] flex items-center justify-center text-[#075638]">
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#747B76] leading-relaxed border-t border-[#E5EAE5]/60 bg-[#F8F8F5]/50 animate-in fade-in duration-200">
                  <p>{faq.answer}</p>
                  <div className="mt-3 pt-3 border-t border-[#E5EAE5]/40 flex items-center justify-between text-[11px] text-[#747B76]">
                    <span>Category: <strong>{faq.category}</strong></span>
                    <button
                      type="button"
                      onClick={() => openBooking(undefined, faq.question)}
                      className="text-[#075638] font-semibold hover:underline"
                    >
                      Ask Specialist →
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still Have Questions Box */}
      <div className="rounded-3xl bg-white border border-[#E5EAE5] shadow-card p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-4">
        <HelpCircle className="w-10 h-10 text-[#075638] mx-auto" />
        <h3 className="font-heading text-2xl font-bold text-[#06452F]">
          Still Have Questions?
        </h3>
        <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
          Our clinical patient concierge is here to assist with any questions regarding treatments, indicative fees, insurance, or appointment slots.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="/contact"
            className="px-6 py-3 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs sm:text-sm font-semibold shadow-subtle transition-all"
          >
            Contact Clinical Desk
          </a>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-full border border-[#E5EAE5] hover:bg-[#E7F0E9] text-[#075638] text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp Us Directly</span>
          </a>
        </div>
      </div>

    </div>
  );
}
