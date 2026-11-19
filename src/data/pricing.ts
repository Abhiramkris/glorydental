export interface PriceItem {
  treatment: string;
  startingPrice: string;
  priceValue: number;
  notes: string;
  category: 'Diagnostic & Preventive' | 'Restorative & Endodontics' | 'Cosmetic & Veneers' | 'Orthodontics' | 'Implants & Surgery' | 'Paediatric & Growth';
}

export interface TreatmentPackage {
  id: string;
  name: string;
  startingPrice: string;
  description: string;
  badge?: string;
  inclusions: string[];
  recommendedFor: string;
}

export const priceList: PriceItem[] = [
  { treatment: 'Specialist Consultation', startingPrice: 'Rs. 500', priceValue: 500, notes: 'Includes clinical examination & treatment plan', category: 'Diagnostic & Preventive' },
  { treatment: 'Comprehensive Oral Examination', startingPrice: 'Rs. 800', priceValue: 800, notes: 'Includes 3D intraoral digital camera photography', category: 'Diagnostic & Preventive' },
  { treatment: 'Digital X-rays (RVG / OPG)', startingPrice: 'Rs. 400', priceValue: 400, notes: 'Per tooth RVG or full mouth panoramic OPG', category: 'Diagnostic & Preventive' },
  { treatment: 'Ultrasonic Scaling & Polishing', startingPrice: 'Rs. 1,500', priceValue: 1500, notes: 'Complete supra & subgingival plaque removal', category: 'Diagnostic & Preventive' },
  { treatment: 'Swiss EMS Guided Biofilm Therapy (GBT)', startingPrice: 'Rs. 2,800', priceValue: 2800, notes: 'Painless warm-water erythritol biofilm removal', category: 'Diagnostic & Preventive' },
  { treatment: 'Biomimetic Composite Restoration', startingPrice: 'Rs. 1,800', priceValue: 1800, notes: 'Per tooth, polychromatic shade-matched resin', category: 'Restorative & Endodontics' },
  { treatment: 'Microscope Root Canal Treatment (Anterior)', startingPrice: 'Rs. 4,500', priceValue: 4500, notes: 'Under high-magnification operating microscope', category: 'Restorative & Endodontics' },
  { treatment: 'Microscope Root Canal Treatment (Posterior Molar)', startingPrice: 'Rs. 6,500', priceValue: 6500, notes: 'Rotary NiTi & 3D bioceramic hydraulic obturation', category: 'Restorative & Endodontics' },
  { treatment: 'Endodontic Re-Treatment (Failed Root Canal)', startingPrice: 'Rs. 8,000', priceValue: 8000, notes: 'Removal of old obturation & ultrasonic disinfection', category: 'Restorative & Endodontics' },
  { treatment: 'Monolithic Zirconia Dental Crown', startingPrice: 'Rs. 9,500', priceValue: 9500, notes: 'CAD/CAM precision milled, 15-year warranty', category: 'Restorative & Endodontics' },
  { treatment: 'E.max Lithium Disilicate Ceramic Crown', startingPrice: 'Rs. 11,000', priceValue: 11000, notes: 'High aesthetic translucency for anterior teeth', category: 'Restorative & Endodontics' },
  { treatment: 'Dental Bridge (per unit)', startingPrice: 'Rs. 7,500', priceValue: 7500, notes: 'Metal-free aesthetic ceramic or zirconia', category: 'Restorative & Endodontics' },
  { treatment: 'Dental Implant (Straumann / Nobel Biocare)', startingPrice: 'Rs. 28,000', priceValue: 28000, notes: 'Includes premium titanium fixture & surgical placement', category: 'Implants & Surgery' },
  { treatment: 'Implant Abutment + CAD/CAM Crown', startingPrice: 'Rs. 14,000', priceValue: 14000, notes: 'Custom titanium abutment and screw-retained crown', category: 'Implants & Surgery' },
  { treatment: 'Orthodontic Braces (Self-Ligating Ceramic)', startingPrice: 'Rs. 42,000', priceValue: 42000, notes: 'Discreet low-friction aesthetic brackets', category: 'Orthodontics' },
  { treatment: 'Clear Aligners (Certified Invisalign)', startingPrice: 'Rs. 85,000', priceValue: 85000, notes: 'Includes iTero 3D scan, ClinCheck & retainers', category: 'Orthodontics' },
  { treatment: 'Philips Zoom Laser Teeth Whitening', startingPrice: 'Rs. 9,500', priceValue: 9500, notes: 'Single-visit in-office, up to 8 shades brighter', category: 'Cosmetic & Veneers' },
  { treatment: 'Custom Ultra-Thin Porcelain Veneers', startingPrice: 'Rs. 10,500', priceValue: 10500, notes: 'Per tooth, minimal-prep hand-layered E.max', category: 'Cosmetic & Veneers' },
  { treatment: 'Paediatric Comprehensive Consultation', startingPrice: 'Rs. 600', priceValue: 600, notes: 'Child-friendly environment & habit analysis', category: 'Paediatric & Growth' },
  { treatment: 'Pit & Fissure Sealants (Child Molar)', startingPrice: 'Rs. 900', priceValue: 900, notes: 'Protects erupting permanent molars from decay', category: 'Paediatric & Growth' },
  { treatment: 'Interceptive Orthodontics / Palatal Expansion', startingPrice: 'Rs. 16,000', priceValue: 16000, notes: 'Custom expander to guide jaw development', category: 'Paediatric & Growth' },
  { treatment: 'Orofacial Myofunctional Therapy', startingPrice: 'Rs. 12,000', priceValue: 12000, notes: 'Trainer appliance + breathing habit retraining', category: 'Paediatric & Growth' },
  { treatment: 'Diode Laser Periodontal Pocket Decontamination', startingPrice: 'Rs. 4,000', priceValue: 4000, notes: 'Full-mouth bacterial eradication without surgery', category: 'Diagnostic & Preventive' },
  { treatment: 'Periodontal Flap Surgery (per quadrant)', startingPrice: 'Rs. 6,000', priceValue: 6000, notes: 'Deep regenerative bone grafting access', category: 'Diagnostic & Preventive' },
  { treatment: 'Simple Dental Extraction', startingPrice: 'Rs. 1,200', priceValue: 1200, notes: 'Atraumatic forceps extraction with local anesthesia', category: 'Implants & Surgery' },
  { treatment: 'Surgical Extraction (Impacted Wisdom Tooth)', startingPrice: 'Rs. 5,000', priceValue: 5000, notes: 'Piezosurgery minimally traumatic extraction with PRF', category: 'Implants & Surgery' },
  { treatment: 'Painless Laser Frenectomy', startingPrice: 'Rs. 4,500', priceValue: 4500, notes: 'Soft-tissue diode laser, suture-less, fast healing', category: 'Implants & Surgery' }
];

export const treatmentPackages: TreatmentPackage[] = [
  {
    id: 'package-preventive',
    name: 'Preventive Care Package',
    startingPrice: 'Rs. 3,200',
    description: 'Comprehensive biannual wellness maintenance designed to prevent cavities and protect gum health.',
    badge: 'Most Popular',
    inclusions: [
      'Comprehensive 3D intraoral diagnostic examination',
      'Full mouth digital low-dose radiograph checkup',
      'Swiss EMS Guided Biofilm Therapy (painless cleaning)',
      'High-grade fluoride tooth remineralization varnish',
      'Personalized oral hygiene prescription & home care kit'
    ],
    recommendedFor: 'Adults and teenagers seeking optimal proactive oral hygiene every 6 months.'
  },
  {
    id: 'package-smile-makeover',
    name: 'Aesthetic Smile Makeover Package',
    startingPrice: 'Rs. 58,000',
    description: 'Bespoke anterior transformation combining Digital Smile Design, whitening, and custom ceramic artistry.',
    badge: 'Aesthetic Suite',
    inclusions: [
      'Digital Smile Design (DSD) 3D photography & facial scan',
      'In-mouth aesthetic mock-up test drive',
      'Philips Zoom WhiteSpeed laser teeth whitening',
      '4 to 6 Minimal-prep hand-layered E.max ceramic veneers',
      'Bite equilibration and night-guard protection'
    ],
    recommendedFor: 'Patients desiring to correct chipped, discolored, or uneven anterior teeth with natural elegance.'
  },
  {
    id: 'package-orthodontic-aligner',
    name: 'Orthodontic / Aligner Package',
    startingPrice: 'Rs. 75,000',
    description: 'Full digital smile alignment with state-of-the-art Invisalign clear aligners or Damon aesthetic brackets.',
    badge: 'Discreet Correction',
    inclusions: [
      'High-resolution iTero Element 3D digital intraoral scan',
      'ClinCheck virtual 3D treatment movement simulation',
      'Full customized aligner series or ceramic aesthetic brackets',
      'All periodic progress review visits over the treatment course',
      'Post-treatment clear Vivera retention appliances'
    ],
    recommendedFor: 'Teens and working adults wanting to straighten teeth discreetly without metal wires.'
  },
  {
    id: 'package-implant',
    name: 'Permanent Implant Package',
    startingPrice: 'Rs. 39,500',
    description: 'Turnkey tooth replacement with 3D CBCT guided surgery and custom screw-retained ceramic restoration.',
    badge: 'Permanent Solution',
    inclusions: [
      'High-resolution 3D CBCT bone scan evaluation',
      'Computer-planned 3D printed surgical navigation template',
      'Premium medical titanium implant fixture (Straumann / Nobel)',
      'Custom CAD/CAM titanium abutment',
      'Monolithic layered zirconia ceramic final crown'
    ],
    recommendedFor: 'Anyone missing one or more teeth looking for natural chewing strength and lifelong durability.'
  },
  {
    id: 'package-paediatric',
    name: 'Paediatric Growth & Care Package',
    startingPrice: 'Rs. 2,800',
    description: 'Gentle, engaging dental health assessment tailored specifically for your child’s developmental milestones.',
    badge: 'Gentle Care',
    inclusions: [
      'Friendly child-psychology oral examination & habit screening',
      'Painless plaque disclosure and gentle polishing',
      'Protective pit-and-fissure sealants on erupting molars',
      'Enamel-strengthening topical fluoride application',
      'Fun dental passport & nutritional brushing education'
    ],
    recommendedFor: 'Children aged 2 to 12 years to foster happy, cavity-free childhood smiles.'
  },
  {
    id: 'package-family-annual',
    name: 'Family Annual Dental Health Plan',
    startingPrice: 'Rs. 7,900',
    description: 'Year-round oral care coverage for up to 4 family members with priority appointments and exclusive benefits.',
    badge: 'Family Value',
    inclusions: [
      'Two comprehensive clinical checkups per family member per year',
      'Two full-mouth Guided Biofilm Therapy cleanings per member',
      'Digital diagnostic radiographs whenever clinically required',
      '15% priority savings on all restorative, cosmetic, and surgical treatments',
      'Priority emergency consultation access within 2 hours'
    ],
    recommendedFor: 'Families of 3 to 5 looking for predictable, stress-free comprehensive dental coverage.'
  }
];

export const paymentOptions = {
  methods: ['All Major Credit & Debit Cards (Visa, Mastercard, RuPay)', 'UPI (Google Pay, PhonePe, Paytm)', 'Net Banking', 'Cash'],
  emiFinancing: [
    '0% Interest Equated Monthly Installment (EMI) options available for 3, 6, 9, and 12 months.',
    'Fast digital approval with major credit cards and partner healthcare NBFCs (Bajaj Finserv, Pine Labs).',
    'Transparent breakdown—zero hidden processing charges.'
  ],
  insuranceSupport: [
    'Direct reimbursement assistance for private corporate health and dental insurance plans.',
    'Detailed itemized clinical invoices, diagnostic X-rays, and specialist medical certificates provided.',
    'Pre-authorization documentation support for major insurers.'
  ]
};
