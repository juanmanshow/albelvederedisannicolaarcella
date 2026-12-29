import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = "Superior Apartment with Balcony in San Nicola Arcella";
const description = "Holiday apartment in central San Nicola Arcella with private balcony, fully equipped kitchen and parking space No. 39 included inside the residence.";
const canonicalPath = "/appartamento-superior-con-balcone";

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
    images: [{ url: "/images/apartment-1.jpg", alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: title + ' | Al Belvedere',
    description,
    images: ["/images/apartment-1.jpg"],
  },
};

export default function EnglishPageLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
