// public/js/app.js
// Sayfadaki butonlari ve formu backend API'sine baglar.
// fetch() = tarayicidan sunucuya istek gondermeye yarar.

// Backend API adresi (server.js'te tanimladik)
const API = "/api/ogrenciler";

// ---- Sayfadaki elemanlari bir kere bulup degiskenlere koyuyoruz ----
const form = document.getElementById("ogrenciForm");
const formBaslik = document.getElementById("formBaslik");
const kaydetBtn = document.getElementById("kaydetBtn");
const iptalBtn = document.getElementById("iptalBtn");
const tablo = document.getElementById("ogrenciTablosu");
const aramaKutusu = document.getElementById("aramaKutusu");
const sayi = document.getElementById("sayi");
const bosMesaj = document.getElementById("bosMesaj");
const mesajKutusu = document.getElementById("mesaj");

// Formdaki alanlarin id'leri (HTML'deki id ile ayni)
const alanlar = ["ogrenciNo", "ad", "soyad", "eposta", "bolum", "sinif"];

// ---------------------------------------------------------------
// Yardimci: Ekranda basari veya hata mesaji goster
// ---------------------------------------------------------------
let mesajZamanlayici;
function mesajGoster(metin, tur = "basari") {
  mesajKutusu.textContent = metin;
  mesajKutusu.className = `mesaj ${tur}`;
  clearTimeout(mesajZamanlayici);
  // 3 saniye sonra mesaji gizle
  mesajZamanlayici = setTimeout(() => mesajKutusu.classList.add("gizli"), 3000);
}

// ---------------------------------------------------------------
// Yardimci: API'ye istek gonder, hata varsa anlasilir mesaj firlat
// ---------------------------------------------------------------
async function istekGonder(adres, secenekler = {}) {
  const cevap = await fetch(adres, {
    headers: { "Content-Type": "application/json" },
    ...secenekler,
  });
  const veri = await cevap.json();
  // cevap.ok = durum kodu 200-299 arasindaysa true
  if (!cevap.ok) {
    throw new Error(veri.mesaj || "Bir hata olustu");
  }
  return veri;
}

// ---------------------------------------------------------------
// 1) LISTELEME ve ARAMA
// ---------------------------------------------------------------
async function ogrencileriGetir(ara = "") {
  try {
    // encodeURIComponent: Turkce karakter ve bosluklari adrese uygun hale getirir
    const adres = ara ? `${API}?ara=${encodeURIComponent(ara)}` : API;
    const ogrenciler = await istekGonder(adres);
    tabloyuCiz(ogrenciler);
  } catch (hata) {
    mesajGoster("Liste yuklenemedi: " + hata.message, "hata");
  }
}

// Gelen ogrenci listesini tabloya satir satir yazar
function tabloyuCiz(ogrenciler) {
  tablo.innerHTML = ""; // Eski satirlari temizle
  sayi.textContent = ogrenciler.length;
  bosMesaj.classList.toggle("gizli", ogrenciler.length > 0);

  ogrenciler.forEach((o) => {
    const satir = document.createElement("tr");

    // Hucreleri textContent ile dolduruyoruz.
    // Boylece kullanicinin yazdigi metin HTML kodu olarak calismaz (guvenlik).
    [o.ogrenciNo, `${o.ad} ${o.soyad}`, o.eposta, o.bolum, o.sinif].forEach((deger) => {
      const hucre = document.createElement("td");
      hucre.textContent = deger;
      satir.appendChild(hucre);
    });

    // Islem butonlari
    const islemHucre = document.createElement("td");

    const duzenleBtn = document.createElement("button");
    duzenleBtn.textContent = "Düzenle";
    duzenleBtn.className = "btn btn-kucuk btn-duzenle";
    duzenleBtn.addEventListener("click", () => duzenlemeyeBasla(o));

    const silBtn = document.createElement("button");
    silBtn.textContent = "Sil";
    silBtn.className = "btn btn-kucuk btn-sil";
    silBtn.addEventListener("click", () => ogrenciSil(o));

    islemHucre.append(duzenleBtn, silBtn);
    satir.appendChild(islemHucre);
    tablo.appendChild(satir);
  });
}

// ---------------------------------------------------------------
// 2) EKLEME ve GUNCELLEME (ayni form ikisi icin de kullaniliyor)
// ---------------------------------------------------------------
form.addEventListener("submit", async (olay) => {
  olay.preventDefault(); // Sayfanin yenilenmesini engelle

  // Formdaki degerleri bir nesneye topla
  const ogrenci = {};
  alanlar.forEach((alan) => {
    ogrenci[alan] = document.getElementById(alan).value.trim();
  });
  ogrenci.sinif = Number(ogrenci.sinif);

  const id = document.getElementById("ogrenciId").value;

  try {
    if (id) {
      // id varsa: GUNCELLEME (PUT)
      await istekGonder(`${API}/${id}`, { method: "PUT", body: JSON.stringify(ogrenci) });
      mesajGoster("Öğrenci güncellendi ✅");
    } else {
      // id yoksa: EKLEME (POST)
      await istekGonder(API, { method: "POST", body: JSON.stringify(ogrenci) });
      mesajGoster("Öğrenci eklendi ✅");
    }
    formuSifirla();
    ogrencileriGetir(aramaKutusu.value.trim());
  } catch (hata) {
    mesajGoster(hata.message, "hata");
  }
});

// "Duzenle" butonuna basinca ogrencinin bilgilerini forma doldurur
function duzenlemeyeBasla(o) {
  document.getElementById("ogrenciId").value = o._id;
  alanlar.forEach((alan) => {
    document.getElementById(alan).value = o[alan];
  });
  formBaslik.textContent = "Öğrenci Güncelle";
  kaydetBtn.textContent = "Güncelle";
  iptalBtn.classList.remove("gizli");
  window.scrollTo({ top: 0, behavior: "smooth" }); // Sayfanin basina kaydir
}

// Formu bos ve "ekleme" moduna geri dondurur
function formuSifirla() {
  form.reset();
  document.getElementById("ogrenciId").value = "";
  formBaslik.textContent = "Yeni Öğrenci Ekle";
  kaydetBtn.textContent = "Kaydet";
  iptalBtn.classList.add("gizli");
}
iptalBtn.addEventListener("click", formuSifirla);

// ---------------------------------------------------------------
// 3) SILME
// ---------------------------------------------------------------
async function ogrenciSil(o) {
  // Yanlislikla silmeyi onlemek icin onay soruyoruz
  if (!confirm(`${o.ad} ${o.soyad} silinsin mi?`)) return;
  try {
    await istekGonder(`${API}/${o._id}`, { method: "DELETE" });
    mesajGoster("Öğrenci silindi 🗑️");
    ogrencileriGetir(aramaKutusu.value.trim());
  } catch (hata) {
    mesajGoster(hata.message, "hata");
  }
}

// ---------------------------------------------------------------
// 4) CANLI ARAMA: yazmayi biraktiktan 300 ms sonra arar
// (her harfte sunucuya istek gitmesin diye kisa bir bekleme koyuyoruz)
// ---------------------------------------------------------------
let aramaZamanlayici;
aramaKutusu.addEventListener("input", () => {
  clearTimeout(aramaZamanlayici);
  aramaZamanlayici = setTimeout(() => ogrencileriGetir(aramaKutusu.value.trim()), 300);
});

// Sayfa ilk acildiginda listeyi yukle
ogrencileriGetir();
