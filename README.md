# KolayKod – Çocuklar İçin Online Kodlama Akademisi

7–15 yaş arası çocuklara online kodlama eğitimi veren kurgusal bir akademinin web sitesi ve yönetim paneli.

**Canlı demo:** https://kolaykod.netlify.app

![KolayKod ana sayfa](screenshots/anasayfa.png)

## Projenin amacı

Bu projeyi, uçtan uca bir kurumsal web sitesinin ön yüzünü geliştirebildiğimi göstermek için hazırladım. Hazır bir Bootstrap şablonundan yola çıkarak siteyi baştan sona bir eğitim markasına göre uyarladım: renkler, tipografi, içerik ve sayfa yapısı tamamen yeniden düzenlendi.

Şablonda yalnızca birkaç tanıtım sayfası vardı. Yönetim paneli, istatistik sayfası, kurs filtreleme, kayıt ve iletişim formları, duyuru sistemi gibi bölümleri projeye kendim ekledim. Amacım responsive tasarım, kullanıcı deneyimi, form doğrulama, veri görselleştirme ve JavaScript ile dinamik içerik yönetimi konularındaki becerilerimi tek bir projede göstermekti.

## Sayfalar

| Sayfa | İçerik |
|---|---|
| Ana Sayfa | Otomatik geçişli kurs slider'ı, son duyurular (modal pencerede detay), kurs kartları, deneme dersi formu, veli yorumları |
| Hakkımızda | Akademinin hikayesi, öne çıkan özellikler, eğitmen kadrosu |
| Misyon-Vizyon | Misyon, vizyon ve kurum değerleri |
| Kurslarımız | Tüm kurslar, kategori ve yaşa göre filtreleme, kurs karşılaştırma tablosu |
| Kurs detay (3 sayfa) | Açıklama, özellik tablosu, fiyat, görsel galeri, açılır müfredat |
| Birimlerimiz (3 sayfa) | Eğitim, Müfredat ve Veli & Öğrenci Destek birimleri |
| Duyurular | Tüm duyurular yeniden eskiye sıralı, kategori filtresi, PDF / Word / görsel ekler |
| Rakamlarla KolayKod | Sayaç animasyonları ve Chart.js ile 7 farklı grafik |
| İletişim | Google Haritalar, şikayet ve öneri formu |
| Kayıt Ol | Kurs kaydı ve ücretsiz deneme dersi başvuru formu |

## Öne çıkan özellikler

- Tüm sayfalar mobil uyumlu (Bootstrap 4 grid yapısı)
- Ana sayfada otomatik dönen, tıklanınca ilgili kurs sayfasına giden slider
- Duyuruların detayları modal pencerede açılıyor, ekler indirilebiliyor
- Duyurular ve kurslar için JavaScript ile filtreleme
- Kayıt formunda seçilen kurs ve yaş uyumu kontrolü, URL parametresiyle kursun otomatik seçilmesi (`kayit.html?kurs=python`)
- İletişim formu sunucu kodu olmadan FormSubmit ile müşteri ilişkileri temsilcisinin e-postasına gidiyor
- Rakamlarla sayfasındaki grafik verileri yönetim panelinden değiştirilebiliyor
- Tıklanabilir alanlarda küçük hover animasyonları, form doğrulama mesajları

## Yönetim paneli

`/admin/giris.html` adresinden giriş yapılıyor.

```
Kullanıcı adı: admin
Şifre:         kolaykod2026
```

Panelde gösterge ekranı (özet kartlar ve grafikler), slider / kurs / duyuru yönetimi (ekleme, düzenleme, silme, arama), sayfa içerikleri, istatistik verileri, iletişim formundan gelen mesajlar, kayıt başvuruları ve site ayarları bulunuyor.

> Projede sunucu tarafı kod yazılmaması istendiği için panel verileri tarayıcının `localStorage` alanında tutuluyor. Giriş kontrolü de bu yüzden sadece demo amaçlı. Gerçek bir sistemde bu kısmın bir backend ve veritabanı ile çalışması gerekir.

## Kullanılan teknolojiler

- HTML5, CSS3
- Bootstrap 4
- JavaScript, jQuery
- Chart.js
- Owl Carousel, Lightbox
- Font Awesome
- FormSubmit (form gönderimi)
- Netlify (yayın)

## Proje yapısı

```
├── index.html
├── hakkimizda.html, misyon-vizyon.html
├── kurslarimiz.html, kurs-scratch.html, kurs-python.html, kurs-robotik.html
├── birim-egitim.html, birim-mufredat.html, birim-destek.html
├── duyurular.html, rakamlarla.html, iletisim.html, kayit.html
├── admin/          yönetim paneli (sayfalar, css, js)
├── css/            site stilleri
├── js/             şablonun ana script dosyası
├── img/            görseller
├── files/          duyuru ekleri (PDF, Word)
└── lib/            harici kütüphaneler
```

## Bilgisayarda çalıştırma

Herhangi bir kurulum gerekmiyor. Repoyu indirip `index.html` dosyasını açmak yeterli. Formların ve grafiklerin düzgün çalışması için VS Code **Live Server** eklentisi gibi basit bir yerel sunucu ile açmanızı öneririm.

```bash
git clone https://github.com/GambitKamil/kolaykod.git
```

## Notlar

- KolayKod kurgusal bir firmadır. Sitedeki kişi isimleri, fiyatlar ve istatistikler örnek verilerdir.
- Görseller Pexels ve Unsplash üzerindeki ücretsiz fotoğraflardan alınmıştır.

## Şablon ve lisans

Site, [HTML Codex](https://htmlcodex.com) tarafından hazırlanan ve [ThemeWagon](https://themewagon.com) üzerinden dağıtılan **KidKinder** şablonu temel alınarak geliştirildi. Şablonun lisansı gereği footer'daki tasarımcı bağlantısı korunmuştur.

## İletişim

**Magomedkamil Kamilov**
Kocaeli Üniversitesi – Bilişim Sistemleri Mühendisliği

[LinkedIn](https://linkedin.com/in/magomedkamil-kamilov) · [GitHub](https://github.com/GambitKamil)
