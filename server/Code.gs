/** @OnlyCurrentDoc */
/* Future Leaders: ball, reyting, admin panel va /start javobi. Bu kod Google Jadvalga ulanadi.
   TOKEN bu yerga YOZILMAYDI: Project Settings > Script Properties > TOKEN
   ADMIN: shu yerning o'zida, admin(lar)ning Telegram ID raqami (vergul bilan bir nechta) */
var ZONE = 'Asia/Tashkent', APP = 'https://ulugbek578.github.io/English-kino/';
var HEAD = ['ID', 'Ism', 'Familiya', 'Sinf', 'Jami', 'Kun', 'Kunlik', 'Hafta', 'Haftalik', 'Oy', 'Oylik', 'Yil', 'Yillik', 'Oxirgi kirish', 'Holat', 'Mashq kuni', 'Mashq soni', 'Admin', 'Yashirin', 'Telefon', 'Kecha kuni', 'Kechagi ball', 'Ro\'yxat kuni'];
var SALOM = 'Assalomu alaykum, {ism}! 👋\n\n🎓 Future Leaders botiga xush kelibsiz!\nBu yerda ingliz tilini zerikmasdan o\'rganasiz:\n\n🎬 Kino va seriallar\n🎵 50 ta qo\'shiq, lug\'ati bilan\n🎧 Podkast va TED\n📖 30 kunlik o\'qish kursi\n📚 O\'yinli grammatika darslari\n🏆 Ball yig\'ing va reytingda birinchi bo\'ling!\n\n👨‍🏫 Ustoz: Raxmatov Ulug\'bek, 68-maktab ingliz tili fani o\'qituvchisi\n\nBoshlash uchun pastdagi tugmani bosing 👇';

function props_() { return PropertiesService.getScriptProperties(); }
function doGet() {
  return ContentService.createTextOutput(props_().getProperty('TOKEN') ? 'Reyting ishlayapti. TOKEN bor.' : 'Reyting ishlayapti, lekin TOKEN hali yozilmagan.');
}

function doPost(e) {
  if (e.parameter && e.parameter.h) { try { bot_(e); } catch (x) {} return HtmlService.createHtmlOutput('ok'); }
  var out;
  try {
    var q = JSON.parse(e.postData.contents), id = check_(q.init);
    out = !id ? { err: 'auth' } : handle_(id, q);
  } catch (x) { out = { err: 'xato' }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- Telegram bot ---------- */
function req_(m, o) {
  return { url: 'https://api.telegram.org/bot' + props_().getProperty('TOKEN').trim() + '/' + m, method: 'post', contentType: 'application/json', payload: JSON.stringify(o), muteHttpExceptions: true };
}
function tg_(m, o) { var r = req_(m, o), u = r.url; delete r.url; return JSON.parse(UrlFetchApp.fetch(u, r).getContentText()); }
function msg_(id, t) { return { chat_id: id, text: t, reply_markup: { inline_keyboard: [[{ text: '🚀 Darsni boshlash', web_app: { url: APP } }]] } }; }
function salom_(ism) { return (props_().getProperty('SALOM') || SALOM).split('{ism}').join(ism || 'do\'stim'); }
function bot_(e) {
  if (e.parameter.h !== props_().getProperty('HOOK')) return;
  var u = JSON.parse(e.postData.contents), m = u.message, c = CacheService.getScriptCache(), k = 'u' + u.update_id;
  if (c.get(k)) return; c.put(k, '1', 3600);
  if (!m || !m.chat || m.chat.type !== 'private') return;
  tg_('sendMessage', msg_(m.chat.id, /^\/start/.test(m.text || '') ? salom_(m.from.first_name) : 'Darslar, qo\'shiqlar va o\'yinlar ilovaning ichida. Pastdagi tugmani bosing 👇'));
}

/* So'rov haqiqatan Telegramdan kelganini tekshiradi */
function check_(init) {
  var token = PropertiesService.getScriptProperties().getProperty('TOKEN');
  if (!token || !init || init.length > 4000) return 0;
  var p = {}, hash = '';
  String(init).split('&').forEach(function (s) {
    var i = s.indexOf('='), k = decodeURIComponent(s.slice(0, i)), v = decodeURIComponent(s.slice(i + 1).replace(/\+/g, ' '));
    if (k === 'hash') hash = v; else p[k] = v;
  });
  var text = Object.keys(p).sort().map(function (k) { return k + '=' + p[k]; }).join('\n');
  var key = Utilities.computeHmacSha256Signature(token.trim(), 'WebAppData');
  var sig = Utilities.computeHmacSha256Signature(Utilities.newBlob(text).getBytes(), key)
    .map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
  if (sig !== hash) return 0;
  if (Date.now() / 1000 - Number(p.auth_date) > 2 * 86400) return 0;
  return Number(JSON.parse(p.user).id) || 0;
}

function keys_(d) {
  var f = function (x, m) { return Utilities.formatDate(x, ZONE, m); };
  var wd = Number(f(d, 'u'));
  return { d: 'D' + f(d, 'yyyyMMdd'), w: 'W' + f(new Date(d.getTime() - (wd - 1) * 86400000), 'yyyyMMdd'), m: 'M' + f(d, 'yyyyMM'), y: 'Y' + f(d, 'yyyy') };
}

/* Ballar shu yerda belgilanadi */
function points_(k, v) {
  v = Number(v) || 0;
  if (/^g\d{1,2}\.[0-5]$/.test(k)) return Math.min(3, v) * 5;            // grammatika: har yulduz 5
  if (/^r([1-9]|1\d|2[0-4])$/.test(k)) return ((v & 1) ? 15 : 0) + ((v & 2) ? 15 : 0); // o'qish 15 + savollar 15
  if (/^s[\w-]{11}$/.test(k)) return v ? 20 : 0;                         // qo'shiq testi
  if (/^v[\w-]{11}$/.test(k)) return v ? 10 : 0;                         // kino, podkast, TED: lug'at testi
  if (/^l.{2,40}$/.test(k)) return v ? 10 : 0;                           // qisqa test
  return 0;
}

function sheet_() {
  var b = SpreadsheetApp.getActiveSpreadsheet(), s = b.getSheetByName('Reyting');
  if (!s) { s = b.insertSheet('Reyting'); s.appendRow(HEAD); s.setFrozenRows(1); }
  return s;
}
function find_(s, id) {
  var n = s.getLastRow(); if (n < 2) return 0;
  var a = s.getRange(2, 1, n - 1, 1).getValues();
  for (var i = 0; i < a.length; i++) if (Number(a[i][0]) === id) return i + 2;
  return 0;
}
function name_(s) {
  s = String(s || '').replace(/[^A-Za-zА-Яа-яЁёЎўҚқҒғҲҳʻʼ‘’'` -]/g, '').replace(/\s+/g, ' ').trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}
function class_(s) {
  s = String(s || '').toUpperCase().replace(/\s/g, '');
  if (s === 'BOSHQA') return 'Boshqa';
  var c = s.match(/^(1[01]|[1-9])-?([A-ZА-Я])?$/);
  return c ? c[1] + (c[2] ? '-' + c[2] : '-sinf') : '';
}
function tel_(s) {
  s = String(s || '').replace(/\D/g, ''); if (s.length === 9) s = '998' + s;
  var m = s.match(/^998(\d\d)(\d{3})(\d\d)(\d\d)$/);
  return m ? '998-' + m.slice(1).join('-') : '';
}
var AT = { d: 5, w: 7, m: 9, y: 11 };
function pt_(r, p, K) { return r[AT[p]] === K[p] ? Number(r[AT[p] + 1]) : 0; }
function yes_(v) { return /^(ha|xa|1|true)$/i.test(String(v).trim()); }
function admins_() { return String(props_().getProperty('ADMIN') || '').split(/\D+/).filter(Boolean).map(Number); }
function adm_(r) { return yes_(r[17]) || admins_().indexOf(Number(r[0])) >= 0 ? 1 : 0; }
function me_(r, K) {
  var o = { ism: r[1], fam: r[2], sinf: r[3], tel: String(r[19] || ''), jami: Number(r[4]), adm: adm_(r) };
  ['d', 'w', 'm', 'y'].forEach(function (p) { o[p] = pt_(r, p, K); });
  return o;
}
function all_(s) { var n = s.getLastRow(); return n < 2 ? [] : s.getRange(2, 1, n - 1, HEAD.length).getValues(); }

function handle_(id, q) {
  var K = keys_(new Date());
  if (q.act === 'top') return top_(id, q.p, K);
  if (/^a_/.test(q.act)) return admin_(id, q, K);
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { err: 'band' };
  try {
    var s = sheet_(), row = find_(s, id), r;
    if (q.act === 'reg') {
      var nm = name_(q.ism).slice(0, 20), fam = name_(q.fam).slice(0, 24), cls = class_(q.sinf), tel = tel_(q.tel);
      if (nm.length < 2 || fam.length < 2 || !cls) return { err: 'ism' };
      if (!tel) return { err: 'tel' };
      if (row) s.getRange(row, 2, 1, 3).setValues([[nm, fam, cls]]);
      if (row) s.getRange(row, 20, 1, 1).setValues([[tel]]);
      else { s.appendRow([id, nm, fam, cls, 0, K.d, 0, K.w, 0, K.m, 0, K.y, 0, new Date(), '{}', K.d, 0, '', '', tel, '', 0, K.d]); row = s.getLastRow(); }
      SpreadsheetApp.flush();
      return { me: me_(s.getRange(row, 1, 1, HEAD.length).getValues()[0], K) };
    }
    if (!row) return { err: 'reg' };
    r = s.getRange(row, 1, 1, HEAD.length).getValues()[0];
    if (q.act === 'add') {
      var st = JSON.parse(r[14] || '{}'), got = 0, it = q.it || {};
      Object.keys(it).slice(0, 300).forEach(function (k) {
        var was = points_(k, st[k]), now = points_(k, it[k]);
        if (now > was) { got += now - was; st[k] = Number(it[k]); }
      });
      if (r[15] !== K.d) { r[15] = K.d; r[16] = 0; }
      var n = Math.max(0, Math.min(10 - Number(r[16]), Math.floor(Number(q.n) || 0))); // har mashq +3, kuniga 10 tagacha
      r[16] = Number(r[16]) + n; got += n * 3;
      if (r[5] !== K.d) s.getRange(row, 21, 1, 2).setValues([[r[5], Number(r[6])]]); // kechagi natija hisobot uchun saqlanadi
      ['d', 'w', 'm', 'y'].forEach(function (p) { r[AT[p] + 1] = pt_(r, p, K) + got; r[AT[p]] = K[p]; });
      r[4] = Number(r[4]) + got; r[13] = new Date(); r[14] = JSON.stringify(st);
      s.getRange(row, 1, 1, 17).setValues([r.slice(0, 17)]);
      return { me: me_(r, K), got: got };
    }
    return { me: me_(r, K) };
  } finally { lock.releaseLock(); }
}

function top_(id, p, K) {
  p = AT[p] ? p : 'w';
  var a = all_(sheet_()).filter(function (r) { return Number(r[0]) && !adm_(r) && !yes_(r[18]) && pt_(r, p, K) > 0; });
  a.sort(function (x, y) { return pt_(y, p, K) - pt_(x, p, K); });
  var place = 0, mine = null, list = [];
  a.forEach(function (r, i) {
    var b = pt_(r, p, K), me = Number(r[0]) === id;
    place = i && pt_(a[i - 1], p, K) === b ? place : i + 1;
    if (me) mine = place;
    if (i < 50) list.push([place, r[1] + ' ' + String(r[2]).charAt(0) + '.', r[3], b, me ? 1 : 0]); // hammaga: ism va bosh harf
  });
  return { p: p, list: list, mine: mine, n: a.length };
}

/* ---------- Admin panel ---------- */
function admin_(id, q, K) {
  var s = sheet_(), row = find_(s, id);
  if (!row || !adm_(s.getRange(row, 1, 1, HEAD.length).getValues()[0])) return { err: 'admin' };
  if (q.act === 'a_list') {
    return { salom: props_().getProperty('SALOM') || SALOM, hook: !!props_().getProperty('HOOK'), rep: rep_(), list: all_(s).filter(function (r) { return Number(r[0]); }).map(function (r) {
      var t = new Date(r[13]).getTime();
      return { id: Number(r[0]), ism: r[1], fam: r[2], sinf: r[3], tel: String(r[19] || ''), jami: Number(r[4]), d: pt_(r, 'd', K), w: pt_(r, 'w', K), t: t || 0, adm: adm_(r), hid: yes_(r[18]) ? 1 : 0 };
    }) };
  }
  if (q.act === 'a_hook') {
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(q.url)) return { err: 'url' };
    var h = Utilities.getUuid().replace(/-/g, ''); props_().setProperty('HOOK', h);
    var a = tg_('setWebhook', { url: q.url + '?h=' + h, allowed_updates: ['message'], drop_pending_updates: true });
    return a.ok ? { ok: 1 } : { err: 'token' };
  }
  if (q.act === 'a_salom') { props_().setProperty('SALOM', String(q.t || '').trim().slice(0, 3000) || SALOM); return { ok: 1 }; }
  if (q.act === 'a_rep') {
    var am = Math.min(12, Math.max(5, Number(q.am) || 8)), pm = Math.min(23, Math.max(13, Number(q.pm) || 20));
    ScriptApp.getProjectTriggers().forEach(function (t) { if (/^(ertalabki|kechki)Hisobot$/.test(t.getHandlerFunction())) ScriptApp.deleteTrigger(t); });
    if (q.on) [['ertalabkiHisobot', am], ['kechkiHisobot', pm]].forEach(function (x) { ScriptApp.newTrigger(x[0]).timeBased().everyDays(1).atHour(x[1]).nearMinute(5).inTimezone(ZONE).create(); });
    props_().setProperty('HISOBOT', JSON.stringify({ on: q.on ? 1 : 0, am: am, pm: pm }));
    return { ok: 1 };
  }
  if (q.act === 'a_repnow') return tg_('sendMessage', { chat_id: id, text: report_(q.pm ? 1 : 0, new Date()) }).ok ? { ok: 1 } : { err: 'token' };
  if (q.act === 'a_test') return tg_('sendMessage', msg_(id, salom_(s.getRange(row, 2, 1, 1).getValues()[0][0]))).ok ? { ok: 1 } : { err: 'token' };
  if (q.act === 'a_send') {
    var t = String(q.t || '').trim().slice(0, 3000), sent = 0, L = all_(s).filter(function (r) { return Number(r[0]) && (!q.sinf || r[3] === q.sinf); });
    if (!t) return { err: 'bosh' };
    for (var i = 0; i < L.length; i += 25) {
      if (i) Utilities.sleep(1100);
      UrlFetchApp.fetchAll(L.slice(i, i + 25).map(function (r) { return req_('sendMessage', msg_(Number(r[0]), t)); })).forEach(function (x) { if (x.getResponseCode() === 200) sent++; });
    }
    return { ok: 1, sent: sent, all: L.length };
  }
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { err: 'band' };
  try {
    var o = find_(s, Number(q.id)); if (!o) return { err: 'yoq' };
    if (q.act === 'a_edit') {
      var nm = name_(q.ism).slice(0, 20), fam = name_(q.fam).slice(0, 24), c = class_(q.sinf);
      if (nm.length < 2 || fam.length < 2 || !c) return { err: 'ism' };
      s.getRange(o, 2, 1, 3).setValues([[nm, fam, c]]); s.getRange(o, 19, 1, 1).setValues([[q.hid ? 'ha' : '']]);
      return { ok: 1 };
    }
    if (q.act === 'a_del') { if (o === row) return { err: 'ozi' }; s.deleteRow(o); return { ok: 1 }; }
    return { err: 'act' };
  } finally { lock.releaseLock(); }
}

/* ---------- Kunlik hisobot (vaqtni admin panelda tanlaysiz) ---------- */
function rep_() { return JSON.parse(props_().getProperty('HISOBOT') || '{"on":0,"am":8,"pm":20}'); }
function ertalabkiHisobot() { sendRep_(0); }
function kechkiHisobot() { sendRep_(1); }
function sendRep_(pm) {
  var t = report_(pm, new Date()), ids = {};
  admins_().forEach(function (i) { ids[i] = 1; });
  all_(sheet_()).forEach(function (r) { if (yes_(r[17])) ids[r[0]] = 1; });
  Object.keys(ids).forEach(function (i) { tg_('sendMessage', { chat_id: Number(i), text: t }); });
}
function report_(pm, now) {
  var d = pm ? now : new Date(now.getTime() - 86400000), K = keys_(d), T = keys_(now);
  var a = all_(sheet_()).filter(function (r) { return Number(r[0]) && !adm_(r); }).map(function (r) {
    var b = r[5] === K.d ? Number(r[6]) : r[20] === K.d ? Number(r[21]) : 0;
    return { n: r[1] + ' ' + r[2] + ' (' + r[3] + ')', b: b, w: pt_(r, 'w', T), yangi: r[22] === K.d };
  });
  var on = a.filter(function (x) { return x.b > 0; }).sort(function (x, y) { return y.b - x.b; }), off = a.filter(function (x) { return !x.b; });
  var sum = on.reduce(function (s, x) { return s + x.b; }, 0), nw = a.filter(function (x) { return x.yangi; }), wk = a.filter(function (x) { return x.w; }).sort(function (x, y) { return y.w - x.w; });
  var top = function (L, k) { return L.slice(0, 3).map(function (x, i) { return ['🥇', '🥈', '🥉'][i] + ' ' + x.n + ': ' + x[k] + ' ball'; }).join('\n'); };
  var t = (pm ? '🌙 Kechki hisobot, ' : '☀️ Ertalabki hisobot, kechagi kun: ') + Utilities.formatDate(d, ZONE, 'dd.MM.yyyy');
  t += '\n\n👥 Ro\'yxatda: ' + a.length + '\n✅ Ishlagan: ' + on.length + '\n😴 Ishlamagan: ' + off.length + '\n⭐ Yig\'ilgan ball: ' + sum + '\n🆕 Yangi o\'quvchi: ' + nw.length;
  if (on.length) t += '\n\n🏆 ' + (pm ? 'Bugungi' : 'Kechagi') + ' eng faollar\n' + top(on, 'b');
  if (pm && wk.length) t += '\n\n📅 Hafta yetakchilari\n' + top(wk, 'w');
  if (pm && off.length) t += '\n\nBugun ishlamaganlar:\n' + off.slice(0, 20).map(function (x) { return '• ' + x.n; }).join('\n') + (off.length > 20 ? '\n… yana ' + (off.length - 20) + ' ta' : '');
  if (!a.length) t += '\n\nHali hech kim ro\'yxatdan o\'tmagan.';
  return t;
}
