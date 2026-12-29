import '../globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const viewport = {
  themeColor: '#173746',
};

export const metadata: Metadata = {
  title: {
    default: 'Appartamenti e Case Vacanza a San Nicola Arcella | Al Belvedere',
    template: '%s | Al Belvedere',
  },

  alternates: {
    canonical: '/',
    languages: { it: '/', en: '/en' },
  },
  
  themeColor: '#173746',

  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  description:
    'Due appartamenti per vacanze nel centro di San Nicola Arcella, con cucina attrezzata e aria condizionata. Scopri gli alloggi e contattaci per disponibilità.',

  keywords: [
    'San Nicola Arcella',
    'Al Belvedere',
    'Appartamenti San Nicola Arcella',
    'Casa vacanze Calabria',
    'Apartments Calabria',
    'Arcomagno',
    'Riviera dei Cedri',
    'Praia a Mare',
    'Scalea',
  ],

  metadataBase: new URL(
    'https://albelvederedisannicolaarcella.com'
  ),

  openGraph: {
    title: 'Appartamenti e Case Vacanza a San Nicola Arcella | Al Belvedere',

    description:
      'Appartamenti per vacanze a San Nicola Arcella, vicino al centro storico, all’Arcomagno e alla Riviera dei Cedri.',

    url: 'https://albelvederedisannicolaarcella.com',

    siteName: 'Al Belvedere di San Nicola Arcella',

    locale: 'it_IT',

    type: 'website',

    images: [
      {
        url: '/images/hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Al Belvedere di San Nicola Arcella',
      },
    ],
  },

  other: {
    'fb:app_id': '948299761378923',
  },

  twitter: {
    card: 'summary_large_image',

    title: 'Appartamenti e Case Vacanza a San Nicola Arcella | Al Belvedere',

    description:
      'Appartamenti a San Nicola Arcella, in Calabria: scopri i nostri alloggi e contattaci direttamente.',

    images: ['/images/hero.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}