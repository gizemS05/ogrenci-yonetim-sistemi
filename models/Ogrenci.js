// models/Ogrenci.js
// Bu dosya bir ogrencinin hangi bilgilerden olustugunu tanimlar (sema / schema).
// MongoDB'ye kaydedilecek her ogrenci bu kurallara uymak zorundadir.

const mongoose = require("mongoose");

// Ogrenci semasi: hangi alanlar var, tipleri ne, zorunlu mu?
const ogrenciSemasi = new mongoose.Schema(
  {
    ogrenciNo: {
      type: String, // Numara metin olarak tutulur (basindaki 0'lar kaybolmasin diye)
      required: [true, "Ogrenci numarasi zorunludur"],
      unique: true, // Ayni numaradan iki ogrenci olamaz
      trim: true, // Bastaki ve sondaki bosluklari siler
    },
    ad: {
      type: String,
      required: [true, "Ad zorunludur"],
      trim: true,
    },
    soyad: {
      type: String,
      required: [true, "Soyad zorunludur"],
      trim: true,
    },
    eposta: {
      type: String,
      required: [true, "E-posta zorunludur"],
      unique: true, // Ayni e-posta iki kez kullanilamaz
      trim: true,
      lowercase: true, // Hepsini kucuk harfe cevirir
      match: [/^\S+@\S+\.\S+$/, "Gecerli bir e-posta adresi girin"],
    },
    bolum: {
      type: String,
      required: [true, "Bolum zorunludur"],
      trim: true,
    },
    sinif: {
      type: Number,
      required: [true, "Sinif zorunludur"],
      min: [1, "Sinif en az 1 olabilir"],
      max: [6, "Sinif en fazla 6 olabilir"],
    },
  },
  {
    // createdAt (eklenme tarihi) ve updatedAt (guncellenme tarihi) alanlarini otomatik ekler
    timestamps: true,
  }
);

// Semadan bir model olusturuyoruz.
// 3. deger ("ogrenciler"), MongoDB'deki koleksiyonun (tablonun) adidir.
const Ogrenci = mongoose.model("Ogrenci", ogrenciSemasi, "ogrenciler");

module.exports = Ogrenci;
