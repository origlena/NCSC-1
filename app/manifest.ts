import type { MetadataRoute } from 'next';
import { researchConfig } from '@/lib/research-config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${researchConfig.brand.name} — Soil-Moisture-Informed Irrigation Research`,
    short_name: researchConfig.brand.name,
    description:
      'Farm Origlena is a student-led NCSC 2026–2027 agricultural research project investigating soil-moisture-informed irrigation scheduling for water conservation in mung bean (Vigna radiata).',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8F6EF',
    theme_color: '#285B3A',
    lang: 'en-IN',
    categories: ['education', 'science', 'agriculture'],
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
