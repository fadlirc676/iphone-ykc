# iPhone YKC — Website Toko iPhone Second

![HTML](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-orange) ![Static](https://img.shields.io/badge/hosting-GitHub%20Pages-blue)

**Live:** https://fadlirc676.github.io/iphone-ykc/

Website katalog untuk toko iPhone second. Saya merancang tampilannya (UI design) lalu mengimplementasikannya sebagai situs statis yang cepat dan bisa dihosting gratis. Tujuannya mengubah pengunjung menjadi chat WhatsApp yang **sudah membawa konteks**: unit mana yang diminati, kondisi iPhone lama, dan estimasi harganya.

## Halaman & fitur

| Halaman | Fitur |
|---|---|
| `index.html` | Hero, kategori, **pencari iPhone sesuai budget** (budget/seri/storage/grade), katalog dengan filter seri dan sort, penjelasan grade, flash sale dengan **countdown**, estimasi tukar tambah cepat, **simulasi cicilan** (harga, DP, tenor), cara belanja, testimoni, FAQ, peta lokasi |
| `tukar-tambah.html` | Form trade-in: model, storage, kondisi, baterai, kelengkapan → estimasi harga iPhone lama, selisih bayar ke unit tujuan, lalu **pesan WhatsApp otomatis** berisi semua data |
| `detail.html?id=…` | Detail unit: grade, harga, cicilan 12x, varian storage, hasil pengecekan unit, produk serupa (harga terdekat) |

## Cara mengisi data asli

Semua konten toko ada di **satu file**: [`data.js`](data.js). Tidak perlu menyentuh HTML.

```js
store: { whatsapp: "6281234567890", address: "Jl. ...", hours: "09.00–21.00", mapsEmbed: "https://www.google.com/maps/embed?..." },
units: [{ id: "ip13-128-b", series: "iPhone 13", storage: "128GB", battery: 86, grade: "B", price: 6300000, photo: "img/ip13.jpg" }],
tradeIn: { "iPhone 13": 5300000 },   // harga dasar beli
DEMO_MODE: false                      // matikan label "harga contoh"
```

## Logika estimasi tukar tambah

```
estimasi = harga_dasar[model] × faktor_kondisi × faktor_kelengkapan × faktor_storage
           × (1 − 1,2% per poin baterai di bawah 85%, maksimum −25%)
dibulatkan ke Rp 50.000
```

Simulasi cicilan memakai bunga flat: `(pokok + pokok × bunga × tenor) ÷ tenor`, dengan pokok = harga − DP.

## Keputusan teknis

- **Tanpa framework dan tanpa build step.** Pemilik toko atau admin non-teknis cukup mengedit `data.js` lalu push.
- **WhatsApp sebagai "checkout".** Toko kecil menutup transaksi lewat chat. Situs ini tidak membangun keranjang belanja, tapi mengirim pesan yang sudah terstruktur ke admin.
- **Semua input di-escape** sebelum dirender (mencegah XSS dari data katalog).

> Status: harga, stok, testimoni, dan alamat masih placeholder atau contoh sampai diisi data toko yang asli.
