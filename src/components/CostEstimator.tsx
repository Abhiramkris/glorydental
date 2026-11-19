'use client';

import React, { useState } from 'react';
import { Calculator, Check, CheckCircle2, ShieldCheck, Mail, Phone, User, AlertCircle, ArrowRight } from 'lucide-react';
import { priceList, PriceItem } from '@/data/pricing';

export default function CostEstimator() {
  const [selectedTreatments, setSelectedTreatments] = useState<string[]>([
    'Specialist Consultation',
    'Swiss EMS Guided Biofilm Therapy (GBT)',
  ]);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [isReportSent, setIsReportSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const toggleTreatment = (treatmentName: string) => {
    if (selectedTreatments.includes(treatmentName)) {
      if (selectedTreatments.length === 1) return; // Keep at least one
      setSelectedTreatments(selectedTreatments.filter((t) => t !== treatmentName));
    } else {
      setSelectedTreatments([...selectedTreatments, treatmentName]);
    }
  };

  // Calculate total starting cost
  const selectedItems = priceList.filter((item) => selectedTreatments.includes(item.treatment));
  const totalMin = selectedItems.reduce((acc, curr) => acc + curr.priceValue, 0);
  const totalMax = Math.round(totalMin * 1.25); // upper estimate range
  const emiEstimate = Math.round(totalMin / 6); // 6-month 0% EMI

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactPhone.trim()) {
      setErrorMessage('Please fill in your name, email, and phone number to receive your itemized estimate.');
      return;
    }
    setErrorMessage('');
    setIsReportSent(true);
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E5EAE5] shadow-card p-6 sm:p-10 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-[#E7F0E9] text-[#075638] flex items-center justify-center">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#075638]">
            Interactive Financial Planning Tool
          </span>
          <h3 className="font-heading text-2xl font-bold text-[#06452F]">
            Instant Treatment Cost Estimator
          </h3>
        </div>
      </div>

      <p className="text-sm text-[#747B76] mb-8 leading-relaxed">
        Select one or more procedures to calculate an approximate investment range. All clinical quotes are confirmed in person after full clinical assessment and digital imaging.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Procedure Selection */}
        <div className="lg:col-span-7 space-y-3 max-h-[460px] overflow-y-auto pr-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#747B76] block mb-1">
            Tap to add or remove procedures ({selectedTreatments.length} selected):
          </span>
          {priceList.slice(0, 14).map((item) => {
            const isSelected = selectedTreatments.includes(item.treatment);
            return (
              <div
                key={item.treatment}
                onClick={() => toggleTreatment(item.treatment)}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'border-[#075638] bg-[#E7F0E9] shadow-subtle'
                    : 'border-[#E5EAE5] bg-[#F8F8F5] hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                      isSelected
                        ? 'bg-[#075638] border-[#075638] text-white'
                        : 'border-[#747B76]/40 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-[#06452F]">{item.treatment}</h5>
                    <p className="text-xs text-[#747B76]">{item.notes}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#075638] shrink-0">
                  {item.startingPrice}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right: Summary & Lead Capture */}
        <div className="lg:col-span-5 bg-[#F8F8F5] rounded-2xl border border-[#E5EAE5] p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#747B76] block mb-2">
              Estimated Total Investment
            </span>

            <div className="p-4 rounded-xl bg-white border border-[#E5EAE5] mb-4">
              <span className="text-xs text-[#747B76] block">Approximate Range:</span>
              <div className="text-2xl font-extrabold text-[#06452F] mt-1">
                Rs. {totalMin.toLocaleString()} – Rs. {totalMax.toLocaleString()}*
              </div>
              <div className="mt-2 pt-2 border-t border-[#E5EAE5] flex items-center justify-between text-xs">
                <span className="text-[#747B76]">0% EMI starting at:</span>
                <span className="font-bold text-[#075638]">
                  ~ Rs. {emiEstimate.toLocaleString()} / mo (6 mo)
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#747B76] mb-5">
              *All prices are indicative starting points. Final quotation is provided in writing following specialist consultation.
            </p>

            {!isReportSent ? (
              <form onSubmit={handleSubmit} className="space-y-3">
                <span className="text-xs font-semibold text-[#06452F] block">
                  Email Me This Detailed Cost Breakdown:
                </span>
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E5EAE5] text-xs bg-white focus:outline-none focus:border-[#075638]"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E5EAE5] text-xs bg-white focus:outline-none focus:border-[#075638]"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp Number"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E5EAE5] text-xs bg-white focus:outline-none focus:border-[#075638]"
                  />
                </div>

                {errorMessage && (
                  <p className="text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-subtle transition-all"
                >
                  <span>Send Estimate & Inclusions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <div className="p-4 rounded-xl bg-[#E7F0E9] border border-[#267653]/30 text-center space-y-2 animate-in zoom-in-95">
                <CheckCircle2 className="w-8 h-8 text-[#075638] mx-auto" />
                <h6 className="font-bold text-sm text-[#06452F]">Estimate Sent!</h6>
                <p className="text-xs text-[#343A36]">
                  Your customized cost report has been sent to <strong>{contactEmail}</strong>. Our clinical team will reach out to help schedule your consultation.
                </p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#E5EAE5] mt-4 flex items-center gap-2 text-[11px] text-[#747B76]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>0% Interest EMI options available on all major credit cards.</span>
          </div>
        </div>

      </div>
    </div>
  );
}
