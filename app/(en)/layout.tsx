import '../globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const viewport = { themeColor: '#173746' };

export const metadata: Metadata = {
  metadataBase: new URL('https://albelvederedisannicolaarcella.com'),
  title: {
    default: 'Holiday Apartments in San Nicola Arcella | Al Belvedere',
    template: '%s | Al Belvedere',
  },
  description: 'Two Mediterranean holiday apartments in the centre of San Nicola Arcella, Calabria. Explore our accommodation and enquire directly about availability.',
  alternates: {
    canonical: '/en',
    languages: { it: '/', en: '/en' },
  },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  openGraph: {
    title: 'Holiday Apartments in San Nicola Arcella | Al Belvedere',
    description: 'Two holiday apartments in San Nicola Arcella, near the Arcomagno and Riviera dei Cedri.',
    url: '/en',
    siteName: 'Al Belvedere di San Nicola Arcella',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: '/images/hero.jpg', width: 1200, height: 630, alt: 'Al Belvedere in San Nicola Arcella' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Holiday Apartments in San Nicola Arcella | Al Belvedere',
    description: 'Two welcoming holiday apartments on Calabria’s Riviera dei Cedri. Contact us directly.',
    images: ['/images/hero.jpg'],
  },
};

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
