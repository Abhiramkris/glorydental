'use client';

import React from 'react';
import SectionHeading from '@/components/SectionHeading';
import { ShieldCheck, Lock, FileText, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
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
          Clinical Governance & Data Protection
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#573011]">
          Patient Privacy Policy & Medical Data Confidentiality
        </h1>
        <p className="text-xs text-[#747B76]">
          Last Updated: November 2026 | Compliant with Clinical Establishments Act & Digital Health Standards
        </p>
      </div>

      {/* Content */}
      <div className="rounded-3xl bg-white border border-[#EAE2DB] shadow-card p-8 sm:p-12 space-y-8 text-xs sm:text-sm text-[#343A36] leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            1. Commitment to Patient Confidentiality
          </h2>
          <p>
            At Glory Speciality Dental Care ("the Clinic", "we", "our"), patient confidentiality and medical data integrity are foundational ethical mandates. We strictly safeguard all diagnostic radiographs, 3D intraoral scans, medical histories, and personal contact details collected in person or via this digital platform.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            2. Information We Collect
          </h2>
          <p>We collect information strictly necessary to deliver personalized dental healthcare, including:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#747B76]">
            <li><strong>Personal Identifiers:</strong> Name, age group, telephone/WhatsApp number, and email address.</li>
            <li><strong>Clinical Data:</strong> Reported dental concerns, aesthetic goals, previous orthodontic/restorative history, and emergency symptoms.</li>
            <li><strong>Diagnostic Records:</strong> Digital intraoral photographs, CBCT volumes, panoramic OPG radiographs, and treatment charts generated during in-person visits.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            3. Purpose of Data Utilization
          </h2>
          <p>Your data is processed exclusively for:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#747B76]">
            <li>Formulating personalized dental diagnostic estimates and preliminary smile reports.</li>
            <li>Confirming clinical appointments and sending post-procedure care guidelines.</li>
            <li>Direct clinical communication between yourself and your attending specialist consultant.</li>
            <li>We do NOT sell, rent, or monetize your contact or health information with third-party advertising brokers.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            4. Clinical Photography & Informed Consent
          </h2>
          <p>
            Any before-and-after photographs or clinical case studies featured on this website are shared solely with explicit, written informed patient consent. Patients retain the right to withdraw photo consent at any time by contacting our administrative desk.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            5. Security & Retention Protocols
          </h2>
          <p>
            Digital communications utilize TLS 1.3 encryption. In-clinic electronic medical records (EMR) are stored on encrypted, access-controlled healthcare servers compliant with ISO 9001 standards. Patient records are retained in accordance with Dental Council of India statutory record-keeping periods.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-[#573011]">
            6. Patient Rights & Contact
          </h2>
          <p>
            You have the right to request access to your diagnostic radiographs, request corrections, or request deletion of non-statutory communication records. For data inquiries, contact our Data Protection Officer at: <strong>care@glorydental.com</strong>.
          </p>
        </section>

      </div>

    </div>
  );
}
