/* =====================================================================
   LŪM — moteur du site (aucune dépendance)
   Le contenu se modifie dans content.js, pas ici.
   ===================================================================== */
{
const D = window.LUM || {};
/* ---------- Langue : FR / EN ----------
   Choix mémorisé ; sinon langue du navigateur. Les textes { en, fr } de content.js
   sont remplacés par la bonne langue ; les textes fixes des pages portent data-fr. */
const LANG = (() => { const w = /lum-lang=(fr|en)/.exec(window.name || ''); if (w) return w[1]; try { const s = localStorage.getItem('lum-lang'); if (s === 'fr' || s === 'en') return s; } catch {} return /^fr/i.test(navigator.language || '') ? 'fr' : 'en'; })();
const FR = LANG === 'fr';
const loc = v => Array.isArray(v) ? v.map(loc) : v && typeof v === 'object' ? (('en' in v || 'fr' in v) && Object.keys(v).every(k => k === 'en' || k === 'fr') ? (v[LANG] ?? v.en ?? v.fr) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, loc(x)]))) : v;
Object.keys(D).forEach(k => D[k] = loc(D[k]));
const UI = FR ? { open: 'Ouvrir sur', copy: "Copier l'adresse", copied: 'Adresse copiée', close: 'Fermer ✕', artist: 'Artiste', venue: 'Lieu · Date', type: 'Type' }
              : { open: 'Open on', copy: 'Copy address', copied: 'Address copied', close: 'Close ✕', artist: 'Artist', venue: 'Venue · Date', type: 'Type' };
document.documentElement.lang = LANG;
if (FR) document.querySelectorAll('[data-fr]').forEach(el => el.innerHTML = el.dataset.fr);
document.querySelectorAll('[data-lang]').forEach(b => {
  b.innerHTML = `<span${FR ? '' : ' aria-current="true"'}>EN</span><span${FR ? ' aria-current="true"' : ''}>FR</span>`;
  b.setAttribute('aria-label', FR ? 'Switch to English' : 'Passer en français');
  b.addEventListener('click', () => { const n = FR ? 'en' : 'fr'; window.name = 'lum-lang=' + n; try { localStorage.setItem('lum-lang', n); } catch {} location.reload(); });
});
/* Une photo peut être citée par son numéro de photothèque ("09") */
const LIB = D.library || {};
const pic = r => typeof r === 'string'
  ? { id: r, src: `assets/photos/${r}-l.jpg`, thumb: `assets/photos/${r}-m.jpg`, ...(LIB[r] || {}) }
  : (r && r.id && !r.src ? { ...pic(r.id), ...r } : r);
(D.photoProjects || []).forEach(p => p.photos = (p.photos || []).map(pic));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Texte : échappement + repérage des [emplacements] ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isTodo = s => /\[[^\]]+\]/.test(String(s ?? ''));
const t = s => esc(s).replace(/\[([^\]]+)\]/g, '<span class="todo" title="À remplir dans content.js">$1</span>');
const plain = s => String(s ?? '').replace(/\[([^\]]+)\]/g, '$1');
const ratioName = (w, h) => {
  const r = w / h, known = [[3,2],[2,3],[16,9],[9,16],[4,5],[5,4],[4,3],[3,4],[1,1],[2.39,1]];
  const k = known.find(([a,b]) => Math.abs(a/b - r) < .02);
  return k ? `${k[0]}:${k[1]}` : (r > 1 ? 'horizontal' : 'vertical');
};

/* ---------- Logo (SVG du titre Lūm, accent Spectre) ---------- */
let logoN = 0;
const LOGO = () => { const id = 'spx' + (logoN++); return `<svg viewBox="-17.38 -280.48 647.23 295.65" role="img" aria-label="Lūm"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="93.31" x2="261.52"><stop offset="0" stop-color="#FFB000"/><stop offset=".2" stop-color="#FF4D2E"/><stop offset=".4" stop-color="#E0218A"/><stop offset=".6" stop-color="#6A3CFF"/><stop offset=".8" stop-color="#1E9BFF"/><stop offset="1" stop-color="#20E3D2"/></linearGradient></defs><path transform="translate(-23.91 0) scale(0.33210 -0.33210)" d="M123 0Q95 32 83.5 72.5Q72 113 72 179V800H234V196Q234 120 251.0 77.5Q268 35 296 6V0Z" fill="currentColor"/><path transform="translate(61.92 0) scale(0.36900 -0.36900)" d="M243 -14Q149 -14 101.5 49.5Q54 113 54 243V528H216V264Q216 190 238.0 153.5Q260 117 305 117Q332 117 351.5 130.5Q371 144 384.5 168.5Q398 193 404.5 225.0Q411 257 411 295V528H572V214V0H444L441 163H421Q406 101 383.5 61.5Q361 22 327.0 4.0Q293 -14 243 -14Z" fill="currentColor"/><path transform="translate(277.42 0) scale(0.36900 -0.36900)" d="M62 0V341V528H189L191 373H211Q225 430 248.0 467.5Q271 505 304.0 523.5Q337 542 381 542Q427 542 457.5 522.5Q488 503 506.0 465.5Q524 428 530 373H547Q563 432 589.0 469.5Q615 507 651.0 524.5Q687 542 729 542Q774 542 807.5 524.5Q841 507 863.5 472.5Q886 438 897.0 386.5Q908 335 908 267V0H746V247Q746 300 737.5 335.0Q729 370 711.0 387.5Q693 405 665 405Q633 405 610.5 384.0Q588 363 576.5 323.0Q565 283 565 228V0H404V247Q404 300 395.5 335.0Q387 370 369.5 387.5Q352 405 323 405Q291 405 268.5 384.0Q246 363 234.5 323.0Q223 283 223 228V0Z" fill="currentColor"/><rect x="85.93" y="-270.48" width="168.21" height="31.37" fill="#FFB000" opacity=".85"/><rect x="100.69" y="-263.1" width="168.21" height="31.37" fill="#20E3D2" opacity=".85"/><rect x="93.31" y="-266.79" width="168.21" height="31.37" fill="url(#${id})"/></svg>`; };
$$('[data-logo]').forEach(el => el.insertAdjacentHTML('afterbegin', LOGO()));

/* ---------- En-tête ---------- */
const head = $('.head');
const onScroll = () => head && head.classList.toggle('solid', scrollY > 40 || !document.body.dataset.hero);
onScroll(); addEventListener('scroll', onScroll, { passive: true });
const menuBtn = $('.menuBtn');
menuBtn?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menuOpen');
  menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu';
});
$$('.nav a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menuOpen'); }));
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menuOpen')) menuBtn.click(); });

/* Transition de sortie pour les navigateurs sans View Transitions */
if (!('onpagereveal' in window) && !reduce) {
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname === location.pathname || /^(mailto|tel):/.test(a.href)) return;
    e.preventDefault(); document.body.classList.add('leaving');
    setTimeout(() => location.href = a.href, 260);
  });
  addEventListener('pageshow', () => document.body.classList.remove('leaving'));
}

/* ---------- Apparitions douces ---------- */
const io = 'IntersectionObserver' in window && !reduce
  ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' })
  : null;
const reveal = (root = document) => $$('.rv:not(.in)', root).forEach(el => io ? io.observe(el) : el.classList.add('in'));
const fadeImgs = (root = document) => $$('img[data-fade]', root).forEach(img => {
  const ok = () => img.classList.add('ok');
  img.complete && img.naturalWidth ? ok() : img.addEventListener('load', ok, { once: true });
  img.addEventListener('error', () => img.replaceWith(Object.assign(document.createElement('div'), { className: 'ph', innerHTML: '<span><b>Image introuvable</b>Vérifier le chemin dans content.js</span>' })), { once: true });
});
const settle = root => { fadeImgs(root); reveal(root); };

/* ---------- Médias ---------- */
const ph = (w = 3, h = 2, what = 'Photo') => `<div class="ph"><span><b>${what} à venir</b>Format ${ratioName(w, h)} · emplacement à remplacer</span></div>`;
const img = (p, alt, eager) => p && p.src
  ? `<img src="${esc(p.thumb || p.src)}" alt="${esc(plain(alt ?? p.alt ?? ''))}" ${p.w > 10 ? `width="${p.w}" height="${p.h}"` : ''} loading="${eager ? 'eager' : 'lazy'}" decoding="async" data-fade>`
  : ph(p?.w, p?.h);
const coverOf = pr => pr.photos?.[pr.cover || 0] || pr.photos?.[0] || { w: 3, h: 2 };
const embedURL = f => f.provider === 'instagram'
  ? `https://www.instagram.com/p/${encodeURIComponent(f.id)}/embed/`
  : f.provider === 'youtube'
  ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.id)}?autoplay=1&rel=0&modestbranding=1`
  : `https://player.vimeo.com/video/${encodeURIComponent(f.id)}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`;
/* Tous les films partagent le même cadre 16:9 et le même étalonnage ;
   la vidéo s'ouvre ensuite dans une fenêtre à son format réel (16:9 ou vertical). */
const srcName = f => f.provider === 'instagram' ? 'Instagram' : f.provider === 'vimeo' ? 'Vimeo' : 'YouTube';
const pageURL = f => f.provider === 'instagram' ? `https://www.instagram.com/p/${encodeURIComponent(f.id)}/` : f.provider === 'vimeo' ? `https://vimeo.com/${encodeURIComponent(f.id)}` : `https://www.youtube.com/watch?v=${encodeURIComponent(f.id)}`;
const thumbOf = f => f.poster || (f.provider === 'youtube' && f.id ? `https://i.ytimg.com/vi/${encodeURIComponent(f.id)}/maxresdefault.jpg` : '');
const player = (f, cls = '') => {
  if (!f.id) return `<div class="player ${cls}">${ph(16, 9, 'Vidéo')}<span class="note">Vimeo, YouTube ou Instagram · ajouter l'identifiant dans content.js</span></div>`;
  const th = thumbOf(f), vert = f.provider === 'instagram';
  return `<div class="player ${cls}"><button class="poster" data-embed="${esc(embedURL(f))}" data-vert="${vert ? 1 : ''}" data-src="${esc(srcName(f))}" data-page="${esc(pageURL(f))}" aria-label="Lire ${esc(plain(f.title))}">
    ${th ? `<img src="${esc(th)}" alt="" loading="lazy" decoding="async" onerror="if(!this.dataset.r&&this.src.includes('maxresdefault')){this.dataset.r=1;this.src=this.src.replace('maxresdefault','hqdefault')}else this.remove()">` : ''}
    <span class="pcard"><span class="macron"></span><span>${esc(f.provider === 'instagram' ? 'Instagram' : f.provider === 'vimeo' ? 'Vimeo' : 'YouTube')}</span></span>
    <span class="play"></span><span class="ptype">${t(f.type || '')}</span></button></div>`;
};
const vm = document.createElement('div');
vm.className = 'vm'; vm.setAttribute('role', 'dialog'); vm.setAttribute('aria-modal', 'true'); vm.setAttribute('aria-label', 'Lecteur vidéo');
vm.innerHTML = '<div class="bar"><span></span><span class="acts"><a class="ext" target="_blank" rel="noopener"></a><button class="close">Close ✕</button></span></div><div class="vbox"></div>';
document.body.append(vm);
let vmFrom = null;
const closeVM = () => { vm.classList.remove('open'); $('.vbox', vm).innerHTML = ''; document.documentElement.style.overflow = ''; vmFrom?.focus?.(); };
$('.close', vm).onclick = closeVM;
vm.addEventListener('click', e => { if (e.target === vm) closeVM(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && vm.classList.contains('open')) closeVM(); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-embed]'); if (!b) return;
  vmFrom = b;
  const box = $('.vbox', vm); box.className = 'vbox' + (b.dataset.vert ? ' vert' : '');
  box.innerHTML = `<iframe src="${esc(b.dataset.embed)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen title="${esc(b.getAttribute('aria-label') || 'Vidéo')}"></iframe>`;
  $('.bar span', vm).textContent = (b.getAttribute('aria-label') || '').replace(/^Lire /, '');
  const ext = $('.ext', vm); ext.href = b.dataset.page; ext.textContent = `${UI.open} ${b.dataset.src} ↗`;
  vm.classList.add('open'); document.documentElement.style.overflow = 'hidden'; $('.close', vm).focus();
});

/* ---------- Grille justifiée (ratios d'origine, rangées alignées) ---------- */
const ratioOf = p => new Promise(res => {
  if (p.w && p.h) return res(p.w / p.h);
  if (!p.src) return res(3 / 2);
  const i = new Image(); i.onload = () => res(i.naturalWidth / i.naturalHeight || 1.5); i.onerror = () => res(1.5); i.src = p.src;
});
async function justified(box, photos, onOpen) {
  const rs = await Promise.all(photos.map(ratioOf));
  const draw = () => {
    const W = box.clientWidth; if (!W) return;
    const g = W < 600 ? 8 : 12, target = W < 600 ? 0 : W < 1000 ? 300 : Math.min(460, innerHeight * .52);
    box.style.setProperty('--g', g + 'px');
    const rows = []; let row = [], sum = 0;
    rs.forEach((r, i) => {
      row.push(i); sum += r;
      if (!target || (W - g * (row.length - 1)) / sum <= target) { rows.push({ row, sum, full: true }); row = []; sum = 0; }
    });
    if (row.length) rows.push({ row, sum, full: false });
    box.innerHTML = rows.map(({ row, sum, full }) => {
      let h = (W - g * (row.length - 1)) / sum;
      if (!full) h = Math.min(h, target || h);
      return `<div class="row">${row.map(i => `<button class="cell rv" style="width:${(rs[i] * h).toFixed(2)}px;height:${h.toFixed(2)}px" data-i="${i}" aria-label="Agrandir la photo ${i + 1}">${photos[i].src ? img(photos[i]) : ph(photos[i].w, photos[i].h)}<span class="glow" aria-hidden="true"></span><span class="hov"><b>${t(photos[i].who || '')}</b><span>${t(photos[i].where || '')}</span><span>${t(photos[i].when || '')}</span></span></button>`).join('')}</div>`;
    }).join('');
    box.querySelectorAll('.rv').forEach(el => el.classList.add('in'));
    fadeImgs(box);
  };
  draw();
  let lastW = box.clientWidth;
  const ro = new ResizeObserver(() => { if (Math.abs(box.clientWidth - lastW) > 4) { lastW = box.clientWidth; draw(); } });
  ro.observe(box);
  box.addEventListener('click', e => { const c = e.target.closest('.cell'); if (c) onOpen(+c.dataset.i); });
}

/* ---------- Lightbox ---------- */
const lb = document.createElement('div');
lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Visionneuse');
lb.innerHTML = `<div class="bar"><span class="count"></span><button class="close">${UI.close}</button></div><div class="stage"><button class="nav2 prev" aria-label="Précédente">←</button><div class="pic"></div><button class="nav2 next" aria-label="Suivante">→</button></div><div class="cap"></div>`;
document.body.append(lb);
let L = { list: [], i: 0, from: null };
const show = i => {
  const n = L.list.length; L.i = (i + n) % n; const p = L.list[L.i];
  $('.count', lb).textContent = `${String(L.i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  $('.pic', lb).outerHTML = p.src
    ? `<img class="pic" src="${esc(p.src)}" alt="${esc(plain(p.alt || p.cap || ''))}">`
    : `<div class="pic ph" style="--r:${(p.w || 3) / (p.h || 2)}"><span><b>Photo à venir</b>Format ${ratioName(p.w || 3, p.h || 2)}</span></div>`;
  $('.cap', lb).innerHTML = t(p.cap || '');
  [-1, 1].forEach(d => { const q = L.list[(L.i + d + n) % n]; if (q?.src) new Image().src = q.src; });
};
const openLB = (list, i) => { L = { list, i, from: document.activeElement }; show(i); lb.classList.add('open'); document.documentElement.style.overflow = 'hidden'; $('.close', lb).focus(); };
const closeLB = () => { lb.classList.remove('open'); document.documentElement.style.overflow = ''; L.from?.focus?.(); };
$('.close', lb).onclick = closeLB;
$('.prev', lb).onclick = () => show(L.i - 1);
$('.next', lb).onclick = () => show(L.i + 1);
lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('stage')) closeLB(); });
addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLB();
  if (e.key === 'ArrowRight') show(L.i + 1);
  if (e.key === 'ArrowLeft') show(L.i - 1);
});
let sx = null;
lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
lb.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(L.i + (dx < 0 ? 1 : -1)); sx = null; });

/* ---------- Petits blocs réutilisés ---------- */
/* Mises en page de la mosaïque (12 colonnes) : [lignes, [[colonne, ligne, largeur, hauteur], …]] */
const LAY = {
  'big-left':    [8, [[0,0,6,8],[6,0,3,4],[9,0,3,4],[6,4,3,4],[9,4,3,4]]],
  'big-right':   [8, [[0,0,3,4],[3,0,3,4],[0,4,3,4],[3,4,3,4],[6,0,6,8]]],
  'big-center':  [8, [[0,0,3,4],[0,4,3,4],[3,0,6,8],[9,0,3,4],[9,4,3,4]]],
  'wide-left':   [4, [[0,0,6,4],[6,0,3,4],[9,0,3,4]]],
  'wide-center': [4, [[0,0,3,4],[3,0,6,4],[9,0,3,4]]],
  'three':       [5, [[0,0,4,5],[4,0,4,5],[8,0,4,5]]],
  'four':        [4, [[0,0,3,4],[3,0,3,4],[6,0,3,4],[9,0,3,4]]],
  'wides-big':   [8, [[0,0,6,4],[0,4,6,4],[6,0,6,8]]]
};
const projects = D.photoProjects || [];
const workTile = (pr, i) => {
  const c = coverOf(pr);
  return `<a class="work rv" href="photography.html#${esc(pr.slug)}" style="--r:${(c.w || 3)}/${(c.h || 2)}">
    <div class="frame">${img(c, `${pr.artist} — ${pr.event}`)}</div>
    <div class="meta"><div><h3>${t(pr.artist)}</h3><p class="sub">${t(pr.event)}</p></div><span class="label">${t(pr.city)}<br>${t(pr.date)}</span></div></a>`;
};
/* Un champ laissé vide ("") n'est simplement pas affiché. */
const filmCard = f => `<article class="film rv">${player(f)}<h3>${t(f.title)}</h3><div class="sub">${[f.artist, f.venue, f.date, f.type].filter(Boolean).map(x => `<span>${t(x)}</span>`).join('')}</div></article>`;
const filmFeature = f => `<article class="filmFeature rv">${player(f, 'scope')}<div class="filmMeta"><h3>${t(f.title)}</h3><dl><dt>${UI.artist}</dt><dd>${t(f.artist)}</dd></dl>${f.venue || f.date ? `<dl><dt>${UI.venue}</dt><dd>${[f.venue, f.date].filter(Boolean).map(t).join(' · ')}</dd></dl>` : ''}${f.type ? `<dl><dt>${UI.type}</dt><dd>${t(f.type)}</dd></dl>` : ''}</div></article>`;
const mailLink = m => isTodo(m) || !m ? `<span>${t(m || '[email]')}</span>` : `<a href="mailto:${esc(m)}">${esc(m)}</a>`;
const igLink = (url, handle) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener">Instagram ${t(handle || '')}</a>` : `<span>Instagram ${t(handle || '[@instagram]')}</span>`;
const memberCard = m => `<article class="member rv"><div class="frame">${img({ src: m.portrait, w: 800, h: 1000 }, `${plain(m.name)}, ${m.role}`)}</div>
  <p class="role">${esc(m.role)}</p><h3>${t(m.name)}</h3><p class="bio">${t(m.bio)}</p>
  <div class="links">${igLink(m.instagram, m.instagramHandle)}${mailLink(m.email)}</div></article>`;
const bestEmail = () => [D.site?.email, ...(D.members || []).map(m => m.email)].find(m => m && !isTodo(m));

const fill = (sel, html) => { const el = $(sel); if (el) { el.innerHTML = html; settle(el); } return el; };
const toast = msg => { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); } el.textContent = msg; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2200); };
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); toast(UI.copied); } catch { toast(b.dataset.copy); }
});
// Bouton de contact : écrit à l'adresse générale, sinon à un membre, sinon descend vers les coordonnées
$$('[data-contact]').forEach(a => { const m = bestEmail(); a.href = m ? `mailto:${m}?subject=${encodeURIComponent('Collaboration — Lūm')}` : 'contact.html#coordonnees'; });

/* Textes communs */
$$('[data-signature]').forEach(el => el.innerHTML = t(D.site?.signature));
$$('[data-intro]').forEach(el => el.innerHTML = t(D.site?.intro));
$$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
$$('[data-ig]').forEach(el => { if (D.site?.instagram) { el.href = D.site.instagram; el.hidden = false; } });



/* =================== Instagram : téléphone au centre =================== */
function igPhone() {
  const box = $('#igPhone'); if (!box) return;
  const W = D.instagramWall || {}, acc = W.accounts || [];
  /* Chaque entrée de posts : soit un identifiant Instagram (lecteur intégré d'Instagram),
     soit { video: "assets/video/xx.mp4", poster: "assets/video/xx.jpg", link: "https://www.instagram.com/reel/…/", title } (vidéo hébergée sur le site). */
  const posts = (W.posts || []).map(p => typeof p === 'string' ? { ig: p } : p);
  const hasVid = posts.some(p => p.video);
  const accHTML = a => `<a class="igAcc rv" href="${esc(a.url)}" target="_blank" rel="noopener"><span class="igRing" aria-hidden="true"><b>${esc(a.handle.replace('@', '').slice(0, 1).toUpperCase())}</b></span><span><b>${esc(a.handle)}</b><small>${esc(a.who || '')}</small></span><em>${FR ? 'Suivre' : 'Follow'} ↗</em></a>`;
  const openTxt = `${FR ? 'Ouvrir sur Instagram' : 'Open on Instagram'} ↗`;
  const slide = (p, k) => p.video
    ? `<div class="phSlide vid" data-k="${k}"><video data-src="${esc(p.video)}"${p.poster ? ` poster="${esc(p.poster)}"` : ''} muted loop playsinline preload="none"></video>
        <span class="phPause" aria-hidden="true"></span>
        ${p.title ? `<span class="phTitle">${t(p.title)}</span>` : ''}
        ${p.link ? `<a class="phOpen" href="${esc(p.link)}" target="_blank" rel="noopener">${openTxt}</a>` : ''}</div>`
    : `<div class="phSlide" data-k="${k}"><iframe data-src="https://www.instagram.com/p/${encodeURIComponent(p.ig)}/embed/" title="Instagram ${k + 1}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" scrolling="no"></iframe><a class="phOpen" href="https://www.instagram.com/p/${encodeURIComponent(p.ig)}/" target="_blank" rel="noopener">${openTxt}</a></div>`;
  box.innerHTML = `<div class="igSide">${acc[0] ? accHTML(acc[0]) : ''}</div>
    <div class="phone rv"><div class="phGlow" aria-hidden="true"></div><div class="phBody"><div class="phNotch" aria-hidden="true"></div>
      <div class="phScreen" tabindex="0" aria-label="Instagram">${posts.map(slide).join('')}</div>
      ${hasVid ? `<button class="phMute" aria-pressed="false" aria-label="${FR ? 'Son' : 'Sound'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="w" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path class="x" d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>` : ''}
      <div class="phDots">${posts.map((_, k) => `<button data-go="${k}" aria-label="${k + 1}"${k ? '' : ' aria-current="true"'}></button>`).join('')}</div>
      ${posts.length > 1 ? `<div class="phHint" aria-hidden="true"><i></i>${FR ? 'Glisser' : 'Swipe'}</div>` : ''}</div>
      <button class="phNav up" data-step="-1" aria-label="${FR ? 'Précédente' : 'Previous'}">↑</button><button class="phNav down" data-step="1" aria-label="${FR ? 'Suivante' : 'Next'}">↓</button></div>
    <div class="igSide">${acc[1] ? accHTML(acc[1]) : ''}</div>`;
  const phone = $('.phone', box), scr = $('.phScreen', box), dots = $$('.phDots button', box), slides = $$('.phSlide', box);
  let sound = false, inView = false;
  const cur = () => Math.round(scr.scrollTop / scr.clientHeight);
  const go = k => scr.scrollTo({ top: Math.max(0, Math.min(posts.length - 1, k)) * scr.clientHeight, behavior: reduce ? 'auto' : 'smooth' });
  const prime = v => { if (v && v.dataset.src) { v.src = v.dataset.src; v.removeAttribute('data-src'); } };
  /* Une seule vidéo joue : celle qui est à l'écran ; la suivante se prépare. */
  const sync = () => {
    const k = cur();
    dots.forEach((d, i) => d.toggleAttribute('aria-current', i === k));
    slides.forEach((s, i) => {
      const v = $('video', s); if (!v) return;
      if (i === k && inView && !s.classList.contains('paused')) { prime(v); v.muted = !sound; v.play().catch(() => {}); }
      else v.pause();
    });
    if (inView && slides[k + 1]) prime($('video', slides[k + 1]));
    if (k > 0) phone.classList.add('swiped');
  };
  box.addEventListener('click', e => {
    const s = e.target.closest('[data-step]'), d = e.target.closest('[data-go]'), m = e.target.closest('.phMute'), v = e.target.closest('.phSlide.vid');
    if (s) go(cur() + +s.dataset.step);
    if (d) go(+d.dataset.go);
    if (m) { sound = !sound; m.setAttribute('aria-pressed', sound); sync(); }
    if (v && !e.target.closest('a')) { v.classList.toggle('paused'); sync(); }
  });
  let tm; scr.addEventListener('scroll', () => { clearTimeout(tm); tm = setTimeout(sync, 90); const k = cur(); dots.forEach((d, i) => d.toggleAttribute('aria-current', i === k)); }, { passive: true });
  scr.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); go(cur() + (e.key === 'ArrowDown' ? 1 : -1)); } });
  const load = () => $$('iframe[data-src]', box).forEach(f => { f.src = f.dataset.src; f.removeAttribute('data-src'); });
  if ('IntersectionObserver' in window) {
    const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { load(); o.disconnect(); } }, { rootMargin: '300px' }); o.observe(box);
    new IntersectionObserver(es => { inView = es[0].isIntersecting; sync(); }, { threshold: .35 }).observe(phone);
  } else { load(); inView = true; sync(); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) slides.forEach(s => $('video', s)?.pause()); else sync(); });
  settle(box);
}
igPhone();

/* =================== Vitrine : affiches au centre, photos autour =================== */
function vitrine() {
  const box = $('#vt'); if (!box) return;
  const SC = D.showcase || {};
  const KEY = 'lum-arrange-v1';
  const arranging = () => location.hash === '#arranger';
  let A = { posters: (SC.posters || []).map(p => typeof p === 'string' ? { id: p } : { ...p }), left: [...(SC.left || [])], right: [...(SC.right || [])] };
  if (arranging()) { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s?.posters) A = s; } catch {} }
  let idx = 0, mobile = false;

  const draw = () => {
    const P = A.posters.map(pic), L = A.left.map(pic), R = A.right.map(pic);
    const sides = [...L, ...R].map(p => ({ ...p, cap: p.caption || '' }));
    const side = (p, k) => `<button class="vtS rv" data-si="${k}" style="--r:${p.w || 3}/${p.h || 2}" aria-label="Agrandir">${img(p)}</button>`;
    box.innerHTML = `<div class="vtCol l">${L.map((p, i) => side(p, i)).join('')}</div>
      <div class="vtStage"><div class="vtPosters">${P.map((p, i) => `<button class="vtP${i === idx ? ' on' : ''}" data-pi="${i}" aria-label="${esc(plain(p.artist))} — ${esc(plain(p.caption))}">${img(p, `${p.artist} — ${p.caption}`, i < 2)}</button>`).join('')}</div>
        <div class="vtCap"><strong></strong><span></span></div>
        <div class="vtDots" role="tablist">${P.map((p, i) => `<button role="tab" data-dot="${i}" aria-label="Affiche ${i + 1}"></button>`).join('')}</div></div>
      <div class="vtCol r">${R.map((p, i) => side(p, L.length + i)).join('')}</div>`;
    settle(box);
    box.onclick = e => {
      const d = e.target.closest('[data-dot]'), pp = e.target.closest('[data-pi]'), sp = e.target.closest('[data-si]');
      if (d) return goTo(+d.dataset.dot, true);
      if (pp) return openLB(P.map(p => ({ ...p, cap: `${p.artist} — ${p.caption}` })), +pp.dataset.pi);
      if (sp) openLB(sides, +sp.dataset.si);
    };
    setActive(Math.min(idx, P.length - 1));
  };
  const setActive = i => {
    const P = A.posters; if (!P.length) return; idx = i;
    $$('.vtP', box).forEach((el, k) => el.classList.toggle('on', k === i));
    $$('[data-dot]', box).forEach((el, k) => el.setAttribute('aria-selected', k === i));
    $('.vtCap strong', box).innerHTML = t(P[i].artist || '');
    $('.vtCap span', box).innerHTML = t(P[i].caption || '');
  };
  const goTo = (i, scroll) => {
    if (mobile) { $$('.vtP', box)[i]?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest', inline: 'center' }); return setActive(i); }
    if (!scroll) return setActive(i);
    const r = box.getBoundingClientRect(), span = r.height - innerHeight * .6, n = A.posters.length;
    scrollTo({ top: scrollY + r.top - innerHeight * .3 + span * ((i + .5) / n), behavior: reduce ? 'auto' : 'smooth' });
  };
  const onScroll = () => {
    if (mobile) return;
    const r = box.getBoundingClientRect(), n = A.posters.length; if (!n) return;
    const prog = Math.min(.999, Math.max(0, (innerHeight * .3 - r.top) / (r.height - innerHeight * .6)));
    const i = Math.floor(prog * n); if (i !== idx) setActive(i);
  };
  const mq = matchMedia('(max-width: 899px)');
  const setMode = () => { mobile = mq.matches; };
  mq.addEventListener('change', setMode); setMode();
  addEventListener('scroll', onScroll, { passive: true });
  box.addEventListener('scroll', e => {
    const sc = e.target; if (!mobile || !sc.classList?.contains('vtPosters')) return;
    const items = $$('.vtP', sc), mid = sc.scrollLeft + sc.clientWidth / 2;
    let best = 0; items.forEach((el, k) => { if (Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid) < Math.abs(items[best].offsetLeft + items[best].offsetWidth / 2 - mid)) best = k; });
    if (best !== idx) setActive(best);
  }, { capture: true, passive: true });
  draw();

  /* ----- Mode « Arranger » (ajouter #arranger à l'adresse) ----- */
  const panel = document.createElement('aside');
  panel.className = 'arr'; panel.setAttribute('aria-label', 'Arranger la vitrine');
  document.body.append(panel);
  const rows = [['posters', 'Affiches (au centre)'], ['left', 'Photos à gauche'], ['right', 'Photos à droite'], ['spare', 'Photothèque (non utilisées)']];
  const ids = k => k === 'posters' ? A.posters.map(p => p.id) : k === 'spare'
    ? Object.keys(LIB).filter(id => !A.left.includes(id) && !A.right.includes(id) && !A.posters.some(p => p.id === id)) : A[k];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch {} draw(); renderPanel(); };
  const move = (from, i, to, j) => {
    const take = from === 'posters' ? A.posters.splice(i, 1)[0] : from === 'spare' ? { id: ids('spare')[i] } : { id: A[from].splice(i, 1)[0] };
    if (to === 'spare') return save();
    if (to === 'posters') A.posters.splice(j ?? A.posters.length, 0, take.artist ? take : { id: take.id, artist: '[Artiste]', caption: '[Titre de l\'affiche]' });
    else A[to].splice(j ?? A[to].length, 0, take.id);
    save();
  };
  const snippet = () => `    posters: [\n${A.posters.map(p => `      { id: "${p.id}", artist: ${JSON.stringify(p.artist || '')}, caption: ${JSON.stringify(p.caption || '')} }`).join(',\n')}\n    ],\n    left:  [${A.left.map(x => `"${x}"`).join(', ')}],\n    right: [${A.right.map(x => `"${x}"`).join(', ')}]`;
  let drag = null;
  const renderPanel = () => {
    panel.innerHTML = `<header><strong>Arranger la vitrine</strong><span>Glissez les photos d'une ligne à l'autre, ou utilisez les flèches. Rien n'est publié : copiez ensuite la liste dans content.js.</span></header>
      ${rows.map(([k, label]) => `<section><h4>${label}</h4><div class="arrRow" data-row="${k}">${ids(k).map((id, i) => `<figure draggable="true" data-row="${k}" data-i="${i}"><img src="assets/photos/${esc(id)}-m.jpg" alt="" loading="lazy"><figcaption>${esc(id)}</figcaption><span>${k !== 'spare' ? `<button data-mv="-1" aria-label="Avancer">←</button><button data-mv="1" aria-label="Reculer">→</button><button data-rm aria-label="Retirer">✕</button>` : `<button data-add="left">+G</button><button data-add="right">+D</button><button data-add="posters">+A</button>`}</span></figure>`).join('')}</div></section>`).join('')}
      <footer><button class="btn full" data-copy-arr>Copier pour content.js</button><button class="btn" data-reset>Revenir à content.js</button><a class="btn" href="#">Fermer</a></footer>`;
  };
  panel.addEventListener('click', async e => {
    const f = e.target.closest('figure'), b = e.target.closest('button'); if (!b) return;
    if (b.dataset.copyArr !== undefined) { try { await navigator.clipboard.writeText(snippet()); toast('Copié : remplacez posters / left / right dans content.js'); } catch { toast('Copie refusée par le navigateur'); } return; }
    if (b.dataset.reset !== undefined) { try { localStorage.removeItem(KEY); } catch {} location.reload(); return; }
    if (!f) return;
    const row = f.dataset.row, i = +f.dataset.i;
    if (b.dataset.add) return move('spare', i, b.dataset.add);
    if (b.dataset.rm !== undefined) return move(row, i, 'spare');
    const j = i + +b.dataset.mv, list = row === 'posters' ? A.posters : A[row];
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]]; save();
  });
  panel.addEventListener('dragstart', e => { const f = e.target.closest('figure'); if (f) { drag = { row: f.dataset.row, i: +f.dataset.i }; e.dataTransfer.effectAllowed = 'move'; } });
  panel.addEventListener('dragover', e => { if (e.target.closest('.arrRow')) e.preventDefault(); });
  panel.addEventListener('drop', e => {
    const r = e.target.closest('.arrRow'); if (!r || !drag) return; e.preventDefault();
    const f = e.target.closest('figure'); let j = f ? +f.dataset.i : undefined;
    if (f && drag.row === r.dataset.row && drag.i < j) j -= 0;
    move(drag.row, drag.i, r.dataset.row, j); drag = null;
  });
  const sync = () => { const on = arranging(); document.body.classList.toggle('arranging', on); if (on) renderPanel(); };
  addEventListener('hashchange', () => { if (!arranging()) { A = { posters: (SC.posters || []).map(p => typeof p === 'string' ? { id: p } : { ...p }), left: [...(SC.left || [])], right: [...(SC.right || [])] }; draw(); } else { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s?.posters) { A = s; draw(); } } catch {} } sync(); });
  sync();
}

/* =================== Pages =================== */
const page = document.body.dataset.page;

if (page === 'home') {
  const h = $('.hero');
  if (D.site?.heroVideo) h.insertAdjacentHTML('afterbegin', `<video src="${esc(D.site.heroVideo)}" autoplay muted loop playsinline poster="${esc(D.site.heroImage || '')}"></video>`), $('.hero img')?.remove();
  else if (D.site?.heroImage && $('.hero img')) { $('.hero img').src = D.site.heroImage; $('.hero img').alt = D.site.heroAlt || ''; }
  fill('#statement', `${t(D.site?.statement)}`);
  fill('#services', (D.services || []).map((s, i) => `<li>${esc(s)}<span>${String(i + 1).padStart(2, '0')}</span></li>`).join(''));
  vitrine();
  /* Photography — Live : une seule mosaïque de photos mélangées (content.js homePhotos) */
  const hp = $('#homePal');
  if (hp) {
    hp.innerHTML = (D.homePhotos || []).map(bd => {
      const [rows, slots] = LAY[bd.layout] || LAY.four;
      return `<div class="band" style="--rows:${rows}">${bd.photos.map((id, k) => {
        const ph = pic(id); if (!ph || !slots[k]) return '';
        const [c, r, w, h] = slots[k], big = w >= 6;
        return `<a class="cell rv${big ? ' big' : ''}" href="photography.html" style="grid-area:${r + 1}/${c + 1}/span ${h}/span ${w};--d:${k * 70}ms;--mar:${w}/${h}" aria-label="${esc(plain(ph.artist || ''))}">${img(big ? { ...ph, thumb: ph.src } : ph, `${plain(ph.artist || '')}, live photo`)}<span class="glow" aria-hidden="true"></span><span class="hov"><b>${t(ph.artist || '')}</b><span>${t(ph.venue || '')}</span></span></a>`;
      }).join('')}</div>`;
    }).join('');
    fadeImgs(hp); settle(hp);
  }
  const fs = (D.films || []).filter(f => f.featured);
  fill('#homeFilm', (fs[0] ? filmFeature(fs[0]) : '') + `<div class="films">${fs.slice(1, 3).map(filmCard).join('')}</div>`);
  const b = (D.backstage || [])[0];
  if (b) fill('#homeBackstage', `<a href="backstage.html" class="bsItem rv" style="--r:${b.w || 3}/${b.h || 2};display:grid"><div class="frame" style="cursor:pointer">${b.kind === 'photo' ? img(b, b.title) : ph(16, 9, 'Vidéo')}</div><p class="log">${b.title ? `<strong>${t(b.title)}</strong>` : ''}${[b.artist, b.place, b.date].filter(Boolean).map(x => `<span>${t(x)}</span>`).join('')}</p></a>`);
  fill('#homeDuo', (D.members || []).map(memberCard).join(''));
}

if (page === 'photography') {
  /* v3 : les artistes en haut, puis une seule mosaïque « palette » rangée par couleur.
     Artiste / lieu / date : champs de la photo dans library, sinon ceux de son projet (ex. ZAZ). */
  const owner = id => projects.find(p => !p.series && p.photos.some(ph => ph.id === id));
  const info = ph => { const p = owner(ph.id) || {}; return {
    who: ph.artist || p.artist || '[Artiste]',
    where: ph.venue || [p.venue, p.city].filter(Boolean).join(', ') || '[Lieu]' }; };
  const all = [];
  const bands = (D.palette || []).map(bd => {
    const [rows, slots] = LAY[bd.layout] || LAY.four;
    const cells = bd.photos.map((id, k) => {
      const ph = pic(id); if (!ph || !slots[k]) return '';
      const [c, r, w, h] = slots[k], x = info(ph), n = all.length;
      const big = w >= 6 || (bd.layout === 'three' && k === 0);
      all.push({ ...ph, ...x, cap: `${x.who} — ${x.where}`, alt: ph.alt || `${plain(x.who)}, live photo` });
      return `<button class="cell rv${big ? ' big' : ''}" style="grid-area:${r + 1}/${c + 1}/span ${h}/span ${w};--d:${k * 70}ms;--mar:${w}/${h}" data-i="${n}" data-a="${esc(plain(x.who))}" aria-label="Agrandir : ${esc(plain(x.who))}">${img(big ? { ...ph, thumb: ph.src } : ph)}<span class="glow" aria-hidden="true"></span><span class="hov"><b>${t(x.who)}</b><span>${t(x.where)}</span></span></button>`;
    }).join('');
    return `<div class="band" style="--rows:${rows}">${cells}</div>`;
  });
  $('#palette').innerHTML = bands.join('');
  fadeImgs($('#palette'));
  const count = name => all.filter(p => plain(p.who) === name).length;
  $('#artists').innerHTML = (D.artists || []).map((name, k) => {
    const n = count(name);
    return `<li style="--k:${k}">${n ? `<button class="specTitle rv" data-f="${esc(name)}" aria-pressed="false">${esc(name)}<sup>${n}</sup></button>` : `<span class="specTitle rv">${esc(name)}</span>`}</li>`;
  }).join('');
  /* Tous les noms sur une seule ligne : la taille s'ajuste à la largeur */
  const fitNames = () => {
    const ul = $('#artists'); if (!ul) return;
    ul.style.removeProperty('--af'); ul.classList.remove('multi');
    const span = () => { const r = ul.getBoundingClientRect(), l = ul.lastElementChild?.getBoundingClientRect(); return l ? l.right - r.left : 0; };
    for (let k = 0; k < 4 && span() > ul.clientWidth; k++) {
      const f = parseFloat(getComputedStyle(ul).fontSize);
      ul.style.setProperty('--af', Math.max(9, f * ul.clientWidth / span() * .99) + 'px');
    }
    // Trop petit pour tenir sur une ligne (téléphone) : on passe sur plusieurs lignes, lisibles
    if (parseFloat(getComputedStyle(ul).fontSize) < 12) { ul.style.setProperty('--af', '17px'); ul.classList.add('multi'); }
  };
  fitNames(); document.fonts?.ready.then(fitNames); addEventListener('resize', fitNames);
  let cur = '';
  const filt = name => {
    cur = cur === name ? '' : name;
    $$('#artists [data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === cur));
    $$('#palette .cell').forEach(c => c.classList.toggle('dim', !!cur && c.dataset.a !== cur));
    $('#palette').classList.toggle('filtered', !!cur);
    const first = cur && $(`#palette .cell[data-a="${CSS.escape(cur)}"]`);
    if (first) first.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  };
  $('#artists').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) filt(b.dataset.f); });
  $('#palette').addEventListener('click', e => { const c = e.target.closest('.cell'); if (c && !c.classList.contains('dim')) openLB(all, +c.dataset.i); });

  /* ---------- Son au survol : 15 s d'extrait par artiste ----------
     Les navigateurs bloquent le son tant que le visiteur n'a pas cliqué :
     d'où le bouton « Son ». Extraits officiels (Apple Music), lien Spotify. */
  const SND = D.sounds || {};
  const btn = $('#soundBtn'), chip = $('#nowPlaying');
  const au = new Audio(); au.preload = 'none';
  let on = false, curA = '', stopT = 0, fadeT = 0;
  const cache = {};
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
  const find = name => cache[name] || (cache[name] = new Promise(res => {
    const s = SND[name] || {}, cb = '__lum' + Math.random().toString(36).slice(2);
    const sc = document.createElement('script');
    const done = v => { delete window[cb]; sc.remove(); res(v); };
    window[cb] = r => {
      const list = (r && r.results || []).filter(x => x.previewUrl);
      const want = norm(name), wantT = norm(s.track);
      const byA = list.filter(x => norm(x.artistName).includes(want));
      const hit = byA.find(x => wantT && norm(x.trackName).includes(wantT)) || byA[0] || null;
      done(hit && { url: hit.previewUrl, title: s.track || hit.trackName });
    };
    sc.onerror = () => done(null);
    sc.src = `https://itunes.apple.com/search?term=${encodeURIComponent(name + ' ' + (s.track || ''))}&media=music&entity=song&country=FR&limit=15&callback=${cb}`;
    document.head.append(sc); setTimeout(() => window[cb] && done(null), 6000);
  }));
  const fade = (to, ms, then) => {
    clearInterval(fadeT); const from = au.volume, t0 = performance.now();
    fadeT = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); au.volume = from + (to - from) * k; if (k >= 1) { clearInterval(fadeT); then && then(); } }, 30);
  };
  const stop = () => { clearTimeout(stopT); curA = ''; chip.classList.remove('on'); fade(0, 500, () => au.pause()); };
  const play = async name => {
    if (!on || !name || name === curA || /^\[/.test(name)) return;
    curA = name; clearTimeout(stopT);
    const s = SND[name] || {};
    chip.innerHTML = `<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span><b>${esc(name)}</b><span class="tt">…</span>${s.spotify ? `<a href="${esc(s.spotify)}" target="_blank" rel="noopener">${FR ? 'Écouter sur Spotify' : 'Listen on Spotify'} ↗</a>` : ''}<small>${FR ? 'Extrait' : 'Preview'} · Apple Music</small>`;
    chip.classList.add('on');
    /* Extrait enregistré dans content.js (preview) : lecture immédiate, sans recherche.
       Sinon, ou s'il ne marche plus, recherche sur Apple Music. */
    const tryPlay = async url => { au.src = url; au.currentTime = 0; au.volume = 0; try { await au.play(); fade(.9, 700); return true; } catch (e) { return e && e.name === 'NotAllowedError'; } };
    let ok = false;
    if (s.preview) { $('.tt', chip).textContent = s.track || ''; ok = await tryPlay(s.preview); }
    if (!ok) {
      const hit = await find(name);
      if (curA !== name) return;
      if (hit) { $('.tt', chip).textContent = hit.title; ok = await tryPlay(hit.url); }
    }
    if (curA !== name) return;
    if (!ok) { $('.tt', chip).textContent = ''; return; }
    stopT = setTimeout(() => { if (curA === name) stop(); }, 15000);
  };
  btn?.addEventListener('click', () => {
    on = !on; btn.setAttribute('aria-pressed', on);
    btn.querySelector('span').textContent = on ? (FR ? 'Son activé' : 'Sound on') : (FR ? 'Activer le son' : 'Sound');
    if (on) { au.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; au.play().catch(() => {}); }
    else stop();
  });
  $('#palette').addEventListener('mouseover', e => { const c = e.target.closest('.cell'); if (c && !c.classList.contains('dim')) play(c.dataset.a); });
  $('#palette').addEventListener('mouseleave', () => { if (curA) setTimeout(() => { if (!$('#palette').matches(':hover')) stop(); }, 350); });
  $('#palette').addEventListener('touchstart', e => { const c = e.target.closest('.cell'); if (c) play(c.dataset.a); }, { passive: true });
  settle(document);
}

if (page === 'services') {
  const SV = D.serviceCards || {};
  fill('#svTitle', esc(SV.title || 'Our services'));
  fill('#svCards', (SV.cards || []).map((s, k) => {
    const im = typeof s.image === 'string' && /^\d+$/.test(s.image) ? pic(s.image) : { src: s.image, w: 4, h: 5 };
    return `<article class="svc rv" style="--k:${k}"><div class="svcPic">${s.image ? img(im, plain(s.title)) : ph(4, 5)}<span class="glow" aria-hidden="true"></span>
      <ul class="tags">${(s.tags || []).map(x => `<li>${t(x)}</li>`).join('')}</ul><h2 class="specTitle">${t(s.title)}</h2></div><p>${t(s.text)}</p></article>`;
  }).join(''));
}

if (page === 'film') {
  /* Les reels Instagram sont dans le téléphone en bas de page, pas dans la grille. */
  const fs = (D.films || []).filter(f => f.provider !== 'instagram');
  fill('#filmList', (fs[0] ? filmFeature(fs[0]) : '') + `<div class="films">${fs.slice(1).map(filmCard).join('')}</div>`);
}

if (page === 'backstage') {
  const items = D.backstage || [];
  const photos = items.map((b, i) => ({ ...b, i })).filter(b => b.kind === 'photo');
  const list = photos.map(b => ({ ...b, cap: [b.title, [b.artist, [b.place, b.date].filter(Boolean).join(' · ')].filter(Boolean).join(', ')].filter(Boolean).join(' — ') }));
  fill('#bsList', items.map((b, i) => `<article class="bsItem rv" style="--r:${b.kind === 'video' ? '16/9' : `${b.w || 3}/${b.h || 2}`}">
      ${b.kind === 'video' ? player(b) : `<button class="frame" data-p="${photos.findIndex(p => p.i === i)}" aria-label="Agrandir">${img(b, b.title)}</button>`}
      <p class="log">${b.title ? `<strong>${t(b.title)}</strong>` : ''}${[b.artist, b.place, b.date].filter(Boolean).map(x => `<span>${t(x)}</span>`).join('')}</p></article>`).join(''));
  $('#bsList').addEventListener('click', e => { const f = e.target.closest('[data-p]'); if (f) openLB(list, +f.dataset.p); });
}

if (page === 'about') {
  fill('#statement', t(D.site?.statement));
  fill('#aboutDuo', (D.members || []).map(memberCard).join(''));
  fill('#services', (D.services || []).map((s, i) => `<li>${esc(s)}<span>${String(i + 1).padStart(2, '0')}</span></li>`).join(''));
}

if (page === 'contact') {
  const tel = p => p ? `<p class="tel"><a href="tel:${esc(p.replace(/\s/g, '').replace(/^0/, '+33'))}">${esc(p)}</a></p>` : '';
  const card = (title, mail, ig, igH, sub, phone) => `<div class="card rv"><span class="label">${esc(sub)}</span><h3>${t(title)}</h3>
    <p class="mail">${mailLink(mail)}</p>${tel(phone)}
    <div class="row2">${mail && !isTodo(mail) ? `<button data-copy="${esc(mail)}">${UI.copy}</button>` : ''}${igLink(ig, igH)}</div></div>`;
  const ms = D.members || [];
  fill('#cards', card('Lūm', D.site?.email || '[Adresse générale à venir]', D.site?.instagram, '', 'Studio')
    + ms.map(m => card(m.name, m.email, m.instagram, m.instagramHandle, m.role, m.phone)).join(''));
}

/* Aperçu : variantes de la photo dans le logo (About version B) */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-clipv]'); if (!b) return;
  clipV = b.dataset.clipv; setClip();
  $$('[data-clipv]').forEach(x => x.toggleAttribute('aria-current', x === b));
});
let clipV = 'couleur-leger', clipL = '';
const setClip = () => {
  $('#clipImg')?.setAttribute('href', `assets/img/hero/lum-duo-clip-${clipL}${clipV}.jpg`);
  $('.logoClip')?.classList.toggle('dark', clipL === 'noir-');
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-clipl]'); if (!b) return;
  clipL = b.dataset.clipl; setClip();
  $$('[data-clipl]').forEach(x => x.toggleAttribute('aria-current', x === b));
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-clipf]'); if (!b) return;
  const [x, y, w, h] = b.dataset.clipf.split(','), im = $('#clipImg');
  if (im) Object.entries({ x, y, width: w, height: h }).forEach(([k, v]) => im.setAttribute(k, v));
  $$('[data-clipf]').forEach(z => z.toggleAttribute('aria-current', z === b));
});

settle(document);
}
