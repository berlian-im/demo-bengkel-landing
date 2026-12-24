/* =============================================================
 *  KONFIGURASI TERPUSAT — DEMO MITRA OTOMOTIF
 *  -------------------------------------------------------------
 *  Seluruh konten situs (identitas, kontak, layanan, harga,
 *  testimoni, FAQ, pesan WhatsApp) diatur dari file ini.
 *  Tidak ada CMS: edit file ini, seluruh halaman ikut berubah.
 *  Semua data di bawah adalah DUMMY untuk keperluan demo.
 * ============================================================= */

export type Service = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Harga mulai dalam Rupiah; 0 = gratis */
  priceFrom: number;
  duration: string;
  includes: string[];
  /** Kunci ikon lucide-react yang dirender di komponen services */
  icon: string;
  popular?: boolean;
};

export type Package = {
  id: string;
  name: string;
  interval: string;
  description: string;
  price: number;
  features: string[];
  popular?: boolean;
};

export type Faq = { question: string; answer: string };

export const site = {
  /* ---------- Identitas ---------- */
  demo: true, // menampilkan badge "DEMO" di navbar & disclaimer footer
  name: "Mitra Otomotif",
  legalName: "Demo Mitra Otomotif",
  shortName: "MO",
  tagline: "Auto Care & Home Service",
  established: 2012,
  city: "Jakarta Timur",
  url: "https://demo-mitra-otomotif.example.com",

  meta: {
    title:
      "Mitra Otomotif — Bengkel Mobil & Servis At Home, Booking via WhatsApp",
    description:
      "Bengkel mobil terpercaya di Jakarta Timur sejak 2012. Servis rutin, tune up, AC, rem, kaki-kaki, hingga servis at home. Teknisi bersertifikat, harga transparan, garansi 90 hari. Booking 30 detik via WhatsApp.",
  },

  /* ---------- Kontak (dummy) ---------- */
  contact: {
    whatsapp: "6281234567890", // format internasional tanpa tanda +, dipakai di link wa.me
    whatsappDisplay: "0812-3456-7890",
    phone: "(021) 555-0123",
    email: "halo@mitraotomotif.example.com",
    address:
      "Jl. Raya Otomotif No. 88, Cakung, Jakarta Timur, DKI Jakarta 13930",
    mapsUrl: "https://maps.google.com/?q=Mitra+Otomotif+Jakarta+Timur",
  },

  hours: [
    { day: "Senin – Jumat", time: "07.30 – 17.30 WIB" },
    { day: "Sabtu", time: "07.30 – 16.00 WIB" },
    { day: "Minggu & Libur Nasional", time: "Tutup · servis at home by request" },
  ],

  socials: [
    { label: "Instagram", handle: "@mitraotomotif", href: "https://instagram.com/mitraotomotif" },
    { label: "TikTok", handle: "@mitraotomotif", href: "https://tiktok.com/@mitraotomotif" },
    { label: "YouTube", handle: "Mitra Otomotif", href: "https://youtube.com/@mitraotomotif" },
  ],

  /* ---------- Navigasi ---------- */
  nav: [
    { label: "Layanan", href: "#layanan" },
    { label: "Servis at Home", href: "#servis-at-home" },
    { label: "Cara Booking", href: "#cara-booking" },
    { label: "Harga", href: "#harga" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "FAQ", href: "#faq" },
  ],

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Bengkel Mobil · Servis At Home · Jakarta Timur",
    titleLead: "Mobil Kembali Prima",
    titleAccent: "Hari Itu Juga.",
    subtitle:
      "Servis rutin sampai diagnosa mesin dikerjakan teknisi bersertifikat dengan sparepart original dan garansi 90 hari. Tanpa biaya siluman — estimasi disetujui dulu, baru dikerjakan.",
    points: [
      "Estimasi tertulis sebelum pengerjaan",
      "Update progres foto via WhatsApp",
      "Garansi pengerjaan 90 hari / 1.000 km",
    ],
    ctaBooking: "Booking via WhatsApp",
    ctaHome: "Servis di Rumah Anda",
    brands: ["Toyota", "Honda", "Suzuki", "Daihatsu", "Mitsubishi", "Nissan"],
  },

  /* ---------- Statistik ---------- */
  stats: [
    { value: "12.500+", label: "Mobil ditangani sejak 2012" },
    { value: "4,9/5", label: "Rating dari 640+ ulasan Google" },
    { value: "18", label: "Teknisi bersertifikat penuh" },
    { value: "90 hari", label: "Garansi pengerjaan & sparepart" },
  ],

  /* ---------- Layanan ---------- */
  services: [
    {
      id: "servis-rutin",
      name: "Servis Rutin & Tune Up",
      tagline: "Penjaga performa harian",
      description:
        "Perawatan berkala mengikuti standar pabrikan: penggantian oli mesin, filter oli, hingga inspeksi 21 titik yang tercatat di laporan digital. Cocok untuk mobil harian yang harus selalu siap di jalanan macet.",
      priceFrom: 185000,
      duration: "60–90 menit",
      includes: [
        "Ganti oli mesin & filter oli original",
        "Inspeksi 21 titik dengan laporan foto",
        "Top-up radiator, rem & power steering",
        "Reset indikator servis di panel instrumen",
      ],
      icon: "Wrench",
      popular: true,
    },
    {
      id: "ganti-oli",
      name: "Ganti Oli Ekspres",
      tagline: "30 menit, tanpa appointment",
      description:
        "Mampir tanpa perlu booking: penggantian oli mesin dan filter selesai dalam 30 menit dengan oli original atau semi-sintetis pilihan. Semua tipe mobil tersedia, dari Avanza sampai Pajero Sport.",
      priceFrom: 135000,
      duration: "±30 menit",
      includes: [
        "Pilihan oli mineral, semi & full sintetis",
        "Filter oli original bergaransi",
        "Cek kebocoran & kondisi drain plug",
        "Catat kilometer next-service via WA",
      ],
      icon: "Droplets",
    },
    {
      id: "servis-ac",
      name: "Servis AC Mobil",
      tagline: "Dinginnya balik, bau hilang",
      description:
        "Diagnosa menyeluruh sistem AC: tekanan freon, kompresor, kondensor, evaporator, dan filter kabin. Termasuk fogging anti-bakteri agar udara kabin kembali segar dan bebas bau apek.",
      priceFrom: 250000,
      duration: "60–120 menit",
      includes: [
        "Uji tekanan freon R134a / R1234yf",
        "Pembersihan kondensor & evaporator",
        "Fogging anti-bakteri & ganti filter kabin",
        "Garansi hasil dingin 30 hari",
      ],
      icon: "Snowflake",
      popular: true,
    },
    {
      id: "sistem-rem",
      name: "Sistem Pengereman",
      tagline: "Rem mantap, hati tenang",
      description:
        "Penanganan lengkap kampas rem, cakram, dan minyak rem DOT 3/4/5.1. Mobil dites rem di alat dynatest sebelum dan sesudah pengerjaan — hasilnya dilaporkan ke WhatsApp Anda.",
      priceFrom: 320000,
      duration: "90–150 menit",
      includes: [
        "Penggantian kampas & disc sesuai spesifikasi",
        "Blowing sistem & ganti minyak rem",
        "Pembersihan & pelumasan caliper pin",
        "Uji kinerja rem sebelum mobil diserahkan",
      ],
      icon: "CircleDot",
    },
    {
      id: "kaki-kaki",
      name: "Kaki-Kaki & Suspensi",
      tagline: "Empuk, senyap, lurus",
      description:
        "Empuk saat melewati polisi tidur, bunyi gluduk, atau mobil narik ke satu sisi? Kami bedah shockbreaker, ball joint, bushing, dan tie rod, lalu spooring agar geometri roda kembali presisi.",
      priceFrom: 275000,
      duration: "90–180 menit",
      includes: [
        "Bedah & ukur komponen kaki-kaki",
        "Penggantian shockbreaker / bushing",
        "Spooring 3D & test drive bersama teknisi",
        "Laporan kondisi sebelum-sesudah",
      ],
      icon: "Cog",
    },
    {
      id: "ban-balancing",
      name: "Ban, Spooring & Balancing",
      tagline: "Setir tenang di semua kecepatan",
      description:
        "Spooring dan balancing presisi dengan alat digital, rotasi ban sesuai anjuran pabrikan, hingga penggantian ban semua merek dengan harga dealer. Langkah mobil lebih ringan, setir tidak bergetar.",
      priceFrom: 90000,
      duration: "±45 menit",
      includes: [
        "Balancing 4 roda dengan bobot presisi",
        "Spooring digital + laporan cetak",
        "Rotasi & cek umur ban (DOT date)",
        "Stok ban semua merek, pasang sambil tunggu",
      ],
      icon: "LifeBuoy",
    },
    {
      id: "scan-ecu",
      name: "Scan & Diagnosa Mesin",
      tagline: "Akar masalah, bukan tebakan",
      description:
        "Check engine menyala, mobil brengsek, atau konsumsi BBM naik tanpa sebab? Kami baca error code dengan scanner OBD-II generasi terbaru dan telusuri akar masalahnya. Diagnosa awal gratis — biaya hanya jika lanjut perbaikan.",
      priceFrom: 0,
      duration: "±30 menit",
      includes: [
        "Baca & terjemahkan error code OBD-II",
        "Uji performa sensor bertahap",
        "Rekomendasi perbaikan terurut prioritas",
        "Simpan riwayat diagnosa di profil mobil",
      ],
      icon: "ScanLine",
    },
    {
      id: "perawatan-besar",
      name: "Perawatan 40.000 / 80.000 KM",
      tagline: "Tune up besar ala dealer",
      description:
        "Paket tune up besar mengikuti buku panduan pabrikan: pembersihan injector dan throttle body, penggantian filter udara & kabin, hingga pengecekan sistem pendingin. Mobil kembali halus dan irit seperti baru.",
      priceFrom: 950000,
      duration: "3–5 jam",
      includes: [
        "Pembersihan injector & throttle body",
        "Ganti filter udara, kabin & busi",
        "Cek sistem pendingin & timing",
        "Uji jalan akhir + laporan lengkap",
      ],
      icon: "CalendarCheck",
    },
  ] satisfies Service[],

  /* ---------- Paket harga ---------- */
  packages: [
    {
      id: "hemat",
      name: "Paket Hemat",
      interval: "Untuk 10.000 km",
      description: "Perawatan pokok untuk mobil harian yang kondisinya masih oke.",
      price: 285000,
      features: [
        "Ganti oli mesin 4L + filter oli",
        "Inspeksi 21 titik + laporan foto",
        "Top-up cairan radiator & rem",
        "Cek tekanan & kondisi ban",
        "Pembersihan ruang mesin",
      ],
    },
    {
      id: "reguler",
      name: "Paket Reguler",
      interval: "Untuk 20.000 km",
      description: "Favorit pelanggan: perawatan menyeluruh tanpa biaya tersembunyi.",
      price: 585000,
      features: [
        "Semua yang ada di Paket Hemat",
        "Ganti filter udara & filter kabin",
        "Servis ringan sistem pengereman",
        "Pembersihan injector (fuel system)",
        "Uji AC + fogging anti-bakteri",
        "Gratis cuci mobil eksterior",
      ],
      popular: true,
    },
    {
      id: "total",
      name: "Paket Total",
      interval: "Untuk 40.000 km",
      description: "Tune up besar ala bengkel resmi dengan harga jauh lebih ramah.",
      price: 1150000,
      features: [
        "Semua yang ada di Paket Reguler",
        "Pembersihan throttle body & reset ECU",
        "Penggantian busi standar pabrikan",
        "Bedah kaki-kaki + spooring balancing",
        "Kartu garansi digital 90 hari",
      ],
    },
  ] satisfies Package[],

  /* ---------- Keunggulan ---------- */
  advantages: [
    {
      icon: "BadgeCheck",
      title: "Teknisi Bersertifikat",
      description:
        "18 mekanik lulusan pelatihan resmi, terbiasa menangani Toyota, Honda, Suzuki, Daihatsu, Mitsubishi, hingga BMW tua.",
    },
    {
      icon: "FileText",
      title: "Harga Transparan",
      description:
        "Estimasi tertulis dikirim ke WhatsApp sebelum pengerjaan. Ada temuan tambahan? Kami hubungi dulu — tidak pernah asal plus.",
    },
    {
      icon: "ShieldCheck",
      title: "Garansi 90 Hari",
      description:
        "Pengerjaan dan sparepart bergaransi 90 hari / 1.000 km. Masalah yang sama muncul lagi? Kembali tanpa biaya.",
    },
    {
      icon: "PackageCheck",
      title: "Sparepart Original",
      description:
        "Default kami sparepart resmi bergaransi pabrikan. Butuh opsi OEM yang lebih hemat? Dilayani dengan persetujuan tertulis.",
    },
    {
      icon: "ScanLine",
      title: "Diagnosa Awal Gratis",
      description:
        "Cek komputer dan inspeksi awal tanpa biaya, tanpa minimum servis. Kami bilang apa yang perlu — dan mana yang tidak perlu — diganti.",
    },
    {
      icon: "Home",
      title: "Bisa Datang ke Rumah",
      description:
        "Tidak bisa tinggal di bengkel? Tim servis at home datang lengkap dengan alat portabel dan penampungan oli limbah sesuai SOP.",
    },
  ],

  /* ---------- Servis at home ---------- */
  homeService: {
    eyebrow: "Servis at Home",
    title: "Bengkelnya yang Datang, Bukan Anda.",
    description:
      "Tidak perlu bolos kerja atau mengantre Sabtu pagi. Tim Mitra Otomotif datang ke rumah atau kantor Anda dengan unit layanan portabel lengkap — dari ganti oli sampai servis AC — membawa penampungan oli limbah sesuai SOP Dinas Lingkungan Hidup.",
    includes: [
      "Ganti oli, filter, busi, hingga servis AC",
      "Inspeksi 21 titik + laporan foto digital",
      "Penampungan & pembuangan oli limbah sesuai SOP",
      "Pembayaran QRIS, transfer, atau tunai",
      "Layanan derek mitra jika mobil tidak bisa dinyalakan",
      "Gratis cuci mobil setelah selesai servis",
    ],
    facts: [
      { label: "Radius Layanan", value: "15 km dari bengkel" },
      { label: "Biaya Kunjungan", value: "Rp 25.000 · gratis di atas Rp 500.000" },
      { label: "Jam Kunjungan", value: "07.30 – 17.00 WIB · booking H-1" },
    ],
    cta: "Jadwalkan via WhatsApp",
    note: "Contoh percakapan demo — semua nama & nomor adalah data dummy.",
  },

  /* ---------- Cara booking ---------- */
  steps: [
    {
      num: "01",
      title: "Hubungi via WhatsApp",
      description:
        "Klik tombol booking di situs ini. Pesan otomatis terisi — CS kami membalas rata-rata di bawah 5 menit pada jam operasional.",
      icon: "MessageCircle",
    },
    {
      num: "02",
      title: "Konsultasi & Estimasi",
      description:
        "Ceritakan keluhan atau pilih paket. Estimasi biaya dan durasi dikirim tertulis — disetujui dulu, baru dikerjakan.",
      icon: "FileText",
    },
    {
      num: "03",
      title: "Pengerjaan & Update Progres",
      description:
        "Pengerjaan mengikuti SOP dengan foto sebelum-sesudah tiap tahap. Ada temuan lain? Anda yang memutuskan.",
      icon: "Timer",
    },
    {
      num: "04",
      title: "QC 21 Titik & Garansi",
      description:
        "Mobil dites ulang, dicuci gratis, lalu kartu garansi 90 hari dikirim digital ke WhatsApp Anda.",
      icon: "Award",
    },
  ],

  /* ---------- Testimoni (dummy) ---------- */
  testimonials: [
    {
      name: "Budi Santoso",
      car: "Toyota Avanza 2019",
      service: "Paket Reguler",
      rating: 5,
      quote:
        "Booking jam 9 lewat WA, jam setengah 10 mobil sudah diangkat. Laporan 21 titik lengkap foto — ada temuan kampas rem, ditanya dulu, bukan langsung diganti.",
    },
    {
      name: "Sari Wijaya",
      car: "Honda HR-V 2021",
      service: "Servis at Home",
      rating: 5,
      quote:
        "Servis at home mantap: teknisi datang jam 8 tepat, ganti oli plus filter 40 menit beres, oli limbah langsung dibawa pergi. Anak saya tidur sampai selesai.",
    },
    {
      name: "Andi Pratama",
      car: "Suzuki Ertiga 2017",
      service: "Servis AC",
      rating: 5,
      quote:
        "AC yang dinginnya cuma sedingin kipas akhirnya normal setelah fogging dan ganti filter kabin. Garansi 30 hari ternyata beneran — sempat balik satu kali gratis.",
    },
    {
      name: "Dewi Lestari",
      car: "Mitsubishi Pajero Sport 2018",
      service: "Kaki-Kaki",
      rating: 5,
      quote:
        "Estimasi dikirim ke WA, dibaca dulu baru saya setuju. Tagihan sama persis seperti estimasi. Ini yang bikin saya langganan sejak 2020.",
    },
    {
      name: "Rizky Hidayat",
      car: "Daihatsu Xenia 2016",
      service: "Diagnosa Mesin",
      rating: 5,
      quote:
        "Check engine sudah 6 bulan, dua bengkel lain cuma menyuruh ganti sensor. Di sini discan ternyata cuma konektor kendor. Bayar nol rupiah.",
    },
    {
      name: "Maya Kusuma",
      car: "Toyota Innova Zenix 2023",
      service: "Paket Hemat",
      rating: 5,
      quote:
        "Mobil baru, awalnya takut garansi resmi hangus. Ternyata servis di luar dealer itu legal asal SOP-nya standar. Lebih murah 40 persen, mobil tetap mulus.",
    },
  ],

  /* ---------- FAQ ---------- */
  faqs: [
    {
      question: "Apakah harus booking dulu lewat WhatsApp?",
      answer:
        "Tidak wajib untuk ganti oli ekspres — cukup mampir. Untuk servis lain dan servis at home, booking via WhatsApp membuat kami menyiapkan sparepart dan slot mekanik, sehingga waktu tunggu Anda jauh lebih pendek. Balasan CS rata-rata di bawah 5 menit pada jam kerja.",
    },
    {
      question: "Berapa lama servis rutin selesai?",
      answer:
        "Paket Hemat sekitar 60–90 menit, Paket Reguler 2–3 jam, dan Paket Total setengah hari. Estimasi pasti dikirim sebelum pengerjaan, dan Anda bisa memantau progresnya lewat foto di WhatsApp.",
    },
    {
      question: "Apakah garansi pabrikan hangus jika servis di sini?",
      answer:
        "Tidak. UU No. 8/1999 tentang Perlindungan Konsumen menjamin Anda bebas memilih bengkel. Kami bekerja mengikuti SOP pabrikan dan mencatat seluruh riwayat servis, sehingga klaim garansi pabrikan tetap aman.",
    },
    {
      question: "Apakah bisa servis di rumah atau kantor?",
      answer:
        "Bisa. Servis at home menjangkau radius 15 km dari bengkel dengan biaya kunjungan Rp 25.000 — gratis untuk servis di atas Rp 500.000. Booking minimal H-1 sebelum tanggal kunjungan.",
    },
    {
      question: "Kalau ditemukan kerusakan lain saat pengerjaan, bagaimana?",
      answer:
        "Teknisi mengirim foto temuan beserta estimasi tambahan ke WhatsApp Anda. Pengerjaan dihentikan sampai Anda setuju. Tidak ada penambahan biaya tanpa persetujuan Anda.",
    },
    {
      question: "Metode pembayaran apa saja yang diterima?",
      answer:
        "Tunai, QRIS, transfer bank, dan kartu debit di lokasi. Untuk servis at home tersedia QRIS dan transfer. Perusahaan dengan armada dapat menggunakan sistem invoice / PO.",
    },
    {
      question: "Apakah sparepart yang dipakai original?",
      answer:
        "Ya, default kami sparepart resmi bergaransi pabrikan. Jika Anda ingin opsi OEM berkualitas untuk menekan biaya, kami layani dengan persetujuan tertulis — Anda selalu tahu apa yang dipasang di mobil.",
    },
    {
      question: "Mobil mogok total dan tidak bisa dinyalakan?",
      answer:
        "Hubungi WA kami. Tim akan mengirim armada derek mitra ke lokasi Anda (biaya mengikuti jarak) dan langsung menjalankan diagnosa begitu mobil tiba di bengkel.",
    },
  ] satisfies Faq[],

  /* ---------- Marquee & misc ---------- */
  marquee: [
    "Servis Rutin",
    "Tune Up",
    "Ganti Oli",
    "AC Mobil",
    "Sistem Rem",
    "Kaki-Kaki",
    "Spooring & Balancing",
    "Scan ECU",
    "Servis At Home",
    "Busi & Filter",
    "Baterai",
    "Pembersihan Injector",
  ],

  footerAbout:
    "Bengkel mobil keluarga di Jakarta Timur sejak 2012. Kami percaya servis mobil harusnya jujur, terukur, dan bisa dipantau dari layar ponsel Anda — selesai sesuai janji, dengan garansi yang benar-benar berlaku.",
  demoDisclaimer:
    "Situs demo — seluruh nama, harga, kontak, dan ulasan adalah data dummy.",
} as const;

export type Site = typeof site;
