export interface ServiceData {
  slug: string;
  title: string;
  category: 'Preventive' | 'For Adults' | 'For Children' | 'Cosmetic' | 'Surgical';
  specialtyTag: string;
  shortSummary: string;
  philosophyIntro?: string;
  leadDoctorSlug: string;
  leadDoctorName: string;
  heroImage: string;
  fullDescription: string[];
  whoIsItFor: string[];
  whatsIncluded: string[];
  expectedOutcomes: string[];
  startingPrice: string;
  numberVisits: string;
  expectedDuration: string;
  beforeAfter?: {
    beforeImage: string;
    afterImage: string;
    caption: string;
  };
  faqs: { question: string; answer: string }[];
}

export const servicesData: ServiceData[] = [
  {
    slug: 'preventive-general-dentistry',
    title: 'Preventive & General Dentistry',
    category: 'Preventive',
    specialtyTag: 'Preventive & Diagnostic Care',
    shortSummary: 'Proactive oral wellness, digital high-resolution diagnostics, and Swiss EMS Guided Biofilm Therapy for lifelong natural tooth preservation.',
    leadDoctorSlug: 'dr-jithu-joseph',
    leadDoctorName: 'Dr. Jithu Joseph, MDS',
    heroImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    fullDescription: [
      'Preventive dentistry forms the foundation of our clinical philosophy at Glory Speciality Dental Care. Rather than waiting for tooth decay or gum disease to manifest painful symptoms, our specialist-guided protocol identifies microscopic demineralization and plaque buildup at the earliest subclinical stages.',
      'We incorporate the gold-standard Swiss EMS AirFlow Guided Biofilm Therapy (GBT). This cutting-edge, minimally invasive protocol gently removes stubborn bacterial biofilm and tartar using warmed erythritol powder and warm water, delivering an extraordinarily comfortable, pain-free clean suitable even for highly sensitive teeth.',
      'Our comprehensive oral examinations include digital ultra-low-radiation intraoral radiographs, laser fluorescence caries detection, and detailed occlusal harmony evaluations.'
    ],
    whoIsItFor: [
      'Patients seeking routine six-month preventive maintenance and plaque removal.',
      'Individuals with tooth sensitivity or mild gum bleeding during brushing.',
      'Patients with a history of recurrent dental decay requiring remineralization protocols.',
      'Adults and teens desiring an anxiety-free, gentle cleaning experience without scraping.'
    ],
    whatsIncluded: [
      'Routine Dental Check-ups',
      'Comprehensive Oral Examination',
      'Digital Dental X-rays',
      'Professional Scaling & Polishing',
      'EMS Guided Biofilm Therapy (GBT) – Airflow System',
      'Oral Cancer Screening',
      'Preventive Dental Care and Oral Hygiene Guidance'
    ],
    expectedOutcomes: [
      'Fresh, deeply cleansed oral environment without plaque or surface stains.',
      'Zero bleeding and reduction in microbial gum inflammation within 48 hours.',
      'Early detection and arrest of cavities before invasive restorations are required.'
    ],
    startingPrice: 'Rs. 1,500',
    numberVisits: '1 visit (Every 6 months)',
    expectedDuration: '45 – 60 minutes',
    beforeAfter: {
      beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      caption: 'Painless Guided Biofilm Therapy stain removal and tartar elimination on lower incisors.'
    },
    faqs: [
      {
        question: 'Does Guided Biofilm Therapy hurt if I have sensitive teeth?',
        answer: 'Not at all. Unlike traditional ultrasonic scaling which relies on metallic vibration and cold water, EMS GBT utilizes warmed water and microscopic round erythritol powder particles. It is extraordinarily soothing, warm, and 100% gentle on enamel and soft tissues.'
      },
      {
        question: 'How often should I schedule a preventive oral examination?',
        answer: 'For most healthy adults and children, a 6-month interval is ideal. Patients managing active periodontal conditions or wearing fixed orthodontic appliances may benefit from 3 to 4-month maintenance visits.'
      }
    ]
  },
  {
    slug: 'root-canal-conservative-dentistry',
    title: 'Root Canal & Conservative Dentistry',
    category: 'For Adults',
    specialtyTag: 'Microscopic Endodontics',
    shortSummary: 'Precision microscope-assisted root canal therapy that relieves acute pain, preserves your natural tooth structure, and restores full chewing strength.',
    leadDoctorSlug: 'dr-jithu-joseph',
    leadDoctorName: 'Dr. Jithu Joseph, MDS',
    heroImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80',
    fullDescription: [
      'A root canal treatment should never be feared. At Glory Speciality Dental Care, root canal therapy is performed with precision and advanced endodontic techniques by Consultant Endodontist Dr. Jithu Joseph (Consultant at KIMS, Trivandrum, with 13+ years experience). This allows high-magnification illumination and visualization of hidden extra canals and complex anatomical pulp conditions.',
      'We combine computerized rotary nickel-titanium instrumentation, 3D warm vertical gutta-percha obturation, and biocompatible hydraulic bioceramic sealers. The procedure is performed under profound local anesthesia utilizing computer-controlled injection technology for absolute comfort.',
      'Our priority is conservative tooth preservation. We retain maximum natural enamel and dentin wall thickness, reinforcing the treated tooth with monolithic zirconia or CAD/CAM ceramic overlays.'
    ],
    whoIsItFor: [
      'Patients experiencing severe throbbing tooth pain, spontaneous aching, or sleep disturbance.',
      'Teeth with deep cavities extending into the dental pulp or nerve chamber.',
      'Teeth with lingering sensitivity to hot or cold temperatures lasting more than 15 seconds.',
      'Teeth exhibiting periapical abscesses, gum pimples, or traumatic fractures.'
    ],
    whatsIncluded: [
      'Advanced Root Canal Treatments',
      'Re-root Canal Treatments',
      'Restorative Dentistry',
      'Composite Restorations',
      'Dental Inlays & Onlays',
      'Biomimetic Restorations',
      'Minimally Invasive Restorative Procedures',
      'Dental Crowns & Bridges'
    ],
    expectedOutcomes: [
      'Immediate and lasting elimination of agonizing dental pain and infection.',
      'Complete preservation of the natural tooth root, preventing costly tooth extraction.',
      'Restoration of 100% biting and chewing capacity when protected by a crown.'
    ],
    startingPrice: 'Rs. 4,500',
    numberVisits: '1 – 2 visits (Often completed in a single comfortable session)',
    expectedDuration: '60 – 75 minutes per visit',
    beforeAfter: {
      beforeImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
      caption: 'Microscopic single-visit root canal and aesthetic monolithic zirconia crown on lower molar.'
    },
    faqs: [
      {
        question: 'Will root canal treatment hurt?',
        answer: 'No. Modern anesthesia and microscopic techniques make root canal treatment no more uncomfortable than having a standard filling placed. In fact, the procedure immediately stops the excruciating pain caused by the infected nerve.'
      },
      {
        question: 'Do all root canal-treated teeth need a crown?',
        answer: 'Back teeth (molars and premolars) endure tremendous chewing forces. Once devitalized, they become brittle and require a protective crown or ceramic onlay to prevent catastrophic vertical fracture.'
      }
    ]
  },
  {
    slug: 'paediatric-preventive-dentistry',
    title: 'Paediatric & Preventive Dentistry',
    category: 'For Children',
    specialtyTag: 'Paedodontics & Child Care',
    shortSummary: 'Gentle, psychology-informed pediatric dental care designed to nurture joyful, tear-free dental visits and strong teeth for infants, children, and teens.',
    leadDoctorSlug: 'dr-jithu-joseph',
    leadDoctorName: 'Dr. Jithu Joseph, MDS',
    heroImage: 'https://images.unsplash.com/photo-1629909615184-74f495363b63?auto=format&fit=crop&w=1200&q=80',
    fullDescription: [
      'Children are not just miniature adults; their developing teeth, jaws, and emotional psychology demand specialized, compassionate care. Spearheaded by our specialist team at Glory Speciality Dental Care, our pediatric wing is intentionally designed to cultivate an anxiety-free, playful, and calming environment.',
      'From a child’s very first tooth through adolescence, we focus heavily on preventive interceptive therapies, dietary guidance, pit-and-fissure sealants, and early habit correction (such as mouth breathing or thumb sucking).',
      'When treatment is required, our "Tell-Show-Do" behavioral technique, gentle numbing gels, and child-friendly language ensure your child feels secure, respected, and empowered throughout their visit.'
    ],
    whoIsItFor: [
      'Infants aged 6–12 months arriving for their foundational first dental birthday checkup.',
      'Toddlers and children with early childhood caries, tooth decay, or toothache.',
      'Children requiring painless pit and fissure sealants or fluoride varnish.',
      'Anxious children who have had stressful dental experiences at other clinics.'
    ],
    whatsIncluded: [
      'Comprehensive Paediatric Dental Care',
      'Preventive Dentistry for Children',
      'Early Diagnosis & Treatment',
      'Management of Childhood Dental Problems',
      'Child-Friendly Dental Procedures',
      'Preventive and Growth-Oriented Dental Care'
    ],
    expectedOutcomes: [
      'A positive, confident relationship with dental care that lasts into adulthood.',
      'Up to 80% reduction in future molar cavities with protective sealants.',
      'Sound guidance of permanent teeth eruption into healthy, aligned positions.'
    ],
    startingPrice: 'Rs. 1,000',
    numberVisits: '1 visit (Routine biannual checkup)',
    expectedDuration: '30 – 45 minutes',
    beforeAfter: {
      beforeImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
      caption: 'Gentle aesthetic composite restoration on fractured primary incisor in a 6-year-old.'
    },
    faqs: [
      {
        question: 'When should a child first visit the dentist?',
        answer: 'The international pediatric dental consensus recommends bringing your baby within 6 months of the first tooth erupting, or by their first birthday.'
      },
      {
        question: 'Why treat baby teeth if they will fall out anyway?',
        answer: 'Primary teeth are crucial for proper chewing, speech development, and facial bone structure. Most importantly, they serve as natural space maintainers for the permanent teeth growing underneath.'
      }
    ]
  },
  {
    slug: 'interceptive-myofunctional-therapy',
    title: 'Interceptive & Myofunctional Therapy',
    category: 'For Children',
    specialtyTag: 'Early Orthodontics & Airway',
    shortSummary: 'Guiding healthy facial and jaw growth through habit correction and early myofunctional therapy to prevent future complex orthodontics.',
    leadDoctorSlug: 'dr-madav-chandran',
    leadDoctorName: 'Dr. Madav Chandran, MDS',
    heroImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    fullDescription: [
      'Traditional orthodontics often waits until all permanent teeth have erupted (ages 12–14), often requiring tooth extractions. Interceptive and myofunctional therapy treats the root cause between ages 5 and 10, when facial bones are actively growing and highly adaptable.',
      'We address mouth breathing, tongue thrusting, improper swallowing patterns, and thumb sucking. By restoring nasal breathing and normal resting tongue posture on the palate, we promote natural transverse jaw expansion.',
      'Using prefabricated myofunctional trainers, palatal expanders, and targeted muscle exercises, we create adequate space for permanent teeth, dramatically simplifying or completely eliminating the need for future braces.'
    ],
    whoIsItFor: [
      'Children aged 5–11 exhibiting mouth breathing, snoring, or restless sleep.',
      'Kids with narrow dental arches, severe crossbites, or thumb-sucking habits.',
      'Children whose adult front teeth are erupting twisted or behind baby teeth.',
      'Parents looking to prevent complex future orthodontic extractions.'
    ],
    whatsIncluded: [
      'Interceptive Orthodontic Treatment',
      'Myofunctional Therapy',
      'Biofunctional Interceptive Therapy',
      'Habit Correction',
      'Early Management of Developing Malocclusion',
      'Growth and Development Assessment'
    ],
    expectedOutcomes: [
      'Natural widening of narrow dental arches to accommodate incoming permanent teeth.',
      'Restoration of nasal breathing, improved sleep quality, and daytime focus.',
      'Balanced facial profile development and reduced risk of dental trauma.'
    ],
    startingPrice: 'Rs. 15,000',
    numberVisits: 'Multi-phase over 6 – 12 months (Monthly reviews)',
    expectedDuration: '30 minutes per review visit',
    beforeAfter: {
      beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      caption: 'Early palatal expansion and myofunctional trainer resolving severe anterior crossbite in an 8-year-old.'
    },
    faqs: [
      {
        question: 'What is the ideal age for interceptive therapy?',
        answer: 'Between ages 6 and 9. At this developmental window, the palatal sutures are soft and receptive to gentle, non-surgical widening.'
      },
      {
        question: 'Does the child wear the trainer appliance all day?',
        answer: 'No. Most myofunctional appliances are worn for just 1 to 2 hours during the daytime while reading or doing homework, plus overnight during sleep.'
      }
    ]
  },
  {
    slug: 'orthodontics-braces-aligners',
    title: 'Orthodontics (Braces & Aligners)',
    category: 'For Adults',
    specialtyTag: 'Orthodontics & Dentofacial Orthopaedics',
    shortSummary: 'Certified Invisalign® clear aligners, ceramic braces, and advanced biomechanical bite corrections led by Dr. Madav Chandran.',
    leadDoctorSlug: 'dr-madav-chandran',
    leadDoctorName: 'Dr. Madav Chandran, MDS',
    heroImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80',
    fullDescription: [
      'Straight teeth are not merely an aesthetic asset—they are essential for long-term gum health, balanced chewing efficiency, and TMJ joint comfort. Led by Dr. Madav Chandran, Certified Invisalign® Provider and Associate Professor at Pushpagiri Dental College with 14+ years of clinical mastery, our orthodontic clinic offers the most advanced alignment technologies available today.',
      'We utilize digital 3D intraoral scanning to capture accurate impressions of your dentition in under three minutes, allowing you to preview your simulated final smile outcome before even starting treatment.',
      'Whether you choose virtually invisible custom clear aligners or low-friction self-ligating aesthetic ceramic braces, our biomechanically precise plans ensure predictable, comfortable tooth movement with minimal clinic visits.'
    ],
    whoIsItFor: [
      'Adults and teens with crowded, overlapping, or spaced teeth.',
      'Patients with overbites, underbites, open bites, or chewing asymmetry.',
      'Working professionals seeking a completely discreet, removable alignment solution.',
      'Individuals who previously had braces during childhood and experienced relapse.'
    ],
    whatsIncluded: [
      'Straight-Wire Orthodontics',
      'Conventional Braces',
      'Adult Orthodontics',
      'Lingual Orthodontics',
      'Specialised Orthodontic Treatment',
      'Clear Aligner Treatments, including Invisalign® and other leading aligner systems'
    ],
    expectedOutcomes: [
      'Flawlessly aligned teeth and an expansive, balanced smile arc.',
      'Significantly easier flossing and brushing, preventing periodontal inflammation.',
      'Optimal occlusal harmony that protects against uneven tooth wear.'
    ],
    startingPrice: 'Rs. 35,000 (Braces) / Rs. 85,000 (Aligners)',
    numberVisits: 'Checkups every 6 – 8 weeks',
    expectedDuration: '6 – 18 months depending on complexity',
    beforeAfter: {
      beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      caption: 'Non-extraction Invisalign clear aligner transformation correcting severe lower anterior crowding in 11 months.'
    },
    faqs: [
      {
        question: 'Are clear aligners as effective as traditional metal braces?',
        answer: 'Yes. With modern attachments and computerized biomechanical staging, Invisalign aligners treat over 90% of complex orthodontic cases including deep bites, rotations, and spacing.'
      },
      {
        question: 'How many hours a day must I wear my aligners?',
        answer: 'For optimal predictable progress, aligners should be worn 20 to 22 hours per day, removing them only to eat, drink hot beverages, brush, and floss.'
      }
    ]
  },
  {
    slug: 'cosmetic-aesthetic-dentistry',
    title: 'Cosmetic & Aesthetic Dentistry',
    category: 'Cosmetic',
    specialtyTag: 'Smile Design & Veneers',
    shortSummary: 'Custom-crafted ultra-thin porcelain veneers, biomimetic composite bonding, and in-office Philips Zoom whitening for a natural, breathtaking smile.',
    leadDoctorSlug: 'dr-augustine',
    leadDoctorName: 'Dr. Augustine, MDS',
    heroImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80',
    fullDescription: [
      'A great smile design is an art guided by science. At Glory Speciality Dental Care, we reject generic, unnaturally opaque "piano-key" veneers. Our Digital Smile Design (DSD) philosophy analyzes facial proportions, lip dynamics, skin undertones, and individual personality.',
      'We offer ultra-thin lithium disilicate (E.max) porcelain veneers crafted by master dental ceramists. Requiring minimal or zero tooth preparation, these restorations mimic the natural light reflection, optical translucency, and mamelon anatomy of virgin enamel.',
      'We also provide single-visit composite artistry for closing gaps, repairing chips, and Philips Zoom WhiteSpeed laser teeth whitening that brightens smiles up to 8 shades in just 45 minutes.'
    ],
    whoIsItFor: [
      'Individuals with severe intrinsic tooth discoloration or tetracycline staining.',
      'Patients with chipped, worn, uneven, or peg-shaped lateral teeth.',
      'Anyone with conspicuous spaces or gaps (diastema) between front teeth.',
      'Brides, grooms, and public-facing professionals seeking smile enhancement.'
    ],
    whatsIncluded: [
      'Smile Designing',
      'Professional Teeth Whitening',
      'Dental Veneers & Laminates',
      'Aesthetic Composite Restorations',
      'Biomimetic Aesthetic Restorations',
      'Teeth Jewellery'
    ],
    expectedOutcomes: [
      'A naturally radiant, harmonious smile custom-proportioned to your facial features.',
      'Stain-resistant, high-strength ceramic surfaces that look identical to pristine enamel.',
      'Renewed social and professional confidence with every smile.'
    ],
    startingPrice: 'Rs. 9,000 per veneer',
    numberVisits: '2 – 3 visits',
    expectedDuration: '1 – 2 weeks from digital trial to final bonding',
    beforeAfter: {
      beforeImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      caption: 'Minimal-prep E.max porcelain veneers on 6 upper anterior teeth correcting discolored, chipped edges.'
    },
    faqs: [
      {
        question: 'Will my natural teeth need to be ground down for veneers?',
        answer: 'No. Modern ceramic techniques allow ultra-thin veneers (0.3mm to 0.5mm, like a contact lens). In many cases, we perform minimal-prep or no-prep veneers that preserve over 95% of your natural healthy enamel.'
      },
      {
        question: 'How long do porcelain veneers last?',
        answer: 'High-quality E.max porcelain veneers bonded to healthy enamel have a clinical lifespan of 15 to 20+ years when maintained with good oral hygiene and regular cleanings.'
      }
    ]
  },
  {
    slug: 'dental-implants-laser-dentistry',
    title: 'Dental Implants & Laser Dentistry',
    category: 'Surgical',
    specialtyTag: 'Implantology & Soft Tissue Lasers',
    shortSummary: 'Permanent titanium and zirconia dental implants guided by 3D CBCT computer navigation, plus gentle hard and soft-tissue diode laser therapies.',
    leadDoctorSlug: 'dr-augustine',
    leadDoctorName: 'Dr. Augustine, MDS',
    heroImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    fullDescription: [
      'Missing teeth can cause adjacent teeth to drift, trigger jawbone loss, and prematurely age facial contours. Guided by senior prosthodontist and full mouth rehabilitation specialist Dr. Augustine (KIMS Hospital, Trivandrum with 15+ years experience), our department utilizes 3D digital planning and prosthodontic protocols.',
      'This digital workflow enables minimally invasive keyhole implant placement with pinpoint accuracy, avoiding critical anatomical structures like nerves and maxillary sinuses while minimizing postoperative swelling.',
      'We also leverage dental diode and erbium lasers for suture-less gum re-contouring, laser frenectomies, and rapid disinfection of deep peri-implant pockets, fostering accelerated biological healing.'
    ],
    whoIsItFor: [
      'Patients missing one, multiple, or all natural teeth.',
      'Individuals struggling with loose, uncomfortable removable dentures.',
      'Patients requiring immediate tooth extraction and same-day implant placement.',
      'Individuals with gummy smiles desiring painless laser gum re-contouring.'
    ],
    whatsIncluded: [
      'Dental Implant Treatment',
      'Laser-Assisted Dental Procedures',
      'Laser Periodontal Therapy',
      'Advanced Soft-Tissue Procedures',
      'Laser-Assisted Deep Cleaning'
    ],
    expectedOutcomes: [
      'Permanent replacement tooth that functions, feels, and looks like a natural tooth.',
      'Prevention of progressive jawbone resorption, preserving youthful facial structure.',
      'Full restoration of natural chewing force—enjoy all your favorite foods without hesitation.'
    ],
    startingPrice: 'Rs. 28,000 per implant',
    numberVisits: '2 – 3 visits',
    expectedDuration: 'Placement in 45 mins; osseointegration over 8 – 12 weeks',
    beforeAfter: {
      beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      caption: 'Computer-guided single dental implant and screw-retained ceramic crown replacing missing upper central incisor.'
    },
    faqs: [
      {
        question: 'Is dental implant surgery painful?',
        answer: 'Most patients are surprised by how comfortable the procedure is. Because the jawbone has no pain receptors, local anesthesia makes the procedure completely painless. With guided flapless surgery, postoperative swelling and soreness are very mild.'
      },
      {
        question: 'Can I get an implant on the same day as my tooth extraction?',
        answer: 'Yes! In suitable cases where acute bone infection is absent, we routinely perform "Immediate Implants" where the bad tooth is removed and the implant placed during the exact same appointment.'
      }
    ]
  },
  {
    slug: 'periodontal-gum-care',
    title: 'Periodontal & Gum Care',
    category: 'Preventive',
    specialtyTag: 'Periodontology & Laser Therapy',
    shortSummary: 'Specialist treatment for bleeding gums, receding gumlines, and loose teeth using deep ultrasonic decontamination and laser biostimulation.',
    leadDoctorSlug: 'dr-dixit-raj',
    leadDoctorName: 'Dr. Dixit Raj, MDS',
    heroImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    fullDescription: [
      'Periodontal health is the silent foundation of your entire smile. Gum disease is also closely tied to systemic health issues, including cardiovascular disease, diabetes management, and overall systemic well-being.',
      'Led by Dr. Dixit Raj, Consultant Periodontist (KIMS, Trivandrum with 13+ years of clinical experience), our clinical periodontal therapy combines advanced laser dentistry with evidence-based treatment approaches. We treat chronic gingivitis and advanced periodontitis using deep ultrasonic root debridement, EMS Guided Biofilm Therapy, and laser pocket decontamination.',
      'We also specialize in aesthetic periodontal plastic surgery, minimally invasive gum grafting for receding gumlines, and dental implant site preservation.'
    ],
    whoIsItFor: [
      'Patients experiencing bleeding gums during brushing, flossing, or eating.',
      'Individuals suffering from chronic bad breath (halitosis) that mouthwashes cannot cure.',
      'Patients with loose, shifting teeth, or exposed, sensitive tooth roots.',
      'Individuals with uneven gum margins or excessive gum tissue covering teeth.'
    ],
    whatsIncluded: [
      'Comprehensive Gum Evaluation',
      'Professional Deep Cleaning',
      'EMS Guided Biofilm Therapy (GBT)',
      'Laser-Assisted Periodontal Treatment',
      'Periodontal Flap Surgery',
      'Management of Gum Disease',
      'Maintenance of Periodontal Health'
    ],
    expectedOutcomes: [
      'Immediate cessation of gum bleeding, tenderness, and bad breath.',
      'Firming of gum attachments and reduction in deep periodontal pocket depths.',
      'Long-term preservation of natural teeth against periodontal mobility and tooth loss.'
    ],
    startingPrice: 'Rs. 3,000',
    numberVisits: '2 – 4 quadrant visits',
    expectedDuration: '45 minutes per session',
    beforeAfter: {
      beforeImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      caption: 'Periodontal laser pocket reduction and regeneration resolving severe chronic bleeding in 6 weeks.'
    },
    faqs: [
      {
        question: 'Can receding gums grow back on their own?',
        answer: 'Unfortunately, once gum tissue and underlying supporting bone have receded, they cannot grow back on their own. However, with specialist microsurgical gum grafting or tunneling techniques, we can restore lost coverage over exposed roots.'
      },
      {
        question: 'Is gum disease curable?',
        answer: 'Early gingivitis is 100% reversible. Advanced periodontitis involves bone loss and cannot be "cured", but it can be completely arrested and stabilized with specialist periodontal debridement and consistent maintenance.'
      }
    ]
  },
  {
    slug: 'oral-minor-surgical-procedures',
    title: 'Oral & Minor Surgical Procedures',
    category: 'Surgical',
    specialtyTag: 'Oral Surgery & Wisdom Teeth',
    shortSummary: 'Comfortable, minimally traumatic wisdom tooth extractions, cyst removals, frenectomies, and pre-prosthetic bone contouring.',
    leadDoctorSlug: 'dr-dixit-raj',
    leadDoctorName: 'Dr. Dixit Raj, MDS',
    heroImage: 'https://images.unsplash.com/photo-1629909615184-74f495363b63?auto=format&fit=crop&w=1200&q=80',
    fullDescription: [
      'Surgical dental procedures at Glory Speciality Dental Care are designed to be as gentle, fast, and atraumatic as possible. Guided by Dr. Dixit Raj (Consultant at KIMS, Trivandrum with 13+ years of clinical mastery), we strictly apply minimally invasive surgical principles with advanced laser dentistry and piezosurgery.',
      'Our team routinely performs complex impacted wisdom tooth removals (third molar surgeries), laser frenectomies for tongue-tie or lip-tie, periapical apicoectomies, and gentle pre-prosthetic alveoloplasty.',
      'Patients enjoy profound local anesthesia, gentle clinical protocols, and advanced biological healing matrices to accelerate socket recovery and minimize postoperative swelling.'
    ],
    whoIsItFor: [
      'Patients experiencing swelling, difficulty opening the mouth, or pain from impacted wisdom teeth.',
      'Infants, children, or adults with restricted tongue mobility (tongue-tie/ankyloglossia).',
      'Teeth severely broken down below bone level that cannot be restored.',
      'Patients requiring minor oral biopsies or excision of mucosal cysts.'
    ],
    whatsIncluded: [
      'Dental Extractions',
      'Surgical Removal of Impacted Teeth',
      'Frenectomy',
      'Mucocele Removal',
      'Apicoectomy',
      'Other Minor Oral Surgical Procedures'
    ],
    expectedOutcomes: [
      'Smooth, comfortable procedure with profound anesthesia throughout.',
      'Rapid recovery with minimal swelling and virtually no risk of dry socket.',
      'Prompt resolution of pericoronitis infection and relief of jaw tension.'
    ],
    startingPrice: 'Rs. 3,500',
    numberVisits: '1 surgical visit + 1 follow-up check',
    expectedDuration: '30 – 50 minutes',
    beforeAfter: {
      beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      caption: 'Painless laser labial frenectomy resolving infant tongue-tie and anterior diastema tension.'
    },
    faqs: [
      {
        question: 'Do all wisdom teeth have to be pulled out?',
        answer: 'Not necessarily. If a wisdom tooth has erupted fully in good alignment, has healthy gums, and can be cleaned easily, it can be kept. However, horizontally or vertically impacted teeth that cause decay to neighboring teeth or repeat infections should be removed.'
      },
      {
        question: 'How long does recovery take after wisdom tooth removal?',
        answer: 'With our atraumatic piezosurgery and PRF protocols, most patients return to school or desk work within 24 to 48 hours with minimal discomfort.'
      }
    ]
  },
  {
    slug: 'sports-dentistry',
    title: 'Sports Dentistry & Athletic Guards',
    category: 'Preventive',
    specialtyTag: 'Trauma Prevention & Mouthguards',
    shortSummary: 'Custom pressure-laminated mouthguards and emergency trauma protocols to protect athletic smiles across competitive and recreational sports.',
    leadDoctorSlug: 'dr-madav-chandran',
    leadDoctorName: 'Dr. Madav Chandran, MDS',
    heroImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80',
    fullDescription: [
      'Dental trauma during sporting activities is one of the most common causes of irreversible tooth loss in children and adults. Generic boil-and-bite mouthguards from sports stores offer minimal shock absorption, restrict breathing, and frequently dislodge during intense play.',
      'Our sports dentistry division fabricates custom multi-laminated athletic mouthguards using specialized vacuum pressure-forming technology. Each guard is custom-molded to your unique dental arches, providing maximum shock dissipation across the entire jaw.',
      'Our custom guards allow athletes to speak clearly, breathe effortlessly during peak exertion, and protect against concussions and tooth fractures. We also provide dedicated emergency on-call trauma management for dislodged, fractured, or avulsed teeth.'
    ],
    whoIsItFor: [
      'Athletes participating in contact sports: cricket, football, rugby, basketball, martial arts, and skating.',
      'Children and teenagers participating in school athletic programs.',
      'Athletes with fixed orthodontic braces who need specialized brace-friendly sports protection.',
      'Individuals who suffer from sports-induced jaw clenching and TMJ muscle strain.'
    ],
    whatsIncluded: [
      'Sports Oral Health Assessment',
      'Custom-Fabricated Pressure-Laminated Mouthguards',
      'Prevention and Protection of Teeth and Oral Structures',
      'Protection for Contact Sports and Physical Activities',
      'Emergency Protocols for Sports Dental Trauma'
    ],
    expectedOutcomes: [
      'Over 90% reduction in risk of chipped, fractured, or avulsed anterior teeth.',
      'Clear airway allowing unobstructed breathing and verbal communication on the field.',
      'Superior comfort that stays locked securely in place throughout athletic performance.'
    ],
    startingPrice: 'Rs. 4,000',
    numberVisits: '2 visits (Digital scan & delivery)',
    expectedDuration: '3 – 5 days fabrication turnaround',
    beforeAfter: {
      beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      caption: 'Emergency re-attachment and aesthetic biomimetic composite restoration of sports-fractured central incisor.'
    },
    faqs: [
      {
        question: 'Why is a custom dentist-made mouthguard better than a store-bought one?',
        answer: 'Store-bought "boil and bite" guards are thin, unevenly distributed, and require constant clenching to keep in place, restricting oxygen flow. Custom multi-laminated guards are engineered to distribute blunt impact forces safely across the entire skull.'
      },
      {
        question: 'What should I do immediately if a tooth is knocked out during a game?',
        answer: 'Pick up the tooth by the white crown only—never touch the root! Gently rinse it in milk or saline without scrubbing, and place it back into the socket if possible, or keep it immersed in cold milk. Seek emergency dental care within 60 minutes for the highest re-implantation success rate.'
      }
    ]
  }
];
