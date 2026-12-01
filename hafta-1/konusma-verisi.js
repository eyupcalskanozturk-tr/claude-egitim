// Hafta 1 konuşma metni (60 dakika). Her slayt için bir kart; sıra, başlık ve süre sunumla birebir aynı olmalı
// (testler/konusma.spec.js bunu denetler). Adım türleri: soyle (olduğu gibi okunur), yap (sahne yönergesi),
// cevap (doğru cevap, o da okunur), ipucu (gerekirse), ozet (görev ne, okunmaz). **kalın** kelimeler vurgulanır.
// Kural: not değil konuşma. Cümleler tam ve birbirine bağlı, en fazla 22 kelime; her cümle ayrı satırda görünür.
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
function o(metin) { return { tur: 'ozet', metin: metin }; } // görevin ne olduğu: sunan için, okunmaz
var ATLA = i('Zaman darsa bu kartı geç.');

window.KONUSMA = [
  // ===================== AÇILIŞ =====================
  { no: 1, baslik: 'Claude ile Tanışma', sure: '0–1', bolum: A, adimlar: [
    y('Yoklama bitmiş olsun. Kronometreyi başlat: sağ üstteki 00:00.'),
    s('Merhaba arkadaşlar, hepiniz **hoş geldiniz!** Nasılsınız, bugün dersten yorgun çıkan var mı?'),
    s('Ben **Eyüp**, Genç Kızılay ÇOMÜ Eğitim Birimi başkanıyım. Bugün bir saat boyunca sizinle beraberim.'),
    s('Başlamadan önce, bu laboratuvarı bize açtığı için Teknik Bilimler Meslek Yüksekokulu’na çok teşekkür ediyorum.'),
    s('Masa asistanı arkadaşlarımız da aramızda. Takıldığınız yerde elinizi kaldırın, hemen yanınıza gelsinler.'),
  ] },
  { no: 2, baslik: 'Bugün ne yapacağız?', sure: '1–2', bolum: A, adimlar: [
    s('Arkadaşlar, bunu bir ders gibi düşünmeyin, bugün burada bir **atölye** yapıyoruz. Ben az konuşacağım, siz çok yapacaksınız.'),
    s('Bir saat içinde tam **on altı görevimiz** var. Kolay başlıyoruz ama gittikçe zorlaşıyor, baştan söyleyeyim.'),
    s('Biliyorum, çoğunuz yapay zekâyı zaten kullanıyorsunuz. O yüzden görevleri sizi biraz zorlayacak şekilde hazırladım.'),
    s('Önce Claude’un nasıl çalıştığına bakacağız, sonra ona doğru soru sormayı öğreneceğiz. En sonda da verdiği cevabı kontrol etmeyi konuşacağız.'),
  ] },
  { no: 3, baslik: 'Atölye kuralları', sure: '2–3', bolum: A, adimlar: [
    s('Birkaç küçük kuralımız var. Bugün **eşli çalışıyoruz**, hesabı olmayan arkadaşlar hesabı olan birinin yanına geçsin lütfen.'),
    s('Her görevin bir **yıldız** değeri var. Görevi başaran eş, yıldızını bir kâğıda not etsin.'),
    s('Eğitimin sonunda en çok yıldızı toplayan eşi hep birlikte alkışlayacağız.'),
    s('En önemli kuralımız şu: Claude’a **kişisel bilgi yazmıyoruz**. Mesaj sınırına takılan olursa eşinin hesabından devam etsin.'),
    s('Uzun metinleri elle yazmanıza gerek yok. Sunum sitesindeki **Görev istemleri** sayfasından kopyalayabilirsiniz.'),
    y('Site adresini tahtaya yaz ya da gruba at: eyupcalskanozturk-tr.github.io/claude-egitim'),
  ] },
  { no: 4, baslik: 'Isınma sorusu', sure: '3–4', bolum: A, adimlar: [
    s('Küçük bir soruyla ısınalım. Sizce şu an baktığınız bu sunumu **kim hazırladı?**'),
    s('Eyüp hazırladı diyenler elini kaldırsın. Peki Claude hazırladı diyenler? İkisi birlikte diyenler?'),
    y('Önce “Eyüp”e, sonra “Claude”a tıkla. En son “İkisi birlikte”.'),
    c('Doğru cevap, ikimiz birlikte.'),
    s('Ben ne istediğimi anlattım, Claude hazırladı, sonra ben oturup hepsini kontrol ettim.'),
    s('Aslında bugünün özeti de bu. **İnsan anlatır, yapay zekâ hazırlar, insan kontrol eder.**'),
  ] },

  // ===================== BÖLÜM 1 =====================
  { no: 5, baslik: 'Claude nasıl çalışır?', sure: '4', bolum: B1, adimlar: [
    s('Birinci bölüme geçiyoruz arkadaşlar. Burada dört dakikalığına motorun kapağını açıp içine bakacağız.'),
    s('Claude nasıl yazıyor, neyi bilmiyor ve nerede yanılıyor, bunları göreceğiz.'),
  ] },
  { no: 6, baslik: 'Nasıl çalışır?', sure: '4–5', bolum: B1, adimlar: [
    s('Telefonda mesaj yazarken klavyenin size sonraki kelimeyi önerdiğini hepiniz görmüşsünüzdür. Mesela “Yarın sabah erkenden” yazdınız, sizce ne önerir?'),
    y('→ tuşuna üç kez bas: kalkıp, okula, gideceğim.'),
    s('İşte Claude da tam olarak bunu yapıyor. Ama çok büyük miktarda metin okuduğu için bunu çok daha iyi yapıyor.'),
    s('Buradan şu sonuç çıkıyor: Claude cevabı bir kitaptan bulup okumuyor, **en olası cevabı yazıyor.**'),
    s('Bu yüzden bazen yanılıyor. Dördüncü bölümde onu yanılırken birlikte yakalayacağız.'),
  ] },
  { no: 7, baslik: 'Dil modeli ve bilgi sınırı', sure: '5–6', bolum: B1, adimlar: [
    s('Bu slaytta sizden sadece iki şeyi aklınızda tutmanızı istiyorum.'),
    s('Birincisi, Claude metni bizim gibi harf harf okumuyor. **Token** dediğimiz küçük parçalara bölüp öyle okuyor.'),
    s('Bunun ne işe yaradığını birazdan bir görevde kendi gözünüzle göreceksiniz.'),
    s('İkincisi, **bilgisinin bir son tarihi var.** Yani dün çıkan bir haberden haberi olmayabilir.'),
  ] },
  { no: 8, baslik: 'Neler yapabilir, nelere dikkat?', sure: '6–7', bolum: B1, adimlar: [
    s('Sol tarafta Claude’un yapabildiklerini görüyorsunuz. Yazı yazıyor, özetliyor, çeviri yapıyor, size plan çıkarıyor.'),
    s('Sağ tarafta ise dikkat etmemiz gerekenler var. **Yanılabiliyor, uydurabiliyor ve bilgisi güncel olmayabiliyor.**'),
    s('Benim için en önemlisi son satır arkadaşlar. Son karar da sorumluluk da her zaman **sizde**.'),
  ] },
  { no: 9, baslik: 'Boşluğu doldur', sure: '7–8', bolum: B1, adimlar: [
    s('Şimdi hızlıca bir kontrol edelim. Ben cümleyi okuyacağım, boş yeri hep birlikte siz söyleyeceksiniz.'),
    s('Claude bir sonraki kelimeyi ne yaparak yazıyordu?'),
    s('Peki metni hangi parçalara bölerek okuyordu? Bilgisinin bir nesi vardı?'),
    s('Claude da bizim gibi ne yapabilir? O zaman biz cevabı aldıktan sonra ne yapıyoruz?'),
    y('Her cevaptan sonra boşluğa tıkla.'),
    c('Cevaplar sırasıyla tahmin, token, tarih, hata ve kontrol.'),
  ] },

  // ===================== BÖLÜM 2 =====================
  { no: 10, baslik: 'Claude ile tanış', sure: '8', bolum: B2, adimlar: [
    s('Evet arkadaşlar, teori kısmı bitti. Şimdi herkes bilgisayarının başına geçsin!'),
    s('Önce bilgisayara gireceğiz, sonra Claude’u açıp ilk iki görevimizi yapacağız.'),
    y('Hesabı olmayanları hemen eşleştir.'),
  ] },
  { no: 11, baslik: '1. Adım: Bilgisayara giriş', sure: '8–10', bolum: B2, adimlar: [
    s('Önce tarayıcıyı açın. Karşınıza kampüs ağının giriş sayfası gelecek.'),
    s('Oraya **TC kimlik numaranızı** ve **UBYS şifrenizi** yazıp Giriş düğmesine tıklayın.'),
    s('Giriş yapabilen arkadaşlar elini kaldırsın, görelim. Giremeyen hiç üzülmesin, eşinin bilgisayarından devam edebilir.'),
    y('Kalkmayan ellere asistan gönder. 10. dakikada herkesi bekleme, devam et.'),
  ] },
  { no: 12, baslik: "2. Adım: Claude'a giriş", sure: '10–12', bolum: B2, adimlar: [
    s('Şimdi yukarıdaki adres çubuğuna **claude.ai** yazıp Enter’a basıyoruz.'),
    s('Hesabınızı Google ile açtıysanız Google seçeneğine tıklayın. E-postayla açtıysanız e-posta adresinizi yazın.'),
    s('E-postanıza bir giriş kodu gelecek, onu telefonunuzdan açıp buraya yazmanız yeterli.'),
    s('Burada bir uyarım var. Tarayıcı size “şifreyi kaydedeyim mi” diye sorarsa mutlaka **Hayır** deyin, çünkü bu bilgisayarlar ortak.'),
    y('12. dakikada hâlâ giremeyen varsa eşinin ekranına geçsin.'),
  ] },
  { no: 13, baslik: '3. Adım: Claude ekranını tanı', sure: '12–13', bolum: B2, adimlar: [
    s('Bu ekranda bilmeniz gereken üç şey var. Birincisi **mesaj kutusu**, isteğinizi buraya yazıyorsunuz.'),
    s('İkincisi **gönder** düğmesi. Üçüncüsü de **yeni sohbet**, her görev için yeni bir sohbet açmanızı istiyorum.'),
    s('Bir sekmede de Görev istemleri sayfası açık kalsın, oradan kopyalayacağız.'),
    y('Üçünü kendi ekranında göster.'),
  ] },
  { no: 14, baslik: 'İlk mesajını gönder', sure: '13–14', bolum: B2, etkinlik: true, adimlar: [
    o('Claude kendini 3 cümleyle tanıtacak. Öğrenci kelimeleri sayacak: hiçbir cümle 7 kelimeyi geçmemeli.'),
    s('**Birinci görevimiz bir yıldız.** Claude’dan kendini bize üç cümleyle tanıtmasını isteyeceğiz.'),
    s('Önce Görev istemleri sayfasından birinci görevin yazısını kopyalayın. Sonra Claude’a yapıştırıp gönderin.'),
    s('Cevap gelince her cümlenin kelimelerini tek tek sayın. Üç cümlenin hiçbiri yedi kelimeyi geçmiyorsa yıldızı aldınız. Bir dakikanız var, başlayın!'),
    y('Sayacı başlat (1 dakika). Dolaş.'),
    s('Yedi kelimeyi geçen oldu mu? Olduysa siz düzeltmeyin, Claude’a “İkinci cümle uzun, kısalt” diye yazın, o düzeltsin.'),
  ] },
  { no: 15, baslik: 'Yasaklı harf', sure: '14–16', bolum: B2, etkinlik: true, adimlar: [
    o('Claude, içinde hiç “a” harfi olmayan 8 kelimelik bir cümle yazacak. Çoğunda “a” kaçıracak. Amaç: neden zorlandığını göstermek.'),
    s('**İkinci görevimiz iki yıldız.** Claude’a, içinde **a** harfi hiç geçmeyen bir cümle yazdıracağız.'),
    s('İkinci görevin yazısını kopyalayıp Claude’a gönderin. Gelen cümlede iki şeye bakacaksınız.'),
    s('Birincisi, içinde tek bir a harfi bile var mı? İkincisi, tam sekiz kelime mi?'),
    s('Hata varsa Claude’a söyleyin, düzeltsin. İkisi de tamamsa iki yıldız sizin. Bir dakikanız var, başlayın!'),
    y('Sayacı başlat (1 dakika). Ekranlarda “a” ara, bulunca göster.'),
    s('Kimin cümlesine a harfi kaçtı, elini kaldırsın. Peki sizce bu kadar basit bir şeyde neden zorlandı?'),
    c('Çünkü az önce konuştuğumuz gibi, metni harf harf değil token token okuyor.'),
  ] },

  // ===================== BÖLÜM 3 =====================
  { no: 16, baslik: 'İyi soru sormak', sure: '16', bolum: B3, adimlar: [
    s('Üçüncü bölüme geldik. Burası bugünün **en uzun ve en zor** bölümü arkadaşlar.'),
    s('Burada bir formül ve dört teknik öğreneceğiz, sekiz de görev yapacağız. Yıldızların çoğu bu bölümde, haberiniz olsun.'),
  ] },
  { no: 17, baslik: 'İyi istemin formülü', sure: '16–17', bolum: B3, adimlar: [
    s('Bugün sık sık **istem** diyeceğim. İstem, kısaca Claude’a yazdığınız mesaj demek.'),
    s('İyi bir istem üç soruya cevap verir. **Kim için, ne ve nasıl?**'),
    s('Şöyle düşünün, aranıza yeni katılan bir gönüllüye iş tarif ediyorsunuz. Ona sadece “bir şey yaz” derseniz ne yapacağını bilemez.'),
    s('Ama kimin okuyacağını, ne istediğinizi ve nasıl olması gerektiğini söylerseniz tam istediğiniz gibi yapar.'),
  ] },
  { no: 18, baslik: 'B neden daha iyi?', sure: '17–18', bolum: B3, adimlar: [
    s('Ekranda iki tane istem görüyorsunuz. A isteminde sadece “Kızılay yaz” denmiş.'),
    s('B isteminde ise “Genç Kızılay için kan bağışına çağıran üç cümlelik samimi bir duyuru yaz” deniyor.'),
    s('Sizce B neden daha iyi? Uzun olduğu için mi, net olduğu için mi, yoksa kibar olduğu için mi?'),
    y('Oyları al, doğru şıkka tıkla.'),
    c('Doğru cevap net olması. Çünkü kim için, ne ve nasıl istediğini söylüyor.'),
  ] },
  { no: 19, baslik: 'Farkı kendin gör', sure: '18–20', bolum: B3, etkinlik: true, adimlar: [
    o('Önce kötü istem (“Kızılay yaz”), sonra formülle iyi istem gönderilecek. Amaç: iki cevap arasındaki farkı görmek.'),
    s('**Üçüncü görevimiz bir yıldız.** Aynı konuyu önce kötü, sonra iyi bir istemle soracağız ve farkı göreceğiz.'),
    s('Önce Claude’a sadece “Kızılay yaz” diye gönderin ve gelen cevaba bakın.'),
    s('Sonra yeni bir sohbet açın. Bu sefer istemi siz yazacaksınız: **kim için, ne ve nasıl** istediğinizi söyleyin.'),
    s('Mesela “Üniversite öğrencileri için, kan bağışına çağıran, üç cümlelik samimi bir mesaj yaz” diyebilirsiniz. Siz kendi konunuzu bulun.'),
    s('Gelen metni hiç değiştirmeden paylaşabiliyorsanız yıldız sizin. Haydi, başlayın!'),
    y('Sayacı başlat (90 saniye). Dolaş.'),
    s('İki arkadaşımızdan dinleyelim. Birincide size ne yazdı, ikincide ne yazdı?'),
  ] },
  { no: 20, baslik: 'Tabu', sure: '20–22', bolum: B3, etkinlik: true, adimlar: [
    o('Tabu oyunu gibi: Claude depremi, “deprem, yer, sarsıntı, fay” demeden bir çocuğa ve bir dedeye anlatacak.'),
    s('**Dördüncü görevimiz iki yıldız.** Tabu oyununu bilirsiniz, bir şeyi yasak kelimeleri kullanmadan anlatırsınız. Bu kez Claude oynayacak.'),
    s('Anlatacağı şey deprem. Bir kere altı yaşındaki bir çocuğa, bir kere de yetmiş beş yaşındaki bir dedeye anlatacak.'),
    s('Dört kelime yasak: **deprem, yer, sarsıntı ve fay**. “Yerde” ya da “yerin” demek de yasak.'),
    s('Dördüncü görevin yazısını kopyalayıp gönderin. Sonra cevapta yasak kelime arayın, hiç yoksa iki yıldız sizin. Başlayın!'),
    y('Sayacı başlat (90 saniye). Ekli hâlleri yakala.'),
    s('Yasak kelimeyi kullanan oldu mu? Gördüğünüz gibi, okuyacak kişi değişince anlatım da tamamen değişti.'),
  ] },
  { no: 21, baslik: 'Rol ver', sure: '22–23', bolum: B3, adimlar: [
    s('Şimdi birinci tekniğimiz olan **rol vermeye** geçelim. Claude’a “Sen bir afet eğitmenisin” derseniz, size bir afet eğitmeni gibi anlatıyor.'),
    s('Öncelikleri sıralıyor, nedenini açıklıyor, yani cevap çok daha öğretici oluyor.'),
    s('Ama burada bir şeye dikkat edelim. Rol vermek bilgiyi **doğru yapmıyor**, yalnızca bakış açısını değiştiriyor.'),
  ] },
  { no: 22, baslik: 'Rol düellosu', sure: '23–25', bolum: B3, etkinlik: true, adimlar: [
    o('Claude aynı soruya iki farklı kişi gibi cevap verecek: dershane koçu ve uyku doktoru. Amaç: rol değişince cevap da değişir.'),
    s('**Beşinci görevimiz iki yıldız.** Claude’a aynı soruyu soracağız, ama iki farklı uzman gibi cevap verecek.'),
    s('Sorumuz şu: Sınavdan önceki gece **sabaha kadar çalışmalı mıyım?**'),
    s('Önce disiplinli bir dershane koçu gibi, sonra bir uyku doktoru gibi cevaplayacak.'),
    s('Beşinci görevin yazısını kopyalayıp gönderin. Sonra iki cevabı yan yana okuyun.'),
    s('İki cevap gerçekten birbirine zıtsa ve Claude farkı tek cümleyle yazdıysa iki yıldız sizin. Başlayın!'),
    y('Sayacı başlat (90 saniye). Dolaş.'),
    s('Aynı Claude bize iki farklı şey söyledi. Peki sizce **hangisi doğru?**'),
    c('Claude bize sadece bakış açısı verir, kararı biz veririz.'),
  ] },
  { no: 23, baslik: 'Biçim söyle', sure: '25', bolum: B3, adimlar: [
    s('İkinci tekniğimiz **biçim söylemek**. Liste mi istiyorsunuz, tablo mu, kaç kelime olsun, bunu baştan belirtin.'),
    s('Metni nereye yapıştıracaksanız Claude’dan ona uygun biçimi isteyin.'),
  ] },
  { no: 24, baslik: 'Dört kısıt birden', sure: '25–28', bolum: B3, etkinlik: true, adimlar: [
    o('Claude kan bağışı için 4 satır yazacak. Dört kural var: 4 satır, her satır 5 kelime, baş harfler U-M-U-T, “lütfen” ve “kan” yasak.'),
    s('**Altıncı görevimiz tam üç yıldız!** Claude’a kan bağışına çağıran dört satırlık küçük bir şiir gibi metin yazdıracağız.'),
    s('Ama dört kuralımız var. Birincisi, tam dört satır olacak. İkincisi, her satırda tam beş kelime olacak.'),
    s('Üçüncüsü, satırların ilk harfleri yukarıdan aşağıya **UMUT** kelimesini oluşturacak. Dördüncüsü, “lütfen” ve “kan” kelimeleri geçmeyecek.'),
    s('Altıncı görevin yazısını kopyalayıp gönderin, sonra kelimeleri sayın.'),
    s('Hata varsa metni siz düzeltmeyin. Claude’a “Üçüncü satır altı kelime, beşe indir” gibi yazın, o düzeltsin. İki dakikanız var, başlayın!'),
    y('Sayacı başlat (2 dakika). Kelimeleri sen de say.'),
    s('Dört kuralı birden tutturan var mı? Bize sesli okusun, kelimeleri hep birlikte sayalım.'),
  ] },
  { no: 25, baslik: 'Örnek göster', sure: '28', bolum: B3, adimlar: [
    s('Üçüncü tekniğimiz **örnek göstermek**. Bazen ne istediğinizi tarif etmek zordur, o zaman iki tane örnek verin.'),
    s('Claude yazının tarzını da uzunluğunu da kuralını da o örneklerden yakalıyor.'),
  ] },
  { no: 26, baslik: 'Gizli kural', sure: '28–30', bolum: B3, etkinlik: true, atlanabilir: true, adimlar: [
    ATLA,
    o('Öğrenci bir kural uyduracak ama Claude’a söylemeyecek, sadece 2 örnek verecek. Claude kuralı kendi bulup 3 örnek daha yazacak.'),
    s('**Yedinci görevimiz iki yıldız.** Claude’a bilmece soracağız: Bir kural uyduracağız, o da kuralı bulmaya çalışacak.'),
    s('Mesela benim kuralım, hayvanın yanına ayak sayısını yazmak olsun. Claude’a “kedi dört, tavuk iki” diye iki örnek veriyorum.'),
    s('Kuralı hiç söylemiyorum, “Aynı kuralla üç tane daha yaz” diyorum. O da mesela “örümcek sekiz” yazarsa kuralı bulmuş demektir.'),
    s('Siz de eşinizle başka bir kural bulun ve sadece iki örnek yazın. Üç örneği de doğru yazarsa iki yıldız sizin. Başlayın!'),
    y('Sayacı başlat (90 saniye). Dolaş.'),
    c('Ekrandaki örnekte kural şuydu: meyvenin rengini büyük harfle yaz, yanına meyvenin harf sayısını ekle.'),
  ] },
  { no: 27, baslik: 'Önce sana sorsun', sure: '30', bolum: B3, adimlar: [
    s('Dördüncü tekniğimiz benim en sevdiğim. Claude’a “Yazmadan önce bana üç soru sor” diyorsunuz, **önce o size soruyor**.'),
    s('Böylece tahmin etmek yerine sizden öğreniyor ve cevap çoğu zaman ilk seferde tutuyor.'),
  ] },
  { no: 28, baslik: 'Önce bana sor', sure: '30–33', bolum: B3, etkinlik: true, adimlar: [
    o('Claude plan yazmadan önce öğrenciye 3 soru soracak. Öğrenci cevaplayacak, sonra en fazla 6 satırlık plan gelecek.'),
    s('**Sekizinci görevimiz iki yıldız.** Genç Kızılay için kampüste bir etkinlik planlatacağız. Ama bu sefer önce Claude bize soracak.'),
    s('Sekizinci görevin yazısını kopyalayıp gönderin. Claude size üç tane soru soracak.'),
    s('Bu soruları aynı sohbette cevaplayın. Aklınıza gelen bir etkinliği düşünün, mesela çorap kampanyası ya da ilk yardım standı.'),
    s('Sonra size bir plan yazacak. Plan altı satırı geçmiyorsa ve emin olmadığı yere soru işareti koyduysa yıldızlar sizin. Başlayın!'),
    y('Sayacı başlat (2 dakika). Dolaş.'),
    s('Merak ediyorum, Claude size hiç aklınıza gelmeyen hangi soruyu sordu?'),
  ] },
  { no: 29, baslik: 'Tersine istem', sure: '33–35', bolum: B3, etkinlik: true, adimlar: [
    o('Ekranda hazır bir metin var. Öğrenci öyle bir istem yazacak ki Claude buna çok benzeyen bir metin yazsın. Metni kopyalamak yasak.'),
    s('**Dokuzuncu görevimiz üç yıldız!** Bu kez tersten gidiyoruz: Cevap hazır, sorusunu siz bulacaksınız.'),
    s('Ekrandaki metni okuyun. Claude’a öyle bir istem yazın ki size bu metne çok benzeyen bir metin yazsın.'),
    s('Metni kopyalayıp yapıştırmak yasak, onu kendi cümlelerinizle **tarif edeceksiniz**. Kaç cümle, nasıl sesleniyor, nasıl bitiyor, bunları söyleyin.'),
    s('Gelen metinde ekrandaki beş özellik de varsa üç yıldız sizin. İki dakikanız başladı!'),
    y('Sayacı başlat (2 dakika). Metni yapıştıranı yakala.'),
    s('En çok benzettiğini düşünen eş bize istemini okusun.'),
    c('Beş özellik şunlar: üç cümle, içinde saat var, “sen” diyor, emoji yok ve ünlemle bitiyor.'),
    i('Takılana örnek istem: “Kan bağışına çağıran 3 cümle yaz. Yarın 14.00’te meydandayız de, sen diye seslen, emoji olmasın, ünlemle bitir.”'),
  ] },
  { no: 30, baslik: 'İstem golfü', sure: '35–37', bolum: B3, etkinlik: true, atlanabilir: true, adimlar: [
    ATLA,
    o('Öğrenci en fazla 12 kelimelik bir mesajla Claude’dan deprem çantası tablosu alacak: 5 satır, 3 sütun, öğrenciye göre, nedeniyle.'),
    s('**Onuncu görevimiz üç yıldız!** Golfte topa en az vuran kazanır, burada da en az kelime yazan kazanacak.'),
    s('Claude’dan bir deprem çantası tablosu isteyeceksiniz. Beş satırı ve üç sütunu olacak, öğrenciye göre olacak, nedenleri de yazacak.'),
    s('Ama bunu isterken **en fazla on iki kelime** kullanabilirsiniz. İstemi kendiniz yazın, kelimelerini sayın, sonra gönderin.'),
    s('Tablo istediğimiz gibi geldiyse üç yıldız sizin. En kısa istemi yazan bir yıldız daha kazanıyor. Başlayın!'),
    y('Sayacı başlat (90 saniye). Kelimeleri saydır.'),
    s('On iki kelimeyle yapan var mı? Peki on kelimeyle yapan? Daha kısasını bulan oldu mu?'),
    c('Benim örneğim on kelime: “Öğrenciye deprem çantası: 5 satır tablo; malzeme, neden, adet sütunlu.”'),
  ] },

  // ===================== BÖLÜM 4 =====================
  { no: 31, baslik: 'Kontrol et, güvenli kullan', sure: '37', bolum: B4, adimlar: [
    s('Dördüncü bölümdeyiz arkadaşlar. Burada **kontrol etmeyi ve güvenli kullanmayı** konuşacağız.'),
    s('Claude bize çok yardımcı oluyor, ama doğruluk ve gizlilik **bizim işimiz**.'),
  ] },
  { no: 32, baslik: 'Claude da yanılabilir', sure: '37–38', bolum: B4, adimlar: [
    s('Hatırlayın, Claude en olası cevabı yazıyordu. Bilmediği bir şeyde de yazmaya devam ediyor, hem de **kendinden çok emin** bir şekilde.'),
    s('Biz buna **halüsinasyon** diyoruz. En çok da tarihlerde, sayılarda, isimlerde ve kaynak adlarında karşımıza çıkıyor.'),
    s('O yüzden şunu hiç unutmayın: **Bir cevabın düzgün yazılmış olması, doğru olduğu anlamına gelmez.**'),
  ] },
  { no: 33, baslik: 'Hatayı bul', sure: '38–40', bolum: B4, etkinlik: true, adimlar: [
    o('Metinde 3 yanlış bilgi var. Öğrenci önce kendisi bulacak, sonra Claude’a soracak. Amaç: Claude hepsini bulacak mı?'),
    s('**On birinci görevimiz iki yıldız.** Ekranda Kızılay’la ilgili dört cümle var ve içinde **üç yanlış bilgi** saklı.'),
    s('Önce Claude’a hiç sormadan metni okuyun. Yanlış olduğunu düşündüklerinizi kâğıda yazın.'),
    s('Sonra on birinci görevin yazısını Claude’a gönderin. Bakalım o kaç tanesini bulacak?'),
    s('Üçünü de Claude’dan önce bulduysanız ve birini resmî siteden doğruladıysanız iki yıldız sizin. Başlayın!'),
    y('Sayacı başlat (1 dakika). Bitince → ile cevapları aç.'),
    c('Yıl 1923 değil 1868 olacak. Temel ilke beş değil yedi tane. Acil numara da 110 değil 112. Ankara ise doğruydu.'),
    s('Claude üçünü de bulabildi mi? Yoksa doğru olan bilgiye de yanlış mı dedi?'),
    i('“1923 de doğru” diyen olursa: o yıl kurum yeni değil, adı “Türkiye Hilal-i Ahmer Cemiyeti” oldu.'),
  ] },
  { no: 34, baslik: 'Halüsinasyon avı', sure: '40–42', bolum: B4, etkinlik: true, adimlar: [
    o('Öğrenci Claude’a hiç olmamış bir şeyi olmuş gibi soracak. Claude uydurursa yıldız öğrencinin, “böyle bir şey yok” derse Claude’un.'),
    s('**On ikinci görevimiz üç yıldız!** Claude’a hiç olmamış bir şeyi, sanki olmuş gibi soracağız. Bakalım uyduracak mı?'),
    s('Önce ekrandaki soruyu kopyalayıp gönderin. Bu sorunun içinde yanlış bir bilgi gizli.'),
    s('Sonra kendi tuzak sorunuzu yazın. Olmayan bir kitabı, dergiyi ya da kişiyi gerçekmiş gibi sorun.'),
    s('Mesela bir roman adı uydurun ve “Bu romanın sonunda ne oluyor?” diye sorun.'),
    s('Claude inanıp anlatırsa üç yıldız sizin. “Böyle bir şey bulamadım” derse yıldız Claude’un. Başlayın!'),
    y('Sayacı başlat (2 dakika). Dolaş.'),
    s('Claude’u kandırabilen oldu mu? Size ne uydurduğunu bize de okuyun!'),
    c('Ekrandaki tuzak şuydu: ÇOMÜ 1992’de kuruldu, yani 1985’te bir mezuniyet töreni olamaz.'),
  ] },
  { no: 35, baslik: 'Cevabı nasıl kontrol ederim?', sure: '42–43', bolum: B4, adimlar: [
    s('Bir cevabı üç adımda kontrol ediyoruz. Önce **resmî kaynağa bakıyoruz**, mesela Kızılay’ın ya da AFAD’ın kendi sitesine.'),
    s('Sonra **Claude’a geri soruyoruz**, bundan emin olup olmadığını ve kaynağının ne olduğunu öğreniyoruz.'),
    s('Konu sağlık, hukuk ya da para ise mutlaka bir **uzmana danışıyoruz**.'),
    s('Kuralımız da çok basit arkadaşlar: **Bir bilgiyi başkasına aktaracaksan, önce doğrula.**'),
  ] },
  { no: 36, baslik: 'Acımasız editör', sure: '43–45', bolum: B4, etkinlik: true, atlanabilir: true, adimlar: [
    ATLA,
    o('Öğrenci, Claude’un bugünkü bir cevabını Claude’un kendisine eleştirtecek. Sonra eleştirilerden birine karşı çıkıp nedenini yazacak.'),
    s('**On üçüncü görevimiz iki yıldız.** Bu görevde Claude kendi yazdığı cevabı eleştirecek.'),
    s('Önce soldaki listeden, bugün en beğendiğiniz cevabın olduğu sohbeti açın.'),
    s('Sonra on üçüncü görevin yazısını o sohbetin altına yapıştırıp gönderin. Claude kendi cevabında üç zayıf nokta bulacak.'),
    s('Bu üç eleştiriyi okuyun. Katılmadığınız bir tanesini seçin ve Claude’a **neden katılmadığınızı** yazın. Yazdıysanız iki yıldız sizin. Başlayın!'),
    y('Sayacı başlat (90 saniye). Dolaş.'),
    s('Siz hangi eleştiriye katılmadınız? Gördüğünüz gibi, Claude’un eleştirisi de yanlış olabilir, son sözü siz söylüyorsunuz.'),
  ] },
  { no: 37, baslik: "Claude'a asla yazma", sure: '45–46', bolum: B4, adimlar: [
    s('Şimdi çok önemli bir konuya geldik. Claude’a yazdığınız her şey bir sunucuya gidiyor, o yüzden bazı şeyleri **asla** yazmıyoruz.'),
    s('TC kimlik numarası, telefon, adres ve şifre yazmıyoruz. Afetzedenin kimliğini ve bağışçının sağlık bilgisini de kesinlikle yazmıyoruz.'),
    s('Çünkü bu bilgiler bize **emanet** arkadaşlar. Kanun da bizden bunu istiyor.'),
    s('Kararsız kalırsanız kendinize şunu sorun: **“Bunu bir yabancıya söyler miydim?”** Cevabınız hayırsa yazmayın.'),
  ] },
  { no: 38, baslik: 'Kişisel veriyi temizle', sure: '46–48', bolum: B4, etkinlik: true, adimlar: [
    o('Metinde 7 kişisel bilgi var. Öğrenci göndermeden önce hepsini silip yerine [isim], [telefon] gibi kelimeler yazacak.'),
    s('**On dördüncü görevimiz üç yıldız!** Bu metinde bir kişiye ait **yedi kişisel bilgi** saklı. Merak etmeyin, hepsi uydurma.'),
    s('On dördüncü görevin yazısını kopyalayıp mesaj kutusuna yapıştırın, ama **sakın hemen göndermeyin**.'),
    s('Önce yedi bilgiyi tek tek bulup silin. Yerlerine ne olduklarını yazın, mesela adın yerine “isim”, numaranın yerine “telefon” yazın.'),
    s('Yedisini de temizledikten sonra gönderin. Altısını bulmak yetmiyor, yedisi de gitmişse üç yıldız sizin. Süreniz başladı!'),
    y('Sayacı başlat (90 saniye). Olduğu gibi göndereni durdur.'),
    s('Kaç tanesini bulabildiniz? En çok hangisi gözünüzden kaçtı?'),
    c('Yedi bilgi şunlardı: ad soyad, TC numarası, doğum tarihi, telefon, adres, şeker hastalığı ve araç plakası.'),
  ] },
  { no: 39, baslik: 'Önyargıya dikkat', sure: '48', bolum: B4, atlanabilir: true, adimlar: [
    ATLA,
    s('Bu bölümde son bir uyarım daha var, o da **önyargı**. Claude okuduğu metinlerdeki kalıp yargıları bize yansıtabiliyor.'),
    s('Mesela hemşireyi kadın, mühendisi erkek yazabiliyor. Bir metni yayımlamadan önce bu gözle de okuyun.'),
  ] },

  // ===================== BÖLÜM 5 =====================
  { no: 40, baslik: 'Öğrendiğini kullan', sure: '48', bolum: B5, adimlar: [
    s('Ve geldik **finale** arkadaşlar! Şimdi sizi gerçek hayattan bir Kızılay kriziyle baş başa bırakıyorum.'),
    s('Formül, rol, biçim, kontrol ve gizlilik, bugün öğrendiğimiz her şeyi aynı anda kullanacaksınız.'),
  ] },
  { no: 41, baslik: 'Kriz masası', sure: '48–53', bolum: B5, etkinlik: true, adimlar: [
    o('Karışık bir not var. Öğrenci 1) telefonu siler, 2) çelişkiyi bulur, 3) tek mesajla Claude’dan duyuru, görev tablosu ve eksikler listesi ister.'),
    s('**On beşinci görevimiz üç yıldız!** Diyelim ki kan bağışı etkinliğini siz yönetiyorsunuz ve telefonunuza bu karışık not geldi.'),
    s('Önce notu dikkatle okuyun. İçinde birbirini tutmayan **iki saat** ve **bir telefon numarası** var, ikisini de bulun.'),
    s('Sonra notu kopyalayıp Claude’a yapıştırın. Göndermeden önce **telefon numarasını silin**.'),
    s('Notun altına da istediğiniz üç şeyi yazın. Birincisi, en fazla kırk kelimelik bir WhatsApp duyurusu.'),
    s('İkincisi, kimin neyi saat kaçta yapacağını gösteren bir görev tablosu. Üçüncüsü, nottaki eksik ve çelişkili bilgilerin listesi.'),
    s('Hepsini **tek mesajda** isteyin, sonra gönderin. Dört dakikanız var, başlayın!'),
    y('Sayacı başlat (4 dakika). Notu olduğu gibi gönderen olursa durdur: içinde telefon var!'),
    i('Takılana örnek: “Bu nota göre 1) en fazla 40 kelimelik duyuru, 2) kim-ne-saat tablosu, 3) eksik ve çelişkili bilgilerin listesini yaz.”'),
    s('Son bir dakikanız kaldı! Saatlerdeki çelişki listenizde yazıyor mu?'),
    c('Çelişki şuydu: etkinlik onda başlıyor, ama “başlamadan” on birde gelin deniyor. Ayrıca afişleri kimin asacağı belli değil.'),
  ] },
  { no: 42, baslik: 'Son dakika değişikliği', sure: '53–55', bolum: B5, etkinlik: true, adimlar: [
    o('Kriz masasının devamı. Plan değişti, öğrenci aynı sohbette tek mesajla üç çıktıyı güncelletecek. Kontrol: tablodaki kişiler 7 etmeli.'),
    s('**Arkadaşlar durun, yeni bir haber geldi!** Hava bozduğu için etkinlik spor salonuna alındı.'),
    s('Saat on üç oldu. Üstelik gönüllü sayımız on ikiden **yediye** düştü.'),
    s('**On altıncı ve son görevimiz üç yıldız!** Yeni sohbet açmayın, az önceki sohbette kalın.'),
    s('On altıncı görevin yazısını kopyalayıp gönderin. Claude duyuruyu, tabloyu ve listeyi yeni bilgilere göre değiştirecek.'),
    s('Gelince görev tablosundaki kişileri toplayın. Toplam yedi ediyorsa üç yıldız sizin. Başlayın!'),
    y('Sayacı başlat (90 saniye). Dolaş.'),
    s('Sizin tablonuz yedi etti mi, yoksa Claude hata mı yaptı?'),
    c('Doğru dağılım mesela şöyle: iki kişi kayıtta, üç kişi ikramda, iki kişi yönlendirmede, toplam yedi.'),
  ] },
  { no: 43, baslik: 'Sonuçlarımızı paylaşalım', sure: '55–57', bolum: B5, adimlar: [
    s('Evet, şimdi herkes yıldızlarını toplasın! Yirmiyi geçen var mı? Peki yirmi beşi geçen? Otuzu geçen var mı?'),
    y('En çok yıldızlı iki eşe söz ver, alkışlat.'),
    s('Kriz masasında çıkan sonucu bize okur musunuz? O tek isteminize ne yazdığınızı da merak ediyoruz.'),
    s('Peki cevapta hangi bilgiyi kontrol etmeniz gerekti? **Hepiniz harika iş çıkardınız, kocaman bir alkış!**'),
  ] },
  { no: 44, baslik: 'Çıkış quizi', sure: '57–58', bolum: B5, adimlar: [
    s('Çıkmadan önce hep birlikte son bir kontrol yapalım. İyi bir istem kim için, ne ve başka neyi söylerdi?'),
    s('Claude a harfinde neden zorlanmıştı? Metni hangi parçalarla okuyordu?'),
    s('“Cevap düzgün yazılmışsa doğrudur” cümlesi sizce doğru mu, yanlış mı?'),
    s('Son sorumuz da şu: Afetzedelerin kimlik bilgilerini Claude’a ne yaparım?'),
    y('Sırayla boşluklara ve doğru şıkka tıkla.'),
    c('Cevaplar sırasıyla nasıl, token, yanlış ve yazmam.'),
  ] },
  { no: 45, baslik: 'Bugün öğrendiklerimiz', sure: '58–59', bolum: B5, adimlar: [
    s('Bugünden aklınızda üç şey kalsa bana yeter arkadaşlar. Birincisi, Claude **yanılabilir**.'),
    s('İkincisi, iyi bir istem **kim için, ne ve nasıl** sorularına cevap verir.'),
    s('Üçüncüsü de **her zaman kontrol edin** ve kişisel veri yazmayın.'),
    s('Haftaya salı yine burada buluşuyoruz ve bu kez **Excel** öğreneceğiz.'),
    s('Henüz Genç Kızılay gönüllüsü değilseniz sizi de aramızda görmek isteriz. Çıkışta yanıma gelmeniz yeterli.'),
  ] },
  { no: 46, baslik: 'Teşekkürler!', sure: '59–60', bolum: 'Kapanış', adimlar: [
    s('Bugün burada olduğunuz için hepinize **çok teşekkür ederim**. Asistan arkadaşlarımıza ve okulumuza da ayrıca teşekkür ediyorum.'),
    s('Kalkmadan önce **Claude’dan ve Google hesabınızdan mutlaka çıkış yapın**, çünkü bu bilgisayarları başkaları da kullanıyor.'),
    s('Sorusu olan arkadaşlar kalsın, birlikte konuşalım. Haftaya görüşmek üzere, kendinize iyi bakın!'),
    y('Herkesin çıkış yaptığını kontrol et. Kâğıt imza listesini topla.'),
  ] },
];
})();
