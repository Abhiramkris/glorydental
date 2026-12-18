'use client';

import React from 'react';
import { ArrowLeft, ShieldCheck, Scale, FileText } from 'lucide-react';

export default function TermsConditionsPage() {
  return (
    <div className="py-12 sm:py-16 space-y-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Back Link */}
      <a
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#573011] hover:underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Homepage</span>
      </a>

      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#573011] bg-[#F5EDE6] px-3 py-1 rounded-full inline-block">
          Clinical Governance & Practice Policies
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#573011]">
          Terms of Service & Clinical Care Disclosures
        </h1>
        <p className="text-xs text-[#747B76]">
          Last Updated: November 2026 | Glory Speciality Dental Care
        </p>
      </div>

      {/* Content */}
      <div className="rounded-3xl bg-white border border-[#EAE2DB] shadow-card p-8 sm:p-12 space-y-8 text-xs sm:text-sm text-[#343A36] leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            1. Nature of Online Tools & Assessments
          </h2>
          <p>
            The Free Smile Assessment, Treatment Cost Estimator, and educational guides on this website are designed exclusively for informational and self-assessment purposes. They do not constitute a formal doctor-patient relationship, nor do they replace in-person diagnostic evaluation. A definitive clinical diagnosis requires physical examination, periodontal probing, and appropriate digital radiographs by a qualified dental surgeon.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            2. Appointment Scheduling & Cancellation Policy
          </h2>
          <p>
            To guarantee zero waiting times and unhurried clinical attention, Glory Speciality Dental Care operates strictly By Appointment Only.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-[#747B76]">
            <li>We request at least 24 hours advance notification for rescheduling or canceling a reserved clinical slot.</li>
            <li>Emergency dental visits are prioritized according to acute clinical pain and trauma triage.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            3. Treatment Estimates & Transparent Billing
          </h2>
          <p>
            All starting prices and cost estimator calculations published on this website are indicative estimates. Prior to commencing any clinical intervention, the attending specialist will present an itemized, written treatment plan detailing specific procedure codes, anticipated number of visits, and transparent fees. No clinical charges are levied without prior patient approval.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            4. Biological Variability & Clinical Warranties
          </h2>
          <p>
            Dental restorations (including zirconia crowns, E.max porcelain veneers, and dental implants) are fabricated with premium biocompatible materials and manufacturer-backed warranties (e.g., 10 to 15-year crown warranties). However, human biology, bone metabolism, clenching/bruxism habits, and personal oral hygiene maintenance directly affect biological longevity. Warranties remain valid subject to attending recommended 6-month preventive hygiene maintenance reviews.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            5. Payment Terms & EMI Financing
          </h2>
          <p>
            Fees for routine appointments are payable at the conclusion of each visit. For multi-phase treatments (such as Invisalign aligners, full-mouth implants, or complex smile makeovers), structured stage payments or 0% interest Equated Monthly Installment (EMI) facilities are available via major credit cards and partner financial institutions.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            6. Governing Jurisdiction
          </h2>
          <p>
            These terms are governed by the laws of India and the jurisdiction of courts in Thiruvananthapuram, Kerala. For inquiries regarding clinic governance or policies, contact: <strong>care@glorydental.com</strong>.
          </p>
        </section>

      </div>

    </div>
  );
}
