import '../../../san-nicola-arcella.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = "San Nicola Arcella: Arcomagno, Beaches and Things to Do";
const description = "Discover San Nicola Arcella in Calabria: the Arcomagno, beautiful beaches, historic streets, panoramic views and the Riviera dei Cedri.";
const canonicalPath = "/san-nicola-arcella";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/en' + canonicalPath,
    languages: { it: canonicalPath, en: '/en' + canonicalPath },
  },
  openGraph: {
    title: title + ' | Al Belvedere',
    description,
    url: '/en' + canonicalPath,
    siteName: 'Al Belvedere di San Nicola Arcella',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: "/images/san-nicola.jpg", alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: title + ' | Al Belvedere',
    description,
    images: ["/images/san-nicola.jpg"],
  },
};

export default function EnglishPageLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
