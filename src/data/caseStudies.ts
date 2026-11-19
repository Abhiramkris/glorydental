export interface CaseStudyData {
  id: string;
  slug: string;
  title: string;
  treatment: string;
  duration: string;
  complexity: 'Routine' | 'Complex' | 'Full-Mouth Rehabilitation';
  patientProfile: {
    age: number;
    gender: string;
    occupation: string;
    primaryConcern: string;
  };
  chiefComplaint: string;
  diagnosis: string;
  treatmentPlan: string[];
  timeline: string;
  outcome: string;
  consultantName: string;
  consultantSlug: string;
  beforeImage: string;
  afterImage: string;
  featured: boolean;
}

export const caseStudiesData: CaseStudyData[] = [
  {
    id: 'case-study-1',
    slug: 'anterior-aesthetic-reconstruction',
    title: 'Comprehensive Anterior Aesthetic Reconstruction via Digital Smile Design',
    treatment: 'Cosmetic & Aesthetic Dentistry',
    duration: '3 Weeks',
    complexity: 'Complex',
    patientProfile: {
      age: 34,
      gender: 'Female',
      occupation: 'Architect & Design Consultant',
      primaryConcern: 'Chipped front teeth and dark tetracycline staining'
    },
    chiefComplaint: '"I hide my smile during client presentations. My teeth have deep greyish bands and worn down edges that make me look much older than I am."',
    diagnosis: 'Severe Grade III intrinsic tetracycline pigmentation affecting maxillary anterior teeth, coupled with severe incisal attrition and loss of anterior guidance.',
    treatmentPlan: [
      'Facial 3D photographic analysis and Digital Smile Design (DSD) digital diagnostic wax-up.',
      'In-mouth aesthetic trial restoration using bis-acryl resin to test phonetic and functional harmony.',
      'Conservative 0.3mm to 0.5mm facial enamel preparation under dental loupe magnification.',
      'Master ceramist fabrication of 8 custom layered E.max lithium disilicate porcelain veneers.',
      'Adhesive resin cementation under strict rubber dam isolation and bite equilibration.'
    ],
    timeline: '3 Weeks total (Diagnostic visit, aesthetic try-in, preparation session, final cementation)',
    outcome: 'Complete transformation to a natural BL2 shade with lifelike depth and translucency. Patient reported complete confidence during speaking and smiling, with restored anterior chewing guidance.',
    consultantName: 'Dr. Augustine, MDS',
    consultantSlug: 'dr-augustine',
    beforeImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    id: 'case-study-2',
    slug: 'microscopic-endodontic-retreatment',
    title: 'Microscopic Endodontic Re-Treatment and Molar Preservation',
    treatment: 'Root Canal & Conservative Dentistry',
    duration: '2 Weeks',
    complexity: 'Complex',
    patientProfile: {
      age: 42,
      gender: 'Male',
      occupation: 'Software Engineering Director',
      primaryConcern: 'Severe recurring throbbing pain beneath old crown'
    },
    chiefComplaint: '"A tooth that had a root canal 3 years ago started throbbing uncontrollably. Two clinics advised extracting it and getting an implant, but I wanted to save my natural tooth."',
    diagnosis: 'Persistent apical periodontitis in tooth #46 due to an untreated calcified fourth canal (MB2) and missed apical delta infection.',
    treatmentPlan: [
      'Crown sectioning and removal under Carl Zeiss dental operating microscope.',
      'Ultrasonic retrieval of defective previous root filling materials.',
      'Microscopic exploration, identifying and negotiating the missed MB2 canal.',
      'Acoustic passive ultrasonic irrigation with sodium hypochlorite and EDTA for chemical decontamination.',
      'Warm vertical 3D hydraulic obturation using biocompatible calcium silicate sealer.',
      'Core build-up with biomimetic fiber post and placement of a monolithic Katana zirconia crown.'
    ],
    timeline: '2 Sessions spaced 10 days apart',
    outcome: 'Immediate resolution of all periapical symptoms. Follow-up 6-month CBCT showed complete radiographic bone remineralization and healing around the root apex.',
    consultantName: 'Dr. Jithu Joseph, MDS',
    consultantSlug: 'dr-jithu-joseph',
    beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    id: 'case-study-3',
    slug: 'computer-guided-immediate-implant',
    title: 'Computer-Guided Flapless Immediate Implant in Aesthetic Zone',
    treatment: 'Dental Implants & Laser Dentistry',
    duration: '4 Months',
    complexity: 'Complex',
    patientProfile: {
      age: 28,
      gender: 'Male',
      occupation: 'Professional Tennis Coach',
      primaryConcern: 'Sports trauma fractured upper front tooth'
    },
    chiefComplaint: '"I took a racquet to the mouth during training. My front tooth snapped off at the gumline and I was terrified of walking around toothless."',
    diagnosis: 'Complicated crown-root fracture of maxillary left central incisor extending 3mm subosseously, rendering the natural tooth non-restorable.',
    treatmentPlan: [
      'Immediate low-dose CBCT scan and 3D intraoral digital impression merging.',
      'Computer-aided design of a 3D printed surgical stent for flapless navigation.',
      'Minimally invasive atraumatic root extraction using periotomes without bone removal.',
      'Immediate placement of a Straumann BLX Roxolid SLActive titanium implant.',
      'Autologous PRF (Platelet-Rich Fibrin) and xenograft placement in the jumping distance.',
      'Immediate non-functional screw-retained provisional crown to support soft tissue emergence.',
      'Final CAD/CAM screw-retained zirconia crown placed after 14 weeks of osseointegration.'
    ],
    timeline: 'Same-day emergency implant and provisional crown; final ceramic crown at 14 weeks',
    outcome: 'Zero days without a tooth. Exceptional pink aesthetic score with fully preserved interdental papillae and seamless color matching with adjacent natural teeth.',
    consultantName: 'Dr. Dixit Raj, MDS',
    consultantSlug: 'dr-dixit-raj',
    beforeImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    id: 'case-study-4',
    slug: 'early-myofunctional-airway-expansion',
    title: 'Paediatric Myofunctional Expansion & Airway Correction',
    treatment: 'Interceptive & Myofunctional Therapy',
    duration: '8 Months',
    complexity: 'Routine',
    patientProfile: {
      age: 7,
      gender: 'Male',
      occupation: 'Primary School Student',
      primaryConcern: 'Chronic mouth breathing, crowded lower front teeth'
    },
    chiefComplaint: '"Our son snores at night, breathes constantly through his mouth, and his new front teeth are coming in completely crooked behind the baby teeth."',
    diagnosis: 'Severe transverse maxillary deficiency, bilateral anterior crossbite tendency, restricted airway, and low tongue resting posture.',
    treatmentPlan: [
      'Slow palatal expansion with a bonded acrylic expander to gently widen the upper dental arch.',
      'Myofunctional therapy sessions with a Myobrace trainer worn 1 hour daily plus overnight.',
      'Breathing retraining exercises encouraging nasal breathing and lip seal.',
      'Nutritional and sleep hygiene optimization.'
    ],
    timeline: '8 Months total active guidance',
    outcome: 'Expanded upper jaw created 6mm of natural space, allowing permanent incisors to align spontaneously. Snoring completely resolved and parents noted markedly improved daytime school concentration.',
    consultantName: 'Dr. Madav Chandran, MDS',
    consultantSlug: 'dr-madav-chandran',
    beforeImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    id: 'case-study-5',
    slug: 'invisalign-adult-deep-bite',
    title: 'Adult Deep Bite and Asymmetry Correction with Clear Aligners',
    treatment: 'Orthodontics (Braces & Aligners)',
    duration: '11 Months',
    complexity: 'Complex',
    patientProfile: {
      age: 39,
      gender: 'Female',
      occupation: 'Corporate General Counsel',
      primaryConcern: 'Deep bite causing lower teeth to bite into roof of mouth'
    },
    chiefComplaint: '"My lower teeth were biting into my upper palate, causing gum pain. I could not consider metal braces due to my courtroom appearances."',
    diagnosis: 'Class II Division 2 malocclusion with 90% deep bite, retroclined maxillary central incisors, and severe lower crowding.',
    treatmentPlan: [
      'iTero 3D digital intraoral scan and ClinCheck 3D computerized tooth staging.',
      '22 active Invisalign aligner pairs with bite ramps to disclude posterior teeth and intrude lower incisors.',
      'Bi-weekly aligner change protocol supported by digital dental monitoring checkups.',
      'Dual-arch clear retention with bonded lingual wire retainers.'
    ],
    timeline: '11 Months (Zero clinic emergency visits)',
    outcome: 'Deep bite reduced to an ideal 2mm overlap. Full relief of palatal soft tissue impingement and expanded broad aesthetic smile.',
    consultantName: 'Dr. Madav Chandran, MDS',
    consultantSlug: 'dr-madav-chandran',
    beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    id: 'case-study-6',
    slug: 'full-mouth-implant-rehabilitation',
    title: 'Full-Arch Fixed Zirconia Rehabilitation on 6 Implants',
    treatment: 'Dental Implants & Laser Dentistry',
    duration: '5 Months',
    complexity: 'Full-Mouth Rehabilitation',
    patientProfile: {
      age: 63,
      gender: 'Female',
      occupation: 'Retired School Principal',
      primaryConcern: 'Severe tooth mobility, inability to chew solid food'
    },
    chiefComplaint: '"I could barely eat anything harder than soft rice. My remaining teeth were loose and I felt embarrassed to laugh with my grandchildren."',
    diagnosis: 'Terminal generalized stage IV periodontitis with secondary occlusal trauma and pathological tooth migration across both arches.',
    treatmentPlan: [
      'Comprehensive 3D dual-scan protocol and digital CAD/CAM prosthetic planning.',
      'Piezosurgery atraumatic extraction of non-retainable teeth.',
      'Placement of 6 Straumann SLA dental implants in the maxilla with simultaneous sinus floor elevation.',
      'Immediate fixed high-density composite provisional bridge placed within 24 hours.',
      'Final screw-retained monolithic Katana multi-layered zirconia bridge placed after tissue stabilization.'
    ],
    timeline: '5 Months total from surgical extraction to final monolithic zirconia delivery',
    outcome: 'Full masticatory efficiency restored. Patient can eat apples, nuts, and solid foods without pain. Facial vertical dimension restored, smoothing perioral wrinkles.',
    consultantName: 'Dr. Augustine, MDS',
    consultantSlug: 'dr-augustine',
    beforeImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
    featured: false
  }
];
