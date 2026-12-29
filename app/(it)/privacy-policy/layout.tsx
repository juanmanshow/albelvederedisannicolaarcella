import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = "Privacy Policy";
const description = "Informativa sulla privacy del sito Al Belvedere di San Nicola Arcella.";
const canonicalPath = "/privacy-policy";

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
    images: [{ url: "/images/hero.jpg", alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | Al Belvedere`,
    description,
    images: ["/images/hero.jpg"],
  },
};

export default function PrivacyPolicyLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
