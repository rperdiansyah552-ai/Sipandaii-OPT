# SIPANDAI-OPT — Web app untuk GitHub Pages

## Yang sudah berfungsi pada versi ini
- Landing page acara dengan logo dan identitas peserta.
- Foto perkebunan dan foto OPT yang diberikan pengguna sebagai aset visual.
- Navigasi responsif dan panduan penggunaan.
- Formulir pencatatan observasi sawit, sagu, dan karet.
- Penyimpanan riwayat pada browser dengan `localStorage`.
- Ekspor riwayat ke CSV.
- Unggah foto dan pratinjau.
- Integrasi inferensi model gambar Teachable Machine (aktif setelah URL model terlatih dimasukkan).
- Integrasi pembacaan sensor melalui endpoint REST JSON (aktif setelah endpoint perangkat tersedia).

## Publikasi ke GitHub Pages
1. Ekstrak ZIP.
2. Buat repository GitHub bernama `sipandai-opt`.
3. Unggah seluruh isi folder ini, termasuk folder `assets`, ke root repository.
4. Buka Settings → Pages.
5. Pilih Deploy from a branch, branch `main`, folder `/ (root)`, lalu Save.
6. Tunggu alamat GitHub Pages muncul.

## Mengaktifkan AI deteksi OPT sungguhan
Aplikasi ini memakai format model gambar Teachable Machine. Model harus dilatih terlebih dahulu menggunakan dataset foto OPT yang sudah diberi label dan diverifikasi. Buat dan publikasikan model image project, lalu salin URL model. Buka `config.js` dan isi:
```js
imageModelUrl: "https://teachablemachine.withgoogle.com/models/ID_MODEL/"
```
Setelah push perubahan ke GitHub, muat ulang situs. Model akan dimuat di browser dan melakukan prediksi pada foto unggahan. Hasil prediksi adalah indikasi, bukan diagnosis final. Kualitas hasil bergantung pada kualitas dan cakupan dataset serta validasi lapangan.

**Penting:** Jangan mengklaim AI sudah aktif sebelum URL model yang valid terpasang dan diuji. Jangan melatih model hanya dengan satu atau dua foto. Dataset perlu mencakup beberapa kelas OPT dan kelas pembanding/non-OPT, variasi usia/fase, bagian tanaman, pencahayaan, jarak, dan kondisi lapangan. Pisahkan data latih dan uji.

## Menghubungkan sensor IoT sungguhan
Siapkan perangkat (misalnya ESP32 + sensor lingkungan/kelembapan tanah), firmware, jaringan, dan backend/API yang dapat diakses melalui HTTPS. Endpoint harus mengembalikan JSON seperti:
```json
{
  "temperature": 29.1,
  "humidity": 78,
  "soil_moisture": 61,
  "updated_at": "2026-12-15T10:00:00Z"
}
```
Isi `sensorApiUrl` pada `config.js` dengan URL endpoint HTTPS. Browser akan mengambil data berkala. Endpoint perlu mengizinkan CORS untuk domain GitHub Pages.

## Batasan dan privasi
- Riwayat observasi tersimpan lokal pada browser yang digunakan; belum tersinkron ke akun/server dan dapat hilang jika data situs dihapus.
- Jangan memasukkan API secret/password ke `config.js` karena file frontend publik.
- Model AI, endpoint sensor, perangkat fisik, dan backend belum disediakan dalam paket ini. Integrasi hanya aktif setelah komponen tersebut tersedia.
- Data dan hasil AI harus divalidasi oleh petugas/ahli dan tidak menggantikan pengamatan lapangan atau prinsip PHT.
