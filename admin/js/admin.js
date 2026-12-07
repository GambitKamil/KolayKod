/* ==========================================================
   KolayKod Yönetim Paneli - admin.js
   Sunucu tarafı kod YOKTUR. Tüm veriler tarayıcının
   localStorage alanında JSON olarak saklanır.
   ========================================================== */
(function ($) {
  "use strict";

  var KK = (window.KK = {});

  /* ---------------- Oturum ---------------- */
  KK.cikis = function () {
    sessionStorage.removeItem("kk_admin");
    location.href = "giris.html";
  };

  /* ---------------- Depolama ---------------- */
  KK.oku = function (anahtar, varsayilan) {
    var ham = localStorage.getItem(anahtar);
    if (ham === null) {
      if (varsayilan !== undefined) KK.yaz(anahtar, varsayilan);
      return varsayilan === undefined ? null : JSON.parse(JSON.stringify(varsayilan));
    }
    try {
      return JSON.parse(ham);
    } catch (e) {
      return varsayilan;
    }
  };

  KK.yaz = function (anahtar, deger) {
    try {
      localStorage.setItem(anahtar, JSON.stringify(deger));
      return true;
    } catch (e) {
      KK.bildir("Tarayıcı depolama alanı doldu. Daha küçük dosyalar yükleyin.", "danger");
      return false;
    }
  };

  /* ---------------- Yardımcılar ---------------- */
  KK.esc = function (s) {
    return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  KK.yeniId = function () {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  };

  KK.tarihTR = function (iso) {
    if (!iso) return "";
    var p = String(iso).split("-");
    return p.length === 3 ? p[2] + "." + p[1] + "." + p[0] : iso;
  };

  KK.bildir = function (mesaj, tur) {
    var kutu = $(".bildirim-kutu");
    if (!kutu.length) kutu = $('<div class="bildirim-kutu"></div>').appendTo("body");
    var ikon = tur === "danger" ? "fa-exclamation-circle" : tur === "warning" ? "fa-exclamation-triangle" : "fa-check-circle";
    var el = $('<div class="alert alert-' + (tur || "success") + '"><i class="fa ' + ikon + ' mr-2"></i>' + KK.esc(mesaj) + "</div>").appendTo(kutu);
    setTimeout(function () {
      el.fadeOut(300, function () {
        el.remove();
      });
    }, 3200);
  };

  KK.onay = function (mesaj, evet) {
    var m = $("#onayModal");
    if (!m.length) {
      m = $(
        '<div class="modal fade" id="onayModal" tabindex="-1" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-sm"><div class="modal-content">' +
          '<div class="modal-body text-center p-4"><i class="fa fa-trash-alt fa-2x text-danger mb-3"></i><p class="onay-metin mb-0"></p></div>' +
          '<div class="modal-footer justify-content-center border-0 pt-0"><button type="button" class="btn btn-light" data-dismiss="modal">Vazgeç</button>' +
          '<button type="button" class="btn btn-danger onay-evet">Evet, sil</button></div></div></div></div>'
      ).appendTo("body");
    }
    m.find(".onay-metin").text(mesaj);
    m.find(".onay-evet")
      .off("click")
      .on("click", function () {
        m.modal("hide");
        evet();
      });
    m.modal("show");
  };

  KK.detayModal = function (baslik, govdeHtml, altHtml) {
    var m = $("#detayModal");
    if (!m.length) {
      m = $(
        '<div class="modal fade" id="detayModal" tabindex="-1" aria-hidden="true"><div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"><div class="modal-content">' +
          '<div class="modal-header"><h5 class="modal-title"></h5><button type="button" class="close" data-dismiss="modal" aria-label="Kapat">&times;</button></div>' +
          '<div class="modal-body"></div><div class="modal-footer"></div></div></div></div>'
      ).appendTo("body");
    }
    m.find(".modal-title").text(baslik);
    m.find(".modal-body").html(govdeHtml);
    m.find(".modal-footer").html((altHtml || "") + '<button type="button" class="btn btn-secondary" data-dismiss="modal">Kapat</button>');
    m.modal("show");
    return m;
  };

  /* ---------------- Dosyalar ---------------- */
  var MAKS_BOYUT = 700 * 1024; // 700 KB üzeri dosyaların yalnızca adı saklanır

  KK.dosyaOku = function (dosya) {
    return new Promise(function (coz) {
      var kayit = { ad: dosya.name, tip: dosya.type, boyut: dosya.size, veri: null };
      if (dosya.size > MAKS_BOYUT) {
        KK.bildir(dosya.name + " büyük olduğu için yalnızca adı kaydedildi (sunucu yok).", "warning");
        return coz(kayit);
      }
      var okuyucu = new FileReader();
      okuyucu.onload = function () {
        kayit.veri = okuyucu.result;
        coz(kayit);
      };
      okuyucu.onerror = function () {
        coz(kayit);
      };
      okuyucu.readAsDataURL(dosya);
    });
  };

  KK.dosyaIkon = function (ad) {
    var uzanti = String(ad).split(".").pop().toLowerCase();
    if (uzanti === "pdf") return "fa-file-pdf text-danger";
    if (uzanti === "doc" || uzanti === "docx") return "fa-file-word text-primary";
    if (["jpg", "jpeg", "png", "gif", "webp", "svg"].indexOf(uzanti) > -1) return "fa-file-image text-success";
    return "fa-file text-secondary";
  };

  KK.dosyaKaynak = function (d) {
    return d ? d.veri || d.yol || "" : "";
  };

  KK.dosyaLink = function (d) {
    var kaynak = KK.dosyaKaynak(d);
    var ikon = '<i class="fa ' + KK.dosyaIkon(d.ad) + ' mr-1"></i>';
    if (!kaynak) return '<span class="dosya-link text-muted" title="Yalnızca dosya adı kaydedildi">' + ikon + KK.esc(d.ad) + "</span>";
    return '<a class="dosya-link" href="' + KK.esc(kaynak) + '" download="' + KK.esc(d.ad) + '" target="_blank">' + ikon + KK.esc(d.ad) + "</a>";
  };

  /* ---------------- Form alanı üretici ---------------- */
  function alanHtml(a) {
    var id = "f_" + a.ad;
    var zorunlu = a.zorunlu ? " required" : "";
    var yildiz = a.zorunlu ? " *" : "";
    var h = '<div class="form-group ' + (a.genislik || "col-12") + '"><label for="' + id + '">' + KK.esc(a.etiket) + yildiz + "</label>";

    if (a.tip === "textarea") {
      h += '<textarea class="form-control" id="' + id + '" rows="' + (a.satir || 4) + '"' + zorunlu + "></textarea>";
    } else if (a.tip === "select") {
      h += '<select class="custom-select" id="' + id + '"' + zorunlu + ">";
      a.secenekler.forEach(function (s) {
        h += "<option>" + KK.esc(s) + "</option>";
      });
      h += "</select>";
    } else if (a.tip === "dosya") {
      h +=
        '<div class="custom-file"><input type="file" class="custom-file-input" id="' + id + '"' +
        (a.coklu ? " multiple" : "") + (a.kabul ? ' accept="' + a.kabul + '"' : "") + ">" +
        '<label class="custom-file-label" for="' + id + '" data-browse="Seç">' + (a.coklu ? "Dosyaları seçin..." : "Dosya seçin...") + "</label></div>" +
        '<div class="mevcut-dosyalar" id="m_' + a.ad + '"></div>';
    } else {
      h += '<input type="' + (a.tip || "text") + '" class="form-control" id="' + id + '"' + (a.ornek ? ' placeholder="' + KK.esc(a.ornek) + '"' : "") + (a.adim ? ' step="' + a.adim + '"' : "") + zorunlu + ">";
    }
    if (a.ipucu) h += '<small class="form-text text-muted">' + a.ipucu + "</small>";
    h += '<div class="invalid-feedback">Bu alan zorunludur.</div></div>';
    return h;
  }

  function dosyaEtiketBagla(form) {
    form.on("change", ".custom-file-input", function () {
      var adlar = Array.prototype.map.call(this.files, function (f) {
        return f.name;
      });
      $(this).next(".custom-file-label").text(adlar.length ? adlar.join(", ") : "Dosya seçin...");
    });
  }

  /* =========================================================
     CRUD MOTORU  (Slider, Kurslar, Duyurular)
     ========================================================= */
  KK.crud = function (ay) {
    var kayitlar = KK.oku(ay.anahtar, ay.varsayilan || []);
    var duzenlenenId = null;
    var form = $("#crudForm");
    var tablo = $("#crudTablo");

    // Formu oluştur
    var h = '<div class="form-row">';
    ay.alanlar.forEach(function (a) {
      h += alanHtml(a);
    });
    h += "</div>";
    h += '<div class="d-flex"><button type="submit" class="btn btn-primary px-4 mr-2"><i class="fa fa-save mr-1"></i> <span class="kaydet-yazi">Kaydet</span></button>';
    h += '<button type="button" class="btn btn-light px-4 iptal-btn d-none">İptal</button></div>';
    form.html(h).attr("novalidate", "novalidate");
    dosyaEtiketBagla(form);

    function formuSifirla() {
      duzenlenenId = null;
      form[0].reset();
      form.removeClass("was-validated");
      form.find(".custom-file-label").text("Dosya seçin...");
      form.find(".mevcut-dosyalar").empty();
      $("#formBaslik").text("Yeni " + ay.kayitAdi + " Ekle");
      form.find(".kaydet-yazi").text("Kaydet");
      form.find(".iptal-btn").addClass("d-none");
      form.closest(".admin-kart").removeClass("duzenleniyor");
    }

    form.find(".iptal-btn").on("click", formuSifirla);

    form.on("submit", function (e) {
      e.preventDefault();
      if (!this.checkValidity()) {
        form.addClass("was-validated");
        KK.bildir("Lütfen zorunlu alanları doldurun.", "warning");
        return;
      }
      var eski = duzenlenenId
        ? kayitlar.filter(function (k) {
            return k.id === duzenlenenId;
          })[0]
        : null;
      var yeni = { id: duzenlenenId || KK.yeniId() };
      var bekleyen = [];

      ay.alanlar.forEach(function (a) {
        var el = $("#f_" + a.ad);
        if (a.tip === "dosya") {
          var dosyalar = el[0].files;
          if (dosyalar.length) {
            bekleyen.push(
              Promise.all(Array.prototype.map.call(dosyalar, KK.dosyaOku)).then(function (liste) {
                yeni[a.ad] = liste;
              })
            );
          } else {
            yeni[a.ad] = eski && eski[a.ad] ? eski[a.ad] : [];
          }
        } else if (a.tip === "number") {
          yeni[a.ad] = el.val() === "" ? "" : +el.val();
        } else {
          yeni[a.ad] = $.trim(el.val());
        }
      });

      Promise.all(bekleyen).then(function () {
        if (duzenlenenId) {
          kayitlar = kayitlar.map(function (k) {
            return k.id === duzenlenenId ? yeni : k;
          });
        } else {
          kayitlar.unshift(yeni);
        }
        if (KK.yaz(ay.anahtar, kayitlar)) {
          KK.bildir(ay.kayitAdi + (duzenlenenId ? " güncellendi." : " eklendi."));
          formuSifirla();
          tabloyuCiz();
          if (ay.degisince) ay.degisince(kayitlar);
        }
      });
    });

    function duzenle(id) {
      var k = kayitlar.filter(function (x) {
        return x.id === id;
      })[0];
      if (!k) return;
      formuSifirla();
      duzenlenenId = id;
      ay.alanlar.forEach(function (a) {
        if (a.tip === "dosya") {
          var liste = k[a.ad] || [];
          if (liste.length) {
            $("#m_" + a.ad).html(
              "<small class='text-muted'>Mevcut: </small>" + liste.map(KK.dosyaLink).join("") +
                "<br><small class='text-muted'>Yeni dosya seçmezseniz mevcut dosyalar korunur.</small>"
            );
          }
        } else {
          $("#f_" + a.ad).val(k[a.ad]);
        }
      });
      $("#formBaslik").text(ay.kayitAdi + " Düzenle");
      form.find(".kaydet-yazi").text("Güncelle");
      form.find(".iptal-btn").removeClass("d-none");
      form.closest(".admin-kart").addClass("duzenleniyor");
      $("html, body").animate({ scrollTop: form.closest(".admin-kart").offset().top - 90 }, 300);
    }

    function goruntule(id) {
      var k = kayitlar.filter(function (x) {
        return x.id === id;
      })[0];
      if (!k) return;
      var govde = '<dl class="row mb-0">';
      ay.alanlar.forEach(function (a) {
        var deger = k[a.ad];
        var html;
        if (a.tip === "dosya") {
          html = deger && deger.length ? deger.map(KK.dosyaLink).join("<br>") : "<span class='text-muted'>—</span>";
          var ilk = deger && deger.length ? deger[0] : null;
          if (ilk && (/image/.test(ilk.tip || "") || /\.(png|jpe?g|gif|webp|svg)$/i.test(ilk.ad))) {
            html = '<img src="' + KK.esc(KK.dosyaKaynak(deger[0])) + '" class="img-fluid rounded mb-2" style="max-height:180px" alt=""><br>' + html;
          }
        } else if (a.tip === "date") {
          html = KK.esc(KK.tarihTR(deger));
        } else {
          html = KK.esc(deger).replace(/\n/g, "<br>") || "<span class='text-muted'>—</span>";
        }
        govde += '<dt class="col-sm-4">' + KK.esc(a.etiket) + '</dt><dd class="col-sm-8">' + html + "</dd>";
      });
      govde += "</dl>";
      KK.detayModal(k[ay.baslikAlan] || ay.kayitAdi, govde);
    }

    function sil(id) {
      var k = kayitlar.filter(function (x) {
        return x.id === id;
      })[0];
      KK.onay('"' + (k ? k[ay.baslikAlan] : "") + '" kaydı silinsin mi?', function () {
        kayitlar = kayitlar.filter(function (x) {
          return x.id !== id;
        });
        KK.yaz(ay.anahtar, kayitlar);
        if (duzenlenenId === id) formuSifirla();
        tabloyuCiz();
        KK.bildir(ay.kayitAdi + " silindi.");
        if (ay.degisince) ay.degisince(kayitlar);
      });
    }

    function tabloyuCiz() {
      var aranan = ($("#crudAra").val() || "").toLocaleLowerCase("tr-TR");
      var liste = kayitlar.slice();
      if (ay.sirala) liste.sort(ay.sirala);
      if (aranan) {
        liste = liste.filter(function (k) {
          return JSON.stringify(
            ay.alanlar
              .filter(function (a) {
                return a.tip !== "dosya";
              })
              .map(function (a) {
                return k[a.ad];
              })
          )
            .toLocaleLowerCase("tr-TR")
            .indexOf(aranan) > -1;
        });
      }
      $("#kayitSayisi").text(kayitlar.length);

      var h = "<thead><tr>";
      ay.sutunlar.forEach(function (s) {
        h += "<th>" + s.baslik + "</th>";
      });
      h += '<th class="text-right">İşlem</th></tr></thead><tbody>';
      if (!liste.length) {
        h += '<tr><td colspan="' + (ay.sutunlar.length + 1) + '"><div class="bos-durum"><i class="fa fa-inbox"></i>Kayıt bulunamadı.</div></td></tr>';
      }
      liste.forEach(function (k) {
        h += "<tr>";
        ay.sutunlar.forEach(function (s) {
          h += "<td>" + s.goster(k) + "</td>";
        });
        h +=
          '<td class="text-right text-nowrap">' +
          '<button class="btn btn-light islem-btn mr-1" data-islem="gor" data-id="' + k.id + '" title="Görüntüle"><i class="fa fa-eye"></i></button>' +
          '<button class="btn btn-light islem-btn mr-1 text-primary" data-islem="duzenle" data-id="' + k.id + '" title="Düzenle"><i class="fa fa-pen"></i></button>' +
          '<button class="btn btn-light islem-btn text-danger" data-islem="sil" data-id="' + k.id + '" title="Sil"><i class="fa fa-trash-alt"></i></button>' +
          "</td></tr>";
      });
      h += "</tbody>";
      tablo.html(h);
    }

    tablo.on("click", "[data-islem]", function () {
      var id = $(this).data("id");
      var islem = $(this).data("islem");
      if (islem === "duzenle") duzenle(id);
      else if (islem === "sil") sil(id);
      else goruntule(id);
    });
    $("#crudAra").on("input", tabloyuCiz);

    formuSifirla();
    tabloyuCiz();
  };

  /* =========================================================
     GELEN KUTUSU MOTORU  (Mesajlar, Başvurular)
     ========================================================= */
  KK.gelenKutusu = function (ay) {
    var kayitlar = KK.oku(ay.anahtar, ay.varsayilan || []);
    kayitlar.forEach(function (k) {
      if (!k.id) k.id = KK.yeniId();
    });
    KK.yaz(ay.anahtar, kayitlar);
    var tablo = $("#kutuTablo");

    function durumRozet(d) {
      var sinif = d === "Yeni" ? "rozet-yeni" : d === "Okundu" || d === "Arandı" ? "rozet-okundu" : "rozet-yanit";
      return '<span class="rozet ' + sinif + '">' + KK.esc(d) + "</span>";
    }

    function ciz() {
      var aranan = ($("#kutuAra").val() || "").toLocaleLowerCase("tr-TR");
      var filtre = $("#kutuFiltre").val() || "";
      var liste = kayitlar.filter(function (k) {
        var metinUygun = !aranan || JSON.stringify(k).toLocaleLowerCase("tr-TR").indexOf(aranan) > -1;
        var filtreUygun = !filtre || k[ay.filtreAlan] === filtre || k.durum === filtre;
        return metinUygun && filtreUygun;
      });
      $("#kayitSayisi").text(kayitlar.length);
      $("#yeniSayisi").text(
        kayitlar.filter(function (k) {
          return k.durum === "Yeni";
        }).length
      );

      var h = "<thead><tr>";
      ay.sutunlar.forEach(function (s) {
        h += "<th>" + s.baslik + "</th>";
      });
      h += '<th>Durum</th><th class="text-right">İşlem</th></tr></thead><tbody>';
      if (!liste.length) {
        h += '<tr><td colspan="' + (ay.sutunlar.length + 2) + '"><div class="bos-durum"><i class="fa fa-inbox"></i>Kayıt bulunamadı.</div></td></tr>';
      }
      liste.forEach(function (k) {
        h += '<tr class="' + (k.durum === "Yeni" ? "satir-yeni" : "") + '">';
        ay.sutunlar.forEach(function (s) {
          h += "<td>" + s.goster(k) + "</td>";
        });
        h += "<td>" + durumRozet(k.durum) + "</td>";
        h +=
          '<td class="text-right text-nowrap">' +
          '<button class="btn btn-light islem-btn mr-1 text-primary" data-islem="gor" data-id="' + k.id + '" title="Görüntüle"><i class="fa fa-eye"></i></button>' +
          '<button class="btn btn-light islem-btn text-danger" data-islem="sil" data-id="' + k.id + '" title="Sil"><i class="fa fa-trash-alt"></i></button></td></tr>';
      });
      tablo.html(h + "</tbody>");
      menuRozetGuncelle();
    }

    function kaydet() {
      KK.yaz(ay.anahtar, kayitlar);
      ciz();
    }

    tablo.on("click", "[data-islem]", function () {
      var id = $(this).data("id");
      var k = kayitlar.filter(function (x) {
        return x.id === id;
      })[0];
      if (!k) return;
      if ($(this).data("islem") === "sil") {
        KK.onay("Bu kayıt silinsin mi?", function () {
          kayitlar = kayitlar.filter(function (x) {
            return x.id !== id;
          });
          kaydet();
          KK.bildir("Kayıt silindi.");
        });
        return;
      }
      // Görüntüle: yeni ise okundu yap
      if (k.durum === "Yeni") {
        k.durum = ay.durumlar[1];
        kaydet();
      }
      var govde = '<dl class="row mb-0">';
      ay.detay.forEach(function (d) {
        govde += '<dt class="col-sm-4">' + d.etiket + '</dt><dd class="col-sm-8">' + (KK.esc(k[d.ad]).replace(/\n/g, "<br>") || "—") + "</dd>";
      });
      govde += "</dl>";
      if (ay.ekBilgi) govde += ay.ekBilgi(k);
      govde += '<hr><label for="durumSec">Durumu güncelle</label><select class="custom-select" id="durumSec">';
      ay.durumlar.forEach(function (d) {
        govde += "<option" + (d === k.durum ? " selected" : "") + ">" + d + "</option>";
      });
      govde += "</select>";
      var alt = "";
      if (k.eposta) {
        alt =
          '<a class="btn btn-primary" href="mailto:' + KK.esc(k.eposta) + "?subject=" +
          encodeURIComponent("Re: " + (k[ay.baslikAlan] || "KolayKod")) + '"><i class="fa fa-reply mr-1"></i> E-posta ile Yanıtla</a>';
      }
      var m = KK.detayModal(k[ay.baslikAlan] || "Detay", govde, alt);
      m.find("#durumSec").on("change", function () {
        k.durum = this.value;
        kaydet();
        KK.bildir("Durum güncellendi: " + this.value);
      });
    });

    $("#kutuAra").on("input", ciz);
    $("#kutuFiltre").on("change", ciz);
    ciz();
  };

  /* =========================================================
     TEK KAYIT MOTORU  (Sayfa İçerikleri, Site Ayarları)
     ========================================================= */
  KK.tekKayit = function (ay) {
    var kayit = KK.oku(ay.anahtar, ay.varsayilan);
    var form = $("#tekForm");
    var h = '<div class="form-row">';
    ay.alanlar.forEach(function (a) {
      if (a.grup) h += '<div class="col-12"><h6 class="mt-3 mb-3 text-primary"><i class="fa ' + (a.ikon || "fa-angle-right") + ' mr-2"></i>' + a.grup + "</h6></div>";
      h += alanHtml(a);
    });
    h += "</div>";
    h += '<button type="submit" class="btn btn-primary px-4 mr-2"><i class="fa fa-save mr-1"></i> Değişiklikleri Kaydet</button>';
    h += '<button type="button" class="btn btn-light px-4 sifirla-btn">Varsayılana Dön</button>';
    form.html(h).attr("novalidate", "novalidate");

    function doldur() {
      ay.alanlar.forEach(function (a) {
        $("#f_" + a.ad).val(kayit[a.ad]);
      });
    }

    form.on("submit", function (e) {
      e.preventDefault();
      if (!this.checkValidity()) {
        form.addClass("was-validated");
        KK.bildir("Lütfen zorunlu alanları doldurun.", "warning");
        return;
      }
      ay.alanlar.forEach(function (a) {
        kayit[a.ad] = $.trim($("#f_" + a.ad).val());
      });
      kayit.guncelleme = new Date().toLocaleString("tr-TR");
      if (KK.yaz(ay.anahtar, kayit)) {
        KK.bildir("Değişiklikler kaydedildi.");
        $("#sonGuncelleme").text(kayit.guncelleme);
      }
    });

    form.find(".sifirla-btn").on("click", function () {
      KK.onay("Tüm alanlar varsayılan değerlere dönsün mü?", function () {
        kayit = JSON.parse(JSON.stringify(ay.varsayilan));
        KK.yaz(ay.anahtar, kayit);
        doldur();
        KK.bildir("Varsayılan değerler yüklendi.");
      });
    });

    $("#sonGuncelleme").text(kayit.guncelleme || "—");
    doldur();
  };

  /* ---------------- Menü rozeti (yeni mesaj/başvuru) ---------------- */
  function menuRozetGuncelle() {
    var m = (KK.oku("kk_mesajlar") || []).filter(function (k) {
      return k.durum === "Yeni";
    }).length;
    var b = (KK.oku("kk_basvurular") || []).filter(function (k) {
      return k.durum === "Yeni";
    }).length;
    $("#rozetMesaj").text(m).toggle(m > 0);
    $("#rozetBasvuru").text(b).toggle(b > 0);
  }
  KK.menuRozetGuncelle = menuRozetGuncelle;

  /* ---------------- Sayfa açılışı ---------------- */
  $(function () {
    // Aktif menü
    var sayfa = location.pathname.split("/").pop() || "index.html";
    $('.admin-menu a[href="' + sayfa + '"]').addClass("active");

    // Mobil menü
    $(".menu-ac").on("click", function () {
      $("body").toggleClass("menu-acik");
    });
    $(".admin-perde").on("click", function () {
      $("body").removeClass("menu-acik");
    });

    $(".cikis-btn").on("click", function (e) {
      e.preventDefault();
      KK.cikis();
    });

    $("#adminAdi").text(sessionStorage.getItem("kk_admin_ad") || "Admin");
    menuRozetGuncelle();
  });
})(jQuery);
