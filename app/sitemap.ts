import type { MetadataRoute } from 'next';

const baseUrl = 'https://albelvederedisannicolaarcella.com';

export default function sitemap(): MetadataRoute.Sitemap {
  // Avoid artificial lastModified dates: add them only when tied to actual content updates.
  return [
    '',
    '/appartamento-superior-con-balcone',
    '/appartamento-superior',
    '/san-nicola-arcella',
    '/privacy-policy',
    '/cookie-policy',
  ].map((path) => ({ url: `${baseUrl}${path}` }));
}
