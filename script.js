// ===== PENGATURAN =====
// Isi nomor WhatsApp dengan awalan 62, tanpa spasi atau tanda +. Contoh: '6281234567890'
// Ganti juga nomor di index.html (tautan wa.me dan footer).
const NOMOR_WA = '6285747123036';
const PROFIT = 0.65; // profit bersih dari harga jual

if (NOMOR_WA) {
  for (const a of document.querySelectorAll('[data-chat]')) {
    a.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(a.dataset.chat)}`;
    if (a.dataset.wa) a.textContent = a.dataset.wa;
  }
}

// Tombol WhatsApp melayang (HP dan tablet): muncul setelah hero lewat, sembunyi di bagian penutup
const apung = document.querySelector('.wa-apung');
const terlihat = new Set();
const amati = new IntersectionObserver((daftar) => {
  for (const d of daftar) terlihat[d.isIntersecting ? 'add' : 'delete'](d.target.id);
  apung.classList.toggle('muncul', !terlihat.size);
}, { rootMargin: '-10% 0px' });
for (const id of ['hero', 'kontak']) amati.observe(document.getElementById(id));

// Simulasi balik modal
const $ = (id) => document.getElementById(id);
const angka = (n) => Math.round(n).toLocaleString('id-ID');
const paket = [...document.querySelectorAll('[data-modal]')];

function hitung() {
  const harga = +$('harga').value, sesi = +$('sesi').value, profit = harga * PROFIT;
  for (const el of [$('harga'), $('sesi')]) {
    el.style.setProperty('--p', `${((el.value - el.min) / (el.max - el.min)) * 100}%`);
  }
  $('oHarga').textContent = $('jual').textContent = `Rp${angka(harga)}`;
  $('oSesi').textContent = `${sesi} sesi`;
  $('profit').textContent = `Rp${angka(profit)}`;
  $('omset').textContent = `Rp${angka(harga * sesi)}`;
  $('harian').textContent = `Rp${angka(profit * sesi)}`;
  const terbesar = Math.max(...paket.map((p) => +p.dataset.modal));
  for (const p of paket) {
    const butuh = Math.ceil(p.dataset.modal / profit);
    p.querySelector('span').textContent = `${angka(butuh)} sesi`;
    p.querySelector('p').textContent = `${angka(Math.ceil(butuh / sesi))} hari`;
    p.querySelector('p').style.width = `${(p.dataset.modal / terbesar) * 100}%`;
  }
}
$('harga').addEventListener('input', hitung);
$('sesi').addEventListener('input', hitung);
hitung();

// Video TikTok: pemutar baru dimuat saat sampul diklik, satu video dalam satu waktu.
// data-video = nomor ID di alamat tiktok.com/@akun/video/<ID>. Kalau kosong, klik membuka TikTok.
let aktif = null;
for (const a of document.querySelectorAll('.putar')) {
  a.addEventListener('click', (e) => {
    if (!a.dataset.video) return;
    e.preventDefault();
    if (aktif) { aktif.bingkai.remove(); aktif.sampul.hidden = false; }
    const f = document.createElement('iframe');
    f.src = `https://www.tiktok.com/player/v1/${a.dataset.video}?autoplay=1&rel=0`;
    f.title = a.getAttribute('aria-label');
    f.allow = 'autoplay; fullscreen; encrypted-media';
    f.allowFullscreen = true;
    a.hidden = true;
    a.after(f);
    aktif = { bingkai: f, sampul: a };
  });
}

// Efek kaca cair: pembiasan hanya didukung browser Chromium
if (navigator.userAgentData && matchMedia('(min-width: 801px)').matches) {
  document.documentElement.classList.add('bias');
}
