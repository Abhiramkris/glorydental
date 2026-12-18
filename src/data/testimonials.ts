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
  source?: 'Google Review' | 'Clinic Patient';
}

export const GOOGLE_REVIEWS_URL = 'https://share.google/1BicT6NzrYhEIBEvH';
export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/h5v8EJ1pTq7HHLgj9?g_st=aw';

export const videoTestimonials: VideoTestimonial[] = [
  {
    id: 'video-1',
    patientName: 'Priya Nambiar',
    treatment: 'Invisalign® Clear Aligners & Whitening',
    duration: '2:15 min',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    quoteSnippet: 'I was hesitant about adult braces at 32. Dr. Madav Chandran made the entire aligner process completely invisible and effortless.',
    fullQuote: 'As a corporate communications trainer, my smile is on display every single day. I avoided orthodontic treatment for years because the thought of metal brackets was terrifying. Dr. Madav Chandran and the team at Glory Speciality Dental Care were a revelation. From the 3D scan where I saw my future smile on a screen, to having zero food restrictions with Invisalign, the experience was world-class.',
    doctorInCharge: 'Dr. Madav Chandran, MDS'
  },
  {
    id: 'video-2',
    patientName: 'Arjun Venkatesh',
    treatment: 'Root Canal & Ceramic Crown',
    duration: '1:45 min',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    quoteSnippet: 'Completely painless root canal experience. Dr. Jithu Joseph explained every step clearly and cured my lifelong dental phobia.',
    fullQuote: 'I had been suffering through sleepless nights with molar pain because a childhood dental trauma left me terrified of dentist chairs. A friend insisted I see Dr. Jithu Joseph at Glory Dental. From the warm, calming atmosphere to the gentle numbing technique, I felt zero pain. He saved my natural tooth and I cannot thank him enough.',
    doctorInCharge: 'Dr. Jithu Joseph, MDS'
  },
  {
    id: 'video-3',
    patientName: 'Meera & Aarav Krishnan',
    treatment: 'Paediatric & Interceptive Care',
    duration: '2:30 min',
    thumbnailUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    quoteSnippet: 'Our 7-year-old son loved Glory’s Play Villa and the child-friendly paediatric suite. He actually looks forward to checkups!',
    fullQuote: 'Our son was nervous about dental visits and had teeth erupting unevenly. The paediatric team at Glory Speciality Dental Care was so patient and kind. With the dedicated kids play villa and calm approach, he felt right at home from day one.',
    doctorInCharge: 'Dr. Madav Chandran, MDS'
  },
  {
    id: 'video-4',
    patientName: 'Col. K. R. Nair (Retd.)',
    treatment: 'Full Mouth Rehabilitation & Implants',
    duration: '2:05 min',
    thumbnailUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    quoteSnippet: 'After years of struggling with loose dentures, having solid teeth again feels like getting my confidence back.',
    fullQuote: 'Loose dentures were making social dinners uncomfortable. Dr. Augustine and Dr. Dixit Raj explained the implant and rehabilitation plan with utmost clarity. The procedure was smooth, comfortable, and precise.',
    doctorInCharge: 'Dr. Augustine, MDS'
  },
  {
    id: 'video-5',
    patientName: 'Tanvi Deshmukh',
    treatment: 'Smile Design & Porcelain Veneers',
    duration: '1:55 min',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    quoteSnippet: 'Every detail of my smile design was explained beforehand. The final veneers look completely natural.',
    fullQuote: 'I had chipped, uneven front teeth that always bothered me in photos. At Glory Speciality Dental Care, Dr. Augustine walked me through every option transparently. The final ceramic restorations look indistinguishable from natural enamel.',
    doctorInCharge: 'Dr. Augustine, MDS'
  }
];

export const textTestimonials: TextTestimonial[] = [
  {
    id: 'text-1',
    patientName: 'Sunita Radhakrishnan',
    location: 'Karyavattom, Thiruvananthapuram',
    treatment: 'Root Canal & Ceramic Onlay',
    rating: 5,
    review: 'Dr. Jithu Joseph is thorough, gentle, and explains every step before starting. The clinic maintains spotless hygiene and Class B sterilization standards, with completely transparent billing.',
    date: 'Recent Visit',
    verified: true,
    source: 'Google Review',
  },
  {
    id: 'text-2',
    patientName: 'Rohan Mehra',
    location: 'Kazhakootam, Thiruvananthapuram',
    treatment: 'Invisalign® Clear Aligners',
    rating: 5,
    review: 'Transformed my crowded smile with clear aligners. Dr. Madav Chandran is meticulous about alignment and facial harmony. Appointments run on time and the staff is very welcoming.',
    date: 'Recent Visit',
    verified: true,
    source: 'Google Review',
  },
  {
    id: 'text-3',
    patientName: 'Deepa Srinivas',
    location: 'Sreekaryam, Thiruvananthapuram',
    treatment: 'Paediatric Preventive Care',
    rating: 5,
    review: 'Wonderful environment for children! Glory’s Play Villa and the child-friendly paediatric operatory helped my daughter feel completely relaxed and excited for her dental checkup.',
    date: 'Recent Visit',
    verified: true,
    source: 'Google Review',
  },
  {
    id: 'text-4',
    patientName: 'Capt. Vivek Joshi',
    location: 'Pattom, Thiruvananthapuram',
    treatment: 'Dental Implant & Laser Gum Care',
    rating: 5,
    review: 'Dr. Dixit Raj and Dr. Augustine handled my implant and gum treatment with exceptional care and precision. Minimal discomfort and attentive post-treatment follow-up.',
    date: 'Recent Visit',
    verified: true,
    source: 'Google Review',
  },
  {
    id: 'text-5',
    patientName: 'Ananya Pillai',
    location: 'Ulloor, Thiruvananthapuram',
    treatment: 'EMS Guided Biofilm Therapy',
    rating: 5,
    review: 'I usually dread routine cleanings due to tooth sensitivity, but the warm-water EMS AirFlow cleaning here was gentle, painless, and thorough. Very clean and well-organized clinic.',
    date: 'Recent Visit',
    verified: true,
    source: 'Google Review',
  },
  {
    id: 'text-6',
    patientName: 'Sreejith Nair',
    location: 'Pullanivila, Thiruvananthapuram',
    treatment: 'Full Mouth Rehabilitation',
    rating: 5,
    review: 'Conveniently located near Rammus Supermarket in Pullanivila. The doctors take time to explain the X-rays and treatment options clearly without any pressure. Highly recommended.',
    date: 'Recent Visit',
    verified: true,
    source: 'Google Review',
  }
];
