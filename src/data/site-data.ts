export const SITE_URL = "https://torgayotomotiv.com";

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  imageAlt: string;
  details: string[];
  symptoms: string[];
  faq: ServiceFaqItem[];
  featured?: boolean;
  image?: string;
  icon:
    | "wrench"
    | "cpu"
    | "gear"
    | "engine"
    | "disc"
    | "tire"
    | "snowflake"
    | "sparkle";
}

export interface ReviewItem {
  author: string;
  meta: string;
  text: string;
  rating: number;
}

export interface GuideArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  intro: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
  updatedAt: string;
  relatedServiceIds: string[];
  points: string[];
  closing: string;
}

export const BUSINESS = {
  name: "Torgay Otomotiv",
  tagline: "Alanya Oto Tamir, Bakım ve Arıza Tespit Merkezi",
  phoneDisplay: "0540 445 06 07",
  phoneE164: "+905404450607",
  phoneHref: "tel:+905404450607",
  whatsappHref:
    "https://wa.me/905404450607?text=Merhaba%2C%20Torgay%20Otomotiv%20servis%20randevusu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
  email: "iletisim@torgayotomotiv.com",
  address: "Kestel Mah. Merines Cd. No:122 İç Kapı No: Z13, 07400 Alanya / Antalya",
  streetAddress: "Kestel Mah. Merines Cd. No:122 İç Kapı No: Z13",
  district: "Kestel",
  city: "Alanya",
  region: "Antalya",
  postalCode: "07400",
  country: "TR",
  geo: {
    latitude: 36.5271562,
    longitude: 32.0908482,
  },
  areaServed: [
    "Alanya",
    "Kestel",
    "Mahmutlar",
    "Oba",
    "Tosmur",
    "Cikcilli",
    "Antalya",
  ],
  shortAddress: "Kestel, Merines Cd. No:122/Z13 · Alanya",
  instagramHref: "https://www.instagram.com/torgayotomotiv/",
  mapsUrl:
    "https://www.google.com/maps/place/Torgay+Otomotiv/@36.5271562,32.0908482,17z/data=!3m1!4b1!4m6!3m5!1s0x14dc9b284c9c49f5:0xb63bf9fba34396b7!8m2!3d36.5271562!4d32.0908482!16s%2Fg%2F11yjg3lf6w",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=36.5271562,32.0908482&hl=tr&z=16&output=embed",
  rating: "5,0",
  ratingValue: 5.0,
  reviewCount: 18,
  hoursSummary: "Pzt – Cmt: 09:00 – 17:00",
  hours: [
    { day: "Pazartesi", time: "09:00 – 17:00", open: true },
    { day: "Salı", time: "09:00 – 17:00", open: true },
    { day: "Çarşamba", time: "09:00 – 17:00", open: true },
    { day: "Perşembe", time: "09:00 – 17:00", open: true },
    { day: "Cuma", time: "09:00 – 17:00", open: true },
    { day: "Cumartesi", time: "09:00 – 17:00", open: true },
    { day: "Pazar", time: "Kapalı", open: false },
  ],
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "periyodik-bakim",
    title: "Periyodik Bakım",
    shortLabel: "Periyodik bakım",
    description:
      "Tüm marka araçlar için üretici standartlarında motor yağı, filtre değişimi ve kapsamlı güvenlik kontrolü.",
    seoTitle: "Alanya Periyodik Araç Bakımı (Kestel)",
    seoDescription:
      "Alanya Kestel'de tüm marka araçlar için üretici standartlarında motor yağı, filtre değişimi ve 10.000 km periyodik bakım. Online randevu alın.",
    imageAlt: "Alanya Kestel Torgay Otomotiv periyodik araç bakımı ve yağ değişimi",
    details: [
      "Araç üreticisinin onayladığı viskozitede motor yağı ve yağ filtresi değişimi",
      "Hava filtresi, yakıt filtresi ve karbonlu polen filtresi yenileme",
      "Fren balata, disk, fren hidroliği ve antifriz derecesi ölçümleri",
      "Akü sağlık testi, şarj dinamosu kontrolü ve diyagnostik arıza taraması",
      "Alt takım, amortisör, rotil boşlukları ve lastik diş derinliği kontrolü",
    ],
    symptoms: [
      "Son bakımdan bu yana 10.000–15.000 km veya 1 yıl geçtiyse",
      "Gösterge panelinde servis / bakım ikaz lambası yanıyorsa",
      "Yakıt tüketiminde belirgin artış veya motor sesinde sertleşme varsa",
      "Uzun yol ya da yaz/kış mevsim geçişi öncesinde güvenli kontrol istiyorsanız",
    ],
    faq: [
      {
        question: "Periyodik bakım kaç kilometrede bir yapılmalıdır?",
        answer:
          "Kullanım koşullarına ve araç üreticisinin tavsiyesine bağlı olarak genellikle her 10.000–15.000 km'de veya yılda bir kez periyodik bakım yapılması önerilir.",
      },
      {
        question: "Bakım işlemi ne kadar sürer?",
        answer:
          "Standart periyodik bakım ve güvenlik kontrolleri genellikle 1 ile 2 saat arasında tamamlanır. Klimalı bekleme salonumuzda ikramlarımızla aracınızı bekleyebilirsiniz.",
      },
      {
        question: "Tüm marka araçlara periyodik bakım yapıyor musunuz?",
        answer:
          "Evet. Volkswagen, Renault, Fiat, Ford, Toyota, BMW, Mercedes-Benz, Audi, Hyundai ve diğer tüm binek ile hafif ticari marka araçlara üretici standartlarında bakım uyguluyoruz.",
      },
    ],
    featured: true,
    image: "/images/service-maintenance.jpg",
    icon: "wrench",
  },
  {
    id: "ariza-tespit",
    title: "Arıza Tespiti & Beyin Tamiri",
    shortLabel: "Arıza tespit / beyin tamiri",
    description:
      "Güncel diyagnostik cihazlarla nokta atışı arıza tespiti, elektronik kontrol ünitesi (ECU) onarımı ve kodlama.",
    seoTitle: "Alanya Arıza Tespiti & Araç Beyin (ECU) Tamiri",
    seoDescription:
      "Alanya Kestel'de bilgisayarlı OBD arıza tespiti, motor beyni (ECU) tamiri, sensör arızaları ve modül kodlama hizmetleri. Hemen servis randevusu alın.",
    imageAlt: "Alanya Torgay Otomotiv bilgisayarlı arıza tespiti ve ECU beyin tamiri",
    details: [
      "Güncel lisanslı diyagnostik cihazlarla tüm elektronik kontrol ünitelerinin taranması",
      "Motor kontrol ünitesi (ECU), ABS, airbag ve şanzıman beyni arıza analizi",
      "Canlı veri (live data) okuma ile sensör, enjektör ve turbo basınç kontrolleri",
      "Elektronik modül onarımı, adaptasyon, yazılım güncelleme ve kodlama",
      "Gereksiz parça değişimini önleyen şeffaf teknik raporlama",
    ],
    symptoms: [
      "Gösterge panelinde motor, ABS, ESP veya airbag arıza ışığı yanıyorsa",
      "Araç çekişten düşüyor, koruma moduna geçiyor veya düzensiz rölantide çalışıyorsa",
      "Marş basmasına rağmen araç geç çalışıyor veya elektrik kesintisi yaşıyorsa",
      "Önceki müdahalelere rağmen tekrarlayan elektronik hata kodları varsa",
    ],
    faq: [
      {
        question: "Bilgisayarlı arıza tespiti ne kadar sürer?",
        answer:
          "Standart diyagnostik tarama ve canlı veri incelemesi genellikle 30–45 dakika içinde tamamlanır ve bulunan tüm arıza kodları şeffaf biçimde size aktarılır.",
      },
      {
        question: "Motor beyni (ECU) değişmek zorunda mı, tamir edilebilir mi?",
        answer:
          "Birçok ECU ve elektronik kontrol ünitesi arızası, parça değişimine gerek kalmadan profesyonel onarım ve yeniden kodlama ile kalıcı olarak çözülebilir.",
      },
    ],
    featured: true,
    image: "/images/service-coding.jpg",
    icon: "cpu",
  },
  {
    id: "sanziman-adaptasyon",
    title: "Şanzıman Adaptasyonu",
    shortLabel: "Şanzıman adaptasyonu",
    description:
      "Otomatik ve yarı otomatik şanzımanlarda kalibrasyon ve sarsıntısız vites geçiş ayarı.",
    seoTitle: "Alanya Otomatik Şanzıman Adaptasyonu ve Kalibrasyon",
    seoDescription:
      "Alanya Kestel'de DSG, EDC, S-Tronic ve tüm otomatik şanzımanlar için bilgisayarlı adaptasyon, kavrama kalibrasyonu ve vuruntu giderme. Randevu alın.",
    imageAlt: "Alanya otomatik şanzıman adaptasyonu ve vites kalibrasyonu",
    details: [
      "Otomatik ve yarı otomatik şanzıman kontrol ünitesi (TCU) diyagnostik taraması",
      "Kavrama noktası ve vites geçiş basıncı bilgisayarlı adaptasyonu",
      "DSG, S-Tronic, EDC, EAT ve tam otomatik şanzıman yol testi kalibrasyonu",
      "Şanzıman yağı ve filtre durumu kontrolü, ısınma ve kaçak tespiti",
    ],
    symptoms: [
      "Vites geçişlerinde vuruntu, sarsıntı veya geç kavrama hissediliyorsa",
      "Kalkışta titreme veya dur-kalk trafikte kararsız vites değişimi oluyorsa",
      "Kavrama, volan veya mekatronik işlemi sonrasında kalibrasyon gerekiyorsa",
    ],
    faq: [
      {
        question: "Şanzıman adaptasyonu hangi araçlarda uygulanır?",
        answer:
          "DSG, S-Tronic, EDC, Powershift ve diğer çift kavramalı, robotize veya tam otomatik şanzıman sistemlerinde bilgisayarlı adaptasyon uygulanabilir.",
      },
      {
        question: "Adaptasyon vites vuruntusunu çözer mi?",
        answer:
          "Kavrama aşınmasından kaynaklı ayar kaymalarında adaptasyon vites geçişlerini belirgin şekilde yumuşatır. Mekanik arıza varsa diyagnostik testle önceden tespit edilir.",
      },
    ],
    image: "/images/service-transmission.jpg",
    icon: "gear",
  },
  {
    id: "motor-mekanik",
    title: "Motor Mekanik Bakım ve Onarım",
    shortLabel: "Motor mekanik bakım ve onarım",
    description:
      "Benzinli ve dizel araçlarda motor arıza tespiti, mekanik bakım ve onarım işlemleri.",
    seoTitle: "Alanya Motor Mekanik Bakım ve Onarım Servisi",
    seoDescription:
      "Alanya Kestel'de benzinli ve dizel araçlar için triger değişimi, soğutma sistemi, turbo, enjektör ve motor mekanik onarımı. Online servis randevusu alın.",
    imageAlt: "Alanya benzinli ve dizel motor mekanik bakım ve onarım atölyesi",
    details: [
      "Triger kayışı, triger zinciri, devirdaim ve V-kayışı set değişimleri",
      "Soğutma sistemi, radyatör, termostat ve hararet sorunlarının çözümü",
      "Yağ kaçağı, conta, silindir kapağı ve üst/alt motor mekanik onarımları",
      "Turbo, EGR, DPF ve yakıt enjeksiyon sistemi arıza tespiti ve bakımı",
    ],
    symptoms: [
      "Motordan anormal vuruntu, ıslık veya sürtünme sesi geliyorsa",
      "Hararet yükseliyor, su veya yağ eksiltmesi gözleniyorsa",
      "Egzozdan yoğun duman çıkışı veya belirgin performans kaybı varsa",
    ],
    faq: [
      {
        question: "Motor onarımına başlamadan önce fiyat bilgisi veriliyor mu?",
        answer:
          "Evet. Arıza tespiti tamamlandıktan sonra yapılacak tüm işlemler ve parça/işçilik detayı şeffaf şekilde paylaşılır, yalnızca onayınızla işleme başlanır.",
      },
      {
        question: "Hem benzinli hem dizel motorlara bakıyor musunuz?",
        answer:
          "Evet, benzinli, dizel ve hibrit araçların tüm mekanik motor bakım ve onarım işlemlerini gerçekleştiriyoruz.",
      },
    ],
    image: "/images/service-engine.jpg",
    icon: "engine",
  },
  {
    id: "fren-mekanik",
    title: "Fren & Mekanik Bakım",
    shortLabel: "Fren / mekanik bakım",
    description:
      "Balata, disk, hidrolik kontrolleri ile ön takım, süspansiyon ve yürüyen aksam onarımları.",
    seoTitle: "Alanya Fren, Ön Takım ve Süspansiyon Bakımı",
    seoDescription:
      "Alanya Kestel'de fren balata ve disk değişimi, fren hidroliği, amortisör, salıncak ve ön takım mekanik onarımı. Güvenli sürüş için randevu alın.",
    imageAlt: "Alanya fren balata disk değişimi ve ön takım mekanik bakım",
    details: [
      "Ön ve arka fren balatası, fren diski ve kampana değişimi",
      "Fren hidroliği nem/kaynama noktası ölçümü ve tam yenileme",
      "Amortisör, salıncak, rot başı, Z-rot ve burç değişimleri",
      "Direksiyon kutusu, aks körüğü ve yürüyen aksam ses tespiti",
    ],
    symptoms: [
      "Frene basıldığında ötme, titreme veya pedalda yumuşama hissediliyorsa",
      "Kasislerde ön veya arka takımdan tıkırtı, vuruntu sesi geliyorsa",
      "Araç düz yolda sağa veya sola çekiyorsa",
    ],
    faq: [
      {
        question: "Fren hidroliği ne sıklıkla değişmelidir?",
        answer:
          "Fren hidroliği zamanla nem çekerek kaynama noktasını kaybeder. Özellikle Alanya gibi sıcak ve rampa sürüşünün yoğun olduğu bölgelerde her 2 yılda bir yenilenmesi önerilir.",
      },
      {
        question: "Ön takım kontrolü ne kadar sürer?",
        answer:
          "Lift üzerinde yürüyen aksam ve fren kontrolü ortalama 20–30 dakika içinde tamamlanır ve değişmesi gereken parçalar size gösterilir.",
      },
    ],
    image: "/images/service-brakes.jpg",
    icon: "disc",
  },
  {
    id: "lastik-balans",
    title: "Lastik Değişimi & Balans",
    shortLabel: "Lastik değişimi / balans",
    description:
      "Mevsimlik lastik değişimi, hassas dijital balans ayarı ve güvenli yol tutuş kontrolü.",
    seoTitle: "Alanya Lastik Değişimi ve Dijital Balans Ayarı",
    seoDescription:
      "Alanya Kestel'de mevsimlik lastik değişimi, hassas dijital balans ayarı, supap ve yol tutuş kontrolü. Torgay Otomotiv'den hemen randevu alın.",
    imageAlt: "Alanya mevsimlik lastik değişimi ve dijital balans ayarı",
    details: [
      "Yazlık ve kışlık mevsimlik lastik sökme-takma işlemleri",
      "Hassas dijital balans ayarı ile yüksek hızda direksiyon titremesinin giderilmesi",
      "Lastik diş derinliği, yanak çatlağı ve eşit aşınma kontrolü",
      "Lastik basınç sensörü (TPMS) ve supap kontrolü",
    ],
    symptoms: [
      "80–120 km/s hız aralığında direksiyonda titreme hissediliyorsa",
      "Lastiklerde içten veya dıştan düzensiz aşınma oluştuysa",
      "Mevsim geçişlerinde veya çukur/kaldırım darbesi sonrasında balans bozulduysa",
    ],
    faq: [
      {
        question: "Balans ayarı ne zaman yaptırılmalıdır?",
        answer:
          "Her lastik değişiminde, her 10.000 km'de bir veya direksiyonda hızla artan titreşim hissedildiğinde balans ayarı yapılmalıdır.",
      },
      {
        question: "Lastik değişimi ve balans işlemi ne kadar sürer?",
        answer:
          "Dört lastiğin sökme-takma ve dijital balans ayarı genellikle 30–45 dakika içinde tamamlanır.",
      },
    ],
    image: "/images/service-tires.jpg",
    icon: "tire",
  },
  {
    id: "klima-bakim",
    title: "Klima Bakımı",
    shortLabel: "Klima bakımı",
    description:
      "Klima gazı dolumu, kaçak kontrolü, polen filtresi değişimi ve verimli soğutma bakımı.",
    seoTitle: "Alanya Oto Klima Gazı Dolumu ve Bakım Servisi",
    seoDescription:
      "Alanya Kestel'de oto klima gazı dolumu, klima kaçak testi, kompresör kontrolü ve polen filtresi değişimi. Yaz sıcağı öncesi online randevu alın.",
    imageAlt: "Alanya oto klima gazı dolumu, kaçak testi ve klima bakımı",
    details: [
      "Cihazla vakumlama, eski gazın geri kazanımı ve gramajında klima gazı dolumu",
      "Klima tesisatı basınç ve kaçak testi, kompresör yağ takviyesi",
      "Karbonlu polen filtresi değişimi ve hava kanalı verimlilik kontrolü",
      "Soğutma sıcaklığı (menfez çıkış derecesi) performans ölçümü",
    ],
    symptoms: [
      "Klima soğuk üflemiyor veya geç soğutuyorsa",
      "Klima açıldığında kabine rutubet veya kötü koku geliyorsa",
      "Klima kompresörü sık devreye girip çıkıyorsa ya da ses yapıyorsa",
    ],
    faq: [
      {
        question: "Araç klima gazı ne sıklıkla kontrol edilmelidir?",
        answer:
          "Alanya gibi yaz aylarının uzun ve sıcak geçtiği bölgelerde her yaz sezonu öncesinde klima basınç kontrolü ve polen filtresi değişimi önerilir.",
      },
      {
        question: "Klima gazı neden eksilir?",
        answer:
          "Yıllık doğal mikro kayıpların yanı sıra conta, kondenser veya boru bağlantılarındaki kaçaklar gaz eksilmesine neden olur. Dolum öncesi mutlaka kaçak kontrolü yapıyoruz.",
      },
    ],
    image: "/images/service-ac.jpg",
    icon: "snowflake",
  },
  {
    id: "pasta-cila-boya",
    title: "Pasta Cila & Oto Boya",
    shortLabel: "Pasta cila / oto boya",
    description:
      "Yüzey çizik giderme, parlaklık yenileme ve titiz işçilikle lokal veya tam oto boya uygulamaları.",
    seoTitle: "Alanya Pasta Cila, Çizik Giderme ve Oto Boya",
    seoDescription:
      "Alanya Kestel'de güneş yanığı, kılcal çizik giderme, pasta cila boya koruma ve lokal/tam oto boya uygulamaları. Torgay Otomotiv'den randevu alın.",
    imageAlt: "Alanya pasta cila, çizik giderme ve oto boya uygulaması",
    details: [
      "Çok aşamalı pasta cila ile kılcal çizik, hologram ve matlaşma giderme",
      "Akdeniz güneşine karşı boya parlaklığı yenileme ve yüzey koruma",
      "Renk kodu uyumlu lokal parça boyama ve tam oto boya uygulamaları",
      "Tampon, kapı ve çamurluk sürtmelerinde temiz kaporta-boya işçiliği",
    ],
    symptoms: [
      "Boya yüzeyinde güneş kaynaklı matlaşma, kılcal çizik veya harelenme varsa",
      "Park sürtmesi veya taş izleri nedeniyle lokal boya gerekiyorsa",
      "Aracınızın ikinci el değerini ve görünümünü yenilemek istiyorsanız",
    ],
    faq: [
      {
        question: "Pasta cila işlemi boyaya zarar verir mi?",
        answer:
          "Doğru ped, kaliteli bileşik ve boya kalınlığına uygun devirde yapılan profesyonel pasta cila işlemi vernik tabakasını koruyarak parlaklığı geri kazandırır.",
      },
      {
        question: "Lokal boya ton farkı olmadan yapılabilir mi?",
        answer:
          "Araç boya koduna göre özel renk eşleştirme ve geçiş tekniği kullanılarak ton farkı oluşmadan temiz sonuç elde edilir.",
      },
    ],
    image: "/images/service-detailing.jpg",
    icon: "sparkle",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.id === slug);
}

export const FORM_SERVICE_OPTIONS = [
  ...SERVICES.map((s) => ({ id: s.id, label: s.shortLabel })),
  { id: "bilmiyorum", label: "Ne olduğunu bilmiyorum" },
];

export const VEHICLE_MODELS_BY_BRAND: Record<string, string[]> = {
  Volkswagen: [
    "Golf",
    "Passat",
    "Polo",
    "Tiguan",
    "T-Roc",
    "T-Cross",
    "Taigo",
    "Jetta",
    "Caddy",
    "Transporter",
    "Arteon",
    "Touareg",
    "Amarok",
    "ID.4",
  ],
  Renault: [
    "Clio",
    "Megane",
    "Taliant",
    "Captur",
    "Austral",
    "Kadjar",
    "Symbol",
    "Fluence",
    "Kangoo",
    "Trafic",
    "Master",
    "Zoe",
  ],
  Fiat: [
    "Egea Sedan",
    "Egea Cross",
    "Egea Hatchback",
    "Doblo",
    "Fiorino",
    "Linea",
    "500",
    "500X",
    "Panda",
    "Punto",
    "Ducato",
  ],
  Ford: [
    "Focus",
    "Fiesta",
    "Puma",
    "Kuga",
    "Courier",
    "Connect",
    "Custom",
    "Transit",
    "Mondeo",
    "Ranger",
  ],
  Toyota: [
    "Corolla",
    "Corolla Cross",
    "C-HR",
    "Yaris",
    "Yaris Cross",
    "RAV4",
    "Auris",
    "Hilux",
    "Camry",
    "Proace City",
  ],
  Hyundai: [
    "i20",
    "i10",
    "i30",
    "Bayon",
    "Tucson",
    "Kona",
    "Elantra",
    "Accent Blue",
    "Santa Fe",
    "IONIQ 5",
    "IONIQ 6",
  ],
  BMW: [
    "1 Serisi",
    "2 Serisi",
    "3 Serisi",
    "4 Serisi",
    "5 Serisi",
    "7 Serisi",
    "X1",
    "X2",
    "X3",
    "X4",
    "X5",
    "X6",
    "iX1",
    "i4",
  ],
  "Mercedes-Benz": [
    "A Serisi",
    "B Serisi",
    "C Serisi",
    "CLA",
    "E Serisi",
    "S Serisi",
    "GLA",
    "GLB",
    "GLC",
    "GLE",
    "Vito",
    "Sprinter",
    "EQA",
    "EQB",
  ],
  Audi: [
    "A1",
    "A3",
    "A4",
    "A5",
    "A6",
    "A7",
    "A8",
    "Q2",
    "Q3",
    "Q5",
    "Q7",
    "Q8",
  ],
  Opel: [
    "Corsa",
    "Astra",
    "Mokka",
    "Crossland",
    "Grandland",
    "Insignia",
    "Combo",
    "Vivaro",
  ],
  Peugeot: [
    "208",
    "308",
    "408",
    "508",
    "2008",
    "3008",
    "5008",
    "Rifter",
    "Partner",
    "Boxer",
  ],
  Honda: ["Civic", "City", "Jazz", "HR-V", "ZR-V", "CR-V", "Accord"],
  Skoda: [
    "Octavia",
    "Superb",
    "Fabia",
    "Scala",
    "Kamiq",
    "Karoq",
    "Kodiaq",
  ],
  Seat: ["Leon", "Ibiza", "Arona", "Ateca", "Tarraco"],
  Cupra: ["Formentor", "Leon", "Born", "Ateca"],
  Dacia: ["Duster", "Sandero", "Sandero Stepway", "Jogger", "Lodgy", "Dokker", "Spring"],
  Volvo: ["XC40", "XC60", "XC90", "S60", "S90", "V40", "EX30"],
  Nissan: ["Qashqai", "Juke", "X-Trail", "Micra", "Navara"],
  Kia: ["Sportage", "Stonic", "Ceed", "XCeed", "Picanto", "Rio", "Cerato", "Sorento", "Niro", "EV6"],
  Citroën: ["C3", "C3 Aircross", "C4", "C4 X", "C5 Aircross", "C-Elysée", "Berlingo"],
  Togg: ["T10X", "T10F"],
  Chery: ["Omoda 5", "Tiggo 7 Pro", "Tiggo 8 Pro"],
  BYD: ["Atto 3", "Seal U", "Dolphin", "Han", "Seal"],
  MG: ["ZS", "HS", "MG4"],
  Tesla: ["Model Y", "Model 3", "Model S", "Model X"],
  MINI: ["Cooper", "Countryman", "Clubman", "Aceman"],
  "Land Rover": [
    "Range Rover",
    "Range Rover Sport",
    "Range Rover Velar",
    "Range Rover Evoque",
    "Discovery",
    "Discovery Sport",
    "Defender",
  ],
  Jeep: ["Renegade", "Compass", "Avenger", "Wrangler", "Grand Cherokee"],
  Suzuki: ["Swift", "Vitara", "S-Cross", "Jimny"],
  Mazda: ["Mazda 3", "CX-3", "CX-30", "CX-5", "MX-5"],
  Porsche: ["Macan", "Cayenne", "Panamera", "Taycan", "911"],
};

export const VEHICLE_BRANDS = [
  ...Object.keys(VEHICLE_MODELS_BY_BRAND).sort((a, b) =>
    a.localeCompare(b, "tr")
  ),
  "Diğer marka",
];

export const TIME_SLOTS = [
  "Fark etmez",
  "09:00 – 11:00",
  "11:00 – 13:00",
  "13:00 – 15:00",
  "15:00 – 17:00",
];

export const REVIEWS: ReviewItem[] = [
  {
    author: "Orhan Güler",
    meta: "Google Yerel Rehber · 5/5",
    text: "Sorunu net şekilde anlattılar, gereksiz işlem önermediler. İşçilik temiz, teslim süresi söyledikleri gibiydi. Hem iletişim hem sonuç çok iyiydi.",
    rating: 5,
  },
  {
    author: "Mustafa Bora",
    meta: "Google Müşteri Yorumu · 5/5",
    text: "İhtiyaçları doğru analiz eden, çözüm önerileri sunan, teknik olarak yetkin ve müşteri memnuniyetini ön planda tutan profesyonel bir servis hizmeti.",
    rating: 5,
  },
  {
    author: "Mehmet Albayrak",
    meta: "Google Müşteri Yorumu · 5/5",
    text: "Araç bakımında sorun yaşamak istemiyorsanız rahatlıkla gidebileceğiniz adres. Sağlanan sıcak ortam artı yönü, kısacası güvenin adresi Torgay Otomotiv.",
    rating: 5,
  },
  {
    author: "Muammer Temel",
    meta: "Google Müşteri Yorumu · 5/5",
    text: "Arabasına değer verenler için arkasına bakmadan emanet edebileceği güvenilir nokta. Güler yüz, güven, tecrübe ve hız için teşekkürler.",
    rating: 5,
  },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: "periyodik-bakim-rehberi",
    category: "Periyodik Bakım",
    readTime: "3 dk okuma",
    title: "Periyodik Bakım Ne Zaman Yapılmalı? 10.000 km Kontrol Listesi",
    seoTitle: "Periyodik Bakım Ne Zaman Yapılmalı? 10.000 km Rehberi",
    seoDescription:
      "10.000 km periyodik araç bakımında hangi parçalar değişir? Motor yağı, filtreler ve fren hidroliği kontrol listesi — Torgay Otomotiv Alanya.",
    excerpt:
      "Motor yağı, filtreler ve fren hidroliğinde gecikmenin motora maliyeti ile standart bakımda kontrol edilmesi gereken kritik noktalar.",
    intro:
      "Düzenli periyodik bakım, motorun iç aşınmasını önlemenin ve beklenmedik yüksek onarım maliyetlerinden kaçınmanın en etkili yoludur. Özellikle Alanya'nın sıcak yaz koşulları ve kısa mesafe şehir içi sürüşleri motor yağının viskozitesini daha hızlı yıpratır.",
    image: "/images/service-maintenance.jpg",
    imageAlt: "10.000 km periyodik araç bakımı motor yağı ve filtre kontrolü",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-29",
    relatedServiceIds: ["periyodik-bakim", "fren-mekanik", "motor-mekanik"],
    points: [
      "Motor yağı ve yağ filtresi, aracın kullanım koşullarına göre her 10.000–15.000 km’de veya yılda bir kez mutlaka yenilenmelidir.",
      "Hava ve polen filtreleri tıkanmaya başladığında yakıt tüketimi artar, çekiş düşer ve kabin içi hava kalitesi bozulur.",
      "Her periyodik bakımda fren balata kalınlığı, disk yüzeyi, akü voltajı ve alt takım boşlukları gözle ve cihazla kontrol edilmelidir.",
      "Üretici onaylı doğru viskozitede yağ kullanımı, özellikle turbo beslemeli ve dizel motorların ömrünü doğrudan uzatır.",
    ],
    closing:
      "Aracınızın bakım kilometresi yaklaştıysa servis kaydınızı birkaç saniyede oluşturabilirsiniz.",
  },
  {
    id: "sanziman-adaptasyonu",
    category: "Şanzıman & Mekanik",
    readTime: "3 dk okuma",
    title: "Otomatik Şanzımanda Vuruntu ve Adaptasyon Neden Önemlidir?",
    seoTitle: "Otomatik Şanzımanda Vuruntu ve Adaptasyon Rehberi",
    seoDescription:
      "Otomatik ve yarı otomatik şanzımanda vites vuruntusu neden olur? Bilgisayarlı şanzıman adaptasyonu ne işe yarar? Alanya Torgay Otomotiv rehberi.",
    excerpt:
      "Vites geçişlerinde hissedilen sarsıntı, gecikme veya kararsız geçişlerin arkasındaki temel sebepler ve doğru kalibrasyon süreci.",
    intro:
      "Otomatik ve çift kavramalı şanzımanlar zamanla sürüş alışkanlıklarına ve kavrama aşınmasına göre kalibrasyon toleransından uzaklaşabilir. Erken dönemde yapılan diyagnostik kontrol ve şanzıman adaptasyonu, konforu geri kazandırırken mekatronik sistemin ömrünü korur.",
    image: "/images/service-transmission.jpg",
    imageAlt: "Otomatik şanzıman adaptasyonu ve vites geçiş kalibrasyonu",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-29",
    relatedServiceIds: ["sanziman-adaptasyon", "ariza-tespit", "motor-mekanik"],
    points: [
      "Şehir içi dur-kalk trafikte kavrama aşındıkça şanzıman kontrol ünitesinin kavrama noktaları zamanla kayabilir.",
      "Bilgisayarlı şanzıman adaptasyonu, kavrama basıncını ve vites geçiş zamanlamasını fabrika toleranslarına yeniden hizalar.",
      "Şanzıman yağı ve filtre değişimi ihmal edildiğinde mekatronik valf gövdesinde basınç kaybı ve ısınma sorunları başlar.",
      "Erken aşamada yapılan diyagnostik tespit ve adaptasyon, yüksek maliyetli şanzıman revizyonlarının önüne geçer.",
    ],
    closing:
      "Vites geçişlerinde sertleşme veya kararsızlık hissediyorsanız aracınızı diyagnostik kontrole getirebilirsiniz.",
  },
  {
    id: "alanya-sicaginda-klima-fren",
    category: "Mevsimsel Bakım",
    readTime: "2 dk okuma",
    title: "Akdeniz Sıcağında Araç Kliması ve Fren Sistemi Nasıl Korunur?",
    seoTitle: "Alanya Sıcağında Araç Kliması ve Fren Bakım Rehberi",
    seoDescription:
      "Alanya'nın yüksek sıcaklık ve nem koşullarında araç kliması nasıl korunur, fren hidroliği neden kritik önem taşır? Pratik mevsimsel bakım rehberi.",
    excerpt:
      "Yüksek sıcaklık ve nemli sahil koşullarında klima performansını yüksek tutmanın ve fren güvenliğini korumanın pratik yolları.",
    intro:
      "Alanya'da yaz aylarında 40 dereceyi aşan asfalt sıcaklıkları ve yoğun nem, hem klima kompresörü hem de fren hidroliği üzerinde ciddi termal yük oluşturur. Sezon öncesi kısa bir mevsimsel kontrol, sürüş güvenliğini ve kabin konforunu doğrudan artırır.",
    image: "/images/service-ac.jpg",
    imageAlt: "Alanya yaz sıcağında araç klima bakımı ve fren kontrolü",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-29",
    relatedServiceIds: ["klima-bakim", "fren-mekanik", "periyodik-bakim"],
    points: [
      "Klima gazı eksildiğinde kompresör daha uzun süre ve yüksek yükte çalışır; bu da hem yakıtı artırır hem kompresör ömrünü kısaltır.",
      "Karbonlu polen filtresi yaz öncesi yenilendiğinde hem soğutma debisi artar hem de araç içi kötü koku oluşumu engellenir.",
      "Yüksek sıcaklık ve rampa inişlerinde eskiyen fren hidroliği kaynama noktasını kaybeder; fren pedalında yumuşama oluşabilir.",
      "Yaz sezonu öncesinde klima kaçak testi, soğutma suyu antifriz ölçümü ve fren disk kontrolü tek seferde tamamlanabilir.",
    ],
    closing:
      "Alanya sıcağında konforlu ve güvenli sürüş için kısa bir mevsimsel kontrol randevusu alabilirsiniz.",
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((article) => article.id === slug);
}

