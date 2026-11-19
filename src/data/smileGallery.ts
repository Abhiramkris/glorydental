export interface SmileDesignItem {
  id: string;
  title: string;
  style: 'Natural' | 'Hollywood White' | 'Subtle Enhancement' | 'Character-Preserving' | 'Youthful';
  treatment: 'Veneers' | 'Whitening' | 'Composite Bonding' | 'Aligners' | 'Full Makeover';
  image: string;
  popularity: 'Trending' | 'Most Viewed' | 'Recently Added';
  description: string;
  shade: string;
  specialist: string;
}

export const smileGalleryData: SmileDesignItem[] = [
  {
    id: 'smile-1',
    title: 'The Organic Natural Smile',
    style: 'Natural',
    treatment: 'Veneers',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
    popularity: 'Trending',
    description: 'Ultra-thin handcrafted ceramic veneers mimicking individual organic tooth characteristics, soft canine tips, and subtle incisal translucency.',
    shade: 'Vita BL3 / Natural Bleach',
    specialist: 'Dr. Sneha Menon, MDS'
  },
  {
    id: 'smile-2',
    title: 'Hollywood Luminescent Arc',
    style: 'Hollywood White',
    treatment: 'Full Makeover',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
    popularity: 'Most Viewed',
    description: 'Broad, high-impact smile corridor with symmetrical incisal line following the natural curvature of the lower lip, delivering bright celebrity aesthetics.',
    shade: 'Vita BL1 / Radiant Super-White',
    specialist: 'Dr. Sneha Menon, MDS'
  },
  {
    id: 'smile-3',
    title: 'Subtle Edge Micro-Bonding',
    style: 'Subtle Enhancement',
    treatment: 'Composite Bonding',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
    popularity: 'Trending',
    description: 'Conservative biomimetic resin edge bonding to smooth chipped incisors and close micro-gaps without reducing any natural enamel.',
    shade: 'Enamel A1 Shade Match',
    specialist: 'Dr. Jithu Joseph, MDS'
  },
  {
    id: 'smile-4',
    title: 'Character-Preserving Re-Alignment',
    style: 'Character-Preserving',
    treatment: 'Aligners',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    popularity: 'Recently Added',
    description: 'Invisalign clear aligner movement preserving natural canine angles and individual character while resolving overlapping incisors.',
    shade: 'Natural Enamel with Philips Zoom Polish',
    specialist: 'Dr. Sneha Menon, MDS'
  },
  {
    id: 'smile-5',
    title: 'Youthful Proportional Harmony',
    style: 'Youthful',
    treatment: 'Veneers',
    image: 'https://images.unsplash.com/photo-1629909615184-74f495363b63?auto=format&fit=crop&w=800&q=80',
    popularity: 'Trending',
    description: 'Lengthening of worn central incisors to recreate a youthful dynamic smile arc and rejuvenate facial proportions.',
    shade: 'Vita BL2 / Luminous Natural',
    specialist: 'Dr. Sneha Menon, MDS'
  },
  {
    id: 'smile-6',
    title: 'Laser Contoured Gingival Smile',
    style: 'Subtle Enhancement',
    treatment: 'Full Makeover',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    popularity: 'Most Viewed',
    description: 'Diode laser gingivoplasty to reduce excessive gum show, paired with 6 aesthetic anterior ceramic crowns for balanced proportions.',
    shade: 'Natural B1 Ceramic',
    specialist: 'Dr. Vikramaditya Rao, MDS'
  },
  {
    id: 'smile-7',
    title: 'Single-Session In-Office Whitening',
    style: 'Subtle Enhancement',
    treatment: 'Whitening',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80',
    popularity: 'Recently Added',
    description: 'Philips Zoom WhiteSpeed professional whitening brightening natural teeth across 6 shade gradations in 45 minutes.',
    shade: 'Enamel Brightening (A3 to B1)',
    specialist: 'Glory Hygiene Team'
  },
  {
    id: 'smile-8',
    title: 'Full Arch Ceramic Reconstruction',
    style: 'Hollywood White',
    treatment: 'Full Makeover',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80',
    popularity: 'Most Viewed',
    description: 'Multidisciplinary restoration combining 4 guided dental implants with a monolithic screw-retained zirconia smile framework.',
    shade: 'Custom High-Strength Zirconia BL2',
    specialist: 'Dr. Jithu Joseph, MDS'
  }
];
