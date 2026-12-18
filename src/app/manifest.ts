import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Glory Speciality Dental Care',
    short_name: 'Glory Dental',
    description:
      'Specialist-led dental care in Karyavattom, Thiruvananthapuram, Kerala. Endodontics, Prosthodontics, Invisalign Orthodontics, Periodontics, and Implants.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF5F0',
    theme_color: '#573011',
    icons: [
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
