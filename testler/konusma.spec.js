import { test, expect } from '@playwright/test';
import { hazirBekle, hataTopla, kontrastOrani } from './yardimci.js';

// Konuşma kartları: tablette okunacak, sunumla birebir eşleşen konuşma metni.

async function sunumOzeti(page) {
  await page.goto('hafta-1/');
  await hazirBekle(page);
  return page.evaluate(() =>
    [...document.querySelectorAll('.reveal .slides > section')].map((s) => {
      const not = (s.querySelector('aside.notes') || { textContent: '' }).textContent;
      return {
        baslik: s.querySelector('h1, h2').textContent.trim(),
        sure: (not.match(/\((\d+(?:–\d+)?) dk\)/) || [])[1],
        atlanabilir: not.trim().startsWith('⏭ ATLANABİLİR'),
        sizYapin: s.classList.contains('siz-yapin'),
      };
    }));
}

async function kartlar(page) {
  await page.goto('hafta-1/konusma.html');
  await page.waitForFunction(() => Array.isArray(window.KONUSMA));
  return page.evaluate(() => window.KONUSMA);
}

test('konuşma kartları sayfası hatasız açılır', async ({ page }) => {
  const hatalar = hataTopla(page);
  await page.goto('hafta-1/konusma.html');
  await expect(page.locator('#kart-baslik')).toHaveText('Claude ile Tanışma');
  expect(hatalar).toEqual([]);
});

test('her slayt için bir kart var; numara, başlık, süre ve atlanabilir bilgisi sunumla birebir aynı', async ({ page }) => {
  const sunum = await sunumOzeti(page);
  const k = await kartlar(page);
  expect(k.length).toBe(sunum.length);
  k.forEach((kart, i) => {
    expect(kart.no, `kart ${i + 1}`).toBe(i + 1);
    expect(kart.baslik, `kart ${i + 1}`).toBe(sunum[i].baslik);
    expect(kart.sure, `kart ${i + 1} süre`).toBe(sunum[i].sure);
    expect(!!kart.atlanabilir, `kart ${i + 1} atlanabilir`).toBe(sunum[i].atlanabilir);
  });
});

test('her kartta kelimesi kelimesine söylenecek metin var (en az 12 kelime)', async ({ page }) => {
  const k = await kartlar(page);
  const kisa = k.filter((kart) => kart.adimlar.filter((a) => a.tur === 'soyle').map((a) => a.metin).join(' ').split(/\s+/).filter(Boolean).length < 12).map((kart) => kart.no);
  expect(kisa).toEqual([]);
});

const cumleler = (metin) => metin.replace(/\*\*/g, '').split(/(?<=[.!?…])[”"']?\s+/).filter(Boolean);

test('konuşma metni: tam cümleler, tek nefeste okunur (en fazla 22 kelime), kart dakikasına sığar', async ({ page }) => {
  const k = await kartlar(page);
  const uzun = [], boylar = [], kalabalik = [], noktasiz = [];
  for (const kart of k) {
    let toplam = 0;
    for (const a of kart.adimlar.filter((x) => x.tur === 'soyle' || x.tur === 'cevap')) {
      if (!/[.!?…][”"']?$/.test(a.metin.replace(/\*\*/g, '').trim())) noktasiz.push(`${kart.no}: ${a.metin}`);
      for (const c of cumleler(a.metin)) {
        const n = c.split(/\s+/).length; toplam += n;
        if (a.tur === 'soyle') boylar.push(n);
        if (n > 22) uzun.push(`${kart.no} (${n}): ${c}`);
      }
    }
    if (toplam > (kart.etkinlik ? 150 : 120)) kalabalik.push(`${kart.no}: ${toplam}`);
  }
  expect(uzun).toEqual([]);
  expect(noktasiz).toEqual([]);
  expect(kalabalik).toEqual([]);
  // Kopuk notlar değil, birbirine bağlanan konuşma cümleleri
  expect(boylar.reduce((t, n) => t + n, 0) / boylar.length).toBeGreaterThanOrEqual(6.5);
  expect(boylar.filter((n) => n <= 2).length / boylar.length).toBeLessThan(0.05);
});

test('konuşma metni: doldurulacak boşluk ya da parantezli yönerge yok', async ({ page }) => {
  const k = await kartlar(page);
  const kalan = k.flatMap((kart) => kart.adimlar.filter((a) => a.tur === 'soyle' && /[\[\]()·]/.test(a.metin)).map((a) => `${kart.no}: ${a.metin}`));
  expect(kalan).toEqual([]);
});

test('okunurluk: her cümle ayrı satırda, yazı varsayılan olarak en az 32px ve kontrast en az 10:1', async ({ page }) => {
  await page.setViewportSize({ width: 1180, height: 820 });
  await page.goto('hafta-1/konusma.html#6');
  const beklenen = cumleler((await page.evaluate(() => window.KONUSMA[5].adimlar.filter((a) => a.tur === 'soyle').map((a) => a.metin).join(' '))));
  const s = page.locator('.adim.soyle .cumle');
  await expect(s).toHaveCount(beklenen.length);
  const r = await s.first().evaluate((e) => ({ boy: parseFloat(getComputedStyle(e).fontSize), gorunum: getComputedStyle(e).display, satir: parseFloat(getComputedStyle(e).lineHeight) / parseFloat(getComputedStyle(e).fontSize), renk: getComputedStyle(e).color, zemin: getComputedStyle(document.body).backgroundColor }));
  expect(r.boy).toBeGreaterThanOrEqual(32);
  expect(r.gorunum).toBe('block');
  expect(r.satir).toBeGreaterThanOrEqual(1.4);
  expect(kontrastOrani(r.renk, r.zemin)).toBeGreaterThanOrEqual(10);
});

test('dokunulan cümle öne çıkar, diğerleri soluklaşır; kart değişince sıfırlanır', async ({ page }) => {
  await page.goto('hafta-1/konusma.html#6');
  const c = page.locator('.adim.soyle .cumle');
  await c.nth(1).click();
  await expect(c.nth(1)).toHaveClass(/simdi/);
  // Geçiş animasyonu bitene kadar bekle
  await expect.poll(async () => Number(await c.nth(2).evaluate((e) => getComputedStyle(e).opacity))).toBeLessThan(0.5);
  expect(await c.nth(1).evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
  await page.locator('#ileri').click();
  await expect(page.locator('.cumle.simdi')).toHaveCount(0);
});

test('yatay tablette kartın görünmeyen kısmı varsa ileri önce onu gösterir, sonra kart değişir', async ({ page }) => {
  await page.setViewportSize({ width: 1180, height: 820 });
  await page.goto('hafta-1/konusma.html#24');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#devam')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#kart-no')).toHaveText('24');
  await expect(page.locator('.adim.yap').first()).toBeInViewport();
  for (let i = 0; i < 4 && (await page.locator('#kart-no').textContent()) === '24'; i++) await page.keyboard.press('ArrowRight');
  await expect(page.locator('#kart-no')).toHaveText('25');
  await expect(page.locator('#devam')).toBeHidden();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test('tempo: kronometre karta göre gerideyse söyler, kart değişse de ilerler', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-01T12:30:00Z') });
  await page.goto('hafta-1/konusma.html#1');
  await expect(page.locator('#tempo')).toBeEmpty();
  await page.locator('#saat').click();
  await page.clock.runFor(9 * 60 * 1000);
  await expect(page.locator('#tempo')).toContainText('8 dk geride');
  await page.evaluate(() => { location.hash = '#11'; });
  await expect(page.locator('#tempo')).toContainText('zamanında');
  await page.evaluate(() => { location.hash = '#24'; });
  await expect(page.locator('#tempo')).toContainText('önde');
});

test('görev kartları anlaşılır: önce ne olduğu, sonra yapılacak adımlar, sonra yıldızın nasıl alınacağı', async ({ page }) => {
  const sunum = await sunumOzeti(page);
  const k = await kartlar(page);
  const eksik = [];
  k.forEach((kart, i) => {
    if (!sunum[i].sizYapin) return;
    const metin = kart.adimlar.filter((a) => a.tur === 'soyle').map((a) => a.metin).join(' ');
    if (!kart.adimlar.some((a) => a.tur === 'ozet')) eksik.push(`${kart.no}: görev özeti`);
    if (!/(gönderin|yazın|isteyin)/.test(metin)) eksik.push(`${kart.no}: yapılacak adım`);
    if (!/(iseniz|siniz|uyorsa|iyorsa|ıyorsa|varsa|yoksa|tamamsa|zıtsa|duysanız|dıysanız|geldiyse|yazarsa|anlatırsa|gitmişse|isteyin)/.test(metin)) eksik.push(`${kart.no}: başarı ölçütü`);
  });
  expect(eksik).toEqual([]);
  await page.goto('hafta-1/');
  await hazirBekle(page);
  const yonergesiz = await page.evaluate(() => [...document.querySelectorAll('section.siz-yapin')].filter((s) => !s.querySelector('h2 ~ p:not(.not-kutusu)')).map((s) => s.querySelector('h2').textContent));
  expect(yonergesiz).toEqual([]);
  // Adım numaraları sırayla ve eksiksiz; sayfada görünmez bozuk karakter yok
  const adimlar = await page.evaluate(() => [...document.querySelectorAll('section.siz-yapin')].map((s) => [...s.querySelectorAll('h2 ~ p:not(.not-kutusu)')].map((x) => x.textContent).join(' ')));
  for (const a of adimlar) {
    expect(a).not.toMatch(/[\u0000-\u0008]/);
    const no = [...a.matchAll(/(?:^|\s)([1-9])\.\s/g)].map((m) => Number(m[1]));
    expect(no, a).toEqual(no.map((_, i) => i + 1));
  }
  expect(adimlar.filter((a) => /(^|\s)1\.\s/.test(a)).length).toBeGreaterThanOrEqual(14);
});

test('"Sıra sizde" kartları sayacı başlatmayı ve dolaşmayı hatırlatır', async ({ page }) => {
  const sunum = await sunumOzeti(page);
  const k = await kartlar(page);
  const eksik = k.filter((kart, i) => sunum[i].sizYapin && !kart.adimlar.some((a) => a.tur === 'yap' && /sayac/i.test(a.metin))).map((kart) => kart.no);
  expect(eksik).toEqual([]);
});

test('soru ve boşluk slaytlarının kartlarında doğru cevap yazılı', async ({ page }) => {
  await page.goto('hafta-1/');
  await hazirBekle(page);
  const sorulu = await page.evaluate(() =>
    [...document.querySelectorAll('.reveal .slides > section')]
      .map((s, i) => (s.querySelector('.secmeli, .bosluk') ? i + 1 : 0)).filter(Boolean));
  const k = await kartlar(page);
  const eksik = sorulu.filter((no) => !k[no - 1].adimlar.some((a) => a.tur === 'cevap'));
  expect(eksik).toEqual([]);
});

test('ileri/geri düğmeleri ve klavye okları kartlar arasında gezer', async ({ page }) => {
  await page.goto('hafta-1/konusma.html');
  await expect(page.locator('#kart-no')).toHaveText('1');
  await page.locator('#ileri').click();
  await expect(page.locator('#kart-no')).toHaveText('2');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#kart-no')).toHaveText('3');
  await page.locator('#geri').click();
  await expect(page.locator('#kart-no')).toHaveText('2');
  await expect(page.locator('#siradaki')).toContainText('Atölye kuralları');
});

test('adresle (#12) doğrudan karta gidilir, listeden kart seçilir', async ({ page }) => {
  await page.goto('hafta-1/konusma.html#12');
  await expect(page.locator('#kart-no')).toHaveText('12');
  await page.locator('#liste-ac').click();
  await page.locator('#liste a', { hasText: 'Halüsinasyon avı' }).click();
  await expect(page.locator('#kart-baslik')).toHaveText('Halüsinasyon avı');
  await expect(page.locator('#liste')).toBeHidden();
});

test('yazı büyütme düğmesi metni büyütür', async ({ page }) => {
  await page.goto('hafta-1/konusma.html');
  const once = await page.locator('.adim.soyle').first().evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
  await page.locator('#yazi-buyut').click();
  const sonra = await page.locator('.adim.soyle').first().evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
  expect(sonra).toBeGreaterThan(once);
});

for (const [ad, g, y] of [['dikey tablet', 820, 1180], ['yatay tablet', 1180, 820], ['telefon', 390, 844]]) {
  test(`${ad}: yatay kaydırma yok, gezinme düğmeleri ekranda`, async ({ page }) => {
    await page.setViewportSize({ width: g, height: y });
    await page.goto('hafta-1/konusma.html#41');
    const tasma = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(tasma).toBeLessThanOrEqual(0);
    await expect(page.locator('#ileri')).toBeInViewport();
    await expect(page.locator('#geri')).toBeInViewport();
  });
}

test('istem kopyalama sayfası sunumdaki bütün görev istemlerini gösterir ve kopyalar', async ({ page, context, browserName }) => {
  if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('hafta-1/');
  await hazirBekle(page);
  const beklenen = await page.evaluate(() => [...document.querySelectorAll('section.siz-yapin')].map((s) => [s.querySelector('h2').textContent.trim(), ...[...s.querySelectorAll('.istem')].map((i) => i.textContent.trim())]));
  const hatalar = hataTopla(page);
  await page.goto('hafta-1/istemler.html');
  await expect(page.locator('.gorev')).toHaveCount(beklenen.length);
  const gercek = await page.locator('.gorev').evaluateAll((g) => g.map((x) => [x.querySelector('h2').dataset.baslik, ...[...x.querySelectorAll('.metin')].map((m) => m.textContent.trim())]));
  expect(gercek).toEqual(beklenen);
  await page.locator('.kopyala').first().click();
  await expect(page.locator('.kopyala').first()).toHaveText('Kopyalandı');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(beklenen[0][1]);
  await page.setViewportSize({ width: 390, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(hatalar).toEqual([]);
});
