'use client';

import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  FileText, 
  Clock, 
  Download, 
  HeartHandshake,
  ArrowRight 
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import SmileAssessmentQuiz from '@/components/SmileAssessmentQuiz';
import GuideDownloadModal from '@/components/GuideDownloadModal';

export default function SmileAssessmentPage() {
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <SectionHeading
          badge="Lead Magnet No. 1 — Interactive Quiz"
          title="Discover Your Ideal Smile in 2 Minutes"
          subtitle="Free, no-obligation clinical preview. Answer 6 simple questions to receive a personalised smile report and specialist treatment recommendations."
        />
      </div>

      {/* 4-Step Process Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { step: '1', title: 'Answer Goals', desc: 'Share your concerns, timeline, and ideal aesthetic outcomes in 2 mins.' },
          { step: '2', title: 'Specialist Review', desc: 'Our clinical directors evaluate your reported criteria against treatment options.' },
          { step: '3', title: 'Personalised Report', desc: 'Receive an instant diagnostic summary report detailing procedure options and costs.' },
          { step: '4', title: 'Free Review Visit', desc: 'Optional priority consultation to discuss 3D digital simulation and next steps.' },
        ].map((s) => (
          <div key={s.step} className="p-5 rounded-2xl bg-white border border-[#E5EAE5] shadow-subtle space-y-1.5">
            <span className="w-7 h-7 rounded-full bg-[#E7F0E9] text-[#075638] font-extrabold text-xs flex items-center justify-center">
              {s.step}
            </span>
            <h4 className="font-heading text-sm font-bold text-[#06452F]">{s.title}</h4>
            <p className="text-xs text-[#747B76]">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Main Interactive Questionnaire */}
      <div>
        <SmileAssessmentQuiz />
      </div>

      {/* What You'll Receive & Privacy Assurance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="rounded-3xl bg-white border border-[#E5EAE5] p-6 sm:p-8 space-y-4 shadow-subtle">
          <h3 className="font-heading text-lg font-bold text-[#06452F] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#075638]" />
            What You’ll Receive in Your Report
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#343A36]">
            {[
              'Personalised smile analysis tailored to your reported concerns.',
              'Possible specialist treatment options suited specifically to your goals.',
              'Indicative cost ranges and transparent 0% EMI financing plans.',
              'Recommended consultant in-charge for your specific dental discipline.',
              'Next-step guidance and priority booking access with zero obligation.'
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-[#E7F0E9]/60 border border-[#267653]/15 p-6 sm:p-8 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#075638]">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <h3 className="font-heading text-lg font-bold text-[#06452F]">
                Our Privacy & Ethical Assurance
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
              We uphold strict medical confidentiality. Your information is used strictly to prepare your treatment analysis and coordinate clinical communication. We will never sell, rent, or share your contact details. This assessment is completely free and carries zero obligation to proceed with treatment.
            </p>
          </div>

          <div className="pt-4 border-t border-[#267653]/15 flex items-center justify-between text-xs">
            <span className="text-[#075638] font-semibold">ISO 9001:2015 Medical Data Compliance</span>
            <span className="text-emerald-800 font-bold">100% Spam Free</span>
          </div>
        </div>

      </div>

      {/* Alternate Lead Magnet No. 2 Box */}
      <div className="rounded-3xl bg-white border border-[#E5EAE5] shadow-card p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#075638]">
            Alternate Parent Resource
          </span>
          <h4 className="font-heading text-lg font-bold text-[#06452F]">
            Looking for Pediatric Dental Advice Instead?
          </h4>
          <p className="text-xs text-[#747B76]">
            Download our free guide: "10 Things Every Parent Should Know About Their Child’s Dental Health" by Dr. Ananya Sharma, MDS.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsGuideOpen(true)}
          className="shrink-0 px-5 py-2.5 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Free Parent PDF</span>
        </button>
      </div>

      {/* Modal */}
      <GuideDownloadModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

    </div>
  );
}
