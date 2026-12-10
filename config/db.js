// config/db.js
// Bu dosya MongoDB veritabanina baglanmamizi saglar.

// mongoose paketini projeye dahil ediyoruz
const mongoose = require("mongoose");
const dns = require("dns");

// Bazi bilgisayarlarda Node.js'in DNS ayari calismiyor ve
// "querySrv ECONNREFUSED" hatasi veriyor. Bu yuzden Google ve Cloudflare
// DNS sunucularini kullanmasini soyluyoruz.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Veritabanina baglanan fonksiyon
// "async" yaziyoruz cunku baglanti internet uzerinden yapilir ve biraz zaman alir.
const connectDB = async () => {
  // Baglanti adresini .env dosyasindan okuyoruz (sifre kodun icinde gorunmesin diye)
  const uri = process.env.MONGODB_URI;

  // .env dosyasi yoksa veya adres yazilmamissa kullaniciyi uyariyoruz
  if (!uri || uri.includes("<")) {
    console.error("HATA: .env dosyasindaki MONGODB_URI degeri bos veya eksik.");
    console.error("Lutfen MongoDB Atlas baglanti adresini .env dosyasina yapistirin.");
    process.exit(1); // Programi durdur
  }

  try {
    // "await" = baglanti tamamlanana kadar bekle
    const baglanti = await mongoose.connect(uri);
    console.log(`MongoDB baglantisi basarili: ${baglanti.connection.host}`);
    console.log(`Kullanilan veritabani: ${baglanti.connection.name}`);
  } catch (hata) {
    // Baglanti basarisiz olursa hatayi ekrana yaz ve programi durdur
    console.error("MongoDB baglanti hatasi:", hata.message);
    process.exit(1);
  }
};

// Bu fonksiyonu baska dosyalarda (server.js) kullanabilmek icin disari aciyoruz
module.exports = connectDB;
