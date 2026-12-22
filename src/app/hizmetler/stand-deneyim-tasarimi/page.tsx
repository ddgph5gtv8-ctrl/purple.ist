import type { Metadata } from 'next';

import { AssetImage } from '@/components/shared/AssetImage';
import { Section } from '@/components/shared/Section';
import { Badge } from '@/components/ui/badge';
import { Heading } from '@/components/ui/heading';
import { FinalCTA, ServicePageTemplate, type ServicePageData } from '@/features/service/ServicePageTemplate';

export const metadata: Metadata = {
  title: 'Stand ve Deneyim Tasarımı – Fuar ve Etkinlik Tasarımı',
  description:
    'Uluslararası fuarlar ve kurumsal etkinlikler için stand tasarımı, marka deneyimi ve etkinlik iletişimi. Her temas noktasında güçlü bir izlenim bırakın.',
  alternates: { canonical: '/hizmetler/stand-deneyim-tasarimi' },
  openGraph: {
    title: 'Stand ve Deneyim Tasarımı | Purple İletişim',
    description:     'Fuar standları, lansmanlar ve marka deneyimleri için premium tasarım ve iletişim.',
    url: 'https://purple.ist/hizmetler/stand-deneyim-tasarimi',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Stand ve Deneyim Tasarımı | Purple' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stand ve Deneyim Tasarımı | Purple İletişim',
    description: 'Fuar standları, lansmanlar ve marka deneyimleri için premium tasarım ve iletişim.',
    images: ['/images/og-image.png'],
  },
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Stand ve Deneyim Tasarımı',
  provider: { '@type': 'Organization', '@id': 'https://purple.ist/#organization', name: 'Purple', legalName: 'PRP İletişim ve Reklam Hiz. Tic. Ltd. Şti.', url: 'https://purple.ist' },
  description: 'Uluslararası fuarlar ve kurumsal etkinlikler için stand tasarımı ve marka deneyimi.',
  areaServed: ['TR', 'Worldwide'],
  serviceType: 'Exhibition Stand & Brand Experience Design',
};

const data: ServicePageData = {
  hero: {
    badge: 'STAND & DENEYİM TASARIMI',
    title: 'Her Temas Noktasında Güçlü Bir İzlenim.',
    tagline: 'Bir fuar standı yalnızca fiziksel bir alan değildir; markanızın ziyaretçilerle kurduğu en yoğun ve en pahalı iletişim anıdır. Bu anı doğru tasarlamak kritiktir.',
    cta: 'Fuar Deneyiminizi Konuşalım',
  },
  about: {
    headline: 'Marka deneyimi neden yalnızca estetikle ilgili değildir?',
    body: 'Fuar ve etkinlik ortamlarında markaların genellikle yaptığı hata, tasarımı iletişim stratejisinden bağımsız ele almaktır. Görsel açıdan etkileyici bir stand, ziyaretçiyi çeker; ama doğru mesajla karşılaşmadığında bu ilgi somut bir iş sonucuna dönüşmez. Purple olarak her stand ve etkinlik tasarımına bir iletişim projesi olarak yaklaşıyoruz. Ziyaretçi akışından mesajlaşmaya, stand personeli eğitiminden dijital entegrasyona kadar her detayı stratejik bir bütünün parçası olarak tasarlıyoruz.',
  },
  approach: [
    {
      title: 'Fuar standı tasarımı ve anahtar teslim stand projeleri',
      description: 'Fuar standı tasarımı, yalnızca alan düzeni değil; markanın müşterilerle buluştuğu en güçlü iletişim alanıdır. Purple, tasarım ve üretim süreçlerini uyumlu şekilde yöneterek fuar standı projelerinde stratejik ve etkili çözümler sunar.',
    },
    {
      title: 'Stand tasarımı, üretim ve kurulum tek akışta yönetilir',
      description: 'Fuar standı deneyimi; konsept, tasarım, malzeme seçimi, üretim, kurulum ve saha yönetimini tek bir akışta gerektirir. Stand tasarımı, stand üretimi ve kurulumu birbirinden bağımsız düşünülemez. Bu süreçlerin her adımı birlikte planlanır ve yönetilir.',
    },
    {
      title: 'Projelendirme ve tasarım',
      description: 'Fuar hedefleri, ziyaretçi profili, marka anlatısı ve alan dinamikleri birlikte değerlendirilerek konsept ve mekân planlaması oluşturulur. Her ayrıntı, marka profilini ve satış hedefini destekleyecek şekilde tasarlanır.',
    },
    {
      title: 'Stand üretimi, lojistik ve saha koordinasyonu',
      description: 'Tasarımdan üretime, nakliyeden sahada uygulamaya kadar tüm süreç tek sorumlu ekiple yönetilir. Yurt içi ve yurt dışı fuar projelerinde lojistik, üretim takvimi ve saha koordinasyonu birlikte planlanır.',
    },
    {
      title: 'Kurulum ve anahtar teslim uygulama',
      description: 'Fuara kısa sürede hazır hale gelmek için kurulum, saha kontrolü ve anahtar teslim teslimat yönetimi titizlikle koordinasyonla gerçekleştirilir. Proje tamamlandıktan sonra standın operasyonel ve görsel performansı da izlenir.',
    },
  ],
  capabilities: [
    'Projelendirme ve Tasarım',
    'Stand Üretimi',
    'Lojistik ve Saha Koordinasyonu',
    'Kurulum ve Anahtar Teslim Uygulama',
    '3D Görselleştirme ve Maketi',
    'Fuar Stand Konsepti ve Tasarımı',
    'Yurt içi ve Yurt dışı Fuar Projeleri',
    'LED Ekran ve Dijital Entegrasyon',
    'Lansman Etkinliği Tasarımı',
    'Kurumsal Etkinlik Organizasyonu',
  ],
  whyPurple: [
    {
      title: 'Strateji ve Tasarım Bir Arada',
      description: 'Tasarımcılarımız ve stratejistlerimiz baştan itibaren birlikte çalışır. Bu, görsel etkinin her zaman stratejik bir amaca hizmet etmesini garantiler.',
    },
    {
      title: 'Uluslararası Fuar Deneyimi',
      description: 'DSEI, Eurosatory, IDEF ve onlarca yerel fuarda başarılı stand projeleri hayata geçirdik. Her fuarın kendine özgü beklentilerini ve dinamiklerini biliyoruz.',
    },
    {
      title: 'Uçtan Uca Proje Yönetimi',
      description: 'Konsept geliştirmeden kuruluma, etkinlik iletişiminden sonraki içerik üretimine kadar her adımı yönetiyoruz. Müşterimiz tek bir noktayla muhatap olur.',
    },
    {
      title: 'Tekrarlanabilir Sistem',
      description: 'Her fuar için sıfırdan başlamak yerine, önceki projelerden öğrendiklerimizi yeni projelere aktarıyoruz. Bu, hem kaliteyi artırır hem maliyetleri optimize eder.',
    },
  ],
};

const selectedStandWorks = [
  {
    title: 'Fuar Standı',
    label: 'Huğlu',
    image: '/images/projects/huglu/huglu-stand-saha.png',
    description: 'Fuar sahasında marka mesajını ve ziyaretçi akışını güçlü biçimde destekleyen stand tasarımı.',
  },
  {
    title: 'Stand Tasarımı',
    label: 'Nürnberg',
    image: '/images/projects/huglu/stand-nurnberg.png',
    description: 'Yabancı fuar ortamında marka farkını ortaya çıkaran düşük müdahaleli ama güçlü deneyim tasarımı.',
  },
  {
    title: 'Yapım Aşaması',
    label: 'IWA Huğlu',
    image: '/images/projects/huglu/huglu-iwa-yapim-asamasi.png',
    description: 'Standın üretim ve uygulama sürecini gösteren içerik; ekip çalışması ve mekân hazırlık aşamalarını vurgular.',
  },
  {
    title: 'Nürnberg Detay',
    label: 'IWA Nürnberg',
    image: '/images/projects/huglu/huglu-iwa-nurnberg-detay.png',
    description: 'İç mekân detayları ve ürün-stand etkileşimini güçlendiren kişisel düzenleme örneği.',
  },
  {
    title: 'Nürnberg Genel Görünüm',
    label: 'IWA Nürnberg',
    image: '/images/projects/huglu/huglu-iwa-nurnberg.png',
    description: 'Nürnberg fuar standının genel görünümü; marka anlatımını bütünsel biçimde taşıyan alan düzeni.',
  },
  {
    title: 'IDEF Stand',
    label: 'JAVDES',
    image: '/images/projects/huglu/huglu-javdes-idef.png',
    description: 'IDEF fuarında kullanılan stand yaklaşımı; ürün ve marka mesajını sade ve etkili şekilde sunar.',
  },
  {
    title: 'Sensor & Test Standı',
    label: 'Pavelsis',
    image: '/images/projects/huglu/huglu-pavelsis-sensor-test-nurnberg.png',
    description: 'Teknik ürün görünürlüğünü destekleyen fuar deneyimi; ürün, gösterim ve etkileşim alanlarını dengeler.',
  },
  {
    title: 'Prohunt Standı',
    label: 'Prohunt',
    image: '/images/projects/huglu/huglu-prohunt.png',
    description: 'Fuar standında ürün sunumu ve marka etki alanını yükselten düzenleme.',
  },
  {
    title: 'Saha Fuar Standı',
    label: 'Huğlu',
    image: '/images/projects/huglu/huglu-saha.png',
    description: 'Fuar alanında doğrudan müşteri ve ürün etkileşimini destekleyen, güçlü ve işlevsel bir stand deneyimi.',
  },
  {
    title: 'Saha Detay',
    label: 'Huğlu',
    image: '/images/projects/huglu/huglu-saha-detay.png',
    description: 'Saha standında detay katmanı ve ürün odaklı anlatımın güçlendirildiği çalışma.',
  },
  {
    title: 'Shot Show Standı',
    label: 'Shot Show ABD',
    image: '/images/projects/huglu/huglu-shotshow-abd.png',
    description: 'ABD fuar ortamında tanınan bir stand deneyimi; marka görünürlüğü ve alan akışı üzerine kurulu yaklaşım.',
  },
  {
    title: 'Derya Arms – Saha Fuarı Stand Tasarımı',
    label: 'Derya Arms',
    image: '/images/projects/derya-arms/derya-arms-saha-fuari-stand.png',
    description: 'Derya Arms için fuar sahasında tasarlanan stand deneyimi.',
  },
];

export default function StandDeneyimTasarimiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <ServicePageTemplate data={data} showFinalCTA={false} />

      <Section className="border-t border-white/10 bg-[#050505]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-8">
          <div className="max-w-2xl">
            <Badge variant="primary">SEÇİLMİŞ ÇALIŞMALAR</Badge>
            <Heading as="h2" level="h2" className="mt-5 text-balance">
              Seçilmiş Stand & Deneyim Çalışmaları
            </Heading>
            <p className="mt-4 text-base leading-7 text-zinc-400">
              Fuar standları, lansman alanları ve marka deneyimleri için tasarladığımız seçilmiş uygulamalar.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {selectedStandWorks.map((work) => {
              const isStandardizedCard = ['Fuar Standı', 'Stand Tasarımı', 'Yapım Aşaması'].includes(work.title);
              const isDeryaArmsCard = work.label === 'Derya Arms';

              return (
                <div
                  key={work.image}
                  className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0d0d0d] shadow-[0_12px_35px_rgba(0,0,0,0.24)]"
                >
                  <div className={`relative overflow-hidden bg-[#0f0f0f] ${isStandardizedCard ? 'aspect-[4/3]' : isDeryaArmsCard ? 'aspect-[4/5]' : ''}`}>
                    <AssetImage
                      src={work.image}
                      alt={work.title}
                      width={1200}
                      height={800}
                      quality={80}
                      unoptimized={isDeryaArmsCard}
                      className={`${isStandardizedCard ? 'h-full w-full object-cover' : isDeryaArmsCard ? 'h-full w-full object-contain' : 'w-full object-contain'} transition-transform duration-500 group-hover:scale-[1.02]`}
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">{work.label}</p>
                    <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-white">{work.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">{work.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      <Section className="border-t border-white/10 bg-[#050505]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-8">
          <div className="max-w-2xl">
            <Badge variant="primary">HUĞLU</Badge>
            <Heading as="h2" level="h2" className="mt-5 text-balance">
              Uçtan uca marka dönüşümü
            </Heading>
          </div>

          <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0d0d0d] shadow-[0_12px_35px_rgba(0,0,0,0.24)]">
            <div className="grid gap-0 md:grid-cols-[1.4fr_0.9fr]">
              <div className="relative">
                <AssetImage
                  src="/images/projects/huglu/website-home.png"
                  alt="Huğlu case study"
                  width={1200}
                  height={800}
                  quality={80}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">9 Yıldır İş Ortağımız</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white">Huğlu</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Stand Tasarımı', 'Fuar İletişimi', 'Kreatif Üretim'].map((service) => (
                    <span key={service} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] text-zinc-300">
                      {service}
                    </span>
                  ))}
                </div>
                <a
                  href="/case-studies/huglu"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
                >
                  Projeyi İncele
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <FinalCTA cta={data.hero.cta} />
    </>
  );
}
