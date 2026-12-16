'use strict';
const one = (query, scope = document) => scope.querySelector(query);
const many = (query, scope = document) => Array.from(scope.querySelectorAll(query));
const wa = 'https://wa.me/972556635748';
many('[data-wa]').forEach(link => {
  link.href = wa + '?text=' + encodeURIComponent(link.dataset.wa);
});

const menu = one('#menu');
const bar = one('.bar');
const toggle = one('.menu-toggle');
const links = many('a', menu);
const sections = [...links.map(link => one(link.hash)), one('#contact')];
function openMenu(open) {
  menu.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'סגירת תפריט' : 'פתיחת תפריט');
}
toggle.addEventListener('click', () => openMenu(!menu.classList.contains('is-open')));
document.addEventListener('click', e => {
  if (!toggle.contains(e.target) && (!menu.contains(e.target) || e.target.closest('a'))) openMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('is-open')) {
    openMenu(false);
    toggle.focus();
  }
});
bar.addEventListener('focusout', e => {
  if (e.relatedTarget && !bar.contains(e.relatedTarget)) openMenu(false);
});
toggle.addEventListener('keydown', e => {
  if (e.key === 'Tab' && !e.shiftKey && menu.classList.contains('is-open')) {
    e.preventDefault(); links[0].focus();
  }
});
links.at(-1).addEventListener('keydown', e => {
  if (e.key === 'Tab' && !e.shiftKey && menu.classList.contains('is-open')) {
    e.preventDefault(); openMenu(false); toggle.focus();
  }
});
const desktop = window.matchMedia('(min-width:961px)');
desktop.addEventListener('change', () => openMenu(false));
let last = -1;
function updateActive(){
  const marker = bar.offsetHeight + Math.min(165, window.innerHeight * .22);
  let current = 0;
  sections.forEach((section, i) => {
    const y = section.getBoundingClientRect().top;
    if (y <= marker) current = i;
  });
  // On larger screens the FAQ and directions are side by side.
  if (current === 4 && window.matchMedia('(min-width: 761px)').matches && location.hash !== '#location') current = 3;
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
  if (current === last) return;
  last = current;
  links.forEach((link, i) => {
    if(i === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',updateActive,{passive:true});
window.addEventListener('resize',updateActive);
window.addEventListener('hashchange',updateActive);
window.addEventListener('load',updateActive);
updateActive();

const photos = [
  ['autumn','יוצרים עם עלי שלכת','תלמיד מדביק עלים צבעוניים על דף בשיעור יצירה',39],
  ['pencils','לומדים בקבוצות','ארבעה תלמידים עובדים בחוברות סביב שולחן משותף',51],
  ['candles','מדליקים נרות זיכרון','תלמידים מדליקים נרות לזכר הרב עובדיה יוסף',50],
  ['friends','חוגגים יום הולדת בכיתה','שני חברים מחייכים בחגיגת יום הולדת בכיתה',32],
  ['leaves','הסתיו מגיע לכיתה','תלמידים יוצרים בעזרת עלים שאספו',33],
  ['workbooks','עבודה בחוברות','שני תלמידים קוראים וכותבים בחוברות',32],
  ['yard','הפסקה בחצר','שולחנות טניס שולחן בחצר בית הספר',51],
  ['group','מתרגלים יחד','שלושה תלמידים מתרגלים כתיבה בקבוצה',47],
  ['heritage','פינת זיכרון','תמונת הרב עובדיה יוסף ונרות זיכרון בבית הספר',48],
  ['reading','שעת קריאה','שני תלמידים קוראים סיפור מאויר',43],
  ['prayer','רגע של תפילה','תלמיד בתפילה לצד פינת הזיכרון',50],
  ['english','שיעור אנגלית','קבוצה בכיתה מתרגלת מילים באנגלית',47],
  ['remember','תפילה משותפת','ילדים מתפללים לצד נרות זיכרון',37]
].map(([key,caption,alt,y]) => ({key,caption,alt,y,src:'photos/'+key+(key==='yard'?'.jpeg':'.webp')}));
const featured = ['friends','autumn','pencils','candles'].map(key => photos.find(p => p.key === key));
const mainPhoto = one('.hero-photo');
const dots = many('.pagers button');
let heroIndex = 0;
const reduced = window.matchMedia('(prefers-reduced-motion:reduce)');
function switchHero(n) {
  heroIndex = (n + featured.length) % featured.length;
  const photo = featured[heroIndex];
  mainPhoto.src = photo.src;
  mainPhoto.alt = photo.alt;
  mainPhoto.className = 'hero-photo ' + photo.key;
  if(!reduced.matches && mainPhoto.animate) mainPhoto.animate([{opacity:.45},{opacity:1}], {duration:230});
  dots.forEach((dot,i) => dot.setAttribute('aria-pressed',String(i === heroIndex)));
}
dots.forEach((dot,i) => dot.addEventListener('click',() => switchHero(i)));
function swipe(el, change) {
  let start = null;
  el.addEventListener('touchstart',e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  },{passive:true});
  el.addEventListener('touchcancel', () => start = null, {passive:true});
  el.addEventListener('touchend', e => {
    if (!start || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if(Math.abs(dx) > 38 && Math.abs(dx) > 1.35 * Math.abs(dy)) change(dx > 0 ? 1 : -1);
  }, {passive:true});
}
swipe(one('.photo-window'), step => switchHero(heroIndex + step));
one('.pagers').addEventListener('keydown',e => {
  if(!['ArrowLeft','ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  switchHero(heroIndex + (e.key === 'ArrowLeft' ? 1 : -1));
  dots[heroIndex].focus();
});

const gallery = one('#photos');
const viewer = one('#viewer');
const full = one('.full');
const showAll = one('.see-all');
const privacy = one('#privacy');
const limit = 5;
let currentPhoto = 0;
function displayPhoto(n) {
  currentPhoto = (n + photos.length) % photos.length;
  const photo = photos[currentPhoto];
  full.src = photo.src;
  full.alt = photo.alt;
  one('figcaption span').textContent = photo.caption;
  one('figcaption bdi').textContent = (currentPhoto + 1) + ' / ' + photos.length;
}
const tiles = photos.map((photo, i) => {
  const tile = document.createElement('button');
  tile.className = 'tile';
  tile.type = 'button';
  tile.setAttribute('aria-haspopup', 'dialog');
  tile.setAttribute('aria-label','הגדלת תמונה, '+photo.caption);
  tile.hidden = i >= limit;
  const img = document.createElement('img');
  img.loading = 'lazy';
  img.decoding = 'async';
  img.src = photo.src;
  img.alt = photo.alt;
  img.style.objectPosition = '50% ' + photo.y + '%';
  tile.append(img);
  tile.insertAdjacentHTML('beforeend','<span class="magnify" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 7v6m-3-3h6"/></svg></span>');
  tile.addEventListener('click',() => {
    displayPhoto(i);
    viewer.showModal();
  });
  gallery.append(tile);
  return tile;
});
showAll.addEventListener('click', () => {
  const expand = showAll.getAttribute('aria-expanded') === 'false';
  showAll.setAttribute('aria-expanded',String(expand));
  one('span',showAll).textContent = expand ? 'הצגת פחות תמונות' : 'לכל התמונות (' + photos.length + ')';
  tiles.slice(limit).forEach(tile => tile.hidden = !expand);
  if(!expand) one('#gallery').scrollIntoView({block:'start'});
  else if (showAll.getBoundingClientRect().top > window.innerHeight || tiles[limit].getBoundingClientRect().top > window.innerHeight - 80) {
    tiles[limit].scrollIntoView({block:'center'});
    tiles[limit].focus({preventScroll:true});
  }
  updateActive();
});
one('.prev').addEventListener('click',() => displayPhoto(currentPhoto - 1));
one('.next').addEventListener('click',() => displayPhoto(currentPhoto + 1));
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') displayPhoto(currentPhoto + 1);
  if (e.key === 'ArrowRight') displayPhoto(currentPhoto - 1);
});
swipe(full,step => displayPhoto(currentPhoto + step));
one('.privacy-link').addEventListener('click',() => privacy.showModal());
for (const dialog of [viewer,privacy]) {
  one('.closer', dialog).addEventListener('click',() => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target === one('.viewer-core') || (dialog === viewer && e.target === viewer)) dialog.close();
    if (e.target === privacy) {
      const rect = privacy.getBoundingClientRect();
      if(e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) privacy.close();
    }
  });
}

const form = one('#inquiry');
const tel = form.elements.phone;
const submit = one('.submit',form);
const statusLine = one('.status',form);
const fallback = one('.fallback',form);
function setStatus(text, state = '') {
  statusLine.className = 'status ' + state;
  statusLine.textContent = text;
}
function validPhone(value){
  const clean = value.replace(/[\s().-]/g,'');
  return /^(?:0|\+?972)(?:(?:[23489]\d{7})|(?:[57]\d{8}))$/.test(clean) || /^\+(?!972)[1-9]\d{7,14}$/.test(clean);
}
tel.addEventListener('input',() => tel.setCustomValidity(''));
form.addEventListener('input',() => {
  if(!submit.disabled){ setStatus(''); fallback.hidden = true; }
});
function mailDraft(data) {
  const body = ['שלום הרב אריאל,','נשמח שתחזרו אלינו בנוגע לבית הספר מאירים.','שם ההורה: '+data.name.trim(),'טלפון: '+data.phone.trim(),data.email && 'אימייל: '+data.email.trim(),data.message.trim()].filter(Boolean).join('\r\n');
  return 'mailto:apa7881@gmail.com?subject=' + encodeURIComponent(data._subject) + '&body=' + encodeURIComponent(body);
}
form.addEventListener('submit',async e => {
  e.preventDefault();
  if (submit.disabled) return;
  if (!validPhone(tel.value)) {
    tel.setCustomValidity('נא להזין מספר טלפון תקין, כולל קידומת.');
    tel.reportValidity();
    return;
  }
  const data = Object.fromEntries(new FormData(form));
  if (data._honey) return;
  const body = {...data, _url:location.origin+location.pathname};
  one('.send-mail').href = mailDraft(data);
  fallback.hidden = true;
  submit.disabled = true;
  submit.textContent = 'שולחים את הפרטים…';
  setStatus('');
  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), 14000);
  try {
    const response = await fetch('https://formsubmit.co/ajax/apa7881@gmail.com', {
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify(body),signal:timeout.signal,credentials:'omit'
    });
    const result = await response.json();
    const activation = /activat|confirm your email|verify your email/i.test(result.message || '');
    if (!response.ok || activation || ![true,'true'].includes(result.success)) throw new Error('Unconfirmed');
    form.reset();
    setStatus('תודה! הפנייה התקבלה ונחזור אליכם בהקדם.','ok');
  } catch {
    setStatus('לא הצלחנו לאשר את השליחה. אפשר להעביר את הפרטים ישירות במייל או לפנות בוואטסאפ.','bad');
    fallback.hidden = false;
  } finally {
    clearTimeout(timer);
    submit.disabled = false;
    submit.textContent = 'שליחת פרטים';
    statusLine.focus({preventScroll:true});
    statusLine.scrollIntoView({block:'nearest'});
  }
});
