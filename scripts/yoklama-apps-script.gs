/**
 * Genç Kızılay ÇOMÜ · QR'lı yoklama
 * "Claude ile Tanışma | Kayıtlar" tablosunda Uzantılar → Apps Script içine yapıştırılır.
 * Yalnızca bu tabloya erişir; Drive'daki başka hiçbir dosyayı görmez.
 * @OnlyCurrentDoc
 */

var SURE_DK = 30;      // yoklama bu kadar dakika açık kalır
var DENEME_SINIRI = 5; // bir numara için yanlış kod hakkı
var SAYFA = 'Yoklama';

// ---------- Tablodaki menü ----------
function onOpen() {
  SpreadsheetApp.getUi().createMenu('✅ Yoklama')
    .addItem('Yoklamayı aç (yeni kod)', 'yoklamaAc')
    .addItem('Süreyi 15 dakika uzat', 'yoklamaUzat')
    .addItem('Durum ve kod', 'yoklamaDurum')
    .addSeparator()
    .addItem('Yoklamayı kapat', 'yoklamaKapat')
    .addToUi();
}

function ozellikler() { return PropertiesService.getScriptProperties(); }
function acikMi() { return Date.now() < Number(ozellikler().getProperty('BITIS') || 0); }
function saat(ms) { return Utilities.formatDate(new Date(ms), Session.getScriptTimeZone(), 'HH:mm'); }

function yoklamaAc() {
  if (acikMi()) return yoklamaDurum(); // yanlışlıkla ikinci kez basılırsa kod değişmez, tur artmaz
  var p = ozellikler(), bitis = Date.now() + SURE_DK * 60000;
  bekleyenleriYaz();
  Object.keys(p.getProperties()).forEach(function (k) { if (k.indexOf('K_') === 0) p.deleteProperty(k); });
  var kod = ('0000' + Math.floor(Math.random() * 10000)).slice(-4);
  p.setProperties({ KOD: kod, BITIS: String(bitis), TUR: String(Number(p.getProperty('TUR') || 0) + 1) });
  yoklamaSayfasi();
  SpreadsheetApp.getUi().alert('Yoklama açıldı. Ders kodu: ' + kod + '\n\nKodu tahtaya yaz. ' + saat(bitis) + ' itibarıyla kendiliğinden kapanır.');
}

function yoklamaUzat() {
  if (!acikMi()) { SpreadsheetApp.getUi().alert('Yoklama şu an açık değil.'); return; }
  var p = ozellikler(), bitis = Number(p.getProperty('BITIS')) + 15 * 60000;
  p.setProperty('BITIS', String(bitis));
  SpreadsheetApp.getUi().alert('Uzatıldı. Yeni kapanış: ' + saat(bitis));
}

function yoklamaKapat() {
  ozellikler().setProperty('BITIS', '0');
  bekleyenleriYaz();
  SpreadsheetApp.getUi().alert('Yoklama kapatıldı.');
}

function yoklamaDurum() {
  bekleyenleriYaz();
  var p = ozellikler(), tur = p.getProperty('TUR') || '0';
  var sayi = yoklamaSayfasi().getDataRange().getDisplayValues().filter(function (r) { return r[5] === tur; }).length;
  SpreadsheetApp.getUi().alert(acikMi()
    ? 'Yoklama AÇIK. Ders kodu: ' + p.getProperty('KOD') + '\nBu turda gelen: ' + sayi + '\nKapanış: ' + saat(Number(p.getProperty('BITIS')))
    : 'Yoklama KAPALI. Son turda gelen: ' + sayi);
}

function yoklamaSayfasi() {
  var t = SpreadsheetApp.getActive(), s = t.getSheetByName(SAYFA);
  if (s) return s;
  s = t.insertSheet(SAYFA);
  s.getRange('A:F').setNumberFormat('@'); // her şey düz metin: formül çalışmaz, numara bozulmaz
  s.appendRow(['Zaman', 'Ad Soyad', 'Öğrenci No', 'Kayıt', 'Tarih', 'Tur']);
  s.getRange('A1:F1').setFontWeight('bold');
  s.setFrozenRows(1);
  return s;
}

// ---------- Telefondan gelen istek ----------
function doPost(e) {
  var sonuc;
  try { sonuc = yoklamaAl(JSON.parse(e.postData.contents)); }
  catch (hata) { sonuc = { durum: hata instanceof SyntaxError || String(hata).indexOf('JSON') >= 0 ? 'no_gecersiz' : 'hata' }; }
  return ContentService.createTextOutput(JSON.stringify(sonuc)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ acik: acikMi() })).setMimeType(ContentService.MimeType.JSON);
}

function yoklamaAl(v) {
  var no = v && (typeof v.no === 'string' || typeof v.no === 'number') ? String(v.no).trim() : '';
  if (!/^\d{6,12}$/.test(no)) return { durum: 'no_gecersiz' };
  if (!acikMi()) return { durum: 'kapali' };

  var p = ozellikler(), tur = p.getProperty('TUR'), onbellek = CacheService.getScriptCache(), anahtar = tur + '_' + no;
  var deneme = Number(onbellek.get('d' + anahtar) || 0);
  if (deneme >= DENEME_SINIRI) return { durum: 'cok_deneme' };
  // Kod doğru değilse kayıtlı/kayıtsız ayrımı yapılmaz: dışarıdan numara sorgulanamaz
  if (String(v.kod || '').trim() !== p.getProperty('KOD')) {
    onbellek.put('d' + anahtar, String(deneme + 1), 3600);
    return { durum: 'kod_yanlis' };
  }
  if (onbellek.get('g' + anahtar)) return { durum: 'zaten' };
  var ad = kayitliAd(no), kayit = 'Kayıtlı';
  if (!ad) {
    kayit = 'Kayıtsız';
    ad = String(v.ad || '').replace(/\s+/g, ' ').trim();
    if (!ad) return { durum: 'ad_gerekli' };
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿĀ-ž'’. -]{3,60}$/.test(ad) || !/^[A-Za-zÀ-ž]/.test(ad)) return { durum: 'ad_gecersiz' };
  }
  var simdi = new Date(), tz = Session.getScriptTimeZone();
  // Önce kişinin kendi kutusuna konur, sonra kilidi alan bekleyen herkesi tek seferde yazar.
  // Tabloya işlendiği kesinleşmeden "tamam" denmez.
  p.setProperty('K_' + anahtar, JSON.stringify([Utilities.formatDate(simdi, tz, 'HH:mm:ss'), ad, no, kayit, Utilities.formatDate(simdi, tz, 'dd.MM.yyyy'), tur]));
  var yazilan = bekleyenleriYaz('g' + anahtar);
  if (yazilan === 'onceki' || yazilan[anahtar] === 'yeni') return { durum: 'tamam', ad: ad.split(' ')[0] };
  return { durum: yazilan[anahtar] ? 'zaten' : 'hata' };
}

// Kutularda bekleyen kayıtları kilit içinde, tek yazma ile tabloya işler.
// isaret verilmişse ve o kayıt sırada beklerken başkası tarafından yazıldıysa hemen döner.
function bekleyenleriYaz(isaret) {
  var onbellek = CacheService.getScriptCache(), kilit = LockService.getScriptLock();
  kilit.waitLock(25000);
  try {
    if (isaret && onbellek.get(isaret)) return 'onceki';
    var kutular = ozellikler().getProperties(), sayfa = yoklamaSayfasi(), durum = {}, yeni = [], isaretler = {};
    sayfa.getDataRange().getDisplayValues().forEach(function (r) { durum[r[5] + '_' + r[2]] = 'eski'; });
    Object.keys(kutular).forEach(function (k) {
      if (k.indexOf('K_') !== 0) return;
      var a = k.slice(2);
      if (!durum[a]) { yeni.push(JSON.parse(kutular[k])); durum[a] = 'yeni'; }
      isaretler['g' + a] = '1';
    });
    if (yeni.length) {
      // Metin biçimi: numara bozulmaz (000000001 → 1 olmaz), formül çalışmaz
      sayfa.getRange(sayfa.getLastRow() + 1, 1, yeni.length, 6).setNumberFormat('@').setValues(yeni);
      SpreadsheetApp.flush();
    }
    if (isaret) onbellek.putAll(isaretler, 7200);
    return durum;
  } finally { kilit.releaseLock(); }
}

// Kayıt formu yanıtlarında numarayı arar (yalnızca okur)
function kayitliAd(no) {
  var sayfalar = SpreadsheetApp.getActive().getSheets();
  for (var i = 0; i < sayfalar.length; i++) {
    if (sayfalar[i].getName() === SAYFA) continue;
    var d = sayfalar[i].getDataRange().getDisplayValues(), bas = d[0] || [], adS = -1, noS = -1;
    for (var k = 0; k < bas.length; k++) {
      if (/^ad soyad/i.test(bas[k])) adS = k;
      if (/öğrenci numarası/i.test(bas[k])) noS = k;
    }
    if (adS < 0 || noS < 0) continue;
    for (var r = 1; r < d.length; r++) if (String(d[r][noS]).replace(/\D/g, '') === no) return String(d[r][adS]).replace(/\s+/g, ' ').trim();
  }
  return '';
}
