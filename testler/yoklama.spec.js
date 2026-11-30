import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { hataTopla } from './yardimci.js';

// ---------- Tablo betiği: Google servisleri taklit edilerek ----------
function ortam() {
  const sayfalar = {
    'Form Yanıtları 1': [['Zaman damgası', 'Ad Soyad', 'ÇOMÜ öğrenci numarası', 'Bölüm'], ['x', 'Ayşe Yılmaz ', 240000001, 'A'], ['x', 'ALİ VELİ', '240000002', 'B']],
  };
  const sayfaYap = (ad) => ({
    getDataRange: () => ({ getDisplayValues: () => sayfalar[ad].map((r) => r.map(String)) }),
    appendRow: (r) => sayfalar[ad].push(r),
    setFrozenRows() {}, getRange: () => ({ setNumberFormat() { return this; }, setFontWeight() { return this; } }),
  });
  const ozellik = {}, onbellek = {}, uyari = [];
  let simdi = new Date('2026-12-01T13:00:00Z').getTime();
  class Tarih extends Date { constructor(...a) { if (a.length) super(...a); else super(simdi); } static now() { return simdi; } }
  const g = {
    Date: Tarih, Math, JSON, String, Number, RegExp, parseInt,
    SpreadsheetApp: {
      getActive: () => ({ getSheetByName: (ad) => (sayfalar[ad] ? sayfaYap(ad) : null), insertSheet: (ad) => { sayfalar[ad] = []; return sayfaYap(ad); }, getSheets: () => Object.keys(sayfalar).map((a) => ({ ...sayfaYap(a), getName: () => a })) }),
      getUi: () => ({ alert: (...a) => uyari.push(a.join(' | ')), createMenu: () => { const m = { addItem: () => m, addSeparator: () => m, addToUi() {} }; return m; } }),
    },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => ozellik[k] ?? null, setProperty: (k, v) => { ozellik[k] = String(v); }, setProperties: (o) => { for (const k in o) ozellik[k] = String(o[k]); }, deleteProperty: (k) => { delete ozellik[k]; } }) },
    CacheService: { getScriptCache: () => ({ get: (k) => onbellek[k] ?? null, put: (k, v) => { onbellek[k] = String(v); } }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (t) => ({ t, setMimeType() { return this; } }) },
    Utilities: { getUuid: () => '7c9e6679-7425-40de-944b-e07fc1f90ae7', formatDate: () => '16:00' },
    Session: { getScriptTimeZone: () => 'Europe/Istanbul' },
  };
  vm.createContext(g);
  vm.runInContext(readFileSync('scripts/yoklama-apps-script.gs', 'utf8'), g);
  return {
    g, sayfalar, ozellik, uyari, ilerlet: (dk) => { simdi += dk * 60000; },
    gonder: (v) => JSON.parse(g.doPost({ postData: { contents: typeof v === 'string' ? v : JSON.stringify(v) } }).t),
    ac: () => { g.yoklamaAc(); return ozellik.KOD; },
  };
}

test.describe('tablo betiği', () => {
  test('yalnızca bu tabloya erişim ister', () => {
    expect(readFileSync('scripts/yoklama-apps-script.gs', 'utf8')).toContain('@OnlyCurrentDoc');
  });

  test('yoklama açılmadan kimse kaydedilmez', () => {
    const o = ortam();
    expect(o.gonder({ no: '240000001', kod: '1234' }).durum).toBe('kapali');
    expect(o.sayfalar.Yoklama).toBeUndefined();
  });

  test('açılınca 4 haneli kod üretir ve gösterir; kayıtlı öğrenciyi yazar, yalnızca ilk adını döndürür', () => {
    const o = ortam(), kod = o.ac();
    expect(kod).toMatch(/^\d{4}$/);
    expect(o.uyari.join()).toContain(kod);
    const y = o.gonder({ no: ' 240000001 ', kod });
    expect(y).toEqual({ durum: 'tamam', ad: 'Ayşe' });
    const satir = o.sayfalar.Yoklama.at(-1);
    expect(satir).toContain('Ayşe Yılmaz');
    expect(satir).toContain('240000001');
    expect(satir).toContain('Kayıtlı');
  });

  test('aynı numara ikinci kez yazılmaz', () => {
    const o = ortam(), kod = o.ac();
    o.gonder({ no: '240000002', kod });
    const n = o.sayfalar.Yoklama.length;
    expect(o.gonder({ no: '240000002', kod }).durum).toBe('zaten');
    expect(o.sayfalar.Yoklama.length).toBe(n);
  });

  test('yanlış kod reddedilir, 5 denemeden sonra doğru kod da kabul edilmez', () => {
    const o = ortam(), kod = o.ac(), yanlis = kod === '0000' ? '1111' : '0000';
    for (let i = 0; i < 5; i++) expect(o.gonder({ no: '240000001', kod: yanlis }).durum).toBe('kod_yanlis');
    expect(o.gonder({ no: '240000001', kod }).durum).toBe('cok_deneme');
    expect(o.gonder({ no: '240000002', kod }).durum).toBe('tamam');
  });

  test('kod bilinmeden numaranın kayıtlı olup olmadığı öğrenilemez', () => {
    const o = ortam(), kod = o.ac(), yanlis = kod === '0000' ? '1111' : '0000';
    expect(o.gonder({ no: '240000001', kod: yanlis })).toEqual(o.gonder({ no: '999999999', kod: yanlis }));
  });

  test('süre dolunca ve kapatılınca almaz; uzatınca aynı kodla sürer', () => {
    const o = ortam(), kod = o.ac();
    o.ilerlet(25); o.g.yoklamaUzat(); o.ilerlet(10);
    expect(o.ozellik.KOD).toBe(kod);
    expect(o.gonder({ no: '240000001', kod }).durum).toBe('tamam');
    o.ilerlet(60);
    expect(o.gonder({ no: '240000002', kod }).durum).toBe('kapali');
    const kod2 = o.ac(); o.g.yoklamaKapat();
    expect(o.gonder({ no: '240000002', kod: kod2 }).durum).toBe('kapali');
  });

  test('kayıtsız kişiden ad ister ve formül enjeksiyonunu yazmaz', () => {
    const o = ortam(), kod = o.ac();
    expect(o.gonder({ no: '555555555', kod }).durum).toBe('ad_gerekli');
    expect(o.gonder({ no: '555555555', kod, ad: '=HYPERLINK("http://x")' }).durum).toBe('ad_gecersiz');
    expect(o.gonder({ no: '555555555', kod, ad: '  Şule   Öz-Kaya ' })).toEqual({ durum: 'tamam', ad: 'Şule' });
    expect(o.sayfalar.Yoklama.at(-1)).toEqual(expect.arrayContaining(['Şule Öz-Kaya', 'Kayıtsız']));
  });

  test('bozuk istekler hata vermez ve tabloya yazmaz', () => {
    const o = ortam(), kod = o.ac(), n = o.sayfalar.Yoklama.length;
    for (const v of ['{', '[]', 'null', { no: 'abc', kod }, { no: { a: 1 }, kod }, { no: '1'.repeat(400), kod }, {}]) expect(o.gonder(v).durum).toBe('no_gecersiz');
    expect(o.sayfalar.Yoklama.length).toBe(n);
    expect(o.sayfalar['Form Yanıtları 1'].length).toBe(3);
  });

  test('ikinci tur açılınca aynı öğrenci yeniden alınır', () => {
    const o = ortam(); let kod = o.ac();
    o.gonder({ no: '240000001', kod }); o.g.yoklamaKapat(); kod = o.ac();
    expect(o.gonder({ no: '240000001', kod }).durum).toBe('tamam');
  });
});

// ---------- Telefon sayfası ----------
const UC = 'https://script.google.com/macros/s/deneme/exec';
async function ac(page, cevap) {
  const istekler = [];
  await page.route('**/yoklama/ayar.js', (r) => r.fulfill({ contentType: 'text/javascript', body: `window.YOKLAMA_ADRESI='${UC}';` }));
  await page.route(UC, async (r) => {
    istekler.push({ govde: JSON.parse(r.request().postData()), tur: r.request().headers()['content-type'] });
    const c = typeof cevap === 'function' ? cevap(istekler.length) : cevap;
    if (c === 'kopuk') return r.abort();
    return r.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(c) });
  });
  await page.goto('/yoklama/');
  return istekler;
}
async function doldur(page) { await page.fill('#no', '240000001'); await page.fill('#kod', '4821'); await page.click('#gonder'); }

test.describe('telefon sayfası', () => {
  test.use({ viewport: { width: 375, height: 740 } });

  test('yoklama verir; istek ön kontrol gerektirmeyen türde gider', async ({ page }) => {
    const istekler = await ac(page, { durum: 'tamam', ad: 'Ayşe' });
    await doldur(page);
    await expect(page.locator('#sonuc')).toContainText('Hoş geldin Ayşe');
    expect(istekler).toHaveLength(1);
    expect(istekler[0].govde).toMatchObject({ no: '240000001', kod: '4821' });
    expect(istekler[0].tur).toContain('text/plain');
    await expect(page.locator('#form')).toBeHidden();
  });

  test('kayıtsızda ad alanını açar, ikinci gönderimde adı yollar', async ({ page }) => {
    const istekler = await ac(page, (n) => (n === 1 ? { durum: 'ad_gerekli' } : { durum: 'tamam', ad: 'Şule' }));
    await expect(page.locator('#ad-alani')).toBeHidden();
    await doldur(page);
    await expect(page.locator('#ad-alani')).toBeVisible();
    await page.fill('#ad', 'Şule Kaya'); await page.click('#gonder');
    await expect(page.locator('#sonuc')).toContainText('Şule');
    expect(istekler[1].govde.ad).toBe('Şule Kaya');
  });

  for (const [durum, metin] of [['kod_yanlis', 'Ders kodu'], ['kapali', 'açık değil'], ['zaten', 'zaten'], ['cok_deneme', 'elini kaldır'], ['no_gecersiz', 'numara']]) {
    test(`"${durum}" durumunu anlaşılır söyler`, async ({ page }) => {
      await ac(page, { durum });
      await doldur(page);
      await expect(page.locator('#sonuc')).toContainText(metin, { ignoreCase: true });
    });
  }

  test('bağlantı koparsa "alındı" demez, tekrar denenebilir', async ({ page }) => {
    await ac(page, (n) => (n === 1 ? 'kopuk' : { durum: 'tamam', ad: 'Ayşe' }));
    await doldur(page);
    await expect(page.locator('#sonuc')).toContainText('ulaşılamadı');
    await expect(page.locator('#gonder')).toBeEnabled();
    await page.click('#gonder');
    await expect(page.locator('#sonuc')).toContainText('Hoş geldin');
  });

  test('sunucudan gelen ad HTML olarak çalışmaz', async ({ page }) => {
    await ac(page, { durum: 'tamam', ad: '<img src=x onerror="window.kotu=1">' });
    await doldur(page);
    await expect(page.locator('#sonuc img')).toHaveCount(0);
    expect(await page.evaluate(() => window.kotu)).toBeUndefined();
  });

  test('eksik bilgiyle istek gitmez; telefonda yatay taşma yok', async ({ page }) => {
    const istekler = await ac(page, { durum: 'tamam', ad: 'A' });
    await page.fill('#no', '12'); await page.click('#gonder');
    expect(istekler).toHaveLength(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });

  test('adres ayarlanmadıysa bunu söyler', async ({ page }) => {
    await page.route('**/yoklama/ayar.js', (r) => r.fulfill({ contentType: 'text/javascript', body: "window.YOKLAMA_ADRESI='';" }));
    await page.goto('/yoklama/');
    await expect(page.locator('#sonuc')).toContainText('hazır değil');
  });
});

test('perde ekranı QR ve kodu gösterir; kod sayfada saklanmaz', async ({ page }) => {
  const hatalar = hataTopla(page);
  await page.goto('/yoklama/perde.html');
  await expect(page.locator('#karekod')).toBeVisible();
  await page.fill('#kod-gir', '4821');
  await expect(page.locator('#kod-goster')).toHaveText('4821');
  await page.reload();
  await expect(page.locator('#kod-goster')).not.toHaveText('4821');
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length, location.href.includes('4821')])).toEqual([0, 0, false]);
  expect(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight)).toBe(true);
  expect(hatalar).toEqual([]);
});

test('yayınlanan dosyalarda öğrenci bilgisi yok', () => {
  for (const f of ['yoklama/index.html', 'yoklama/perde.html', 'yoklama/ayar.js', 'scripts/yoklama-apps-script.gs']) {
    expect(readFileSync(f, 'utf8')).not.toMatch(/\b2[0-9]{8}\b/);
  }
});
