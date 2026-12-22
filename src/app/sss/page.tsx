import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { FAQPage } from '@/features/faq/FAQPage';
import { faqItems } from '@/features/faq/faq-data';

export const metadata: Metadata = {
  title: 'Sıkça Sorulan Sorular',
  description:
    "Purple'ın PR, reklam, kurumsal iletişim, dijital pazarlama, fuar standı, AI ve GEO hizmetleri hakkında merak edilenler.",
  alternates: {
    canonical: '/sss',
  },
  openGraph: {
    title: 'Sıkça Sorulan Sorular | Purple',
    description:
      "Purple'ın PR, reklam, kurumsal iletişim, dijital pazarlama, fuar standı, AI ve GEO hizmetleri hakkında merak edilenler.",
    url: 'https://purple.ist/sss',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Sıkça Sorulan Sorular | Purple' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sıkça Sorulan Sorular | Purple',
    description:
      "Purple'ın PR, reklam, kurumsal iletişim, dijital pazarlama, fuar standı, AI ve GEO hizmetleri hakkında merak edilenler.",
    images: ['/images/og-image.png'],
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'tr-TR',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function SSSPage() {
  return (
    <>
      <Header />
      <FAQPage />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
