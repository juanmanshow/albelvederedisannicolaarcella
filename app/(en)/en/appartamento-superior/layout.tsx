import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = "Superior Holiday Apartment in San Nicola Arcella";
const description = "Recently refurbished holiday apartment in central San Nicola Arcella, with a fully equipped kitchen and air conditioning. Paid public parking nearby.";
const canonicalPath = "/appartamento-superior";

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
    images: [{ url: "/images/apartment-2.jpg", alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: title + ' | Al Belvedere',
    description,
    images: ["/images/apartment-2.jpg"],
  },
};

export default function EnglishPageLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
