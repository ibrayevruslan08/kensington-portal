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
  const depFor = p => OFFER.dep !== '' && OFFER.dep != null ? num(OFFER.dep) : p.plan.dep;
  const mFor = p => Math.max(0, Math.round(OFFER.months !== '' && OFFER.months != null ? num(OFFER.months) : p.plan.months));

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
  items.forEach((it, idx) => {
    const u = it.u, p = it.p, [c, ctx] = canvas(); out.push(c);
    ctx.save(); poly(ctx, [[0, 0], [W, 0], [W, 640], [0, 720]]); ctx.clip(); {const ph = im[u.img]; if (ph && ph.width / ph.height < 1.1) {ctx.fillStyle = C.mist; ctx.fillRect(0, 0, W, 720); contain(ctx, ph, 0, 30, W, 600)} else cover(ctx, ph, 0, 0, W, 720)} ctx.restore();
    ctx.fillStyle = C.teal; ctx.fillRect(M, 640, 560, 70); text(ctx, 'ОБЪЕКТ ' + (idx + 1) + ' ИЗ ' + items.length + ' · ' + p.short.toUpperCase(), M + 28, 685, {s:17, w:600, c:'#fff', ls:4, max:510});
    let y = 800; const h = wrap(ctx, u.name || it.name, M, y, W - 2 * M, 62, {s:50, f:SERIF, c:C.tealD, lines:2}); y += h - 20;
    text(ctx, p.place, M, y + 20, {s:20, w:500, c:C.mut}); y += 50;
    const ar = num(it.area) || u.total || u.int;
    const specs = [['Юнит', it.no], ['Тип', CATN[u.cat] || '—'], ['Площадь', ar ? sq(ar) : 'уточняется'], u.block ? ['Блок', /^[A-Z]$/.test(u.block) ? u.block : u.block.replace('Блок ', '').replace('Участок ', '')] : null, u.floor ? ['Этаж', u.floor] : null].filter(Boolean);
    if (specs[3] && /Участок/.test(u.block)) specs[3][0] = 'Участок';
    const cw = (W - 2 * M) / specs.length;
    ctx.fillStyle = C.line; ctx.fillRect(M, y, W - 2 * M, 1); ctx.fillRect(M, y + 120, W - 2 * M, 1);
    specs.forEach(([k, v], i) => {const x = M + i * cw; if (i) {ctx.fillStyle = C.line; ctx.fillRect(x, y + 22, 1, 76)} text(ctx, k.toUpperCase(), x + (i ? 24 : 0), y + 48, {s:15, w:600, c:C.mut, ls:3}); text(ctx, v, x + (i ? 24 : 0), y + 92, {s:28, f:SERIF, c:C.ink, max:cw - 34})});
    y += 120;
    const parts = [['Внутри', u.int], ['Терраса', u.ext], ['Крыша', u.roof], ['Бассейн', u.pool], ['Участок', u.plot]].filter(x => x[1]);
    if (parts.length > 1) {let x = M; parts.forEach(([k, v]) => {x += text(ctx, k + ' ', x, y + 42, {s:18, w:500, c:C.mut}); x += text(ctx, sq(v), x, y + 42, {s:18, w:700, c:C.ink}) + 34}); y += 64} else y += 20;
    y += 50;
    const pr = num(it.price), full = num(it.full);
    text(ctx, 'СТОИМОСТЬ', M, y, {s:16, w:600, c:C.teal, ls:4}); text(ctx, pr ? money(pr) : 'По запросу', M, y + 70, {s:64, f:SERIF, c:C.teal, max:500});
    if (full > pr && pr) {const w = text(ctx, money(full), M, y + 116, {s:26, f:SERIF, c:C.mut}); ctx.fillStyle = C.mut; ctx.fillRect(M, y + 107, w, 2); text(ctx, 'скидка ' + money(full - pr), M + w + 18, y + 114, {s:18, w:600, c:C.teal})}
    // payment example
    const dp = depFor(p), m = mFor(p), fee = p.plan.fee || 0;
    const px = 650, pw = W - M - px, rows = [];
    if (pr) {const dv = pr * dp / 100, rest = pr - dv; if (fee) rows.push(['Бронь', money(fee)]); rows.push(['Первый взнос ' + dp + '%', money(dv)]); rows.push(['Остаток', money(rest)]); if (m) rows.push(['Ежемесячно × ' + m, money(rest / m)])}
    else rows.push(['Первый взнос', dp + '%'], ['Рассрочка', m ? m + ' мес.' : 'по договорённости']);
    ctx.fillStyle = C.mist; ctx.fillRect(px, y - 40, pw, 70 + rows.length * 58); marble(ctx, im['tex-marble-light'], px, y - 40, pw, 70 + rows.length * 58, .45); wood(ctx, im['tex-wood'], px, y - 40, 6, 70 + rows.length * 58);
    text(ctx, 'ПРИМЕР ОПЛАТЫ', px + 34, y + 4, {s:15, w:600, c:C.teal, ls:4});
    rows.forEach(([k, v], i) => {const yy = y + 62 + i * 58; text(ctx, k, px + 34, yy, {s:20, w:500, c:C.mut}); text(ctx, v, px + pw - 34, yy, {s:25, f:SERIF, a:'right', c:C.ink}); if (i < rows.length - 1) {ctx.fillStyle = C.line; ctx.fillRect(px + 34, yy + 20, pw - 68, 1)}});
    y += Math.max(170, 40 + rows.length * 58) + 40;
    text(ctx, 'УСЛОВИЯ ОПЛАТЫ', M, y, {s:16, w:600, c:C.teal, ls:4}); y += 44;
    y += wrap(ctx, p.plan.text, M, y, W - 2 * M, 34, {s:21, w:500, c:C.ink, lines:3}) + 24;
    if (u.tour && y < HH - 200) {const bw = 420, bh = 76, by = y; ctx.fillStyle = C.teal; ctx.fillRect(M, by, bw, bh); text(ctx, 'ОТКРЫТЬ ТУР 360°', M + bw / 2, by + 48, {s:20, w:700, c:'#fff', a:'center', ls:3}); links.push({pg:out.length - 1, x:M, y:by, w:bw, h:bh, url:u.tour}); y += bh + 40}
    if (idx === 0 && OFFER.note && y < HH - 140) {ctx.fillStyle = C.teal; ctx.fillRect(M, y, 4, 70); wrap(ctx, OFFER.note, M + 30, y + 28, W - 2 * M - 30, 34, {s:22, f:SERIF, i:1, c:C.tealD, lines:Math.max(1, Math.floor((HH - 110 - y) / 34))})}
    if (u.sheet && im[u.sheet.replace(/\.jpg$/, '')]) {
      const [c2, x2] = canvas(); out.push(c2);
      text(x2, 'ЛИСТ ЮНИТА ' + it.no + ' ОТ ЗАСТРОЙЩИКА', M, 92, {s:16, w:600, c:C.teal, ls:4});
      contain(x2, im[u.sheet.replace(/\.jpg$/, '')], M - 30, 120, W - 2 * (M - 30), HH - 200);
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
window.KIPDF = {pages, pdf};
}
