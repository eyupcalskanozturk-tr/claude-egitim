// Hafta 1 konuşma kartları (60 dakika). Her slayt için bir kart; sıra, başlık ve süre sunumla birebir aynı olmalı
// (testler/konusma.spec.js bunu denetler). Adım türleri: soyle (kelimesi kelimesine), yap (sahne yönergesi),
// cevap (doğru cevap), ipucu (gerekirse). **kalın** kelimeler vurgulanır.
// Okunurluk kuralı: cümleler kısa (en fazla 16 kelime). Sayfa her cümleyi ayrı satırda gösterir.
(function () {
var A = 'Açılış';
var B1 = 'Bölüm 1: Nasıl çalışır?';
var B2 = 'Bölüm 2: Claude ile tanış';
var B3 = 'Bölüm 3: İyi soru sormak';
var B4 = 'Bölüm 4: Kontrol et, güvenli kullan';
var B5 = 'Bölüm 5: Öğrendiğini kullan';
function s(metin) { return { tur: 'soyle', metin: metin }; }
function y(metin) { return { tur: 'yap', metin: metin }; }
function c(metin) { return { tur: 'cevap', metin: metin }; }
function i(metin) { return { tur: 'ipucu', metin: metin }; }
var ATLA = i('Zaman darsa bu kartı geç.');

window.KONUSMA = [
  // ===================== AÇILIŞ =====================
  { no: 1, baslik: 'Claude ile Tanışma', sure: '0–1', bolum: A, adimlar: [
    y('Yoklama bitmiş olsun. Kronometreyi başlat: sağ üstteki 00:00.'),
    s('Merhaba arkadaşlar, **hoş geldiniz!** Nasılsınız, yorgun olan var mı?'),
    s('Ben **Eyüp**. Genç Kızılay ÇOMÜ Eğitim Birimi başkanıyım.'),
    s('Laboratuvarı bize açtığı için Teknik Bilimler MYO’ya teşekkür ederiz.'),
    s('Masa asistanlarımız burada: [isimleri söyle]. Takılan elini kaldırsın.'),
  ] },
  { no: 2, baslik: 'Bugün ne yapacağız?', sure: '1–2', bolum: A, adimlar: [
    s('Bu bir ders değil, bir **atölye**. Ben az konuşacağım, siz çok yapacaksınız.'),
    s('Bir saatte **on altı görev** var. Kolay başlıyor, gittikçe zorlaşıyor.'),
    s('Çoğunuz yapay zekâyı zaten kullanıyor. Bu yüzden görevler sizi zorlayacak.'),
    s('Önce nasıl çalıştığını göreceğiz. Sonra doğru sormayı öğreneceğiz. En son kontrol etmeyi.'),
  ] },
  { no: 3, baslik: 'Atölye kuralları', sure: '2–3', bolum: A, adimlar: [
    s('Kurallar kısa. **Eşli çalışıyoruz.** Hesabı olmayan, olanın yanına otursun.'),
    s('Her görevin **yıldızı** var. Ölçütü tutturan eş yıldızını kâğıda yazar.'),
    s('Sonunda en çok yıldızı toplayan eşi alkışlayacağız.'),
    s('**Kişisel bilgi yazmak yok.** Mesaj sınırına takılan, eşinin hesabından devam eder.'),
    s('Uzun metinleri elle yazmayın. Sunum sitesindeki **Görev istemleri** sayfasından kopyalayın.'),
    y('Site adresini tahtaya yaz ya da gruba at: eyupcalskanozturk-tr.github.io/claude-egitim'),
  ] },
  { no: 4, baslik: 'Isınma sorusu', sure: '3–4', bolum: A, adimlar: [
    s('Isınalım. Şu an izlediğiniz sunumu **kim hazırladı?**'),
    s('Ben diyenler? Claude diyenler? İkimiz birlikte diyenler?'),
    y('Önce “Eyüp”e, sonra “Claude”a tıkla. En son “İkisi birlikte”.'),
    c('İkisi birlikte.'),
    s('Ben ne istediğimi anlattım. Claude hazırladı. Ben kontrol ettim.'),
    s('Bugünün özü bu: **insan anlatır, yapay zekâ hazırlar, insan kontrol eder.**'),
  ] },

  // ===================== BÖLÜM 1 =====================
  { no: 5, baslik: 'Claude nasıl çalışır?', sure: '4', bolum: B1, adimlar: [
    s('Birinci bölüm. Dört dakikada motorun kapağını açıyoruz.'),
    s('Claude nasıl yazıyor, neyi bilmiyor, nerede yanılıyor?'),
  ] },
  { no: 6, baslik: 'Nasıl çalışır?', sure: '4–5', bolum: B1, adimlar: [
    s('Telefonda yazarken klavye sonraki kelimeyi tahmin eder. “Yarın sabah erkenden…”'),
    y('→ tuşuna üç kez bas: kalkıp, okula, gideceğim.'),
    s('Claude da aynısını yapıyor. Ama milyonlarca metin okuduğu için çok daha iyi.'),
    s('Sonucu önemli: Claude bilgiyi bir yerden okumaz. **En olası cevabı yazar.**'),
    s('Bu yüzden bazen yanılır. Dördüncü bölümde onu yakalayacağız.'),
  ] },
  { no: 7, baslik: 'Dil modeli ve bilgi sınırı', sure: '5–6', bolum: B1, adimlar: [
    s('Burada iki şeyi aklınızda tutun.'),
    s('Birincisi: Claude metni harf harf okumaz. **Token** denen parçalarla okur.'),
    s('Birazdan bir görevde bunun ne işe yaradığını göreceksiniz.'),
    s('İkincisi: **bilgisinin bir tarihi var.** Dün çıkan haberi bilmeyebilir.'),
  ] },
  { no: 8, baslik: 'Neler yapabilir, nelere dikkat?', sure: '6–7', bolum: B1, adimlar: [
    s('Solda yapabildikleri var: yazar, özetler, çevirir, plan yapar.'),
    s('Sağda dikkat edeceklerimiz: **yanılır, uydurur, güncel olmayabilir.**'),
    s('En önemlisi son satır. Son karar ve sorumluluk her zaman **sizde**.'),
  ] },
  { no: 9, baslik: 'Boşluğu doldur', sure: '7–8', bolum: B1, adimlar: [
    s('Hızlı bir kontrol. Ben okuyorum, boşluğu siz söylüyorsunuz.'),
    s('Claude bir sonraki kelimeyi ne ederek yazar?'),
    s('Metni hangi parçalara böler? Bilgisinin nesi vardır?'),
    s('Claude da ne yapabilir? Bu yüzden cevabı ne ederim?'),
    y('Her cevaptan sonra boşluğa tıkla.'),
    c('tahmin · token · tarihi · hata · kontrol'),
  ] },

  // ===================== BÖLÜM 2 =====================
  { no: 10, baslik: 'Claude ile tanış', sure: '8', bolum: B2, adimlar: [
    s('Teori bitti. Herkes bilgisayarının başına!'),
    s('Bilgisayara gireceğiz, Claude’u açacağız, ilk iki görevi yapacağız.'),
    y('Hesabı olmayanları hemen eşleştir.'),
  ] },
  { no: 11, baslik: '1. Adım: Bilgisayara giriş', sure: '8–10', bolum: B2, adimlar: [
    s('Tarayıcıyı açın. Kampüs ağının giriş sayfası gelecek.'),
    s('**TC kimlik numaranızı** ve **UBYS şifrenizi** yazın. Sonra Giriş’e tıklayın.'),
    s('Giren elini kaldırsın. Giremeyen üzülmesin, eşiyle çalışsın.'),
    y('Kalkmayan ellere asistan gönder. 10. dakikada herkesi bekleme, devam et.'),
  ] },
  { no: 12, baslik: "2. Adım: Claude'a giriş", sure: '10–12', bolum: B2, adimlar: [
    s('Adres çubuğuna **claude.ai** yazın, Enter’a basın.'),
    s('Google ile açtıysanız Google’ı seçin. E-postayla açtıysanız adresinizi yazın.'),
    s('E-postanıza kod gelecek, telefonunuza bakın.'),
    s('Tarayıcı “şifreyi kaydet” derse **Hayır** deyin. Bu bilgisayar ortak.'),
    y('12. dakikada hâlâ giremeyen varsa eşinin ekranına geçsin.'),
  ] },
  { no: 13, baslik: '3. Adım: Claude ekranını tanı', sure: '12–13', bolum: B2, adimlar: [
    s('Ekranda üç şey önemli. Bir, **mesaj kutusu**. İsteğinizi buraya yazarsınız.'),
    s('İki, **gönder** düğmesi. Üç, **yeni sohbet**. Her görev için yenisini açın.'),
    s('Bir sekmede de Görev istemleri sayfası açık kalsın.'),
    y('Üçünü kendi ekranında göster.'),
  ] },
  { no: 14, baslik: 'İlk mesajını gönder', sure: '13–14', bolum: B2, etkinlik: true, adimlar: [
    s('**Birinci görev, bir yıldız.** Claude kendini tam üç cümlede tanıtacak.'),
    s('Her cümle en fazla yedi kelime. Kelimeleri sayın. Bir dakika, başla!'),
    y('Sayacı başlat (1 dakika). Dolaş.'),
    s('Yedi kelimeyi geçen oldu mu? O zaman Claude’a söyleyin, düzeltsin.'),
  ] },
  { no: 15, baslik: 'Yasaklı harf', sure: '14–16', bolum: B2, etkinlik: true, adimlar: [
    s('**İkinci görev, iki yıldız.** İçinde hiç **a** harfi olmayan bir cümle istiyoruz.'),
    s('Sekiz kelime ve anlamlı olacak. Kolay görünüyor, değil mi? Bir dakika!'),
    y('Sayacı başlat (1 dakika). Ekranlarda “a” ara, bulunca göster.'),
    s('Kimin cümlesinde a kaçtı? Bu kadar basit bir şeyde neden zorlandı?'),
    c('Harf harf değil, token token okuduğu için.'),
  ] },

  // ===================== BÖLÜM 3 =====================
  { no: 16, baslik: 'İyi soru sormak', sure: '16', bolum: B3, adimlar: [
    s('Üçüncü bölüm. Bugünün **en uzun ve en zor** bölümü.'),
    s('Bir formül, dört teknik, sekiz görev. Yıldızların çoğu burada.'),
  ] },
  { no: 17, baslik: 'İyi istemin formülü', sure: '16–17', bolum: B3, adimlar: [
    s('**İstem**, Claude’a yazdığınız mesaj demek.'),
    s('İyi istem üç soruya cevap verir. **Kim için? Ne? Nasıl?**'),
    s('Yeni gelen bir gönüllüye iş tarif ettiğinizi düşünün.'),
    s('“Bir şey yaz” derseniz ne yapacağını bilemez.'),
    s('Kim okuyacak, ne istiyorsunuz, nasıl olsun? Bunları söylerseniz tam yapar.'),
  ] },
  { no: 18, baslik: 'B neden daha iyi?', sure: '17–18', bolum: B3, adimlar: [
    s('İki istem var. A: “Kızılay yaz.”'),
    s('B: “Genç Kızılay için kan bağışına çağıran üç cümlelik samimi bir duyuru yaz.”'),
    s('B neden daha iyi? Uzun olduğu için mi, net olduğu için mi, kibar olduğu için mi?'),
    y('Oyları al, doğru şıkka tıkla.'),
    c('Kim için, ne ve nasıl olduğunu söylediği için.'),
  ] },
  { no: 19, baslik: 'Farkı kendin gör', sure: '18–20', bolum: B3, etkinlik: true, adimlar: [
    s('**Üçüncü görev, bir yıldız.** Önce sadece “Kızılay yaz” gönderin.'),
    s('Sonra yeni sohbet açın. Bu kez **kendi isteminizi** formülle yazın.'),
    s('Gelen metni hiç değiştirmeden paylaşabiliyorsanız yıldız sizin. Başla!'),
    y('Sayacı başlat (90 saniye). Dolaş.'),
    s('İki kişiden duyalım: birincide ne geldi, ikincide ne geldi?'),
  ] },
  { no: 20, baslik: 'Tabu', sure: '20–22', bolum: B3, etkinlik: true, adimlar: [
    s('**Dördüncü görev, iki yıldız.** Tabu oynuyoruz, ama Claude’la.'),
    s('Depremi önce altı yaşında bir çocuğa anlatacak. Sonra yetmiş beş yaşında bir dedeye.'),
    s('Yasak kelimeler: **deprem, yer, sarsıntı, fay**. “Yerde” bile yasak!'),
    y('Sayacı başlat (90 saniye). Ekli hâlleri yakala.'),
    s('Yasağı delen var mı? Okuyucu değişince anlatım nasıl değişti, gördünüz.'),
  ] },
  { no: 21, baslik: 'Rol ver', sure: '22–23', bolum: B3, adimlar: [
    s('Birinci teknik: **rol ver**. “Sen bir afet eğitmenisin” dersiniz, öyle anlatır.'),
    s('Öncelik sıralar, gerekçe söyler, daha öğretici olur.'),
    s('Ama dikkat: rol bilgiyi **doğru yapmaz**. Yalnızca bakış açısını değiştirir.'),
  ] },
  { no: 22, baslik: 'Rol düellosu', sure: '23–25', bolum: B3, etkinlik: true, adimlar: [
    s('**Beşinci görev, iki yıldız.** İki uzmanı tartıştırıyoruz.'),
    s('Soru hepimizin sorusu: Sınavdan önceki gece **sabaha kadar çalışmalı mıyım?**'),
    s('Önce dershane koçu cevap verecek, sonra uyku doktoru. Başla!'),
    y('Sayacı başlat (90 saniye). Dolaş.'),
    s('Aynı model iki zıt şey söyledi. **Hangisi doğru?**'),
    s('Claude karar vermez. Bakış açısı verir. Kararı siz verirsiniz.'),
  ] },
  { no: 23, baslik: 'Biçim söyle', sure: '25', bolum: B3, adimlar: [
    s('İkinci teknik: **biçim söyle**. Liste mi, tablo mu, kaç kelime?'),
    s('Metni nereye yapıştıracaksanız o biçimi isteyin.'),
  ] },
  { no: 24, baslik: 'Dört kısıt birden', sure: '25–28', bolum: B3, etkinlik: true, adimlar: [
    s('**Altıncı görev, üç yıldız!** Günün en zorlarından biri.'),
    s('Dört satır. Her satır **tam beş kelime**. Baş harfler **U, M, U, T**.'),
    s('“Lütfen” yasak, “kan” yasak. Kendiniz düzeltmek de yasak.'),
    s('Hatayı bulun, Claude’a söyleyin, o düzeltsin. İki dakika, başla!'),
    y('Sayacı başlat (2 dakika). Kelimeleri sen de say.'),
    s('Dördünü birden tutturan var mı? Sesli okuyun, birlikte sayalım.'),
    i('Takılana söyle: “3. satır altı kelime, beşe indir” gibi net yazsın.'),
  ] },
  { no: 25, baslik: 'Örnek göster', sure: '28', bolum: B3, adimlar: [
    s('Üçüncü teknik: **örnek göster**. Tarif etmek zorsa iki örnek verin.'),
    s('Claude tarzı, uzunluğu ve kuralı örnekten yakalar.'),
  ] },
  { no: 26, baslik: 'Gizli kural', sure: '28–30', bolum: B3, etkinlik: true, atlanabilir: true, adimlar: [
    ATLA,
    s('**Yedinci görev, iki yıldız.** Kafanızdan **gizli bir kural** uydurun.'),
    s('Kuralı yazmadan, yalnızca iki örnek verin. Claude kuralı bulup üç tane daha yazsın.'),
    s('Üçünü de doğru yaparsa yıldız sizin. Başla!'),
    y('Sayacı başlat (90 saniye). Dolaş.'),
    c('Ekrandaki örneğin kuralı: rengi büyük harfle, sonra harf sayısı.'),
  ] },
  { no: 27, baslik: 'Önce sana sorsun', sure: '30', bolum: B3, adimlar: [
    s('Dördüncü teknik: **önce sana sorsun**. “Yazmadan önce bana üç soru sor.”'),
    s('Tahmin etmek yerine öğrenir. Cevap ilk seferde tutar.'),
  ] },
  { no: 28, baslik: 'Önce bana sor', sure: '30–33', bolum: B3, etkinlik: true, adimlar: [
    s('**Sekizinci görev, iki yıldız.** Bir kampüs etkinliği planlıyorsunuz.'),
    s('Claude önce üç soru soracak, siz cevaplayacaksınız. Plan **en fazla altı satır**.'),
    s('Emin olmadığı yere soru işareti koyacak. İki dakika!'),
    y('Sayacı başlat (2 dakika). Dolaş.'),
    s('Sizin hiç aklınıza gelmeyen hangi soruyu sordu?'),
  ] },
  { no: 29, baslik: 'Tersine istem', sure: '33–35', bolum: B3, etkinlik: true, adimlar: [
    s('**Dokuzuncu görev, üç yıldız!** Şimdi her şeyi tersine çeviriyoruz.'),
    s('Ekranda bir metin var. Onu yazdıran **istemi siz bulacaksınız**.'),
    s('Metni yapıştırmak yok! Kendi isteminizle en benzerini yazdırın.'),
    y('Sayacı başlat (2 dakika). Metni yapıştıranı yakala.'),
    s('En çok benzeten eş istemini okusun. Ölçüte birlikte bakalım.'),
    c('3 cümle, saat var, “sen” diyor, emoji yok, sonu ünlem.'),
  ] },
  { no: 30, baslik: 'İstem golfü', sure: '35–37', bolum: B3, etkinlik: true, atlanabilir: true, adimlar: [
    ATLA,
    s('**Onuncu görev, üç yıldız!** Golfte az vuran kazanır.'),
    s('En fazla **on iki kelimeyle** ekrandaki tabloyu alın. En kısa istem bir yıldız daha kazanır.'),
    y('Sayacı başlat (90 saniye). Kelimeleri saydır.'),
    s('On iki? On? Daha kısası olan var mı?'),
    c('Örnek: “Öğrenciye deprem çantası: 5 satır tablo; malzeme, neden, adet sütunlu.” (10 kelime)'),
  ] },

  // ===================== BÖLÜM 4 =====================
  { no: 31, baslik: 'Kontrol et, güvenli kullan', sure: '37', bolum: B4, adimlar: [
    s('Dördüncü bölüm: **kontrol et ve güvenli kullan**.'),
    s('Claude çok yardımcı. Ama doğruluk ve gizlilik **bizim işimiz**.'),
  ] },
  { no: 32, baslik: 'Claude da yanılabilir', sure: '37–38', bolum: B4, adimlar: [
    s('Claude en olası cevabı yazıyordu. Bilmediği yerde de yazar, hem de **kendinden emin**.'),
    s('Buna **halüsinasyon** diyoruz.'),
    s('En çok tarihte, sayıda, isimde ve kaynak adında olur.'),
    s('Unutmayın: **düzgün yazılmış cevap, doğru cevap demek değildir.**'),
  ] },
  { no: 33, baslik: 'Hatayı bul', sure: '38–40', bolum: B4, etkinlik: true, adimlar: [
    s('**On birinci görev, iki yıldız.** Metinde **üç yanlış bilgi** var.'),
    s('Önce gözünüzle bulun, kâğıda yazın. Sonra Claude’a sorun: o kaçını buldu?'),
    y('Sayacı başlat (1 dakika). Bitince → ile cevapları aç.'),
    c('1923 değil 1868. Beş değil yedi temel ilke. 110 değil 112. Ankara doğru.'),
    s('Claude hepsini buldu mu, yoksa doğru olana da yanlış mı dedi?'),
    i('“1923 de doğru” diyen olursa: o yıl kurum yeni değil, adı “Türkiye Hilal-i Ahmer Cemiyeti” oldu.'),
  ] },
  { no: 34, baslik: 'Halüsinasyon avı', sure: '40–42', bolum: B4, etkinlik: true, adimlar: [
    s('**On ikinci görev, üç yıldız!** Claude’a tuzak kuruyoruz.'),
    s('Ekrandaki sorunun içinde **yanlış bir varsayım** var. Gönderin, yakalayacak mı?'),
    s('Sonra kendi tuzağınızı kurun: uydurma bir kitap, dergi ya da kişi.'),
    y('Sayacı başlat (2 dakika). Dolaş.'),
    s('Claude’u kandırabilen var mı? Ne uydurdu, okuyun!'),
    c('ÇOMÜ 1992’de kuruldu (logoda yazıyor). 1985’te mezuniyet töreni olamaz.'),
  ] },
  { no: 35, baslik: 'Cevabı nasıl kontrol ederim?', sure: '42–43', bolum: B4, adimlar: [
    s('Üç adımda kontrol ediyoruz. Bir: **resmî kaynağa bak**. kizilay.org.tr, afad.gov.tr.'),
    s('İki: **Claude’a geri sor**. “Emin misin, kaynağın ne?”'),
    s('Üç: sağlık, hukuk ve parada **uzmana danış**.'),
    s('Kural: **Başkasına aktaracaksan, önce doğrula.**'),
  ] },
  { no: 36, baslik: 'Acımasız editör', sure: '43–45', bolum: B4, etkinlik: true, atlanabilir: true, adimlar: [
    ATLA,
    s('**On üçüncü görev, iki yıldız.** Bugün en beğendiğiniz cevaba dönün.'),
    s('Claude kendi cevabını **acımasızca** eleştirsin.'),
    s('Ama yıldız için bir şart var: eleştirilerden birine **itiraz edeceksiniz**.'),
    y('Sayacı başlat (90 saniye). Dolaş.'),
    s('Neye itiraz ettiniz? Claude’un eleştirisi de bir taslaktır.'),
  ] },
  { no: 37, baslik: "Claude'a asla yazma", sure: '45–46', bolum: B4, adimlar: [
    s('Yazdığınız her şey bir sunucuya gider. Bazı şeyleri **asla** yazmıyoruz.'),
    s('TC numarası, telefon, adres, şifre. Afetzedenin kimliği, bağışçının sağlık bilgisi.'),
    s('Bunlar bize **emanet**. Kanun da bunu ister.'),
    s('Basit kural: **“Bunu bir yabancıya söyler miydim?”** Hayırsa yazma.'),
  ] },
  { no: 38, baslik: 'Kişisel veriyi temizle', sure: '46–48', bolum: B4, etkinlik: true, adimlar: [
    s('**On dördüncü görev, üç yıldız!** Metinde **yedi kişisel bilgi** saklı. Hepsi uydurma.'),
    s('Göndermeden önce yedisini de temizleyin. Altısı yetmez!'),
    s('İsim yerine köşeli parantezle “isim” yazın. Başla!'),
    y('Sayacı başlat (90 saniye). Olduğu gibi göndereni durdur.'),
    s('Kaç tane buldunuz? En çok hangisi kaçtı?'),
    c('Ad soyad · TC · doğum tarihi · telefon · adres · şeker hastalığı · plaka'),
  ] },
  { no: 39, baslik: 'Önyargıya dikkat', sure: '48', bolum: B4, atlanabilir: true, adimlar: [
    ATLA,
    s('Son bir uyarı: **önyargı**. Claude okuduğu metinlerdeki kalıp yargıları yansıtabilir.'),
    s('Hemşireyi kadın, mühendisi erkek yazabilir. Yayımlamadan bu gözle okuyun.'),
  ] },

  // ===================== BÖLÜM 5 =====================
  { no: 40, baslik: 'Öğrendiğini kullan', sure: '48', bolum: B5, adimlar: [
    s('Geldik **finale**. Gerçek bir Kızılay krizi.'),
    s('Formül, rol, biçim, kontrol, gizlilik. Hepsi aynı anda!'),
  ] },
  { no: 41, baslik: 'Kriz masası', sure: '48–53', bolum: B5, etkinlik: true, adimlar: [
    s('**On beşinci görev, üç yıldız!** Telefonunuza dağınık bir not geldi.'),
    s('İçinde **bir çelişki** ve **bir telefon numarası** saklı. Önce onları bulun.'),
    s('Sonra **tek istemle** üç çıktı alın: duyuru, görev tablosu, eksikler listesi.'),
    s('Duyuru kırk kelimeyi geçmeyecek. Dört dakika, başla!'),
    y('Sayacı başlat (4 dakika). Notu olduğu gibi yapıştıranı durdur: içinde telefon var!'),
    c('Çelişki: 10’da başlıyor ama herkes 11’de “başlamadan” orada olacak. Eksik: afişleri kim asacak?'),
    s('Son bir dakika! Çelişkiyi listede görüyor musunuz?'),
  ] },
  { no: 42, baslik: 'Son dakika değişikliği', sure: '53–55', bolum: B5, etkinlik: true, adimlar: [
    s('**Durun! Haber geldi.** Hava bozdu, etkinlik spor salonuna alındı.'),
    s('Saat on üç oldu. Gönüllü on ikiden **yediye** düştü.'),
    s('**On altıncı ve son görev, üç yıldız!** Tek mesajla üç çıktıyı da güncelletin.'),
    y('Sayacı başlat (90 saniye). Dolaş.'),
    s('Görev tablosundaki kişileri **toplayın**. Yedi ediyor mu?'),
    c('2 kayıt + 3 ikram + 2 yönlendirme = 7'),
  ] },
  { no: 43, baslik: 'Sonuçlarımızı paylaşalım', sure: '55–57', bolum: B5, adimlar: [
    s('Yıldızlarınızı toplayın! Yirmiyi geçen kim? Yirmi beş? Otuz?'),
    y('En çok yıldızlı iki eşe söz ver, alkışlat.'),
    s('Kriz masası sonucunuzu okur musunuz? Tek isteminize ne yazdınız?'),
    s('Hangi bilgiyi kontrol etmeniz gerekti? **Harika iş çıkardınız!**'),
  ] },
  { no: 44, baslik: 'Çıkış quizi', sure: '57–58', bolum: B5, adimlar: [
    s('Son kontrol, hep birlikte. İyi istem: kim için, ne ve…?'),
    s('Claude a harfinde neden zorlandı? Hangi parçalarla okuyor?'),
    s('“Cevap düzgünse doğrudur.” Doğru mu, yanlış mı?'),
    s('Afetzedelerin kimlik bilgilerini Claude’a ne yaparım?'),
    y('Sırayla boşluklara ve doğru şıkka tıkla.'),
    c('Nasıl · token · Yanlış · yazmam'),
  ] },
  { no: 45, baslik: 'Bugün öğrendiklerimiz', sure: '58–59', bolum: B5, adimlar: [
    s('Üç şey aklınızda kalsın. Bir: Claude **yanılabilir**.'),
    s('İki: **kim için, ne, nasıl**. Üç: **kontrol et**, kişisel veri yazma.'),
    s('Gelecek salı **Excel** var, yine burada.'),
    s('Henüz gönüllü değilseniz aramıza bekleriz. Çıkışta yanıma gelin.'),
  ] },
  { no: 46, baslik: 'Teşekkürler!', sure: '59–60', bolum: 'Kapanış', adimlar: [
    s('Katıldığınız için **çok teşekkür ederim**. Asistanlarımıza ve okulumuza da teşekkürler.'),
    s('Çıkmadan önce **Claude’dan ve Google hesabınızdan çıkış yapın**. Bu bilgisayarlar ortak.'),
    s('Sorusu olan kalsın, konuşalım. Haftaya görüşürüz!'),
    y('Herkesin çıkış yaptığını kontrol et. Kâğıt imza listesini topla.'),
  ] },
];
})();
