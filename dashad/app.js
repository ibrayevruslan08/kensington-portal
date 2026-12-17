/* Dashad Group agent portal (based on the Kensington Cyprus portal): public showcase of all projects + agent cabinet */
{
const D = window.KI;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const num = v => {const n = parseFloat(String(v ?? '').replace(/[^\d.,]/g, '').replace(',', '.')); return isFinite(n) ? n : 0};
const money = n => n ? '£ ' + Math.round(n).toLocaleString('ru-RU') : '£ —';
const today = () => {const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')};
const fdate = s => {if (!s) return ''; const [y, m, d] = s.slice(0, 10).split('-'); return d ? d + '.' + m + '.' + y : m + '.' + y};
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const store = {
  get(k, d) {try {const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v)} catch (e) {return d}},
  set(k, v) {try {localStorage.setItem(k, JSON.stringify(v))} catch (e) {}},
  del(k) {try {localStorage.removeItem(k)} catch (e) {}}
};
const img = (n, s) => 'img/' + n + (s && !String(n).includes('/') ? '-s' : '') + '.jpg';
const mins = m => m >= 60 ? Math.floor(m / 60) + ' ч' + (m % 60 ? ' ' + m % 60 + ' мин' : '') : m + ' мин';
const IC = {
  plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  grid:'<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
  home:'<path d="M4 11l8-6 8 6v9H4z"/><path d="M10 20v-6h4v6"/>', doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  folder:'<path d="M3 7h7l2 2h9v10H3z"/>', user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>', shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  save:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>', menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
  wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z"/><path d="M9 9.5c.3 2.3 2.2 4.3 4.6 4.8l1.2-1.2 1.8.8-.4 1.6c-3.6.2-7.2-3.2-7.3-6.8l1.6-.5.8 1.8z"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>', pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  tour:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/><path d="M12 3c2.5 2.6 2.5 15.4 0 18"/>',
  sheet:'<rect x="5" y="3" width="14" height="18"/><path d="M8 8h8M8 12h8M8 16h5"/>'
};
const ic = n => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>';
const toast = (s, ms = 2600) => {const e = $('#toast'); e.textContent = s; e.hidden = false; clearTimeout(e._t); e._t = setTimeout(() => e.hidden = true, ms)};

/* ---------- catalogue ---------- */
const PJ = Object.fromEntries(D.projects.map(p => [p.id, p]));
const UNITS = D.projects.flatMap(p => p.units.map(u => ({...u, pid:p.id, key:p.id + ':' + u.no})));
const UK = Object.fromEntries(UNITS.map(u => [u.key, u]));
const CATN = {st:'Студия', 1:'1 спальня', 2:'2 спальни', 3:'3 спальни', villa:'Вилла', ph:'Пентхаус'};
const CATS = [['all', 'Все'], ['st', 'Студии'], ['1', '1 спальня'], ['2', '2 спальни'], ['3', '3 спальни'], ['villa', 'Виллы'], ['ph', 'Пентхаусы']];
const area = u => u.total || u.int || '';
const minPrice = us => {const p = us.map(u => u.price).filter(Boolean); return p.length ? Math.min(...p) : 0};

/* ---------- state ---------- */
let AGENT = store.get('dg-agent', null);
let OFFERS = store.get('dg-offers', []);
const blankOffer = () => ({id:uid('K'), client:'', items:[], plans:{}, note:'', status:'draft', created:today(), updated:today()});
let OFFER = store.get('dg-draft', null) || blankOffer();
OFFER.items = (OFFER.items || []).filter(i => i.pid && PJ[i.pid]);
let CUR = PJ[store.get('dg-proj', '')] ? store.get('dg-proj', '') : D.projects[0].id;
let PENDING = null, ADMIN = null, UF = 'all', MORE = false;
const saveDraft = () => store.set('dg-draft', OFFER);
const saveAll = () => {store.set('dg-agent', AGENT); store.set('dg-offers', OFFERS)};

/* ---------- backend (Google Apps Script) ---------- */
async function api(action, body = {}){
  if (!D.api) return null;
  try {
    const r = await fetch(D.api, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({action, ...body})});
    const j = await r.json(); return j && j.ok ? j : (j || null);
  } catch (e) {return null}
}

/* ---------- offer items ---------- */
function itemFrom(key){
  const u = UK[key];
  return {key, pid:u.pid, no:u.no, name:u.name, cat:u.cat, block:u.block || '', floor:u.floor || '', area:area(u), price:u.price || '', disc:''};
}
const inOffer = key => OFFER.items.some(i => i.key === key);
function toggleItem(key){
  if (!UK[key]) return;
  if (inOffer(key)) OFFER.items = OFFER.items.filter(i => i.key !== key);
  else OFFER.items.push(itemFrom(key));
  OFFER.updated = today(); buildPdf.last = null; saveDraft();
}
const itemPrice = i => Math.max(0, num(i.price) - num(i.disc));
const total = (o = OFFER) => (o.items || []).reduce((s, i) => s + itemPrice(i), 0);
const itemLabel = i => ((PJ[i.pid] || {}).short || '') + (i.no ? ' · ' + i.no : '');
/* план оплаты застройщика по каждому проекту в КП */
const pIdx = (o, pid) => Math.max(0, num((o.plans || {})[pid]));
function groups(o = OFFER){
  return [...new Set((o.items || []).map(i => i.pid))].filter(id => PJ[id]).map(pid => {
    const its = o.items.filter(i => i.pid === pid), base = its.reduce((s, i) => s + itemPrice(i), 0);
    return {pid, p:PJ[pid], its, base, sc:base ? window.KIPDF.schedule(PJ[pid], pIdx(o, pid), base) : null};
  });
}
const netTotal = (o = OFFER) => groups(o).reduce((s, g) => s + (g.sc ? g.sc.net : g.base), 0);
function plan(o = OFFER){const gs = groups(o); return {t:gs.reduce((s, g) => s + (g.sc ? g.sc.net : g.base), 0), base:total(o), groups:gs}}

/* ---------- public page ---------- */
function renderPublic(){
  const priced = UNITS.filter(u => u.price);
  $('#facts').innerHTML = [[D.projects.length + ' проекта', 'Long Beach · Йени Богазичи · Фамагуста'], [priced.length + ' юнитов', 'свободно по прайс-листам'], ['от ' + money(minPrice(UNITS)), 'студия у моря в Selaron'], ['До 12,5%', 'скидка при 100% оплате']]
    .map(([b, s]) => '<div><b>' + esc(b) + '</b><span>' + esc(s) + '</span></div>').join('');
  $('#pgrid').innerHTML = D.projects.map((p, i) => {
    const mp = minPrice(p.units), n = p.units.filter(u => u.price).length;
    return '<article class="pc rv in' + (i ? '' : ' big') + '"><button class="im" data-proj="' + p.id + '" style="background-image:url(' + img(p.hero, 1) + ')" aria-label="' + esc(p.name) + '"><span>' + esc(p.status) + '</span></button><div class="b">' +
      '<div class="pl">' + ic('pin') + esc(p.place) + '</div><h3>' + esc(p.name) + '</h3><p>' + esc(p.tag) + '</p>' +
      '<div class="row"><div><small>' + (n ? n + ' ' + plural(n, 'юнит', 'юнита', 'юнитов') + ' в продаже' : 'Наличие у отдела продаж') + '</small><b>' + (mp ? 'от ' + money(mp) : 'Цены по запросу') + '</b></div><button class="go" data-proj="' + p.id + '">Смотреть ' + ic('arrow') + '</button></div></div></article>';
  }).join('');
  $('#ptabs').innerHTML = D.projects.map(p => '<button role="tab" data-proj="' + p.id + '"><b>' + esc(p.short) + '</b><small>' + esc(p.place.split(',')[0]) + '</small></button>').join('');
  renderProject();
  navMe();
}
const plural = (n, a, b, c) => {const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c};
function renderProject(){
  const p = PJ[CUR];
  $$('#ptabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.proj === CUR));
  $('#pplace').textContent = p.place; $('#pname').textContent = p.name; $('#pabout').textContent = p.about;
  $('#pfacts').innerHTML = p.facts.map(([b, s]) => '<div><b>' + esc(b) + '</b><span>' + esc(s) + '</span></div>').join('');
  $('#ppic').style.backgroundImage = 'url(' + img(p.hero) + ')'; $('#pstatus').textContent = p.status;
  $('#uh').textContent = p.priceDate ? 'Прайс-лист ' + p.short : p.short + ': юниты';
  const cats = CATS.filter(([k]) => k === 'all' || p.units.some(u => u.cat === k));
  if (!cats.some(([k]) => k === UF)) UF = 'all';
  $('#uflt').innerHTML = cats.length > 2 ? cats.map(([k, l]) => '<button class="chip" data-uf="' + k + '" aria-pressed="' + (UF === k) + '">' + l + '</button>').join('') : '';
  renderUnits();
  $('#planbox').innerHTML = planBox(p);
  $('#pnote').innerHTML = ic('info') + '<span>' + (p.priceDate ? 'Цены и наличие по прайс-листу застройщика от ' + esc(fdate(p.priceDate)) + '. Перед сделкой подтверждайте у отдела продаж Dashad Group.' : 'Прайс-листа по этому проекту на Drive застройщика нет: цену уточняйте в отделе продаж и впишите её в КП в кабинете.') + '</span>';
  $('#amtabs').innerHTML = p.amenities.map((a, i) => '<button class="tab" role="tab" aria-selected="' + !i + '" data-am="' + i + '"><h3>' + esc(a.g) + '</h3><ul>' + a.l.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></button>').join('');
  $('#ampic').innerHTML = p.amenities.map((a, i) => '<div class="' + (i ? '' : 'on') + '" style="background-image:url(' + img(a.img) + ')"></div>').join('');
  $('#loch').textContent = p.place.split(',')[0] + (p.location.length ? ': время в пути' : ': что рядом');
  if (p.location.length) {const mx = Math.max(...p.location.map(l => l[1])); $('#bars').innerHTML = p.location.map(([n, m]) => '<div class="bar"><span>' + esc(n) + '</span><b>' + mins(m) + '</b><i style="--w:' + (m / mx * 100) + '%"></i></div>').join('')}
  else $('#bars').innerHTML = '<ul class="near">' + (p.near || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
  const lp = p.locpic || p.gallery.find(g => /aerial|bay|coast|drone/.test(g) && g !== 'th-aerial') || p.gallery[1] || p.hero;
  $('#locpic').style.backgroundImage = 'url(' + img(lp) + ')';
  $('#galh').textContent = 'Фото: ' + p.short;
  $('#strip').innerHTML = p.gallery.map((g, i) => '<button style="background-image:url(' + img(g, 1) + ')" data-g="' + i + '" aria-label="Открыть фото ' + (i + 1) + '"></button>').join(''); $('#strip').scrollLeft = 0;
  $('#dgrid').innerHTML = p.docs.map(([t, u]) => '<a class="doc" href="' + esc(u) + '" target="_blank" rel="noopener">' + ic(/360/.test(t) ? 'tour' : /прайс/i.test(t) ? 'sheet' : /фото|видео|тур|план/i.test(t) ? 'folder' : 'doc') + '<span><b>' + esc(t) + '</b><small>Google Drive</small></span>' + ic('ext') + '</a>').join('');
  $('#costs').innerHTML = p.costs.length ? '<h3>Расходы покупателя и обслуживание</h3><div class="cg">' + p.costs.map(([k, v]) => '<div><span>' + esc(k) + '</span><b>' + esc(v) + '</b></div>').join('') + '</div>' : '';
  $('#fsrc').textContent = 'Цены по прайс-листам застройщика с его Google Drive';
}
function planBox(p){
  const P = p.plan, pr = p.units.filter(u => u.price);
  const fig = [P.fee ? [money(P.fee), 'бронь'] : null, [P.dep + '%', 'первый взнос'], P.months ? [P.months + ' мес.', 'рассрочка остатка'] : ['Остаток', 'по договорённости']].filter(Boolean);
  let calc = '';
  if (pr.length && P.months) {
    const u = pr.slice().sort((a, b) => a.price - b.price)[0];
    calc = '<div class="calc"><label class="mi"><span>Посчитать для юнита</span><select id="calc">' + pr.map(x => '<option value="' + esc(x.key || p.id + ':' + x.no) + '"' + (x === u ? ' selected' : '') + '>' + esc(x.no + ' · ' + money(x.price)) + '</option>').join('') + '</select></label><div id="calcout">' + calcOut(p.id + ':' + u.no) + '</div></div>';
  }
  return '<div class="pp"><div class="ey">Условия оплаты</div><div class="figs">' + fig.map(([b, s]) => '<div><b>' + esc(b) + '</b><span>' + esc(s) + '</span></div>').join('') + '</div><p>' + esc(P.text) + '</p></div>' + calc;
}
function calcOut(key){
  const u = UK[key]; if (!u) return ''; const P = PJ[u.pid].plan;
  const dep = u.price * P.dep / 100, rest = u.price - dep;
  return '<div><span>Первый взнос ' + P.dep + '%</span><b>' + money(dep) + '</b></div><div><span>Ежемесячно × ' + P.months + '</span><b>' + money(rest / P.months) + '</b></div>';
}
function unitCard(u){
  const on = inOffer(u.key);
  const sp = [['Общая', u.total], ['Внутри', u.int], ['Терраса', u.ext], ['Крыша', u.roof], ['Бассейн', u.pool], ['Участок', u.plot]].filter(x => x[1]).slice(0, 4);
  return '<article class="tc"><div class="im" style="background-image:url(' + img(u.img, 1) + ')"><span class="no">' + esc(u.no) + '</span></div><div class="b">' +
    '<div class="tags"><span class="chip">' + esc(CATN[u.cat] || '') + '</span>' + (u.block ? '<span class="chip ghost">' + esc(/^[A-Z]$/.test(u.block) ? 'Блок ' + u.block : u.block) + '</span>' : '') + (u.floor ? '<span class="chip ghost">' + esc(/^\d+$/.test(u.floor) ? u.floor + ' этаж' : u.floor) + '</span>' : '') + '</div>' +
    '<h3>' + esc(u.name) + '</h3>' +
    (sp.length ? '<dl class="sp">' + sp.map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + String(v).replace('.', ',') + ' м²</dd></div>').join('') + '</dl>' : '') +
    '<div class="row"><span class="pr"><small>Цена</small>' + (u.price ? money(u.price) : 'по запросу') + '</span><button class="add' + (on ? ' on' : '') + '" data-add="' + esc(u.key) + '">' + ic(on ? 'check' : 'plus') + 'В КП</button></div>' +
    '<div class="acts2">' + (u.tour ? '<a class="tour" href="' + esc(u.tour) + '" target="_blank" rel="noopener">' + ic('tour') + 'Тур 360°</a>' : '') + (u.sheet ? '<button data-sheet="' + esc(u.key) + '">' + ic('sheet') + 'Лист юнита</button>' : '') + (u.link ? '<a href="' + esc(u.link) + '" target="_blank" rel="noopener">' + ic('ext') + 'Материалы на Drive</a>' : '') + '</div></div></article>';
}
function renderUnits(){
  const p = PJ[CUR], list = UNITS.filter(u => u.pid === CUR && (UF === 'all' || u.cat === UF)), lim = 9;
  $('#ugrid').innerHTML = (MORE ? list : list.slice(0, lim)).map(unitCard).join('') + (list.length > lim ? '<div class="more"><button class="btn gh" data-act="more">' + (MORE ? 'Свернуть' : 'Показать все ' + list.length) + '</button></div>' : '');
}
function setProject(id, scroll){
  if (!PJ[id]) return; const ch = id !== CUR; CUR = id; store.set('dg-proj', id);
  if (ch) {UF = 'all'; MORE = false; renderProject()}
  if (scroll) $('#about').scrollIntoView({behavior:'smooth'});
}
function navMe(){
  $('#navme').innerHTML = AGENT ? '<button class="btn gh me-btn" data-go="cabinet"><span class="av">' + esc(initials()) + '</span>Кабинет' + (OFFER.items.length ? ' · ' + OFFER.items.length : '') + '</button>' : '<button class="btn gh" data-act="login">Войти агенту</button>';
}
const initials = () => AGENT ? ((AGENT.fn || '')[0] || '') + ((AGENT.ln || '')[0] || '') : '';

/* ---------- registration modal ---------- */
let MODE = 'reg';
function openReg(mode = 'reg', pending = null){
  MODE = mode; if (pending) PENDING = pending;
  const r = mode === 'reg';
  $('#regey').textContent = r ? 'Регистрация агента' : 'Вход агента';
  $('#regh').textContent = r ? 'Добро пожаловать' : 'С возвращением';
  $('#regsub').textContent = r ? (PENDING ? 'Зарегистрируйтесь, чтобы собрать КП и сохранить его в кабинете' : 'Чтобы сохранять КП и отправлять их клиентам') : 'Введите номер WhatsApp, указанный при регистрации';
  $('#regfields').hidden = !r; $('#regcons').hidden = !r;
  $('#regbtn').textContent = r ? 'Создать кабинет' : 'Войти';
  $('#regsw').innerHTML = r ? 'Уже зарегистрированы? <button type="button" data-act="login">Войти по номеру</button>' : 'Впервые здесь? <button type="button" data-act="reg">Зарегистрироваться</button>';
  $('#regerr').textContent = '';
  $('#reg').hidden = false; setTimeout(() => (r ? $('#r-fn') : $('#r-ph')).focus(), 60);
}
const closeReg = () => {$('#reg').hidden = true};
const normPhone = s => String(s || '').replace(/[^\d+]/g, '');
async function submitReg(e){
  e.preventDefault();
  const v = id => $(id).value.trim(), err = $('#regerr'), ph = normPhone(v('#r-ph'));
  if (ph.replace(/\D/g, '').length < 8) {err.textContent = 'Укажите номер WhatsApp полностью, с кодом страны.'; return}
  const btn = $('#regbtn'); btn.disabled = true;
  try {
    if (MODE === 'reg') {
      if (!v('#r-fn') || !v('#r-ln') || !v('#r-ag')) {err.textContent = 'Заполните имя, фамилию и агентство.'; return}
      if (!$('#r-ok').checked) {err.textContent = 'Нужно согласие на обработку данных.'; return}
      AGENT = {id:uid('A'), fn:v('#r-fn'), ln:v('#r-ln'), agency:v('#r-ag'), city:v('#r-city'), email:v('#r-em'), phone:ph, created:new Date().toISOString()};
      const r = await api('register', {agent:AGENT});
      if (r && r.agent) AGENT = r.agent;
      if (r && r.offers) OFFERS = r.offers;
      saveAll(); toast('Кабинет создан. Добро пожаловать, ' + AGENT.fn + '!');
    } else {
      const r = await api('login', {phone:ph});
      if (r && r.agent) {AGENT = r.agent; OFFERS = r.offers || []}
      else {
        const loc = store.get('dg-agent', null);
        if (loc && normPhone(loc.phone) === ph) AGENT = loc;
        else {err.textContent = D.api ? 'Агент с таким номером не найден. Зарегистрируйтесь.' : 'На этом устройстве нет кабинета с таким номером. Зарегистрируйтесь.'; return}
      }
      saveAll(); toast('Вы вошли как ' + AGENT.fn + ' ' + AGENT.ln);
    }
    closeReg(); navMe();
    if (PENDING) {if (!inOffer(PENDING)) toggleItem(PENDING); CPF = UK[PENDING] ? UK[PENDING].pid : CPF; PENDING = null}
    location.hash = 'cabinet';
  } finally {btn.disabled = false}
}

/* ---------- cabinet ---------- */
const VIEWS = [['cabinet', 'Обзор', 'grid'], ['offers', 'Мои КП', 'doc'], ['materials', 'Материалы', 'folder'], ['profile', 'Профиль', 'user']];
let FILTER = 'all', QUERY = '', CPF = 'all';
function hello(){const h = new Date().getHours(); return h < 5 ? 'Доброй ночи' : h < 12 ? 'Доброе утро' : h < 18 ? 'Добрый день' : 'Добрый вечер'}
function cabShell(view, body){
  return '<div class="cab"><aside class="side" id="side"><a class="brand" href="#" data-go=""><img src="img/logo.png" alt="Dashad Group"><span>Кабинет агента</span></a>' +
    VIEWS.map(([k, l, i]) => '<button class="nv" data-go="' + k + '"' + (k === view ? ' aria-current="page"' : '') + '>' + ic(i) + l + (k === 'offers' && OFFERS.length ? '<span class="n">' + OFFERS.length + '</span>' : '') + '</button>').join('') +
    '<button class="nv" data-go="">' + ic('arrow') + 'Сайт для клиентов</button><button class="nv" data-act="logout">' + ic('out') + 'Выйти</button>' +
    '<div class="sprj"><small>Проекты</small>' + D.projects.map(p => '<button data-cp="' + p.id + '" aria-pressed="' + (CPF === p.id) + '" style="--im:url(' + img(p.thumb, 1) + ')"><b>' + esc(p.short) + '</b><span>' + (p.units.some(u => u.price) ? p.units.length + ' ' + plural(p.units.length, 'юнит', 'юнита', 'юнитов') : 'цены по запросу') + '</span></button>').join('') + '</div></aside>' +
    '<main class="main">' + body + '</main></div>';
}
function topBar(title){
  return '<div class="top"><div style="display:flex;align-items:center;gap:8px"><button class="burger" data-act="menu" aria-label="Меню">' + ic('menu') + '</button><h1>' + title + '</h1></div><div class="r">' +
    '<label class="srch">' + ic('search') + '<input id="q" placeholder="Поиск: номер, тип, проект…" value="' + esc(QUERY) + '" aria-label="Поиск"></label>' +
    '<button class="btn" data-act="new">' + ic('plus') + 'Новое КП</button><button class="av" data-go="profile" title="Профиль">' + esc(initials()) + '</button></div></div>';
}
function kpis(){
  const sent = OFFERS.filter(o => o.status === 'sent').length, cl = OFFERS.reduce((s, o) => s + (o.items || []).length, 0), n = Math.max(OFFERS.length, 1);
  return '<div class="kpis" id="kpis"><div class="kp kh"><small>Dashad Group</small><div><b>' + D.projects.length + ' проекта · ' + ((n => n + ' ' + plural(n, 'юнит', 'юнита', 'юнитов'))(UNITS.filter(u => u.price).length)) + '</b><br><span>' + D.projects.map(p => esc(p.short)).join(' · ') + '</span></div></div>' +
    '<div class="kp"><small>КП сохранено</small><b>' + OFFERS.length + '</b><div class="ln"><i style="width:' + (OFFERS.length ? 100 : 0) + '%"></i></div></div>' +
    '<div class="kp"><small>Отправлено</small><b>' + sent + '</b><div class="ln"><i style="width:' + (sent / n * 100) + '%"></i></div></div>' +
    '<div class="kp"><small>Объектов в КП</small><b>' + cl + '</b><div class="ln"><i style="width:' + Math.min(100, cl * 10) + '%"></i></div></div></div>';
}
function unitsPanel(){
  const q = QUERY.toLowerCase();
  const inP = u => CPF === 'all' || u.pid === CPF;
  const cats = CATS.filter(([k]) => k === 'all' || UNITS.some(u => inP(u) && u.cat === k));
  if (!cats.some(([k]) => k === FILTER)) FILTER = 'all';
  const list = UNITS.filter(u => inP(u) && (FILTER === 'all' || u.cat === FILTER) && (!q || (u.no + ' ' + u.name + ' ' + PJ[u.pid].short + ' ' + PJ[u.pid].place + ' ' + (u.block || '')).toLowerCase().includes(q)));
  const rows = list.map(u => {const on = inOffer(u.key), a = area(u);
    return '<tr class="' + (on ? 'sel' : '') + '"><td class="u0"><div class="un"><span class="th" style="background-image:url(' + img(u.img, 1) + ')"></span><div><b>' + esc(u.no) + ' <em>' + esc(PJ[u.pid].short) + '</em></b><small>' + esc(u.name) + '</small></div></div></td><td>' + esc([u.block, u.floor && (/^\d+$/.test(u.floor) ? u.floor + ' эт.' : u.floor)].filter(Boolean).join(' · ')) + '</td><td>' + (a ? String(a).replace('.', ',') + ' м²' : '') + '</td><td class="pr">' + (u.price ? '<b>' + money(u.price) + '</b>' : '<span class="st q">По запросу</span>') + '</td><td class="ac"><button class="add' + (on ? ' on' : '') + '" data-add="' + esc(u.key) + '">' + ic(on ? 'check' : 'plus') + 'КП</button></td></tr>'}).join('');
  return '<div class="panel" id="upanel"><div class="ph2"><h2>Юниты в продаже</h2><small class="cnt">' + list.length + ' из ' + UNITS.length + '</small></div>' +
    '<div class="flt lt">' + [['all', 'Все проекты'], ...D.projects.map(p => [p.id, p.short])].map(([k, l]) => '<button data-cp="' + k + '" aria-pressed="' + (CPF === k) + '">' + esc(l) + '</button>').join('') + '</div>' +
    '<div class="flt">' + cats.map(([k, l]) => '<button data-f="' + k + '" aria-pressed="' + (FILTER === k) + '">' + l + '</button>').join('') + '</div>' +
    '<table class="stack cmp"><thead><tr><th>Юнит</th><th>Блок · этаж</th><th>Площадь</th><th>Цена</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>' + (list.length ? '' : '<div class="empty">Ничего не найдено</div>') +
    '<p class="note">' + ic('info') + '<span>' + D.projects.map(p => p.priceDate ? p.short + ' от ' + fdate(p.priceDate) : p.short + ': прайса нет, цену впишите в КП вручную').join(' · ') + '.</span></p></div>';
}
function builder(){
  const o = OFFER, p = plan(), f = o.items[0], fu = f && UK[f.key];
  const items = o.items.map((it, i) => '<div class="it"><div class="hd"><div><b>' + esc(itemLabel(it)) + '</b><small>' + esc(it.name || '') + '</small></div><button data-rm="' + i + '" aria-label="Убрать">×</button></div><div class="f3">' +
      '<label class="mi"><span>Площадь, м²</span><input data-i="' + i + '" data-k="area" inputmode="decimal" value="' + esc(it.area) + '"></label>' +
      '<label class="mi"><span>Цена, £</span><input data-i="' + i + '" data-k="price" inputmode="numeric" value="' + esc(it.price) + '" placeholder="по запросу"></label>' +
      '<label class="mi"><span>Скидка, £</span><input data-i="' + i + '" data-k="disc" inputmode="numeric" value="' + esc(it.disc) + '" placeholder="0"></label></div></div>').join('');
  return '<div class="panel kb" id="kb"><div class="ph2"><h2>Конструктор КП</h2><small>' + (o.items.length ? 'сохраняется автоматически' : '') + '</small></div>' +
    '<div class="cover" style="' + (fu ? 'background-image:url(' + img(fu.img, 1) + ')' : '') + '">' + (f ? '<span>' + esc(itemLabel(f)) + (o.items.length > 1 ? ' + ещё ' + (o.items.length - 1) : '') + '</span>' : 'Добавьте юниты из таблицы кнопкой «+ КП»') + '</div>' +
    '<label class="mi"><span>Подпись на обложке · необязательно</span><input id="k-client" value="' + esc(o.client) + '" placeholder="Например: «Для Анны» или оставьте пустым"></label><p class="hint">' + ic('info') + '<span>Данные клиента не нужны: КП собирается без имени и телефона и не передаёт их застройщику.</span></p>' +
    items +
    p.groups.filter(g => g.p.plans && g.p.plans.length > 1).map(g => {const k0 = Math.min(pIdx(o, g.pid), g.p.plans.length - 1); return '<div class="plansel"><span class="plh">План оплаты · ' + esc(g.p.short) + '</span><div class="pbtn">' + g.p.plans.map((P, k) => '<button type="button" data-pl="' + g.pid + ':' + k + '" aria-pressed="' + (k === k0) + '">' + esc(P.n) + (P.disc ? '<small>−' + String(P.disc).replace('.', ',') + '%</small>' : P.rent ? '<small>аренда</small>' : '') + '</button>').join('') + '</div><p>' + esc(g.p.plans[k0].t) + '</p></div>'}).join('') +
    '<div class="lines" id="klines">' + linesHtml(p) + '</div>' +
    '<label class="mi"><span>Комментарий для клиента</span><textarea id="k-note" rows="2">' + esc(o.note) + '</textarea></label>' +
    '<div class="tot"><span>Итого</span><b id="ktot">' + money(p.t) + '</b></div>' +
    '<div class="acts"><button class="btn" data-act="pdf">' + ic('dl') + 'PDF</button><button class="btn wa" data-act="wa">' + ic('wa') + 'WhatsApp</button><button class="btn gh" data-act="save">' + ic('save') + 'Сохранить</button><button class="btn gh" data-act="preview">' + ic('eye') + 'Просмотр</button></div><div class="kst" id="kst"></div></div>';
}
function linesHtml(p){
  const ad = OFFER.items.reduce((s, i) => s + num(i.disc), 0);
  return (ad ? '<div><span>Скидка агента</span><b>− ' + money(ad) + '</b></div>' : '') + p.groups.map(g => {
    if (!g.sc) return '<div class="gh"><span>' + esc(g.p.short) + '</span><b>цена по запросу</b></div>';
    const sc = g.sc;
    return '<div class="gh"><span>' + esc(g.p.short) + ' · ' + esc(sc.P.n) + '</span><b>' + money(sc.base) + '</b></div>' +
      (sc.disc ? '<div><span>Скидка по плану ' + String(sc.P.disc).replace('.', ',') + '%</span><b class="ok">− ' + money(sc.disc) + '</b></div><div><span>К оплате</span><b>' + money(sc.net) + '</b></div>' : '') +
      sc.rows.map((r, i) => '<div class="sg sg' + i + '"><span><i></i>' + esc(r.l) + ' ' + String(r.pct).replace('.', ',') + '%<small>' + esc(r.when) + '</small></span><b>' + (r.cnt > 1 ? money(r.per) + ' × ' + r.cnt : money(r.amt)) + '</b></div>').join('') +
      (sc.vat ? '<div class="mutd"><span>НДС ' + sc.vatP + '% (отдельно)</span><b>' + money(sc.vat) + '</b></div>' : '') +
      (sc.rent ? '<div class="mutd"><span>Гарантия аренды ' + sc.rent.pct + '% × ' + sc.rent.years + ' г.</span><b>≈ ' + money(sc.rent.year) + ' / год</b></div>' : '');
  }).join('');
}

function offersView(){
  if (!OFFERS.length) return '<div class="panel"><div class="empty"><h3>Пока нет сохранённых КП</h3><p>Соберите первое предложение на вкладке «Обзор».</p><br><button class="btn" data-go="cabinet">Собрать КП</button></div></div>';
  const q = QUERY.toLowerCase(), lab = i => i.pid ? itemLabel(i) : (i.name || i.unit || i.type || '');
  const list = OFFERS.filter(o => !q || (o.client + ' ' + o.items.map(lab).join(' ')).toLowerCase().includes(q)).slice().sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
  return '<div class="panel offers"><div class="ph2"><h2>Мои КП</h2><small style="color:var(--mut)">' + OFFERS.length + ' всего</small></div><table class="stack"><thead><tr><th>КП</th><th>Объекты</th><th>Сумма</th><th>Дата</th><th>Статус</th><th></th></tr></thead><tbody>' +
    list.map(o => '<tr><td class="u0"><b>' + esc(o.client || 'КП от ' + fdate(o.created || o.updated)) + '</b><br><small style="color:var(--mut)">' + esc(planNames(o)) + '</small></td><td>' + o.items.map(i => esc(lab(i))).join(', ') + '</td><td><b>' + money(netTotal(o)) + '</b></td><td>' + esc(fdate(o.updated)) + '</td><td><span class="st ' + (o.status === 'sent' ? 'sent' : 'd') + '">' + (o.status === 'sent' ? 'Отправлено' : 'Черновик') + '</span></td><td style="white-space:nowrap"><button class="btn sm" data-open="' + esc(o.id) + '">Открыть</button>' + '<a class="btn sm wa" target="_blank" rel="noopener" title="Напомнить клиенту в WhatsApp" aria-label="Напомнить клиенту в WhatsApp" href="' + esc(followLink(o)) + '">' + ic('wa') + '</a>' + '<button class="btn sm gh" data-del="' + esc(o.id) + '" aria-label="Удалить">' + ic('trash') + '</button></td></tr>').join('') + '</tbody></table></div>';
}
const planNames = o => groups(o).filter(g => g.sc).map(g => g.p.short + ' · ' + g.sc.P.n).join(', ');
function followLink(o){
  const lab = i => i.pid && PJ[i.pid] ? PJ[i.pid].short + ' ' + i.no : (i.name || '');
  const t = 'Здравствуйте! Напоминаю о предложении по ' + o.items.map(lab).join(', ') + ' (Dashad Group, Северный Кипр). Удалось посмотреть PDF? С радостью отвечу на вопросы или организую онлайн-показ.\n\n' + AGENT.fn + ' ' + AGENT.ln + ', ' + AGENT.agency;
  return 'https://wa.me/?text=' + encodeURIComponent(t);
}
function materialsView(){
  return '<div class="mrows">' + D.projects.map(p => '<div class="mrow"><div class="mh" style="background-image:linear-gradient(90deg,rgba(10,58,69,.9),rgba(10,58,69,.3)),url(' + img(p.hero, 1) + ')"><small>' + esc(p.place) + '</small><b>' + esc(p.name) + '</b><span>' + esc(p.status) + (p.priceDate ? ' · прайс ' + esc(fdate(p.priceDate)) : ' · прайса нет') + '</span></div>' +
    '<div class="mlinks">' + p.docs.map(([t, u]) => '<a class="doc" href="' + esc(u) + '" target="_blank" rel="noopener">' + ic(/360/.test(t) ? 'tour' : /прайс/i.test(t) ? 'sheet' : /фото|видео|тур|план/i.test(t) ? 'folder' : 'doc') + '<span><b>' + esc(t) + '</b></span>' + ic('ext') + '</a>').join('') +
    '<button class="doc" data-gp="' + p.id + '">' + ic('eye') + '<span><b>Галерея проекта</b></span></button></div></div>').join('') +
    '<p class="note">' + ic('info') + '<span>Все файлы лежат на <a href="' + esc(D.company.drive) + '" target="_blank" rel="noopener" style="color:var(--teal);text-decoration:underline">Google Drive застройщика</a>.</span></p></div>';
}
function profileView(){
  const a = AGENT, fld = (id, l, v, t = 'text') => '<label class="fl"><span>' + l + '</span><input id="' + id + '" type="' + t + '" value="' + esc(v) + '"></label>';
  return '<div class="panel prof"><div class="ph2"><h2>Профиль агента</h2></div><p style="color:var(--mut);font-size:14px">Эти данные попадают в каждое КП как контакт агента.</p><form id="proff"><div class="two">' + fld('p-fn', 'Имя', a.fn) + fld('p-ln', 'Фамилия', a.ln) + '</div>' + fld('p-ag', 'Агентство', a.agency) + '<div class="two">' + fld('p-city', 'Город / страна', a.city) + fld('p-em', 'Email', a.email, 'email') + '</div>' + fld('p-ph', 'WhatsApp', a.phone, 'tel') + '<br><button class="btn">Сохранить</button> <button type="button" class="btn gh" data-act="logout">Выйти</button></form>' +
    '<p class="note">' + ic('shield') + '<span>Регистрация ' + esc(fdate((a.created || '').slice(0, 10))) + (D.api ? '. Данные хранятся у застройщика.' : '. Сейчас данные хранятся только в этом браузере: подключение к Google Таблице ещё не настроено.') + '</span></p></div>';
}
function adminView(){
  if (!ADMIN) return '<div class="panel prof"><div class="ph2"><h2>Администратор</h2></div><p style="color:var(--mut)">Список зарегистрированных агентов и их КП. ' + (D.api ? 'Введите ключ администратора из Google Таблицы.' : 'Сначала подключите Google Таблицу (backend/SETUP.md).') + '</p><form id="admf"><label class="fl"><span>Ключ администратора</span><input id="a-key" type="password" autocomplete="off"></label><div class="err" id="aerr"></div><button class="btn">Открыть</button></form></div>';
  const ag = ADMIN.agents || [], of = ADMIN.offers || [];
  const cnt = id => of.filter(o => o.agentId === id).length;
  return '<div class="adm"><div class="kpis"><div class="kp"><small>Агентов</small><b>' + ag.length + '</b></div><div class="kp"><small>КП всего</small><b>' + of.length + '</b></div><div class="kp"><small>Отправлено</small><b>' + of.filter(o => o.status === 'sent').length + '</b></div></div>' +
    '<div class="panel"><div class="ph2"><h2>Зарегистрированные агенты</h2></div><table class="stack"><thead><tr><th>Агент</th><th>Агентство</th><th>WhatsApp</th><th>Email</th><th>Регистрация</th><th>КП</th></tr></thead><tbody>' +
    ag.slice().reverse().map(a => '<tr><td class="u0"><b>' + esc(a.fn + ' ' + a.ln) + '</b><br><small style="color:var(--mut)">' + esc(a.city || '') + '</small></td><td>' + esc(a.agency) + '</td><td><a href="https://wa.me/' + esc(String(a.phone).replace(/\D/g, '')) + '" target="_blank" rel="noopener" style="color:var(--teal)">' + esc(a.phone) + '</a></td><td>' + esc(a.email || '') + '</td><td>' + esc(fdate(String(a.created || '').slice(0, 10))) + '</td><td><b>' + cnt(a.id) + '</b></td></tr>').join('') + '</tbody></table></div>' +
    '<div class="panel" style="margin-top:22px"><div class="ph2"><h2>Последние КП</h2></div><table class="stack"><thead><tr><th>Клиент</th><th>Агент</th><th>Объекты</th><th>Сумма</th><th>Статус</th><th>Дата</th></tr></thead><tbody>' +
    of.slice().reverse().slice(0, 50).map(o => '<tr><td class="u0"><b>' + esc(o.client || 'Без имени') + '</b></td><td>' + esc(o.agent || '') + '</td><td>' + esc(o.objects || '') + '</td><td>' + money(num(o.total)) + '</td><td><span class="st ' + (o.status === 'sent' ? 'sent' : 'd') + '">' + (o.status === 'sent' ? 'Отправлено' : 'Черновик') + '</span></td><td>' + esc(fdate(String(o.updated || '').slice(0, 10))) + '</td></tr>').join('') + '</tbody></table></div></div>';
}
function renderCab(view){
  document.body.classList.add('cab-on'); $('#cab').hidden = false;
  let body;
  if (view === 'admin') body = '<div class="top"><h1>Панель <i>застройщика</i></h1><a class="btn gh" href="#">На сайт</a></div>' + adminView();
  else if (view === 'offers') body = topBar('Мои <i>КП</i>') + offersView();
  else if (view === 'materials') body = topBar('Материалы') + materialsView();
  else if (view === 'profile') body = topBar('Профиль') + profileView();
  else body = topBar(hello() + ', <i>' + esc(AGENT.fn) + '</i>') + kpis() + '<div class="grid2">' + unitsPanel() + builder() + '</div><button class="btn tokb" data-act="tokb" id="tokb"' + (OFFER.items.length ? '' : ' hidden') + '>' + ic('doc') + 'КП · <span id="tokn">' + OFFER.items.length + '</span></button>';
  $('#cab').innerHTML = view === 'admin' ? '<div class="main" style="max-width:1200px;margin:0 auto">' + body + '</div>' : cabShell(view, body);
}
function refreshBuilder(){const k = $('#kb'); if (!k) return; k.outerHTML = builder(); const b = $('#tokb'); if (b) {b.hidden = !OFFER.items.length; $('#tokn').textContent = OFFER.items.length}}
function refreshUnits(){const u = $('#upanel'); if (u) u.outerHTML = unitsPanel(); $$('.sprj button').forEach(b => b.setAttribute('aria-pressed', CPF === b.dataset.cp))}

/* ---------- route ---------- */
function route(){
  const h = decodeURIComponent(location.hash.slice(1));
  const cabViews = ['cabinet', 'units', 'offers', 'materials', 'profile'];
  if (h === 'admin') {renderCab('admin'); window.scrollTo(0, 0); return}
  if (cabViews.includes(h)) {
    if (!AGENT) {document.body.classList.remove('cab-on'); $('#cab').hidden = true; openReg('reg'); return}
    renderCab(h === 'units' ? 'cabinet' : h); window.scrollTo(0, 0); return;
  }
  const wasCab = !$('#cab').hidden;
  document.body.classList.remove('cab-on'); $('#cab').hidden = true; navMe();
  if (wasCab) renderUnits();
  if (PJ[h]) {setProject(h); $('#about').scrollIntoView(); return}
  if (h && document.getElementById(h)) document.getElementById(h).scrollIntoView();
}

/* ---------- offer actions ---------- */
function syncFields(){
  const g = id => $(id) ? $(id).value : undefined;
  if ($('#k-client')) {OFFER.client = g('#k-client').trim(); OFFER.note = g('#k-note'); OFFER.plans = OFFER.plans || {}; }
}
async function saveOffer(status){
  syncFields();
  if (!OFFER.items.length) {toast('Добавьте хотя бы один юнит в КП'); return false}
  OFFER.updated = today(); if (status) OFFER.status = status;
  const i = OFFERS.findIndex(o => o.id === OFFER.id); const copy = JSON.parse(JSON.stringify(OFFER));
  copy.total = netTotal(copy); copy.objects = copy.items.map(itemLabel).join(', ');
  if (i >= 0) OFFERS[i] = copy; else OFFERS.push(copy);
  saveAll(); saveDraft(); const k = $('#kpis'); if (k) k.outerHTML = kpis(); const n = $('.nv[data-go=offers]'); if (n) n.innerHTML = ic('doc') + 'Мои КП<span class="n">' + OFFERS.length + '</span>';
  const {client, phone, ...pub} = copy; api('offer', {agentId:AGENT.id, agent:AGENT.fn + ' ' + AGENT.ln, offer:pub});
  return true;
}
let DL = null; try {if (window.claude && window.claude.use) window.claude.use('downloads').then(x => DL = x).catch(() => {})} catch (e) {}
const framed = (() => {try {return window.top !== window} catch (e) {return true}})();
const fname = () => 'KP Dashad ' + (OFFER.client || [...new Set(OFFER.items.map(i => (PJ[i.pid] || {}).short))].join(' ') || 'offer').replace(/[\\/:*?"<>|]+/g, '') + ' ' + fdate(today()) + '.pdf';
async function buildPdf(){
  const st = $('#kst'); if (st) st.textContent = 'Собираю PDF…';
  try {
    const o = {...OFFER, items:OFFER.items.map(i => ({...i, price:itemPrice(i), full:num(i.price)}))};
    const {canvases, links} = await window.KIPDF.pages(o, AGENT, D, UK, plan());
    const b = window.KIPDF.pdf(canvases, links); if (st) st.textContent = 'PDF: ' + canvases.length + ' стр. · ' + Math.round(b.size / 1024) + ' КБ'; buildPdf.last = canvases; return b;
  } catch (e) {console.error(e); if (st) st.textContent = 'Не удалось собрать PDF: ' + e.message; return null}
}
async function download(blob){
  if (DL) {try {await DL.save({filename:fname(), data:blob}); return true} catch (e) {if (e && e.code === 'declined') return false}}
  if (framed && !DL) {toast('В этом окне предпросмотра скачивание закрыто. Откройте портал по его адресу.', 5000); preview(); return false}
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname(); document.body.appendChild(a); a.click(); setTimeout(() => {URL.revokeObjectURL(a.href); a.remove()}, 4000); return true;
}
function waText(){
  const p = plan(), pids = p.groups.map(g => g.pid), sq = v => String(v).replace('.', ',');
  const L = ['Здравствуйте!', '', 'Подготовил(а) для вас предложение по ' + (pids.length === 1 ? PJ[pids[0]].name + ' (' + PJ[pids[0]].place + ')' : 'проектам Dashad Group на Северном Кипре') + ':', ''];
  OFFER.items.forEach(i => {const pr = itemPrice(i); L.push('• ' + (pids.length > 1 ? PJ[i.pid].short + ', ' : '') + i.no + ': ' + i.name + (i.area ? ', ' + sq(i.area) + ' м²' : '') + (pr ? ': ' + money(pr) : ', цена по запросу'))});
  p.groups.forEach(g => {
    const sc = g.sc; if (!sc) return;
    L.push(''); L.push('💳 ' + (pids.length > 1 ? g.p.short + ' · ' : '') + sc.P.n + ': ' + sc.P.t);
    if (sc.disc) L.push('Скидка ' + sq(sc.P.disc) + '%: −' + money(sc.disc) + ', к оплате ' + money(sc.net));
    sc.rows.forEach(r => L.push('▫️ ' + r.l + ' ' + sq(r.pct) + '% (' + r.when + '): ' + (r.cnt > 1 ? r.cnt + ' × ' + money(r.per) : money(r.amt))));
    if (sc.vat) L.push('НДС ' + sc.vatP + '%: ' + money(sc.vat) + ', оплачивается отдельно');
    if (sc.rent) L.push('Гарантия аренды ' + sc.rent.pct + '% в год на ' + sc.rent.years + ' г. (≈ ' + money(sc.rent.year) + ' в год)');
  });
  if (p.t) {L.push(''); L.push('Итого к оплате: ' + money(p.t))}
  if (OFFER.note) {L.push(''); L.push(OFFER.note)}
  L.push(''); L.push('PDF с фото, планировками, вариантами оплаты и календарём платежей отправляю следующим сообщением.'); L.push(''); L.push(AGENT.fn + ' ' + AGENT.ln + ', ' + AGENT.agency + ' · ' + AGENT.phone);
  return L.join('\n');
}
const waLink = () => 'https://wa.me/?text=' + encodeURIComponent(waText());
async function doPdf(){if (!(await saveOffer())) return; const b = await buildPdf(); if (b && await download(b)) {await saveOffer('sent'); toast('PDF готов и сохранён в «Мои КП»')}}
async function doWa(){
  if (!(await saveOffer())) return;
  const b = await buildPdf(); if (!b) return;
  const file = new File([b], fname(), {type:'application/pdf'});
  if (/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) && navigator.canShare && navigator.canShare({files:[file]})) {try {await navigator.share({files:[file], text:waText()}); await saveOffer('sent'); return} catch (e) {if (e.name === 'AbortError') return}}
  const ok = await download(b); await saveOffer('sent');
  showDlg('<h2>Отправка в WhatsApp</h2><p style="color:var(--mut);margin-bottom:18px">' + (ok ? 'PDF скачан. Нажмите кнопку ниже, выберите чат клиента в WhatsApp: текст КП с графиком оплаты уже вставлен. Прикрепите скачанный PDF.' : 'Нажмите кнопку ниже и выберите чат клиента в WhatsApp: текст КП уже вставлен.') + '</p><a class="btn wa" href="' + esc(waLink()) + '" target="_blank" rel="noopener">' + ic('wa') + 'Открыть WhatsApp</a>');
}
async function preview(){
  syncFields(); if (!OFFER.items.length) {toast('Добавьте хотя бы один юнит в КП'); return}
  if (!buildPdf.last) {const b = await buildPdf(); if (!b) return}
  const cs = buildPdf.last; buildPdf.last = null;
  showDlg('<h2>Предпросмотр КП</h2><div class="pv">' + cs.map(c => '<img src="' + c.toDataURL('image/jpeg', .72) + '" alt="Страница КП">').join('') + '</div>');
}
const dlg = $('#dlg');
function showDlg(html){$('.dbody', dlg).innerHTML = html; if (!dlg.open) dlg.showModal(); $('.dbody', dlg).scrollTop = 0}

/* ---------- lightbox ---------- */
let LB = null, LBL = [];
function lightbox(list, i){
  if (list) LBL = list; const n = LBL.length; i = (i + n) % n; LB = i;
  let el = $('#lb'); if (!el) {el = document.createElement('div'); el.id = 'lb'; el.className = 'lb'; document.body.appendChild(el)}
  el.innerHTML = '<button class="x" data-act="lbx" aria-label="Закрыть">×</button>' + (n > 1 ? '<button class="pv" data-act="lbp" aria-label="Назад">‹</button>' : '') + '<img src="' + esc(LBL[i]) + '" alt="Фото проекта">' + (n > 1 ? '<button class="nx" data-act="lbn" aria-label="Вперёд">›</button>' : '');
}
const lbClose = () => {const e = $('#lb'); if (e) e.remove(); LB = null};
const galList = pid => PJ[pid].gallery.map(g => img(g));

/* ---------- events ---------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act],[data-go],[data-add],[data-proj],[data-uf],[data-am],[data-g],[data-gp],[data-sheet],[data-f],[data-cp],[data-rm],[data-open],[data-del],[data-pl]');
  if (!t) {if (e.target.id === 'reg') closeReg(); if (e.target.id === 'lb') lbClose(); if ($('#side.open') && !e.target.closest('#side')) $('#side').classList.remove('open'); return}
  const d = t.dataset;
  if (d.go !== undefined) {e.preventDefault(); if (location.hash.slice(1) === d.go) route(); else location.hash = d.go; if (!d.go) window.scrollTo(0, 0); return}
  if (d.add) {
    if (!AGENT) {openReg('reg', d.add); return}
    toggleItem(d.add);
    if ($('#cab').hidden) {renderUnits(); navMe(); if (inOffer(d.add)) toast('Добавлено в КП. Откройте кабинет, чтобы отправить клиенту.')}
    else {syncFields(); refreshUnits(); refreshBuilder()}
    return;
  }
  if (d.proj) {setProject(d.proj, true); return}
  if (d.uf) {UF = d.uf; MORE = false; $$('#uflt .chip').forEach(c => c.setAttribute('aria-pressed', c === t)); renderUnits(); return}
  if (d.am) {$$('#amtabs .tab').forEach(c => c.setAttribute('aria-selected', c === t)); $$('#ampic div').forEach((p, i) => p.classList.toggle('on', i === +d.am)); return}
  if (d.g !== undefined) {lightbox(galList(CUR), +d.g); return}
  if (d.gp) {lightbox(galList(d.gp), 0); return}
  if (d.sheet) {const u = UK[d.sheet]; if (u && u.sheet) lightbox(['img/' + u.sheet], 0); return}
  if (d.cp) {CPF = CPF === d.cp && d.cp !== 'all' ? 'all' : d.cp; syncFields(); refreshUnits(); $('#side') && $('#side').classList.remove('open'); return}
  if (d.f) {FILTER = d.f; syncFields(); refreshUnits(); return}
  if (d.rm !== undefined) {syncFields(); OFFER.items.splice(+d.rm, 1); buildPdf.last = null; saveDraft(); refreshUnits(); refreshBuilder(); return}
  if (d.pl) {syncFields(); const [pid, k] = d.pl.split(':'); OFFER.plans = OFFER.plans || {}; OFFER.plans[pid] = +k; buildPdf.last = null; saveDraft(); refreshBuilder(); return}
  if (d.open) {const o = OFFERS.find(x => x.id === d.open); if (o) {OFFER = JSON.parse(JSON.stringify(o)); OFFER.items = OFFER.items.filter(i => i.pid && PJ[i.pid]); if (OFFER.dep == null) OFFER.dep = ''; if (OFFER.months == null) OFFER.months = ''; buildPdf.last = null; saveDraft(); location.hash = 'cabinet'} return}
  if (d.del) {const o = OFFERS.find(x => x.id === d.del); if (o && t.dataset.sure) {OFFERS = OFFERS.filter(x => x.id !== d.del); saveAll(); api('deleteOffer', {agentId:AGENT.id, id:d.del}); renderCab('offers'); toast('КП удалено')} else {t.dataset.sure = 1; t.innerHTML = 'Удалить?'; setTimeout(() => {if (t.isConnected) {delete t.dataset.sure; t.innerHTML = ic('trash')}}, 3000)} return}
  switch (d.act) {
    case 'reg': openReg('reg'); break;
    case 'login': openReg('login'); break;
    case 'close': closeReg(); break;
    case 'dclose': dlg.close(); break;
    case 'more': MORE = !MORE; renderUnits(); if (!MORE) $('#units').scrollIntoView(); break;
    case 'menu': $('#side').classList.toggle('open'); e.stopPropagation(); break;
    case 'logout': AGENT = null; store.del('dg-agent'); location.hash = ''; route(); window.scrollTo(0, 0); toast('Вы вышли из кабинета'); break;
    case 'new': syncFields(); OFFER = blankOffer(); buildPdf.last = null; saveDraft(); if (location.hash !== '#cabinet') location.hash = 'cabinet'; else renderCab('cabinet'); toast('Новое КП'); break;
    case 'save': if (await saveOffer()) toast('КП сохранено в «Мои КП»'); break;
    case 'pdf': doPdf(); break;
    case 'wa': doWa(); break;
    case 'preview': preview(); break;
    case 'tokb': $('#kb').scrollIntoView({behavior:'smooth'}); break;
    case 'lbx': lbClose(); break;
    case 'lbp': lightbox(null, LB - 1); break;
    case 'lbn': lightbox(null, LB + 1); break;
  }
});
document.addEventListener('change', e => {if (e.target.id === 'calc') $('#calcout').innerHTML = calcOut(e.target.value)});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') {QUERY = t.value; const pos = t.selectionStart; const v = location.hash.slice(1); if (v === 'offers') {renderCab('offers')} else {syncFields(); refreshUnits()} const q = $('#q'); if (q && document.activeElement !== q) {q.focus(); q.setSelectionRange(pos, pos)} return}
  if (t.dataset.i !== undefined) {const it = OFFER.items[+t.dataset.i]; if (it) it[t.dataset.k] = t.value.trim()}
  if (t.closest('#kb')) {syncFields(); saveDraft(); buildPdf.last = null; const p = plan(); $('#klines').innerHTML = linesHtml(p); $('#ktot').textContent = money(p.t)}
});
document.addEventListener('submit', async e => {
  if (e.target.id === 'regf') return submitReg(e);
  if (e.target.id === 'proff') {
    e.preventDefault(); const v = id => $(id).value.trim();
    Object.assign(AGENT, {fn:v('#p-fn'), ln:v('#p-ln'), agency:v('#p-ag'), city:v('#p-city'), email:v('#p-em'), phone:normPhone(v('#p-ph'))});
    saveAll(); api('register', {agent:AGENT}); toast('Профиль сохранён'); renderCab('profile');
  }
  if (e.target.id === 'admf') {
    e.preventDefault(); const r = await api('admin', {key:$('#a-key').value});
    if (r && r.ok) {ADMIN = r; renderCab('admin')} else $('#aerr').textContent = D.api ? 'Ключ не подошёл' : 'Google Таблица ещё не подключена';
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {if (!$('#reg').hidden) closeReg(); lbClose()}
  if (LB !== null && e.key === 'ArrowRight') lightbox(null, LB + 1);
  if (LB !== null && e.key === 'ArrowLeft') lightbox(null, LB - 1);
});
$('#gprev').onclick = () => $('#strip').scrollBy({left:-$('#strip').clientWidth * .8, behavior:'smooth'});
$('#gnext').onclick = () => $('#strip').scrollBy({left:$('#strip').clientWidth * .8, behavior:'smooth'});
const onScroll = () => $('#nav').classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, {passive:true});
addEventListener('hashchange', route);

renderPublic();
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => {if (x.isIntersecting) {x.target.classList.add(x.target.id === 'loc' ? 'seen' : 'in'); io.unobserve(x.target)}}), {threshold:.12}) : null;
if (io) {$$('.rv').forEach(el => io.observe(el)); io.observe($('#loc'))} else {$$('.rv').forEach(el => el.classList.add('in')); $('#loc').classList.add('seen')}
onScroll(); route();
}
