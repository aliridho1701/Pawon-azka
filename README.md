# Pawon Azka

Website catering mobile-first untuk **Pawon Azka**, melayani Kota Pasuruan dan sekitarnya. Paket yang ditampilkan: Tumpeng, Prasmanan, dan Nasi Kotak.

## Menjalankan

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Mengganti data asli

Semua nomor WhatsApp, harga, menu, dan foto ada di satu file:

`src/config.js`

Yang perlu diganti pemilik usaha:

1. `whatsappNumber` — format internasional tanpa `+`, contoh `6281234567890`
2. `whatsappDisplay` — tampilan nomor di footer
3. `packages[].price` — harga tiap paket
4. `packages[].image` dan `gallery[].src` — path foto
5. `hero.image` — foto utama

Foto contoh saat ini disimpan di `public/images/`. Ganti file itu atau ubah path di `src/config.js`.

Nomor WhatsApp, harga, dan foto di versi ini masih **placeholder**.
