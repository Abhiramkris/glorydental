'use client';

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import CostEstimator from '@/components/CostEstimator';
import { priceList, treatmentPackages } from '@/data/pricing';
import { useBooking } from '@/components/AppShell';

export default function PricingPage() {
  const { openBooking } = useBooking();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Diagnostic & Preventive',
    'Restorative & Endodontics',
    'Cosmetic & Veneers',
    'Orthodontics',
    'Implants & Surgery',
    'Paediatric & Growth',
  ];

  const filteredPrices =
    selectedCategory === 'All'
      ? priceList
      : priceList.filter((p) => p.category === selectedCategory);

  return (
    <div className="py-12 sm:py-16 pb-28 lg:pb-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 animate-text-in">
        <SectionHeading
          title="Transparent Pricing, No Surprises"
          subtitle="We believe in upfront, ethical cost communication. All fees are indicative starting estimates finalized in writing after in-person clinical assessment."
        />
      </div>

      {/* 1. SPECIALIST TREATMENT PACKAGES (ABOVE ALL) */}
      <div className="space-y-6 animate-spring-in">
        <SectionHeading
          title="Specialist Treatment Packages"
          subtitle="All-inclusive care packages combining clinical diagnosis, active therapy, and post-procedure retention or maintenance."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {treatmentPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle p-6 sm:p-8 flex flex-col justify-between hover:shadow-card hover:border-[#573011] hover:-translate-y-1 transition-all duration-300 spring-ease"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#573011] bg-[#F5EDE6] px-3 py-1 rounded-full">
                    {pkg.badge}
                  </span>
                  <div className="text-right">
                    <span className="text-xs text-[#747B76] block">Starting from</span>
                    <span className="text-lg font-extrabold text-[#573011]">
                      {pkg.startingPrice}
                    </span>
                  </div>
                </div>

                <h4 className="font-heading text-lg font-bold text-[#573011]">
                  {pkg.name}
                </h4>

                <p className="text-xs text-[#747B76] leading-relaxed">
                  {pkg.description}
                </p>

                <div className="pt-2 border-t border-[#EAE2DB] space-y-2">
                  <span className="text-xs font-bold text-[#573011] block">
                    What's Included:
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#343A36]">
                    {pkg.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#573011] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-[#EAE2DB]">
                <button
                  type="button"
                  onClick={() => openBooking(undefined, pkg.name)}
                  className="w-full py-2.5 rounded-full bg-[#573011] hover:opacity-90 text-white text-xs font-bold shadow-subtle transition-all duration-300 spring-ease active:scale-95"
                >
                  Book Package Consultation
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. OFFICIAL PROCEDURE PRICE SCHEDULE (Scrollable Spring-Animated Filters) */}
      <div className="bg-white rounded-3xl border border-[#EAE2DB] shadow-card p-5 sm:p-10 space-y-6">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#573011]">
                Official Procedure Price Schedule
              </h3>
              <p className="text-xs text-[#747B76] mt-0.5">
                Indicative clinical fees across {priceList.length} specialized procedures.
              </p>
            </div>
            <span className="text-[11px] font-medium text-[#747B76] sm:hidden">
              Swipe filters →
            </span>
          </div>

          {/* Scrollable Filter Strip inside DOM with Spring Animation */}
          <div className="relative">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1.5 px-1 bg-[#FAF5F0] rounded-2xl border border-[#EAE2DB]">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-300 spring-ease ${
                      isActive
                        ? 'bg-[#573011] text-white shadow-sm scale-[1.03]'
                        : 'text-[#343A36] hover:bg-white hover:text-[#573011]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Spring-animated results container */}
        <div key={selectedCategory} className="animate-spring-in">
          {/* Mobile Card View */}
          <div className="md:hidden space-y-3">
            {filteredPrices.map((item) => (
              <div
                key={item.treatment}
                className="p-4 rounded-2xl bg-[#FAF5F0] border border-[#EAE2DB] space-y-2.5 transition-all duration-300 spring-ease"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-heading font-bold text-sm text-[#573011] leading-snug">
                    {item.treatment}
                  </h4>
                  <span className="shrink-0 font-extrabold text-sm text-[#573011] bg-white px-2.5 py-1 rounded-lg border border-[#EAE2DB]">
                    {item.startingPrice}
                  </span>
                </div>
                <p className="text-xs text-[#747B76] leading-relaxed">
                  {item.notes}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-[#EAE2DB]/70">
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white text-[#573011] border border-[#EAE2DB]">
                    {item.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => openBooking(undefined, item.treatment)}
                    className="text-xs font-bold text-[#573011] hover:underline"
                  >
                    Enquire →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#EAE2DB] text-[#747B76] uppercase tracking-wider text-[11px] font-semibold">
                  <th className="py-3 px-4">Clinical Procedure</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Starting Fee</th>
                  <th className="py-3 px-4">Clinical Inclusions & Notes</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE2DB]/60">
                {filteredPrices.map((item) => (
                  <tr key={item.treatment} className="hover:bg-[#F8F8F5] transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#573011]">
                      {item.treatment}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#747B76]">
                      <span className="px-2 py-0.5 rounded-md bg-[#F5EDE6] text-[#573011] whitespace-nowrap">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#573011] whitespace-nowrap">
                      {item.startingPrice}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#747B76]">
                      {item.notes}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openBooking(undefined, item.treatment)}
                        className="text-xs font-semibold text-[#573011] hover:underline"
                      >
                        Enquire →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#F8F8F5] border border-[#EAE2DB] text-[11px] text-[#747B76] leading-relaxed">
          <strong>Note on Biological Variability:</strong> All fees are indicative starting estimates. Dental anatomy, bone volume, degree of microbial infection, and material selection (such as standard vs high-translucency zirconia) influence final quotes. All fees are communicated in writing before procedure initiation.
        </div>
      </div>

      {/* 3. INTERACTIVE COST ESTIMATOR (FULL WIDTH) */}
      <div id="estimator" className="pt-2">
        <CostEstimator />
      </div>

      {/* Bottom CTA */}
      <div className="rounded-3xl bg-[#573011] text-white p-8 sm:p-12 text-center space-y-4">
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
          Book a Free Consultation for an Accurate Quote
        </h3>
        <p className="text-xs sm:text-sm text-[#F5EDE6]/85 max-w-xl mx-auto leading-relaxed">
          Receive a full clinical assessment, digital imaging review, and a written customized treatment quote with zero pressure.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => openBooking()}
            className="px-8 py-3.5 rounded-full bg-white text-[#573011] hover:bg-[#F5EDE6] font-bold text-xs sm:text-sm shadow-elevated transition-transform duration-300 spring-ease hover:scale-105"
          >
            Schedule My Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
