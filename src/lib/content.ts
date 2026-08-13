/**
 * Semua teks & data diambil langsung dari file Figma "SARI ROTI"
 * (file key Rn9DKPG12C6nG3NIBUMyUS, frame Desktop - 1).
 */

export const nav = [
  { label: "Beranda", href: "/", dropdown: false },
  { label: "Tentang Sari Roti", href: "/tentang", dropdown: true },
  { label: "Produk", href: "/produk", dropdown: false },
  { label: "Promo & Hadiah", href: "/promo", dropdown: false },
  { label: "Investor", href: "/investor", dropdown: true },
  { label: "GCG", href: "/gcg", dropdown: true },
  { label: "Keberlanjutan", href: "/keberlanjutan", dropdown: true },
  { label: "Karir", href: "/karir", dropdown: false },
  { label: "Berita", href: "/berita", dropdown: true },
];

export const hero = {
  eyebrow: "PT Nippon Indosari Corpindo.",
  title: "ROTINYA INDONESIA",
  subtitle:
    "Sari Roti menghadirkan roti berkualitas dengan cita rasa terbaik untuk menemani setiap momen keluarga Indonesia.",
  searchPlaceholder: "Apa yang anda ingin cari",
};

/** 7 foto produk — di Figma diduplikasi 2x untuk loop marquee. */
export const products = Array.from({ length: 7 }, (_, i) => ({
  src: `/img/product-${i + 1}.webp`,
  alt: `Produk Sari Roti ${i + 1}`,
}));

export const about = {
  eyebrow: "Tentang Sari Roti",
  title: ["Perjalanan Rasa, Kualitas,", "dan Kepercayaan"],
  company: "PT Nippon Indosari Corpindo Tbk.",
  body: "Senantiasa bertumbuh dan terus mempersembahkan beragam produk halal, berkualitas tinggi, aman dikonsumsi dan terjangkau bagi seluruh masyarakat Indonesia.",
  stats: [
    { value: "20K +", label: "Mitra Profesional" },
    { value: "100K +", label: "Titik Penjualan" },
    { value: "15", label: "Pabrik Beroperasi" },
  ],
  cta: { label: "Sejarah Lengkap", href: "/tentang/sejarah" },
};

export const solutions = {
  eyebrow: "Sari Roti Hadir Untuk Semua",
  body: "Berkomitmen menghadirkan produk roti yang berkualitas, inovatif, dan mudah dinikmati oleh masyarakat.",
  family: {
    title: ["Kebutuhan Roti Untuk", "Keluarga Anda"],
    image: "/img/card-family.webp",
    actions: [
      { label: "Pesan Sekarang", href: "#", kind: "cart" as const },
      { label: "Chat Sekarang", href: "#", kind: "whatsapp" as const },
    ],
  },
  business: {
    title: ["Solusi Kebutuhan Roti", "Untuk Bisnis Anda"],
    image: "/img/card-business.webp",
    action: {
      label: "www.sarirotifoodsolutions.com",
      href: "https://www.sarirotifoodsolutions.com",
    },
  },
};

export const investor = {
  title: "Hubungan Investor",
  body: "Selamat datang pada bagian Hubungan Investor. Anda dapat mengakses informasi mengenai Laporan Keuangan, informasi seputar saham dan keuangan terkini, serta informasi lainnya.",
  cta: { label: "Lihat Selengkapnya", href: "/investor" },
};

export const partner = {
  title: ["Bergabung menjadi Distributor", "atau Agen resmi kami"],
  body: "Sebagai perusahaan roti terbesar di Indonesia, Sari Roti mencari mitra profesional dalam pemasaran dan penjualan. Mitra ini berperan penting dalam pendistribusian produk Sari Roti terutama di pasar tradisional yang juga dikenal dengan General Trade (GT). Pangsa pasar GT sangat luas, mencapai sudut terjauh. Sari Roti mengundang pihak-pihak yang tertarik untuk menjadi salah satu mitra bisnis, baik sebagai Distributor atau Agen Sari Roti.",
  actions: [
    { label: "Distributor", href: "#", tone: "navy" as const },
    { label: "Agent", href: "#", tone: "gold" as const },
  ],
};

export const careers = {
  title: "Bekerja di Sari Roti",
  body: "Kami menyambut Anda yang bertalenta dan memiliki latar belakang profesional untuk bertumbuh bersama kami. Komitmen kami adalah untuk mengembangkan dan mempertahankan tenaga kerja yang mencerminkan Nilai-Nilai Perusahaan.",
  cta: { label: "Peluang Karir", href: "/karir" },
  /** Dua kolom marquee vertikal (Component 3 & 4 di Figma). */
  columnA: [1, 2, 3].map((n) => `/img/career-${n}.webp`),
  columnB: [4, 5, 6].map((n) => `/img/career-${n}.webp`),
};

export const news = {
  eyebrow: "Berita Terkini",
  title: [
    "Informasi terbaru seputar perkembangan,",
    "inovasi, dan berbagai kegiatan Sari Roti.",
  ],
  cta: { label: "Berita Selengkapnya", href: "/berita" },
  items: [
    {
      image: "/img/news-1.webp",
      date: "09 Agustus 2026",
      title: "Penyuluhan Pola Hidup Bersih PT Nippon Indosari...",
      excerpt:
        "Penyakit diare yang kerap dialami oleh anak-anak balita, umumnya...",
    },
    {
      image: "/img/news-2.webp",
      date: "09 Agustus 2026",
      title: "Sari Roti Buka Puasa Bersama Anak Yatim, Janda dan...",
      excerpt:
        "Pada hari Minggu, 2 Juni 2019 di gedung MUI Depok telah berlangsung acara buka...",
    },
    {
      image: "/img/news-3.webp",
      date: "10 Agustus 2026",
      title: "Luncurkan Edukasi Gizi Seimbang 2018...",
      excerpt:
        "PT Nippon Indosari Corpindo TBK. Kembali Melaksanakan tanggung jawab...",
    },
    {
      image: "/img/news-4.webp",
      date: "10 Agustus 2026",
      title: "Program CSR Sari Roti: Miss Roti Tingkatkan kualitas...",
      excerpt:
        "Sebagai salah satu bentuk tanggung jawab sosial perusahaan...",
    },
  ],
};

export const footer = {
  about:
    "PT Nippon Indosari Corpindo Tbk merupakan produsen roti massal yang pertama dan terbesar di Indonesia.",
  menu: [
    ["Tentang Sari Roti", "Produk", "Promo & Hadiah", "Investor"],
    ["GCG", "Keberlanjutan", "Karir", "Berita"],
  ],
  contact: {
    whatsapp: { label: "Whatsapp Chat", value: "081132228998" },
    email: { label: "Email:", value: "sariroti-peduli@sariroti.com" },
    sites: ["www.rotinyaindonesia.com", "www.sariroti.com"],
  },
  socialLabel: "Temukan Kami di Media Sosial :",
  legal: ["Kebijakan Cookie", "Syarat Pengguna", "Kebijakan Privasi"],
  copyright: "© 2026 Hak Cipta PT Nippon Indosari Corpindo Tbk.",
};
