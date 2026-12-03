# Tripzap – Project UAS Pemrograman Antarmuka Pengguna

Project React/Vite yang merekonstruksi tampilan website Tripzap berdasarkan contoh template pada soal Project UAS PAP.

## Halaman

- `/` — Home 1
- `/home-two` — Home 2
- `/our-yachts` — Our Yachts
- `/popular-destinations` — Popular Destinations
- `/destinations-details` — Destinations Details
- `/our-blog` — Our Blog
- `/contact` — Contact

## Teknologi

- HTML dan JSX
- CSS eksternal
- React dan React Router
- Bootstrap 5 (CSS dan JavaScript diimpor dari package lokal, tanpa CDN)
- JavaScript

## Menjalankan project

Pastikan Node.js dan npm sudah terpasang. Buka terminal pada folder project yang berisi `package.json`, lalu jalankan:

```bash
npm install
npm run dev
```

Untuk membuat versi production:

```bash
npm run build
```

## Perbaikan yang sudah diterapkan

- Slider halaman Home memakai Bootstrap Carousel.
- Menu dropdown desktop dan mobile memakai Bootstrap Dropdown.
- Form pick-up/drop-off mempunyai ID terpisah, batas tanggal minimum yang mengikuti tanggal sekarang, validasi, dan umpan balik pencarian.
- Tombol Play membuka Bootstrap modal dan memutar video demo lokal di `public/videos/yacht-intro.mp4`.
- Tombol scroll-up berada di kiri bawah dan tombol chat berada di kanan bawah.
- Chat membuka modal Bootstrap dengan field Nama, Email, dan Isi Pesan.
- Tautan CTA utama diarahkan ke halaman yang relevan dan deskripsi layanan yang kosong sudah dilengkapi.

## Batasan fitur

Form pencarian dan formulir chat masih berupa simulasi front-end; keduanya belum tersambung ke backend, database, email, atau sistem booking. Video lokal adalah slideshow demo singkat dari foto kapal yang tersedia di aset project, bukan video promosi asli dari penyedia template.

Sebagian dekorasi dari CSS template lama masih merujuk ke URL gambar/font sumber. Karena itu, beberapa dekorasi dapat memerlukan koneksi internet.

## Catatan ZIP

Folder `node_modules` dan `dist` sengaja tidak disertakan. Setelah mengekstrak ZIP, jalankan `npm install` agar dependency dipasang sesuai sistem operasi komputer. Ubah nama folder `NIM-NAMA` menjadi NIM dan nama lengkap mahasiswa sebelum pengumpulan.
