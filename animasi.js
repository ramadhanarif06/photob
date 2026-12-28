(() => {
  const siap = window.gsap && window.ScrollTrigger && window.Motion && window.Lenis;
  if (!siap || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.remove('tunggu');
    return;
  }
  const semua = (s) => [...document.querySelectorAll(s)];
  gsap.registerPlugin(ScrollTrigger);

  // ===== LENIS: smooth scroll, satu detak dengan GSAP =====
  const lenis = new Lenis({ lerp: 0.1, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  window.lenis = lenis;

  // ===== GSAP: animasi pembuka =====
  document.documentElement.classList.remove('tunggu');
  gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } })
    .from('nav', { y: -90, autoAlpha: 0 })
    .from('h1', { scale: 0.7, y: 50, autoAlpha: 0, ease: 'back.out(1.6)' }, 0.15)
    .from('.lead', { y: 24, autoAlpha: 0 }, 0.45)
    .from('.grup', { scale: 0.86, autoAlpha: 0, ease: 'back.out(1.3)', duration: 1 }, 0.4)
    .from('.mulai', { y: 50, autoAlpha: 0, ease: 'back.out(1.7)' }, 0.8);

  // ===== GSAP + SCROLLTRIGGER: efek saat digulir =====
  // Hero: foto unit bergerak sedikit lebih lambat dari halaman
  const hero = { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.grup', { yPercent: 9, ease: 'none', scrollTrigger: hero });

  // Judul tiap bagian
  for (const j of semua('#paket h2, #video h2, #banding h2, #simulasi h2, #kontak h2')) {
    gsap.from(j, { y: 50, autoAlpha: 0, duration: 0.8, ease: 'back.out(1.6)', scrollTrigger: { trigger: j, start: 'top 88%' } });
  }

  // Koran A3, foto 4R, dan strip meluncur masuk, lalu label ukurannya muncul
  const svg = '.cetak svg';
  gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 78%' }, defaults: { ease: 'back.out(1.3)', duration: 0.9 } })
    .from(`${svg} > g:nth-of-type(1)`, { x: -160, rotation: -22, autoAlpha: 0, transformOrigin: '50% 50%' })
    .from(`${svg} > g:nth-of-type(2)`, { x: 130, rotation: 34, autoAlpha: 0, transformOrigin: '50% 50%' }, 0.2)
    .from(`${svg} > g:nth-of-type(3)`, { x: 110, rotation: -40, autoAlpha: 0, transformOrigin: '50% 50%' }, 0.35)
    .from(`${svg} > g:nth-of-type(4) text`, { autoAlpha: 0, y: 10, stagger: 0.06, duration: 0.4, ease: 'power2.out' }, 0.8);

  // Batang simulasi tumbuh dari kiri
  gsap.from('.untung > div', { y: 26, autoAlpha: 0, stagger: 0.1, duration: 0.6, scrollTrigger: { trigger: '.hasil', start: 'top 80%' } });
  gsap.fromTo('.bar p', { clipPath: 'inset(0 100% 0 0 round 0 18px 18px 0)' }, {
    clipPath: 'inset(0 0% 0 0 round 0 18px 18px 0)', duration: 1.1, stagger: 0.18, ease: 'power3.inOut', clearProps: 'clipPath',
    scrollTrigger: { trigger: '.bar', start: 'top 82%' },
  });

  // Garis langkah pemesanan tersambung mengikuti guliran
  const langkah = semua('.langkah li');
  gsap.fromTo(langkah, { '--garis': 0 }, {
    '--garis': 1, ease: 'none', stagger: 1, duration: 1,
    scrollTrigger: { trigger: '.langkah', start: 'top 75%', end: 'bottom 65%', scrub: 0.5 },
  });

  // Mesin di bagian penutup naik
  gsap.from('#kontak > img', { y: 170, ease: 'none', scrollTrigger: { trigger: '#kontak', start: 'top bottom', end: 'top 25%', scrub: 0.6 } });

  // ===== MOTION: kartu masuk =====
  const { animate, inView, hover, press, stagger } = Motion;
  const pegas = { type: 'spring', stiffness: 170, damping: 19 };
  const masuk = (el, dari, jeda = 0) => {
    el.style.opacity = 0;
    inView(el, () => { animate(el, { opacity: [0, 1], ...dari }, { ...pegas, delay: jeda, opacity: { duration: 0.35, delay: jeda } }); }, { amount: 0.12 });
  };
  const lebar = matchMedia('(min-width: 801px)').matches;
  semua('article').forEach((k, i) => {
    masuk(k, { y: [90, 0], rotate: [lebar ? (i - 1) * 5 : 0, 0] }, lebar ? i * 0.12 : 0);
    const isi = k.querySelectorAll('li');
    isi.forEach((li) => { li.style.opacity = 0; });
    inView(k.querySelector('ol'), () => { animate(isi, { opacity: [0, 1], x: [-14, 0] }, { duration: 0.3, delay: stagger(0.04, { startDelay: lebar ? 0.25 + i * 0.12 : 0 }) }); }, { amount: 0.1 });
  });
  semua('.deret figure').forEach((k, i) => masuk(k, { y: [90, 0], rotate: [lebar ? (i - 1) * 6 : 0, 0] }, lebar ? i * 0.12 : 0));
  masuk(document.querySelector('.tabel'), { y: [70, 0] });
  semua('#faq .kaca').forEach((k, i) => masuk(k, { y: [70, 0] }, lebar ? i * 0.12 : 0));

  // ===== MOTION: hover dan tekan =====
  // Kartu miring mengikuti posisi kursor, foto unit membesar
  semua('article').forEach((k) => {
    const foto = k.querySelectorAll('.foto img');
    hover(k, () => {
      animate(k, { y: -12, scale: 1.02 }, pegas);
      animate(foto, { scale: 1.08, y: -6 }, { ...pegas, delay: stagger(0.05) });
      const gerak = (e) => {
        const r = k.getBoundingClientRect();
        animate(k, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 7, rotateX: (0.5 - (e.clientY - r.top) / r.height) * 5, transformPerspective: 1100 }, { duration: 0.25 });
      };
      k.addEventListener('pointermove', gerak);
      return () => {
        k.removeEventListener('pointermove', gerak);
        animate(k, { y: 0, scale: 1, rotateX: 0, rotateY: 0 }, pegas);
        animate(foto, { scale: 1, y: 0 }, pegas);
      };
    });
  });
  semua('.putar').forEach((v) => {
    const tombol = v.querySelector('svg'), unit = v.querySelector('img');
    hover(v, () => {
      animate(v, { y: -10 }, pegas); animate(tombol, { scale: 1.18 }, pegas); animate(unit, { scale: 1.07 }, pegas);
      return () => { animate(v, { y: 0 }, pegas); animate([tombol, unit], { scale: 1 }, pegas); };
    });
  });
  semua('.btn').forEach((b) => {
    const cepat = { type: 'spring', stiffness: 420, damping: 18 };
    hover(b, () => { animate(b, { scale: 1.05, y: -3 }, cepat); return () => animate(b, { scale: 1, y: 0 }, cepat); });
    press(b, () => { animate(b, { scale: 0.95, y: 3 }, cepat); return () => animate(b, { scale: 1, y: 0 }, cepat); });
  });

  // Posisi pemicu dihitung ulang setelah font dan gambar selesai dimuat
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  semua('img[loading=lazy]').forEach((g) => { if (!g.complete) g.addEventListener('load', () => ScrollTrigger.refresh(), { once: true }); });
})();
