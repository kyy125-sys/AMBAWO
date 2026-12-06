# MOIZYSHOP - Platform Top Up Game Modern & Siap Pakai 🎮⚡

Website top up item dan voucher game siap pakai terinspirasi oleh **Codashop**, dirancang dengan tema futuristik **Biru Tua (Deep Navy Blue)**, 100% responsif untuk semua platform (Desktop, Tablet, & Mobile Smartphone).

---

## ✨ Fitur Utama MOIZYSHOP

1. **Desain Modern Tema Biru Tua (Deep Navy Blue & Cyan Accents)**:
   - Palet warna gaming elegan: Midnight Navy (`#050b18`, `#0a1329`, `#0f1c3f`) dengan aksen Electric Cyan (`#00d2ff`) dan aksen emas.
   - Glassmorphism, efek glow, animasi kartu game interaktif, dan micro-interactions.
2. **Katalog Game Populer Lengkap**:
   - Mobile Legends: Bang Bang (MLBB)
   - Free Fire & Free Fire MAX
   - Genshin Impact
   - Valorant
   - PUBG Mobile
   - Honor of Kings (HOK)
   - Roblox (Robux)
   - Honkai: Star Rail
   - EA SPORTS FC Mobile
   - Steam Wallet Code IDR
3. **Alur Pemesanan Seperti Codashop**:
   - **Langkah 1**: Masukkan Data Akun (User ID, Server/Zone ID) + Tombol **Petunjuk ID** bergambar + Simulasi otomatis deteksi Nickname.
   - **Langkah 2**: Pilih Nominal Top Up (Kategori: Weekly Pass, Diamond Kecil, Diamond Besar) dengan harga promo coret dan bonus badge.
   - **Langkah 3**: Pilih Metode Pembayaran Terlengkap:
     - **QRIS Realtime** (Bebas Biaya Admin, Semua E-Wallet & M-Banking)
     - **E-Wallet**: DANA, GoPay, OVO, ShopeePay
     - **Virtual Account Bank**: BCA, Mandiri, BRI, BNI
     - **Minimarket**: Alfamart, Indomaret
   - **Langkah 4**: Kode Promo Kupon Diskon (contoh: `MOIZYHEMAT` diskon 10%, `BARU10`, `CODAPROMO`, `SULTAN`) & Nomor WhatsApp penerima bukti transaksi.
   - **Langkah 5**: Ringkasan Pesanan (Sticky di Desktop & Sticky Bottom Bar di Mobile persis Codashop).
4. **Halaman Pembayaran & Invoice Interaktif**:
   - Pembuatan kode QRIS dinamis & nomor Virtual Account dengan 1-klik salin.
   - Timer hitung mundur 15 menit.
   - Nomor Invoice resmi (e.g. `MOIZY-123456`).
   - Tombol simulasi bayar (*Saya Sudah Bayar*) yang mengubah status transaksi menjadi **SUKSES**.
   - Fitur Cetak / Simpan Nota Digital (`window.print()`).
5. **Fitur Lacak Pesanan (Order Tracking)**:
   - Pencarian status transaksi kapan saja berdasarkan Nomor Invoice atau Nomor WhatsApp.
   - Riwayat pesanan tersimpan otomatis di penyimpanan lokal browser (*LocalStorage*).
6. **Kalkulator Gamer MLBB**:
   - **Kalkulator Winrate MLBB**: Menghitung berapa win streak tanpa kalah yang dibutuhkan untuk mencapai target winrate.
   - **Kalkulator Zodiac & Magic Wheel**: Menghitung estimasi diamond untuk klaim skin impian.
7. **Live Purchase Notification Ticker**:
   - Ticker transaksi realtime yang muncul di bagian atas untuk meningkatkan *social proof* & kepercayaan pembeli.
8. **100% Responsif & Mobile Friendly**:
   - Navigasi drawer di HP, touch grid nyaman, dan sticky checkout bar.

---

## 🚀 Deploy ke Vercel

1. Import repository ini di Vercel.
2. Gunakan pengaturan build default dari `vercel.json`:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Deploy. Build hanya menerbitkan halaman HTML dan folder `assets`; file backend dan data JSON tidak ikut dipublikasikan.

Vercel menayangkan versi frontend statis. Pesanan demo disimpan di penyimpanan browser masing-masing pengguna. Backend Express saat ini menyimpan pesanan ke file JSON, sehingga tidak cocok dijalankan sebagai Vercel Function dan tidak menyediakan penyimpanan pesanan bersama yang persisten. Untuk transaksi produksi, hubungkan API ke database eksternal yang persisten dan deploy sebagai Vercel Functions atau layanan backend terpisah.

---

## 🚀 Cara Menjalankan Website

Website ini dibuat **murni berbasis client-side web technology (HTML5, Tailwind CSS, FontAwesome, JavaScript modern)**, sehingga **tidak memerlukan install Node.js, Python, atau build compiler apapun**:

1. **Buka Langsung di Browser**:
   - Buka folder: `C:\Users\Hype\.gemini\antigravity\scratch\moizyshop`
   - Klik ganda (double click) file **`index.html`** untuk membuka di browser apa pun (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).

2. **Menjalankan dengan Backend Server REST API**:
   - Cukup **klik ganda (double click) file `run-server.bat`** di folder proyek.
   - Server backend native Windows langsung aktif di **`http://localhost:5000`** tanpa perlu install Node.js/Python!
   - Buka browser di **`http://localhost:5000`** atau buka panel Admin di **`http://localhost:5000/admin.html`**.

3. **Atau Menggunakan Node.js Express (Opsional untuk Produksi/VPS)**:
   - Masuk ke folder `backend`: `cd backend`
   - Install dependencies & jalankan: `npm install && npm start`

---

## 📂 Struktur File Proyek

```text
moizyshop/
│
├── index.html          # Halaman Utama (Hero Banner, Flash Sale, Katalog Game, Testimoni)
├── order.html          # Halaman Top Up Transaksi (Form ID, Pilihan Nominal, Metode Bayar, Modal QRIS)
├── tracking.html       # Halaman Lacak Pesanan & Cek Invoice
├── calculator.html     # Fitur Khusus: Kalkulator Winrate & Zodiac MLBB
├── admin.html          # Panel Dashboard Admin (Omset, Manajemen Pesanan, Status Update)
├── run-server.bat      # 1-Klik Launcher Backend Server Windows
├── package.json        # Perintah build frontend untuk Vercel
├── vercel.json         # Konfigurasi build dan output Vercel
├── scripts/build.js    # Menyalin halaman dan aset publik ke dist/
│
├── assets/
│   ├── css/style.css   # Custom CSS: Tema Biru Tua, Efek Glow & Glassmorphism
│   └── js/
│       ├── data.js     # Data Master Frontend: Game, Denominasi, Promo
│       ├── api.js      # Bridge Penghubung Frontend ke Backend REST API
│       └── app.js      # Pengendali Logika Transaksi & Local Storage
│
└── backend/
    ├── server.ps1      # Native Windows Zero-Install REST API Server (Port 5000)
    ├── server.js       # Production Node.js / Express Server
    ├── package.json    # Dependencies Express & CORS
    ├── .env.example    # Template Konfigurasi Environment & Payment Gateway
    ├── README-BACKEND.md# Dokumentasi Lengkap Endpoint REST API
    ├── data/           # Database JSON (games.json, orders.json, promos.json, settings.json)
    └── database/
        └── schema.sql  # Schema Relasional Lengkap untuk MySQL / PostgreSQL / SQLite
```

---

## 🎁 Kode Promo Demo yang Siap Digunakan

Pengguna dapat mencoba memasukkan kode voucher berikut di halaman checkout:
- `MOIZYHEMAT` : Diskon 10% (Maksimal Rp 25.000)
- `BARU10` : Potongan Rp 10.000 (Minimal belanja Rp 50.000)
- `CODAPROMO` : Potongan Rp 5.000 (Semua Game)
- `SULTAN` : Diskon 15% (Maksimal Rp 50.000)

---

## 🛠️ Cara Mengubah / Menambah Game & Harga

Buka file **`assets/js/data.js`**:
- Anda dapat dengan mudah menambahkan game baru ke dalam array `GAMES_DATA`.
- Anda dapat mengubah harga, nominal diamond, nomor rekening, atau kode promo sesuai kebutuhan bisnis Anda.

# MOIZY-SHOP
