import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Brain, Compass, Crown, Mic, Shield, Sparkles, Store } from 'lucide-react';

import { Section } from '@/components/shared/Section';
import { Badge } from '@/components/ui/badge';
import { Heading } from '@/components/ui/heading';

export const metadata: Metadata = {
  title: 'Hizmetler | PR ve İletişim Ajansı – Purple',
  description:
    'Purple; kurumsal PR, marka stratejisi, CEO iletişimi, dijital büyüme, savunma sanayi iletişimi ve fuar deneyimi alanlarında stratejik iletişim hizmetleri sunar.',
  alternates: { canonical: '/hizmetler' },
  openGraph: {
    title: 'Hizmetler | PR ve İletişim Ajansı – Purple',
    description:
      'Purple; kurumsal PR, marka stratejisi, CEO iletişimi, dijital büyüme, savunma sanayi iletişimi ve fuar deneyimi alanlarında stratejik iletişim hizmetleri sunar.',
    url: 'https://purple.ist/hizmetler',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Hizmetler | Purple' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hizmetler | PR ve İletişim Ajansı – Purple',
    description:
      'Purple; kurumsal PR, marka stratejisi, CEO iletişimi, dijital büyüme, savunma sanayi iletişimi ve fuar deneyimi alanlarında stratejik iletişim hizmetleri sunar.',
    images: ['/images/og-image.png'],
  },
};

const services = [
  {
    title: 'Kurumsal İletişim & PR',
    description: 'İtibar yönetimi, medya ilişkileri ve proaktif kurumsal iletişim stratejileri.',
    href: '/hizmetler/kurumsal-iletisim',
    icon: Mic,
  },
  {
    title: 'Marka Stratejisi',
    description: 'Konumlandırma, mesaj mimarisi ve sürdürülebilir marka büyüme planları.',
    href: '/hizmetler/marka-stratejisi',
    icon: Compass,
  },
  {
    title: 'CEO & LinkedIn İletişimi',
    description: 'Lider iletişimi, görünürlük ve kurucu kimliği güçlendirme.',
    href: '/hizmetler/ceo-iletisimi',
    icon: Crown,
  },
  {
    title: 'Dijital Büyüme',
    description: 'Yaratıcı içerik, performans odaklı yönetişim ve uzun vadeli dijital büyüme.',
    href: '/hizmetler/dijital-buyume',
    icon: Brain,
  },
  {
    title: 'Savunma Sanayi İletişimi',
    description: 'Güven, teknik iletişim ve sektör hassasiyetine dayalı stratejik görünürlük.',
    href: '/hizmetler/savunma-sanayi-iletisimi',
    icon: Shield,
  },
  {
    title: 'Stand & Deneyim Tasarımı',
    description: 'Fuar standı, etkinlik ve marka temas noktalarında iz bırakıcı deneyimler.',
    href: '/hizmetler/stand-deneyim-tasarimi',
    icon: Store,
  },
  {
    title: 'Yaratıcı İçerik',
    description: 'Marka anlatısını, içerik stratejisini ve çoklu format üretimini tek bir sistemde buluşturuyoruz.',
    href: '/hizmetler/yaratici-icerik',
    icon: Sparkles,
  },
];

export default function HizmetlerPage() {
  return (
    <main className="bg-[#050505] text-white">
      <Section className="border-b border-white/10 bg-[#050505] pb-12 pt-24 sm:pb-16 lg:pt-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="primary">HİZMETLER</Badge>
            <Heading as="h1" level="h1" className="mt-5 text-balance">
              Markanızın büyümesine katkı sunan iletişim ve strateji alanları.
            </Heading>
            <p className="mt-5 max-w-2xl text-xl leading-8 text-zinc-400">
              Purple ile marka, iletişim, medya ve deneyim alanlarında tek çatı altında güçlü bir görünürlük ve güven inşa ediyoruz.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-[#050505] py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group flex h-full flex-col rounded-[1.5rem] border border-white/10 bg-[#0d0d0d] p-8 text-left shadow-[0_12px_35px_rgba(0,0,0,0.24)] transition-all duration-[230ms] hover:-translate-y-0.5 hover:border-white/20 hover:shadow-[0_24px_60px_rgba(0,0,0,0.42)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-transform duration-200 group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                  <h2 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-white">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{service.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </Section>
    </main>
  );
}
