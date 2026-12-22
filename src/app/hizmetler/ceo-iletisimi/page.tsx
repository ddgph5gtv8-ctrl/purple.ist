import type { Metadata } from 'next';
import Link from 'next/link';

import { AssetImage } from '@/components/shared/AssetImage';
import { Section } from '@/components/shared/Section';
import { Badge } from '@/components/ui/badge';
import { Heading } from '@/components/ui/heading';
import { ServicePageTemplate, type ServicePageData } from '@/features/service/ServicePageTemplate';

export const metadata: Metadata = {
  title: 'CEO ve LinkedIn İletişimi – Lider İletişim Stratejisi',
  description:
    'CEO ve yönetici iletişimi, LinkedIn stratejisi ve fikir liderliği geliştirme. Liderinizi markanızın en güçlü iletişim kanalına dönüştürüyoruz.',
  alternates: { canonical: '/hizmetler/ceo-iletisimi' },
  openGraph: {
    title: 'CEO ve LinkedIn İletişimi | Purple İletişim',
    description: 'CEO iletişimi, LinkedIn stratejisi ve fikir liderliği ile liderinizi görünür ve güvenilir kılın.',
    url: 'https://purple.ist/hizmetler/ceo-iletisimi',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'CEO ve LinkedIn İletişimi | Purple' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CEO ve LinkedIn İletişimi | Purple İletişim',
    description: 'CEO iletişimi, LinkedIn stratejisi ve fikir liderliği ile liderinizi görünür ve güvenilir kılın.',
    images: ['/images/og-image.png'],
  },
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'CEO ve LinkedIn İletişimi',
  provider: { '@type': 'Organization', '@id': 'https://purple.ist/#organization', name: 'Purple', legalName: 'PRP İletişim ve Reklam Hiz. Tic. Ltd. Şti.', url: 'https://purple.ist' },
  description: 'CEO ve yönetici iletişimi, LinkedIn stratejisi ve fikir liderliği geliştirme.',
  areaServed: 'TR',
  serviceType: 'Executive Communications & LinkedIn Strategy',
};

const mediaReferenceItems = [
  {
    title: 'Fox TV',
    subtitle: 'Düğün.com CEO iletişimi',
    src: '/images/media-pr/duguncom-fox-tv-ceo-haber.png',
    alt: 'Fox TV Düğün.com CEO iletişimi',
  },
  {
    title: 'Eko Türk TV',
    subtitle: 'Düğün.com',
    src: '/images/media-pr/duguncom-eko-turk-tv-ozel-haber.jpeg',
    alt: 'Eko Türk TV Düğün.com CEO röportajı',
  },
  {
    title: 'Cüneyt Özdemir',
    subtitle: 'Düğün.com',
    src: '/images/media-pr/duguncom-cuneyt-ozdemir-konuk.png',
    alt: 'Cüneyt Özdemir konuk olduğu Düğün.com CEO görünürlüğü',
  },
  {
    title: 'Milliyet',
    subtitle: 'ISS CEO Cavit Habib',
    src: '/images/media-pr/milliyet-iss-turkiye-ceo-cavit-habib-ozel-haber.jpeg',
    alt: 'Milliyet ISS CEO Cavit Habib özel haber',
  },
  {
    title: 'Capital',
    subtitle: 'ISS CEO Cavit Habib',
    src: '/images/media-pr/iss-turkiye-ceo-cavit-habib-capital-dergi-ozel-haber.jpeg',
    alt: 'Capital ISS CEO Cavit Habib özel haber',
  },
  {
    title: 'Fortune Türkiye',
    subtitle: 'ISS Group CEO',
    src: '/images/media-pr/iss-group-ceo-fortune-dergisi-ozel-haber.png',
    alt: 'Fortune Türkiye ISS Group CEO özel haber',
  },
  {
    title: 'A Para',
    subtitle: 'ISS özel haber',
    src: '/images/media-pr/iss-a-para-ozel-haber-cal-smas.jpeg',
    alt: 'A Para ISS özel haber',
  },
] as const;

const data: ServicePageData = {
  hero: {
    badge: 'CEO & LİNKEDİN İLETİŞİMİ',
    title: 'Lideriniz Markanızın En Güçlü Sesi Olabilir.',
    tagline: 'İnsanlar artık logolara değil, insanlara güveniyor. Doğru yönetilen bir CEO iletişimi, kurumsal güvenilirliği, iş ortaklığı fırsatlarını ve marka itibarını doğrudan etkiler.',
    cta: 'Liderlik İletişiminizi Konuşalım',
  },
  about: {
    headline: 'CEO iletişim ajansı olarak lider görünürlüğünü güçlendiriyoruz',
    body: 'CEO iletişimi ve LinkedIn iletişimi, bir liderin kurumsal güven, fikir liderliği ve görünürlük kazanmasında etkili bir araçtır. Purple olarak CEO iletişim ajansı yaklaşımıyla liderlerin yalnızca profil görünürlüğünü değil; sektör içinde güven yaratan bir ses, itibar ve karar verici erişim düzeyini de oluşturuyoruz. Bu süreç, kurumsal iletişim, medya görünürlüğü ve fikir liderliği hedeflerini birlikte yönetir.',
  },
  approach: [
    {
      title: 'CEO iletişim ajansı olarak hedef ve profili belirleme',
      description: 'Liderin iletişim hedeflerini, güçlü yönlerini, sektördeki konumunu ve hedef kitlesini analiz ediyoruz. Her CEO için özgün bir iletişim kimliği, içerik çerçevesi ve görünürlük hedefi oluşturuyoruz.',
    },
    {
      title: 'LinkedIn iletişimi ve fikir liderliği stratejisi',
      description: 'Aylık içerik planı, tema belirleme ve yayın takvimi hazırlıyoruz. İçerikler; sektörel bakış açıları, kurumsal başarılar ve değer yaratan düşünceler üzerinden kurulur; böylece liderin sesi güven, uzmanlık ve erişilebilirlik kazanır.',
    },
    {
      title: 'İçerik üretimi ve kurumsal iletişim uyumu',
      description: 'AI destekli içerik üretim süreciyle hızlı, kaliteli ve özgün içerikler hazırlıyoruz. Editöryel gözden geçirme ve onay süreci liderin sesini korurken, kurumsal iletişim stratejisiyle bütünlük sağlar.',
    },
    {
      title: 'Görünürlük takibi ve iletişim optimizasyonu',
      description: 'Profil görüntüleme, etkileşim oranı, takipçi büyümesi ve ağ genişlemesi metriklerini düzenli raporluyor; stratejiyi sürekli iyileştirerek liderin profesyonel görünürlüğünü güçlendiriyoruz.',
    },
  ],
  capabilities: [
    'LinkedIn Profil Optimizasyonu',
    'İçerik Stratejisi ve Yayın Takvimi',
    'AI Destekli İçerik Üretimi',
    'Fikir Liderliği Makaleleri',
    'Medya Söylemleri ve Röportaj Hazırlığı',
    'Konuşma Notları ve Sunum İçerikleri',
    'Konferans ve Panel İletişimi',
    'Kriz İletişimi Danışmanlığı',
    'Marka Sesi ve Ton Rehberi',
    'Etkinlik Sonrası İçerik Yönetimi',
  ],
  whyPurple: [
    {
      title: 'Özgün Ses, Stratejik Çerçeve',
      description: 'Her liderin iletişim dilini ve bakış açısını koruyarak stratejik bir çerçeveye oturtuyoruz. Klişe ajans içerikleri değil, gerçekten o liderden gelebilecek özgün sesler üretiyoruz.',
    },
    {
      title: 'Kurumsal İletişimle Entegrasyon',
      description: 'CEO iletişimini şirketin kurumsal PR ve marka iletişimiyle tam uyum içinde yönetiyoruz. Tutarsız mesajlaşma riskini sıfıra indiriyoruz.',
    },
    {
      title: 'AI Hızıyla İnsan Kalitesi',
      description: 'İçerik üretiminde yapay zekâdan yararlanırken editöryel kalite kontrolü ve özgünlük denetimini insan ekibimizle sağlıyoruz.',
    },
    {
      title: 'Uzun Vadeli Görünürlük Planlaması',
      description: 'Sonuçlar zaman alır. Birlikte sabırla çalışıyor, her ay gerçek bir değer yaratan içerik üretiyor ve uzun vadeli etki yaratıyoruz.',
    },
  ],
  relatedArticles: [
    {
      title: "CEO'nuz markanızın en güçlü iletişim kanalı olabilir mi?",
      href: '/perspektif/ceo-iletisimi',
      category: 'CEO İletişimi',
      readTime: '4 dk',
    },
    {
      title: 'Yapay zekâ iletişim danışmanlığını nasıl dönüştürüyor?',
      href: '/perspektif/yapay-zeka-ve-danismanlik',
      category: 'AI',
      readTime: '6 dk',
    },
  ],
};

function MediaVisibilitySection() {
  return (
    <Section className="border-t border-white/10 bg-[#050505]">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 sm:px-8 lg:px-8">
        <div className="max-w-3xl">
          <Badge variant="primary">MEDYA GÖRÜNÜRLÜĞÜ</Badge>
          <Heading as="h2" level="h2" className="mt-5">
            CEO&apos;lar için medya görünürlüğü, LinkedIn ve lider iletişimi
          </Heading>
          <p className="mt-5 text-lg leading-8 text-zinc-400">
            CEO&apos;ların medya görünürlüğünü, LinkedIn iletişimini ve fikir liderliğini bütüncül bir stratejiyle yönetiyoruz. Röportajlar,
            basın yansımaları, LinkedIn içerik stratejisi ve lider odaklı iletişim çalışmalarıyla yöneticilerin uzmanlık alanlarında
            görünürlüğünü, güvenilirliğini ve sektörel etkisini güçlendiriyoruz.
          </p>
          <div className="mt-6">
            <Link href="/pr" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white">
              PR ve medya çalışmalarını inceleyin
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mediaReferenceItems.map((item) => (
            <div key={item.title + item.subtitle} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0d0d0d]">
              <div className="overflow-hidden">
                <AssetImage
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={500}
                  quality={80}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">{item.title}</p>
                <h3 className="mt-3 text-base font-semibold tracking-[-0.02em] text-white">{item.subtitle}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default function CEOIletisimiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <ServicePageTemplate data={data} />
      <MediaVisibilitySection />
    </>
  );
}
