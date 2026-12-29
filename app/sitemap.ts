import type { MetadataRoute } from 'next';

const baseUrl = 'https://albelvederedisannicolaarcella.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/appartamento-superior-con-balcone',
    '/appartamento-superior',
    '/san-nicola-arcella',
    '/privacy-policy',
    '/cookie-policy',
  ];
  return [...paths.map(path => ({ url: baseUrl + path })), ...paths.map(path => ({ url: baseUrl + '/en' + path }))];
}
