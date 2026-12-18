import type { Metadata, Viewport } from 'next';
import './globals.css';
import AppShell from '@/components/AppShell';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#573011',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://glorydental.com'),
  title: {
    default: 'Glory Speciality Dental Care | Specialist Dental Clinic in Karyavattom, Trivandrum',
    template: '%s | Glory Speciality Dental Care',
  },
  description:
    'Specialist-led dental care at Glory Speciality Dental Care, Karyavattom, Thiruvananthapuram. Microscopic root canals, Invisalign clear aligners, dental implants, laser dentistry, and paediatric care.',
  keywords: [
    'Glory Speciality Dental Care',
    'Dentist in Karyavattom',
    'Dental Clinic Pullanivila Trivandrum',
    'Best Dentist Thiruvananthapuram',
    'Root Canal Specialist Trivandrum',
    'Invisalign Provider Thiruvananthapuram',
    'Dental Implants Karyavattom',
    'Laser Periodontics Trivandrum',
    'Paediatric Dentist Thiruvananthapuram',
    'EMS Guided Biofilm Therapy',
    'Class B Autoclave Dental Clinic',
    'Digital Intraoral Scanning',
  ],
  authors: [{ name: 'Glory Speciality Dental Care' }],
  creator: 'Glory Speciality Dental Care',
  publisher: 'Glory Speciality Dental Care',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Glory Speciality Dental Care | Specialist Dental Clinic in Trivandrum',
    description:
      'Comprehensive, specialist-led dental care in Karyavattom, Thiruvananthapuram. Endodontics, Prosthodontics, Invisalign® Orthodontics, Periodontics, and Implants.',
    url: 'https://glorydental.com',
    siteName: 'Glory Speciality Dental Care',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/hero-clinic-real.jpg',
        width: 1200,
        height: 800,
        alt: 'Glory Speciality Dental Care clinical operatory in Karyavattom, Thiruvananthapuram',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glory Speciality Dental Care | Specialist Dental Clinic in Trivandrum',
    description:
      'Specialist-led, ethical, and comfortable dental care in Karyavattom, Thiruvananthapuram.',
    images: ['/images/hero-clinic-real.jpg'],
  },
  other: {
    'geo.region': 'IN-KL',
    'geo.placename': 'Karyavattom, Thiruvananthapuram, Kerala',
    'geo.position': '8.5670;76.8855',
    ICBM: '8.5670, 76.8855',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://glorydental.com/#website',
        url: 'https://glorydental.com',
        name: 'Glory Speciality Dental Care',
        description:
          'Specialist-led multi-disciplinary dental clinic in Karyavattom, Thiruvananthapuram, Kerala.',
        publisher: {
          '@id': 'https://glorydental.com/#organization',
        },
        inLanguage: 'en-IN',
      },
      {
        '@type': ['Dentist', 'MedicalClinic'],
        '@id': 'https://glorydental.com/#organization',
        name: 'Glory Speciality Dental Care',
        url: 'https://glorydental.com',
        logo: 'https://glorydental.com/images/glory-logo-cropped.png',
        image: 'https://glorydental.com/images/hero-clinic-real.jpg',
        telephone: '+919876543210',
        email: 'care@glorydental.com',
        hasMap: 'https://maps.app.goo.gl/h5v8EJ1pTq7HHLgj9?g_st=aw',
        sameAs: [
          'https://share.google/1BicT6NzrYhEIBEvH',
          'https://maps.app.goo.gl/h5v8EJ1pTq7HHLgj9?g_st=aw',
        ],
        amenityFeature: [
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Wheelchair Accessible Entrance & Seating',
            value: true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            name: 'Dedicated Clinic Parking',
            value: true,
          },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: "SAAS Plaza, Near Rammu's Supermarket, Pullanivila, Karyavattom P.O.",
          addressLocality: 'Thiruvananthapuram',
          addressRegion: 'Kerala',
          postalCode: '695581',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 8.567,
          longitude: 76.8855,
        },
        areaServed: [
          'Karyavattom',
          'Pullanivila',
          'Kazhakootam',
          'Technopark',
          'Sreekaryam',
          'Ulloor',
          'Pattom',
          'Thiruvananthapuram',
          'Kerala',
        ],
        medicalSpecialty: [
          'Endodontics',
          'Prosthodontics',
          'Orthodontics',
          'Periodontics',
          'PediatricDentistry',
          'OralSurgery',
          'CosmeticDentistry',
        ],
        physician: [
          {
            '@type': 'Person',
            name: 'Dr. Jithu Joseph, MDS',
            jobTitle: 'Consultant Endodontist',
            url: 'https://glorydental.com/specialists/dr-jithu-joseph',
          },
          {
            '@type': 'Person',
            name: 'Dr. Augustine, MDS',
            jobTitle: 'Consultant Prosthodontist & Full Mouth Rehabilitation Specialist',
            url: 'https://glorydental.com/specialists/dr-augustine',
          },
          {
            '@type': 'Person',
            name: 'Dr. Madav Chandran, MDS',
            jobTitle: 'Consultant Orthodontist & Certified Invisalign Provider',
            url: 'https://glorydental.com/specialists/dr-madav-chandran',
          },
          {
            '@type': 'Person',
            name: 'Dr. Dixit Raj, MDS',
            jobTitle: 'Consultant Periodontist, Laser Dentistry & Implantology',
            url: 'https://glorydental.com/specialists/dr-dixit-raj',
          },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '20:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Sunday',
            opens: '10:00',
            closes: '14:00',
          },
        ],
        priceRange: '₹₹',
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="antialiased selection:bg-[#F5EDE6] selection:text-[#573011]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
