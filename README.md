# 🎓 Öğrenci Kayıt ve Yönetim Sistemi

Node.js, Express ve MongoDB ile geliştirilmiş basit bir öğrenci yönetim uygulaması.
Öğrenci **ekleme, listeleme, arama, güncelleme ve silme** (CRUD) işlemleri yapılabilir.

## 🌐 Canlı Demo

**👉 https://ogrenci-yonetim-sistemi.onrender.com**

> Ücretsiz sunucu kullanıldığı için uygulama bir süre kullanılmazsa uykuya geçer; ilk açılış 30-50 saniye sürebilir.

| Parça | Servis |
|---|---|
| Sunucu | Render.com (Free) |
| Veritabanı | MongoDB Atlas (M0 Free) |

## 🛠️ Kullanılan Teknolojiler

| Katman | Teknoloji |
|---|---|
| Sunucu (backend) | Node.js, Express |
| Veritabanı | MongoDB Atlas, Mongoose |
| Arayüz (frontend) | HTML, CSS, JavaScript (fetch API) |
| Yardımcı | dotenv, nodemon |

## 📁 Proje Yapısı

```
ogrenci-yonetim-sistemi/
├── config/db.js              # MongoDB bağlantısı
├── models/Ogrenci.js         # Öğrenci veri modeli
├── routes/ogrenciRoutes.js   # API rotaları (CRUD + arama)
├── public/
│   ├── index.html            # Arayüz
│   ├── css/style.css         # Tasarım
│   └── js/app.js             # Arayüz ↔ API bağlantısı
├── server.js                 # Uygulamanın başlangıç noktası
├── .env.example              # Örnek ortam değişkenleri
└── package.json
```

## 🚀 Kurulum ve Çalıştırma

1. Projeyi indirin:
   ```bash
   git clone https://github.com/gizemS05/ogrenci-yonetim-sistemi.git
   cd ogrenci-yonetim-sistemi
   ```
2. Paketleri kurun:
   ```bash
   npm install
   ```
3. `.env.example` dosyasını kopyalayıp adını `.env` yapın ve kendi MongoDB Atlas bağlantı adresinizi yazın:
   ```
   MONGODB_URI=mongodb+srv://KULLANICI:SIFRE@cluster0.xxxxx.mongodb.net/ogrenciDB
   PORT=3000
   ```
4. Bağlantıyı test edin:
   ```bash
   npm run test-db
   ```
5. Uygulamayı başlatın:
   ```bash
   npm run dev     # geliştirme (otomatik yeniden başlatma)
   npm start       # normal çalıştırma
   ```
6. Tarayıcıda açın: **http://localhost:3000**

## 🔌 API Uç Noktaları

| Yöntem | Adres | Açıklama |
|---|---|---|
| GET | `/api/ogrenciler` | Tüm öğrencileri listeler |
| GET | `/api/ogrenciler?ara=ali` | Ad, soyad veya numarada arar |
| GET | `/api/ogrenciler/:id` | Tek öğrenciyi getirir |
| POST | `/api/ogrenciler` | Yeni öğrenci ekler |
| PUT | `/api/ogrenciler/:id` | Öğrenciyi günceller |
| DELETE | `/api/ogrenciler/:id` | Öğrenciyi siler |

### Örnek öğrenci verisi (JSON)

```json
{
  "ogrenciNo": "2026001",
  "ad": "Ali",
  "soyad": "Yılmaz",
  "eposta": "ali@ornek.com",
  "bolum": "Bilgisayar Mühendisliği",
  "sinif": 2
}
```

## ✅ Doğrulama Kuralları

- Tüm alanlar zorunludur.
- Öğrenci numarası ve e-posta **benzersiz** olmalıdır.
- E-posta geçerli biçimde olmalıdır.
- Sınıf 1 ile 6 arasında olmalıdır.

## 🔐 Güvenlik

- Veritabanı şifresi `.env` dosyasında tutulur ve `.gitignore` sayesinde GitHub'a yüklenmez.
- Arayüzde kullanıcı verileri `textContent` ile gösterilir (HTML enjeksiyonuna karşı).

## 👩‍💻 Geliştirici

**gizemS05**
