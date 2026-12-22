export type FAQLink = {
  label: string;
  href: string;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
  links?: FAQLink[];
};

export type FAQCategory = {
  title: string;
  items: FAQItem[];
};

export const faqCategories: FAQCategory[] = [
  {
    title: 'Purple ve Hizmetleri',
    items: [
      {
        id: 'q1',
        question: 'Purple hangi hizmetleri sunuyor?',
        answer:
          'Purple; marka stratejisi, kurumsal iletişim, PR ve medya ilişkileri, dijital pazarlama, yaratıcı tasarım, video ve içerik üretimi, fuar ve etkinlik iletişimi ile CEO iletişimi alanlarında hizmet sunan entegre bir iletişim ajansıdır. Geleneksel iletişim yöntemlerini dijital teknolojiler ve yapay zekâ destekli çözümlerle bir araya getirerek markaların görünürlüğünü ve iletişim gücünü artırmayı hedefler.',
        links: [
          { label: 'Hizmetlerimizi keşfedin', href: '/hizmetler' },
          { label: 'PR hizmetleri', href: '/pr' },
          { label: 'Dijital büyüme', href: '/hizmetler/dijital-buyume' },
        ],
      },
      {
        id: 'q2',
        question: 'Purple reklam ajansı mı, PR ajansı mı, yoksa entegre iletişim ajansı mı?',
        answer:
          'Purple, reklam ve PR hizmetlerini dijital pazarlama, marka stratejisi ve yaratıcı iletişimle birleştiren entegre bir iletişim ajansıdır. Markaların yalnızca reklam kampanyalarını değil; itibarını, medya görünürlüğünü, dijital varlığını ve hedef kitleleriyle kurduğu iletişimi bütünsel bir yaklaşımla yönetir.',
        links: [
          { label: 'Kurumsal iletişim ve PR', href: '/hizmetler/kurumsal-iletisim' },
          { label: 'Marka stratejisi', href: '/hizmetler/marka-stratejisi' },
        ],
      },
      {
        id: 'q3',
        question: 'Purple hangi sektörlerle ve şirketlerle çalışıyor?',
        answer:
          'Purple; savunma sanayi, sanayi, teknoloji, lojistik, perakende, hizmet ve gayrimenkul başta olmak üzere farklı sektörlerde faaliyet gösteren markalarla çalışır. Özellikle kurumsal iletişim ihtiyaçları, marka görünürlüğü ve stratejik iletişim süreçleri bulunan orta ve büyük ölçekli şirketlere yönelik çözümler geliştirir.',
        links: [{ label: 'Savunma sanayi iletişimi', href: '/hizmetler/savunma-sanayi-iletisimi' }],
      },
      {
        id: 'q4',
        question: 'Purple ile çalışmaya nasıl başlanır?',
        answer:
          'İş birliği süreci markanın ihtiyaçlarının ve mevcut iletişim çalışmalarının değerlendirilmesiyle başlar. Hedefler, öncelikler ve ihtiyaç duyulan hizmetler belirlendikten sonra markaya özel bir iletişim stratejisi ve çalışma kapsamı oluşturulur. Projenin kapsamına göre tek seferlik veya uzun dönemli iş birlikleri planlanabilir.',
        links: [{ label: 'Projenizi anlatın', href: '/contact' }],
      },
    ],
  },
  {
    title: 'PR ve Kurumsal İletişim',
    items: [
      {
        id: 'q5',
        question: 'PR ajansı ne yapar ve şirketlere nasıl katkı sağlar?',
        answer:
          'PR ajansı, markaların kamuoyu, medya, müşteriler ve diğer paydaşlarıyla kurduğu iletişimi yönetir. Basın ilişkileri, medya görünürlüğü, haber ve röportaj çalışmaları, itibar yönetimi ve stratejik iletişim faaliyetleri yürütür. Doğru iletişim stratejisi, markanın güvenilirliğini ve bilinirliğini destekler.',
        links: [{ label: 'PR ve medya ilişkileri', href: '/pr' }],
      },
      {
        id: 'q6',
        question: 'Kurumsal iletişim ajansı hangi hizmetleri sunar?',
        answer:
          'Kurumsal iletişim ajansı; marka itibarı, paydaş iletişimi, medya ilişkileri, kriz iletişimi, kurum içi iletişim ve lider iletişimi gibi alanlarda strateji geliştirir. Amaç, şirketin tüm iletişim kanallarında tutarlı bir kurumsal kimlik ve güvenilir bir iletişim dili oluşturmasını sağlamaktır.',
        links: [{ label: 'Kurumsal iletişim hizmeti', href: '/hizmetler/kurumsal-iletisim' }],
      },
      {
        id: 'q7',
        question: 'Medya ilişkileri ve basın görünürlüğü nasıl yönetilir?',
        answer:
          'Medya ilişkileri, markanın haber değeri taşıyan faaliyetlerinin doğru yayınlara ve gazetecilere ulaştırılmasıyla yönetilir. Basın bültenleri, röportajlar, özel haberler ve medya buluşmaları bu sürecin parçalarıdır. Çalışmalar, markanın hedef kitlesine ve iletişim önceliklerine uygun yayınlar dikkate alınarak planlanır.',
        links: [{ label: 'PR hizmetlerini inceleyin', href: '/pr' }],
      },
      {
        id: 'q8',
        question: 'CEO iletişimi ve LinkedIn yönetimi hizmetiniz neleri kapsar?',
        answer:
          'CEO iletişimi; üst düzey yöneticilerin sektördeki uzmanlığını, liderlik yaklaşımını ve görüşlerini görünür kılmayı amaçlar. Medya röportajları, özel haberler, konuşmacı çalışmaları ve LinkedIn içerik stratejisi bu hizmetin kapsamındadır. Hedef, yöneticinin kişisel marka değerini ve şirketin kurumsal itibarını birlikte güçlendirmektir.',
        links: [{ label: 'CEO ve LinkedIn iletişimi', href: '/hizmetler/ceo-iletisimi' }],
      },
    ],
  },
  {
    title: 'Reklam, Dijital Pazarlama ve Marka Stratejisi',
    items: [
      {
        id: 'q9',
        question: 'Reklam ajansı ile iletişim ajansı arasındaki fark nedir?',
        answer:
          'Reklam ajansları ağırlıklı olarak markaların ürün ve hizmetlerini tanıtmaya, kampanya oluşturmaya ve satış hedeflerine yönelik iletişim çalışmalarına odaklanır. İletişim ajansları ise reklamın yanı sıra PR, medya ilişkileri, kurumsal itibar, lider iletişimi ve marka algısı gibi daha geniş bir alanı kapsar. Purple, bu disiplinleri entegre bir yaklaşımla ele alır.',
      },
      {
        id: 'q10',
        question: 'Dijital pazarlama ve SEO hizmetleri sunuyor musunuz?',
        answer:
          'Evet. Purple; dijital pazarlama stratejisi, arama motoru optimizasyonu (SEO), içerik stratejisi, dijital reklam ve performans odaklı iletişim alanlarında hizmet sunar. Amaç, markaların dijital kanallardaki görünürlüğünü artırmak, doğru hedef kitlelere ulaşmasını sağlamak ve dijital iletişim yatırımlarının verimliliğini geliştirmektir.',
        links: [{ label: 'Dijital büyüme hizmeti', href: '/hizmetler/dijital-buyume' }],
      },
      {
        id: 'q11',
        question: 'Marka stratejisi ve marka konumlandırma çalışması nasıl ilerler?',
        answer:
          'Marka stratejisi çalışması; markanın mevcut konumunun, hedef kitlesinin, rekabet ortamının ve farklılaşma noktalarının analiz edilmesiyle başlar. Ardından marka konumlandırması, değer önerisi, iletişim mesajları ve marka dili oluşturulur. Böylece markanın tüm iletişim kanallarında tutarlı ve ayırt edilebilir bir kimlik oluşturması hedeflenir.',
        links: [{ label: 'Marka stratejisi hizmeti', href: '/hizmetler/marka-stratejisi' }],
      },
    ],
  },
  {
    title: 'Fuar ve Stand Tasarımı',
    items: [
      {
        id: 'q12',
        question: 'Fuar standı tasarımı ve stand yapımı hizmetiniz var mı?',
        answer:
          'Evet. Purple, markaların fuar ve etkinliklerdeki fiziksel deneyimini tasarlayan ve yöneten çözümler sunar. Stand konsepti, yaratıcı tasarım, üretim koordinasyonu, lojistik ve uygulama süreçlerini proje kapsamına göre bir araya getirir. Amaç, markanın fuardaki kimliğini ve ürün deneyimini etkili biçimde yansıtan alanlar oluşturmaktır.',
        links: [{ label: 'Stand ve deneyim tasarımı', href: '/hizmetler/stand-deneyim-tasarimi' }],
      },
      {
        id: 'q13',
        question: 'Yurt dışında fuar standı tasarımı ve anahtar teslim uygulama yapıyor musunuz?',
        answer:
          'Evet. Purple, uluslararası fuarlar için stand tasarımı ve uygulama süreçlerini koordine eder. Projenin gerçekleştirileceği ülkedeki üretim ve uygulama ekipleriyle çalışarak tasarım, üretim, lojistik, kurulum ve saha koordinasyonunu yönetir. Böylece markaların farklı ülkelerdeki fuarlarda bütünlüklü bir marka deneyimi sunmasına destek olur.',
        links: [{ label: 'Uluslararası stand deneyimi', href: '/hizmetler/stand-deneyim-tasarimi' }],
      },
    ],
  },
  {
    title: 'AI, GEO ve Dijital Görünürlük',
    items: [
      {
        id: 'q14',
        question: 'Yapay zekâyı (AI) iletişim, PR, dijital pazarlama ve reklam çalışmalarınızda hangi alanlarda kullanıyorsunuz?',
        answer:
          'Purple, yapay zekâyı araştırma, strateji geliştirme, içerik üretimi, görsel ve video prodüksiyonu, veri analizi ve dijital pazarlama süreçlerinde kullanır. AI destekli araçlarla üretim süreçlerini hızlandırırken yaratıcı yaklaşımı ve insan kontrolünü korur. Yapay zekâyı yalnızca içerik üretim aracı olarak değil, markaların iletişim süreçlerini geliştiren stratejik bir teknoloji olarak değerlendirir.',
        links: [{ label: 'Dijital büyüme hizmeti', href: '/hizmetler/dijital-buyume' }],
      },
      {
        id: 'q15',
        question: 'PR çalışmaları markaların ChatGPT, Gemini ve Perplexity gibi yapay zekâ platformlarındaki görünürlüğünü etkiler mi?',
        answer:
          'Evet, doğru planlanan PR çalışmaları yapay zekâ platformlarındaki marka görünürlüğünü destekleyebilir. Güvenilir yayınlarda yer alan haberler, röportajlar, uzman görüşleri ve tutarlı marka bilgileri, markanın dijital ortamda daha güçlü bir bilgi kaynağı oluşturmasına katkı sağlar. Ancak PR çalışmaları tek başına yapay zekâ yanıtlarında görünmeyi garanti etmez. Teknik SEO, içerik kalitesi ve dijital otoriteyle birlikte değerlendirilmelidir.',
        links: [{ label: 'PR hizmetleri', href: '/pr' }],
      },
      {
        id: 'q16',
        question: 'GEO (Generative Engine Optimization) nedir ve markaların yapay zekâ yanıtlarında görünür olması için neler yapılmalıdır?',
        answer:
          'GEO, markaların ChatGPT, Gemini ve Perplexity gibi üretken yapay zekâ platformlarının oluşturduğu yanıtlarda daha görünür ve doğru temsil edilmesini hedefleyen optimizasyon çalışmalarını ifade eder. Bunun için güvenilir kaynaklarda marka hakkında içerik oluşturmak, web sitesinde açık ve tutarlı bilgiler sunmak, uzmanlık içeren içerikler yayımlamak ve teknik SEO altyapısını güçlendirmek gerekir. Purple, GEO yaklaşımını PR, içerik stratejisi ve SEO çalışmalarıyla birlikte ele alır.',
        links: [{ label: 'GEO perspektifimizi okuyun', href: '/perspektif/pr-yapay-zeka-gorunurlugu-geo' }],
      },
    ],
  },
  {
    title: 'Proje ve İş Birliği',
    items: [
      {
        id: 'q17',
        question: 'Ajans hizmetlerinizin fiyatlandırması nasıl belirleniyor?',
        answer:
          'Hizmet fiyatları; projenin kapsamına, hedeflerine, ihtiyaç duyulan uzmanlık alanlarına, üretim gereksinimlerine ve çalışma süresine göre belirlenir. Tek seferlik projeler ve uzun dönemli iletişim iş birlikleri için farklı bütçe modelleri oluşturulur. Her marka için ihtiyaçlara ve hedeflere uygun bir teklif hazırlanır.',
        links: [{ label: 'Büyüme planını inceleyin', href: '/buyume-plani' }],
      },
      {
        id: 'q18',
        question: 'Bir proje için teklif almak istediğimizde hangi bilgileri paylaşmalıyız?',
        answer:
          'Teklif sürecinin doğru planlanabilmesi için şirketiniz, faaliyet gösterdiğiniz sektör, ihtiyaç duyduğunuz hizmetler, proje hedefleri ve öngördüğünüz zaman planı hakkında bilgi paylaşmanız yeterlidir. Mevcut iletişim çalışmalarınız ve varsa bütçe aralığınız da teklifin daha doğru hazırlanmasına yardımcı olur.',
        links: [{ label: 'Projenizi anlatın', href: '/contact' }],
      },
    ],
  },
];

export const faqItems = faqCategories.flatMap((category) => category.items);
