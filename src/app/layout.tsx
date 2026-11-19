import type { Metadata, Viewport } from 'next';
import './globals.css';
import AppShell from '@/components/AppShell';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#075638',
};

export const metadata: Metadata = {
  title: 'Glory Speciality Dental Care | Premium Specialist-Led Dental Centre',
  description:
    'Experience anxiety-conscious, specialist-led dental care at Glory Speciality Dental Care. Advanced microscopic endodontics, paediatric dentistry, Invisalign clear aligners, and 3D computer-guided dental implants in Bangalore.',
  keywords: [
    'Glory Speciality Dental Care',
    'Specialist Dentist Bangalore',
    'Microscopic Root Canal',
    'Invisalign Clear Aligners',
    'Paediatric Dentist',
    'Guided Dental Implants',
    'Cosmetic Dentistry Veneers',
    'EMS Guided Biofilm Therapy',
  ],
  authors: [{ name: 'Glory Speciality Dental Care' }],
  openGraph: {
    title: 'Glory Speciality Dental Care | Specialist Dental Healthcare',
    description: 'Specialist-led, anxiety-conscious, ethical dental treatments for children and adults.',
    url: 'https://glorydental.com',
    siteName: 'Glory Speciality Dental Care',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Structured Schema: Dentist / MedicalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Dentist',
              name: 'Glory Speciality Dental Care',
              image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
              '@id': 'https://glorydental.com',
              url: 'https://glorydental.com',
              telephone: '+919876543210',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '#42, 100 Feet Road, 4th Block, Koramangala',
                addressLocality: 'Bangalore',
                postalCode: '560034',
                addressCountry: 'IN',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 12.9345,
                longitude: 77.6225,
              },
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
              priceRange: '₹₹₹',
            }),
          }}
        />
      </head>
      <body className="antialiased selection:bg-[#E7F0E9] selection:text-[#075638]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
