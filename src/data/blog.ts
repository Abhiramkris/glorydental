export interface BlogPost {
  slug: string;
  title: string;
  category: 'Paediatric Care' | 'Endodontics' | 'Orthodontics & Aligners' | 'Preventive Hygiene' | 'Cosmetic Dentistry';
  excerpt: string;
  content: string[];
  authorName: string;
  authorRole: string;
  authorImage: string;
  readTime: string;
  publishedDate: string;
  featuredImage: string;
  featured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: '10-things-every-parent-should-know-child-dental-health',
    title: '10 Things Every Parent Should Know About Their Child’s Dental Health',
    category: 'Paediatric Care',
    excerpt: 'From the importance of baby teeth to the silent impact of chronic mouth breathing on jaw development, here is our specialist guide to protecting your child’s lifelong smile.',
    content: [
      'As pediatric dental specialists, one of the most heartbreaking phrases we hear from parents is: "We thought baby teeth did not matter because they just fall out anyway." In truth, healthy primary teeth form the foundational blueprint for a child’s speech development, chewing nutrition, facial aesthetics, and the permanent teeth waiting beneath.',
      '1. The First Tooth Means the First Visit: The global consensus from pediatric dental associations recommends an introductory visit by the first birthday or within 6 months of the first tooth erupting.',
      '2. Beware of "Bedtime Bottle" Syndrome: Giving infants a bottle of milk, juice, or sweetened formula to fall asleep exposes tender enamel to sugars for hours, causing rapid "nursing caries". Always wipe gums with clean gauze or use water at night.',
      '3. Baby Teeth Act as Natural Space Maintainers: If a milk molar is lost prematurely to decay, adjacent teeth shift into the gap, trapping the underlying adult tooth and guaranteeing severe orthodontic crowding.',
      '4. Mouth Breathing Alters Facial Growth: If your child breathes through their mouth, snores, or sleeps with their mouth open, their tongue drops from the palate. This leads to narrow facial arches, high palatal vaults, and crossbites. Early interceptive therapy can reverse this.',
      '5. Pit and Fissure Sealants Prevent 80% of Cavities: Permanent molars emerge around age 6 with microscopic grooves where toothbrush bristles cannot fit. Painless protective resin sealants seal these grooves in minutes.',
      '6. Fluoride is a Child’s Enamel Shield: Professionally applied fluoride varnish strengthens demineralized enamel, turning vulnerable hydroxyapatite into acid-resistant fluorapatite.',
      '7. Limit Sticky Starches Over Direct Sugar: Potato chips, gummies, and dry crackers actually adhere to chewing surfaces longer than chocolate, feeding acid-producing Streptococcus mutans for up to 90 minutes.',
      '8. Thumb-Sucking Beyond Age 4 Requires Gentle Intervention: Persistent vigorous sucking forces the upper teeth outward and alters bone development. Early psychological coaching and gentle habit-breaking appliances prevent surgical interventions later.',
      '9. Supervise Brushing Until Age 8: Until a child possesses the fine motor dexterity to tie their own shoelaces or write in neat cursive, they lack the physical coordination to clean rear molars effectively without parental assistance.',
      '10. Routine Checkups Build Joyful Confidence: When visits happen before pain begins, children associate the dental clinic with balloon gloves, sticker charts, and praise—never fear or trauma.'
    ],
    authorName: 'Dr. Ananya Sharma, MDS',
    authorRole: 'Lead Consultant Paediatric Dentist',
    authorImage: 'https://images.unsplash.com/photo-1594824813576-928929e50e82?auto=format&fit=crop&w=800&q=80',
    readTime: '6 min read',
    publishedDate: 'November 2, 2026',
    featuredImage: 'https://images.unsplash.com/photo-1629909615184-74f495363b63?auto=format&fit=crop&w=1200&q=80',
    featured: true
  },
  {
    slug: 'the-truth-about-root-canals-dispelling-myths',
    title: 'The Truth About Root Canals: Why Microscopic Endodontics is Painless',
    category: 'Endodontics',
    excerpt: 'Root canals have an outdated reputation. Discover how operating microscopes and bioceramic sealers make modern treatment soothing, tooth-saving, and quick.',
    content: [
      'Mention the phrase "root canal" at a dinner party, and someone will inevitably share a dramatic horror story dating back to the 1980s. But modern microscopic endodontics is unrecognizable from the archaic dentistry of the past.',
      'The source of dental pain is never the treatment—it is the bacterial inflammation (pulpitis) suffocating inside the confined space of your tooth. The root canal treatment is what instantly relieves this agony.',
      'Under high-power dental operating microscopes, an endodontist operates at up to 25x magnification with intense coaxial xenon illumination. Microscopic extra canals, calcified deltas, and micro-fractures are visualized with crystal clarity.',
      'Combined with computer-assisted anesthesia and nickel-titanium rotary files, most patients describe modern root canal appointments as completely comparable to having a routine filling placed.'
    ],
    authorName: 'Dr. Jithu Joseph, MDS',
    authorRole: 'Consultant Endodontist (KIMS, Trivandrum)',
    authorImage: '/images/dr-jithu-joseph.jpg',
    readTime: '5 min read',
    publishedDate: 'October 24, 2026',
    featuredImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80',
    featured: false
  },
  {
    slug: 'clear-aligners-vs-traditional-braces-which-is-right',
    title: 'Invisalign Clear Aligners vs. Ceramic Braces: The Specialist Comparison',
    category: 'Orthodontics & Aligners',
    excerpt: 'Weighing discreet aesthetics, lifestyle flexibility, hygiene, and biomechanical precision to help you select the ideal orthodontic solution.',
    content: [
      'Choosing between clear aligners and modern aesthetic ceramic braces is one of the most frequent consultations we hold with working adults and teens.',
      'Clear aligners offer unparalleled discretion. Fabricated from patented medical-grade multilayer polymers, they are virtually invisible from conversational distances. The greatest lifestyle advantage is removability—there are zero food restrictions, and you can brush and floss normally without threading floss between wires.',
      'However, aligners require disciplined compliance (20–22 hours of daily wear). For patients who prefer a "set it and forget it" approach, modern self-ligating ceramic braces deliver ultra-low friction, continuous tooth movement, and tooth-colored aesthetic brackets without metal visibility.'
    ],
    authorName: 'Dr. Sneha Menon, MDS',
    authorRole: 'Head of Orthodontics & Clear Aligners',
    authorImage: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80',
    readTime: '4 min read',
    publishedDate: 'October 15, 2026',
    featuredImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80',
    featured: false
  },
  {
    slug: 'why-swiss-guided-biofilm-therapy-revolutionizes-hygiene',
    title: 'Why Swiss Guided Biofilm Therapy is Revolutionizing Dental Hygiene',
    category: 'Preventive Hygiene',
    excerpt: 'Say goodbye to harsh metallic scrapers and cold water shock. How warm-water erythritol air-polishing delivers a gentle, deeply therapeutic clean.',
    content: [
      'For decades, dental cleanings involved the grating sensation of metallic ultrasonic tips vibrating against enamel, accompanied by sprays of freezing cold water. For millions of patients with sensitive teeth or exposed dentin, cleanings were something to endure rather than enjoy.',
      'Swiss EMS Guided Biofilm Therapy (GBT) turns dental cleaning into a spa-like oral wellness treatment. First, a safe plant-based disclosing dye is applied to reveal bacterial biofilm in vibrant color—showing you exactly where plaque is accumulating.',
      'Next, the AirFlow wand uses warm water (heated to pleasant body temperature) combined with microscopic erythritol powder particles to gently dissolve biofilm, stains, and young calculus in minutes. It cleans delicate gum pockets, dental implants, and orthodontic brackets without scratching enamel or irritating sensitive roots.'
    ],
    authorName: 'Dr. Vikramaditya Rao, MDS',
    authorRole: 'Senior Consultant Periodontist & Implantologist',
    authorImage: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80',
    readTime: '4 min read',
    publishedDate: 'September 28, 2026',
    featuredImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    featured: false
  }
];
