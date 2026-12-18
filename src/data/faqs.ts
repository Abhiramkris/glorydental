export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General & Experience' | 'Pain Management & Anxiety' | 'Pricing & Financials' | 'Paediatric & Habits' | 'Orthodontics & Aligners' | 'Implants & Surgery' | 'Hygiene & Sterilization';
  featuredOnHome: boolean;
}

export const faqsData: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Will my dental treatment hurt?',
    answer: 'At Glory Speciality Dental Care, anxiety-free, painless dentistry is our foundational clinical standard. We utilize buffered computer-assisted local anesthesia injections that deliver numbing agents at body temperature with micro-flow rates, eliminating the pinch of traditional needles. For high-anxiety patients, we provide conscious nitrous oxide inhalation sedation (happy gas) and noise-canceling headphones with personalized calming music. You will remain comfortable and relaxed throughout your care.',
    category: 'Pain Management & Anxiety',
    featuredOnHome: true
  },
  {
    id: 'faq-2',
    question: 'How much do treatments cost, and are prices transparent?',
    answer: 'We believe in upfront, ethical pricing with zero hidden surprises. Before any procedure begins, you receive an itemized, written treatment proposal outlining every fee, the number of anticipated visits, and available alternatives. While biological conditions vary across individuals, our starting fees are openly published on our Charges & Packages page, ranging from Rs. 500 for consultations, Rs. 1,500 for preventive hygiene, Rs. 4,500 for microscopic root canals, and Rs. 28,000 for guided dental implants.',
    category: 'Pricing & Financials',
    featuredOnHome: true
  },
  {
    id: 'faq-3',
    question: 'Do you treat children, and how do you handle dental anxiety?',
    answer: 'Yes! We have a dedicated pediatric and interceptive dental wing led by Dr. Ananya Sharma, MDS. We use evidence-based child behavioral techniques including "Tell-Show-Do", positive reinforcement, and a non-threatening, child-friendly vocabulary. We never restrain or force a child; our appointments are paced around your child’s emotional comfort to build joyful, lifelong confidence at the dentist.',
    category: 'Paediatric & Habits',
    featuredOnHome: true
  },
  {
    id: 'faq-4',
    question: 'How long does an aesthetic smile makeover or aligner treatment take?',
    answer: 'Treatment timelines depend on your clinical goals. In-office Philips Zoom laser whitening takes just 45 minutes. Minimal-prep porcelain veneers generally require 2 to 3 visits across 10 to 14 days from initial 3D digital simulation to final bonding. Mild clear aligner spacing or crowding cases can be achieved in 4 to 6 months, while comprehensive adult malocclusions typically require 9 to 14 months.',
    category: 'Orthodontics & Aligners',
    featuredOnHome: true
  },
  {
    id: 'faq-5',
    question: 'Do you offer payment plans, 0% EMI, and insurance assistance?',
    answer: 'Yes. We offer 0% interest Equated Monthly Installment (EMI) payment facilities across 3, 6, 9, and 12-month durations in collaboration with leading banking and healthcare financing partners. While dental treatments in India are primarily out-of-pocket, we provide comprehensive itemized medical invoices, clinical notes, and diagnostic X-rays for fast reimbursement with corporate health insurers and private policy providers.',
    category: 'Pricing & Financials',
    featuredOnHome: true
  },
  {
    id: 'faq-6',
    question: 'Do you offer emergency dental care for acute pain or sports trauma?',
    answer: 'Yes. We maintain daily priority reserved slots specifically for acute dental emergencies—such as severe pulpitis, sports-related broken or knocked-out teeth, facial swelling, or lost temporary crowns. If you suffer a sudden trauma, our emergency line will guide you immediately through emergency preservation steps while preparing our operatory for your arrival.',
    category: 'General & Experience',
    featuredOnHome: false
  },
  {
    id: 'faq-7',
    question: 'What are your sterilization and infection control protocols?',
    answer: 'Patient safety is at the heart of our clinical practice. Our clinic follows stringent infection-control and sterilization protocols, including the use of a Class B autoclave for sterilization of reusable dental instruments. Class B sterilization provides a high standard of instrument sterilization, supporting our commitment to maintaining a clean, safe, and hygienic clinical environment for every patient.',
    category: 'Hygiene & Sterilization',
    featuredOnHome: true
  },
  {
    id: 'faq-digital-scanning',
    question: 'Do you use digital intraoral scanning instead of conventional impressions?',
    answer: 'Yes! We use digital intraoral scanning technology to capture highly accurate three-dimensional impressions of the teeth and oral structures. This provides a more comfortable alternative to conventional impression techniques and supports precise treatment planning for procedures including restorative dentistry, crowns, orthodontic and aligner treatments, and other digital dental workflows.',
    category: 'General & Experience',
    featuredOnHome: false
  },
  {
    id: 'faq-technology-human-touch',
    question: 'How do you balance advanced dental technology with personal care?',
    answer: 'We call it "Technology with a Human Touch." While we embrace advanced dental technology, our care philosophy is always centred around the patient. We believe that technology should support, not replace, personalized attention, clear communication, and compassionate care. Every treatment plan is thoughtfully designed to meet each patient’s unique oral health needs, ensuring a comfortable and reassuring dental experience.',
    category: 'General & Experience',
    featuredOnHome: false
  },
  {
    id: 'faq-8',
    question: 'How do I book an appointment, and do you accept walk-ins?',
    answer: 'To ensure zero waiting times and guarantee adequate one-on-one time with your specialist, Glory Speciality Dental Care operates strictly By Appointment Only. You can schedule your consultation online via our website booking tool, message our patient concierge via WhatsApp, or call our clinical desk directly. Same-day emergency appointments are accommodated whenever clinically urgent.',
    category: 'General & Experience',
    featuredOnHome: false
  },
  {
    id: 'faq-9',
    question: 'What areas and communities does the clinic serve?',
    answer: 'Located at Saas Plaza near Rammus Supermarket in Pullanivila, Karyavattom, Thiruvananthapuram, we serve patients from Kazhakootam, Technopark, Sreekaryam, Ulloor, Pattom, and across Kerala. We also provide tele-dentistry pre-consultations and expedited care protocols for domestic and international dental travellers.',
    category: 'General & Experience',
    featuredOnHome: false
  },
  {
    id: 'faq-10',
    question: 'What is the difference between general dentists and specialist consultants?',
    answer: 'While general dentists hold a BDS degree and handle standard procedures, every lead practitioner at Glory Speciality Dental Care holds a Master of Dental Surgery (MDS)—representing three rigorous additional years of full-time hospital residency focused exclusively on their sub-specialty (Endodontics, Paediatric Dentistry, Orthodontics, or Periodontology & Implantology). This ensures you receive apex clinical precision.',
    category: 'General & Experience',
    featuredOnHome: false
  }
];
