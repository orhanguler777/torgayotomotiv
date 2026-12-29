export interface ServiceItem {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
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
  excerpt: string;
  image: string;
  points: string[];
  closing: string;
}

export const BUSINESS = {
  name: "Torgay Otomotiv",
  tagline: "Alanya Oto Tamir, Bakım ve Arıza Tespit Merkezi",
  phoneDisplay: "0540 445 06 07",
  phoneHref: "tel:+905404450607",
  whatsappHref:
    "https://wa.me/905404450607?text=Merhaba%2C%20Torgay%20Otomotiv%20servis%20randevusu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
  email: "iletisim@torgayotomotiv.com",
  address: "Kestel Mah. Merines Cd. No:122 İç Kapı No: Z13, 07400 Alanya / Antalya",
  shortAddress: "Kestel, Merines Cd. No:122/Z13 · Alanya",
  instagramHref: "https://www.instagram.com/torgayotomotiv/",
  mapsUrl:
    "https://www.google.com/maps/place/Torgay+Otomotiv/@36.5271562,32.0908482,17z/data=!3m1!4b1!4m6!3m5!1s0x14dc9b284c9c49f5:0xb63bf9fba34396b7!8m2!3d36.5271562!4d32.0908482!16s%2Fg%2F11yjg3lf6w",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=36.5271562,32.0908482&hl=tr&z=16&output=embed",
  rating: "5,0",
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
    featured: true,
    image: "/images/hero-workshop.jpg",
    icon: "cpu",
  },
  {
    id: "sanziman-adaptasyon",
    title: "Şanzıman Adaptasyonu",
    shortLabel: "Şanzıman adaptasyonu",
    description:
      "Otomatik ve yarı otomatik şanzımanlarda kalibrasyon ve sarsıntısız vites geçiş ayarı.",
    image: "/images/service-transmission.jpg",
    icon: "gear",
  },
  {
    id: "motor-mekanik",
    title: "Motor Mekanik Bakım ve Onarım",
    shortLabel: "Motor mekanik bakım ve onarım",
    description:
      "Benzinli ve dizel araçlarda motor arıza tespiti, mekanik bakım ve onarım işlemleri.",
    image: "/images/service-engine.jpg",
    icon: "engine",
  },
  {
    id: "fren-mekanik",
    title: "Fren & Mekanik Bakım",
    shortLabel: "Fren / mekanik bakım",
    description:
      "Balata, disk, hidrolik kontrolleri ile ön takım, süspansiyon ve yürüyen aksam onarımları.",
    image: "/images/service-brakes.jpg",
    icon: "disc",
  },
  {
    id: "lastik-balans",
    title: "Lastik Değişimi & Balans",
    shortLabel: "Lastik değişimi / balans",
    description:
      "Mevsimlik lastik değişimi, hassas dijital balans ayarı ve güvenli yol tutuş kontrolü.",
    image: "/images/service-tires.jpg",
    icon: "tire",
  },
  {
    id: "klima-bakim",
    title: "Klima Bakımı",
    shortLabel: "Klima bakımı",
    description:
      "Klima gazı dolumu, kaçak kontrolü, polen filtresi değişimi ve verimli soğutma bakımı.",
    image: "/images/service-ac.jpg",
    icon: "snowflake",
  },
  {
    id: "pasta-cila-boya",
    title: "Pasta Cila & Oto Boya",
    shortLabel: "Pasta cila / oto boya",
    description:
      "Yüzey çizik giderme, parlaklık yenileme ve titiz işçilikle lokal veya tam oto boya uygulamaları.",
    image: "/images/service-detailing.jpg",
    icon: "sparkle",
  },
];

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
    excerpt:
      "Motor yağı, filtreler ve fren hidroliğinde gecikmenin motora maliyeti ile standart bakımda kontrol edilmesi gereken kritik noktalar.",
    image: "/images/service-maintenance.jpg",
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
    excerpt:
      "Vites geçişlerinde hissedilen sarsıntı, gecikme veya kararsız geçişlerin arkasındaki temel sebepler ve doğru kalibrasyon süreci.",
    image: "/images/service-transmission.jpg",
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
    excerpt:
      "Yüksek sıcaklık ve nemli sahil koşullarında klima performansını yüksek tutmanın ve fren güvenliğini korumanın pratik yolları.",
    image: "/images/service-ac.jpg",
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

