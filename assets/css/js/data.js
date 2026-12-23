// =========================================
// DATA PORTOFOLIO — Ramadhan Rizki Novri Purmayadi
// =========================================
// PENTING:
// - Ganti "assets/images/..." dan "assets/files/..." dengan file asli Anda.
// - Ganti URL link (https://github.com/USERNAME/...) dengan tautan asli.
// - Gambar fallback otomatis dipakai bila file gambar belum tersedia.

const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 480'>" +
  "<rect width='640' height='480' fill='%23141416'/>" +
  "<rect x='20' y='20' width='600' height='440' rx='12' fill='none' stroke='%23d9262e' stroke-width='2' stroke-dasharray='8 8'/>" +
  "<text x='320' y='245' font-family='Arial,sans-serif' font-size='30' font-weight='700' fill='%23d9262e' text-anchor='middle'>PREVIEW</text>" +
  "<text x='320' y='285' font-family='Arial,sans-serif' font-size='16' fill='%2393908d' text-anchor='middle'>Tambahkan gambar di assets/images/</text>" +
  "</svg>";

// =========================================
// PENGALAMAN KERJA
// =========================================
const EXPERIENCES = [
  {
    id: "hisense",
    num: "01",
    title: "Admin Project — Event Project Hisense",
    shortTitle: "Event Project Hisense",
    org: "PT Nusantara Express Transportindo",
    type: "Project-Based",
    period: "Sep – Des 2025",
    image: "assets/images/proyek-hisense.jpg",
    fallbackImage: FALLBACK_IMG,
    imageAlt: "Ruang rapat modern dengan layar Interactive Flat Panel",
    points: [
      "Mengarahkan dan mengoordinasikan teknisi dalam pemasangan unit IFP agar proyek berjalan sesuai standar.",
      "Menyusun laporan monitoring berkala perkembangan pemasangan unit IFP di lapangan.",
      "Meninjau dan merevisi dokumen administratif dari direktorat atau kementerian terkait."
    ],
    tags: ["Koordinasi Teknisi", "Monitoring IFP", "Dokumen Administrasi", "Pelaporan Berkala"]
  },
  {
    id: "coffith",
    num: "02",
    title: "Bagian Keuangan — COFFITH Café and Kitchen",
    shortTitle: "COFFITH Café & Kitchen",
    org: "COFFITH Café and Kitchen",
    type: "Freelance / Kontrak",
    period: "Sep 2023 – Jul 2025",
    image: "assets/images/proyek-coffith.jpg",
    fallbackImage: FALLBACK_IMG,
    imageAlt: "Meja kafe estetik dengan cangkir kopi dan buku catatan keuangan",
    points: [
      "Mencatat keuangan harian dan merekonsiliasi kas operasional kafe.",
      "Menyusun laporan laba rugi bulanan serta laporan inventaris kitchen.",
      "Menganalisis data pengeluaran dan tren penjualan untuk mengoptimalkan profitabilitas."
    ],
    tags: ["Rekonsiliasi Kas", "Laporan Laba Rugi", "Inventaris Kitchen", "Analisis Data"]
  },
  {
    id: "idola",
    num: "03",
    title: "Staff Warehouse Distribution Center",
    shortTitle: "Warehouse Distribution",
    org: "PT Idola Cahaya Semesta",
    type: "Part-Time",
    period: "Mei – Agustus 2025",
    image: "assets/images/proyek-idola.jpg",
    fallbackImage: FALLBACK_IMG,
    imageAlt: "Lorong gudang distribusi modern dengan rak kotak tertata rapi",
    points: [
      "Menerima barang supplier, memberi label harga, dan menata ke etalase sesuai tipe.",
      "Mengemas barang sesuai kebutuhan toko, memeriksa kode barang, dan memastikan kesesuaian dengan data supply.",
      "Memuat barang ke kendaraan pengiriman menuju toko tujuan."
    ],
    tags: ["Verifikasi Kode", "Kontrol Supply", "Labeling", "Operasional Gudang"]
  }
];

// =========================================
// PELATIHAN (untuk filter di section Pelatihan)
// =========================================
const TRAININGS = [
  { title: "Auditor Internal ISO 9001:2015", cat: "qa", label: "QA & Audit", brass: false },
  { title: "QA Test Technique", cat: "qa", label: "QA & Audit", brass: false },
  { title: "QA Introduction", cat: "qa", label: "QA & Audit", brass: false },
  { title: "QA in Software Development Life Cycle (SDLC)", cat: "qa", label: "QA & Audit", brass: false },
  { title: "Analisis Data Excel", cat: "excel", label: "Excel & Data", brass: true },
  { title: "Portfolio in MS Excel", cat: "excel", label: "Excel & Data", brass: true },
  { title: "Microsoft Excel Intermediate", cat: "excel", label: "Excel & Data", brass: true },
  { title: "Microsoft Excel Basic", cat: "excel", label: "Excel & Data", brass: true },
  { title: "Jago Project Management dari Nol", cat: "pm", label: "Project Mgmt", brass: false }
];

// =========================================
// KARYA / PROJECT + LINK
// =========================================
const PROJECTS = [
  {
    id: "dashboard-ifp",
    title: "Dashboard Monitoring Proyek IFP",
    desc: "Template Excel untuk memantau progres pemasangan unit IFP, status teknisi, dan dokumen administrasi proyek.",
    tags: ["Excel", "Monitoring", "Reporting"],
    image: "assets/images/karya-dashboard-ifp.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "https://github.com/USERNAME/dashboard-ifp",
    linkLabel: "Lihat Karya",
    repo: "https://github.com/USERNAME/dashboard-ifp"
  },
  {
    id: "checklist-audit",
    title: "Checklist Audit Mutu ISO 9001",
    desc: "Dokumen checklist audit internal berbasis ISO 9001:2015 untuk verifikasi kesesuaian proses.",
    tags: ["ISO 9001", "Audit", "Dokumen"],
    image: "assets/images/karya-checklist-audit.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/karya-checklist-audit.pdf",
    linkLabel: "Buka Dokumen",
    repo: ""
  },
  {
    id: "portfolio-web",
    title: "Website Portofolio Pribadi",
    desc: "Halaman portofolio statis dengan mode gelap/terang, filter pelatihan, modal pengalaman, dan tombol salin kontak.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "assets/images/karya-portfolio.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "https://USERNAME.github.io/portfolio/",
    linkLabel: "Lihat Website",
    repo: "https://github.com/USERNAME/portfolio"
  }
];

// =========================================
// SERTIFIKAT + LINK
// =========================================
const CERTIFICATES = [
  {
    title: "Auditor Internal ISO 9001:2015",
    issuer: "Pelatihan Daring",
    date: "2025",
    category: "QA & Audit",
    image: "assets/images/sertifikat-iso-9001.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/sertifikat-iso-9001.pdf"
  },
  {
    title: "QA Test Technique",
    issuer: "Pelatihan Daring",
    date: "2025",
    category: "QA & Audit",
    image: "assets/images/sertifikat-qa-test-technique.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/sertifikat-qa-test-technique.pdf"
  },
  {
    title: "QA Introduction",
    issuer: "Pelatihan Daring",
    date: "2025",
    category: "QA & Audit",
    image: "assets/images/sertifikat-qa-introduction.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/sertifikat-qa-introduction.pdf"
  },
  {
    title: "QA in Software Development Life Cycle (SDLC)",
    issuer: "Pelatihan Daring",
    date: "2025",
    category: "QA & Audit",
    image: "assets/images/sertifikat-qa-sdlc.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/sertifikat-qa-sdlc.pdf"
  },
  {
    title: "Analisis Data Excel",
    issuer: "Pelatihan Daring",
    date: "2025",
    category: "Excel & Data",
    image: "assets/images/sertifikat-analisis-data-excel.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/sertifikat-analisis-data-excel.pdf"
  },
  {
    title: "Portfolio in MS Excel",
    issuer: "Pelatihan Daring",
    date: "2025",
    category: "Excel & Data",
    image: "assets/images/sertifikat-portfolio-excel.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/sertifikat-portfolio-excel.pdf"
  },
  {
    title: "Microsoft Excel Intermediate",
    issuer: "Pelatihan Daring",
    date: "2025",
    category: "Excel & Data",
    image: "assets/images/sertifikat-excel-intermediate.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/sertifikat-excel-intermediate.pdf"
  },
  {
    title: "Microsoft Excel Basic",
    issuer: "Pelatihan Daring",
    date: "2025",
    category: "Excel & Data",
    image: "assets/images/sertifikat-excel-basic.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/sertifikat-excel-basic.pdf"
  },
  {
    title: "Jago Project Management dari Nol",
    issuer: "Pelatihan Daring",
    date: "2025",
    category: "Project Mgmt",
    image: "assets/images/sertifikat-project-management.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/sertifikat-project-management.pdf"
  }
];