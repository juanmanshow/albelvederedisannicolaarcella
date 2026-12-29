import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = "Appartamento con balcone a San Nicola Arcella";
const description = "Appartamento per vacanze a San Nicola Arcella con balcone privato, camera da letto, divano letto e cucina attrezzata. Foto, servizi e contatto diretto.";
const canonicalPath = "/appartamento-superior-con-balcone";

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
    images: [{ url: "/images/apartment-1.jpg", alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | Al Belvedere`,
    description,
    images: ["/images/apartment-1.jpg"],
  },
};

export default function SuperiorConBalconeLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
