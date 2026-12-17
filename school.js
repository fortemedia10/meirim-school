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
// Keep the disclosure and its links adjacent in reading order on narrow screens.
const actions = one('.bar-actions');
const narrow = matchMedia('(max-width: 73em), (max-width: 1168px)');
function adaptMenu() {
  const compact = narrow.matches || document.documentElement.classList.contains('acc-large');
  if (bar.classList.contains('compact') === compact) return;
  const focus = document.activeElement;
  const wasInside = menu.contains(focus);
  bar.classList.toggle('compact',compact);
  openMenu(false);
  if (compact) actions.after(menu);
  else actions.before(menu);
  if (wasInside || focus === toggle) (compact ? toggle : links[0]).focus({preventScroll:true});
}
adaptMenu();
narrow.addEventListener('change',adaptMenu);
new MutationObserver(adaptMenu).observe(document.documentElement,{attributeFilter:['class']});
toggle.addEventListener('click',() => {
  const open = !menu.classList.contains('is-open');
  // Some touch browsers do not focus a pressed button.
  toggle.focus({preventScroll:true});
  openMenu(open);
  if(open) menu.scrollTop = 0;
});
document.addEventListener('click', e => {
  if (!toggle.contains(e.target) && (!menu.contains(e.target) || e.target.closest('a'))) openMenu(false);
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
  const link = e.target.closest('a[href^="#"]');
  if (!link || !link.hash) return;
  // Leave scrolling, link history and the back button to the browser.
  document.getElementById(link.hash.slice(1))?.focus({preventScroll:true});
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('is-open')) {
    e.preventDefault();
    openMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin',e => {
  if (e.target !== toggle && !menu.contains(e.target)) openMenu(false);
});
many('a[target="_blank"]').forEach(link => {
  const suffix = ' (נפתח בחלון חדש)';
  if(link.hasAttribute('aria-label')) link.setAttribute('aria-label',link.getAttribute('aria-label') + suffix);
  else {
    const hint=document.createElement('span');
    hint.className='sr-only';
    hint.textContent=suffix;
    link.append(hint);
  }
});
let last = -1;
function updateActive(){
  const marker = bar.offsetHeight + Math.min(165, window.innerHeight * .22);
  let current = 0;
  sections.forEach((section, i) => {
    const y = section.getBoundingClientRect().top;
    if (y <= marker) current = i;
  });
  // On larger screens the FAQ and directions are side by side.
  if (sections[current].id === 'location' && one('#location').getBoundingClientRect().left < one('.questions').getBoundingClientRect().left && location.hash !== '#location') current = sections.indexOf(one('#parents'));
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
  ["awards", "גאים בהישגים", "שלושה תלמידים עם מדליות ותעודות הערכה לצד מנהל בית הספר", 28],
  ['autumn','יוצרים עם עלי שלכת','תלמיד מחזיק דבק ולפניו עלי שלכת ודף בשיעור יצירה',39],
  ["outing", "יוצאים יחד ליום כיף", "שני חברים בהפסקת אוכל במתחם משחקים", 42],
  ['pencils','לומדים בקבוצות','ארבעה תלמידים עובדים בחוברות סביב שולחן משותף',51],
  ['candles','מדליקים נרות זיכרון','תלמידים מדליקים נרות לזכר הרב עובדיה יוסף',50],
  ["writing", "מתרגלים כתיבה", "תלמיד בחולצה לבנה כותב בעיפרון בחוברת", 43],
  ['friends','חוגגים יום הולדת בכיתה','שני תלמידים מחייכים מאחורי שולחן עם עוגה וכיבוד בכיתה',32],
  ["medal", "רגע של גאווה", "תלמיד עונד מדליה ומציג את התעודה שקיבל לצד המנהל", 40],
  ['leaves','הסתיו מגיע לכיתה','תלמידים ממיינים עלי שלכת על השולחן בכיתה',33],
  ['workbooks','עבודה בחוברות','שני תלמידים קוראים וכותבים בחוברות',32],
  ['yard','הפסקה בחצר','שולחנות טניס שולחן בחצר בית הספר',51],
  ['group','מתרגלים יחד','שלושה תלמידים מתרגלים כתיבה בקבוצה',47],
  ['heritage','פינת זיכרון','תמונת הרב עובדיה יוסף ונרות זיכרון בצורת אותיות על שולחן',48],
  ["light", "מדליקים נר זיכרון", "תלמיד מדליק נר בטקס יום הזיכרון לשואה ולגבורה", 47],
  ['reading','שעת קריאה','שני תלמידים קוראים סיפור מאויר',43],
  ["reading-day", "טקס יום הזיכרון לשואה ולגבורה", "תלמיד במשקפיים מקריא קטע בטקס יום השואה", 28],
  ['prayer','רגע של תפילה','תלמיד מכסה את עיניו בכף ידו ליד תמונת הרב',50],
  ['english','שיעור אנגלית','קבוצה בכיתה מתרגלת מילים באנגלית',47],
  ["homework", "לומדים בכיתה", "תלמיד מתרגל קריאה וכתיבה בחוברת הלימוד", 43],
  ['remember','תפילה משותפת','תלמידים לצד נרות זיכרון דולקים. אחד מהם מכסה את עיניו בשתי ידיו',37]
].map(([key,caption,alt,y]) => ({key,caption,alt,y,src:'photos/'+key+(key==='yard'?'.jpeg':'.webp')}));
const featured = ['friends','autumn','pencils','candles'].map(key => photos.find(p => p.key === key));
const mainPhoto = one('.hero-photo');
const dots = many('.pagers button');
let heroIndex = 0;
const reduced = window.matchMedia('(prefers-reduced-motion:reduce)');
function photoDescription(index, list) {
  return 'תמונה ' + (index + 1) + ' מתוך ' + list.length + '. ' + list[index].alt + '.';
}
function switchHero(n) {
  heroIndex = (n + featured.length) % featured.length;
  const photo = featured[heroIndex];
  one('.hero-update').textContent = photoDescription(heroIndex,featured);
  mainPhoto.src = photo.src;
  mainPhoto.alt = photo.alt;
  mainPhoto.className = 'hero-photo ' + photo.key;
  if(!document.documentElement.classList.contains('acc-still') && (!reduced.matches || document.documentElement.classList.contains('acc-motion-allowed')) && mainPhoto.animate) mainPhoto.animate([{opacity:.45},{opacity:1}], {duration:230});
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
  switchHero(dots.indexOf(e.target) + (e.key === 'ArrowLeft' ? 1 : -1));
  dots[heroIndex].focus();
});

const gallery = one('#photos');
const viewer = one('#viewer');
const full = one('.full');
const showAll = one('.see-all');
const privacy = one('#privacy');
const limit = 5;
const albumLinks = many('.album .memory');
const ceremonyPhotos = albumLinks.map(link => ({
  src:link.href, caption:link.dataset.caption, alt:one('img',link).alt
}));
let collection = photos;
function openPhoto(list, index, trigger) {
  collection = list;
  displayPhoto(index);
  openDialog(viewer,trigger);
}
[...albumLinks,one('.open-ceremony')].forEach((link,i) => {
  const index = i % ceremonyPhotos.length;
  link.setAttribute('aria-haspopup','dialog');
  link.setAttribute('aria-controls','viewer');
  link.setAttribute('aria-label',link.classList.contains('memory') ?
    'הגדלה. '+photoDescription(index,ceremonyPhotos) : 'לכל התמונות ממסיבת הסידור, '+ceremonyPhotos.length+' תמונות');
  link.addEventListener('click',e => {
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openPhoto(ceremonyPhotos,index,link);
  });
});
one('.album').classList.add('ready');
albumLinks[3].insertAdjacentHTML('beforeend','<span aria-hidden="true" dir="ltr">+3</span>');
one('span',showAll).textContent = 'לכל התמונות (' + photos.length + ')';
let currentPhoto = 0;
function displayPhoto(n) {
  currentPhoto = (n + collection.length) % collection.length;
  const photo = collection[currentPhoto];
  one('.viewer-update').textContent = photoDescription(currentPhoto,collection);
  full.src = photo.src;
  full.alt = photo.alt;
  one('figcaption span',viewer).textContent = photo.caption;
  one('figcaption bdi',viewer).textContent = (currentPhoto + 1) + ' / ' + collection.length;
}
const tiles = photos.map((photo, i) => {
  const tile = document.createElement('button');
  tile.className = 'tile';
  tile.type = 'button';
  tile.setAttribute('aria-haspopup', 'dialog');
  tile.setAttribute('aria-label','הגדלה. ' + photoDescription(i,photos));
  tile.setAttribute('aria-controls','viewer');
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
    openPhoto(photos,i,tile);
  });
  gallery.append(tile);
  return tile;
});
showAll.addEventListener('click', () => {
  const expand = showAll.getAttribute('aria-expanded') === 'false';
  showAll.setAttribute('aria-expanded',String(expand));
  one('span',showAll).textContent = expand ? 'הצגת פחות תמונות' : 'לכל התמונות (' + photos.length + ')';
  tiles.slice(limit).forEach(tile => tile.hidden = !expand);
  one('.gallery-update').textContent = 'מוצגות ' + (expand ? photos.length : limit) + ' תמונות מתוך ' + photos.length + '.';
  if(!expand) one('#gallery').scrollIntoView({block:'start'});
  updateActive();
});
one('.prev').addEventListener('click',() => displayPhoto(currentPhoto - 1));
one('.next').addEventListener('click',() => displayPhoto(currentPhoto + 1));
viewer.addEventListener('keydown', e => {
  if(e.altKey || e.metaKey || e.ctrlKey) return;
  const ids = {ArrowLeft:currentPhoto+1,ArrowRight:currentPhoto-1,Home:0,End:collection.length-1};
  if(Object.prototype.hasOwnProperty.call(ids,e.key)){
    e.preventDefault();
    displayPhoto(ids[e.key]);
  }
});
swipe(full,step => displayPhoto(currentPhoto + step));
const triggers = new WeakMap();
function openDialog(dialog, trigger) {
  triggers.set(dialog,trigger);
  dialog.showModal();
  dialog.scrollTop = 0;
  one('.closer',dialog).focus({preventScroll:true});
}
one('.privacy-link').addEventListener('click',e => openDialog(privacy,e.currentTarget));
for (const dialog of [viewer,privacy]) {
  dialog.addEventListener('close',() => {
    if (!dialog.open && !one('dialog[open]')) triggers.get(dialog)?.focus({preventScroll:true});
  });
  dialog.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const controls = many('button,a[href]', dialog);
    const first = controls[0], last = controls.at(-1);
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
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
const fields = ['name','phone','email'].map(key=>form.elements.namedItem(key));
let sending = false;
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
function messageFor(field) {
  const value = field.value.trim();
  if (field.name === 'name' && !value) return 'יש להזין את שם ההורה.';
  if (field.name === 'phone' && !value) return 'יש להזין מספר טלפון לחזרה.';
  if (field.name === 'phone' && !validPhone(value)) return 'יש להזין מספר עם קידומת, למשל 0501234567.';
  if (field.name === 'email' && field.validity.typeMismatch) return 'נא לתקן את הכתובת, למשל name@example.com, או להשאיר את השדה ריק.';
  return '';
}
function checkField(field) {
  const error = messageFor(field);
  one('#'+field.name+'-error').textContent = error;
  if(error) field.setAttribute('aria-invalid','true');
  else field.removeAttribute('aria-invalid');
  return !error;
}
form.addEventListener('input',e => {
  if (sending) return;
  if(e.target.hasAttribute('aria-invalid')) checkField(e.target);
  setStatus('');
  fallback.hidden = true;
  one('.send-mail').href='mailto:apa7881@gmail.com';
});
function setSending(on) {
  sending = on;
  submit.setAttribute('aria-disabled', String(on));
  submit.textContent = on ? 'שולחים את הפרטים…' : 'שליחת פרטים';
  for(const field of [...fields,form.elements.namedItem('message')]) field.readOnly = on;
}
function mailDraft(data) {
  const body = ['שלום,','נשמח שתחזרו אלינו בנוגע לבית הספר מאירים.','שם ההורה: '+data.name.trim(),'טלפון: '+data.phone.trim(),data.email && 'אימייל: '+data.email.trim(),data.message.trim()].filter(Boolean).join('\r\n');
  return 'mailto:apa7881@gmail.com?subject=' + encodeURIComponent(data._subject) + '&body=' + encodeURIComponent(body);
}
form.addEventListener('submit',async e => {
  e.preventDefault();
  if (sending) return;
  const invalid = fields.filter(field => !checkField(field));
  if (invalid.length) {
    setStatus(invalid.length === 1 ? 'יש לתקן את השדה המסומן לפני השליחה.' : 'יש לתקן את השדות המסומנים לפני השליחה.','bad');
    invalid[0].focus({preventScroll:true});
    invalid[0].closest('div').scrollIntoView({block:'center',behavior:'instant'});
    return;
  }
  const data = Object.fromEntries(new FormData(form));
  if (data._honey) return;
  const body = {...data, _url:location.origin+location.pathname};
  one('.send-mail').href = mailDraft(data);
  fallback.hidden = true;
  setSending(true);
  setStatus('הפנייה נשלחת.');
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
    one('.send-mail').href='mailto:apa7881@gmail.com';
    setStatus('תודה! הפנייה התקבלה ונחזור אליכם בהקדם.','ok');
  } catch {
    setStatus('לא הצלחנו לאשר את השליחה. אפשר להעביר את הפרטים ישירות במייל או לפנות בוואטסאפ.','bad');
    fallback.hidden = false;
  } finally {
    clearTimeout(timer);
    setSending(false);
    // Do not pull a visitor away from another link or dialog while a response is pending.
    if (form.contains(document.activeElement)) {
      statusLine.focus({preventScroll:true});
      statusLine.scrollIntoView({block:'center',behavior:'instant'});
    }
  }
});
// Keep native form validation if this enhancement could not load.
form.noValidate = true;

// Keep the three MP4 files off the network until a visitor chooses a film.
;(() => {
  const player = one('#film-player');
  if (!player || typeof player.showModal !== 'function') return;
  const video = one('video', player);
  const error = one('.film-error', player);
  let activeCard;
  many('#films .film-card').forEach(card => {
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-controls', player.id);
    card.addEventListener('click', e => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      activeCard = card;
      one('#film-name').textContent = one('strong',card).textContent;
      one('a', error).href = card.href;
      error.hidden = true;
      video.poster = one('img',card).src;
      video.src = card.href;
      openDialog(player, card);
      video.play().catch(() => { /* Native play controls remain available. */ });
    });
  });
  one('.closer',player).addEventListener('click', () => player.close());
  player.addEventListener('click', e => {
    if (e.target !== player) return;
    const bounds = player.getBoundingClientRect();
    if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) player.close();
  });
  video.addEventListener('error', () => {
    if (player.open && video.error) error.hidden = false;
  });
  player.addEventListener('close', () => {
    if (player.open) return;
    video.pause();
    video.removeAttribute('src');
    video.removeAttribute('poster');
    video.load();
    activeCard?.focus({preventScroll:true});
  });
})();
