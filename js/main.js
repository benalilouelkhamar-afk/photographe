/* Hatim Photographe — maquette · JS vanilla */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const WA = '212775936855';
  const TZ = 'Africa/Casablanca';

  /* ---------- Portfolio (ajoutez vos photos ici) ---------- */
  const PHOTOS = [
    { src: 'nuit-facade', cat: 'nuit', alt: 'Portrait de nuit devant la façade dorée de Hassan II', cap: 'Façade', exif: 'f/2.8 · 1/160', pick: true },
    { src: 'jour-zellige', cat: 'jour', alt: 'Portrait souriant devant une rosace de zellige', cap: 'Zellige', exif: 'f/4 · 1/500' },
    { src: 'nuit-duo-minaret', cat: 'nuit duo', alt: 'Deux amis devant le minaret illuminé', cap: 'Duo · minaret', exif: 'f/2.8 · 1/125' },
    { src: 'jour-couple-arches', cat: 'jour duo', alt: 'Couple sous les arches en pierre de la mosquée', cap: 'Couple · arches', exif: 'f/3.2 · 1/400', pick: true },
    { src: 'nuit-maroc', cat: 'nuit', alt: 'Visiteuse avec deux ballons cœur aux couleurs du Maroc', cap: 'Visiteuse', exif: 'f/2.8 · 1/160' },
    { src: 'nuit-arches', cat: 'nuit', alt: 'Portrait sous les grandes arches intérieures, de nuit', cap: 'Sous les arches', exif: 'f/2 · 1/100' },
    { src: 'jour-minaret', cat: 'jour', alt: 'Portrait de jour devant le minaret et le toit vert', cap: 'Minaret · jour', exif: 'f/5.6 · 1/800' },
    { src: 'nuit-rambarde', cat: 'nuit', alt: 'Portrait accoudé à la rambarde, façade dorée en fond', cap: 'Rambarde', exif: 'f/2.8 · 1/200', pick: true },
    { src: 'nuit-esplanade', cat: 'nuit', alt: 'Portrait accoudé à la rambarde, minaret en fond', cap: 'Esplanade', exif: 'f/2.8 · 1/200' },
    { src: 'nuit-minaret', cat: 'nuit', alt: 'Portrait accroupi devant le minaret illuminé', cap: 'Minaret · nuit', exif: 'f/2.8 · 1/160' }
  ];

  const sheet = $('#sheet');
  if (sheet) {
    sheet.innerHTML = PHOTOS.map((p, i) => `
      <figure class="frame${p.pick ? ' is-picked' : ''}" data-cat="${p.cat}" data-i="${i}" tabindex="0" role="button" aria-label="Agrandir : ${p.alt}">
        <img src="img/${p.src}-s.jpg" alt="${p.alt}" width="600" height="800" loading="lazy" decoding="async">
        <figcaption><span><b>${String(i + 1).padStart(2, '0')}A</b> ${p.cap}</span><span>${p.exif}</span></figcaption>
      </figure>`).join('');
  }

  /* filtres */
  $$('.chip').forEach(ch => ch.addEventListener('click', () => {
    $$('.chip').forEach(c => { c.classList.toggle('is-on', c === ch); c.setAttribute('aria-selected', c === ch); });
    const f = ch.dataset.f;
    $$('.frame').forEach(fr => fr.classList.toggle('is-hidden', f !== 'all' && !fr.dataset.cat.split(' ').includes(f)));
  }));

  /* ---------- Lightbox ---------- */
  const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let cur = 0, lastFocus = null;
  const visible = () => $$('.frame:not(.is-hidden)').map(f => +f.dataset.i);
  const show = i => {
    cur = i; const p = PHOTOS[i];
    lbImg.src = `img/${p.src}.jpg`; lbImg.alt = p.alt;
    lbCap.textContent = `${String(i + 1).padStart(2, '0')}A — ${p.cap} · ${p.exif}`;
  };
  const open = i => { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
  const step = d => { const v = visible(); const k = v.indexOf(cur); show(v[(k + d + v.length) % v.length]); };
  sheet && sheet.addEventListener('click', e => { const f = e.target.closest('.frame'); f && open(+f.dataset.i); });
  sheet && sheet.addEventListener('keydown', e => { const f = e.target.closest('.frame'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+f.dataset.i); } });
  $('#lbClose').addEventListener('click', close);
  $('#lbPrev').addEventListener('click', () => step(-1));
  $('#lbNext').addEventListener('click', () => step(1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  let tx = null;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1); tx = null; });

  /* ---------- Header, menu, barre mobile ---------- */
  const top = $('#top'), burger = $('#burger'), nav = $('#nav'), mbar = $('#mbar'), book = $('#reserver');
  const onScroll = () => {
    const y = scrollY;
    top.classList.toggle('is-scrolled', y > 30);
    const r = book.getBoundingClientRect();
    const inBook = r.top < innerHeight * .6 && r.bottom > 0;
    mbar.classList.toggle('is-on', y > innerHeight * .6 && !inBook);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setMenu = o => { burger.setAttribute('aria-expanded', o); nav.classList.toggle('is-open', o); document.body.style.overflow = o ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Reveal au scroll ---------- */
  const rvEls = $$('.sec-head, .about__img, .about__body, .ticket, .steps__list li, .q, .light__img, .almanac, .form, .contact, .sheet');
  rvEls.forEach(el => el.classList.add('rv'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rvEls.forEach(el => io.observe(el));
  } else rvEls.forEach(el => el.classList.add('in'));

  /* ---------- Petit effet 3D sur le viseur (desktop) ---------- */
  const vf = $('[data-tilt]');
  if (vf && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const hero = $('.hero');
    hero.addEventListener('mousemove', e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      vf.style.setProperty('--ry', `${x * 6}deg`); vf.style.setProperty('--rx', `${-y * 6}deg`);
    });
    hero.addEventListener('mouseleave', () => { vf.style.setProperty('--ry', '0deg'); vf.style.setProperty('--rx', '0deg'); });
  }

  /* ---------- Soleil à Casablanca (calcul astronomique simplifié) ---------- */
  const LAT = 33.6084, LON = -7.6325, RAD = Math.PI / 180;
  // Heure (Date) où le soleil passe à l'altitude h (degrés) le soir du jour donné
  function sunEvening(date, h) {
    const noon = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 12);
    const jd = noon / 864e5 + 2440587.5;
    const n = Math.round(jd - 2451545 + 0.0008);
    const Js = n - LON / 360;
    const M = (357.5291 + 0.98560028 * Js) % 360;
    const C = 1.9148 * Math.sin(M * RAD) + 0.02 * Math.sin(2 * M * RAD) + 0.0003 * Math.sin(3 * M * RAD);
    const L = (M + C + 180 + 102.9372) % 360;
    const Jt = 2451545 + Js + 0.0053 * Math.sin(M * RAD) - 0.0069 * Math.sin(2 * L * RAD);
    const dec = Math.asin(Math.sin(L * RAD) * Math.sin(23.4397 * RAD));
    const cosW = (Math.sin(h * RAD) - Math.sin(LAT * RAD) * Math.sin(dec)) / (Math.cos(LAT * RAD) * Math.cos(dec));
    const w = Math.acos(Math.max(-1, Math.min(1, cosW))) / RAD;
    return new Date((Jt + w / 360 - 2440587.5) * 864e5);
  }
  const fmt = d => d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: TZ });
  const fmtDay = d => d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', timeZone: TZ });
  const dayKey = d => d.toLocaleDateString('en-CA', { timeZone: TZ });

  const alm = $('#almanac');
  if (alm) {
    const now = new Date(), rows = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(now.getTime() + i * 864e5);
      const g = sunEvening(d, 6), s = sunEvening(d, -0.833), b = sunEvening(d, -6);
      rows.push(`<div class="almanac__row${i === 0 ? ' is-today' : ''}" role="row"><span role="cell">${fmtDay(d)}</span><span role="cell">${fmt(g)}</span><span role="cell">${fmt(s)}</span><span role="cell">${fmt(s)}–${fmt(b)}</span></div>`);
    }
    alm.innerHTML = rows.join('');
  }

  const tick = () => {
    const now = new Date();
    $('#clockTime').textContent = fmt(now);
    let g = sunEvening(now, 6), s = sunEvening(now, -0.833);
    let label;
    if (now < g) label = `Golden hour à ${fmt(g)}`;
    else if (now < s) label = 'Golden hour en cours ✦';
    else { const t = new Date(now.getTime() + 864e5); label = `Golden hour demain ${fmt(sunEvening(t, 6))}`; }
    $('#clockNext').textContent = label;
  };
  tick(); setInterval(tick, 30000);

  /* ---------- Formulaire -> WhatsApp ---------- */
  const form = $('#bookForm');
  const dateIn = $('#f-date');
  if (dateIn) dateIn.min = dayKey(new Date());
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = (fd.get('name') || '').trim();
    const field = $('#f-name').closest('.field');
    if (!name) { field.classList.add('is-error'); $('#f-name').focus(); return; }
    field.classList.remove('is-error');
    const date = fd.get('date') ? new Date(fd.get('date') + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) : 'à définir';
    const lines = [
      `Salam Hatim, je suis ${name}.`,
      `Je voudrais réserver une séance : ${fd.get('type')}.`,
      `Date souhaitée : ${date} (${fd.get('moment')}).`
    ];
    const msg = (fd.get('msg') || '').trim();
    if (msg) lines.push(`Mon idée : ${msg}`);
    lines.push('(Message envoyé depuis votre site)');
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });

  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
