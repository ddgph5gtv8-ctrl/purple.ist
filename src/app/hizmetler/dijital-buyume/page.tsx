import type { Metadata } from 'next';

import { ServicePageTemplate, type ServicePageData } from '@/features/service/ServicePageTemplate';

export const metadata: Metadata = {
  title: 'Dijital Büyüme – Performans Pazarlaması ve AI Destekli İçerik',
  description:
    'Performans pazarlaması, AI destekli içerik üretimi ve dijital strateji ile sürdürülebilir dijital büyüme. Purple ile dijitalde ölçülebilir sonuçlar elde edin.',
  alternates: { canonical: '/hizmetler/dijital-buyume' },
  openGraph: {
    title: 'Dijital Büyüme | Purple İletişim',
    description: 'Performans pazarlaması, AI destekli içerik üretimi ve dijital strateji ile büyüyün.',
    url: 'https://purple.ist/hizmetler/dijital-buyume',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Dijital Büyüme | Purple' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dijital Büyüme | Purple İletişim',
    description: 'Performans pazarlaması, AI destekli içerik üretimi ve dijital strateji ile büyüyün.',
    images: ['/images/og-image.png'],
  },
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Dijital Büyüme',
  provider: { '@type': 'Organization', '@id': 'https://purple.ist/#organization', name: 'Purple', legalName: 'PRP İletişim ve Reklam Hiz. Tic. Ltd. Şti.', url: 'https://purple.ist' },
  description: 'Performans pazarlaması, AI destekli içerik üretimi ve dijital büyüme stratejileri.',
  areaServed: 'TR',
  serviceType: 'Digital Growth & Performance Marketing',
};

const data: ServicePageData = {
  hero: {
    badge: 'DİJİTAL BÜYÜME',
    title: 'Dijitalde Görünür Olmak Yetmez. Büyümek Gerekir.',
    tagline: 'Dijital varlık oluşturmak artık yeterli değil. Doğru strateji, kaliteli içerik ve veriyle desteklenen bir büyüme yaklaşımı olmadan dijital yatırımlar karşılık vermez.',
    cta: 'Dijital Büyüme Stratejinizi Konuşalım',
  },
  about: {
    headline: 'Dijital pazarlama ajansı olarak ölçülebilir büyüme kuruyoruz',
    body: 'Dijital büyüme; bir markanın dijital kanallardaki varlığını, etkisini ve ticari sonuçlarını sistematik biçimde artırma sürecidir. Bu süreç; içerik stratejisi, SEO, sosyal medya yönetimi, performans pazarlaması ve web deneyimini kapsar. Purple olarak dijital pazarlama ajansı yaklaşımıyla organik görünürlük, ücretli performans ve içerik otoritesi arasında bilinçli bir denge kuruyoruz. Bu denge, kısa vadeli kampanya sonuçları kadar uzun vadeli güven ve marka değeri için de kritik öneme sahiptir.',
  },
  approach: [
    {
      title: 'Dijital pazarlama ajansı olarak varlık analizi ve strateji',
      description: 'Mevcut dijital kanalları, içerik performansını, rakip konumlanmasını ve hedef kitle davranışlarını analiz ediyoruz. Veriye dayalı bir büyüme stratejisi hazırlıyoruz; böylece kanal seçimleri, içerik yaklaşımı ve bütçe dağılımı tutarlı şekilde ilerler.',
    },
    {
      title: 'SEO ajansı yaklaşımıyla görünürlük ve içerik otoritesi',
      description: 'SEO uyumlu, hedef kitleyle rezonans kuran ve marka sesini koruyan içerikler üretiyoruz. Organik görünürlük, arama niyeti ve içerik otoritesi, performans kampanyalarının da daha verimli çalışmasını sağlar.',
    },
    {
      title: 'Performans pazarlaması ve kanal yönetimi',
      description: 'Her kanalın (web, LinkedIn, Instagram, YouTube, e-posta) kendine özgü dinamiklerini anlıyor, içerikleri platforma göre optimize ediyor ve düzenli olarak yayınlıyoruz. Böylece bütçe, içerik ve kanal yönetimi tek bir sistem içinde çalışır.',
    },
    {
      title: 'Ölçüm, optimizasyon ve veri odaklı büyüme',
      description: 'Haftalık ve aylık raporlarla büyüme metriklerini takip ediyor, ne işe yarayıp neyin çalışmadığını analiz ederek stratejiyi sürekli iyileştiriyoruz. Bu yaklaşım, kısa vadeli performansla uzun vadeli marka gücünü bir arada yönetmemizi sağlar.',
    },
  ],
  capabilities: [
    'Dijital Strateji ve Yol Haritası',
    'SEO ve İçerik Pazarlaması',
    'AI Destekli İçerik Üretimi',
    'Sosyal Medya Yönetimi',
    'Performans Reklamcılığı (Meta, Google)',
    'E-posta Pazarlaması',
    'Web Analitik ve CRO',
    'Video İçerik Üretimi',
    'Influencer ve İçerik Ortaklıkları',
    'Dijital PR ve Link Building',
  ],
  whyPurple: [
    {
      title: 'İçerik ve Strateji Entegrasyonu',
      description: 'İçerik üretimi ve dijital stratejiyi ayrı disiplinler olarak değil, birbiriyle konuşan bütünleşik bir sistem olarak yönetiyoruz.',
    },
    {
      title: 'AI ile Hızlanma, İnsanla Kalite',
      description: 'AI araçlarını içerik üretimi, optimizasyon ve analiz süreçlerinde aktif kullanıyoruz. Ancak marka sesi ve editöryel kalitenin kontrolü her zaman insan ekibimizde kalır.',
    },
    {
      title: 'Organik + Ücretli Denge',
      description: 'Kalıcı büyüme organik temelden gelir. Ücretli kampanyaları organik içerik stratejisiyle destekleyerek hem kısa hem uzun vadeli sonuçlar elde ediyoruz.',
    },
    {
      title: 'Marka İtibarıyla Uyum',
      description: 'Dijital büyüme sürecinde üretilen her içerik ve yürütülen her kampanya, markanın genel itibarını ve konumlandırmasını güçlendirmek üzere tasarlanır.',
    },
  ],
  relatedArticles: [
    {
      title: 'Yapay zekâ iletişim danışmanlığını nasıl dönüştürüyor?',
      href: '/perspektif/yapay-zeka-ve-danismanlik',
      category: 'AI',
      readTime: '6 dk',
    },
  ],
};

export default function DijitalBuyumePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <ServicePageTemplate data={data} />
    </>
  );
}
