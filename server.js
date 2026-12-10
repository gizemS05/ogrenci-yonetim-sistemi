// server.js
// Uygulamanin baslangic noktasi. "npm run dev" yazinca bu dosya calisir.

// 1) .env dosyasindaki gizli bilgileri yukle (MONGODB_URI, PORT)
require("dotenv").config({ quiet: true });

// 2) Gerekli paketleri ve dosyalari dahil et
const express = require("express");
const path = require("path"); // Dosya yollarini guvenli olusturmak icin (Node.js'in kendi modulu)
const connectDB = require("./config/db");
const ogrenciRoutes = require("./routes/ogrenciRoutes");

// 3) Express uygulamasini olustur
const app = express();
const PORT = process.env.PORT || 3000;

// 4) Ara katmanlar (middleware): her istekte calisan yardimcilar
app.use(express.json()); // Gelen JSON verisini okuyup req.body icine koyar
app.use(express.static(path.join(__dirname, "public"))); // public klasorundeki HTML/CSS/JS dosyalarini sunar

// 5) API rotalari: /api/ogrenciler ile baslayan istekler ogrenciRoutes dosyasina gider
app.use("/api/ogrenciler", ogrenciRoutes);

// 6) Bilinmeyen bir API adresi istenirse 404 (bulunamadi) cevabi ver
app.use("/api", (req, res) => {
  res.status(404).json({ mesaj: "Boyle bir API adresi yok" });
});

// 7) Once veritabanina baglan, sonra sunucuyu baslat
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Sunucu calisiyor: http://localhost:${PORT}`);
  });
});
