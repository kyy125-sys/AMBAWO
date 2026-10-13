-- ============================================================================
-- MOIZYSHOP - Relational Database Schema (MySQL / PostgreSQL / SQLite)
-- Platform Top Up Game Modern & Terpercaya
-- ============================================================================

-- 1. Tabel Kategori Game
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(100),
    sort_order INT DEFAULT 0
);

-- 2. Tabel Game & Layanan
CREATE TABLE IF NOT EXISTS games (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    short_name VARCHAR(50),
    publisher VARCHAR(100) NOT NULL,
    category_id VARCHAR(50) REFERENCES categories(id),
    currency_name VARCHAR(50) NOT NULL DEFAULT 'Diamonds',
    image_url TEXT,
    banner_url TEXT,
    badge VARCHAR(50),
    badge_color VARCHAR(50),
    is_popular BOOLEAN DEFAULT FALSE,
    is_flash_sale BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabel Kolom Identitas Akun (User ID / Server / Zone ID)
CREATE TABLE IF NOT EXISTS game_fields (
    id INT AUTO_INCREMENT PRIMARY KEY,
    game_id VARCHAR(50) REFERENCES games(id) ON DELETE CASCADE,
    field_id VARCHAR(50) NOT NULL,
    label VARCHAR(100) NOT NULL,
    placeholder VARCHAR(150),
    field_type VARCHAR(30) DEFAULT 'text',
    is_required BOOLEAN DEFAULT TRUE,
    options_json JSON,
    sort_order INT DEFAULT 0
);

-- 4. Tabel Produk & Denominasi Item
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(80) PRIMARY KEY,
    game_id VARCHAR(50) REFERENCES games(id) ON DELETE CASCADE,
    category VARCHAR(80) NOT NULL DEFAULT 'Diamond',
    name VARCHAR(150) NOT NULL,
    amount VARCHAR(100),
    bonus VARCHAR(100),
    cost_price DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    sale_price DECIMAL(12, 2) NOT NULL,
    original_price DECIMAL(12, 2),
    is_hot BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Tabel Metode Pembayaran (QRIS, E-Wallet, VA, Minimarket)
CREATE TABLE IF NOT EXISTS payment_methods (
    id VARCHAR(50) PRIMARY KEY,
    group_name VARCHAR(100) NOT NULL,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(30) NOT NULL, -- qris, ewallet, va, retail
    subtext VARCHAR(150),
    fee DECIMAL(10, 2) DEFAULT 0.00,
    fee_type VARCHAR(20) DEFAULT 'flat', -- flat, percent
    icon_url TEXT,
    color VARCHAR(30),
    is_recommended BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0
);

-- 6. Tabel Kode Promo & Kupon Diskon
CREATE TABLE IF NOT EXISTS promos (
    code VARCHAR(50) PRIMARY KEY,
    description TEXT,
    discount_percent INT DEFAULT 0,
    discount_nominal DECIMAL(12, 2) DEFAULT 0.00,
    max_discount DECIMAL(12, 2) DEFAULT 0.00,
    min_spend DECIMAL(12, 2) DEFAULT 0.00,
    quota INT DEFAULT 100,
    used_count INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    start_date TIMESTAMP NULL,
    end_date TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Tabel Transaksi & Pesanan (Orders)
CREATE TABLE IF NOT EXISTS orders (
    invoice_id VARCHAR(50) PRIMARY KEY,
    game_id VARCHAR(50) REFERENCES games(id),
    product_id VARCHAR(80) REFERENCES products(id),
    payment_method_id VARCHAR(50) REFERENCES payment_methods(id),
    user_account_id VARCHAR(100) NOT NULL,
    zone_server_id VARCHAR(50),
    nickname VARCHAR(100),
    whatsapp_number VARCHAR(30) NOT NULL,
    subtotal DECIMAL(12, 2) NOT NULL,
    payment_fee DECIMAL(10, 2) DEFAULT 0.00,
    promo_code VARCHAR(50) REFERENCES promos(code),
    discount_amount DECIMAL(12, 2) DEFAULT 0.00,
    total_amount DECIMAL(12, 2) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'MENUNGGU_PEMBAYARAN', -- MENUNGGU_PEMBAYARAN, DIPROSES, SUKSES, KEDALUWARSA, GAGAL
    payment_reference VARCHAR(150),
    qr_payload TEXT,
    va_number VARCHAR(50),
    expired_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. Tabel Log Riwayat Transaksi (Audit Trail)
CREATE TABLE IF NOT EXISTS order_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    invoice_id VARCHAR(50) REFERENCES orders(invoice_id) ON DELETE CASCADE,
    previous_status VARCHAR(30),
    new_status VARCHAR(30) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. Tabel Pengaturan Sistem & API Keys
CREATE TABLE IF NOT EXISTS settings (
    setting_key VARCHAR(100) PRIMARY KEY,
    setting_value TEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Contoh Kategori
INSERT INTO categories (id, name, sort_order) VALUES
('mobile', 'Game Mobile', 1),
('pc', 'PC Games', 2),
('anime', 'Anime & Gacha', 3),
('voucher', 'Voucher Digital', 4)
ON DUPLICATE KEY UPDATE name=VALUES(name);

