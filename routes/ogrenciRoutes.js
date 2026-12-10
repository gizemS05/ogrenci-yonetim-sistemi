// routes/ogrenciRoutes.js
// Bu dosya ogrenci islemleri icin API adreslerini (rotalari) tanimlar.
//
//  Islem        | Yontem  | Adres
//  -------------|---------|---------------------------------
//  Listele/Ara  | GET     | /api/ogrenciler   (?ara=kelime)
//  Tek ogrenci  | GET     | /api/ogrenciler/:id
//  Ekle         | POST    | /api/ogrenciler
//  Guncelle     | PUT     | /api/ogrenciler/:id
//  Sil          | DELETE  | /api/ogrenciler/:id

const express = require("express");
const Ogrenci = require("../models/Ogrenci");

// Router: rotalari gruplamak icin kullanilan kucuk bir Express uygulamasi
const router = express.Router();

// Kullanicinin yazdigi kelimedeki ozel karakterleri (. * + ? vb.) etkisiz hale getirir.
// Boylece arama kutusuna ozel karakter yazilsa bile program bozulmaz.
const regexKacis = (metin) => metin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Hatalari anlasilir mesajlara ceviren yardimci fonksiyon
const hataGonder = (res, hata) => {
  // Zorunlu alan bos ya da kurala uymayan deger girilmis
  if (hata.name === "ValidationError") {
    const mesajlar = Object.values(hata.errors).map((e) => e.message);
    return res.status(400).json({ mesaj: mesajlar.join(", ") });
  }
  // Gecersiz id gonderilmis
  if (hata.name === "CastError") {
    return res.status(400).json({ mesaj: "Gecersiz ogrenci id" });
  }
  // Ayni ogrenci numarasi veya e-posta zaten kayitli (unique hatasi)
  if (hata.code === 11000) {
    const alan = Object.keys(hata.keyValue)[0];
    const alanAdi = alan === "ogrenciNo" ? "ogrenci numarasi" : "e-posta";
    return res.status(409).json({ mesaj: `Bu ${alanAdi} zaten kayitli` });
  }
  // Beklenmeyen diger hatalar
  console.error(hata);
  return res.status(500).json({ mesaj: "Sunucu hatasi" });
};

// ---------------------------------------------------------------
// 1) LISTELEME ve ARAMA: GET /api/ogrenciler?ara=ali
// ---------------------------------------------------------------
router.get("/", async (req, res) => {
  try {
    const ara = (req.query.ara || "").trim();
    let filtre = {}; // Bos filtre = butun ogrenciler

    if (ara) {
      // "i" = buyuk/kucuk harf farketmez
      const desen = new RegExp(regexKacis(ara), "i");
      // Ad, soyad VEYA ogrenci numarasinda gecenleri bul
      filtre = { $or: [{ ad: desen }, { soyad: desen }, { ogrenciNo: desen }] };
    }

    // En son eklenen en ustte gorunsun diye tarihe gore tersten siraliyoruz
    const ogrenciler = await Ogrenci.find(filtre).sort({ createdAt: -1 });
    res.json(ogrenciler);
  } catch (hata) {
    hataGonder(res, hata);
  }
});

// ---------------------------------------------------------------
// 2) TEK OGRENCI GETIRME: GET /api/ogrenciler/:id
// ---------------------------------------------------------------
router.get("/:id", async (req, res) => {
  try {
    const ogrenci = await Ogrenci.findById(req.params.id);
    if (!ogrenci) {
      return res.status(404).json({ mesaj: "Ogrenci bulunamadi" });
    }
    res.json(ogrenci);
  } catch (hata) {
    hataGonder(res, hata);
  }
});

// ---------------------------------------------------------------
// 3) EKLEME: POST /api/ogrenciler
// ---------------------------------------------------------------
router.post("/", async (req, res) => {
  try {
    // Sadece izin verdigimiz alanlari aliyoruz (guvenlik icin)
    const { ogrenciNo, ad, soyad, eposta, bolum, sinif } = req.body;
    const yeniOgrenci = await Ogrenci.create({ ogrenciNo, ad, soyad, eposta, bolum, sinif });
    // 201 = "Olusturuldu"
    res.status(201).json(yeniOgrenci);
  } catch (hata) {
    hataGonder(res, hata);
  }
});

// ---------------------------------------------------------------
// 4) GUNCELLEME: PUT /api/ogrenciler/:id
// ---------------------------------------------------------------
router.put("/:id", async (req, res) => {
  try {
    const { ogrenciNo, ad, soyad, eposta, bolum, sinif } = req.body;
    const guncellenen = await Ogrenci.findByIdAndUpdate(
      req.params.id,
      { ogrenciNo, ad, soyad, eposta, bolum, sinif },
      {
        returnDocument: "after", // Guncellenmis halini geri dondur
        runValidators: true, // Modeldeki kurallari guncellemede de kontrol et
      }
    );
    if (!guncellenen) {
      return res.status(404).json({ mesaj: "Ogrenci bulunamadi" });
    }
    res.json(guncellenen);
  } catch (hata) {
    hataGonder(res, hata);
  }
});

// ---------------------------------------------------------------
// 5) SILME: DELETE /api/ogrenciler/:id
// ---------------------------------------------------------------
router.delete("/:id", async (req, res) => {
  try {
    const silinen = await Ogrenci.findByIdAndDelete(req.params.id);
    if (!silinen) {
      return res.status(404).json({ mesaj: "Ogrenci bulunamadi" });
    }
    res.json({ mesaj: "Ogrenci silindi", ogrenci: silinen });
  } catch (hata) {
    hataGonder(res, hata);
  }
});

module.exports = router;
