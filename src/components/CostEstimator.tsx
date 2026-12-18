'use client';

import React, { useState } from 'react';
import {
  Calculator,
  Check,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  X,
  User,
  Phone,
  Mail,
  Send,
} from 'lucide-react';
import { priceList } from '@/data/pricing';

export default function CostEstimator() {
  const [selectedTreatments, setSelectedTreatments] = useState<string[]>([
    'Specialist Consultation',
    'Swiss EMS Guided Biofilm Therapy (GBT)',
  ]);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [isReportSent, setIsReportSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const toggleTreatment = (treatmentName: string) => {
    if (selectedTreatments.includes(treatmentName)) {
      if (selectedTreatments.length === 1) return;
      setSelectedTreatments(selectedTreatments.filter((t) => t !== treatmentName));
    } else {
      setSelectedTreatments([...selectedTreatments, treatmentName]);
    }
  };

  const selectedItems = priceList.filter((item) => selectedTreatments.includes(item.treatment));
  const totalMin = selectedItems.reduce((acc, curr) => acc + curr.priceValue, 0);
  const totalMax = Math.round(totalMin * 1.25);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactPhone.trim()) {
      setErrorMessage('Please fill in your name, phone number, and email address.');
      return;
    }
    setErrorMessage('');
    setIsReportSent(true);
  };

  const openLeadModal = () => {
    setIsReportSent(false);
    setErrorMessage('');
    setIsLeadModalOpen(true);
  };

  return (
    <>
      <div className="bg-white rounded-3xl border border-[#EAE2DB] shadow-card p-6 sm:p-10 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#EAE2DB]">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#F5EDE6] text-[#573011] flex items-center justify-center shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#573011]">
                Instant Treatment Cost Estimator
              </h3>
              <p className="text-xs sm:text-sm text-[#747B76] mt-0.5">
                Select procedures below to calculate an approximate investment range.
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4 bg-[#F5EDE6] px-5 py-3 rounded-2xl border border-[#EAE2DB]">
            <div>
              <span className="text-[11px] font-semibold text-[#747B76] block">
                Estimated Range ({selectedTreatments.length} selected)
              </span>
              <span className="font-heading text-lg font-extrabold text-[#573011]">
                Rs. {totalMin.toLocaleString()} – Rs. {totalMax.toLocaleString()}*
              </span>
            </div>
            <button
              type="button"
              onClick={openLeadModal}
              className="px-4 py-2.5 rounded-full bg-[#573011] hover:opacity-90 text-white text-xs font-semibold flex items-center gap-1.5 shadow-subtle transition-all whitespace-nowrap"
            >
              <span>Send Estimate</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Full-width Procedure Selection Grid */}
          <div className="lg:col-span-8 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#747B76] block mb-2">
              Tap to add or remove procedures ({selectedTreatments.length} selected):
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1">
              {priceList.slice(0, 16).map((item) => {
                const isSelected = selectedTreatments.includes(item.treatment);
                return (
                  <div
                    key={item.treatment}
                    onClick={() => toggleTreatment(item.treatment)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-[#573011] bg-[#F5EDE6] shadow-subtle'
                        : 'border-[#EAE2DB] bg-[#F8F8F5] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#573011] border-[#573011] text-white'
                            : 'border-[#747B76]/40 bg-white'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <div className="min-w-0">
                        <h5 className="text-xs sm:text-sm font-semibold text-[#573011] truncate">
                          {item.treatment}
                        </h5>
                        <p className="text-[11px] text-[#747B76] line-clamp-1">{item.notes}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#573011] shrink-0">
                      {item.startingPrice}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Summary & Modal Trigger */}
          <div className="lg:col-span-4 bg-[#FAF5F0] rounded-2xl border border-[#EAE2DB] p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#747B76] block">
                Estimated Total Investment
              </span>

              <div className="p-4 rounded-xl bg-white border border-[#EAE2DB]">
                <span className="text-xs text-[#747B76] block">Approximate Range:</span>
                <div className="text-2xl font-extrabold text-[#573011] mt-1">
                  Rs. {totalMin.toLocaleString()} – Rs. {totalMax.toLocaleString()}*
                </div>
              </div>

              {/* Selected Items Breakdown */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[#573011] block">
                  Selected Procedures ({selectedItems.length}):
                </span>
                <ul className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {selectedItems.map((item) => (
                    <li
                      key={item.treatment}
                      className="flex items-center justify-between text-xs text-[#343A36] bg-white px-3 py-2 rounded-xl border border-[#EAE2DB]/70"
                    >
                      <span className="truncate pr-2">{item.treatment}</span>
                      <span className="font-bold text-[#573011] shrink-0">{item.startingPrice}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-[11px] text-[#747B76] leading-relaxed">
                *All fees are indicative starting points. Final written quotation is confirmed after specialist clinical evaluation.
              </p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={openLeadModal}
                className="w-full py-3.5 rounded-full bg-[#573011] hover:opacity-90 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-subtle transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Send Estimate & Enquire</span>
              </button>

              <div className="flex items-center gap-2 text-[11px] text-[#747B76]">
                <ShieldCheck className="w-4 h-4 text-[#573011] shrink-0" />
                <span>Transparent written treatment quotes with zero hidden fees.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Floating Estimate Bar */}
      <div className="fixed bottom-[64px] left-3 right-3 z-30 lg:hidden">
        <div className="bg-[#573011] text-white rounded-2xl shadow-elevated px-4 py-3 flex items-center justify-between gap-3 border border-white/15">
          <div className="min-w-0">
            <span className="text-[10px] uppercase tracking-wider text-amber-200 font-semibold block">
              Est. Total ({selectedTreatments.length} selected)
            </span>
            <span className="font-heading text-sm font-extrabold text-white truncate block">
              Rs. {totalMin.toLocaleString()} – Rs. {totalMax.toLocaleString()}*
            </span>
          </div>
          <button
            type="button"
            onClick={openLeadModal}
            className="shrink-0 px-4 py-2 rounded-full bg-white text-[#573011] text-xs font-bold flex items-center gap-1.5 shadow-sm"
          >
            <span>Enquire</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Lead Capture Modal for Estimate Enquiry */}
      {isLeadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-3xl border border-[#EAE2DB] shadow-elevated p-6 sm:p-8 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setIsLeadModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-[#747B76] hover:bg-[#F8F8F5] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {!isReportSent ? (
              <div className="space-y-4">
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#573011]">
                    Send Estimate & Enquire
                  </h3>
                  <p className="text-xs text-[#747B76] mt-1">
                    Estimated Range:{' '}
                    <strong className="text-[#573011]">
                      Rs. {totalMin.toLocaleString()} – Rs. {totalMax.toLocaleString()}*
                    </strong>{' '}
                    ({selectedItems.length} procedures)
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#573011] mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3" />
                      <input
                        type="text"
                        required
                        placeholder="Your Full Name"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EAE2DB] text-sm focus:outline-none focus:border-[#573011]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#573011] mb-1">
                      Phone / WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EAE2DB] text-sm focus:outline-none focus:border-[#573011]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#573011] mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3" />
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EAE2DB] text-sm focus:outline-none focus:border-[#573011]"
                      />
                    </div>
                  </div>

                  {errorMessage && (
                    <p className="text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#573011] hover:opacity-90 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-subtle transition-all"
                  >
                    <span>Send Detailed Estimate</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#573011] mx-auto" />
                <h4 className="font-heading text-xl font-bold text-[#573011]">
                  Estimate Request Sent!
                </h4>
                <p className="text-xs sm:text-sm text-[#343A36]">
                  Thank you, <strong>{contactName}</strong>. Your customized estimate has been sent to <strong>{contactEmail}</strong>, and our team will reach out on <strong>{contactPhone}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setIsLeadModalOpen(false)}
                  className="mt-2 px-6 py-2.5 rounded-full bg-[#573011] text-white text-xs font-semibold"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
