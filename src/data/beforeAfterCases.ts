export interface BeforeAfterCase {
  id: string;
  title: string;
  treatmentType: 'Smile Makeover' | 'Braces' | 'Aligners' | 'Implants' | 'Whitening' | 'Veneers' | 'Gum Treatment';
  ageGroup: 'Children' | 'Teens' | 'Adults' | 'Seniors';
  duration: 'Under 3 Months' | '3–6 Months' | '6–12 Months' | '12+ Months';
  durationText: string;
  consultantName: string;
  consultantSlug: string;
  beforeImage: string;
  afterImage: string;
  shortSummary: string;
  clinicalNotes: string;
  featured: boolean;
}

export const beforeAfterCases: BeforeAfterCase[] = [
  {
    id: 'case-1-smile-makeover-glory',
    title: 'Anterior Diastema Closure & Smile Makeover Restoration',
    treatmentType: 'Smile Makeover',
    ageGroup: 'Adults',
    duration: 'Under 3 Months',
    durationText: '2 Weeks (2 Appointments)',
    consultantName: 'Dr. Jithu Joseph, MDS',
    consultantSlug: 'dr-jithu-joseph',
    beforeImage: '/images/before-makeover-glory.jpg',
    afterImage: '/images/after-makeover-glory.jpg',
    shortSummary: 'Prominent midline diastema gap, irregular incisal edges, and discoloration transformed with hand-layered aesthetic ceramic restorations.',
    clinicalNotes: 'Direct clinical case from Glory Speciality Dental Care (Pullanivila, Trivandrum). Conservative enamel preservation, anatomical contact point re-establishment, and balanced smile line harmony with biomimetic ceramic restorations.',
    featured: true
  },
  {
    id: 'case-2-dental-implant-glory',
    title: 'Precision Posterior Dental Implant Loading & Ceramic Crown',
    treatmentType: 'Implants',
    ageGroup: 'Adults',
    duration: '3–6 Months',
    durationText: 'Immediate Abutment Loading',
    consultantName: 'Dr. Augustine, MDS',
    consultantSlug: 'dr-augustine',
    beforeImage: '/images/before-implant-glory.jpg',
    afterImage: '/images/after-implant-glory.jpg',
    shortSummary: 'Missing posterior premolar restored with 3D computer-guided titanium implant fixture and custom-loaded monolithic ceramic crown.',
    clinicalNotes: 'Treated at Glory Speciality Dental Care (Pullanivila, Trivandrum). Keyhole implant placement followed by precision abutment torque verification and crown loading, achieving anatomical contact and full masticatory restoration.',
    featured: true
  },
  {
    id: 'case-3-clear-aligners-glory',
    title: 'Adult Clear Aligner Arch Alignment & Smile Expansion',
    treatmentType: 'Aligners',
    ageGroup: 'Adults',
    duration: '6–12 Months',
    durationText: '8 Months (Zero Extractions)',
    consultantName: 'Dr. Madav Chandran, MDS',
    consultantSlug: 'dr-madav-chandran',
    beforeImage: '/images/before-aligners-glory.jpg',
    afterImage: '/images/after-aligners-glory.jpg',
    shortSummary: 'Severe upper anterior crowding and narrow smile corridor corrected using computerized transparent clear aligners.',
    clinicalNotes: 'Treated by specialist orthodontists at Glory Speciality Dental Care. Non-extraction digital biomechanical staging widening arch perimeter, aligning overlapping incisors, and delivering a radiant, symmetrical smile.',
    featured: true
  },
  {
    id: 'case-3-periodontal-regeneration',
    title: 'Periodontal Decontamination & Soft-Tissue Gingival Regeneration',
    treatmentType: 'Gum Treatment',
    ageGroup: 'Adults',
    duration: 'Under 3 Months',
    durationText: '6 Weeks (Guided Biofilm Therapy)',
    consultantName: 'Dr. Dixit Raj, MDS',
    consultantSlug: 'dr-dixit-raj',
    beforeImage: '/images/before-gum-real.jpg',
    afterImage: '/images/after-gum-real.jpg',
    shortSummary: 'Resolution of chronic acute gingivitis, localized deep bleeding pockets, and microbial plaque with Swiss EMS GBT warm-water therapy.',
    clinicalNotes: 'Full-mouth ultrasonic debridement paired with 810nm diode laser biostimulation. Periodontal pockets reduced to healthy 2-3mm sulcus depths with complete cessation of bleeding on probing.',
    featured: true
  },
  {
    id: 'case-4-diastema-space-closure',
    title: 'Midline Diastema Space Closure & Anterior Realignment',
    treatmentType: 'Braces',
    ageGroup: 'Teens',
    duration: '3–6 Months',
    durationText: '4 Months',
    consultantName: 'Dr. Madav Chandran, MDS',
    consultantSlug: 'dr-madav-chandran',
    beforeImage: '/images/before-diastema-real.jpg',
    afterImage: '/images/after-diastema-real.jpg',
    shortSummary: 'Prominent 3mm midline space and incisor flare closed completely using gentle low-friction biomechanical bracket staging.',
    clinicalNotes: 'Painless elastomeric traction with continuous light forces to bodily move central incisors together while preserving natural root parallelism and bone crest.',
    featured: true
  },
  {
    id: 'case-5-crowding-arch-expansion',
    title: 'Severe Anterior Crowding & Crossbite Correction',
    treatmentType: 'Aligners',
    ageGroup: 'Adults',
    duration: '6–12 Months',
    durationText: '10 Months',
    consultantName: 'Dr. Madav Chandran, MDS',
    consultantSlug: 'dr-madav-chandran',
    beforeImage: '/images/before-crowding-real.png',
    afterImage: '/images/after-crowding-real.png',
    shortSummary: 'Severe overlapping anterior dentition and palatal displacement resolved through digital arch widening and aligners.',
    clinicalNotes: 'Maxillary expansion and selective rotational staging creating balanced arch symmetry without requiring surgical intervention.',
    featured: false
  },
  {
    id: 'case-6-full-smile-reconstruction',
    title: 'In-Office Clinical Power Whitening & Enamel Remineralisation',
    treatmentType: 'Whitening',
    ageGroup: 'Adults',
    duration: 'Under 3 Months',
    durationText: 'Single 60-Minute Session',
    consultantName: 'Dr. Madav Chandran, MDS',
    consultantSlug: 'dr-madav-chandran',
    beforeImage: '/images/before-whitening-real.jpg',
    afterImage: '/images/after-whitening-real.jpg',
    shortSummary: 'Severe persistent extrinsic and intrinsic enamel chromogenic staining brightened by 7 VITA shades with zero post-operative dentinal sensitivity.',
    clinicalNotes: 'Prescription 25% hydrogen peroxide gel activated with specialized non-thermal blue LED light across three 15-minute passes, concluded with bioactive ACP (amorphous calcium phosphate) desensitizing enamel varnish.',
    featured: false
  }
];
