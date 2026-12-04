// =====================================================================
//  KONFIGURASI TOKO — ubah file ini saja untuk mengisi data asli.
//  Semua nilai bertanda null / "[...]" akan tampil sebagai placeholder.
//  DEMO_MODE = true menampilkan label "harga contoh" di halaman.
// =====================================================================
window.YKC = {
  DEMO_MODE: true,
  store: {
    name: "iPhone YKC",
    whatsapp: null,            // contoh: "6281234567890" (format internasional, tanpa +)
    instagram: "[@AKUN]",
    address: "[ALAMAT LENGKAP]",
    hours: "[JAM BUKA]",
    mapsEmbed: null,           // URL embed Google Maps (src dari iframe)
    mapsLink: null,            // URL "Petunjuk Arah"
    promo: "[PROMO BULAN INI]",
    warranty: "[LAMA GARANSI]",
    shipping: "[AREA PENGIRIMAN]",
    checks: "[DETAIL PENGECEKAN]",
    payment: "[METODE PEMBAYARAN]",
  },
  flashSale: { name: "[NAMA PROMO]", until: null }, // until: "2026-12-31T23:59:00+07:00"
  installment: { monthlyRate: 0.0199, tenors: [3, 6, 12] }, // bunga flat per bulan (contoh)
  grades: {
    A: "Fisik mulus, [KRITERIA GRADE A].",
    B: "Lecet halus pemakaian, [KRITERIA GRADE B].",
    C: "Ada bekas pemakaian terlihat, [KRITERIA GRADE C].",
  },
  categories: [
    ["iPhone Second", "[JUMLAH] unit"], ["iPhone Baru", "[JUMLAH] unit"], ["iPad", "[JUMLAH] unit"],
    ["Apple Watch", "[JUMLAH] unit"], ["Aksesori", "[JUMLAH] item"],
  ],
  // Stok unit. price dalam rupiah. photo: path gambar (opsional).
  units: [
    { id: "ip15-128-a", series: "iPhone 15", storage: "128GB", color: "Black", battery: 95, set: "Fullset", grade: "A", price: 10500000, photo: null },
    { id: "ip14-128-a", series: "iPhone 14", storage: "128GB", color: "Midnight", battery: 89, set: "Fullset", grade: "A", price: 8200000, photo: null },
    { id: "ip13-128-b", series: "iPhone 13", storage: "128GB", color: "Blue", battery: 86, set: "Unit saja", grade: "B", price: 6300000, photo: null },
    { id: "ip13-256-a", series: "iPhone 13", storage: "256GB", color: "Starlight", battery: 90, set: "Fullset", grade: "A", price: 7400000, photo: null },
    { id: "ip12-64-b", series: "iPhone 12", storage: "64GB", color: "White", battery: 84, set: "Fullset", grade: "B", price: 4600000, photo: null },
    { id: "ip11-64-c", series: "iPhone 11", storage: "64GB", color: "Black", battery: 80, set: "Unit saja", grade: "C", price: 3300000, photo: null },
  ],
  // Harga dasar beli (trade-in) untuk iPhone lama, kondisi Mulus + fullset + baterai >= 85%.
  tradeIn: {
    "iPhone 11": 2800000, "iPhone 12": 3900000, "iPhone 13": 5300000,
    "iPhone 14": 7000000, "iPhone 15": 9000000,
  },
  tradeInFactors: {
    condition: { "Mulus": 1, "Lecet halus": 0.9, "Lecet/dent": 0.78, "Retak": 0.6 },
    set: { "Fullset": 1, "Unit + charger": 0.97, "Unit saja": 0.94 },
    storage: { "64GB": 0.95, "128GB": 1, "256GB": 1.08, "512GB": 1.15 },
  },
  testimonials: [
    ["[TESTIMONI PEMBELI]", "[NAMA]", "[UNIT YANG DIBELI]"],
    ["[TESTIMONI PEMBELI]", "[NAMA]", "[UNIT YANG DIBELI]"],
    ["[TESTIMONI PEMBELI]", "[NAMA]", "[UNIT YANG DIBELI]"],
  ],
  faq: [
    ["Apakah iPhone second bergaransi?", "[JAWABAN GARANSI]"],
    ["Bagaimana cara tukar tambah?", "[JAWABAN TUKAR TAMBAH]"],
    ["Apakah bisa dicicil?", "[JAWABAN CICILAN]"],
    ["Bisa COD atau dikirim ke luar kota?", "[JAWABAN PENGIRIMAN]"],
  ],
};
