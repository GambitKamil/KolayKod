/* KolayKod Yönetim Paneli - varsayılan (örnek) veriler */

// ---- Varsayılan (örnek) veriler: sitedeki içeriklerle aynıdır ----
var VARSAYILAN_SLIDER = [
  { id: "s1", sira: 1, baslik: "Scratch ile Kodlama", ustBaslik: "7–10 yaş", aciklama: "Blok tabanlı kodlamayla ilk oyununu ve animasyonunu yap. Haftada 2 ders, tamamen online.", link: "kurs-scratch.html", durum: "Aktif", gorsel: [{ ad: "slide-1.jpg", yol: "../img/slide-1.jpg" }] },
  { id: "s2", sira: 2, baslik: "Python Programlama", ustBaslik: "11–15 yaş", aciklama: "Gerçek kod yazmayı öğren: oyunlar, hesap makineleri ve küçük yapay zeka projeleri geliştir.", link: "kurs-python.html", durum: "Aktif", gorsel: [{ ad: "slide-2.jpg", yol: "../img/slide-2.jpg" }] },
  { id: "s3", sira: 3, baslik: "Robotik Kodlama", ustBaslik: "9–14 yaş", aciklama: "Sanal robotları programla, sensörleri ve motorları kontrol etmeyi eğlenerek öğren.", link: "kurs-robotik.html", durum: "Aktif", gorsel: [{ ad: "slide-3.jpg", yol: "../img/slide-3.jpg" }] }
];

var VARSAYILAN_KURSLAR = [
  { id: "k1", ad: "Scratch ile Kodlama", kategori: "Blok Tabanlı Kodlama", yas: "7–10 yaş", sure: "8 hafta", ders: "16 ders (2×60 dk/hafta)", seviye: "Başlangıç", platform: "Scratch 3.0 (web)", kontenjan: 8, eskiFiyat: 3200, fiyat: 2400, sayfa: "kurs-scratch.html", aciklama: "Kodlamayla ilk kez tanışacak 7–10 yaş arası çocuklar için. Renkli kod bloklarıyla oyun, animasyon ve interaktif hikâyeler.", gorseller: [{ ad: "slide-1.jpg", yol: "../img/slide-1.jpg" }] },
  { id: "k2", ad: "Python Programlama", kategori: "Metin Tabanlı Kodlama", yas: "11–15 yaş", sure: "12 hafta", ders: "24 ders (2×60 dk/hafta)", seviye: "Başlangıç–Orta", platform: "Python 3 + online editör", kontenjan: 8, eskiFiyat: 4800, fiyat: 3600, sayfa: "kurs-python.html", aciklama: "Blok kodlamadan gerçek kod yazmaya geçiş. Hesap makinesi, tahmin oyunu, quiz ve sohbet botu projeleri.", gorseller: [{ ad: "slide-2.jpg", yol: "../img/slide-2.jpg" }] },
  { id: "k3", ad: "Robotik Kodlama", kategori: "Robotik & Yapay Zeka", yas: "9–14 yaş", sure: "10 hafta", ders: "20 ders (2×60 dk/hafta)", seviye: "Başlangıç", platform: "Online devre simülatörü", kontenjan: 8, eskiFiyat: 4000, fiyat: 3000, sayfa: "kurs-robotik.html", aciklama: "Sanal devre ortamında robot tasarımı; LED, motor ve sensörleri kodla kontrol etme.", gorseller: [{ ad: "slide-3.jpg", yol: "../img/slide-3.jpg" }] }
];

var VARSAYILAN_DUYURULAR = [
  { id: "d1", tarih: "2026-12-05", kategori: "Kampanya", baslik: "Yılbaşı Kampanyası: Tüm Kurslarda %25 İndirim", ozet: "31 Aralık'a kadar yapılan kayıtlarda geçerli.", icerik: "Yeni yıla kodlayarak girmeye ne dersiniz? KolayKod olarak 31 Aralık 2026 tarihine kadar yapılan tüm yeni kayıtlarda kurs ücretlerinde %25 indirim uyguluyoruz.", gorsel: [{ ad: "duyuru-1.jpg", yol: "../img/duyuru-1.jpg" }], pdf: [{ ad: "kampanya-kosullari.pdf", yol: "../files/kampanya-kosullari.pdf" }], word: [{ ad: "kayit-formu.docx", yol: "../files/kayit-formu.docx" }] },
  { id: "d2", tarih: "2026-11-28", kategori: "Etkinlik", baslik: "KolayKod Kış Hackathonu Başvuruları Açıldı", ozet: "9–15 yaş arası öğrencilerimiz takım olarak katılabilir.", icerik: "KolayKod Kış Hackathonu 27 Aralık 2026 Cumartesi günü online olarak gerçekleştirilecek! 9–15 yaş arası öğrencilerimiz 2–4 kişilik takımlar halinde yarışacak.", gorsel: [{ ad: "hackatohn.png", yol: "../img/hackatohn.png" }], pdf: [], word: [{ ad: "kayit-formu.docx", yol: "../files/kayit-formu.docx" }] },
  { id: "d3", tarih: "2026-11-20", kategori: "Duyuru", baslik: "Yarıyıl Tatili Kodlama Kampı Programı", ozet: "Ocak ayında 2 haftalık yoğunlaştırılmış online kamp.", icerik: "Yarıyıl tatilini verimli geçirmek isteyen öğrencilerimiz için 19–30 Ocak 2027 tarihleri arasında yoğunlaştırılmış online kodlama kampı düzenliyoruz.", gorsel: [{ ad: "duyuru-3.jpg", yol: "../img/duyuru-3.jpg" }], pdf: [], word: [{ ad: "kayit-formu.docx", yol: "../files/kayit-formu.docx" }] },
  { id: "d4", tarih: "2026-11-12", kategori: "Kampanya", baslik: "Kardeş İndirimi: İkinci Kardeşe %40", ozet: "Aynı aileden ikinci çocuğun kaydında %40 indirim.", icerik: "Kodlamayı aile boyu öğrenmek daha eğlenceli! Aynı aileden ikinci bir çocuğun kaydında kurs ücretine %40 indirim uyguluyoruz.", gorsel: [{ ad: "duyuru-4.jpg", yol: "../img/duyuru-4.jpg" }], pdf: [], word: [] },
  { id: "d5", tarih: "2026-11-05", kategori: "Duyuru", baslik: "Yeni Kurs: Yapay Zeka Dedektifleri Başlıyor", ozet: "10–15 yaş için yapay zekaya giriş kursu Ocak'ta başlıyor.", icerik: "Yeni kursumuz Yapay Zeka Dedektifleri ile çocuklarımız yapay zekanın nasıl öğrendiğini oyunlar ve deneylerle keşfedecek.", gorsel: [{ ad: "duyuru-5.jpg", yol: "../img/duyuru-5.jpg" }], pdf: [{ ad: "yapay-zeka-program.pdf", yol: "../files/yapay-zeka-program.pdf" }], word: [] },
  { id: "d6", tarih: "2026-10-29", kategori: "Duyuru", baslik: "Cumhuriyet Bayramı Ders Telafi Takvimi", ozet: "29 Ekim'de yapılamayan dersler 1 Kasım'da telafi edilecektir.", icerik: "29 Ekim Perşembe günü resmi tatil nedeniyle yapılamayan dersler, 1 Kasım 2026 Pazar günü aynı saatlerde telafi edilecektir.", gorsel: [{ ad: "duyuru-6.jpg", yol: "../img/duyuru-6.jpg" }], pdf: [], word: [] },
  { id: "d7", tarih: "2026-10-15", kategori: "Etkinlik", baslik: "Veli Webinarı: Çocuğum İçin Doğru Kodlama Yaşı", ozet: "Eğitmenlerimizle canlı soru-cevap webinarı.", icerik: "Ücretsiz veli webinarımız 15 Ekim 2026 Perşembe günü saat 20:00'de online olarak yapılacaktır.", gorsel: [{ ad: "duyuru-7.jpg", yol: "../img/duyuru-7.jpg" }], pdf: [], word: [] },
  { id: "d8", tarih: "2026-09-25", kategori: "Duyuru", baslik: "2026–2027 Güz Dönemi Kayıtları Tamamlandı", ozet: "Tüm gruplarımız doldu, yeni gruplar için ön kayıt açıktır.", icerik: "2026–2027 Güz Dönemi için açılan tüm gruplarımızın kontenjanı dolmuştur. Yeni açılacak gruplar için ön kayıt almaya devam ediyoruz.", gorsel: [{ ad: "duyuru-8.jpg", yol: "../img/duyuru-8.jpg" }], pdf: [], word: [] }
];

var VARSAYILAN_MESAJLAR = [
  { id: "m1", adSoyad: "Ayşe Demir", eposta: "ayse.demir@example.com", tur: "Öneri", baslik: "Hafta sonu sabah grubu açılabilir mi?", icerik: "Merhaba, kızım hafta içi okuldan dolayı yoğun. Python kursu için cumartesi sabah 10:00 grubu açılırsa çok seviniriz.", tarih: "04.12.2026 10:24:11", durum: "Yeni" },
  { id: "m2", adSoyad: "Mehmet Kaya", eposta: "mehmet.kaya@example.com", tur: "Şikâyet", baslik: "Ders bağlantısı geç geldi", icerik: "Dünkü Scratch dersine ait bağlantı ders saatinden sadece 2 dakika önce geldi. Bağlantıların daha erken gönderilmesini rica ederim.", tarih: "02.12.2026 18:05:43", durum: "Yanıtlandı" }
];

var VARSAYILAN_BASVURULAR = [
  { id: "KK-481203", tur: "Ücretsiz Deneme Dersi", ogrenciAd: "Deniz Arslan", yas: "9", kurs: "Scratch ile Kodlama (7–10 yaş)", saat: "Hafta sonu 11:00–12:00", veliAd: "Selin Arslan", telefon: "0532 000 00 00", eposta: "selin.arslan@example.com", not: "", tarih: "05.12.2026 14:12:09", durum: "Yeni" },
  { id: "KK-377519", tur: "Kurs Kaydı", ogrenciAd: "Emir Yıldız", yas: "13", kurs: "Python Programlama (11–15 yaş)", saat: "Hafta içi 19:00–20:00", veliAd: "Burak Yıldız", telefon: "0544 000 00 00", eposta: "burak.yildiz@example.com", not: "Daha önce Scratch kursu aldı.", tarih: "03.12.2026 09:41:30", durum: "Arandı" }
];

var VARSAYILAN_ISTATISTIK = {
  yillar: { etiket: ["2021", "2022", "2023", "2024", "2025", "2026"], deger: [320, 980, 1850, 2900, 3950, 4850] },
  kurslar: { etiket: ["Scratch", "Python", "Robotik", "Yapay Zeka"], deger: [1900, 1450, 1050, 450] },
  bolgeler: { etiket: ["Marmara", "İç Anadolu", "Ege", "Akdeniz", "Karadeniz", "Güneydoğu", "Doğu Anadolu"], deger: [1820, 860, 740, 520, 410, 280, 220] },
  aylik: { etiket: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"], deger: [3100, 3650, 3400, 3300, 3200, 2600, 4100, 3900, 3800, 4200, 4500, 4850] },
  yas: { etiket: ["7–9 yaş", "10–12 yaş", "13–15 yaş"], deger: [1350, 2050, 1450] },
  cinsiyet: { etiket: ["Kız", "Erkek"], deger: [2230, 2620] },
  memnuniyet: { etiket: ["İçerik", "Eğitmen", "Platform", "İletişim", "Fiyat"], deger: [4.8, 4.9, 4.6, 4.7, 4.5] }
};
