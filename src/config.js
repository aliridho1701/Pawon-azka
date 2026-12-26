/**
 * Pawon Azka — file konfigurasi pusat.
 *
 * Ganti data di file ini untuk memperbarui:
 * - nomor WhatsApp
 * - harga paket
 * - foto menu
 * - teks kontak
 *
 * Semua bagian situs membaca data dari sini.
 */

export const siteConfig = {
  brand: {
    name: "Pawon Azka",
    tagline: "Catering rumahan yang rapi, hangat, dan siap antar",
    serviceArea: "Kota Pasuruan dan sekitarnya",
    serviceAreaShort: "Kota Pasuruan & sekitarnya",
  },

  /**
   * PLACEHOLDER — ganti dengan nomor WhatsApp asli pemilik.
   * Format internasional tanpa tanda +, contoh: 6281234567890
   */
  whatsappNumber: "6281234567890",
  whatsappDisplay: "0812-3456-7890",
  isPlaceholderContact: true,

  orderLeadDays: 2,
  currency: "IDR",

  hero: {
    badge: "Melayani Kota Pasuruan & sekitarnya",
    headline: "Tumpeng, Prasmanan & Nasi Kotak yang hangat untuk acara Anda",
    subheadline:
      "Dari syukuran keluarga sampai jamuan kantor, Pawon Azka memasak hidangan rumahan yang rapi, higienis, dan siap diantar ke seluruh Kota Pasuruan serta wilayah sekitarnya.",
    primaryCta: "Lihat Paket",
    secondaryCta: "Pesan via WhatsApp",
    image: "/images/tumpeng-tampah.jpg",
    imageAlt: "Tumpeng tampah lengkap dengan lauk pauk khas Indonesia",
    highlights: [
      { label: "100% Halal", detail: "Dimasak higienis" },
      { label: "Antar tepat waktu", detail: "Area Pasuruan" },
      { label: "Menu fleksibel", detail: "Bisa disesuaikan" },
    ],
  },

  categories: [
    {
      id: "tumpeng",
      label: "Tumpeng",
      description: "Nasi tumpeng cantik untuk syukuran, ulang tahun, dan momen spesial.",
    },
    {
      id: "prasmanan",
      label: "Prasmanan",
      description: "Hidangan buffet lengkap, termasuk peralatan saji, untuk tamu yang lebih banyak.",
    },
    {
      id: "nasi-kotak",
      label: "Nasi Kotak",
      description: "Paket praktis untuk rapat, pengajian, dan acara yang butuh sajian rapi per orang.",
    },
  ],

  packages: [
    {
      id: "tumpeng-mini",
      category: "tumpeng",
      name: "Tumpeng Mini",
      badge: "Min. 20 porsi",
      minQty: 20,
      unit: "porsi",
      unitLabel: "porsi",
      price: 28000,
      priceNote: "per porsi",
      image: "/images/tumpeng-mini.jpg",
      imageAlt: "Tumpeng mini di tampah dengan lauk dan sambal",
      summary: "Porsi personal yang tetap meriah, cocok untuk syukuran kecil di rumah atau kantor.",
      menu: [
        "Nasi kuning tumpeng mini",
        "Ayam goreng lengkuas",
        "Telur balado",
        "Perkedel kentang",
        "Mie goreng",
        "Sambal, lalapan, dan kerupuk",
        "Buah potong",
      ],
    },
    {
      id: "tumpeng-tampah-10",
      category: "tumpeng",
      name: "Tumpeng Tampah 10 Porsi",
      badge: "1 tampah · 10 porsi",
      minQty: 1,
      unit: "tampah",
      unitLabel: "tampah",
      serves: 10,
      price: 350000,
      priceNote: "per tampah",
      image: "/images/nasi-kuning-tampah.jpg",
      imageAlt: "Nasi kuning tampah dengan ayam, telur, dan lauk tradisional",
      summary: "Satu tampah lengkap untuk keluarga atau tim kecil, siap dipotong bersama.",
      menu: [
        "Nasi kuning tumpeng",
        "Ayam goreng dan ayam bakar",
        "Empal daging",
        "Telur pindang",
        "Urap sayur",
        "Perkedel dan mie goreng",
        "Sambal, kerupuk, dan buah",
      ],
    },
    {
      id: "tumpeng-tampah-20",
      category: "tumpeng",
      name: "Tumpeng Tampah 20–25 Porsi",
      badge: "1 tampah · 20–25 porsi",
      minQty: 1,
      unit: "tampah",
      unitLabel: "tampah",
      serves: "20–25",
      price: 750000,
      priceNote: "per tampah",
      image: "/images/tumpeng-tampah.jpg",
      imageAlt: "Tumpeng tampah besar 20 sampai 25 porsi dengan lauk lengkap",
      summary: "Tampilan megah untuk syukuran besar, lengkap dengan lauk dan garnish tradisional.",
      menu: [
        "Nasi kuning tumpeng besar",
        "Ayam goreng, ayam bakar, dan rendang",
        "Telur balado",
        "Urap sayur dan perkedel",
        "Mie goreng",
        "Sambal, lalapan, dan kerupuk",
        "Buah dan garnish lengkap",
      ],
    },
    {
      id: "prasmanan-hemat",
      category: "prasmanan",
      name: "Paket Hemat",
      badge: "Min. 50 porsi",
      minQty: 50,
      unit: "porsi",
      unitLabel: "porsi",
      price: 35000,
      priceNote: "per porsi",
      includesServingware: true,
      image: "/images/prasmanan-hemat.jpg",
      imageAlt: "Hidangan prasmanan rumahan dengan nasi dan lauk pendamping",
      summary: "Pilihan ramah anggaran untuk pengajian, arisan, dan kumpul keluarga.",
      menu: [
        "Nasi putih",
        "Ayam goreng",
        "Oseng tempe",
        "Capcay sayur",
        "Sambal dan kerupuk",
        "Buah atau puding",
        "Air mineral",
        "Peralatan saji sudah termasuk",
      ],
    },
    {
      id: "prasmanan-standar",
      category: "prasmanan",
      name: "Paket Standar",
      badge: "Min. 50 porsi",
      minQty: 50,
      unit: "porsi",
      unitLabel: "porsi",
      price: 50000,
      priceNote: "per porsi",
      includesServingware: true,
      image: "/images/prasmanan-standar.jpg",
      imageAlt: "Paket prasmanan standar dengan ayam penyet dan aneka lauk",
      summary: "Menu lebih lengkap untuk hajatan dan acara kantor, tetap hangat dan rapi.",
      menu: [
        "Nasi putih dan nasi kuning",
        "Ayam bakar",
        "Daging lada hitam",
        "Ikan goreng",
        "Capcay dan mie goreng",
        "Sambal dan kerupuk",
        "Buah dan es teh",
        "Peralatan saji sudah termasuk",
      ],
    },
    {
      id: "prasmanan-spesial",
      category: "prasmanan",
      name: "Paket Spesial",
      badge: "Min. 50 porsi",
      minQty: 50,
      unit: "porsi",
      unitLabel: "porsi",
      price: 75000,
      priceNote: "per porsi",
      includesServingware: true,
      image: "/images/sate-ayam.jpg",
      imageAlt: "Sajian spesial sate ayam dengan pendamping dan minuman",
      summary: "Jamuan istimewa dengan lauk premium, cocok untuk tamu kehormatan.",
      menu: [
        "Nasi putih dan nasi kuning",
        "Ayam bakar madu",
        "Rendang sapi",
        "Udang saus tiram",
        "Sop dan mie goreng",
        "Gado-gado",
        "Puding, buah, dan minuman",
        "Peralatan saji lengkap sudah termasuk",
      ],
    },
    {
      id: "nasi-kotak-syukuran",
      category: "nasi-kotak",
      name: "Paket Syukuran",
      badge: "Min. 20 kotak",
      minQty: 20,
      unit: "kotak",
      unitLabel: "kotak",
      price: 22000,
      priceNote: "per kotak",
      image: "/images/nasi-kotak.jpg",
      imageAlt: "Nasi kotak ayam dengan lauk sederhana yang rapi",
      summary: "Nasi kotak praktis untuk syukuran, rapat, dan kegiatan komunitas.",
      menu: [
        "Nasi putih",
        "Ayam goreng",
        "Mie goreng",
        "Tempe orek",
        "Lalapan dan sambal",
        "Kerupuk dan buah",
      ],
    },
    {
      id: "nasi-kotak-spesial",
      category: "nasi-kotak",
      name: "Paket Spesial",
      badge: "Min. 20 kotak",
      minQty: 20,
      unit: "kotak",
      unitLabel: "kotak",
      price: 32000,
      priceNote: "per kotak",
      image: "/images/ayam-bakar.jpg",
      imageAlt: "Nasi kotak spesial dengan ayam bakar dan lalapan",
      summary: "Isi lebih lengkap untuk tamu yang ingin sajian lebih mengenyangkan.",
      menu: [
        "Nasi putih",
        "Ayam bakar",
        "Telur balado",
        "Capcay",
        "Sambal dan kerupuk",
        "Buah dan air mineral",
      ],
    },
    {
      id: "nasi-kotak-premium",
      category: "nasi-kotak",
      name: "Paket Premium",
      badge: "Min. 20 kotak",
      minQty: 20,
      unit: "kotak",
      unitLabel: "kotak",
      price: 45000,
      priceNote: "per kotak",
      image: "/images/nasi-kotak-premium.jpg",
      imageAlt: "Sajian premium lengkap dengan nasi, lauk, sayur, dan sambal",
      summary: "Paket paling lengkap untuk tamu VIP, seminar, dan acara resmi.",
      menu: [
        "Nasi putih atau nasi kuning",
        "Ayam bakar madu atau rendang",
        "Telur dan udang",
        "Tumis sayur",
        "Sambal dan kerupuk",
        "Buah, puding, dan air mineral",
      ],
    },
  ],

  advantages: [
    {
      title: "100% Halal & Higienis",
      text: "Bahan dan proses masak dijaga halal, dapur bersih, dan penyajian rapi sampai ke tangan tamu.",
    },
    {
      title: "Bahan Segar Pilihan",
      text: "Sayur, lauk, dan bumbu dipilih setiap hari agar rasa tetap rumahan dan menggugah selera.",
    },
    {
      title: "Pengantaran Tepat Waktu Area Pasuruan",
      text: "Pesanan diantar sesuai jam acara ke Kota Pasuruan dan wilayah sekitarnya.",
    },
    {
      title: "Menu Bisa Disesuaikan",
      text: "Ada alergi, pantangan, atau permintaan lauk tertentu? Kami bantu sesuaikan sebelum hari H.",
    },
  ],

  steps: [
    {
      title: "Pilih Paket",
      text: "Tentukan Tumpeng, Prasmanan, atau Nasi Kotak sesuai jumlah tamu dan jenis acara.",
    },
    {
      title: "Konsultasi & DP",
      text: "Chat WhatsApp untuk cek tanggal, sesuaikan menu, lalu amankan jadwal dengan uang muka.",
    },
    {
      title: "Dimasak Segar & Diantar",
      text: "Hidangan dimasak di hari acara, dikemas rapi, lalu diantar tepat waktu ke lokasi Anda.",
    },
  ],

  gallery: [
    {
      src: "/images/tumpeng-tampah.jpg",
      alt: "Tumpeng tampah lengkap di atas daun pisang",
      title: "Tumpeng Tampah",
      category: "Tumpeng",
    },
    {
      src: "/images/tumpeng-mini.jpg",
      alt: "Tumpeng mini dengan garnish dan sambal",
      title: "Tumpeng Mini",
      category: "Tumpeng",
    },
    {
      src: "/images/nasi-kuning.jpg",
      alt: "Nasi kuning dengan lauk ayam dan telur",
      title: "Nasi Kuning",
      category: "Tumpeng",
    },
    {
      src: "/images/prasmanan-standar.jpg",
      alt: "Sajian prasmanan ayam penyet dan pendamping",
      title: "Prasmanan Ayam",
      category: "Prasmanan",
    },
    {
      src: "/images/sate-ayam.jpg",
      alt: "Sate ayam dengan lalapan dan minuman",
      title: "Sate Ayam",
      category: "Prasmanan",
    },
    {
      src: "/images/rendang.jpg",
      alt: "Rendang sapi di atas daun pisang",
      title: "Rendang Sapi",
      category: "Prasmanan",
    },
    {
      src: "/images/nasi-kotak.jpg",
      alt: "Dua kotak nasi dengan ayam",
      title: "Nasi Kotak",
      category: "Nasi Kotak",
    },
    {
      src: "/images/nasi-kotak-premium.jpg",
      alt: "Sajian premium lengkap dengan nasi, lauk, dan sayur",
      title: "Paket Premium",
      category: "Nasi Kotak",
    },
    {
      src: "/images/ayam-bakar.jpg",
      alt: "Ayam bakar dengan nasi dan lalapan",
      title: "Ayam Bakar",
      category: "Lauk",
    },
    {
      src: "/images/ayam-penyet.jpg",
      alt: "Ayam penyet dengan sambal dan lalapan",
      title: "Ayam Penyet",
      category: "Lauk",
    },
    {
      src: "/images/ayam-geprek.jpg",
      alt: "Ayam geprek dengan nasi dan sayuran",
      title: "Ayam Geprek",
      category: "Lauk",
    },
    {
      src: "/images/rendang-piring.jpg",
      alt: "Rendang sapi disajikan di piring",
      title: "Rendang Piring",
      category: "Lauk",
    },
  ],

  testimonials: [
    {
      name: "Ibu Nurul Hidayah",
      place: "Bugul Kidul, Kota Pasuruan",
      event: "Syukuran rumah",
      quote:
        "Tumpeng tampahnya cantik sekali, lauknya masih hangat saat sampai. Tamu pada nambah, dan pengantarannya tepat sebelum acara dimulai.",
    },
    {
      name: "Bapak Rizal Firmansyah",
      place: "Panggungrejo, Kota Pasuruan",
      event: "Rapat kantor",
      quote:
        "Nasi kotaknya rapi, porsinya pas, dan rasanya rumahan. Untuk 60 kotak semua datang bersamaan, jadi rapat tidak tertunda.",
    },
    {
      name: "Ibu Dewi Lestari",
      place: "Purworejo, Kota Pasuruan",
      event: "Hajatan keluarga",
      quote:
        "Prasmanan Paket Standar lengkap, peralatan sajinya sudah termasuk. Kami tinggal terima beres, tamu pun nyaman mengambil makanan.",
    },
  ],

  faqs: [
    {
      question: "Berapa minimal pemesanan di Pawon Azka?",
      answer:
        "Tumpeng Mini minimal 20 porsi. Tumpeng Tampah dipesan per tampah, mulai dari 10 porsi atau 20–25 porsi. Prasmanan minimal 50 porsi, dan Nasi Kotak minimal 20 kotak.",
    },
    {
      question: "Kapan batas waktu pemesanan?",
      answer:
        "Pemesanan paling lambat H-2, yaitu dua hari sebelum acara. Untuk jumlah besar atau menu khusus, semakin awal dikonfirmasi semakin aman ketersediaan dapurnya.",
    },
    {
      question: "Apakah Pawon Azka mengantar ke seluruh Pasuruan?",
      answer:
        "Ya. Kami melayani Kota Pasuruan dan sekitarnya, termasuk wilayah Kabupaten Pasuruan. Tuliskan area atau alamat lengkap di form agar ongkos dan jam antar bisa dikonfirmasi.",
    },
    {
      question: "Bagaimana sistem pembayaran dan DP?",
      answer:
        "Setelah paket dan tanggal disepakati, pesanan dikunci dengan uang muka. Pelunasan dilakukan sebelum atau saat pengantaran, sesuai kesepakatan di WhatsApp. Nominal DP akan dikonfirmasi admin.",
    },
    {
      question: "Apakah menu bisa di-request?",
      answer:
        "Bisa. Sampaikan pantangan, tingkat pedas, atau permintaan lauk pengganti di catatan pesanan. Kami akan konfirmasi apakah request tersebut memungkinkan tanpa mengubah jadwal masak.",
    },
  ],

  nav: [
    { href: "#paket", label: "Paket" },
    { href: "#keunggulan", label: "Keunggulan" },
    { href: "#galeri", label: "Galeri" },
    { href: "#faq", label: "FAQ" },
    { href: "#pesan", label: "Pesan" },
  ],

  footerNote:
    "Nomor WhatsApp, harga, dan foto di situs ini masih contoh. Silakan ganti data asli di file src/config.js.",
};
