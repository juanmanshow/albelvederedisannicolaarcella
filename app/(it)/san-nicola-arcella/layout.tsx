import '../../san-nicola-arcella.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = "San Nicola Arcella: cosa vedere, spiagge e Arcomagno";
const description = "Cosa vedere a San Nicola Arcella: centro storico, Belvedere, Arcomagno e spiagge della Riviera dei Cedri. Scopri il borgo e organizza il tuo soggiorno.";
const canonicalPath = "/san-nicola-arcella";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalPath, languages: { it: canonicalPath, en: '/en' + canonicalPath } },
  openGraph: {
    title: `${title} | Al Belvedere`,
    description,
    url: canonicalPath,
    siteName: 'Al Belvedere di San Nicola Arcella',
    locale: 'it_IT',
    type: 'website',
    images: [{ url: "/images/san-nicola.jpg", alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | Al Belvedere`,
    description,
    images: ["/images/san-nicola.jpg"],
  },
};

export default function SanNicolaArcellaLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
