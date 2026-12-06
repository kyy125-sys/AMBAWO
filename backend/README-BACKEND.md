# MOIZYSHOP - Backend Architecture & REST API Documentation 🚀

Dokumentasi lengkap sistem backend untuk **MOIZYSHOP**, platform top up game modern siap pakai.

---

## 🏗️ Pilihan Arsitektur Backend

MOIZYSHOP menyediakan **2 opsi backend** yang dapat disesuaikan dengan kebutuhan Anda:

| Opsi | File Utama | Deskripsi & Kelebihan |
| :--- | :--- | :--- |
| **1. Native Windows Server (Zero-Install)** | `backend/server.ps1`<br>`run-server.bat` | **Langsung jalan di Windows tanpa install apa pun!** Memanfaatkan .NET HttpListener bawaan OS Windows. Dilengkapi CORS, file storage JSON, dan static file server. Cukup klik 2x `run-server.bat`. |
| **2. Node.js & Express** | `backend/server.js`<br>`backend/package.json` | Untuk deploy ke VPS Linux, Docker, Render, atau Railway. Mendukung integrasi webhook Tripay/Midtrans. |

> **Catatan Vercel:** konfigurasi Vercel di root hanya membangun dan menerbitkan frontend statis. Backend Express ini menulis pesanan ke file JSON, sedangkan filesystem Vercel Functions tidak menyediakan penyimpanan persisten. Jangan deploy backend ini sebagai Vercel Function untuk transaksi produksi tanpa terlebih dahulu mengganti penyimpanannya dengan database persisten.

Kedua server berjalan di **Port 5000** (`http://localhost:5000`) dengan struktur endpoint dan format data yang 100% identik!

---

## ⚡ Cara Menjalankan Backend

### Cara A: Menjalankan Server Native Windows (Paling Mudah)
1. Buka folder `moizyshop`.
2. Klik 2x file **`run-server.bat`**.
3. Jendela server akan terbuka dan aktif di `http://localhost:5000`.

### Cara B: Menjalankan Server Node.js Express (Jika Node.js Terinstall)
```bash
cd backend
npm install
npm start
```

---

## 📡 Daftar REST API Endpoints

Semua endpoint diawali dengan prefix `/api`.

### 1. Catalog & Informasi Game
- **`GET /api/games`**
  - Mengambil seluruh daftar game, kategori, dan denominasi item.
  - *Response*: `{ success: true, data: [...] }`
- **`GET /api/games/:id`**
  - Mengambil detail satu game berdasarkan slug (contoh: `/api/games/mobile-legends`).
- **`GET /api/payments`**
  - Mengambil seluruh metode pembayaran (QRIS, E-Wallet, Virtual Account, Minimarket).

### 2. Validasi Akun & Kode Promo
- **`POST /api/check-account`**
  - Memverifikasi User ID dan menyimulasikan Nickname game.
  - *Body*: `{ "userId": "12345678", "zoneId": "2041" }`
  - *Response*: `{ "success": true, "nickname": "MOIZY_PRO_99", "verified": true }`
- **`POST /api/promo/validate`**
  - Mengecek keabsahan kupon promo dan menghitung nominal diskon.
  - *Body*: `{ "code": "MOIZYHEMAT", "subtotal": 50000 }`
  - *Response*: `{ "success": true, "discount": 5000, "message": "Kupon berhasil digunakan!" }`

### 3. Transaksi & Pemesanan
- **`POST /api/orders/create`**
  - Membuat transaksi baru, menghasilkan nomor invoice unik (e.g. `MOIZY-123456`), dan status `MENUNGGU_PEMBAYARAN`.
  - *Body*:
    ```json
    {
      "gameId": "mobile-legends",
      "gameName": "Mobile Legends: Bang Bang",
      "gamePublisher": "Moonton",
      "accountData": { "userId": "12345678", "zoneId": "2041" },
      "item": { "id": "mlbb-86", "name": "86 Diamonds", "price": 19800 },
      "payment": { "id": "qris", "name": "QRIS", "fee": 0 },
      "promo": "MOIZYHEMAT",
      "subtotal": 19800,
      "fee": 0,
      "discount": 1980,
      "total": 17820,
      "whatsapp": "081234567890"
    }
    ```
- **`GET /api/orders/:invoiceId`**
  - Mengambil status transaksi untuk fitur Lacak Pesanan berdasarkan nomor invoice atau nomor WhatsApp.
- **`POST /api/orders/simulate-pay`**
  - Mengubah status pesanan menjadi `SUKSES` setelah pembayaran terkonfirmasi.
  - *Body*: `{ "invoiceId": "MOIZY-123456" }`

### 4. Admin Management & Dashboard
- **`GET /api/admin/orders`**
  - Mengambil seluruh riwayat transaksi untuk panel Admin.
- **`POST /api/admin/orders/update-status`**
  - Mengubah status pesanan secara manual (`SUKSES`, `MENUNGGU_PEMBAYARAN`, `GAGAL`).
  - *Body*: `{ "invoiceId": "MOIZY-123456", "status": "SUKSES" }`
- **`GET /api/admin/stats`**
  - Menghitung total omset (pendapatan), total order, jumlah order sukses, dan pending.
  - *Response*:
    ```json
    {
      "success": true,
      "stats": {
        "totalRevenue": 116750,
        "totalOrders": 4,
        "successOrders": 2,
        "pendingOrders": 2
      }
    }
    ```

### 5. Webhook Payment Gateway
- **`POST /api/payment/webhook`**
  - Callback otomatis dari Payment Gateway seperti Tripay atau Midtrans ketika pelanggan telah berhasil mentransfer dana.

---

## 🗄️ Struktur Database

### A. Format Penyimpanan JSON Datastore (`backend/data/`)
- `games.json` : Database katalog game, publisher, kategori, denominasi harga, dan form input.
- `payments.json` : Daftar metode pembayaran beserta biaya admin (*fee*).
- `promos.json` : Daftar kode kupon, kuota penggunaan, dan batasan belanja.
- `orders.json` : Database transaksi seluruh pesanan pelanggan.
- `settings.json` : Konfigurasi toko, nomor CS, dan kredensial API payment gateway.

### B. Schema Relasional SQL (`backend/database/schema.sql`)
Untuk implementasi skala besar ke MySQL / PostgreSQL / SQLite, gunakan file `schema.sql` yang berisi 9 tabel relasional terstruktur:
1. `categories`
2. `games`
3. `game_fields`
4. `products`
5. `payment_methods`
6. `promos`
7. `orders`
8. `order_logs`
9. `settings`

---

## 🛠️ Panel Admin MOIZYSHOP

Buka halaman **[admin.html](file:///C:/Users/Hype/.gemini/antigravity/scratch/moizyshop/admin.html)** di browser atau melalui URL:
👉 **`http://localhost:5000/admin.html`**

Fitur Panel Admin:
- Indikator status koneksi backend realtime (Online / Offline).
- Rekapitulasi omset (*total revenue*), pesanan berhasil, dan pesanan pending.
- Tabel transaksi interaktif dengan filter status dan pencarian realtime.
- Tombol 1-klik untuk mengubah status transaksi menjadi Sukses atau Batal.

