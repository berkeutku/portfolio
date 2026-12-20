/* ======= İLETİŞİM BİLGİLERİ (buradan düzenlenir) ======= */
const CONTACT = {
  email:     "bberkeutku@gmail.com",
  linkedin:  "https://www.linkedin.com/in/berke-utku-b0b607335",
  github:    "https://github.com/berkeutku",
  instagram: "https://www.instagram.com/berkeyorgo"
};
/* ======================================================== */

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- content wiring ---------- */
const [user, domain] = CONTACT.email.split('@');
const mail = $('#mail');
mail.href = 'mailto:' + CONTACT.email;
mail.innerHTML = `${user}<span class="at">@</span><wbr>${domain}`;
const handle = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
$('#socials').innerHTML = [
  ['LinkedIn', CONTACT.linkedin, handle(CONTACT.linkedin).replace('linkedin.com/in/', '')],
  ['GitHub', CONTACT.github, handle(CONTACT.github).replace('github.com/', '')],
  ['Instagram', CONTACT.instagram, '@' + handle(CONTACT.instagram).split('/').pop()]
].map(([t, h, l]) => `<a href="${h}" target="_blank" rel="noopener"><strong>${t}</strong><span>${l}</span></a>`).join('');
$('#yr').textContent = new Date().getFullYear();

// live local time in the header
const now = $('#now');
const tick = () => now.textContent = 'Tarsus, ' + new Intl.DateTimeFormat('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }).format(new Date());
tick(); setInterval(tick, 30000);

/* ---------- split helpers ---------- */
$$('.name .w').forEach(w => { w.innerHTML = [...w.textContent].map(c => `<span class="ch">${c}</span>`).join(''); });
// statement: wrap every word, keep <b> emphasis
const kin = $('.kinetic');
[...kin.childNodes].forEach(node => {
  const wrap = txt => txt.split(/(\s+)/).map(p => p.trim() ? `<span class="word">${p}</span>` : p).join('');
  if (node.nodeType === 3) { const s = document.createElement('span'); s.innerHTML = wrap(node.textContent); node.replaceWith(...s.childNodes); }
  else node.innerHTML = wrap(node.textContent);
});

/* ---------- smooth scroll ---------- */
gsap.registerPlugin(ScrollTrigger);
let lenis = null;
if (!reduce && window.Lenis) {
  lenis = new Lenis({ lerp: 0.08 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); const el = id.length > 1 && $(id); if (!el) return;
  e.preventDefault(); lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView();
}));

/* ---------- hero ---------- */
if (!reduce) {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.name .ch', { yPercent: 115, duration: 1.4, stagger: .045 }, .15)
    .from('.portrait', { clipPath: 'inset(100% 0 0 0)', duration: 1.4 }, .45)
    .from('.portrait img', { scale: 1.35, duration: 1.8 }, .45)
    .from(['.hero-meta', '.hero-foot'], { opacity: 0, y: 14, duration: 1, stagger: .1 }, .7);

  // the two name lines drift apart as you leave
  gsap.to('.name .row:first-child', { xPercent: -7, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.name .row:last-child', { xPercent: 5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // statement words light up while reading
  gsap.to('.statement .word', { opacity: 1, stagger: .05, ease: 'none',
    scrollTrigger: { trigger: '.statement', start: 'top 70%', end: 'bottom 75%', scrub: true } });

  // section titles slide up from a mask
  $$('.s-head h2').forEach(h => {
    h.innerHTML = `<span style="display:block;overflow:hidden;padding-bottom:.08em"><span style="display:block">${h.innerHTML}</span></span>`;
    gsap.from(h.firstChild.firstChild, { yPercent: 105, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
  });
}

/* ---------- the exhibition ---------- */
const pin = $('#pin'), rail = $('#rail'), panels = $$('.panel', rail);
const hudName = $('#hudName'), hudNo = $('#hudNo'), hudBar = $('#hudBar');
function setHud(i, p) {
  const name = panels[i].dataset.name;
  if (hudName.textContent !== name) {
    hudName.textContent = name;
    if (!reduce) gsap.fromTo(hudName, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .5, ease: 'expo.out' });
  }
  hudNo.textContent = String(i).padStart(2, '0') + ' / 03';
  hudBar.style.transform = `scaleX(${p})`;
}

const mm = gsap.matchMedia();
mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
  const dist = () => rail.scrollWidth - innerWidth;
  const ride = gsap.to(rail, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: {
      trigger: pin, pin: true, scrub: 1, start: 'top top', end: () => '+=' + dist(), invalidateOnRefresh: true, anticipatePin: 1,
      onUpdate: s => {
        const x = s.progress * dist() + innerWidth * .5;
        let i = 0; panels.forEach((p, k) => { if (p.offsetLeft <= x) i = k; });
        setHud(i, s.progress);
      }
    }
  });
  const ca = (trigger, start, end) => ({ trigger, containerAnimation: ride, start, end, scrub: true });

  // images open like curtains and settle
  $$('.reveal', rail).forEach(s => {
    gsap.fromTo(s, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: ca(s, 'left 92%', 'left 40%') });
    gsap.fromTo($('img', s), { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: ca(s, 'left 100%', 'right 60%') });
  });
  // Eventra: the huge title slides against the scroll
  gsap.fromTo('.p-eventra .title', { x: () => innerWidth * .25 }, { x: () => -innerWidth * .05, ease: 'none', scrollTrigger: ca('.p-eventra', 'left right', 'right left') });
  gsap.fromTo('.p-eventra .partners-mini', { y: 80, opacity: 0 }, { y: 0, opacity: 1, ease: 'none', scrollTrigger: ca('.p-eventra .partners-mini', 'left 95%', 'left 70%') });
  // HEREBEE: vertical title rises, notification pops
  gsap.fromTo('.p-herebee .vtitle', { yPercent: -42 }, { yPercent: -58, ease: 'none', scrollTrigger: ca('.p-herebee', 'left right', 'right left') });
  gsap.fromTo('.p-herebee .notif', { y: 120, rotate: -6, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, ease: 'none', scrollTrigger: ca('.p-herebee .notif', 'left 95%', 'left 55%') });
  // Yemekvar: outline fills with ink, steps rise
  gsap.fromTo('.p-yemekvar .fill', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: ca('.p-yemekvar', 'left 80%', 'left 0%') });
  gsap.from('.p-yemekvar .steps li', { y: 40, opacity: 0, stagger: .2, ease: 'none', scrollTrigger: ca('.p-yemekvar', 'left 60%', 'left 10%') });
  // meta blocks fade up as each room arrives
  $$('.meta', rail).forEach(m => gsap.from(m.children, { y: 30, opacity: 0, stagger: .12, ease: 'none', scrollTrigger: ca(m, 'left 95%', 'left 55%') }));
  setHud(0, 0);
});

// mobile / reduced motion: native touch scrolling, HUD follows
mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
  const onScroll = () => {
    const max = rail.scrollWidth - rail.clientWidth || 1;
    let i = 0; panels.forEach((p, k) => { if (p.offsetLeft - rail.offsetLeft <= rail.scrollLeft + rail.clientWidth * .4) i = k; });
    setHud(i, rail.scrollLeft / max);
  };
  rail.addEventListener('scroll', onScroll, { passive: true });
  const firstVisible = panels.find(p => getComputedStyle(p).display !== 'none');
  setHud(panels.indexOf(firstVisible), 0);
  return () => rail.removeEventListener('scroll', onScroll);
});

/* ---------- partners + contact ---------- */
if (!reduce) {
  gsap.from('.prow', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.ptable', start: 'top 85%' } });
  gsap.from('.mail', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.mail', start: 'top 90%' } });
  gsap.from('.socials a', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.socials', start: 'top 92%' } });
}

/* ---------- cursor (desktop only) ---------- */
if (finePointer) {
  const cur = $('#cursor'), label = $('#cursorLabel');
  const xTo = gsap.quickTo(cur, 'x', { duration: .45, ease: 'expo.out' });
  const yTo = gsap.quickTo(cur, 'y', { duration: .45, ease: 'expo.out' });
  addEventListener('pointermove', e => { xTo(e.clientX); yTo(e.clientY); });
  $$('[data-cursor]').forEach(el => {
    el.addEventListener('pointerenter', () => { label.textContent = el.dataset.cursor; cur.classList.add('show'); });
    el.addEventListener('pointerleave', () => cur.classList.remove('show'));
  });
}

addEventListener('load', () => ScrollTrigger.refresh());
