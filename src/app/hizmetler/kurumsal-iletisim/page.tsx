import type { Metadata } from 'next';

import { AssetImage } from '@/components/shared/AssetImage';
import { ServicePageTemplate, type ServicePageData } from '@/features/service/ServicePageTemplate';

export const metadata: Metadata = {
  title: 'Kurumsal İletişim & PR',
  description:
    'Kurumsal iletişim, itibar yönetimi ve PR ajansı hizmetleriyle markanızın güvenini ve görünürlüğünü güçlendiriyoruz.',
  alternates: { canonical: '/hizmetler/kurumsal-iletisim' },
  openGraph: {
    title: 'Kurumsal İletişim & PR | Purple',
    description:
      'Kurumsal iletişim, itibar yönetimi ve PR ajansı hizmetleriyle markanızın güvenini ve görünürlüğünü güçlendiriyoruz.',
    url: 'https://purple.ist/hizmetler/kurumsal-iletisim',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Kurumsal İletişim & PR | Purple' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kurumsal İletişim & PR | Purple',
    description:
      'Kurumsal iletişim, itibar yönetimi ve PR ajansı hizmetleriyle markanızın güvenini ve görünürlüğünü güçlendiriyoruz.',
    images: ['/images/og-image.png'],
  },
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Kurumsal İletişim ve PR',
  provider: { '@type': 'Organization', '@id': 'https://purple.ist/#organization', name: 'Purple', legalName: 'PRP İletişim ve Reklam Hiz. Tic. Ltd. Şti.', url: 'https://purple.ist' },
  description: 'Kurumsal iletişim, PR, medya ilişkileri ve kriz yönetimi.',
  areaServed: 'TR',
  serviceType: 'Corporate Communications & PR',
};

const mediaGallery = [
  {
    title: 'A Para',
    src: '/images/media-pr/iss-a-para-ozel-haber-cal-smas.jpeg',
    alt: 'ISS A Para özel haber çalışması',
  },
  {
    title: 'Fox TV',
    src: '/images/media-pr/fox-tv-dugun-com-ceo-haber.png',
    alt: 'Fox TV Düğün.com CEO haber çalışması',
  },
  {
    title: 'Kanal D',
    src: '/images/media-pr/kanal-d-ana-hber-dugun-com.png',
    alt: 'Kanal D Düğün.com haber çalışması',
  },
  {
    title: 'Cüneyt Özdemir',
    src: '/images/media-pr/dugun-com-cuneyt-ozdemir-konuk.png',
    alt: 'Düğün.com Cüneyt Özdemir konuk çalışması',
  },
  {
    title: 'Capital',
    src: '/images/media-pr/capital-dergisi-iss-ik-ozel-haber.png',
    alt: 'Capital Dergisi ISS özel haber çalışması',
  },
  {
    title: 'Milliyet',
    src: '/images/media-pr/milliyet-iss-turkiye-ceo-cavit-habib-ozel-haber.jpeg',
    alt: 'Milliyet ISS CEO Cavit Habib özel haber',
  },
  {
    title: 'InStyle',
    src: '/images/media-pr/reis-kuyumculuk-instyle-dergi-haber.png',
    alt: 'Reis Kuyumculuk InStyle haber çalışması',
  },
  {
    title: 'Fortune Türkiye',
    src: '/images/media-pr/iss-group-ceo-fortune-dergisi-ozel-haber.png',
    alt: 'ISS Group CEO Fortune Dergisi özel haber',
  },
];

const data: ServicePageData = {
  hero: {
    badge: 'KURUMSAL İLETİŞİM & PR',
    title: 'İtibarınız En Değerli Kurumsal Varlığınızdır.',
    tagline: 'Bir kriz anında ne söyleyeceğiniz değil, kriz öncesinde nasıl bir itibar inşa ettiğiniz belirleyicidir. Kurumsal iletişim, reaktif değil proaktif bir disiplindir.',
    cta: 'Kurumsal iletişim ve PR stratejiniz için görüşelim',
  },
  about: {
    headline: 'Kurumsal iletişim ajansı olarak itibar ve güven inşa ediyoruz',
    body: 'Kurumsal iletişim, yalnızca haber alma değil; paydaş güveni, itibar ve sürdürülebilir marka değeri üretir. Purple olarak kurumsal iletişim ajansı yaklaşımıyla markanızın güvenini koruyan ve güçlendiren stratejiler geliştiriyoruz. Medya ilişkilerinden kriz yönetimine, iç iletişimden paydaş iletişimine kadar her temas noktasında mesaj tutarlılığı ve güven inşa ederiz.',
  },
  approach: [
    {
      title: 'İtibar yönetimi ve paydaş iletişimi',
      description: 'Markanızla ilgili tüm paydaşları (medya, yatırımcılar, çalışanlar, müşteriler, kamuoyu) ve mevcut algıyı haritalandırıyoruz. Her grup için doğru iletişim dili, doğru içerik ve doğru zamanlamayı oluşturuyoruz.',
    },
    {
      title: 'PR ajansı hizmetleri: görünürlük, güven ve sürdürülebilir etki',
      description: 'Doğru PR ajansı çalışması yalnızca medya görünürlüğü oluşturmaz; markanın değerini, güvenini ve sektördeki konumunu güçlendirir. Medya ilişkileri, kurumsal anlatı ve iletişim planlaması tek bir çatı altında yürütülür.',
    },
    {
      title: 'Kriz iletişimi, stratejik anlatı ve sürdürülebilir görünürlük',
      description: 'Bir marka kriz anında ne söylediği kadar, kriz öncesinde nasıl hazırlık yaptığının da ayrımını ortaya koyar. Stratejik iletişim, güvenli mesaj yönetimi ve itibar koruma süreçleriyle kurumların dayanıklılığını güçlendirir.',
    },
    {
      title: 'Sürekli izleme ve yönetişim',
      description: 'Medya takibi, sosyal dinleme ve itibar ölçümü araçlarıyla iletişimin etkisini düzenli raporluyoruz. Veriye dayalı kararlarla stratejiyi sürdürülebilir şekilde optimize ediyoruz.',
    },
  ],
  capabilities: [
    'Kurumsal PR Stratejisi',
    'Medya İlişkileri Yönetimi',
    'Basın Bülteni ve İçerik Üretimi',
    'Kriz İletişimi',
    'İtibar Yönetimi',
    'Sözcü Eğitimi (Media Training)',
    'Sponsorluk İletişimi',
    'Sektörel Ödül Süreçleri',
    'ESG ve Kurumsal Sorumluluk İletişimi',
    'İç İletişim Stratejisi',
  ],
  whyPurple: [
    {
      title: '10+ Yıllık Kurumsal Deneyim',
      description: 'ISS, Aras Kargo gibi sektör liderleri için PR ve medya ilişkileri, kurumsal iletişim, reklam, sosyal medya, kreatif üretim ve işveren markası çalışmalarını yıllara yayılan bir deneyimle entegre yönetiyoruz.',
    },
    {
      title: 'Kriz Anında Yanınızda',
      description: 'Kriz iletişimi bir paniğin değil hazırlığın ürünüdür. Proaktif protokollerimiz ve hızlı yanıt kapasitemizle kriz anlarında markanızın yanında oluyoruz.',
    },
    {
      title: 'AI ile Güçlendirilmiş İzleme',
      description: 'Yapay zekâ destekli medya ve sosyal dinleme araçlarıyla markanızla ilgili her konuşmayı takip ediyor, erken uyarı sinyallerini anında raporluyoruz.',
    },
    {
      title: 'Stratejiden Uygulamaya Tek Çatı',
      description: 'PR stratejisi, içerik üretimi, medya takibi ve raporlamayı tek bir ekiple yönetiyoruz. Bu bütünleşik yaklaşım, tutarlı ve etkili bir kurumsal ses sağlar.',
    },
  ],
  relatedCaseStudies: [
    {
      client: 'ISS',
      title: 'Kurumsal iletişim, reklam ve işveren markası yönetimi',
      href: '/case-studies/iss',
      image: '/images/projects/iss/secret%20cv%20o%CC%88du%CC%88l.png',
      duration: '10 Yıldır İş Ortağımız',
      services: ['PR', 'Kurumsal İletişim', 'Reklam', 'Sosyal Medya', 'Kreatif Tasarım', 'İşveren Markası'],
    },
    {
      client: 'DÜĞÜN.COM',
      title: 'Marka görünürlüğünü güçlendiren PR yönetimi',
      href: '/case-studies/duguncom',
      image: '/images/media-pr/kanal-d-ana-hber-dugun-com.png',
      duration: '3 Yıl İş Ortağımız',
      services: ['Kurumsal PR', 'Basın İletişimi', 'Medya İlişkileri'],
    },
  ],
  relatedArticles: [
    {
      title: 'Savunma Sanayi Markaları İçin İletişim Neden Farklıdır?',
      href: '/perspektif/savunma-sanayi-iletisimi',
      category: 'Kurumsal İletişim',
      readTime: '5 dk',
    },
  ],
};

export default function KurumsalIletisimPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <ServicePageTemplate data={data} />

      <section className="border-t border-white/10 bg-[#050505] py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">MEDYA GÖRÜNÜRLÜĞÜ</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white md:text-4xl">
              Mevcut basın ve medya görselleri
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {mediaGallery.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0d0d0d] shadow-[0_12px_35px_rgba(0,0,0,0.24)]"
              >
                <AssetImage
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={760}
                  quality={80}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-white/10 px-4 py-3">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">MEDIA</p>
                  <h3 className="mt-2 text-base font-medium tracking-[-0.02em] text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
