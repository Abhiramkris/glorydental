'use client';

import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  User, 
  Phone, 
  Mail, 
  AlertCircle
} from 'lucide-react';

interface QuizAnswers {
  recipient: string;
  primaryConcern: string;
  fullName: string;
  phone: string;
  email: string;
}

const initialAnswers: QuizAnswers = {
  recipient: 'Myself (Adult)',
  primaryConcern: 'Crooked or Crowded Teeth',
  fullName: '',
  phone: '',
  email: '',
};

export default function SmileAssessmentQuiz() {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<QuizAnswers>(initialAnswers);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const totalSteps = 3;

  const handleNext = () => {
    if (currentStep === totalSteps) {
      if (!answers.fullName.trim() || !answers.phone.trim() || !answers.email.trim()) {
        setErrorMsg('Please complete all contact fields so our clinical team can send your report.');
        return;
      }
      setErrorMsg('');
      setIsSubmitted(true);
      return;
    }
    setErrorMsg('');
    setCurrentStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const getRecommendation = () => {
    if (answers.recipient === 'My Child (Under 12)') {
      return {
        discipline: 'Paediatric & Interceptive Therapy',
        leadDoctor: 'Dr. Madav Chandran, MDS',
        pathway: 'Early Habit Screening & Gentle Growth Guidance',
        indicativeTimeline: '3–6 Months habit correction',
        packageMatch: 'Paediatric Growth & Care Package (Rs. 2,800)',
      };
    }
    if (answers.primaryConcern.includes('Crooked')) {
      return {
        discipline: 'Orthodontics & Clear Aligners',
        leadDoctor: 'Dr. Madav Chandran, MDS (Certified Invisalign® Provider)',
        pathway: '3D Digital Intraoral Scan + Custom Clear Aligner Series',
        indicativeTimeline: '6–11 Months non-extraction alignment',
        packageMatch: 'Invisalign / Aesthetic Aligner Package',
      };
    }
    if (answers.primaryConcern.includes('Discoloration') || answers.primaryConcern.includes('Chipped')) {
      return {
        discipline: 'Cosmetic & Aesthetic Dentistry',
        leadDoctor: 'Dr. Augustine, MDS',
        pathway: 'Digital Smile Design (DSD) + Porcelain Veneers / Whitening',
        indicativeTimeline: '2–3 Visits (10 to 14 days)',
        packageMatch: 'Aesthetic Smile Makeover Package',
      };
    }
    if (answers.primaryConcern.includes('Missing')) {
      return {
        discipline: 'Dental Implants & Prosthodontics',
        leadDoctor: 'Dr. Augustine, MDS & Dr. Dixit Raj, MDS',
        pathway: '3D Digital Guided Dental Implant & Ceramic Crown',
        indicativeTimeline: 'Immediate provisional + 8–12 weeks healing',
        packageMatch: 'Permanent Implant Package (Rs. 39,500)',
      };
    }
    if (answers.primaryConcern.includes('Bleeding Gums')) {
      return {
        discipline: 'Periodontics & Laser Gum Care',
        leadDoctor: 'Dr. Dixit Raj, MDS',
        pathway: 'EMS Guided Biofilm Therapy + Laser Periodontal Decontamination',
        indicativeTimeline: '1–2 Comfortable visits',
        packageMatch: 'Comprehensive Periodontal Care Protocol',
      };
    }
    return {
      discipline: 'Conservative Dentistry & Endodontics',
      leadDoctor: 'Dr. Jithu Joseph, MDS',
      pathway: 'Precision Endodontic Diagnosis & Biological Tooth Preservation',
      indicativeTimeline: '1–2 Comfortable visits',
      packageMatch: 'Comprehensive Diagnostic & Restorative Protocol',
    };
  };

  const recommendation = getRecommendation();

  return (
    <div className="bg-white rounded-3xl border border-[#EAE2DB] shadow-card p-6 sm:p-10 max-w-3xl mx-auto">
      {/* Progress Header */}
      {!isSubmitted && (
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-semibold text-[#747B76] mb-2 uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-[#573011]">
              <Sparkles className="w-3.5 h-3.5" />
              Step {currentStep} of {totalSteps}
            </span>
            <span>{Math.round((currentStep / totalSteps) * 100)}% Completed</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#F5EDE6] overflow-hidden">
            <div
              className="h-full bg-[#573011] rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Step Content */}
      {!isSubmitted ? (
        <div className="space-y-6">
          {/* STEP 1: Who is this for */}
          {currentStep === 1 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#573011]">
                Who is this consultation for?
              </h3>
              <p className="text-sm text-[#747B76]">
                We match you with the right specialist based on the patient.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { label: 'Myself (Adult)', desc: 'Oral health, aesthetics, or pain relief' },
                  { label: 'My Child (Under 12)', desc: 'Paediatric care & early growth check' },
                  { label: 'My Teenager (12–18)', desc: 'Braces, aligners, or sports guards' },
                  { label: 'Senior Family Member', desc: 'Dentures, implants, or gum care' },
                ].map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => setAnswers({ ...answers, recipient: option.label })}
                    className={`p-4 rounded-2xl text-left border transition-all ${
                      answers.recipient === option.label
                        ? 'border-[#573011] bg-[#F5EDE6] shadow-subtle ring-1 ring-[#573011]'
                        : 'border-[#EAE2DB] bg-[#F8F8F5] hover:bg-white hover:border-[#7A4820]/40'
                    }`}
                  >
                    <span className="block font-semibold text-sm text-[#573011]">{option.label}</span>
                    <span className="block text-xs text-[#747B76] mt-1">{option.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Primary Dental Concern */}
          {currentStep === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#573011]">
                What is your main dental concern?
              </h3>
              <p className="text-sm text-[#747B76]">
                Select the primary issue you would like our specialist to evaluate.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Crooked or Crowded Teeth',
                  'Yellowing, Staining, or Discoloration',
                  'Toothache, Throbbing, or Sensitivity',
                  'Missing Tooth / Gap Replacement',
                  'Bleeding Gums or Gum Pain',
                  'General Checkup & Routine Clean',
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setAnswers({ ...answers, primaryConcern: item })}
                    className={`p-3.5 rounded-2xl text-left border text-sm font-medium transition-all ${
                      answers.primaryConcern === item
                        ? 'border-[#573011] bg-[#F5EDE6] text-[#573011] font-semibold ring-1 ring-[#573011]'
                        : 'border-[#EAE2DB] bg-[#F8F8F5] text-[#343A36] hover:bg-white'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Contact Info */}
          {currentStep === 3 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#573011]">
                Where should we send your smile report?
              </h3>
              <p className="text-sm text-[#747B76]">
                Enter your details to view your recommended specialist and treatment pathway.
              </p>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#573011] mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Radhika Menon"
                      value={answers.fullName}
                      onChange={(e) => setAnswers({ ...answers, fullName: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EAE2DB] text-sm focus:outline-none focus:border-[#573011] focus:ring-1 focus:ring-[#573011]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#573011] mb-1">
                      Phone / WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={answers.phone}
                        onChange={(e) => setAnswers({ ...answers, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EAE2DB] text-sm focus:outline-none focus:border-[#573011] focus:ring-1 focus:ring-[#573011]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#573011] mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        required
                        placeholder="radhika@example.com"
                        value={answers.email}
                        onChange={(e) => setAnswers({ ...answers, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#EAE2DB] text-sm focus:outline-none focus:border-[#573011] focus:ring-1 focus:ring-[#573011]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5 pt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errorMsg}
                </p>
              )}

              <p className="text-[11px] text-[#747B76] pt-1 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#573011] shrink-0" />
                Strict medical privacy: your details are confidential and never shared.
              </p>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-[#EAE2DB]">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentStep === 1}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                currentStep === 1
                  ? 'text-gray-300 cursor-not-allowed'
                  : 'text-[#343A36] hover:bg-[#F5EDE6]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-3 rounded-full bg-[#573011] hover:opacity-90 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-subtle hover:shadow transition-all"
            >
              <span>{currentStep === totalSteps ? 'Get My Smile Report' : 'Next Step'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* REPORT VIEW AFTER COMPLETION */
        <div className="space-y-6 animate-in zoom-in-95 duration-300">
          <div className="p-4 rounded-2xl bg-[#F5EDE6] border border-[#7A4820]/20 flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#573011] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-heading font-bold text-base text-[#573011]">
                Assessment Complete, {answers.fullName}!
              </h4>
              <p className="text-xs text-[#343A36] mt-0.5">
                Your personalised smile pathway summary has been sent to <strong>{answers.email}</strong>.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#EAE2DB] bg-[#F8F8F5] p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-[#747B76] block">Recommended Department</span>
                <span className="text-sm font-bold text-[#573011]">{recommendation.discipline}</span>
              </div>
              <div>
                <span className="text-xs text-[#747B76] block">Lead Specialist</span>
                <span className="text-sm font-bold text-[#573011]">{recommendation.leadDoctor}</span>
              </div>
              <div>
                <span className="text-xs text-[#747B76] block">Suggested Clinical Pathway</span>
                <span className="text-sm font-medium text-[#343A36]">{recommendation.pathway}</span>
              </div>
              <div>
                <span className="text-xs text-[#747B76] block">Estimated Treatment Course</span>
                <span className="text-sm font-medium text-[#343A36]">{recommendation.indicativeTimeline}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#EAE2DB]">
              <span className="text-xs text-[#747B76]">
                Package Alignment: <strong>{recommendation.packageMatch}</strong>
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/60 text-[11px] text-amber-900 leading-relaxed">
            <strong>Note:</strong> This quick assessment offers informational guidance. An in-person specialist checkup confirms the exact treatment plan.
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="/contact"
              className="flex-1 py-3.5 px-6 rounded-full bg-[#573011] hover:opacity-90 text-white text-center text-sm font-semibold shadow-subtle transition-all"
            >
              Book Consultation with Specialist
            </a>
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                setCurrentStep(1);
              }}
              className="py-3 px-6 rounded-full border border-[#EAE2DB] hover:bg-[#F8F8F5] text-xs font-semibold text-[#747B76] transition-colors"
            >
              Retake Assessment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
