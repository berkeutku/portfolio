/* ======= İLETİŞİM BİLGİLERİ (buradan düzenlenir) ======= */
const CONTACT = {
  email:     "bberkeutku@gmail.com",
  linkedin:  "https://www.linkedin.com/in/berke-utku-b0b607335",
  github:    "https://github.com/berkeutku",
  instagram: "https://www.instagram.com/berkeyorgo"
};
/* ======================================================== */

// safety net: never leave visitors stuck behind the intro screen
setTimeout(() => { const l = document.getElementById('loader'); if (l) l.remove(); document.body.classList.remove('loading'); }, 7000);
if (!window.gsap || !window.ScrollTrigger) { document.getElementById('loader')?.remove(); document.body.classList.remove('loading'); }

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;

/* ---------- content ---------- */
const [user, domain] = CONTACT.email.split('@');
const mail = $('#mail');
mail.href = 'mailto:' + CONTACT.email;
mail.innerHTML = `<span class="ln"><span>${user}<span class="at">@</span></span></span><span class="ln"><span>${domain}</span></span>`;
const handle = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
$('#socials').innerHTML = [
  ['LinkedIn', CONTACT.linkedin, handle(CONTACT.linkedin).replace('linkedin.com/in/', '')],
  ['GitHub', CONTACT.github, handle(CONTACT.github).replace('github.com/', '')],
  ['Instagram', CONTACT.instagram, '@' + handle(CONTACT.instagram).split('/').pop()]
].map(([t, h, l]) => `<a href="${h}" target="_blank" rel="noopener"><strong>${t}</strong><span>${l}</span></a>`).join('');
$('#yr').textContent = new Date().getFullYear();
const now = $('#now');
const tick = () => now.textContent = 'Türkiye, ' + new Intl.DateTimeFormat('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }).format(new Date());
tick(); setInterval(tick, 30000);

/* ---------- language (TR default, EN option) ---------- */
const urlLang = new URLSearchParams(location.search).get('lang');
let lang = urlLang || (() => { try { return localStorage.getItem('lang'); } catch (e) { return null; } })() || 'tr';
if (lang !== 'en') lang = 'tr';
if (lang === 'en') {
  document.documentElement.lang = 'en';
  $$('[data-en]').forEach(el => { el.innerHTML = el.dataset.en; });
  $$('[data-cursor-en]').forEach(el => { el.dataset.cursor = el.dataset.cursorEn; });
  document.querySelector('meta[name=description]').content = "Berke Utku: I build products for everyday moments. Eventra, HEREBEE and Yemekvar.";
}
const langBtn = $('#langBtn');
langBtn.textContent = lang === 'en' ? 'TR' : 'EN';
langBtn.setAttribute('aria-label', lang === 'en' ? 'Türkçeye geç' : 'Switch to English');
langBtn.addEventListener('click', () => {
  const next = lang === 'en' ? 'tr' : 'en';
  try { localStorage.setItem('lang', next); } catch (e) {}
  const u = new URL(location.href); u.searchParams.set('lang', next); u.hash = '';
  location.href = u.toString();
});

/* ---------- text splitting ---------- */
$$('.title .ln, .ch-title .ln').forEach(l => { l.innerHTML = [...l.textContent].map(c => `<span class="ch">${c === ' ' ? '&nbsp;' : c}</span>`).join(''); });
const kin = $('.kinetic');
[...kin.childNodes].forEach(node => {
  const wrap = t => t.split(/(\s+)/).map(p => p.trim() ? `<span class="word">${p}</span>` : p).join('');
  if (node.nodeType === 3) { const s = document.createElement('span'); s.innerHTML = wrap(node.textContent); node.replaceWith(...s.childNodes); }
  else node.innerHTML = wrap(node.textContent);
});

/* ---------- engine ---------- */
gsap.registerPlugin(ScrollTrigger);
const mobile = matchMedia('(max-width: 900px)').matches;
let lenis = null;
if (!reduce && window.Lenis) {
  lenis = new Lenis({ lerp: mobile ? 0.12 : 0.075, smoothTouch: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); const el = id.length > 1 && $(id); if (!el) return;
  e.preventDefault(); lenis ? lenis.scrollTo(el, { duration: 1.8 }) : el.scrollIntoView();
}));
const barMax = mobile ? 26 : 62; // letterbox height in px

/* ---------- 1. loader + opening sequence ---------- */
function opening() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to(root, { '--bar': barMax + 'px', duration: 1.4, ease: 'expo.inOut' }, 0)
    .fromTo('.hero-media img', { scale: 1.35, opacity: 0, filter: 'blur(14px) brightness(.4)' }, { scale: 1, opacity: 1, filter: 'blur(0px) brightness(1)', duration: 2.6, ease: 'power3.out' }, .1)
    .from('.title .ch', { yPercent: 118, duration: 1.6, stagger: .055 }, .55)
    .from('.credits .cap span', { yPercent: 110, duration: 1.1, stagger: .14 }, 1.1)
    .from('.hero-foot', { opacity: 0, y: 20, duration: 1.2 }, 1.5)
    .from('.top', { opacity: 0, duration: 1.2 }, 1.4)
    .add(() => { document.body.classList.remove('loading'); lenis && lenis.start(); }, .9);
}
if (reduce) {
  $('#loader').remove(); document.body.classList.remove('loading');
} else {
  const count = $('#count'), obj = { v: 0 };
  const intro = gsap.timeline();
  intro.from('.loader .who span', { yPercent: 110, duration: 1, ease: 'expo.out' })
    .to(obj, { v: 100, duration: 1.7, ease: 'power2.inOut', onUpdate: () => count.textContent = Math.round(obj.v) }, .2)
    .to('#loadRule', { scaleX: 1, duration: 1.7, ease: 'power2.inOut' }, .2)
    .to('#loader', { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '+=.15')
    .add(opening, '-=.55')
    .add(() => $('#loader').remove());
}

/* ---------- 2. hero behaviour ---------- */
if (!reduce) {
  // letterbox opens up as the film begins to scroll
  gsap.fromTo(root, { '--bar': barMax + 'px' }, { '--bar': '0px', ease: 'none', immediateRender: false,
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom 40%', scrub: true } });
  gsap.to('.hero-media img', { scale: 1.18, yPercent: 8, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.title', { yPercent: -35, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom 20%', scrub: true } });
  gsap.to('.credits', { y: -60, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: '10% top', end: '60% top', scrub: true } });
  if (fine) {
    const light = $('#light');
    $('#hero').addEventListener('pointermove', e => {
      gsap.to(light, { '--lx': (e.clientX / innerWidth * 100) + '%', '--ly': (e.clientY / innerHeight * 100) + '%', duration: 1.2, ease: 'power3.out' });
    });
  }

  /* ---------- 3. about ---------- */
  gsap.to('.kinetic .word', { opacity: 1, filter: 'blur(0px)', stagger: .06, ease: 'none',
    scrollTrigger: { trigger: '.kinetic', start: 'top 75%', end: 'bottom 55%', scrub: true } });
  const row = $('#stackRow');
  gsap.fromTo(row, { x: () => innerWidth * .2 }, { x: () => -(row.scrollWidth - innerWidth * .8), ease: 'none',
    scrollTrigger: { trigger: '.stack', start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });

  const row2 = $('#stackRow2');
  gsap.fromTo(row2, { x: () => -(row2.scrollWidth - innerWidth * .8) }, { x: () => innerWidth * .2, ease: 'none',
    scrollTrigger: { trigger: '.stack-2', start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });

  /* ---------- journey ---------- */
  gsap.to('#jline', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.stops', start: 'top 70%', end: 'bottom 70%', scrub: true } });
  $$('.stop').forEach(s => {
    gsap.from($('h3', s), { yPercent: 60, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 80%' } });
    gsap.from([$('.when', s), $('.where', s), ...$$('li', s)], { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: s, start: 'top 78%' } });
  });

  /* ---------- 4. work intro ---------- */
  gsap.from('.work-intro h2 .ln span', { yPercent: 110, duration: 1.5, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.work-intro', start: 'top 70%' } });
}

const mm = gsap.matchMedia();

// DESKTOP: every project is a pinned chapter that opens, holds and fades to black
mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
  gsap.to('.work-intro h2', { scale: 1.8, opacity: 0, ease: 'power2.in',
    scrollTrigger: { trigger: '.work-intro', start: 'top top', end: '+=55%', pin: true, scrub: true } });

  $$('.chapter').forEach(ch => {
    const tl = gsap.timeline({ defaults: { ease: 'none' },
      scrollTrigger: { trigger: ch, start: 'top top', end: '+=160%', pin: true, scrub: 1, anticipatePin: 1 } });
    const screen = $('.ch-screen', ch), img = screen && $('img', screen);
    tl.fromTo($('.ch-num', ch), { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .3 }, 0);
    if (screen) {
      tl.fromTo(screen, { clipPath: 'inset(48% 46% 48% 46%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .34, ease: 'power2.inOut' }, 0)
        .fromTo(img, { scale: 1.5 }, { scale: 1, duration: .55, ease: 'power2.out' }, 0);
    }
    tl.from($$('.ch-title .ch', ch), { yPercent: 115, stagger: .02, duration: .2, ease: 'power3.out' }, .14)
      .from($('.ch-meta', ch).children, { y: 40, opacity: 0, stagger: .03, duration: .16 }, .24);
    const notif = $('.notif', ch);
    if (notif) tl.from(notif, { y: 120, rotate: -8, opacity: 0, duration: .18, ease: 'back.out(1.6)' }, .34);
    const stamp = $('.stamp', ch);
    if (stamp) tl.from(stamp, { scale: 2.2, opacity: 0, duration: .12, ease: 'power4.in' }, .3);
    const steps = $$('.steps li', ch);
    if (steps.length) tl.from(steps, { y: 50, opacity: 0, stagger: .04, duration: .16 }, .26);
    // hold, then the chapter recedes into black
    tl.to({}, { duration: .3 })
      .to(screen || $('.ch-title', ch), { scale: .9, duration: .2 }, '>')
      .to($('.shade', ch), { opacity: .9, duration: .2 }, '<');
  });
});

// MOBILE: no pinning, light reveals tuned for touch
mm.add('(max-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
  $$('.chapter').forEach(ch => {
    const st = { trigger: ch, start: 'top 75%' };
    gsap.from($$('.ch-title .ch', ch), { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: .03, scrollTrigger: st });
    gsap.from($('.ch-num', ch), { opacity: 0, y: 40, duration: 1.2, ease: 'expo.out', scrollTrigger: st });
    const screen = $('.ch-screen', ch);
    if (screen) gsap.fromTo(screen, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: screen, start: 'top 85%' } });
    gsap.from($('.ch-meta', ch).children, { y: 24, opacity: 0, duration: .9, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: $('.ch-meta', ch), start: 'top 85%' } });
  });
});

/* ---------- 5. partners + finale ---------- */
if (!reduce) {
  gsap.from('.partners .lead', { y: 50, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.partners .lead', start: 'top 82%' } });
  gsap.from('.credit', { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: .15, scrollTrigger: { trigger: '.credit-roll', start: 'top 82%' } });
  gsap.from('.mail .ln > span', { yPercent: 110, duration: 1.6, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.mail', start: 'top 85%' } });
  gsap.from('.socials a', { y: 30, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.socials', start: 'top 92%' } });
  gsap.from('.end .fin', { yPercent: 40, opacity: 0, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: '.end', start: 'top 95%' } });
  // final scene: letterbox closes again
  gsap.fromTo(root, { '--bar': '0px' }, { '--bar': barMax + 'px', ease: 'none', immediateRender: false,
    scrollTrigger: { trigger: '.finale', start: 'bottom 130%', end: 'bottom bottom', scrub: true } });
}

/* ---------- cursor (desktop only) ---------- */
if (fine) {
  const cur = $('#cursor'), label = $('#cursorLabel');
  const xTo = gsap.quickTo(cur, 'x', { duration: .5, ease: 'expo.out' });
  const yTo = gsap.quickTo(cur, 'y', { duration: .5, ease: 'expo.out' });
  addEventListener('pointermove', e => { xTo(e.clientX); yTo(e.clientY); cur.classList.add('on'); });
  document.documentElement.addEventListener('pointerleave', () => cur.classList.remove('on'));
  $$('[data-cursor]').forEach(el => {
    el.addEventListener('pointerenter', () => { label.textContent = el.dataset.cursor; cur.classList.add('show'); });
    el.addEventListener('pointerleave', () => cur.classList.remove('show'));
  });
}

addEventListener('load', () => ScrollTrigger.refresh());
