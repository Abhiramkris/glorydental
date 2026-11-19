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
  Calendar,
  Clock,
  Award,
  AlertCircle
} from 'lucide-react';

interface QuizAnswers {
  recipient: string;
  ageGroup: string;
  primaryConcern: string;
  smileGoal: string;
  previousTreatment: string;
  timeline: string;
  fullName: string;
  phone: string;
  email: string;
}

const initialAnswers: QuizAnswers = {
  recipient: 'Myself',
  ageGroup: '25–40 years',
  primaryConcern: 'Crooked or Crowded Teeth',
  smileGoal: 'Discreet Straightening & Alignment',
  previousTreatment: 'Yes, had routine dental work',
  timeline: 'Within the next 1–2 months',
  fullName: '',
  phone: '',
  email: '',
};

export default function SmileAssessmentQuiz() {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<QuizAnswers>(initialAnswers);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const totalSteps = 6;

  const handleNext = () => {
    if (currentStep === 6) {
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

  // Determine personalized clinical recommendation based on answers
  const getRecommendation = () => {
    if (answers.recipient === 'My Child (Under 12)') {
      return {
        discipline: 'Paediatric & Interceptive Therapy',
        leadDoctor: 'Dr. Ananya Sharma, MDS',
        pathway: 'Early Habit Screening & Gentle Airway Guidance',
        indicativeTimeline: '3–6 Months habit correction',
        packageMatch: 'Paediatric Growth & Care Package (Rs. 2,800)',
      };
    }
    if (answers.primaryConcern.includes('Crooked') || answers.smileGoal.includes('Straightening')) {
      return {
        discipline: 'Orthodontics & Clear Aligners',
        leadDoctor: 'Dr. Sneha Menon, MDS (Invisalign Platinum Provider)',
        pathway: 'iTero 3D Digital Scan + Custom Clear Aligner Series',
        indicativeTimeline: '6–11 Months non-extraction alignment',
        packageMatch: 'Invisalign / Aesthetic Aligner Package',
      };
    }
    if (answers.primaryConcern.includes('Discoloration') || answers.smileGoal.includes('White')) {
      return {
        discipline: 'Cosmetic & Aesthetic Dentistry',
        leadDoctor: 'Dr. Sneha Menon, MDS',
        pathway: 'Digital Smile Design (DSD) + Minimal-Prep Porcelain Veneers / Zoom Whitening',
        indicativeTimeline: '2–3 Visits (10 to 14 days)',
        packageMatch: 'Aesthetic Smile Makeover Package',
      };
    }
    if (answers.primaryConcern.includes('Missing')) {
      return {
        discipline: 'Dental Implants & Oral Implantology',
        leadDoctor: 'Dr. Vikramaditya Rao, MDS',
        pathway: '3D CBCT Guided Computer-Navigated Dental Implant',
        indicativeTimeline: 'Immediate provisional + 12 weeks osseointegration',
        packageMatch: 'Permanent Implant Package (Rs. 39,500)',
      };
    }
    return {
      discipline: 'Microscopic Endodontics & Conservative Dentistry',
      leadDoctor: 'Dr. Jithu Joseph, MDS',
      pathway: 'High-Magnification Microscopic Diagnosis & Biological Preservation',
      indicativeTimeline: '1–2 Comfortable visits',
      packageMatch: 'Comprehensive Diagnostic & Restorative Protocol',
    };
  };

  const recommendation = getRecommendation();

  return (
    <div className="bg-white rounded-3xl border border-[#E5EAE5] shadow-card p-6 sm:p-10 max-w-3xl mx-auto">
      {/* Progress Header */}
      {!isSubmitted && (
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-semibold text-[#747B76] mb-2 uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-[#075638]">
              <Sparkles className="w-3.5 h-3.5" />
              Question {currentStep} of {totalSteps}
            </span>
            <span>{Math.round((currentStep / totalSteps) * 100)}% Completed</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-2 rounded-full bg-[#E7F0E9] overflow-hidden">
            <div
              className="h-full bg-[#075638] rounded-full transition-all duration-300"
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
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#06452F]">
                Who is this dental consultation for?
              </h3>
              <p className="text-sm text-[#747B76]">
                We tailor our clinical team and gentle communication approach according to the patient.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { label: 'Myself (Adult)', desc: 'Personal oral health, aesthetics, or relief' },
                  { label: 'My Child (Under 12)', desc: 'Pediatric care, habit screening, or cavity prevention' },
                  { label: 'My Teenager (12–18)', desc: 'Orthodontic braces, sports guards, or wisdom teeth' },
                  { label: 'Senior Family Member', desc: 'Dentures, implants, or periodontal stability' },
                ].map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => {
                      setAnswers({ ...answers, recipient: option.label });
                    }}
                    className={`p-4 rounded-2xl text-left border transition-all ${
                      answers.recipient === option.label
                        ? 'border-[#075638] bg-[#E7F0E9] shadow-subtle ring-1 ring-[#075638]'
                        : 'border-[#E5EAE5] bg-[#F8F8F5] hover:bg-white hover:border-[#267653]/40'
                    }`}
                  >
                    <span className="block font-semibold text-sm text-[#06452F]">{option.label}</span>
                    <span className="block text-xs text-[#747B76] mt-1">{option.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Primary Dental Concern */}
          {currentStep === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#06452F]">
                What is your primary dental concern?
              </h3>
              <p className="text-sm text-[#747B76]">
                Select the main issue you would like our specialist to evaluate.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Crooked or Crowded Teeth',
                  'Yellowing, Staining, or Discoloration',
                  'Toothache, Throbbing, or Hot/Cold Sensitivity',
                  'Missing Tooth / Gap Requiring Replacement',
                  'Bleeding Gums or Chronic Bad Breath',
                  'Chipped, Worn, or Uneven Front Teeth',
                  'Child Mouth Breathing or Thumb Sucking',
                  'General Checkup & Routine Deep Clean',
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setAnswers({ ...answers, primaryConcern: item })}
                    className={`p-3.5 rounded-2xl text-left border text-sm font-medium transition-all ${
                      answers.primaryConcern === item
                        ? 'border-[#075638] bg-[#E7F0E9] text-[#06452F] font-semibold ring-1 ring-[#075638]'
                        : 'border-[#E5EAE5] bg-[#F8F8F5] text-[#343A36] hover:bg-white'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Smile Goal */}
          {currentStep === 3 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#06452F]">
                What is your ultimate smile goal?
              </h3>
              <p className="text-sm text-[#747B76]">
                Tell us what a successful, confident outcome looks like to you.
              </p>
              <div className="grid grid-cols-1 gap-2.5 pt-2">
                {[
                  'Discreet Straightening & Alignment (Without noticeable metal braces)',
                  'A Naturally Radiant Smile (Balanced proportions, bright natural tooth shade)',
                  'Immediate Permanent Tooth Replacement (Solid chewing strength like natural teeth)',
                  'Complete Relief from Dental Pain and Long-Term Tooth Preservation',
                  'Gentle Habit Correction & Fear-Free Care for My Child',
                ].map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setAnswers({ ...answers, smileGoal: goal })}
                    className={`p-4 rounded-2xl text-left border text-sm font-medium transition-all ${
                      answers.smileGoal === goal
                        ? 'border-[#075638] bg-[#E7F0E9] text-[#06452F] font-semibold ring-1 ring-[#075638]'
                        : 'border-[#E5EAE5] bg-[#F8F8F5] text-[#343A36] hover:bg-white'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: Previous Treatment */}
          {currentStep === 4 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#06452F]">
                Have you had dental treatments before?
              </h3>
              <p className="text-sm text-[#747B76]">
                This helps us understand your past clinical history and any dental anxiety.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Regular visitor (routine 6-month cleanings)',
                  'Yes, had fillings or root canals years ago',
                  'Had orthodontic braces during childhood (teeth shifted)',
                  'Rarely visit dentist due to mild dental fear',
                  'First dental visit ever / Very anxious',
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers({ ...answers, previousTreatment: opt })}
                    className={`p-4 rounded-2xl text-left border text-sm font-medium transition-all ${
                      answers.previousTreatment === opt
                        ? 'border-[#075638] bg-[#E7F0E9] text-[#06452F] font-semibold ring-1 ring-[#075638]'
                        : 'border-[#E5EAE5] bg-[#F8F8F5] text-[#343A36] hover:bg-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: Timeline */}
          {currentStep === 5 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#06452F]">
                When would you like to begin treatment?
              </h3>
              <p className="text-sm text-[#747B76]">
                We organize priority booking slots according to clinical urgency.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Immediately (Experiencing pain or urgent event)',
                  'Within the next 1–2 weeks',
                  'Within the next 1–2 months',
                  'Just researching options & pricing',
                ].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setAnswers({ ...answers, timeline: time })}
                    className={`p-4 rounded-2xl text-left border text-sm font-medium transition-all ${
                      answers.timeline === time
                        ? 'border-[#075638] bg-[#E7F0E9] text-[#06452F] font-semibold ring-1 ring-[#075638]'
                        : 'border-[#E5EAE5] bg-[#F8F8F5] text-[#343A36] hover:bg-white'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 6: Confidential Contact Info */}
          {currentStep === 6 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#06452F]">
                Where should we send your personalised smile report?
              </h3>
              <p className="text-sm text-[#747B76]">
                Our consultant will review your answers and prepare a confidential treatment pathway summary with indicative fee ranges.
              </p>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">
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
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5EAE5] text-sm focus:outline-none focus:border-[#075638] focus:ring-1 focus:ring-[#075638]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#06452F] mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={answers.phone}
                        onChange={(e) => setAnswers({ ...answers, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5EAE5] text-sm focus:outline-none focus:border-[#075638] focus:ring-1 focus:ring-[#075638]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#06452F] mb-1">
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
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5EAE5] text-sm focus:outline-none focus:border-[#075638] focus:ring-1 focus:ring-[#075638]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#06452F] mb-1">
                    Age Group
                  </label>
                  <select
                    value={answers.ageGroup}
                    onChange={(e) => setAnswers({ ...answers, ageGroup: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5EAE5] text-sm bg-white focus:outline-none focus:border-[#075638]"
                  >
                    <option value="Under 12 (Child)">Under 12 (Child)</option>
                    <option value="12–18 years (Teen)">12–18 years (Teen)</option>
                    <option value="19–35 years">19–35 years</option>
                    <option value="36–55 years">36–55 years</option>
                    <option value="55+ years (Senior)">55+ years (Senior)</option>
                  </select>
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5 pt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errorMsg}
                </p>
              )}

              <p className="text-[11px] text-[#747B76] pt-1 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                Strict medical privacy: your details are confidential and never shared with 3rd parties.
              </p>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-[#E5EAE5]">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentStep === 1}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                currentStep === 1
                  ? 'text-gray-300 cursor-not-allowed'
                  : 'text-[#343A36] hover:bg-[#E7F0E9]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-3 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-subtle hover:shadow transition-all"
            >
              <span>{currentStep === totalSteps ? 'Generate My Smile Report' : 'Next Step'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* REPORT VIEW AFTER COMPLETION */
        <div className="space-y-6 animate-in zoom-in-95 duration-300">
          <div className="p-4 rounded-2xl bg-[#E7F0E9] border border-[#267653]/20 flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#075638] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-heading font-bold text-base text-[#06452F]">
                Assessment Complete, {answers.fullName}!
              </h4>
              <p className="text-xs text-[#343A36] mt-0.5">
                A copy of your personalised smile pathway has been sent to <strong>{answers.email}</strong>.
              </p>
            </div>
          </div>

          {/* Tailored Analysis Card */}
          <div className="rounded-2xl border border-[#E5EAE5] bg-[#F8F8F5] p-5 space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#075638] bg-white px-3 py-1 rounded-full border border-[#E5EAE5]">
              Recommended Treatment Discipline
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <span className="text-xs text-[#747B76] block">Primary Focus</span>
                <span className="text-sm font-bold text-[#06452F]">{recommendation.discipline}</span>
              </div>
              <div>
                <span className="text-xs text-[#747B76] block">Lead Specialist In-Charge</span>
                <span className="text-sm font-bold text-[#06452F]">{recommendation.leadDoctor}</span>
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

            <div className="pt-3 border-t border-[#E5EAE5] flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-[#747B76]">
                Package Alignment: <strong>{recommendation.packageMatch}</strong>
              </span>
              <span className="text-[11px] text-emerald-800 font-medium">
                0% EMI Financing Available
              </span>
            </div>
          </div>

          {/* Clinical Disclaimer */}
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/60 text-[11px] text-amber-900 leading-relaxed">
            <strong>Important Medical Disclaimer:</strong> This online assessment provides informational guidance based on your reported goals. It does not constitute a definitive medical or dental diagnosis. A clinical in-person examination with digital radiographs is necessary to verify biological suitability.
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="/contact"
              className="flex-1 py-3.5 px-6 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-center text-sm font-semibold shadow-subtle transition-all"
            >
              Book Priority Review with Specialist
            </a>
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                setCurrentStep(1);
              }}
              className="py-3 px-6 rounded-full border border-[#E5EAE5] hover:bg-[#F8F8F5] text-xs font-semibold text-[#747B76] transition-colors"
            >
              Retake Assessment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
