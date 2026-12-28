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

Kalau `style.css`, `script.js`, `lacak.js`, atau `animasi.js` diubah, ganti juga angka `?v=...` di `index.html`. Tanpa itu, browser pengunjung bisa memakai file lama dan tampilannya berantakan.

## Penghitung pengunjung dan klik WhatsApp

Isi ID di baris atas `lacak.js`. Selama kosong, tidak ada data yang dikirim ke mana pun.

- `GA4`: Google Analytics, bentuknya `G-XXXXXXXXXX`.
- `META_PIXEL` dan `TIKTOK_PIXEL`: hanya kalau memasang iklan.

Klik WhatsApp tercatat sebagai `wa_ipad`, `wa_newspaper`, `wa_photobox`, atau `wa_umum`.

## Kalau alamat web berubah

Ganti `https://ramadhanarif06.github.io/photob/` di bagian atas `index.html` (`og:url` dan `og:image`), supaya gambar pratinjau link tetap muncul.
