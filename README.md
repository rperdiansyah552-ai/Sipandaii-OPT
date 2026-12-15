# SIPANDAI-OPT — Prototype Aplikasi

Prototype web interaktif untuk demonstrasi konsep inovasi SIPANDAI-OPT.

## Publikasikan melalui GitHub Pages
1. Ekstrak ZIP ini.
2. Buat repository baru di GitHub, misalnya `sipandai-opt`.
3. Unggah `index.html`, `style.css`, dan `app.js` ke bagian utama (root) repository.
4. Pastikan folder `assets` (jika sudah ada pada repository) tetap berada di root repository; jangan pindahkan file HTML/CSS/JS ke dalam folder tersebut.
5. Buka **Settings → Pages**.
6. Pada **Build and deployment**, pilih **Deploy from a branch**.
7. Pilih branch `main` dan folder `/ (root)`, lalu tekan **Save**.
8. Tunggu GitHub menerbitkan situs. Alamat situs akan tampil di halaman Pages.

## Batasan prototype
- Suhu, kelembapan, jumlah serangga, notifikasi, dan riwayat merupakan DATA SIMULASI.
- Tombol pembaruan hanya mengubah angka simulasi di browser.
- Unggah foto hanya memperlihatkan pratinjau dan alur demonstrasi; belum menjalankan AI.
- Menu Smart Recommendation memberikan panduan awal edukatif berdasarkan pilihan OPT; bukan diagnosis otomatis dan perlu verifikasi lapangan.
- Belum terhubung ke sensor, ESP32, kamera perangkap, server, atau database.

## Fitur Smart Recommendation
Menu ini menyajikan langkah pemeriksaan, pemantauan, pencegahan, dan opsi tindak lanjut berbasis prinsip PHT untuk beberapa kondisi contoh pada sawit, sagu, dan karet. Panduan bersifat umum dan harus dikonfirmasi dengan petugas perlindungan tanaman serta kondisi lapangan.

## Agar data menjadi aktual
Diperlukan sensor lingkungan, mikrokontroler (misalnya ESP32), kamera/perangkap sesuai OPT sasaran, koneksi internet, backend/API, database, serta model AI yang dilatih dan divalidasi menggunakan dataset OPT yang relevan.

**Keterangan untuk poster:** “Prototype SIPANDAI-OPT merupakan gambaran awal aplikasi. Pengaktifan pemantauan aktual memerlukan perangkat sensor, kamera/perangkap OPT, mikrokontroler, koneksi internet, server, dan integrasi model AI.”
