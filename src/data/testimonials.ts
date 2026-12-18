export interface VideoTestimonial {
  id: string;
  patientName: string;
  treatment: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  quoteSnippet: string;
  fullQuote: string;
  doctorInCharge: string;
}

export interface TextTestimonial {
  id: string;
  patientName: string;
  location: string;
  treatment: string;
  rating: number;
  review: string;
  date: string;
  verified: boolean;
}

export const videoTestimonials: VideoTestimonial[] = [
  {
    id: 'video-1',
    patientName: 'Priya Nambiar',
    treatment: 'Invisalign Clear Aligners & Whitening',
    duration: '2:15 min',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    quoteSnippet: 'I was hesitant about adult braces at 32. Dr. Sneha made the entire aligner process completely invisible and effortless.',
    fullQuote: 'As a corporate communications trainer, my smile is on display every single day. I avoided orthodontic treatment for years because the thought of metal brackets was terrifying. Dr. Sneha Menon and the team at Glory Speciality Dental Care were a revelation. From the 3D scan where I saw my future smile on a screen, to having zero food restrictions with Invisalign, the experience was world-class. My teeth are perfectly straight and radiant, and nobody even realized I was wearing aligners!',
    doctorInCharge: 'Dr. Sneha Menon, MDS'
  },
  {
    id: 'video-2',
    patientName: 'Arjun Venkatesh',
    treatment: 'Microscope Root Canal & Ceramic Crown',
    duration: '1:45 min',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    quoteSnippet: 'I literally fell asleep in the chair during my root canal. Dr. Jithu Joseph completely cured my lifelong dental phobia.',
    fullQuote: 'I had been suffering through sleepless nights with agonizing molar pain because a childhood dental trauma left me terrified of dentist chairs. A friend insisted I see Dr. Jithu Joseph at Glory Dental. From the warm, calming atmosphere to the gentle painless numbing technique, I felt zero pain. In fact, under the calming music and warm lighting, I actually dozed off while he worked under the microscope! He saved my tooth and I cannot thank him enough.',
    doctorInCharge: 'Dr. Jithu Joseph, MDS'
  },
  {
    id: 'video-3',
    patientName: 'Meera & Aarav Krishnan (Parent & Child)',
    treatment: 'Paediatric Habit Correction & Expander',
    duration: '2:30 min',
    thumbnailUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    quoteSnippet: 'Aarav used to dread the dentist. Dr. Ananya made visits so joyful that he asks when we get to go back!',
    fullQuote: 'Our 7-year-old son Aarav was a chronic mouth-breather and had teeth erupting in two rows. Dr. Ananya Sharma was so playful, kind, and respectful of his pace. She introduced the expander like a superhero gadget. Within months, Aarav was sleeping deeply with his mouth closed, his speech became clearer, and his permanent teeth had plenty of room to come in naturally without any extractions.',
    doctorInCharge: 'Dr. Ananya Sharma, MDS'
  },
  {
    id: 'video-4',
    patientName: 'Col. K. R. Nair (Retd.)',
    treatment: 'Full-Arch Dental Implants',
    duration: '2:05 min',
    thumbnailUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    quoteSnippet: 'After years of fighting loose dentures, having solid teeth again feels like getting my youth back.',
    fullQuote: 'Loose dentures were making social dinners embarrassing and chewing nutritious solid foods impossible. Dr. Vikramaditya Rao explained the computer-guided implant procedure with utmost clinical clarity. The surgery was smooth, painless, and precise. Now I can bite into apples and mutton cutlets just like I did thirty years ago. Glory Speciality Dental Care represents Indian healthcare at its finest.',
    doctorInCharge: 'Dr. Vikramaditya Rao, MDS'
  },
  {
    id: 'video-5',
    patientName: 'Tanvi Deshmukh',
    treatment: 'Digital Smile Design & E.max Porcelain Veneers',
    duration: '1:55 min',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    quoteSnippet: 'The trial smile let me see and feel the results before we touched a single tooth. The artistry is extraordinary.',
    fullQuote: 'I had chipped, uneven front teeth that always bothered me in photos. What set Glory Dental apart was their Digital Smile Design process. They did not just sell me veneers; they created an in-mouth trial where I could literally stand in front of a mirror and see my smile before committing. The final hand-crafted porcelain veneers are indistinguishable from natural enamel.',
    doctorInCharge: 'Dr. Sneha Menon, MDS'
  }
];

export const textTestimonials: TextTestimonial[] = [
  {
    id: 'text-1',
    patientName: 'Sunita Radhakrishnan',
    location: 'Thiruvananthapuram / Karyavattom',
    treatment: 'Microscope Root Canal & Ceramic Onlay',
    rating: 5,
    review: 'Dr. Jithu Joseph is an absolute master of his craft. The clinic is equipped with the kind of magnification microscopes and hospital-level sterilization you only read about in European centers. Completely painless and transparent billing.',
    date: 'October 2026',
    verified: true
  },
  {
    id: 'text-2',
    patientName: 'Rohan Mehra',
    location: 'Thiruvananthapuram / Kazhakootam',
    treatment: 'Invisalign Comprehensive',
    rating: 5,
    review: 'Transformed my crowded smile in just 10 months. Dr. Madav Chandran is meticulous about dental biomechanics and facial harmony. The clinic staff is courteous, appointments start strictly on time, and there are zero hidden charges.',
    date: 'September 2026',
    verified: true
  },
  {
    id: 'text-3',
    patientName: 'Deepa Srinivas',
    location: 'Thiruvananthapuram / Sreekaryam',
    treatment: 'Paediatric Preventive Care & Sealants',
    rating: 5,
    review: 'The specialist team is wonderful with children! My 5-year-old daughter was previously anxious at another clinic, but here they spent time calmly showing her everything before doing anything. Now my daughter proudly brushes twice daily.',
    date: 'August 2026',
    verified: true
  },
  {
    id: 'text-4',
    patientName: 'Capt. Vivek Joshi',
    location: 'Thiruvananthapuram / Pattom',
    treatment: 'Guided Dental Implant Placement',
    rating: 5,
    review: 'Dr. Dixit Raj placed an immediate implant with exceptional care. Zero swelling, zero post-op pain, and the crown looked so natural my wife could not tell which tooth was replaced. Exceptional surgical precision.',
    date: 'November 2026',
    verified: true
  },
  {
    id: 'text-5',
    patientName: 'Ananya Pillai',
    location: 'Thiruvananthapuram / Ulloor',
    treatment: 'Swiss EMS Guided Biofilm Therapy',
    rating: 5,
    review: 'I have severe dental hypersensitivity and usually dread routine cleanings. The warm water AirFlow technology at Glory Dental changed everything. Warm, soothing, completely pain-free, and my teeth felt like silk afterwards.',
    date: 'October 2026',
    verified: true
  }
];
