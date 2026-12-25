// =========================================
// DATA PORTOFOLIO — Ramadhan Rizki Novri Purmayadi
// =========================================
// PENTING:
// - Ganti "assets/images/..." dan "assets/files/..." dengan file asli Anda.
// - Ganti URL placeholder USERNAME dengan username/tautan asli.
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
window.EXPERIENCES = [
  {
    id: "hisense",
    num: "01",
    title: "Admin Project — Event Project Hisense",
    shortTitle: "Event Project Hisense",
    org: "PT Nusantara Express Transportindo",
    type: "Project-Based",
    period: "Sep – Des 2025",
    image: "assets/images/ifp.jpg",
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
    image: "assets/images/coffith.jpg",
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
    image: "assets/images/ics.jpg",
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
window.TRAININGS = [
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
window.PROJECTS = [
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
  },
  {
    id: "xlsx-biaya-logistik",
    title: "Analisis Biaya Logistik",
    desc: "Workbook Excel untuk rekapitulasi dan evaluasi biaya distribusi serta pengiriman.",
    tags: ["XLSX", "Logistik", "Cost Analysis"],
    image: "assets/images/02-biaya-logistik.png",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Individu-Analisis-Biaya-Logistik.xlsx",
    linkLabel: "Unduh XLSX",
    repo: ""
  },
  {
    id: "xlsx-sales-order",
    title: "Automated Sales Order Recap",
    desc: "Rekapitulasi pesanan penjualan otomatis untuk mempercepat pencatatan dan kontrol status.",
    tags: ["XLSX", "Sales Order", "Automation"],
    image: "assets/images/03-sales-order.png",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Individu-Automated-Sales-Order-Recap.xlsx",
    linkLabel: "Unduh XLSX",
    repo: ""
  },
  {
    id: "xlsx-finance-cafe-v3",
    title: "Finance Café 30 Hari",
    desc: "Laporan keuangan operasional kafe 30 hari berbasis mutasi BCA.",
    tags: ["XLSX", "Finance", "Cashflow"],
    image: "assets/images/05-finance-cafe-v3.png",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Individu-Finance_Cafe_30Hari_BCA.xlsx",
    linkLabel: "Unduh XLSX",
    repo: ""
  },
  {
    id: "xlsx-inventori-eoq",
    title: "Manajemen Inventori & EOQ",
    desc: "Perhitungan Economic Order Quantity dan monitoring stok untuk efisiensi persediaan.",
    tags: ["XLSX", "EOQ", "Inventori"],
    image: "assets/images/07-inventori-eoq.png",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Individu-Manajemen-Inventori-EOQ.xlsx",
    linkLabel: "Unduh XLSX",
    repo: ""
  },
  {
    id: "xlsx-organisasi",
    title: "Manajemen Organisasi",
    desc: "Template administrasi, pembagian peran, dan pencatatan kegiatan organisasi.",
    tags: ["XLSX", "Organisasi", "Administrasi"],
    image: "assets/images/08-organisasi.png",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Individu-Manajemen-Organisasi.xlsx",
    linkLabel: "Unduh XLSX",
    repo: ""
  },
  {
    id: "xlsx-spesimen-pivot",
    title: "Pengiriman Spesimen (Siap Pivot)",
    desc: "Dataset pengiriman spesimen yang sudah dirapikan dan distrukturkan untuk PivotTable.",
    tags: ["XLSX", "PivotTable", "QA Data"],
    image: "assets/images/09-spesimen.png",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Individu-Pengiriman_Spesimen_Siap_Pivot.xlsx",
    linkLabel: "Unduh XLSX",
    repo: ""
  }
];

// =========================================
// SERTIFIKAT + LINK (24 FILE PDF)
// =========================================
window.CERTIFICATES = [
  {
    title: "Agregate Data in Microsoft Excel",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-agregate-data-excel.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Agregate-Data-in-Microsoft-Excel.pdf"
  },
  {
    title: "Basic Formula in Microsoft Excel",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-basic-formula-excel.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Basic-Formula-in-Microsoft-Excel.pdf"
  },
  {
    title: "Chart with Microsoft Excel",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-chart-excel.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Chart-with-Microsoft-Excel.pdf"
  },
  {
    title: "Conditional If-Else in Microsoft Excel",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-conditional-if-else-excel.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Conditional-If-Else-in-Microsoft-Excel.pdf"
  },
  {
    title: "Data Cleansing, Sort & Filter in Microsoft Excel",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-data-cleansing-excel.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Data-Cleansing,-Sort-&-Filter-in-Microsoft-Excel.pdf"
  },
  {
    title: "Data Formatting in Microsoft Excel",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-data-formatting-excel.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Data-Formatting-in-Microsoft-Excel.pdf"
  },
  {
    title: "Data Formatting",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-data-formatting.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Data-Formatting.pdf"
  },
  {
    title: "Data Visualization",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-data-visualization.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Data-Visualization.pdf"
  },
  {
    title: "Date and Time Manipulation",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-date-time-manipulation.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Date-and-Time-Manipulation.pdf"
  },
  {
    title: "Error Handling",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-error-handling.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Error-Handling.pdf"
  },
  {
    title: "Exploring Microsoft Excel Home Tab",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-excel-home-tab.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Exploring-Microsoft-Excel-Home-Tab.pdf"
  },
  {
    title: "Intermediate Math Function 1",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-math-function-1.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Intermediate-Math-Function-1.pdf"
  },
  {
    title: "Intermediate Math Function 2",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-math-function-2.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Intermediate-Math-Function-2.pdf"
  },
  {
    title: "Logical and Information Function",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-logical-information-function.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/LOGICAL-AND-INFORMATION-FUNCTION.pdf"
  },
  {
    title: "Lookup and Index Match",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-lookup-index-match.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Look-and-Index-Match.pdf"
  },
  {
    title: "Microsoft Excel Basic",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-excel-basic.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Microsoft-Excel-Basic.pdf"
  },
  {
    title: "Microsoft Excel Features",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-excel-features.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Microsoft-Excel-Features.pdf"
  },
  {
    title: "Pivot Table #1",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-pivot-table-1.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Pivot-Table-%231.pdf"
  },
  {
    title: "Pivot Table #2",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-pivot-table-2.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Pivot-Table-%232.pdf"
  },
  {
    title: "Pivot Table #3",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-pivot-table-3.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Pivot-Table-%233.pdf"
  },
  {
    title: "Pivot Table #4",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-pivot-table-4.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Pivot-Table-%234.pdf"
  },
  {
    title: "Portfolio in Microsoft Excel",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-portfolio-excel.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Portfolio-in-Microsoft-Excel.pdf"
  },
  {
    title: "Table Features",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-table-features.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Table-Features.pdf"
  },
  {
    title: "Worksheet and Workbook in Microsoft Excel",
    issuer: "Pelatihan Daring",
    date: "2026",
    category: "Excel & Data",
    image: "assets/images/sertifikat-worksheet-workbook-excel.jpg",
    fallbackImage: FALLBACK_IMG,
    link: "assets/files/Worksheet-and-Workbook-in-Microsoft-Excel.pdf"
  }
];
