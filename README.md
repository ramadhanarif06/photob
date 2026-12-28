# Landing page Foto Foto Mu

Halaman statis: buka `index.html`, tidak perlu proses build.

- **Nomor WhatsApp:** ubah `NOMOR_WA` di baris atas `script.js` (format `62...`), lalu ganti juga nomornya di `index.html` (tautan `wa.me` dan footer).
- **Persentase profit simulasi:** ubah `PROFIT` di `script.js`.
- **Harga dan isi paket:** ada di `index.html`. Kalau harga berubah, ubah juga `data-modal` di bagian simulasi.
- **Video TikTok:** isi `data-video` di `index.html` dengan nomor ID dari alamat `tiktok.com/@akun/video/<ID>`. Sampulnya di `img/video1.webp` sampai `video3.webp`.
- Rancangan PDF ada di folder `rancangan/`.

## Animasi

Semua ada di `animasi.js`, library-nya disimpan di `vendor/`:

- **GSAP 3.15.1 + ScrollTrigger:** animasi pembuka dan efek saat halaman digulir.
- **Motion 15.0.3:** kartu masuk dan efek hover.
- **Lenis 1.3.32:** smooth scroll.

Animasi mati otomatis untuk pengunjung yang menyalakan "kurangi gerakan" di perangkatnya.

## Setelah mengubah file

Kalau `style.css`, `script.js`, atau `animasi.js` diubah, ganti juga angka `?v=...` di `index.html`. Tanpa itu, browser pengunjung bisa memakai file lama dan tampilannya berantakan.
