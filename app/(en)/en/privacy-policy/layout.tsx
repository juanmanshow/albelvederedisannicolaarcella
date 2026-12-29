import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = "Privacy Notice";
const description = "Information about how Al Belvedere di San Nicola Arcella handles visitors' personal information.";
const canonicalPath = "/privacy-policy";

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
    images: [{ url: "/images/hero.jpg", alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: title + ' | Al Belvedere',
    description,
    images: ["/images/hero.jpg"],
  },
};

export default function EnglishPageLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
