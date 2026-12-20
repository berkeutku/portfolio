/* ======= İLETİŞİM BİLGİLERİ (buradan düzenlenir) ======= */
const CONTACT = {
  email:     "bberkeutku@gmail.com",
  linkedin:  "https://www.linkedin.com/in/berke-utku-b0b607335",
  github:    "https://github.com/berkeutku",
  instagram: "https://www.instagram.com/berkeyorgo"
};
/* ======================================================== */

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- contact gates ---------- */
const ICONS = {
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  in:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.6 4.77 6v5.46h-4v-4.84c0-1.16-.02-2.64-1.6-2.64-1.62 0-1.86 1.26-1.86 2.56v4.92h-4z"/></svg>',
  gh:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
  ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
};
const handle = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
$('#gates').innerHTML = [
  { no:"A1", icon:ICONS.mail, title:"E-posta",   href:"mailto:" + CONTACT.email, label:CONTACT.email },
  { no:"A2", icon:ICONS.in,   title:"LinkedIn",  href:CONTACT.linkedin,  label:handle(CONTACT.linkedin) },
  { no:"B1", icon:ICONS.gh,   title:"GitHub",    href:CONTACT.github,    label:handle(CONTACT.github) },
  { no:"B2", icon:ICONS.ig,   title:"Instagram", href:CONTACT.instagram, label:"@" + handle(CONTACT.instagram).split('/').pop() }
].map(g => `
  <a class="gate" href="${g.href}" ${g.href.startsWith('mailto') ? '' : 'target="_blank" rel="noopener"'}>
    <span class="gate-top"><span class="gate-no">KAPI ${g.no}</span>${g.icon}</span>
    <span><strong>${g.title}</strong><small>${g.label}</small></span>
  </a>`).join('');
$('#yr').textContent = new Date().getFullYear();

/* ---------- split-flap ---------- */
const ALPHA = " ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ0123456789→.-";
function makeCells(el, n) {
  el.innerHTML = '';
  for (let i = 0; i < n; i++) { const c = document.createElement('span'); c.className = 'cell'; c.innerHTML = '<span> </span>'; el.appendChild(c); }
  return [...el.children];
}
const pad = (t, n) => { t = t.toLocaleUpperCase('tr'); const l = Math.max(0, Math.floor((n - t.length) / 2)); return (' '.repeat(l) + t).padEnd(n, ' ').slice(0, n); };
function flipTo(cells, text, stagger = 45) {
  return Promise.all(cells.map((cell, i) => new Promise(res => {
    const target = text[i] || ' ', span = cell.firstChild;
    if (reduce) { span.textContent = target; return res(); }
    let idx = Math.max(0, ALPHA.indexOf(span.textContent));
    let steps = 4 + Math.floor(Math.random() * 6);
    setTimeout(function tick() {
      if (steps-- > 0) { idx = (idx + 1 + Math.floor(Math.random() * 3)) % ALPHA.length; span.textContent = ALPHA[idx]; }
      else span.textContent = target;
      cell.classList.remove('flip'); void cell.offsetWidth; cell.classList.add('flip');
      if (steps >= 0) setTimeout(tick, 55); else res();
    }, i * stagger);
  })));
}

const WIDTH = 13;
const r1 = makeCells($('#r1'), WIDTH), r2 = makeCells($('#r2'), WIDTH);
const ROLES = ["KURUCU", "GELİŞTİRİCİ", "YBS ÖĞRENCİSİ", "→ EVENTRA", "→ HEREBEE", "→ YEMEKVAR"];
let roleIdx = 0, busy = false;
async function cycle() { if (busy) return; busy = true; await flipTo(r2, pad(ROLES[roleIdx], WIDTH), 30); roleIdx = (roleIdx + 1) % ROLES.length; busy = false; }
(async () => { await flipTo(r1, pad("BERKE UTKU", WIDTH)); await cycle(); if (!reduce) setInterval(cycle, 3200); })();
const replay = async () => { if (busy) return; busy = true; await flipTo(r1, pad("BERKE UTKU", WIDTH)); busy = false; cycle(); };
$('#board').addEventListener('click', replay);
$('#board').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } });

const mini = makeCells($('#mini'), 8);
const soon = makeCells($('#soon'), 7);
let miniText = '';
function setMini(t) { if (t === miniText) return; miniText = t; flipTo(mini, pad(t, 8), 25); }
setMini('EVENTRA');

/* ---------- scroll magic ---------- */
gsap.registerPlugin(ScrollTrigger);
const ride = $('#projeler'), track = $('#track'), panels = $$('.panel');

function setTheme(p) {
  ride.style.backgroundColor = p.dataset.bg;
  ride.style.setProperty('--fg', p.dataset.fg);
  setMini(p.dataset.board);
}

// smooth scrolling
if (!reduce && window.Lenis) {
  const lenis = new Lenis({ lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    e.preventDefault(); lenis.scrollTo(id, { offset: 0 });
  }));
}

// page progress bar + header
gsap.to('#scrollbar', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
ScrollTrigger.create({ start: 80, end: 'max', onToggle: s => $('#top').classList.toggle('solid', s.isActive) });

if (!reduce) {
  // hero: headline lines rise in, board drifts away on scroll
  gsap.from('.intro h1 .ln > span', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: .12, delay: .2 });
  gsap.from('.intro-text', { opacity: 0, y: 20, duration: 1, delay: .6 });
  gsap.to('#board', { yPercent: -18, scale: .9, rotate: -2, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
}

const mm = gsap.matchMedia();

// DESKTOP: pinned horizontal ride
mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
  const dist = () => track.scrollWidth - innerWidth;
  const ride_ = gsap.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: {
      trigger: ride, pin: true, scrub: 1, end: () => '+=' + dist() * 1.15, invalidateOnRefresh: true,
      onUpdate: s => {
        gsap.set('#prog', { scaleX: s.progress });
        setTheme(panels[Math.min(panels.length - 1, Math.round(s.progress * (panels.length - 1)))]);
      }
    }
  });
  panels.forEach(p => {
    const ca = { trigger: p, containerAnimation: ride_, start: 'left right', end: 'right left', scrub: true };
    gsap.fromTo($('.phone', p), { y: 120, rotate: 9 }, { y: -60, rotate: -6, ease: 'none', scrollTrigger: ca });
    gsap.fromTo($('.p-name', p), { xPercent: 30 }, { xPercent: -20, ease: 'none', scrollTrigger: { ...ca } });
    gsap.fromTo($('.big-no', p), { y: -80 }, { y: 80, ease: 'none', scrollTrigger: { ...ca } });
    gsap.fromTo($('.blob', p), { scale: .6 }, { scale: 1.25, ease: 'none', scrollTrigger: { ...ca } });
  });
  setTheme(panels[0]);
});

// MOBILE: vertical ride with color changes
mm.add('(max-width: 900px)', () => {
  panels.forEach(p => {
    ScrollTrigger.create({ trigger: p, start: 'top 55%', end: 'bottom 55%', onToggle: s => s.isActive && setTheme(p) });
    if (!reduce) gsap.fromTo($('.phone', p), { y: 80, rotate: 6 }, { y: -20, rotate: -3, ease: 'none',
      scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  setTheme(panels[0]);
});

// Yemekvar "coming soon" board
const soonWords = ['YAKINDA', 'PİŞİYOR'];
let sw = 0;
ScrollTrigger.create({ trigger: '#soon', containerAnimation: undefined, start: 'top bottom', once: true,
  onEnter: () => { flipTo(soon, soonWords[0], 50); if (!reduce) setInterval(() => flipTo(soon, soonWords[++sw % 2], 50), 3000); } });

/* ---------- partners: wires drawn by scroll ---------- */
function drawWires() {
  const net = $('#net'), hub = $('#hub'), [t1, t2] = $$('.ticket', net);
  // offsets ignore transforms, so the wires stay right while cards animate in
  const hc = { x: hub.offsetLeft + hub.offsetWidth / 2, y: hub.offsetTop + hub.offsetHeight / 2 };
  const p1 = { x: t1.offsetLeft + t1.offsetWidth, y: t1.offsetTop + t1.offsetHeight / 2 };
  const p2 = { x: t2.offsetLeft, y: t2.offsetTop + t2.offsetHeight / 2 };
  const curve = (p, h) => { const mx = (p.x + h.x) / 2; return `M${p.x},${p.y} C${mx},${p.y - 70} ${mx},${h.y + 70} ${h.x},${h.y}`; };
  $('#w1').setAttribute('d', curve(p1, hc));
  $('#w2').setAttribute('d', curve(p2, hc));
  $$('#wires path').forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.dataset.len = L; });
}
drawWires();
addEventListener('resize', drawWires);
if (!reduce) {
  gsap.fromTo('#wires path', { strokeDashoffset: (i, el) => el.dataset.len }, { strokeDashoffset: 0, ease: 'none',
    scrollTrigger: { trigger: '#net', start: 'top 80%', end: 'center 50%', scrub: true } });
  gsap.from('.ticket', { y: 80, opacity: 0, rotate: (i) => i ? 4 : -4, duration: 1, ease: 'power3.out', stagger: .15,
    scrollTrigger: { trigger: '#net', start: 'top 75%' } });
  gsap.from('#hub', { scale: .4, opacity: 0, duration: 1, ease: 'back.out(1.7)', scrollTrigger: { trigger: '#net', start: 'top 70%' } });
}

/* ---------- marquee ---------- */
const words = ['Eventra', 'HEREBEE', 'Yemekvar', 'biletimGO', 'bilet.com', 'Next.js', 'Django', 'PWA'];
$('#mq').innerHTML = words.concat(words, words).map((w, i) => i % 2 ? `<b>${w}</b>` : `<span>${w}</span>`).join('');
if (!reduce) gsap.fromTo('#mq', { xPercent: 0 }, { xPercent: -33, ease: 'none',
  scrollTrigger: { trigger: '.partners', start: 'top bottom', end: 'bottom top', scrub: true } });

/* ---------- contact gates rise ---------- */
if (!reduce) gsap.from('.gate', { y: 50, opacity: 0, duration: .8, ease: 'power3.out', stagger: .08,
  scrollTrigger: { trigger: '#gates', start: 'top 85%' } });

addEventListener('load', () => { drawWires(); ScrollTrigger.refresh(); });
