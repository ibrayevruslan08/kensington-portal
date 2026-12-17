/* Dashad Group commercial offer: A4 pages drawn on canvas, written into a PDF without libraries (writer reused from the NorthernLAND portal). */
{
const W = 1240, HH = 1754, M = 90;
const C = {teal:'#E8622A', tealD:'#222326', tealDD:'#18191B', aqua:'#F39A5B', mist:'#F6F3EF', line:'#E7E1DA', ink:'#222326', mut:'#6B6E75', wa:'#1FA855'};
const SERIF = 'Archivo, "Arial Black", Arial, sans-serif', SANS = 'Montserrat, "Segoe UI", Arial, sans-serif';
const IMG = {};
const load = src => IMG[src] || (IMG[src] = new Promise(res => {const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src}));
let fontsReady = null;
const fonts = () => fontsReady || (fontsReady = (async () => {
  if (!document.fonts || !document.fonts.load) return;
  const probe = 'Аа Яя Жж £0';
  try {await Promise.race([Promise.all(['800 40px Archivo', '700 40px Archivo', '400 20px Montserrat', '500 20px Montserrat', '600 20px Montserrat', '700 20px Montserrat'].map(f => document.fonts.load(f, probe))), new Promise(r => setTimeout(r, 4000))])} catch (e) {}
})());
const font = (ctx, w, s, fam = SANS, it = '') => ctx.font = it + w + ' ' + s + 'px ' + fam;
function text(ctx, s, x, y, o = {}){
  font(ctx, o.w || (o.f === SERIF ? 800 : 400), o.s || 24, o.f || SANS, o.i ? 'italic ' : ''); ctx.fillStyle = o.c || C.ink; ctx.textAlign = o.a || 'left'; ctx.textBaseline = 'alphabetic';
  s = String(s ?? ''); if (o.ls) {try {ctx.letterSpacing = o.ls + 'px'} catch (e) {}}
  if (o.max) while (ctx.measureText(s).width > o.max && s.length > 2) s = s.slice(0, -2) + '…';
  ctx.fillText(s, x, y); const w = ctx.measureText(s).width; try {ctx.letterSpacing = '0px'} catch (e) {} return w;
}
function wrap(ctx, s, x, y, maxW, lh, o = {}){
  font(ctx, o.w || (o.f === SERIF ? 800 : 400), o.s || 24, o.f || SANS, o.i ? 'italic ' : ''); const words = String(s || '').split(/\s+/); let line = '', n = 0;
  for (const w of words) {const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) {if (!o.lines || n < o.lines - 1) text(ctx, line, x, y + n * lh, o); n++; line = w} else line = t}
  if (line && (!o.lines || n < o.lines)) {text(ctx, line, x, y + n * lh, o); n++} return Math.min(n, o.lines || n) * lh;
}
function cover(ctx, im, x, y, w, h, fy = .5){
  if (!im) {ctx.fillStyle = C.mist; ctx.fillRect(x, y, w, h); return}
  const s = Math.max(w / im.width, h / im.height), sw = w / s, sh = h / s;
  ctx.drawImage(im, (im.width - sw) / 2, (im.height - sh) * fy, sw, sh, x, y, w, h);
}
function contain(ctx, im, x, y, w, h){
  if (!im) return; const s = Math.min(w / im.width, h / im.height), dw = im.width * s, dh = im.height * s;
  ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}
/* фирменные материалы: мрамор (overlay ослабляет прожилки) и дерево (ламель) */
function marble(ctx, tex, x, y, w, h, veil, rgb = 'rgba(255,255,255,'){
  if (!tex) return; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); cover(ctx, tex, x, y, w, h); ctx.fillStyle = rgb + veil + ')'; ctx.fillRect(x, y, w, h); ctx.restore();
}
function wood(ctx, tex, x, y, w, h){
  if (!tex) {ctx.fillStyle = '#A06E46'; ctx.fillRect(x, y, w, h); return}
  const pat = ctx.createPattern(tex, 'repeat'); ctx.save(); ctx.translate(x, y); ctx.fillStyle = pat; ctx.fillRect(0, 0, w, h); ctx.restore();
}
const poly = (ctx, pts) => {ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath()};
const money = n => n ? '£ ' + Math.round(n).toLocaleString('ru-RU').replace(/ /g, ' ') : '£ —';
const num = v => {const n = parseFloat(String(v ?? '').replace(/[^\d.,]/g, '').replace(',', '.')); return isFinite(n) ? n : 0};
const sq = v => String(v).replace('.', ',') + ' м²';
const mins = m => m >= 60 ? Math.floor(m / 60) + ' ч' + (m % 60 ? ' ' + m % 60 + ' мин' : '') : m + ' мин';
const canvas = () => {const c = document.createElement('canvas'); c.width = W; c.height = HH; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, HH); return [c, x]};
const CATN = {st:'Студия', 1:'1 спальня', 2:'2 спальни', 3:'3 спальни', villa:'Вилла'};
const src = n => 'img/' + n + '.jpg';
const wide = p => p.gallery.find(g => /aerial|bay|coast|drone/.test(g) && g !== 'th-aerial') || p.hero;
function brand(ctx, x, y, light, sc = 1){
  const L = brand[light ? 'w' : 'd'];
  if (L && L.width) {const h = 120 * sc, w = h * L.width / L.height; ctx.drawImage(L, x, y - h * .78, w, h); return}
  text(ctx, 'DASHAD GROUP', x, y, {s:40 * sc, f:SERIF, w:800, c:light ? '#fff' : C.tealD});
}


/* график оплаты по плану застройщика: этапы, суммы, помесячный календарь */
const MONS = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const MONF = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
const addM = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const ym = d => MONS[d.getMonth()] + ' ' + d.getFullYear();
function schedule(p, idx, base, start = new Date()){
  const plans = p && p.plans || []; const P = plans[idx] || plans[0]; if (!P) return null;
  const disc = base * (P.disc || 0) / 100, net = base - disc, vat = net * (p.vat || 0) / 100;
  const s0 = new Date(start.getFullYear(), start.getMonth(), 1);
  let keysN = 0, keysS = '';
  if (p.keys) {const [Y, Mo] = p.keys.split('-').map(Number); keysN = Math.max(2, (Y - s0.getFullYear()) * 12 + (Mo - 1 - s0.getMonth())); keysS = MONF[Mo - 1] + ' ' + Y}
  const rows = [], cal = [];
  P.st.forEach(([l, pct, kind, n]) => {
    const amt = net * pct / 100; let from = 0, cnt = 1, when = '';
    if (kind === 'now') when = pct === 100 ? 'при подписании договора' : 'при бронировании';
    else if (kind === 'm') {from = n; when = 'в течение ' + n + ' мес.'}
    else if (kind === 'until') {from = 2; cnt = Math.max(1, keysN - 1); when = ym(addM(s0, from)) + ' – ' + ym(addM(s0, keysN))}
    else if (kind === 'after') {from = keysN + 1; cnt = n; when = ym(addM(s0, from)) + ' – ' + ym(addM(s0, from + n - 1))}
    else if (kind === 'monthly') {from = 2; cnt = n; when = ym(addM(s0, from)) + ' – ' + ym(addM(s0, from + n - 1))}
    rows.push({l, pct, amt, cnt, per:amt / cnt, when, from, kind});
    for (let k = 0; k < cnt; k++) cal.push({i:from + k, amt:amt / cnt, l});
  });
  const by = new Map(); cal.forEach(c => {const e = by.get(c.i) || {i:c.i, d:addM(s0, c.i), amt:0, l:[]}; e.amt += c.amt; if (!e.l.includes(c.l)) e.l.push(c.l); by.set(c.i, e)});
  let cum = 0; const months = [...by.values()].sort((a, b) => a.i - b.i).map(e => {cum += e.amt; return {...e, cum, cumP:net ? cum / net * 100 : 0}});
  const first = months.filter(m => m.i <= 1).reduce((a, m) => a + m.amt, 0);
  return {P, idx:plans.indexOf(P), base, disc, net, vat, vatP:p.vat || 0, rows, months, first, keysN, keysS, rent:P.rent ? {pct:P.rent[0], years:P.rent[1], year:net * P.rent[0] / 100} : null};
}
const SEG = ['#E8622A', '#F39A5B', '#222326', '#A06E46', '#9C9690'];
function bar(ctx, x, y, w, h, rows){
  let cx = x; const tot = rows.reduce((a, r) => a + r.pct, 0) || 1;
  ctx.save(); ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, h / 2); else ctx.rect(x, y, w, h); ctx.clip();
  rows.forEach((r, i) => {const sw = w * r.pct / tot; ctx.fillStyle = SEG[i % SEG.length]; ctx.fillRect(cx, y, sw + 1, h); if (i) {ctx.fillStyle = '#fff'; ctx.fillRect(cx - 1, y, 2, h)} cx += sw});
  ctx.restore();
}
const plural = (n, a, b, c) => {n = Math.abs(n) % 100; const d = n % 10; return n > 10 && n < 20 ? c : d > 1 && d < 5 ? b : d === 1 ? a : c};
const fitS = (ctx, s, w, sz) => {for (; sz > 18; sz -= 2) {font(ctx, 800, sz, SERIF); if (ctx.measureText(String(s)).width <= w) break} return sz};
const pmLine = r => r.cnt > 1 ? money(r.per) + ' × ' + r.cnt : money(r.amt);

async function pages(OFFER, AGENT, D, UK, P){
  await fonts(); if (!brand.d) {brand.d = await load('img/logo.png'); brand.w = await load('img/logo-white.png')}
  const PJ = Object.fromEntries(D.projects.map(p => [p.id, p]));
  const out = [], links = [];
  const d = new Date(), dateS = String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
  const items = OFFER.items.map(i => ({...i, u:UK[i.key] || {}, p:PJ[i.pid]})).filter(i => i.p);
  const pids = [...new Set(items.map(i => i.pid))], projs = pids.map(id => PJ[id]);
  const first = items[0];
  const names = new Set([first ? first.u.img : projs[0] ? projs[0].hero : 'sel-hero', ...items.map(i => i.u.img), ...items.map(i => i.u.sheet ? i.u.sheet.replace(/\.jpg$/, '') : ''), ...projs.map(wide), projs[0] ? projs[0].hero : 'sel-hero', 'sel-hero', 'tex-marble-light', 'tex-marble-dark', 'tex-wood']);
  const im = {};
  await Promise.all([...names].filter(Boolean).map(async n => {im[n] = await load(src(n))}));

  /* 1. cover */
  {
    const [c, ctx] = canvas(); out.push(c);
    ctx.save(); poly(ctx, [[0, 0], [W, 0], [W, 1080], [0, 1180]]); ctx.clip(); cover(ctx, im[first ? first.u.img : 'sel-hero'], 0, 0, W, 1180);
    const g = ctx.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 300); ctx.restore();
    brand(ctx, M, 120);
    text(ctx, dateS, W - M, 118, {a:'right', s:20, w:600, c:C.tealD, ls:3});
    marble(ctx, im['tex-marble-light'], 0, 1260, W, HH - 1260, .5);
    ctx.fillStyle = C.teal; poly(ctx, [[0, 1180], [W, 1080], [W, 1260], [0, 1260]]); ctx.fill();
    wood(ctx, im['tex-wood'], 0, 1260, W, 12);
    text(ctx, 'КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ', M, 1330, {s:19, w:600, c:C.teal, ls:6});
    if (projs.length === 1) {
      const p = projs[0];
      text(ctx, p.short, M, 1430, {s:p.short.length > 12 ? 80 : 96, f:SERIF, c:C.tealD, max:W - 2 * M});
      text(ctx, (p.name.replace(p.short, '').replace(/^[\s·]+/, '') || p.tag) + ' · ' + p.place, M, 1488, {s:30, f:SERIF, i:1, c:C.teal, max:W - 2 * M});
    } else {
      text(ctx, 'Северный Кипр', M, 1430, {s:96, f:SERIF, c:C.tealD});
      text(ctx, projs.map(p => p.short).join(' · '), M, 1488, {s:30, f:SERIF, i:1, c:C.teal, max:W - 2 * M});
    }
    if (OFFER.client) {text(ctx, 'ДЛЯ', M, 1580, {s:16, w:600, c:C.mut, ls:4}); text(ctx, OFFER.client, M, 1626, {s:38, f:SERIF, c:C.ink, max:560})}
    const ax = 700; ctx.fillStyle = C.line; ctx.fillRect(ax - 40, 1548, 1, 120);
    text(ctx, 'ВАШ АГЕНТ', ax, 1580, {s:16, w:600, c:C.mut, ls:4});
    text(ctx, AGENT.fn + ' ' + AGENT.ln, ax, 1622, {s:30, f:SERIF, c:C.ink, max:450});
    text(ctx, [AGENT.agency, AGENT.phone].filter(Boolean).join(' · '), ax, 1660, {s:20, w:500, c:C.mut, max:450});
  }

  /* 2. one page per unit (+ the developer's unit sheet when there is one) */
  const pidx = pid => Math.max(0, num((OFFER.plans || {})[pid]));
  items.forEach((it, idx) => {
    const u = it.u, p = it.p, [c, ctx] = canvas(); out.push(c);
    ctx.save(); poly(ctx, [[0, 0], [W, 0], [W, 560], [0, 620]]); ctx.clip(); {const ph = im[u.img]; if (ph && ph.width / ph.height < 1.1) {ctx.fillStyle = C.mist; ctx.fillRect(0, 0, W, 620); contain(ctx, ph, 0, 30, W, 520)} else cover(ctx, ph, 0, 0, W, 620)} ctx.restore();
    ctx.fillStyle = C.teal; ctx.fillRect(M, 548, 600, 72); text(ctx, 'ОБЪЕКТ ' + (idx + 1) + ' ИЗ ' + items.length + ' · ' + p.short.toUpperCase(), M + 28, 594, {s:19, w:700, c:'#fff', ls:4, max:550});
    let y = 712; const h = wrap(ctx, u.name || it.name, M, y, W - 2 * M, 64, {s:54, f:SERIF, c:C.tealD, lines:2}); y += h - 18;
    text(ctx, p.name + ' · ' + p.place, M, y + 20, {s:23, w:500, c:C.mut, max:W - 2 * M}); y += 52;
    const ar = num(it.area) || u.total || u.int;
    const specs = [['Юнит', it.no], ['Тип', CATN[u.cat] || '—'], ['Площадь', ar ? sq(ar) : 'уточняется'], u.block ? ['Блок', /^[A-Z]$/.test(u.block) ? u.block : u.block.replace('Блок ', '')] : null, u.floor ? ['Этаж', u.floor] : null, !u.floor && p.status ? ['Статус', /Сдан|готов/i.test(p.status) ? 'Готов' : 'Строится'] : null].filter(Boolean);
    const cw = (W - 2 * M) / specs.length;
    ctx.fillStyle = C.line; ctx.fillRect(M, y, W - 2 * M, 1); ctx.fillRect(M, y + 124, W - 2 * M, 1);
    specs.forEach(([k, v], i) => {const x = M + i * cw; if (i) {ctx.fillStyle = C.line; ctx.fillRect(x, y + 24, 1, 76)} text(ctx, k.toUpperCase(), x + (i ? 24 : 0), y + 48, {s:16, w:700, c:C.mut, ls:3}); text(ctx, v, x + (i ? 24 : 0), y + 96, {s:fitS(ctx, v, cw - 34, 32), f:SERIF, c:C.ink, max:cw - 34})});
    y += 124;
    const parts = [['Внутри', u.int], ['Терраса', u.ext], ['Крыша', u.roof], ['Бассейн', u.pool], ['Участок', u.plot]].filter(x => x[1]);
    if (parts.length > 1) {let x = M; parts.forEach(([k, v]) => {x += text(ctx, k + ' ', x, y + 46, {s:21, w:500, c:C.mut}); x += text(ctx, sq(v), x, y + 46, {s:21, w:700, c:C.ink}) + 40}); y += 72} else y += 24;
    y += 54;
    const pr = num(it.price), full = num(it.full), sc = pr ? schedule(p, pidx(p.id), pr) : null;
    // price + key numbers
    text(ctx, 'СТОИМОСТЬ', M, y, {s:17, w:700, c:C.teal, ls:4});
    text(ctx, pr ? money(pr) : 'По запросу', M, y + 84, {s:80, f:SERIF, c:C.tealD, max:560});
    let ly = y + 132;
    if (full > pr && pr) {const w = text(ctx, money(full), M, ly, {s:26, f:SERIF, c:C.mut}); ctx.fillStyle = C.mut; ctx.fillRect(M, ly - 9, w, 2); text(ctx, 'скидка агента ' + money(full - pr), M + w + 18, ly - 2, {s:19, w:600, c:C.teal}); ly += 42}
    if (sc && sc.vat) {text(ctx, '+ НДС ' + sc.vatP + '%: ' + money(sc.vat) + ', оплачивается отдельно', M, ly, {s:19, w:500, c:C.mut}); ly += 36}
    if (sc) {
      const px = 660, pw = W - M - px, mo = sc.rows.filter(r => r.cnt > 1), bh = 214;
      ctx.fillStyle = C.mist; ctx.fillRect(px, y - 46, pw, bh); marble(ctx, im['tex-marble-light'], px, y - 46, pw, bh, .4); wood(ctx, im['tex-wood'], px, y - 46, 7, bh);
      if (sc.disc) {text(ctx, 'ПО ' + sc.P.n.toUpperCase().replace('ПЛАН', 'ПЛАНУ') + ' · СКИДКА ' + String(sc.P.disc).replace('.', ',') + '%', px + 36, y, {s:15, w:700, c:C.teal, ls:3, max:pw - 60}); text(ctx, money(sc.net), px + 36, y + 62, {s:52, f:SERIF, c:C.teal, max:pw - 60}); text(ctx, 'экономия ' + money(sc.disc), px + 36, y + 104, {s:19, w:600, c:C.ok || '#1D7A4F'})}
      else {text(ctx, 'СРАЗУ · В ПЕРВЫЙ МЕСЯЦ', px + 36, y, {s:15, w:700, c:C.teal, ls:3}); text(ctx, money(sc.first), px + 36, y + 62, {s:52, f:SERIF, c:C.tealD, max:pw - 60}); text(ctx, Math.round(sc.first / sc.net * 100) + '% стоимости · ' + sc.P.n, px + 36, y + 104, {s:19, w:600, c:C.mut})}
      if (mo.length) text(ctx, 'затем ' + money(mo[0].per) + ' в месяц' + (mo[0].kind === 'until' ? ' до ключей' : ''), px + 36, y + 146, {s:21, w:700, c:C.tealD, max:pw - 60});
      else if (sc.rent) text(ctx, 'аренда ' + sc.rent.pct + '% в год · ' + sc.rent.years + ' ' + plural(sc.rent.years, 'год', 'года', 'лет'), px + 36, y + 146, {s:21, w:700, c:C.tealD, max:pw - 60});
      ly = Math.max(ly, y - 46 + bh);
    }
    y = ly + 56;
    // payment schedule, step by step
    if (sc) {
      text(ctx, 'ГРАФИК ОПЛАТЫ · ' + sc.P.n.toUpperCase() + (sc.keysS ? ' · КЛЮЧИ: ' + sc.keysS.toUpperCase() : ''), M, y, {s:17, w:700, c:C.teal, ls:4, max:W - 2 * M}); y += 28;
      bar(ctx, M, y, W - 2 * M, 22, sc.rows); y += 22;
      const n = sc.rows.length, colw = (W - 2 * M) / n;
      sc.rows.forEach((r, i) => {
        const x = M + i * colw, col = SEG[i % SEG.length];
        ctx.fillStyle = col; ctx.fillRect(x, y + 18, 3, 150);
        text(ctx, String(r.pct).replace('.', ',') + '%', x + 18, y + 62, {s:40, f:SERIF, c:col === '#9C9690' ? C.mut : col});
        text(ctx, r.l, x + 18, y + 94, {s:19, w:700, c:C.ink, max:colw - 30});
        text(ctx, pmLine(r), x + 18, y + 132, {s:n > 3 ? 25 : 30, f:SERIF, c:C.tealD, max:colw - 30});
        text(ctx, r.when, x + 18, y + 162, {s:16, w:500, c:C.mut, max:colw - 30});
      });
      y += 222;
    }
    // perks
    const perks = [];
    if (sc && sc.rent) perks.push('Гарантия аренды ' + sc.rent.pct + '% в год на ' + sc.rent.years + ' ' + plural(sc.rent.years, 'год', 'года', 'лет') + ' ≈ ' + money(sc.rent.year) + ' в год');
    if (p.plans && p.plans.length > 1) perks.push('Ещё ' + (p.plans.length - 1) + ' ' + plural(p.plans.length - 1, 'вариант', 'варианта', 'вариантов') + ' оплаты — на странице «Варианты оплаты»');
    perks.forEach(t => {if (y > HH - 150) return; ctx.fillStyle = C.teal; ctx.fillRect(M, y - 20, 4, 30); text(ctx, t, M + 22, y + 2, {s:21, w:600, c:C.tealD, max:W - 2 * M - 22}); y += 46});
    if (idx === 0 && OFFER.note && y < HH - 140) {y += 10; ctx.fillStyle = C.teal; ctx.fillRect(M, y, 4, 70); wrap(ctx, OFFER.note, M + 30, y + 28, W - 2 * M - 30, 36, {s:24, f:SERIF, i:1, c:C.tealD, lines:Math.max(1, Math.floor((HH - 110 - y) / 36))})}
    if (u.sheet && im[u.sheet.replace(/\.jpg$/, '')]) {
      const [c2, x2] = canvas(); out.push(c2);
      text(x2, 'ЛИСТ ЮНИТА ' + it.no + ' ОТ ЗАСТРОЙЩИКА', M, 92, {s:17, w:700, c:C.teal, ls:4});
      contain(x2, im[u.sheet.replace(/\.jpg$/, '')], M - 30, 120, W - 2 * (M - 30), HH - 200);
    }
  });

  /* 2b. payment options + monthly calendar per project */
  projs.forEach(p => {
    const base = items.filter(i => i.pid === p.id).reduce((a, i) => a + num(i.price), 0);
    if (!base || !p.plans || !p.plans.length) return;
    const sel = pidx(p.id), units = items.filter(i => i.pid === p.id).map(i => i.no).join(', ');
    if (p.plans.length > 1) {
      const [c, ctx] = canvas(); out.push(c);
      marble(ctx, im['tex-marble-light'], 0, 0, W, 330, .35); wood(ctx, im['tex-wood'], 0, 330, W, 10);
      text(ctx, 'ВАРИАНТЫ ОПЛАТЫ · ' + p.name.toUpperCase(), M, 120, {s:17, w:700, c:C.teal, ls:4, max:W - 2 * M});
      text(ctx, 'Выберите удобный план', M, 196, {s:56, f:SERIF, c:C.tealD, max:W - 2 * M});
      text(ctx, (units.includes(',') ? 'Объекты ' : 'Объект ') + units + ' · стоимость ' + money(base) + (p.vat ? ' · НДС ' + p.vat + '% отдельно' : ''), M, 252, {s:22, w:500, c:C.mut, max:W - 2 * M});
      let y = 390; const ch = Math.min(250, (HH - 140 - y) / p.plans.length - 22);
      p.plans.forEach((P, k) => {
        const sc = schedule(p, k, base), on = k === sel, x = M, w = W - 2 * M;
        ctx.fillStyle = on ? '#FFF6F0' : '#fff'; ctx.fillRect(x, y, w, ch); ctx.strokeStyle = on ? C.teal : C.line; ctx.lineWidth = on ? 4 : 2; ctx.strokeRect(x, y, w, ch);
        text(ctx, P.n.toUpperCase(), x + 36, y + 52, {s:30, f:SERIF, c:on ? C.teal : C.tealD});
        if (on) {ctx.fillStyle = C.teal; ctx.fillRect(x + w - 210, y, 210, 44); text(ctx, 'В ЭТОМ КП', x + w - 105, y + 30, {s:16, w:700, c:'#fff', a:'center', ls:3})}
        text(ctx, P.t, x + 36, y + 90, {s:20, w:500, c:C.mut, max:w - 300});
        bar(ctx, x + 36, y + 112, w - 72, 16, sc.rows);
        const cols = [['К оплате', money(sc.net) + (sc.disc ? '' : '')], ['Сразу (1-й месяц)', money(sc.first)]];
        const mo = sc.rows.filter(r => r.cnt > 1);
        cols.push(mo.length ? ['Ежемесячно', mo.map(r => money(r.per)).join(' / ')] : ['Рассрочка', 'нет']);
        cols.push(sc.disc ? ['Скидка', '− ' + money(sc.disc)] : sc.rent ? ['Аренда', sc.rent.pct + '% × ' + sc.rent.years + ' г.'] : ['Скидка', '—']);
        const cw2 = (w - 72) / 4;
        cols.forEach(([k2, v], j) => {const cx = x + 36 + j * cw2; text(ctx, k2.toUpperCase(), cx, y + 168, {s:14, w:700, c:C.mut, ls:2}); text(ctx, v, cx, y + 208, {s:j ? 26 : 30, f:SERIF, c:j === 0 ? C.teal : C.tealD, max:cw2 - 14})});
        y += ch + 22;
      });
    }
    const sc = schedule(p, sel, base);
    if (sc.months.length > 2) {
      const [c, ctx] = canvas(); out.push(c);
      marble(ctx, im['tex-marble-dark'], 0, 0, W, 330, .35, 'rgba(24,25,27,'); wood(ctx, im['tex-wood'], 0, 330, W, 10);
      text(ctx, 'КАЛЕНДАРЬ ПЛАТЕЖЕЙ · ' + p.short.toUpperCase() + ' · ' + sc.P.n.toUpperCase(), M, 120, {s:17, w:700, c:C.aqua, ls:4, max:W - 2 * M});
      text(ctx, 'Сколько и когда платить', M, 196, {s:54, f:SERIF, c:'#fff', max:W - 2 * M});
      text(ctx, 'К оплате ' + money(sc.net) + (sc.vat ? ' + НДС ' + money(sc.vat) : '') + (sc.keysS ? ' · ключи: ' + sc.keysS : ''), M, 252, {s:22, w:500, c:'#E9D8CC', max:W - 2 * M});
      const ms = sc.months, two = ms.length > 24, per = two ? Math.ceil(ms.length / 2) : ms.length;
      const top = 400, rh = Math.min(56, Math.floor((HH - 150 - top) / per)), colW = two ? (W - 2 * M - 50) / 2 : W - 2 * M;
      const fs = rh >= 50 ? 23 : 20;
      [0, 1].slice(0, two ? 2 : 1).forEach(ci => {
        const x0 = M + ci * (colW + 50);
        text(ctx, 'МЕСЯЦ', x0, top - 22, {s:14, w:700, c:C.mut, ls:2}); text(ctx, 'ПЛАТЁЖ', x0 + colW * (two ? .58 : .74), top - 22, {s:14, w:700, c:C.mut, ls:2, a:'right'}); text(ctx, 'ОПЛАЧЕНО', x0 + colW, top - 22, {s:14, w:700, c:C.mut, ls:2, a:'right'});
        ms.slice(ci * per, ci * per + per).forEach((m, r) => {
          const yy = top + r * rh; if (r % 2 === 0) {ctx.fillStyle = C.mist; ctx.fillRect(x0 - 12, yy, colW + 24, rh)}
          const li = sc.rows.findIndex(rw => rw.l === m.l[0]); ctx.fillStyle = SEG[Math.max(0, li) % SEG.length]; ctx.fillRect(x0 - 12, yy, 5, rh);
          const mm = m.i === 0 ? 'сейчас' : MONS[m.d.getMonth()] + ' ' + m.d.getFullYear();
          text(ctx, mm, x0 + 8, yy + rh * .64, {s:fs, w:600, c:C.ink});
          if (!two) text(ctx, m.l.join(' + '), x0 + 230, yy + rh * .64, {s:fs - 3, w:500, c:C.mut, max:colW * .74 - 430});
          text(ctx, money(m.amt), x0 + colW * (two ? .58 : .74), yy + rh * .64, {s:fs + 1, f:SERIF, c:C.tealD, a:'right'});
          text(ctx, Math.round(m.cumP) + '%', x0 + colW, yy + rh * .64, {s:fs - 2, w:600, c:C.mut, a:'right'});
        });
      });
      let ly = top + per * rh + 40; let lx = M;
      sc.rows.forEach((r, i) => {if (ly > HH - 80) return; ctx.fillStyle = SEG[i % SEG.length]; ctx.fillRect(lx, ly - 14, 16, 16); lx += 26 + text(ctx, r.l, lx + 26, ly, {s:17, w:500, c:C.mut}) + 30});
    }
  });

  /* 3. one page per project */
  projs.forEach(p => {
    const [c, ctx] = canvas(); out.push(c);
    ctx.save(); poly(ctx, [[0, 0], [W, 0], [W, 400], [0, 470]]); ctx.clip(); cover(ctx, im[wide(p)], 0, 0, W, 470); ctx.restore();
    let y = 550; text(ctx, 'О ПРОЕКТЕ · ' + p.place.toUpperCase(), M, y, {s:16, w:600, c:C.teal, ls:4, max:W - 2 * M});
    y += 64; text(ctx, p.name, M, y, {s:48, f:SERIF, c:C.tealD, max:W - 2 * M});
    y += 50; y += wrap(ctx, p.about, M, y, W - 2 * M, 34, {s:21, w:400, c:C.mut, lines:7}) + 26;
    const band = HH - 430, colW = (W - 2 * M - 40) / 2, am = p.amenities.slice(0, 4), nr = Math.ceil(am.length / 2);
    const rowH = Math.min(225, (band - 40 - y) / nr), per = Math.max(1, Math.min(5, Math.floor((rowH - 78) / 30)));
    am.forEach((a, i) => {
      const x = M + (i % 2) * (colW + 40), yy = y + Math.floor(i / 2) * rowH;
      ctx.fillStyle = C.teal; ctx.fillRect(x, yy, colW, 2); text(ctx, a.g, x, yy + 44, {s:27, f:SERIF, c:C.tealD});
      a.l.slice(0, per).forEach((l, j) => text(ctx, '· ' + l, x, yy + 84 + j * 30, {s:18, w:500, c:C.mut, max:colW}));
    });
    y = band;
    ctx.fillStyle = C.tealD; ctx.fillRect(0, y, W, HH - y); marble(ctx, im['tex-marble-dark'], 0, y, W, HH - y, .4, 'rgba(24,25,27,'); wood(ctx, im['tex-wood'], 0, y, W, 10);
    if (p.location.length) {
      text(ctx, 'ЛОКАЦИЯ · ВРЕМЯ В ПУТИ', M, y + 70, {s:16, w:600, c:C.aqua, ls:4});
      p.location.slice(0, 6).forEach(([n, m], i) => {const x = M + (i % 3) * 360, yy = y + 150 + Math.floor(i / 3) * 112; text(ctx, mins(m), x, yy, {s:40, f:SERIF, c:'#fff'}); text(ctx, n, x, yy + 36, {s:18, w:500, c:'#E9D8CC', max:330})});
    } else {
      text(ctx, 'ЛОКАЦИЯ · ЧТО РЯДОМ', M, y + 70, {s:16, w:600, c:C.aqua, ls:4});
      (p.near || []).slice(0, 4).forEach((n, i) => {const yy = y + 130 + i * 52; ctx.fillStyle = C.aqua; ctx.fillRect(M, yy - 8, 26, 2); text(ctx, n, M + 46, yy, {s:21, w:500, c:'#fff', max:W - 2 * M - 46})});
    }
  });

  /* 4. contact */
  {
    const [c, ctx] = canvas(); out.push(c);
    cover(ctx, im[projs.length === 1 && projs[0] ? projs[0].hero : 'sel-hero'], 0, 0, W, HH);
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, 'rgba(24,25,27,.35)'); g.addColorStop(.55, 'rgba(24,25,27,.88)'); g.addColorStop(1, 'rgba(24,25,27,.97)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    brand(ctx, M, 150, true, 1.25);
    let y = 1000; text(ctx, 'ВАШ АГЕНТ', M, y, {s:17, w:600, c:C.aqua, ls:5});
    text(ctx, AGENT.fn + ' ' + AGENT.ln, M, y + 86, {s:72, f:SERIF, c:'#fff', max:W - 2 * M});
    text(ctx, AGENT.agency || '', M, y + 140, {s:28, f:SERIF, i:1, c:'#F3E1D4', max:W - 2 * M});
    y += 220; [['WhatsApp', AGENT.phone], ['Email', AGENT.email], ['Город', AGENT.city]].filter(r => r[1]).forEach(([k, v], i) => {text(ctx, k.toUpperCase(), M, y + i * 64, {s:15, w:600, c:C.aqua, ls:3}); text(ctx, v, M + 200, y + i * 64, {s:26, w:500, c:'#fff'})});
    const ph = String(AGENT.phone || '').replace(/\D/g, '');
    if (ph) {const bx = M, by = y + 220, bw = 460, bh = 86; ctx.fillStyle = C.wa; ctx.fillRect(bx, by, bw, bh); text(ctx, 'НАПИСАТЬ В WHATSAPP', bx + bw / 2, by + 54, {s:21, w:700, c:'#fff', a:'center', ls:3}); links.push({pg:out.length - 1, x:bx, y:by, w:bw, h:bh, url:'https://wa.me/' + ph})}
    wrap(ctx, 'Предложение носит информационный характер. Цены, наличие и условия оплаты подтверждает застройщик Dashad Group на дату сделки. Изображения могут быть визуализациями.', M, HH - 90, W - 2 * M, 26, {s:16, c:'rgba(255,255,255,.6)'});
  }

  out.forEach((cv, i) => {if (i === 0 || i === out.length - 1) return; const ctx = cv.getContext('2d'); const onDark = ctx.getImageData(W - M, HH - 40, 1, 1).data[0] < 90, col = onDark ? '#E9D8CC' : C.mut; text(ctx, (i + 1) + ' / ' + out.length, W - M, HH - 34, {a:'right', s:15, w:600, c:col}); text(ctx, 'Dashad Group · КП · ' + dateS + (OFFER.client ? ' · ' + OFFER.client : ''), M, HH - 34, {s:15, w:500, c:col, max:800})});
  return {canvases:out, links};
}

/* PDF writer: one JPEG per page + link annotations */
function b64bytes(d){const s = atob(d.split(',')[1]); const a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a}
function pdf(canvases, links = []){
  const PW = 595.28, PH = 841.89, enc = new TextEncoder(), parts = [], offs = []; let len = 0;
  const push = x => {const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length};
  const esc = s => s.replace(/[\\()]/g, m => '\\' + m).replace(/[^\x20-\x7e]/g, c => encodeURIComponent(c));
  push('%PDF-1.4\n'); push(new Uint8Array([37, 226, 227, 207, 211, 10]));
  let id = 3; const pageIds = [], objs = [];
  canvases.forEach((cv, i) => {const pid = id++, iid = id++, cid = id++; pageIds.push(pid); objs.push({pid, iid, cid, cv, lk:links.filter(x => x.pg === i).map(x => ({x, aid:id++}))})});
  const obj = (n, body) => {offs[n] = len; push(n + ' 0 obj\n'); body(); push('\nendobj\n')};
  obj(1, () => push('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => push('<< /Type /Pages /Kids [' + pageIds.map(x => x + ' 0 R').join(' ') + '] /Count ' + canvases.length + ' >>'));
  const sx = PW / W, sy = PH / HH;
  objs.forEach(({pid, iid, cid, cv, lk}) => {
    obj(pid, () => push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /XObject << /Im0 ' + iid + ' 0 R >> >> /Contents ' + cid + ' 0 R' + (lk.length ? ' /Annots [' + lk.map(a => a.aid + ' 0 R').join(' ') + ']' : '') + ' >>'));
    const jpg = b64bytes(cv.toDataURL('image/jpeg', .84));
    obj(iid, () => {push('<< /Type /XObject /Subtype /Image /Width ' + cv.width + ' /Height ' + cv.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>\nstream\n'); push(jpg); push('\nendstream')});
    const cs = 'q ' + PW + ' 0 0 ' + PH + ' 0 0 cm /Im0 Do Q';
    obj(cid, () => push('<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream'));
    lk.forEach(({x, aid}) => {const r = [x.x * sx, PH - (x.y + x.h) * sy, (x.x + x.w) * sx, PH - x.y * sy].map(v => v.toFixed(2)).join(' '); obj(aid, () => push('<< /Type /Annot /Subtype /Link /Rect [' + r + '] /Border [0 0 0] /A << /S /URI /URI (' + esc(x.url) + ') >> >>'))});
  });
  const xref = len; let xr = 'xref\n0 ' + id + '\n0000000000 65535 f \n';
  for (let i = 1; i < id; i++) xr += String(offs[i] || 0).padStart(10, '0') + ' 00000 n \n';
  push(xr + 'trailer\n<< /Size ' + id + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF');
  return new Blob(parts, {type:'application/pdf'});
}
window.KIPDF = {pages, pdf, schedule};
}
