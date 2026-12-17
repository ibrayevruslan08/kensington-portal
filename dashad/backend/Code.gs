/**
 * Dashad Group agent portal backend: Google Apps Script bound to a Google Sheet.
 * Sheets "Agents" and "Offers" are created on first run. Script property ADMIN_KEY protects the admin list.
 */
const AGENT_COLS = ['id', 'created', 'fn', 'ln', 'agency', 'city', 'email', 'phone', 'updated'];
const OFFER_COLS = ['id', 'agentId', 'agent', 'client', 'phone', 'objects', 'total', 'status', 'created', 'updated', 'json'];

function sheet_(name, cols) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(cols); sh.setFrozenRows(1); sh.getRange(1, 1, 1, cols.length).setFontWeight('bold').setBackground('#1B6E80').setFontColor('#ffffff'); }
  return sh;
}
function rows_(sh, cols) {
  const v = sh.getDataRange().getValues(); v.shift();
  return v.map((r, i) => { const o = { _row: i + 2 }; cols.forEach((c, j) => o[c] = r[j]); return o; });
}
const norm_ = p => String(p || '').replace(/\D/g, '');
const out_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
function offersOf_(agentId) {
  return rows_(sheet_('Offers', OFFER_COLS), OFFER_COLS).filter(o => o.agentId === agentId).map(o => { try { return JSON.parse(o.json); } catch (e) { return null; } }).filter(Boolean);
}
function agentOut_(a) { const o = {}; AGENT_COLS.forEach(c => o[c] = a[c] instanceof Date ? a[c].toISOString() : String(a[c] ?? '')); return o; }

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const ag = sheet_('Agents', AGENT_COLS), list = rows_(ag, AGENT_COLS);
    if (b.action === 'register') {
      const a = b.agent || {}; if (norm_(a.phone).length < 8) return out_({ ok: false, error: 'phone' });
      let ex = list.find(x => x.id === a.id) || list.find(x => norm_(x.phone) === norm_(a.phone));
      const rec = Object.assign({}, ex || {}, a, { id: ex ? ex.id : a.id, created: ex ? ex.created : (a.created || new Date().toISOString()), updated: new Date().toISOString(), phone: "'" + String(a.phone).replace(/^'/, '') });
      const row = AGENT_COLS.map(c => rec[c] ?? '');
      if (ex) ag.getRange(ex._row, 1, 1, row.length).setValues([row]); else ag.appendRow(row);
      return out_({ ok: true, agent: agentOut_(Object.assign(rec, { phone: a.phone })), offers: offersOf_(rec.id) });
    }
    if (b.action === 'login') {
      const a = list.find(x => norm_(x.phone) === norm_(b.phone));
      return a ? out_({ ok: true, agent: agentOut_(a), offers: offersOf_(a.id) }) : out_({ ok: false, error: 'not_found' });
    }
    if (b.action === 'offer') {
      const a = list.find(x => x.id === b.agentId); if (!a) return out_({ ok: false, error: 'agent' });
      const o = b.offer || {}, sh = sheet_('Offers', OFFER_COLS), ex = rows_(sh, OFFER_COLS).find(x => x.id === o.id);
      const tot = (o.items || []).reduce((s, i) => s + (parseFloat(String(i.price).replace(/[^\d.]/g, '')) || 0), 0);
      const row = [o.id, a.id, a.fn + ' ' + a.ln + ' (' + a.agency + ')', o.client || '', o.phone ? "'" + o.phone : '', (o.items || []).map(i => i.type + (i.unit ? ' ' + i.unit : '')).join(', '), tot, o.status || 'draft', o.created || '', o.updated || '', JSON.stringify(o)];
      if (ex) sh.getRange(ex._row, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
      return out_({ ok: true });
    }
    if (b.action === 'deleteOffer') {
      const sh = sheet_('Offers', OFFER_COLS), ex = rows_(sh, OFFER_COLS).find(x => x.id === b.id && x.agentId === b.agentId);
      if (ex) sh.deleteRow(ex._row);
      return out_({ ok: true });
    }
    if (b.action === 'admin') {
      const key = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
      if (!key || b.key !== key) return out_({ ok: false, error: 'key' });
      const offers = rows_(sheet_('Offers', OFFER_COLS), OFFER_COLS).map(o => ({ id: o.id, agentId: o.agentId, client: o.client, total: o.total, status: o.status, updated: String(o.updated) }));
      return out_({ ok: true, agents: list.map(agentOut_), offers: offers });
    }
    return out_({ ok: false, error: 'action' });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally { lock.releaseLock(); }
}
function doGet() { return out_({ ok: true, service: 'Dashad Group agent portal' }); }
function setup() { sheet_('Agents', AGENT_COLS); sheet_('Offers', OFFER_COLS); }
