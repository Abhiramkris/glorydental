'use client';

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  CreditCard, 
  ShieldCheck, 
  FileText, 
  Clock, 
  HelpCircle, 
  ArrowRight,
  Filter
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import CostEstimator from '@/components/CostEstimator';
import { priceList, treatmentPackages, paymentOptions, PriceItem } from '@/data/pricing';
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

  const filteredPrices = selectedCategory === 'All'
    ? priceList
    : priceList.filter((p) => p.category === selectedCategory);

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <SectionHeading
          badge="Ethical Transparency"
          title="Transparent Pricing, No Surprises"
          subtitle="We believe in upfront, ethical cost communication. All fees are indicative starting estimates finalized in writing after in-person clinical assessment."
        />
      </div>

      {/* LEAD MAGNET NO. 3: INTERACTIVE COST ESTIMATOR */}
      <div id="estimator" className="pt-2">
        <CostEstimator />
      </div>

      {/* Comprehensive Price List Table */}
      <div className="bg-white rounded-3xl border border-[#E5EAE5] shadow-card p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading text-xl font-bold text-[#06452F]">
              Official Procedure Price Schedule
            </h3>
            <p className="text-xs text-[#747B76] mt-0.5">
              Indicative clinical fees across 27 specialized procedures.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#075638] text-white'
                    : 'bg-[#F8F8F5] text-[#343A36] border border-[#E5EAE5] hover:bg-[#E7F0E9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E5EAE5] text-[#747B76] uppercase tracking-wider text-[11px] font-semibold">
                <th className="py-3 px-4">Clinical Procedure</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Starting Fee</th>
                <th className="py-3 px-4">Clinical Inclusions & Notes</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAE5]/60">
              {filteredPrices.map((item) => (
                <tr key={item.treatment} className="hover:bg-[#F8F8F5] transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-[#06452F]">
                    {item.treatment}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#747B76]">
                    <span className="px-2 py-0.5 rounded-md bg-[#E7F0E9] text-[#075638]">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#075638] whitespace-nowrap">
                    {item.startingPrice}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#747B76]">
                    {item.notes}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => openBooking(undefined, item.treatment)}
                      className="text-xs font-semibold text-[#075638] hover:underline"
                    >
                      Enquire →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 rounded-2xl bg-[#F8F8F5] border border-[#E5EAE5] text-[11px] text-[#747B76] leading-relaxed">
          <strong>Note on Biological Variability:</strong> All fees are indicative starting estimates. Dental anatomy, bone volume, degree of microbial infection, and material selection (such as standard vs high-translucency zirconia) influence final quotes. All fees are communicated in writing before procedure initiation.
        </div>
      </div>

      {/* Comprehensive Treatment Packages */}
      <div className="space-y-6">
        <SectionHeading
          badge="Curated Care Bundles"
          title="Specialist Treatment Packages"
          subtitle="All-inclusive care packages combining clinical diagnosis, active therapy, and post-procedure retention or maintenance."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          {treatmentPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-3xl bg-white border border-[#E5EAE5] shadow-subtle p-6 sm:p-8 flex flex-col justify-between hover:shadow-card hover:border-[#075638] transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#075638] bg-[#E7F0E9] px-3 py-1 rounded-full">
                    {pkg.badge}
                  </span>
                  <div className="text-right">
                    <span className="text-xs text-[#747B76] block">Starting from</span>
                    <span className="text-lg font-extrabold text-[#06452F]">
                      {pkg.startingPrice}
                    </span>
                  </div>
                </div>

                <h4 className="font-heading text-lg font-bold text-[#06452F]">
                  {pkg.name}
                </h4>

                <p className="text-xs text-[#747B76] leading-relaxed">
                  {pkg.description}
                </p>

                <div className="pt-2 border-t border-[#E5EAE5] space-y-2">
                  <span className="text-xs font-bold text-[#06452F] block">
                    What's Included:
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#343A36]">
                    {pkg.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-[#E5EAE5]">
                <button
                  type="button"
                  onClick={() => openBooking(undefined, pkg.name)}
                  className="w-full py-2.5 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs font-bold shadow-subtle transition-all"
                >
                  Book Package Consultation
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment & Insurance Section */}
      <div className="rounded-3xl bg-white border border-[#E5EAE5] shadow-card p-6 sm:p-10 space-y-6">
        <h3 className="font-heading text-xl font-bold text-[#06452F] flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-[#075638]" />
          Payment Methods, 0% EMI Financing & Insurance
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          
          <div className="p-5 rounded-2xl bg-[#F8F8F5] border border-[#E5EAE5] space-y-3">
            <h5 className="font-bold text-sm text-[#06452F]">Accepted Payment Modes</h5>
            <ul className="space-y-1.5 text-xs text-[#747B76]">
              {paymentOptions.methods.map((m, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#F8F8F5] border border-[#E5EAE5] space-y-3">
            <h5 className="font-bold text-sm text-[#06452F]">0% Interest EMI Options</h5>
            <ul className="space-y-1.5 text-xs text-[#747B76]">
              {paymentOptions.emiFinancing.map((e, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#F8F8F5] border border-[#E5EAE5] space-y-3">
            <h5 className="font-bold text-sm text-[#06452F]">Insurance Support</h5>
            <ul className="space-y-1.5 text-xs text-[#747B76]">
              {paymentOptions.insuranceSupport.map((ins, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{ins}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom CTA */}
      <div className="rounded-3xl bg-[#06452F] text-white p-8 sm:p-12 text-center space-y-4">
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
          Book a Free Consultation for an Accurate Quote
        </h3>
        <p className="text-xs sm:text-sm text-[#E7F0E9]/80 max-w-xl mx-auto leading-relaxed">
          Receive a full clinical assessment, digital imaging review, and a written customized treatment quote with zero pressure.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => openBooking()}
            className="px-8 py-3.5 rounded-full bg-white text-[#06452F] hover:bg-[#E7F0E9] font-bold text-xs sm:text-sm shadow-elevated transition-transform hover:scale-105"
          >
            Schedule My Consultation
          </button>
        </div>
      </div>

    </div>
  );
}
