/* ==========================================================================
   SOMA — The Body House · concept site by Compass Digital
   --------------------------------------------------------------------------
   CONFIG — studio contact details used by the booking hand-off.
   Leave a value empty ('') until the real detail is known. Empty values
   are handled honestly: the matching button explains it isn't set up yet
   and the visitor can still copy their request summary.
     studioName      Name used in the request message.
     whatsappNumber  International format, digits only, e.g. '94771234567'.
     contactEmail    Address that receives email requests.
   ========================================================================== */
const CONFIG = {
  studioName: 'SOMA — The Body House',
  whatsappNumber: '',
  contactEmail: ''
};

/* ---------- Concept data (illustrative, not a real menu) ---------- */
const CATEGORIES = {
  relax: { label: 'Relaxation Massage', num: 'i.' },
  focus: { label: 'Focused Bodywork', num: 'ii.' },
  special: { label: 'Special Experiences', num: 'iii.' }
};

const SESSION_TYPES = [
  { id: 'relaxation', label: 'Relaxation Massage', note: 'Flowing, calming, all-over' },
  { id: 'focused', label: 'Focused Bodywork', note: 'Firmer or targeted work' },
  { id: 'hotstone', label: 'Hot Stone Massage', note: 'Warmth and slow rhythm' },
  { id: 'aroma', label: 'Aromatherapy Massage', note: 'Scent-led and soft' },
  { id: 'couples', label: 'Couples Massage', note: 'Two guests, side by side' },
  { id: 'ritual', label: 'Full Body Ritual', note: 'A longer, layered session' },
  { id: 'head', label: 'Head & Scalp Massage', note: 'Short and restorative' },
  { id: 'unsure', label: 'Not Sure Yet', note: "We'll help you choose" }
];

const TREATMENTS = [
  { id: 'signature', cat: 'relax', session: 'relaxation', img: 't-signature', w: 800, h: 533,
    name: 'Signature Relaxation Massage',
    short: 'Long, unhurried strokes and a steady rhythm, shaped around how you would like to feel when you leave.',
    exp: 'Begins with a short conversation, then moves slowly from back to shoulders, arms, legs and feet. Pressure stays comfortable and the pace never hurries.',
    suited: 'A first visit, the end of a busy week, or simply wanting an hour of quiet.',
    durations: [60, 90, 120] },
  { id: 'swedish', cat: 'relax', session: 'relaxation', img: 't-swedish', w: 533, h: 800,
    name: 'Swedish-Inspired Massage',
    short: 'Flowing gliding strokes, gentle kneading and rhythmic movement drawn from the classic Swedish style.',
    exp: 'A familiar, all-over massage using oil and long connected strokes. Pressure can be lighter or firmer — just say.',
    suited: 'Anyone who enjoys a classic full-body massage with adjustable pressure.',
    durations: [60, 90] },
  { id: 'aromatherapy', cat: 'relax', session: 'aroma', img: 't-aromatherapy', w: 800, h: 534,
    name: 'Aromatherapy Massage',
    short: 'A soft, flowing massage with a scented oil you choose from a small selection before the session begins.',
    exp: 'You smell a few blends, pick the one you like, and the massage follows a slow, soothing rhythm with that scent in the room.',
    suited: 'People who enjoy scent as part of slowing down. Mention any sensitivities or allergies to the studio first.',
    durations: [60, 90] },
  { id: 'gentle', cat: 'relax', session: 'relaxation', img: 't-gentle', w: 800, h: 533,
    name: 'Gentle Full Body Massage',
    short: 'Light, even pressure from head to feet, with extra care for warmth and comfort throughout.',
    exp: 'A soft-touch massage that keeps you covered and warm, moving gradually through the whole body without deep work.',
    suited: 'Anyone who prefers a soft touch, or who is new to massage.',
    durations: [60, 90] },
  { id: 'deep', cat: 'focus', session: 'focused', img: 't-deep', w: 800, h: 534,
    name: 'Deep Pressure Massage',
    short: 'Slower, firmer work using palms, forearms and thumbs — always adjusted to what feels right to you.',
    exp: 'Pressure builds gradually after a warm-up. Your therapist checks in about intensity and eases off whenever you ask.',
    suited: 'Regular massage-goers who prefer a firmer touch.',
    durations: [60, 90] },
  { id: 'back', cat: 'focus', session: 'focused', img: 't-back', w: 800, h: 533,
    name: 'Back & Shoulder Focus',
    short: 'A session that spends most of its time across the back, shoulder blades and upper arms.',
    exp: 'Concentrated attention where many of us hold the most, with a calm finish across the neck.',
    suited: 'Long days at a desk, carrying bags, or anyone who simply wants their back looked after.',
    durations: [30, 60] },
  { id: 'neck', cat: 'focus', session: 'focused', img: 't-neck', w: 800, h: 518,
    name: 'Neck & Shoulder Relaxation',
    short: 'Careful, attentive work along the neck, shoulders and the base of the skull.',
    exp: 'Slow, precise movements with gentle pressure, ideal as a short session on its own.',
    suited: 'A shorter visit, or anyone who wants their neck and shoulders to feel looser.',
    durations: [30, 60] },
  { id: 'foot', cat: 'focus', session: 'focused', img: 't-foot', w: 800, h: 533,
    name: 'Foot & Leg Massage',
    short: 'Warm oil and steady pressure through the feet, calves and legs.',
    exp: 'Begins at the feet and works up through the lower legs with long, grounding strokes.',
    suited: 'Days spent standing or walking, or anyone who loves a foot massage.',
    durations: [30, 60] },
  { id: 'thai', cat: 'focus', session: 'focused', img: 't-thai', w: 800, h: 533,
    name: 'Thai-Inspired Stretching Session',
    short: 'Assisted stretches and rhythmic compressions on a padded mat, done in comfortable clothing.',
    exp: 'No oil and no table: you stay dressed while your therapist guides gentle stretches and presses at a pace you set.',
    suited: 'People who like movement and stretching. Tell the studio about anything that limits your range of motion.',
    durations: [60, 90] },
  { id: 'hotstone', cat: 'special', session: 'hotstone', img: 't-hotstone', w: 800, h: 533,
    name: 'Hot Stone Massage',
    short: 'Smooth, warmed stones glide alongside the hands, adding gentle heat to a flowing massage.',
    exp: 'Stones are placed and moved slowly along the back and limbs, with warmth checked with you throughout.',
    suited: 'Those who love warmth. Let the studio know if heat is not comfortable for you.',
    durations: [60, 90] },
  { id: 'couples', cat: 'special', session: 'couples', img: 't-couples', w: 800, h: 450,
    name: 'Couples Massage',
    short: 'Two guests, side by side, each with their own therapist and their own choice of pressure.',
    exp: 'The same room and the same quiet, with each guest choosing the style and pressure that suits them.',
    suited: 'Partners, friends or family who would like to share the experience.',
    durations: [60, 90], couples: true },
  { id: 'ritual', cat: 'special', session: 'ritual', img: 't-ritual', w: 533, h: 800,
    name: 'Full Body Ritual',
    short: 'A longer, layered session — a slow warm-up, a full-body massage and a quiet finish for the head and feet.',
    exp: 'Time is the point: nothing is rushed, and the final minutes are spent on the scalp and feet before a moment of stillness.',
    suited: 'A special occasion, or whenever one hour does not feel like enough.',
    durations: [90, 120] },
  { id: 'head', cat: 'special', session: 'head', img: 't-head', w: 600, h: 800,
    name: 'Head & Scalp Massage',
    short: 'Gentle, rhythmic pressure through the scalp, temples, neck and shoulders.',
    exp: 'Slow circles and light pressure, usually with little or no oil, leaving you feeling unhurried and clear.',
    suited: 'A short visit, or as a calm counterpart to a longer session.',
    durations: [30, 60] }
];

const THERAPISTS = [
  { id: 'maren', name: 'Maren Ostra', img: 'th-1', w: 533, h: 800,
    spec: 'Slow relaxation & aromatherapy',
    intro: 'Works at an unhurried pace and likes to begin every session with a short conversation about how you would like to feel afterwards.',
    prefers: ['Swedish-inspired', 'Aromatherapy', 'Gentle full body'] },
  { id: 'teo', name: 'Teo Halvard', img: 'th-2', w: 800, h: 534,
    spec: 'Focused bodywork & deep pressure',
    intro: 'Reads the back and shoulders carefully and checks in often, so that firmer work always stays comfortable.',
    prefers: ['Deep pressure', 'Back & shoulder', 'Thai-inspired stretching'] },
  { id: 'ines', name: 'Ines Moreau', img: 'th-3', w: 800, h: 533,
    spec: 'Hot stone & longer rituals',
    intro: 'Enjoys longer sessions where warmth, rhythm and quiet do most of the work.',
    prefers: ['Hot stone', 'Full body ritual', 'Head & scalp'] }
];

const PARTY = ['Individual Session', 'Couples Session', 'Not Sure Yet'];
const PRESSURE = ['Gentle', 'Medium', 'Firm', 'No Preference'];
const FOCUS = ['Back', 'Shoulders', 'Neck', 'Legs', 'Feet', 'Head and scalp', 'Full body', 'No specific focus'];
const TIMES = [
  { v: 'Morning', n: 'Early in the day' },
  { v: 'Late Morning', n: 'Towards midday' },
  { v: 'Afternoon', n: 'After lunch' },
  { v: 'Flexible', n: 'Any time works' }
];

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const byId = id => TREATMENTS.find(t => t.id === id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const img = (key, w, h, alt, sizes = '(max-width: 820px) 92vw, 40vw', lazy = true) =>
  `<img src="assets/img/${key}-800.webp" srcset="assets/img/${key}-800.webp ${w}w, assets/img/${key}-1600.webp ${w * 2}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''}>`;
const durText = d => d.map(m => `${m} min`).join(' · ');

/* ---------- Year ---------- */
$('#year').textContent = new Date().getFullYear();

/* ---------- Mobile nav ---------- */
const menuBtn = $('#menuBtn');
const nav = $('#nav');
function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('menu-open', open);
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); } });

const header = $('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Treatments ---------- */
function renderTreatments() {
  const wrap = $('#treatmentPanels');
  wrap.innerHTML = Object.entries(CATEGORIES).map(([cat, c], ci) => {
    const list = TREATMENTS.filter(t => t.cat === cat);
    const [feat, ...rest] = list;
    return `
    <div class="tpanel" role="tabpanel" id="panel-${cat}" aria-labelledby="tab-${cat}" ${ci ? 'hidden' : ''}>
      <article class="tfeat">
        <figure class="tfeat__img">${img(feat.img, feat.w, feat.h, feat.name, '(max-width: 820px) 92vw, 46vw')}</figure>
        <div class="tfeat__body">
          <p class="label"><span class="label__num">${c.num} 01</span> ${c.label}</p>
          <h3 class="tfeat__name">${feat.name}</h3>
          <p class="tfeat__short">${feat.short}</p>
          <p class="tfeat__for"><span>Suited to</span>${feat.suited}</p>
          <p class="tdur"><span>Example durations</span>${durText(feat.durations)}</p>
          <p class="tprice">Price · set by studio</p>
          <div class="tactions">
            <button class="btn btn--line-light" data-explore="${feat.id}">Explore Treatment</button>
            <button class="btn btn--solid" data-book-treatment="${feat.id}">Book This Treatment</button>
          </div>
        </div>
      </article>
      <ol class="tlist">
        ${rest.map((t, i) => `
        <li class="trow">
          <span class="trow__n">${String(i + 2).padStart(2, '0')}</span>
          <figure class="trow__img">${img(t.img, t.w, t.h, t.name, '(max-width: 820px) 30vw, 18vw')}</figure>
          <div class="trow__main">
            <h3 class="trow__name">${t.name}</h3>
            <p class="trow__short">${t.short}</p>
            <p class="tdur"><span>Example durations</span>${durText(t.durations)}</p>
          </div>
          <div class="trow__actions">
            <button class="link-arrow link-arrow--light" data-explore="${t.id}">Explore Treatment</button>
            <button class="btn btn--solid btn--sm" data-book-treatment="${t.id}">Book This Treatment</button>
          </div>
        </li>`).join('')}
      </ol>
    </div>`;
  }).join('');
}
renderTreatments();

// Tabs (roving tabindex, arrow keys)
const tabs = $$('.tabs [role="tab"]');
function selectTab(tab, focus = true) {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = $('#' + t.getAttribute('aria-controls'));
    panel.hidden = !on;
    if (on && !reduceMotion) { panel.classList.remove('is-in'); void panel.offsetWidth; panel.classList.add('is-in'); }
  });
  if (focus) tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t, false));
  t.addEventListener('keydown', e => {
    let n = null;
    if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
    if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
    if (e.key === 'Home') n = tabs[0];
    if (e.key === 'End') n = tabs[tabs.length - 1];
    if (n) { e.preventDefault(); selectTab(n); }
  });
});

/* ---------- Modal (treatment detail) ---------- */
const modal = $('#treatModal');
let modalReturn = null;
let modalTreatment = null;
function openTreatment(id) {
  const t = byId(id);
  if (!t) return;
  modalTreatment = t;
  modalReturn = document.activeElement;
  const mi = $('#mImg');
  mi.src = `assets/img/${t.img}-1600.webp`;
  mi.alt = t.name;
  $('#mCat').innerHTML = `<span class="label__num">${CATEGORIES[t.cat].num}</span> ${CATEGORIES[t.cat].label}`;
  $('#mTitle').textContent = t.name;
  $('#mDesc').textContent = t.short;
  $('#mExp').textContent = t.exp;
  $('#mFor').textContent = t.suited;
  $('#mDur').innerHTML = t.durations.map(d => `<li>${d} min</li>`).join('');
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  requestAnimationFrame(() => modal.classList.add('is-open'));
  $('.modal__close', modal).focus();
}
function closeModal() {
  modal.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
  setTimeout(() => { modal.hidden = true; }, reduceMotion ? 0 : 300);
  if (modalReturn) modalReturn.focus();
}
modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
$('#mBook').addEventListener('click', () => { const id = modalTreatment.id; closeModal(); bookTreatment(id); });

function trapFocus(container, e) {
  const f = $$('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])', container).filter(el => !el.disabled && el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* ---------- Global delegated clicks ---------- */
document.addEventListener('click', e => {
  const ex = e.target.closest('[data-explore]');
  if (ex) { e.preventDefault(); openTreatment(ex.dataset.explore); return; }
  const bt = e.target.closest('[data-book-treatment]');
  if (bt) { e.preventDefault(); bookTreatment(bt.dataset.bookTreatment); return; }
  const bc = e.target.closest('[data-book-couples]');
  if (bc) { e.preventDefault(); bookCouples(); return; }
  const bth = e.target.closest('[data-book-therapist]');
  if (bth) { e.preventDefault(); bookTherapist(bth.dataset.bookTherapist); return; }
});

/* ---------- Therapists ---------- */
$('#therapistList').innerHTML = THERAPISTS.map((t, i) => `
  <article class="ther ther--${i + 1}">
    <figure class="ther__img">${img(t.img, t.w, t.h, 'Licensed stock photograph of massage work, used to illustrate the concept profile', '(max-width: 820px) 92vw, 30vw')}</figure>
    <div class="ther__body">
      <p class="ther__tag">Concept profile · fictional</p>
      <h3 class="ther__name">${t.name}</h3>
      <p class="ther__spec">${t.spec}</p>
      <p class="ther__intro">${t.intro}</p>
      <p class="ther__pref-h">Preferred techniques</p>
      <ul class="ther__pref">${t.prefers.map(p => `<li>${p}</li>`).join('')}</ul>
      <button class="link-arrow" data-book-therapist="${t.id}">Request a session with ${t.name.split(' ')[0]}</button>
    </div>
  </article>`).join('');

/* ---------- Find-your-style rail ---------- */
const styleCards = $$('.style');
styleCards.forEach(card => {
  const open = () => { styleCards.forEach(c => c.classList.toggle('is-open', c === card)); };
  card.addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover) and (min-width: 1025px)').matches) open(); });
  card.addEventListener('focusin', open);
  card.addEventListener('click', e => { if (!e.target.closest('button')) open(); });
});

/* ---------- Experience steps (image swap) ---------- */
const stepImgs = $$('[data-step-img]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const n = en.target.dataset.step;
        $$('.step').forEach(s => s.classList.toggle('is-active', s === en.target));
        stepImgs.forEach(im => im.classList.toggle('is-active', im.dataset.stepImg === n));
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  $$('.step').forEach(s => io.observe(s));
}

/* ---------- Gallery lightbox ---------- */
const gItems = $$('#gallery .g');
const lb = $('#lightbox');
let lbIndex = 0, lbReturn = null;
function showLb(i) {
  lbIndex = (i + gItems.length) % gItems.length;
  const b = gItems[lbIndex];
  const im = $('img', b);
  $('#lbImg').src = b.dataset.full;
  $('#lbImg').alt = im.alt;
  $('#lbCap').textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${String(gItems.length).padStart(2, '0')} — ${im.alt}`;
}
gItems.forEach((b, i) => {
  b.setAttribute('aria-label', `Open image: ${$('img', b).alt}`);
  b.addEventListener('click', () => {
    lbReturn = b; showLb(i); lb.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => lb.classList.add('is-open'));
    $('.lightbox__close', lb).focus();
  });
});
function closeLb() {
  lb.classList.remove('is-open'); document.body.classList.remove('no-scroll');
  setTimeout(() => { lb.hidden = true; }, reduceMotion ? 0 : 250);
  if (lbReturn) lbReturn.focus();
}
lb.addEventListener('click', e => {
  const a = e.target.closest('[data-lb]');
  if (a) { const k = a.dataset.lb; if (k === 'close') closeLb(); if (k === 'prev') showLb(lbIndex - 1); if (k === 'next') showLb(lbIndex + 1); return; }
  if (e.target === lb || e.target.classList.contains('lightbox__inner')) closeLb();
});
document.addEventListener('keydown', e => {
  if (!lb.hidden) {
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
    if (e.key === 'ArrowRight') showLb(lbIndex + 1);
    if (e.key === 'Tab') trapFocus(lb, e);
  } else if (!modal.hidden) {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') trapFocus(modal, e);
  }
});

/* ---------- FAQ accordion ---------- */
$$('.acc__item button').forEach(btn => {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.closest('.acc__item').classList.toggle('is-open', !open);
  });
});

/* ---------- Reveal on scroll ---------- */
if (!reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-reveal');
  const rio = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-visible'); rio.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
  $$('.reveal, .reveal-img, .sec-head, .trow, .ther, .g, .values li, .step').forEach(el => rio.observe(el));
}
requestAnimationFrame(() => document.body.classList.add('is-loaded'));

/* ==========================================================================
   BOOKING FLOW
   ========================================================================== */
const state = {
  session: '', treatment: '', duration: '', party: '', guests: '',
  pressure: 'No Preference', focus: [], therapist: 'none',
  date: null, time: '', name: '', email: '', phone: '', notes: ''
};
const TOTAL = 11;
let current = 1;
const form = $('#bookingForm');

function option(group, value, label, note = '', type = 'radio', checked = false) {
  const id = `${group}-${String(value).replace(/[^a-z0-9]/gi, '')}`;
  return `<label class="opt" for="${id}">
    <input type="${type}" id="${id}" name="${group}" value="${esc(value)}" ${checked ? 'checked' : ''}>
    <span class="opt__box"><span class="opt__label">${label}</span>${note ? `<span class="opt__note">${note}</span>` : ''}</span>
  </label>`;
}

function renderStatic() {
  $('#optSession').innerHTML = SESSION_TYPES.map((s, i) =>
    option('session', s.id, `<em>${String(i + 1).padStart(2, '0')}</em>${s.label}`, s.note)).join('');
  $('#optParty').innerHTML = PARTY.map(p => option('party', p, p)).join('');
  $('#optPressure').innerHTML = PRESSURE.map(p => option('pressure', p, p, '', 'radio', p === state.pressure)).join('');
  $('#optFocus').innerHTML = FOCUS.map(f => option('focus', f, f, '', 'checkbox')).join('');
  $('#optTherapist').innerHTML =
    THERAPISTS.map(t => option('therapist', t.id, `<span class="mono" aria-hidden="true">${t.name.split(' ').map(x => x[0]).join('')}</span>${t.name}`, `${t.spec} · concept profile`)).join('') +
    option('therapist', 'none', '<span class="mono" aria-hidden="true">—</span>No Preference', 'Whoever is best placed for your request', 'radio', true);
  $('#optTime').innerHTML = TIMES.map(t => option('time', t.v, t.v, t.n)).join('');
}
renderStatic();

function renderTreatmentOptions() {
  const list = state.session && state.session !== 'unsure'
    ? TREATMENTS.filter(t => t.session === state.session)
    : TREATMENTS;
  $('#treatmentHint').textContent = state.session === 'unsure'
    ? 'All concept treatments are listed. Pick the closest, or "Help me choose" and the studio will suggest one.'
    : 'Concept treatments matching your session type.';
  let html = list.map(t => option('treatment', t.id, t.name, `${t.short} <i>${durText(t.durations)}</i>`, 'radio', t.id === state.treatment)).join('');
  if (state.session === 'unsure') html += option('treatment', 'help', 'Help me choose', 'Describe what you are hoping for in your requests', 'radio', state.treatment === 'help');
  $('#optTreatment').innerHTML = html;
  // auto-select when there is only one match
  if (list.length === 1 && state.session !== 'unsure') { state.treatment = list[0].id; $('#optTreatment input').checked = true; }
  if (state.treatment && !list.some(t => t.id === state.treatment) && state.treatment !== 'help') state.treatment = '';
}

function availableDurations() {
  const t = byId(state.treatment);
  return t ? t.durations : [30, 60, 90, 120];
}
function renderDurations() {
  const d = availableDurations();
  if (state.duration && !d.includes(Number(state.duration))) state.duration = '';
  $('#optDuration').innerHTML = d.map(m => option('duration', m, `${m}<small> min</small>`, 'example', 'radio', String(m) === String(state.duration))).join('');
}

function syncParty() {
  $$('#optParty input').forEach(i => { i.checked = i.value === state.party; });
  $('#guestWrap').hidden = state.party !== 'Couples Session';
  if (state.party === 'Couples Session' && !state.guests) { state.guests = $('#guestCount').value; }
}

// Read inputs into state
form.addEventListener('change', e => {
  const el = e.target;
  switch (el.name) {
    case 'session':
      state.session = el.value;
      if (state.treatment && state.treatment !== 'help' && byId(state.treatment)?.session !== state.session && state.session !== 'unsure') state.treatment = '';
      if (state.session === 'couples') { state.party = 'Couples Session'; state.guests = state.guests || '2 guests'; }
      break;
    case 'treatment':
      state.treatment = el.value;
      if (byId(el.value)?.couples) { state.party = 'Couples Session'; state.guests = state.guests || '2 guests'; }
      break;
    case 'duration': state.duration = el.value; break;
    case 'party':
      state.party = el.value;
      state.guests = el.value === 'Couples Session' ? $('#guestCount').value : '';
      syncParty();
      break;
    case 'guests': state.guests = el.value; break;
    case 'pressure': state.pressure = el.value; break;
    case 'focus': {
      let f = $$('#optFocus input:checked').map(i => i.value);
      if (el.value === 'No specific focus' && el.checked) f = ['No specific focus'];
      else if (el.checked) f = f.filter(x => x !== 'No specific focus');
      $$('#optFocus input').forEach(i => { i.checked = f.includes(i.value); });
      state.focus = f;
      break;
    }
    case 'therapist': state.therapist = el.value; break;
    case 'time': state.time = el.value; break;
  }
  clearError();
  updateSummary();
});
form.addEventListener('input', e => {
  const el = e.target;
  if (['name', 'email', 'phone', 'notes'].includes(el.name)) {
    state[el.name] = el.value.trim();
    if (el.getAttribute('aria-invalid') === 'true') validateField(el);
    updateSummary();
  }
});
form.addEventListener('submit', e => e.preventDefault());

/* ---------- Validation ---------- */
const stepEl = n => $(`.bk-step[data-step="${n}"]`);
function showError(msg) { const p = $('.bk-error', stepEl(current)); if (p) p.textContent = msg; }
function clearError() { const p = $('.bk-error', stepEl(current)); if (p) p.textContent = ''; }

const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phoneOk = v => (v.replace(/\D/g, '').length >= 7) && /^[+\d][\d\s().-]*$/.test(v);
function validateField(el) {
  const v = el.value.trim();
  let msg = '';
  if (el.id === 'fName') msg = v.length < 2 ? 'Please enter your full name.' : '';
  if (el.id === 'fEmail') msg = !v ? 'Please enter your email address.' : (!emailOk(v) ? 'That email address doesn’t look complete.' : '');
  if (el.id === 'fPhone') msg = !v ? 'Please enter a phone or WhatsApp number.' : (!phoneOk(v) ? 'Please use digits, spaces or a leading +.' : '');
  const err = $('#' + el.getAttribute('aria-describedby'));
  el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (err) err.textContent = msg;
  return !msg;
}
[['fName', 'errName'], ['fEmail', 'errEmail'], ['fPhone', 'errPhone']].forEach(([i, e]) => {
  const el = $('#' + i);
  el.setAttribute('aria-describedby', e);
  el.addEventListener('blur', () => { if (el.value) validateField(el); });
});

function validateStep(n) {
  switch (n) {
    case 1: if (!state.session) return showError('Please choose a session type to continue.'), false; break;
    case 2: if (!state.treatment) return showError('Please choose a treatment to continue.'), false; break;
    case 3: if (!state.duration) return showError('Please choose a duration to continue.'), false; break;
    case 4: if (!state.party) return showError('Please choose an individual or couples session.'), false; break;
    case 8: if (!state.date) return showError('Please choose a preferred date on the calendar.'), false; break;
    case 9: if (!state.time) return showError('Please choose a preferred time of day.'), false; break;
    case 10: {
      const ok = ['fName', 'fEmail', 'fPhone'].map(id => validateField($('#' + id)));
      if (ok.includes(false)) { $(`#${['fName', 'fEmail', 'fPhone'][ok.indexOf(false)]}`).focus(); return false; }
      break;
    }
  }
  return true;
}

/* ---------- Step navigation ---------- */
function prepareStep(n) {
  if (n === 2) renderTreatmentOptions();
  if (n === 3) renderDurations();
  if (n === 4) syncParty();
  if (n === 8) renderCalendar();
  if (n === 11) renderReview();
}
function goTo(n, { focus = true } = {}) {
  n = Math.max(1, Math.min(12, n));
  prepareStep(n);
  $$('.bk-step').forEach(s => {
    const on = Number(s.dataset.step) === n;
    s.hidden = !on;
    s.classList.toggle('is-current', on);
  });
  current = n;
  const done = n === 12;
  $('#bkNav').hidden = done;
  $('#bkBack').disabled = n === 1;
  $('#bkNext').textContent = n === 11 ? 'Request My Session' : 'Continue';
  $('#bkNext').classList.toggle('btn--big', n === 11);
  $('#bkCount').textContent = done ? 'Request prepared' : `Step ${String(n).padStart(2, '0')} of ${TOTAL}`;
  $('#bkBar').style.width = `${(Math.min(n, TOTAL) / TOTAL) * 100}%`;
  if (focus) {
    const target = done ? $('#bkDone') : $('legend', stepEl(n));
    if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
    const top = $('#booking .bk').getBoundingClientRect().top + window.scrollY - 90;
    if (Math.abs(window.scrollY - top) > 200 || $('#booking .bk').getBoundingClientRect().top < 0) window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  updateSummary();
}
$('#bkNext').addEventListener('click', () => {
  if (!validateStep(current)) return;
  if (current === 11) return submitRequest();
  goTo(current + 1);
});
$('#bkBack').addEventListener('click', () => goTo(current - 1));
$('#editRequest').addEventListener('click', () => goTo(11));

/* ---------- External entry points ---------- */
function scrollToBooking() {
  $('#booking').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}
function setRadio(group, value) { $$(`input[name="${group}"]`).forEach(i => { i.checked = i.value === value; }); }
function bookTreatment(id) {
  const t = byId(id);
  if (!t) return;
  state.session = t.session;
  state.treatment = t.id;
  if (state.duration && !t.durations.includes(Number(state.duration))) state.duration = '';
  if (t.couples) { state.party = 'Couples Session'; state.guests = state.guests || '2 guests'; }
  setRadio('session', t.session);
  goTo(3, { focus: false });
  scrollToBooking();
  setTimeout(() => $('legend', stepEl(3)).focus({ preventScroll: true }), reduceMotion ? 0 : 600);
}
function bookCouples() {
  state.session = 'couples';
  state.treatment = 'couples';
  state.party = 'Couples Session';
  state.guests = state.guests || '2 guests';
  setRadio('session', 'couples');
  goTo(3, { focus: false });
  scrollToBooking();
  setTimeout(() => $('legend', stepEl(3)).focus({ preventScroll: true }), reduceMotion ? 0 : 600);
}
function bookTherapist(id) {
  state.therapist = id;
  setRadio('therapist', id);
  updateSummary();
  scrollToBooking();
  setTimeout(() => $('legend', stepEl(current)).focus({ preventScroll: true }), reduceMotion ? 0 : 600);
}
$$('[data-book]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setMenu(false); scrollToBooking(); }));

/* ---------- Calendar ---------- */
const today = new Date(); today.setHours(0, 0, 0, 0);
let view = new Date(today.getFullYear(), today.getMonth(), 1);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const fmtDate = d => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
let focusDate = null;

function renderCalendar(dir = 0) {
  const grid = $('#calGrid');
  const y = view.getFullYear(), m = view.getMonth();
  $('#calTitle').textContent = `${MONTHS[m]} ${y}`;
  $('#calPrev').disabled = y === today.getFullYear() && m === today.getMonth();
  const first = new Date(y, m, 1);
  const lead = (first.getDay() + 6) % 7; // Monday-first
  const days = new Date(y, m + 1, 0).getDate();
  let cells = '';
  let row = '';
  const total = Math.ceil((lead + days) / 7) * 7;
  if (!focusDate || focusDate.getMonth() !== m || focusDate.getFullYear() !== y) {
    focusDate = state.date && state.date.getMonth() === m && state.date.getFullYear() === y ? state.date
      : (y === today.getFullYear() && m === today.getMonth() ? today : new Date(y, m, 1));
  }
  for (let i = 0; i < total; i++) {
    const dnum = i - lead + 1;
    if (dnum < 1 || dnum > days) { row += '<span class="cal__cell cal__cell--empty" role="gridcell"></span>'; }
    else {
      const d = new Date(y, m, dnum);
      const past = d < today;
      const cls = ['cal__day'];
      if (sameDay(d, today)) cls.push('is-today');
      if (sameDay(d, state.date)) cls.push('is-selected');
      const label = `${fmtDate(d)}${sameDay(d, today) ? ', today' : ''}${past ? ', unavailable — past date' : ''}`;
      row += `<span class="cal__cell" role="gridcell"><button type="button" class="${cls.join(' ')}" data-date="${iso(d)}" aria-label="${label}" aria-pressed="${sameDay(d, state.date)}" ${past ? 'disabled' : ''} tabindex="${sameDay(d, focusDate) && !past ? 0 : -1}">${dnum}</button></span>`;
    }
    if (i % 7 === 6) { cells += `<div class="cal__row" role="row">${row}</div>`; row = ''; }
  }
  grid.innerHTML = cells;
  // ensure one focusable day
  if (!$('.cal__day[tabindex="0"]', grid)) { const f = $('.cal__day:not([disabled])', grid); if (f) f.tabIndex = 0; }
  if (dir && !reduceMotion) {
    grid.classList.remove('slide-l', 'slide-r'); void grid.offsetWidth;
    grid.classList.add(dir > 0 ? 'slide-l' : 'slide-r');
  }
}
$('#calPrev').addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); renderCalendar(-1); });
$('#calNext').addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); renderCalendar(1); });
$('#calGrid').addEventListener('click', e => {
  const b = e.target.closest('.cal__day');
  if (!b || b.disabled) return;
  const [y, m, d] = b.dataset.date.split('-').map(Number);
  state.date = new Date(y, m - 1, d);
  focusDate = state.date;
  $('#calPicked').innerHTML = `Preferred date: <strong>${fmtDate(state.date)}</strong>`;
  renderCalendar();
  $(`.cal__day[data-date="${b.dataset.date}"]`).focus();
  clearError();
  updateSummary();
});
$('#calGrid').addEventListener('keydown', e => {
  const b = e.target.closest('.cal__day');
  if (!b) return;
  const map = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
  if (!(e.key in map)) return;
  e.preventDefault();
  const [y, m, d] = b.dataset.date.split('-').map(Number);
  const next = new Date(y, m - 1, d + map[e.key]);
  if (next < today) return;
  focusDate = next;
  if (next.getMonth() !== view.getMonth() || next.getFullYear() !== view.getFullYear()) {
    const dir = next > new Date(y, m - 1, d) ? 1 : -1;
    view = new Date(next.getFullYear(), next.getMonth(), 1);
    renderCalendar(dir);
  } else {
    $$('.cal__day', $('#calGrid')).forEach(x => { x.tabIndex = -1; });
  }
  const t = $(`.cal__day[data-date="${iso(next)}"]`);
  if (t) { t.tabIndex = 0; t.focus(); }
});

/* ---------- Summary ---------- */
function values() {
  const t = byId(state.treatment);
  const th = THERAPISTS.find(x => x.id === state.therapist);
  return {
    session: SESSION_TYPES.find(s => s.id === state.session)?.label || '',
    treatment: state.treatment === 'help' ? 'Help me choose' : (t ? t.name : ''),
    duration: state.duration ? `${state.duration} minutes (preference)` : '',
    party: state.party,
    guests: state.party === 'Couples Session' ? state.guests : (state.party ? '1 guest' : ''),
    pressure: state.pressure || 'No Preference',
    focus: state.focus.length ? state.focus.join(', ') : 'No specific focus',
    therapist: th ? `${th.name} (concept profile)` : 'No Preference',
    date: state.date ? fmtDate(state.date) : '',
    time: state.time,
    name: state.name, email: state.email, phone: state.phone, notes: state.notes
  };
}
const ROWS = [
  ['session', 'Session type', 1], ['treatment', 'Treatment', 2], ['duration', 'Duration', 3],
  ['party', 'Individual / couples', 4], ['guests', 'Guests', 4], ['pressure', 'Pressure', 5],
  ['focus', 'Focus areas', 6], ['therapist', 'Therapist', 7], ['date', 'Preferred date', 8],
  ['time', 'Preferred time', 9], ['name', 'Name', 10], ['email', 'Email', 10], ['phone', 'Phone / WhatsApp', 10],
  ['notes', 'Special requests', 10]
];
function updateSummary() {
  const v = values();
  $('#liveSummary').innerHTML = ROWS.filter(([k]) => !['email', 'phone', 'notes', 'guests'].includes(k) || v[k])
    .map(([k, l]) => `<div class="${v[k] ? '' : 'is-empty'}"><dt>${l}</dt><dd>${v[k] ? esc(v[k]) : '—'}</dd></div>`).join('');
}
function renderReview() {
  const v = values();
  $('#review').innerHTML = ROWS.map(([k, l, s]) => `<div><dt>${l}</dt><dd>${v[k] ? esc(v[k]) : '<span class="muted">Not given</span>'}</dd><button type="button" class="review__edit" data-goto="${s}" aria-label="Edit ${l}">Edit</button></div>`).join('');
}
$('#review').addEventListener('click', e => { const b = e.target.closest('[data-goto]'); if (b) goTo(Number(b.dataset.goto)); });

function summaryText() {
  const v = values();
  return [
    'Hello, I would like to request a massage appointment.',
    '',
    `Name: ${v.name}`,
    `Session: ${v.session}`,
    `Treatment: ${v.treatment}`,
    `Duration preference: ${v.duration}`,
    `Individual / Couples: ${v.party}`,
    `Guest count: ${v.guests}`,
    `Pressure preference: ${v.pressure}`,
    `Focus areas: ${v.focus}`,
    `Therapist preference: ${v.therapist}`,
    `Preferred date: ${v.date}`,
    `Preferred time: ${v.time}`,
    `Email: ${v.email}`,
    `Phone / WhatsApp: ${v.phone}`,
    `Additional requests: ${v.notes || 'None'}`,
    '',
    'I understand this is a request and not a confirmed appointment.'
  ].join('\n');
}

/* ---------- Submit & hand-off ---------- */
function submitRequest() {
  for (const s of [1, 2, 3, 4, 8, 9, 10]) {
    if (!validateStep(s)) { goTo(s); validateStep(s); return; }
  }
  $('#summaryText').textContent = summaryText();
  $('#handoffMsg').textContent = '';
  const wa = $('#sendWhatsApp'), em = $('#sendEmail');
  wa.classList.toggle('is-unset', !CONFIG.whatsappNumber);
  em.classList.toggle('is-unset', !CONFIG.contactEmail);
  if (!CONFIG.whatsappNumber && !CONFIG.contactEmail) {
    $('#handoffMsg').textContent = 'Studio contact details have not been configured on this concept site yet, so requests can’t be sent directly. Copy your summary below to keep it.';
  }
  goTo(12);
}
$('#sendWhatsApp').addEventListener('click', () => {
  const num = CONFIG.whatsappNumber.replace(/\D/g, '');
  if (!num) {
    $('#handoffMsg').textContent = 'WhatsApp hasn’t been set up for this concept studio yet. Your summary is still here — use Copy Summary to keep it.';
    return;
  }
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(summaryText())}`, '_blank', 'noopener');
  $('#handoffMsg').textContent = 'WhatsApp opened in a new tab with your request. Remember: the appointment is not confirmed until the studio replies.';
});
$('#sendEmail').addEventListener('click', () => {
  if (!CONFIG.contactEmail) {
    $('#handoffMsg').textContent = 'An email address hasn’t been set up for this concept studio yet. Use Copy Summary to keep your request.';
    return;
  }
  const v = values();
  const subject = `Massage appointment request — ${v.treatment} — ${v.date}`;
  window.location.href = `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText())}`;
  $('#handoffMsg').textContent = 'Your email app should open with the request filled in. The appointment is not confirmed until the studio replies.';
});
$('#copySummary').addEventListener('click', async () => {
  const text = summaryText();
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (_) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand('copy'); } catch (__) { ok = false; }
    ta.remove();
  }
  $('#handoffMsg').textContent = ok ? 'Summary copied to your clipboard.' : 'Copying isn’t available in this browser — select the summary text below and copy it manually.';
});

goTo(1, { focus: false });
