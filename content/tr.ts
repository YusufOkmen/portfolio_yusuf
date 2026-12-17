import type { Content } from "./types";

export const tr: Content = {
  lang: "tr",
  title: "Yusuf Ökmen | Veri analizi ve yapay zekâ",
  description:
    "KTÜ Yönetim Bilişim Sistemleri 4. sınıf öğrencisi Yusuf Ökmen'in veri analizi, yapay zekâ ve yazılım projeleri.",
  skip: "İçeriğe geç",
  other: { label: "English", href: "/en", lang: "en" },
  nav: [
    { label: "Projeler", href: "#projeler" },
    { label: "Deneyim", href: "#deneyim" },
    { label: "İletişim", href: "#iletisim" },
  ],
  hero: {
    role: "Veri analizi ve yapay zekâya odaklanan Yönetim Bilişim Sistemleri öğrencisi",
    text: "Karadeniz Teknik Üniversitesi 4. sınıftayım. Python, SQL ve Power BI ile veri projeleri, JavaScript ve React Native ile web ve mobil uygulamalar geliştiriyorum.",
    status: "Şubat 2027 için staj arıyorum.",
    email: "E-posta gönder",
  },
  chart: {
    title: "En çok gelir getiren altı kategori",
    note: "Olist e-ticaret verisi, 2016–2018. Milyon Brezilya reali.",
    unit: "milyon",
    rows: [
      { label: "Sağlık ve güzellik", value: 1.26 },
      { label: "Saat ve hediyelik", value: 1.21 },
      { label: "Yatak, banyo, sofra", value: 1.04 },
      { label: "Spor ve hobi", value: 0.99 },
      { label: "Bilgisayar aksesuarları", value: 0.91 },
      { label: "Mobilya ve dekorasyon", value: 0.73 },
    ],
    link: { label: "Bu projeyi incele", href: "#eticaret" },
  },
  projects: {
    id: "projeler",
    heading: "Projeler",
    featured: {
      id: "eticaret",
      title: "E-ticaret veri analitiği",
      meta: "Ağustos 2026",
      intro:
        "Gerçek veri nadiren temizdir. Bu yüzden Olist e-ticaret veri setini önce bilerek bozdum, sonra bir ETL süreciyle temizleyip yıldız şemaya yerleştirdim.",
      tableHead: ["Eklediğim hata", "Çözümüm"],
      fixes: [
        ["500 yinelenen sipariş", "SQL ile tekilleştirip son kaydı tuttum"],
        ["Fiyatların %2'sinde nokta yerine virgül", "Biçimi düzeltip sayısal tipe çevirdim"],
        ["Siparişi olmayan 100 ödeme", "Silmeden ayrı bir denetim tablosuna aldım"],
      ],
      result:
        "Sonuç, 99 bin siparişi kapsayan üç sayfalık bir Power BI raporu. Rapor teslimat oranını (%97) ve çok satıp 3 yıldızın altında kalan ürünleri de gösteriyor.",
      tech: "Python, SQL, Power BI, DAX, Google Sheets",
      link: { label: "GitHub'da gör", href: "https://github.com/YusufOkmen/E-Commerce_Data_Analytics" },
      images: [
        {
          src: "/dashboard-operations.png",
          alt: "Power BI operasyon sayfası: sipariş durumları, eyaletlere göre teslim edilen gelir ve ödeme yöntemleri grafikleri",
          caption: "Operasyon sayfası: sipariş durumu, eyaletlere göre gelir, ödeme yöntemi",
          width: 1352,
          height: 724,
        },
        {
          src: "/dashboard-audit.png",
          alt: "Power BI risk ve denetim sayfası: düşük puanlı ürün listesi ve 109 ödeme uyuşmazlığının dağılımı",
          caption: "Risk ve denetim sayfası: düşük puanlı ürünler, ödeme uyuşmazlıkları",
          width: 1312,
          height: 748,
        },
      ],
    },
    rest: [
      {
        title: "HistoScope",
        meta: "TÜBİTAK 2209-⁠A, devam ediyor",
        text: "Tarih eğitimi için yapay zekâ destekli, üç boyutlu bir Mimar Sinan avatarı. Öğrenciler avatarla sohbet ederek soru sorabiliyor. Projenin TÜBİTAK 2209-⁠A programına kabulünü sağladım, geliştirmesinden sorumluyum.",
        tech: "Unreal Engine 5, Gemini API, 3B modelleme",
      },
      {
        title: "NaviGo",
        meta: "Nisan 2026, ekip projesi",
        text: "Yapay zekâ ile gezi planı hazırlayan mobil seyahat uygulaması. Gemini API entegrasyonunu yaptım ve Google Maps özelliklerini ekledim.",
        tech: "React Native (Expo), Node.js, Express.js, MSSQL",
        // Repo herkese açık olduğunda bu satırı aç:
        // link: { label: "GitHub'da gör", href: "https://github.com/YusufOkmen/navigo" },
      },
      {
        title: "Do-Do",
        meta: "Ekim – Kasım 2025",
        text: "Yapılacaklar listesi ile Pomodoro sayacını birleştiren web uygulaması. Kullanıcı girişi var, görevlere harcanan süreyi kaydedip gösteriyor.",
        tech: "JavaScript, Node.js, MySQL, HTML, CSS",
        link: { label: "GitHub'da gör", href: "https://github.com/YbskCode/Do-Do" },
      },
      {
        title: "CircuLife",
        meta: "EUCOP31, Ekim 2026, ekip projesi",
        text: "Kampüste kullanılmayan eşyaları eşleştirme, tamir ve yeniden kullanımla atık olmaktan kurtarmayı öneren döngüsel ekonomi projesi. Kavram ve pilot önerisi aşamasında.",
        tech: "Fikir geliştirme, pilot planı, sunum",
        link: { label: "GitHub'da gör", href: "https://github.com/YusufOkmen/EUCop31_2026" },
      },
    ],
  },
  experience: {
    id: "deneyim",
    heading: "Deneyim ve eğitim",
    items: [
      {
        title: "Full-Stack Stajyer",
        org: "Badi Tech",
        date: "Eylül 2025 – Şubat 2026",
        text: "Müşteri projeleri için HTML, CSS ve JavaScript ile mobil uyumlu web arayüzleri geliştirdim.",
      },
      {
        title: "Kurucu",
        org: "YBSK Code topluluğu",
        date: "Mayıs 2026",
        text: "Öğrencileri TEKNOFEST ve TÜBİTAK yarışmalarına hazırlayan yazılım topluluğunu ve GitHub organizasyonunu kurdum.",
      },
      {
        title: "Akademi Direktörü",
        org: "KTÜ Yönetim Bilişim Sistemleri Kulübü",
        date: "Mayıs 2025 – Mayıs 2026",
        text: "10 kişilik bir ekibi yönettim, konferans sponsorlukları ve etkinlikler düzenledim.",
      },
      {
        title: "Yönetim Bilişim Sistemleri, Lisans",
        org: "Karadeniz Teknik Üniversitesi",
        date: "2023 – 2027",
        text: "Not ortalaması 3.60. Derslerde Python ile makine öğrenmesi uygulamaları geliştirdim.",
      },
    ],
  },
  skills: {
    heading: "Yetkinlikler",
    groups: [
      { name: "Veri analizi", items: "Power BI, DAX, ETL, yıldız şema modelleme, Google Sheets, pivot tablolar" },
      { name: "Programlama", items: "Python (makine öğrenmesi dahil), JavaScript, Node.js, HTML, CSS" },
      { name: "Veritabanı", items: "MySQL, Microsoft SQL Server, SQLite" },
      { name: "Mobil ve araçlar", items: "React Native (Expo), Git, GitHub" },
      { name: "Dil", items: "İngilizce, B2" },
    ],
  },
  contact: {
    id: "iletisim",
    heading: "İletişim",
    text: "Şubat 2027 stajı ya da projelerim hakkında bana yazabilirsin. Trabzon'dayım.",
  },
};
