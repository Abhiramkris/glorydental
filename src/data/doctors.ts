export interface DoctorData {
  slug: string;
  name: string;
  qualifications: string;
  designation: string;
  experienceYears: string;
  image: string;
  currentRole: string;
  bio: string[];
  areasOfExpertise: string[];
  qualificationsAndCertifications: string[];
  clinicalAffiliations: string[];
  treatedCasesCount: string;
  quote: string;
  relatedServiceSlugs: string[];
}

export const doctorsData: DoctorData[] = [
  {
    slug: 'dr-jithu-joseph',
    name: 'Dr. Jithu Joseph',
    qualifications: 'MDS – Conservative Dentistry & Endodontics',
    designation: 'Consultant Endodontist',
    experienceYears: '13+ Years',
    image: '/images/dr-jithu-joseph.jpg',
    currentRole: 'Consultant Endodontist, KIMS, Trivandrum & Glory Speciality Dental Care',
    bio: [
      'Dr. Jithu Joseph is a specialist in Conservative Dentistry and Endodontics, with more than 13 years of clinical experience. He is currently a Consultant Endodontist at KIMS, Trivandrum, and has extensive experience in the diagnosis and management of complex dental conditions, particularly those involving the dental pulp and root canal system.',
      'His clinical approach focuses on precision, advanced endodontic techniques, preservation of natural teeth, and comfortable patient care. His experience enables him to manage routine as well as challenging endodontic cases with a strong emphasis on predictable, long-term outcomes.'
    ],
    areasOfExpertise: [
      'Advanced Root Canal Therapy & Re-treatment',
      'Microscope-Assisted Conservative Dentistry',
      'Preservation of Natural Dentition',
      'Diagnosis & Management of Complex Pulp Conditions',
      'Biomimetic Restorations, Inlays & Onlays'
    ],
    qualificationsAndCertifications: [
      'Master of Dental Surgery (MDS) – Conservative Dentistry & Endodontics',
      'Consultant Endodontist at KIMS, Trivandrum',
      'Advanced Endodontic Techniques & Rotary Instrumentation',
      '13+ Years of Specialized Hospital & Private Clinical Practice'
    ],
    clinicalAffiliations: [
      'Consultant Endodontist, KIMS, Trivandrum',
      'Dental Council of India (DCI)',
      'Indian Dental Association (IDA)',
      'Indian Endodontic Society (IES)'
    ],
    treatedCasesCount: '10,000+',
    quote: 'Our clinical philosophy focuses on precision, advanced endodontic techniques, preservation of natural teeth, and comfortable patient care for predictable, long-term outcomes.',
    relatedServiceSlugs: [
      'root-canal-conservative-dentistry',
      'preventive-general-dentistry',
      'cosmetic-aesthetic-dentistry',
      'paediatric-preventive-dentistry',
      'orthodontics-braces-aligners',
      'dental-implants-laser-dentistry'
    ]
  },
  {
    slug: 'dr-augustine',
    name: 'Dr. Augustine',
    qualifications: 'MDS – Prosthodontics & Crown Bridge',
    designation: 'Consultant Prosthodontist & Full Mouth Rehabilitation Specialist',
    experienceYears: '15+ Years',
    image: '/images/dr-augustine.jpg',
    currentRole: 'Consultant Prosthodontist, KIMS Hospital, Trivandrum & Glory Speciality Dental Care',
    bio: [
      'Dr. Augustine is a renowned Prosthodontist and Full Mouth Rehabilitation Specialist with over 15 years of clinical experience. He is currently associated with KIMS Hospital, Trivandrum, where he provides specialised dental care with a focus on restoring function, aesthetics, and confidence through comprehensive dental rehabilitation.',
      'He specialises in Complete Dentures and Full Mouth Rehabilitation, offering personalised treatment solutions to restore healthy, functional, and beautiful smiles. His expertise and commitment to excellence ensure high standards of prosthodontic care.'
    ],
    areasOfExpertise: [
      'Full Mouth Rehabilitation & Occlusal Reconstruction',
      'Complete Dentures & Precision Removable Prosthodontics',
      'Fixed Dental Prostheses, Crowns & Bridges',
      'Aesthetic Smile Restorations & Veneers',
      'Implant-Supported Overdentures & Prosthetics'
    ],
    qualificationsAndCertifications: [
      'Master of Dental Surgery (MDS) – Prosthodontics',
      'Consultant Prosthodontist at KIMS Hospital, Trivandrum',
      'Specialist in Complete Dentures and Full Mouth Rehabilitation',
      '15+ Years of Specialized Clinical and Hospital Experience'
    ],
    clinicalAffiliations: [
      'Consultant Prosthodontist, KIMS Hospital, Trivandrum',
      'Dental Council of India (DCI)',
      'Indian Prosthodontic Society (IPS)',
      'Indian Dental Association (IDA)'
    ],
    treatedCasesCount: '12,000+',
    quote: 'Our commitment is to restore function, aesthetics, and confidence through comprehensive, personalised dental rehabilitation and precision prosthodontic excellence.',
    relatedServiceSlugs: [
      'cosmetic-aesthetic-dentistry',
      'dental-implants-laser-dentistry',
      'root-canal-conservative-dentistry',
      'preventive-general-dentistry'
    ]
  },
  {
    slug: 'dr-madav-chandran',
    name: 'Dr. Madav Chandran',
    qualifications: 'MDS – Orthodontics',
    designation: 'Consultant Orthodontist | Certified Invisalign® Provider',
    experienceYears: '14+ Years',
    image: '/images/dr-madav-chandran.jpg',
    currentRole: 'Associate Professor at Pushpagiri Dental College & Consultant Orthodontist, Glory Speciality Dental Care',
    bio: [
      'Dr. Madav Chandran is a specialist in Orthodontics with more than 14 years of clinical experience. He is a Certified Invisalign® Provider and currently serves as an Associate Professor at Pushpagiri Dental College.',
      'With extensive clinical experience across diverse patient populations, Dr. Madav has practised orthodontics in Kerala, the Maldives, and the UAE, gaining broad exposure to contemporary orthodontic treatment approaches.',
      'His expertise encompasses comprehensive orthodontic treatment, aesthetic orthodontics, clear aligner therapy, and adult orthodontic care, with treatment plans tailored to each patient\'s individual dental and facial needs.',
      'With his combination of clinical experience, academic involvement, and international practice exposure, Dr. Madav is committed to delivering precise, personalised, and contemporary orthodontic care to patients seeking healthy function and confident smiles.'
    ],
    areasOfExpertise: [
      'Certified Invisalign® Clear Aligner Therapy',
      'Comprehensive Orthodontic Treatment',
      'Aesthetic & Ceramic Discreet Braces',
      'Adult Orthodontics & Pre-Prosthetic Alignment',
      'Contemporary Facial & Dental Harmonization'
    ],
    qualificationsAndCertifications: [
      'Master of Dental Surgery (MDS) – Orthodontics',
      'Certified Invisalign® Provider',
      'Associate Professor, Pushpagiri Dental College',
      'International Practice Experience in Kerala, Maldives, and UAE',
      '14+ Years of Clinical and Academic Orthodontic Mastery'
    ],
    clinicalAffiliations: [
      'Associate Professor, Pushpagiri Dental College',
      'Dental Council of India (DCI)',
      'Indian Orthodontic Society (IOS)',
      'Indian Dental Association (IDA)'
    ],
    treatedCasesCount: '8,000+',
    quote: 'Our commitment is to deliver precise, personalised, and contemporary orthodontic care tailored to each patient\'s individual dental and facial needs for healthy function and a confident smile.',
    relatedServiceSlugs: [
      'orthodontics-braces-aligners',
      'interceptive-myofunctional-therapy',
      'cosmetic-aesthetic-dentistry'
    ]
  },
  {
    slug: 'dr-dixit-raj',
    name: 'Dr. Dixit Raj',
    qualifications: 'MDS – Periodontics',
    designation: 'Consultant Periodontist | Specialist in Periodontics, Laser Dentistry & Implantology',
    experienceYears: '13+ Years',
    image: '/images/dr-dixit-raj.jpg',
    currentRole: 'Consultant at KIMS, Trivandrum & Glory Speciality Dental Care',
    bio: [
      'Dr. Dixit Raj is a specialist in Periodontics with more than 13 years of clinical experience. He is currently a Consultant at KIMS, Trivandrum, and has developed extensive expertise in the diagnosis and management of gum and periodontal conditions.',
      'He has a special interest and expertise in Laser Dentistry and Dental Implantology, combining advanced technology with evidence-based treatment approaches to achieve predictable and long-term results.',
      'His areas of expertise include advanced periodontal therapy, laser-assisted gum treatments, professional deep cleaning, periodontal surgery, dental implant placement, and comprehensive management of gum health.',
      'With a strong focus on precision, minimally invasive techniques, and patient comfort, Dr. Dixit is committed to restoring and maintaining the health of the supporting structures of the teeth while helping patients achieve a healthy and confident smile.'
    ],
    areasOfExpertise: [
      'Advanced Periodontal Therapy & Regenerative Surgery',
      'Laser-Assisted Gum Treatments & Bacterial Decontamination',
      'Dental Implant Placement & Bone Augmentation',
      'Professional Deep Cleaning & EMS Guided Biofilm Therapy',
      'Periodontal Plastic Surgery & Receding Gum Coverage',
      'Comprehensive Management of Gum & Periodontal Health'
    ],
    qualificationsAndCertifications: [
      'Master of Dental Surgery (MDS) – Periodontics & Implantology',
      'Consultant Periodontist, KIMS, Trivandrum',
      'Advanced Certified Laser Dentistry Clinician',
      'Specialist in Precision Dental Implantology',
      '13+ Years of Specialized Hospital & Private Clinical Experience'
    ],
    clinicalAffiliations: [
      'Consultant Periodontist, KIMS, Trivandrum',
      'Dental Council of India (DCI)',
      'Indian Society of Periodontology (ISP)',
      'Indian Dental Association (IDA)'
    ],
    treatedCasesCount: '9,000+',
    quote: 'With a strong focus on precision, minimally invasive techniques, and patient comfort, we are committed to restoring and maintaining the health of the supporting structures of the teeth while helping patients achieve a healthy and confident smile.',
    relatedServiceSlugs: [
      'periodontal-gum-care',
      'dental-implants-laser-dentistry',
      'oral-minor-surgical-procedures',
      'preventive-general-dentistry'
    ]
  }
];
