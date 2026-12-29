import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = "Appartamento Superior a San Nicola Arcella";
const description = "Appartamento per vacanze nel centro di San Nicola Arcella, con camera da letto, divano letto, cucina attrezzata e aria condizionata. Contattaci per disponibilità.";
const canonicalPath = "/appartamento-superior";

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
    images: [{ url: "/images/apartment-2.jpg", alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | Al Belvedere`,
    description,
    images: ["/images/apartment-2.jpg"],
  },
};

export default function SuperiorLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
