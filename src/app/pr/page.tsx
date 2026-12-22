import type { Metadata } from 'next';

import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Heading } from '@/components/ui/heading';
import { MediaPrPage } from '@/features/pr-media/MediaPrPage';

export const metadata: Metadata = {
  title: 'PR & Medya',
  description:
    'Markaların görünürlüğünü güçlendiren medya ilişkileri, basın çalışmaları, lider iletişimi ve etkinlik PR süreçlerinden seçilmiş medya yansımaları.',
  alternates: { canonical: '/pr' },
  openGraph: {
    title: 'PR & Medya | Purple',
    description:
      'Markaların görünürlüğünü güçlendiren medya ilişkileri, basın çalışmaları, lider iletişimi ve etkinlik PR süreçlerinden seçilmiş medya yansımaları.',
    url: 'https://purple.ist/pr',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'PR & Medya | Purple' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PR & Medya | Purple',
    description:
      'Markaların görünürlüğünü güçlendiren medya ilişkileri, basın çalışmaları, lider iletişimi ve etkinlik PR süreçlerinden seçilmiş medya yansımaları.',
    images: ['/images/og-image.png'],
  },
};

export default function PrMediaPage() {
  return (
    <>
      <Header />
      <main className="bg-[#050505] text-white">
        <section className="mx-auto max-w-7xl px-6 pb-10 pt-20 sm:px-8 lg:px-8">
          <div className="max-w-3xl">
            <Heading as="h1" level="h1" className="font-heading text-balance text-white lg:text-5xl">
              PR ajansı olarak marka görünürlüğünü güçlendiriyoruz
            </Heading>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
              Medya ilişkileri, kurumsal anlatı ve güven inşa eden iletişim, markaların görünürlüğünü yalnızca haberlerde değil,
              zihinde de kalıcı hale getirir. Purple olarak PR ajansı yaklaşımıyla markanızın doğru kişiler tarafından doğru zamanda
              hatırlanmasını sağlıyoruz.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-zinc-300">
              <a href="/hizmetler/kurumsal-iletisim" className="rounded-full border border-white/15 bg-white/5 px-4 py-2 hover:border-white/30 hover:text-white">
                Kurumsal iletişim
              </a>
              <a href="/hizmetler/ceo-iletisimi" className="rounded-full border border-white/15 bg-white/5 px-4 py-2 hover:border-white/30 hover:text-white">
                CEO iletişimi
              </a>
              <a href="/hizmetler/stand-deneyim-tasarimi" className="rounded-full border border-white/15 bg-white/5 px-4 py-2 hover:border-white/30 hover:text-white">
                Fuar standı tasarımı
              </a>
            </div>
          </div>
        </section>
        <MediaPrPage />
      </main>
      <Footer />
    </>
  );
}
