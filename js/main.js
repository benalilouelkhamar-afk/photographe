/* Hatim — le photographe de l’esplanade · JS vanilla */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const WA = '212775936855';
  const TZ = 'Africa/Casablanca';

  /* ---------- Photos du fil (ajoutez les vôtres ici) ----------
     src : nom du fichier dans img/ (nom.jpg ≈1000px et nom-s.jpg ≈600px) */
  const PHOTOS = [
    { src: 'nuit-facade', cat: 'nuit', alt: 'Portrait de nuit devant la façade dorée de Hassan II', cap: 'la façade en or', when: '☾ nuit', pick: true },
    { src: 'jour-zellige', cat: 'jour', alt: 'Portrait souriant devant une rosace de zellige', cap: 'devant le zellige', when: '☀ matin' },
    { src: 'nuit-duo-minaret', cat: 'nuit duo', alt: 'Deux amis devant le minaret illuminé', cap: 'les deux frères', when: '☾ nuit' },
    { src: 'jour-couple-arches', cat: 'jour duo', alt: 'Couple sous les arches en pierre de la mosquée', cap: 'sous les arches', when: '☀ jour', pick: true },
    { src: 'nuit-maroc', cat: 'nuit', alt: 'Visiteuse avec deux ballons cœur aux couleurs du Maroc', cap: 'dima Maghrib', when: '☾ nuit' },
    { src: 'jour-minaret', cat: 'jour', alt: 'Portrait de jour devant le minaret et le toit vert', cap: 'ciel bleu', when: '☀ jour' },
    { src: 'nuit-arches', cat: 'nuit', alt: 'Portrait sous les grandes arches intérieures, de nuit', cap: 'dans les arches', when: '☾ nuit' },
    { src: 'nuit-rambarde', cat: 'nuit', alt: 'Portrait accoudé à la rambarde, façade dorée en fond', cap: 'la rambarde', when: '☾ nuit', pick: true },
    { src: 'nuit-minaret', cat: 'nuit', alt: 'Portrait accroupi devant le minaret illuminé', cap: 'minaret géant', when: '☾ nuit' },
    { src: 'nuit-esplanade', cat: 'nuit', alt: 'Portrait accoudé à la rambarde, minaret en fond', cap: 'l’esplanade', when: '☾ nuit' }
  ];
  const HEART = '<svg class="heart" viewBox="0 0 24 24" aria-label="Préférée de Hatim"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.9 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.5.8-1.3 2.3-2.5 4.4-2.5 3.7 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21Z"/></svg>';

  const track = $('#lineTrack');
  if (track) {
    track.innerHTML = PHOTOS.map((p, i) => `
      <div class="hang" data-cat="${p.cat}">
        <span class="peg" aria-hidden="true"></span>
        <figure class="pola" data-i="${i}" tabindex="0" role="button" aria-label="Agrandir : ${p.alt}">
          <img src="img/${p.src}-s.jpg" alt="${p.alt}" width="600" height="800" loading="lazy" decoding="async">
          ${p.pick ? HEART : ''}
          <figcaption class="hand">${p.cap}<small>${p.when}</small></figcaption>
        </figure>
      </div>`).join('');
  }

  /* progression + boutons + glisser à la souris */
  const bar = $('#lineBar');
  const upd = () => {
    if (!track || !bar) return;
    const max = track.scrollWidth - track.clientWidth;
    const vis = track.clientWidth / track.scrollWidth;
    bar.style.width = `${Math.max(vis * 100, 8)}%`;
    bar.style.marginLeft = max > 0 ? `${(track.scrollLeft / max) * (100 - Math.max(vis * 100, 8))}%` : '0';
  };
  if (track) {
    track.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); setTimeout(upd, 300);
    const stepW = () => (track.querySelector('.hang:not(.is-hidden)')?.offsetWidth || 260) + 28;
    $('#linePrev').addEventListener('click', () => track.scrollBy({ left: -stepW() * 2, behavior: 'smooth' }));
    $('#lineNext').addEventListener('click', () => track.scrollBy({ left: stepW() * 2, behavior: 'smooth' }));
    let down = false, sx = 0, sl = 0, moved = false;
    track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; track.classList.add('is-drag'); } track.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; track.classList.remove('is-drag'); });
    track.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  }

  /* filtres */
  $$('.tab').forEach(t => t.addEventListener('click', () => {
    $$('.tab').forEach(x => { x.classList.toggle('is-on', x === t); x.setAttribute('aria-selected', x === t); });
    const f = t.dataset.f;
    $$('.hang').forEach(h => h.classList.toggle('is-hidden', f !== 'all' && !h.dataset.cat.split(' ').includes(f)));
    track.scrollTo({ left: 0 }); upd();
  }));

  /* ---------- Lightbox ---------- */
  const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let cur = 0, lastFocus = null;
  const visible = () => $$('.hang:not(.is-hidden) .pola').map(f => +f.dataset.i);
  const show = i => { cur = i; const p = PHOTOS[i]; lbImg.src = `img/${p.src}.jpg`; lbImg.alt = p.alt; lbCap.textContent = `${p.cap} · ${p.when}`; };
  const open = i => { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
  const step = d => { const v = visible(); const k = v.indexOf(cur); show(v[(k + d + v.length) % v.length]); };
  if (track) {
    track.addEventListener('click', e => { const f = e.target.closest('.pola'); f && open(+f.dataset.i); });
    track.addEventListener('keydown', e => { const f = e.target.closest('.pola'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+f.dataset.i); } });
  }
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
  const top = $('#top'), burger = $('#burger'), nav = $('#nav'), mbar = $('#mbar'), book = $('#carte');
  const onScroll = () => {
    top.classList.toggle('is-scrolled', scrollY > 20);
    const r = book.getBoundingClientRect();
    mbar.classList.toggle('is-on', scrollY > innerHeight * .7 && !(r.top < innerHeight * .7 && r.bottom > 0));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setMenu = o => { burger.setAttribute('aria-expanded', o); nav.classList.toggle('is-open', o); document.body.style.overflow = o ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Apparition au scroll ---------- */
  const rvEls = $$('.head, .postcard, .me__photo, .me__body, .pack, .moods, .board, .steps__list li, .note, .card');
  rvEls.forEach(el => el.classList.add('rv'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    rvEls.forEach(el => io.observe(el));
  } else rvEls.forEach(el => el.classList.add('in'));

  /* ---------- Cachet de la poste : date du jour ---------- */
  const now = new Date();
  const pm = $('#pmDate');
  if (pm) pm.textContent = now.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', timeZone: TZ }).toUpperCase().replace('.', '');
  const py = $('#pmYear'); if (py) py.textContent = now.toLocaleDateString('fr-FR', { year: 'numeric', timeZone: TZ });

  /* ---------- Soleil à Casablanca (calcul astronomique simplifié) ---------- */
  const LAT = 33.6084, LON = -7.6325, RAD = Math.PI / 180;
  function sunEvening(date, h) {
    const noon = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 12);
    const n = Math.round(noon / 864e5 + 2440587.5 - 2451545 + 0.0008);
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
  const alm = $('#almanac');
  if (alm) {
    const rows = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(now.getTime() + i * 864e5);
      const g = sunEvening(d, 6), s = sunEvening(d, -0.833), b = sunEvening(d, -6);
      rows.push(`<div class="board__row${i === 0 ? ' is-today' : ''}" role="row"><span role="cell">${i === 0 ? 'Aujourd’hui' : fmtDay(d)}</span><span role="cell">${fmt(g)}</span><span role="cell">${fmt(s)}</span><span role="cell">${fmt(s)}–${fmt(b)}</span></div>`);
    }
    alm.innerHTML = rows.join('');
  }

  /* ---------- La carte -> WhatsApp ---------- */
  const form = $('#bookForm');
  const dateIn = $('#f-date');
  if (dateIn) dateIn.min = now.toLocaleDateString('en-CA', { timeZone: TZ });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = (fd.get('name') || '').trim();
    const line = $('#f-name').closest('.wline');
    if (!name) { line.classList.add('is-error'); $('#f-name').focus(); return; }
    line.classList.remove('is-error');
    const date = fd.get('date') ? new Date(fd.get('date') + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) : 'date à définir';
    const lines = [
      'Salam Hatim,',
      `je m’appelle ${name} et je voudrais une séance ${fd.get('type')}`,
      `le ${date}, plutôt ${fd.get('moment')}.`
    ];
    const msg = (fd.get('msg') || '').trim();
    if (msg) lines.push(`Mon idée : ${msg}`);
    lines.push('(envoyé depuis ton site)');
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });

  const y = $('#year'); if (y) y.textContent = now.getFullYear();
})();
