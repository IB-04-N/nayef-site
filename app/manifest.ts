import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'نايف — تصميم وتطوير مواقع وتطبيقات وبرمجيات',
    short_name: 'نايف',
    description:
      'برمجة وتطوير ويب، تصميم مواقع ومتاجر إلكترونية، تطبيقات جوال، وأنظمة برمجية مخصصة.',
    start_url: '/ar',
    display: 'standalone',
    background_color: '#0B1020',
    theme_color: '#4F46E5',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}