/**
 * MOIZYSHOP - Database Game, Nominal, Pembayaran & Konfigurasi Promo
 */

const GAMES_DATA = [
  {
    id: "mobile-legends",
    name: "Mobile Legends: Bang Bang",
    shortName: "MLBB",
    publisher: "Moonton",
    category: "mobile",
    isPopular: true,
    isFlashSale: true,
    badge: "🔥 PALING POPULER",
    badgeColor: "bg-amber-500",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
    banner: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
    icon: "https://cdn-icons-png.flaticon.com/512/806/806037.png",
    accentColor: "#0284c7",
    currency: "Diamonds",
    fields: [
      { id: "userId", label: "User ID", placeholder: "Contoh: 12345678", required: true, type: "number" },
      { id: "zoneId", label: "Zone ID / Server", placeholder: "Contoh: (2041)", required: true, type: "number" }
    ],
    guide: {
      text: "Untuk menemukan ID Anda, klik avatar profil Anda di pojok kiri atas menu utama game. User ID Anda akan terlihat tepat di bawah nama karakter Anda, contoh: 12345678 (2041). Masukkan angka pertama pada kolom User ID, dan 4 digit di dalam kurung pada kolom Zone ID.",
      example: "User ID: 12345678 | Zone ID: 2041"
    },
    categories: ["Semua Nominal", "Weekly Pass", "Diamond Kecil", "Diamond Besar"],
    items: [
      { id: "mlbb-pass", name: "Weekly Diamond Pass", category: "Weekly Pass", amount: "1x Pass", bonus: "+210 Total Dm", price: 27500, originalPrice: 32000, isHot: true },
      { id: "mlbb-86", name: "86 Diamonds", category: "Diamond Kecil", amount: "78 + 8 Bonus", bonus: "+8 Bonus", price: 19800, originalPrice: 22000 },
      { id: "mlbb-172", name: "172 Diamonds", category: "Diamond Kecil", amount: "156 + 16 Bonus", bonus: "+16 Bonus", price: 39500, originalPrice: 45000 },
      { id: "mlbb-257", name: "257 Diamonds", category: "Diamond Kecil", amount: "234 + 23 Bonus", bonus: "+23 Bonus", price: 58900, originalPrice: 65000, isHot: true },
      { id: "mlbb-344", name: "344 Diamonds", category: "Diamond Kecil", amount: "312 + 32 Bonus", bonus: "+32 Bonus", price: 78500, originalPrice: 85000 },
      { id: "mlbb-429", name: "429 Diamonds", category: "Diamond Kecil", amount: "390 + 39 Bonus", bonus: "+39 Bonus", price: 98000, originalPrice: 108000 },
      { id: "mlbb-514", name: "514 Diamonds", category: "Diamond Besar", amount: "468 + 46 Bonus", bonus: "+46 Bonus", price: 117500, originalPrice: 130000 },
      { id: "mlbb-706", name: "706 Diamonds", category: "Diamond Besar", amount: "625 + 81 Bonus", bonus: "+81 Bonus", price: 157000, originalPrice: 175000, isHot: true },
      { id: "mlbb-878", name: "878 Diamonds", category: "Diamond Besar", amount: "781 + 97 Bonus", bonus: "+97 Bonus", price: 196000, originalPrice: 220000 },
      { id: "mlbb-963", name: "963 Diamonds", category: "Diamond Besar", amount: "859 + 104 Bonus", bonus: "+104 Bonus", price: 216000, originalPrice: 240000 },
      { id: "mlbb-1412", name: "1412 Diamonds", category: "Diamond Besar", amount: "1250 + 162 Bonus", bonus: "+162 Bonus", price: 314000, originalPrice: 350000 },
      { id: "mlbb-2195", name: "2195 Diamonds", category: "Diamond Besar", amount: "1860 + 335 Bonus", bonus: "+335 Bonus", price: 485000, originalPrice: 540000, isHot: true },
      { id: "mlbb-twilight", name: "Twilight Pass", category: "Weekly Pass", amount: "Starlight Pass", bonus: "Skin & Hadiah", price: 138000, originalPrice: 155000 }
    ]
  },
  {
    id: "free-fire",
    name: "Free Fire & Free Fire MAX",
    shortName: "Free Fire",
    publisher: "Garena",
    category: "mobile",
    isPopular: true,
    isFlashSale: true,
    badge: "⚡ PROMO GILA",
    badgeColor: "bg-red-500",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
    banner: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
    icon: "https://cdn-icons-png.flaticon.com/512/825/825590.png",
    accentColor: "#f97316",
    currency: "Diamonds",
    fields: [
      { id: "userId", label: "Player ID", placeholder: "Contoh: 182749102", required: true, type: "number" }
    ],
    guide: {
      text: "Untuk menemukan Player ID Free Fire Anda, klik profil Anda di pojok kiri atas menu game Free Fire. User ID Anda ada di bawah nickname Anda (deretan angka). Salin atau ketik angka tersebut di sini.",
      example: "Player ID: 182749102"
    },
    categories: ["Semua Nominal", "Membership", "Diamond"],
    items: [
      { id: "ff-member-w", name: "Membership Mingguan", category: "Membership", amount: "450 Dm Total", bonus: "+Diskon Khusus", price: 29000, originalPrice: 34000, isHot: true },
      { id: "ff-member-m", name: "Membership Bulanan", category: "Membership", amount: "2600 Dm Total", bonus: "+Diskon Khusus", price: 88000, originalPrice: 100000 },
      { id: "ff-70", name: "70 Diamonds", category: "Diamond", amount: "70 Diamonds", bonus: "+Fast 1 Detik", price: 9200, originalPrice: 11000 },
      { id: "ff-100", name: "100 Diamonds", category: "Diamond", amount: "100 Diamonds", bonus: "+Fast 1 Detik", price: 13500, originalPrice: 15000 },
      { id: "ff-140", name: "140 Diamonds", category: "Diamond", amount: "140 Diamonds", bonus: "+Fast 1 Detik", price: 18400, originalPrice: 21000, isHot: true },
      { id: "ff-210", name: "210 Diamonds", category: "Diamond", amount: "210 Diamonds", bonus: "+Fast 1 Detik", price: 27500, originalPrice: 31000 },
      { id: "ff-355", name: "355 Diamonds", category: "Diamond", amount: "355 Diamonds", bonus: "+Fast 1 Detik", price: 46000, originalPrice: 52000, isHot: true },
      { id: "ff-500", name: "500 Diamonds", category: "Diamond", amount: "500 Diamonds", bonus: "+Fast 1 Detik", price: 64500, originalPrice: 72000 },
      { id: "ff-720", name: "720 Diamonds", category: "Diamond", amount: "720 Diamonds", bonus: "+Fast 1 Detik", price: 91500, originalPrice: 102000, isHot: true },
      { id: "ff-1000", name: "1000 Diamonds", category: "Diamond", amount: "1000 Diamonds", bonus: "+Bonus Bundle", price: 129000, originalPrice: 145000 },
      { id: "ff-1440", name: "1440 Diamonds", category: "Diamond", amount: "1440 Diamonds", bonus: "+Bonus Bundle", price: 182000, originalPrice: 205000 },
      { id: "ff-2000", name: "2000 Diamonds", category: "Diamond", amount: "2000 Diamonds", bonus: "+Bonus Bundle", price: 254000, originalPrice: 285000 }
    ]
  },
  {
    id: "genshin-impact",
    name: "Genshin Impact",
    shortName: "Genshin",
    publisher: "HoYoverse",
    category: "anime",
    isPopular: true,
    isFlashSale: false,
    badge: "💎 RESMI HOYOVERSE",
    badgeColor: "bg-cyan-500",
    image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?q=80&w=800&auto=format&fit=crop",
    banner: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
    icon: "https://cdn-icons-png.flaticon.com/512/825/825590.png",
    accentColor: "#06b6d4",
    currency: "Genesis Crystals",
    fields: [
      { id: "userId", label: "UID Game", placeholder: "Contoh: 812938491", required: true, type: "number" },
      { 
        id: "server", 
        label: "Server", 
        placeholder: "Pilih Server", 
        required: true, 
        type: "select", 
        options: ["Asia", "America", "Europe", "TW/HK/MO"] 
      }
    ],
    guide: {
      text: "Buka menu Paimon dalam game Genshin Impact. UID Anda terdapat di sudut kanan bawah layar, atau di bawah foto profil Paimon Anda (terdiri dari 9 digit angka).",
      example: "UID: 812938491 | Server: Asia"
    },
    categories: ["Semua Nominal", "Welkin Moon", "Genesis Crystals"],
    items: [
      { id: "gi-welkin", name: "Blessing of the Welkin Moon", category: "Welkin Moon", amount: "300 + 2700 Primogems", bonus: "Best Value!", price: 62000, originalPrice: 79000, isHot: true },
      { id: "gi-60", name: "60 Genesis Crystals", category: "Genesis Crystals", amount: "60 Crystals", bonus: "+Double First Topup", price: 13500, originalPrice: 16000 },
      { id: "gi-300", name: "300 + 30 Genesis Crystals", category: "Genesis Crystals", amount: "330 Crystals", bonus: "+30 Bonus", price: 65000, originalPrice: 79000 },
      { id: "gi-980", name: "980 + 110 Genesis Crystals", category: "Genesis Crystals", amount: "1090 Crystals", bonus: "+110 Bonus", price: 198000, originalPrice: 239000, isHot: true },
      { id: "gi-1980", name: "1980 + 260 Genesis Crystals", category: "Genesis Crystals", amount: "2240 Crystals", bonus: "+260 Bonus", price: 395000, originalPrice: 469000 },
      { id: "gi-3280", name: "3280 + 600 Genesis Crystals", category: "Genesis Crystals", amount: "3880 Crystals", bonus: "+600 Bonus", price: 649000, originalPrice: 769000, isHot: true },
      { id: "gi-6480", name: "6480 + 1600 Genesis Crystals", category: "Genesis Crystals", amount: "8080 Crystals", bonus: "+1600 Bonus", price: 1289000, originalPrice: 1499000, isHot: true }
    ]
  },
  {
    id: "valorant",
    name: "Valorant",
    shortName: "Valorant",
    publisher: "Riot Games",
    category: "pc",
    isPopular: true,
    isFlashSale: false,
    badge: "🎯 RIOT POINTS",
    badgeColor: "bg-rose-500",
    image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=800&auto=format&fit=crop",
    banner: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
    icon: "https://cdn-icons-png.flaticon.com/512/825/825590.png",
    accentColor: "#f43f5e",
    currency: "Valorant Points (VP)",
    fields: [
      { id: "userId", label: "Riot ID & Tagline", placeholder: "Contoh: Jett#INA", required: true, type: "text" }
    ],
    guide: {
      text: "Untuk menemukan Riot ID Anda, buka client game Valorant atau website account.riotgames.com. Riot ID terdiri dari Nickname dan Tagline (contoh: Jett#INA).",
      example: "Riot ID: AcePlayer#6666"
    },
    categories: ["Semua Nominal", "Points Kecil", "Points Besar"],
    items: [
      { id: "val-475", name: "475 Points", category: "Points Kecil", amount: "475 VP", bonus: "Fast Process", price: 49500, originalPrice: 55000 },
      { id: "val-1000", name: "1000 Points", category: "Points Kecil", amount: "1000 VP", bonus: "Battlepass Ready", price: 98000, originalPrice: 110000, isHot: true },
      { id: "val-1475", name: "1475 Points", category: "Points Kecil", amount: "1475 VP", bonus: "Fast Process", price: 145000, originalPrice: 160000 },
      { id: "val-2050", name: "2050 Points", category: "Points Besar", amount: "2050 VP", bonus: "Best Skin", price: 195000, originalPrice: 220000, isHot: true },
      { id: "val-3650", name: "3650 Points", category: "Points Besar", amount: "3650 VP", bonus: "Special Skin", price: 345000, originalPrice: 380000 },
      { id: "val-5350", name: "5350 Points", category: "Points Besar", amount: "5350 VP", bonus: "Exclusive Pack", price: 489000, originalPrice: 540000, isHot: true },
      { id: "val-11000", name: "11000 Points", category: "Points Besar", amount: "11000 VP", bonus: "Sultan Pack", price: 975000, originalPrice: 1080000 }
    ]
  },
  {
    id: "pubg-mobile",
    name: "PUBG Mobile",
    shortName: "PUBGM",
    publisher: "Tencent Games",
    category: "mobile",
    isPopular: true,
    isFlashSale: true,
    badge: "🍗 AUTO CHICKEN",
    badgeColor: "bg-yellow-600",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800&auto=format&fit=crop",
    banner: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
    icon: "https://cdn-icons-png.flaticon.com/512/825/825590.png",
    accentColor: "#eab308",
    currency: "Unknown Cash (UC)",
    fields: [
      { id: "userId", label: "Player ID PUBG", placeholder: "Contoh: 512948194", required: true, type: "number" }
    ],
    guide: {
      text: "Buka PUBG Mobile, klik avatar profil Anda di pojok kanan atas. Player ID numerik Anda tertera di sebelah foto profil Anda.",
      example: "Player ID: 512948194"
    },
    categories: ["Semua Nominal", "Royale Pass", "UC Satuan"],
    items: [
      { id: "pubg-60", name: "60 UC", category: "UC Satuan", amount: "60 Unknown Cash", bonus: "Instant 1s", price: 14500, originalPrice: 16000 },
      { id: "pubg-325", name: "300 + 25 UC", category: "UC Satuan", amount: "325 Unknown Cash", bonus: "Royale Pass Upgrade", price: 69000, originalPrice: 78000, isHot: true },
      { id: "pubg-660", name: "600 + 60 UC", category: "Royale Pass", amount: "660 Unknown Cash", bonus: "Elite Pass Plus", price: 139000, originalPrice: 155000, isHot: true },
      { id: "pubg-1800", name: "1500 + 300 UC", category: "UC Satuan", amount: "1800 Unknown Cash", bonus: "+300 Bonus", price: 345000, originalPrice: 390000 },
      { id: "pubg-3850", name: "3000 + 850 UC", category: "UC Satuan", amount: "3850 Unknown Cash", bonus: "+850 Bonus", price: 689000, originalPrice: 775000, isHot: true },
      { id: "pubg-8100", name: "6000 + 2100 UC", category: "UC Satuan", amount: "8100 Unknown Cash", bonus: "+2100 Bonus", price: 1375000, originalPrice: 1550000 }
    ]
  },
  {
    id: "honor-of-kings",
    name: "Honor of Kings",
    shortName: "HOK",
    publisher: "Level Infinite",
    category: "mobile",
    isPopular: true,
    isFlashSale: false,
    badge: "⭐ GAME POPULER BARU",
    badgeColor: "bg-blue-600",
    image: "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?q=80&w=800&auto=format&fit=crop",
    banner: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
    icon: "https://cdn-icons-png.flaticon.com/512/825/825590.png",
    accentColor: "#3b82f6",
    currency: "Tokens",
    fields: [
      { id: "userId", label: "Player UID", placeholder: "Contoh: 382948190", required: true, type: "number" }
    ],
    guide: {
      text: "Buka menu Setting di dalam Honor of Kings. Di bagian Akun, Anda akan menemukan Player UID.",
      example: "Player UID: 382948190"
    },
    categories: ["Semua Nominal", "Tokens"],
    items: [
      { id: "hok-80", name: "80 + 8 Tokens", category: "Tokens", amount: "88 Tokens", bonus: "+8 Bonus", price: 14500, originalPrice: 17000 },
      { id: "hok-240", name: "240 + 24 Tokens", category: "Tokens", amount: "264 Tokens", bonus: "+24 Bonus", price: 43500, originalPrice: 50000, isHot: true },
      { id: "hok-400", name: "400 + 40 Tokens", category: "Tokens", amount: "440 Tokens", bonus: "+40 Bonus", price: 72000, originalPrice: 82000 },
      { id: "hok-800", name: "800 + 95 Tokens", category: "Tokens", amount: "895 Tokens", bonus: "+95 Bonus", price: 144000, originalPrice: 165000, isHot: true },
      { id: "hok-1200", name: "1200 + 155 Tokens", category: "Tokens", amount: "1355 Tokens", bonus: "+155 Bonus", price: 215000, originalPrice: 245000 }
    ]
  },
  {
    id: "roblox",
    name: "Roblox (Robux)",
    shortName: "Roblox",
    publisher: "Roblox Corporation",
    category: "pc",
    isPopular: true,
    isFlashSale: false,
    badge: "🧱 ROBUX CEPAT",
    badgeColor: "bg-emerald-600",
    image: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=800&auto=format&fit=crop",
    banner: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
    icon: "https://cdn-icons-png.flaticon.com/512/825/825590.png",
    accentColor: "#10b981",
    currency: "Robux",
    fields: [
      { id: "userId", label: "Username Roblox", placeholder: "Contoh: CoolBuilder2026", required: true, type: "text" }
    ],
    guide: {
      text: "Masukkan Username akun Roblox Anda tanpa spasi. Pastikan akun tidak diprivate.",
      example: "Username: CoolBuilder2026"
    },
    categories: ["Semua Nominal", "Robux"],
    items: [
      { id: "rbx-80", name: "80 Robux", category: "Robux", amount: "80 R$", bonus: "Proses Otomatis", price: 16000, originalPrice: 19000 },
      { id: "rbx-400", name: "400 Robux", category: "Robux", amount: "400 R$", bonus: "Populer", price: 78000, originalPrice: 90000, isHot: true },
      { id: "rbx-800", name: "800 Robux", category: "Robux", amount: "800 R$", bonus: "Hemat 10%", price: 154000, originalPrice: 175000, isHot: true },
      { id: "rbx-1700", name: "1700 Robux", category: "Robux", amount: "1700 R$", bonus: "Sultan", price: 309000, originalPrice: 350000 },
      { id: "rbx-4500", name: "4500 Robux", category: "Robux", amount: "4500 R$", bonus: "Mega Pack", price: 775000, originalPrice: 890000 }
    ]
  },
  {
    id: "honkai-star-rail",
    name: "Honkai: Star Rail",
    shortName: "HSR",
    publisher: "HoYoverse",
    category: "anime",
    isPopular: true,
    isFlashSale: false,
    badge: "🚂 ONEiric SHARDS",
    badgeColor: "bg-indigo-600",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=800&auto=format&fit=crop",
    banner: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
    icon: "https://cdn-icons-png.flaticon.com/512/825/825590.png",
    accentColor: "#6366f1",
    currency: "Oneiric Shards",
    fields: [
      { id: "userId", label: "UID Honkai Star Rail", placeholder: "Contoh: 800192837", required: true, type: "number" },
      { 
        id: "server", 
        label: "Server", 
        placeholder: "Pilih Server", 
        required: true, 
        type: "select", 
        options: ["Asia", "America", "Europe", "TW/HK/MO"] 
      }
    ],
    guide: {
      text: "Buka menu HP dalam game Honkai: Star Rail. UID Anda terlihat di bagian bawah kartu nama Trailblazer Anda.",
      example: "UID: 800192837 | Server: Asia"
    },
    categories: ["Semua Nominal", "Pass", "Shards"],
    items: [
      { id: "hsr-pass", name: "Express Supply Pass", category: "Pass", amount: "300 + 2700 Jades", bonus: "Monthly Pass", price: 62000, originalPrice: 79000, isHot: true },
      { id: "hsr-60", name: "60 Oneiric Shards", category: "Shards", amount: "60 Shards", bonus: "Fast", price: 13500, originalPrice: 16000 },
      { id: "hsr-330", name: "300 + 30 Oneiric Shards", category: "Shards", amount: "330 Shards", bonus: "+30 Bonus", price: 65000, originalPrice: 79000 },
      { id: "hsr-1090", name: "980 + 110 Oneiric Shards", category: "Shards", amount: "1090 Shards", bonus: "+110 Bonus", price: 198000, originalPrice: 239000, isHot: true },
      { id: "hsr-2240", name: "1980 + 260 Oneiric Shards", category: "Shards", amount: "2240 Shards", bonus: "+260 Bonus", price: 395000, originalPrice: 469000 }
    ]
  },
  {
    id: "steam-wallet",
    name: "Steam Wallet Code IDR",
    shortName: "Steam",
    publisher: "Valve",
    category: "voucher",
    isPopular: false,
    isFlashSale: false,
    badge: "🎮 VOUCHER RESMI",
    badgeColor: "bg-slate-700",
    image: "https://images.unsplash.com/photo-1612287232049-5eb8c9d045d6?q=80&w=800&auto=format&fit=crop",
    banner: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
    icon: "https://cdn-icons-png.flaticon.com/512/825/825590.png",
    accentColor: "#38bdf8",
    currency: "Kode Voucher",
    fields: [
      { id: "userId", label: "Nomor WhatsApp / Email Penerima", placeholder: "Contoh: 081234567890", required: true, type: "text" }
    ],
    guide: {
      text: "Kode Voucher Steam akan otomatis dikirimkan ke WhatsApp & Email Anda setelah pembayaran berhasil. Bisa langsung di-redeem di akun Steam Anda.",
      example: "Voucher otomatis terkirim via WA/Email"
    },
    categories: ["Semua Nominal", "Voucher IDR"],
    items: [
      { id: "stm-12k", name: "Steam Wallet IDR 12.000", category: "Voucher IDR", amount: "Rp 12.000", bonus: "Kode Instan", price: 14500, originalPrice: 16000 },
      { id: "stm-45k", name: "Steam Wallet IDR 45.000", category: "Voucher IDR", amount: "Rp 45.000", bonus: "Kode Instan", price: 51000, originalPrice: 56000, isHot: true },
      { id: "stm-90k", name: "Steam Wallet IDR 90.000", category: "Voucher IDR", amount: "Rp 90.000", bonus: "Kode Instan", price: 99000, originalPrice: 110000, isHot: true },
      { id: "stm-250k", name: "Steam Wallet IDR 250.000", category: "Voucher IDR", amount: "Rp 250.000", bonus: "Kode Instan", price: 269000, originalPrice: 290000 },
      { id: "stm-400k", name: "Steam Wallet IDR 400.000", category: "Voucher IDR", amount: "Rp 400.000", bonus: "Kode Instan", price: 428000, originalPrice: 460000 }
    ]
  },
  {
    id: "fc-mobile",
    name: "EA SPORTS FC Mobile",
    shortName: "FC Mobile",
    publisher: "EA Sports",
    category: "mobile",
    isPopular: false,
    isFlashSale: false,
    badge: "⚽ FC POINTS",
    badgeColor: "bg-emerald-600",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop",
    banner: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
    icon: "https://cdn-icons-png.flaticon.com/512/825/825590.png",
    accentColor: "#10b981",
    currency: "FC Points",
    fields: [
      { id: "userId", label: "UID Pemain", placeholder: "Contoh: 104829103", required: true, type: "number" }
    ],
    guide: {
      text: "Buka menu Pengaturan akun di profil FC Mobile Anda untuk melihat User UID Anda.",
      example: "UID: 104829103"
    },
    categories: ["Semua Nominal", "FC Points"],
    items: [
      { id: "fc-100", name: "100 FC Points", category: "FC Points", amount: "100 Points", bonus: "Fast", price: 16000, originalPrice: 19000 },
      { id: "fc-500", name: "500 FC Points", category: "FC Points", amount: "500 Points", bonus: "Populer", price: 78000, originalPrice: 90000, isHot: true },
      { id: "fc-1000", name: "1050 FC Points", category: "FC Points", amount: "1050 Points", bonus: "+50 Bonus", price: 154000, originalPrice: 175000, isHot: true },
      { id: "fc-2200", name: "2200 FC Points", category: "FC Points", amount: "2200 Points", bonus: "+200 Bonus", price: 310000, originalPrice: 350000 }
    ]
  }
];

const PAYMENT_METHODS = [
  {
    group: "QRIS (Semua E-Wallet & M-Banking)",
    badge: "⚡ Tercepat & Tanpa Biaya Admin",
    items: [
      {
        id: "qris",
        name: "QRIS Realtime",
        type: "qris",
        subtext: "BCA, Mandiri, BRI, DANA, GoPay, OVO, ShopeePay",
        fee: 0,
        feeType: "flat",
        icon: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_QRIS.svg",
        color: "#00d2ff",
        recommended: true
      }
    ]
  },
  {
    group: "E-Wallet Indonesia",
    badge: "Verifikasi Otomatis 1-3 Detik",
    items: [
      {
        id: "dana",
        name: "DANA",
        type: "ewallet",
        subtext: "Bayar langsung via aplikasi DANA",
        fee: 500,
        feeType: "flat",
        icon: "https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg",
        color: "#118eea"
      },
      {
        id: "gopay",
        name: "GoPay",
        type: "ewallet",
        subtext: "Gojek / GoPay App",
        fee: 500,
        feeType: "flat",
        icon: "https://upload.wikimedia.org/wikipedia/commons/8/86/Gopay_logo.svg",
        color: "#00aa13"
      },
      {
        id: "ovo",
        name: "OVO",
        type: "ewallet",
        subtext: "OVO Cash & Points",
        fee: 750,
        feeType: "flat",
        icon: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Logo_ovo_purple.svg",
        color: "#4c2a86"
      },
      {
        id: "shopeepay",
        name: "ShopeePay",
        type: "ewallet",
        subtext: "Scan QR atau Shopee App",
        fee: 500,
        feeType: "flat",
        icon: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Shopee.svg",
        color: "#ee4d2d"
      }
    ]
  },
  {
    group: "Virtual Account Bank",
    badge: "Bebas Jam Offline",
    items: [
      {
        id: "bca-va",
        name: "BCA Virtual Account",
        type: "va",
        subtext: "m-BCA, KlikBCA & ATM BCA",
        fee: 1000,
        feeType: "flat",
        icon: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg",
        color: "#00569f"
      },
      {
        id: "mandiri-va",
        name: "Mandiri Livin' VA",
        type: "va",
        subtext: "Livin by Mandiri & ATM",
        fee: 1000,
        feeType: "flat",
        icon: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg",
        color: "#003d79"
      },
      {
        id: "bri-va",
        name: "BRI BRIVA",
        type: "va",
        subtext: "BRImo & ATM BRI",
        fee: 1000,
        feeType: "flat",
        icon: "https://upload.wikimedia.org/wikipedia/commons/9/97/Logo_BRI.png",
        color: "#00529c"
      },
      {
        id: "bni-va",
        name: "BNI Virtual Account",
        type: "va",
        subtext: "BNI Mobile Banking & ATM",
        fee: 1000,
        feeType: "flat",
        icon: "https://upload.wikimedia.org/wikipedia/id/5/55/BNI_logo.svg",
        color: "#f15a24"
      }
    ]
  },
  {
    group: "Gerai Minimarket",
    badge: "Bayar Tunai di Kasir",
    items: [
      {
        id: "alfamart",
        name: "Alfamart / Alfamidi",
        type: "retail",
        subtext: "Tunjukkan kode bayar ke kasir",
        fee: 2500,
        feeType: "flat",
        icon: "https://upload.wikimedia.org/wikipedia/commons/8/86/Alfamart_logo.svg",
        color: "#ed1c24"
      },
      {
        id: "indomaret",
        name: "Indomaret",
        type: "retail",
        subtext: "Tunjukkan kode bayar ke kasir",
        fee: 2500,
        feeType: "flat",
        icon: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Logo_Indomaret.png",
        color: "#00529c"
      }
    ]
  }
];

const PROMO_CODES = [
  {
    code: "MOIZYHEMAT",
    discountPercent: 10,
    maxDiscount: 25000,
    minSpend: 20000,
    description: "Diskon 10% Spesial MOIZYSHOP (Maks Rp 25.000)"
  },
  {
    code: "BARU10",
    discountNominal: 10000,
    minSpend: 50000,
    description: "Potongan Rp 10.000 untuk Minimal Belanja Rp 50.000"
  },
  {
    code: "CODAPROMO",
    discountNominal: 5000,
    minSpend: 25000,
    description: "Potongan Langsung Rp 5.000 untuk Semua Game"
  },
  {
    code: "SULTAN",
    discountPercent: 15,
    maxDiscount: 50000,
    minSpend: 100000,
    description: "Diskon 15% Spesial Sultan (Maks Rp 50.000)"
  }
];

const TESTIMONIALS = [
  {
    name: "Rizky Ramadhan",
    game: "Mobile Legends: Bang Bang",
    item: "Weekly Diamond Pass",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80",
    rating: 5,
    comment: "Gokil parah! Baru transfer QRIS, gak sampai 5 detik Weekly Diamond Pass langsung masuk di MLBB. MOIZYSHOP emang rekomen banget!",
    date: "10 menit yang lalu"
  },
  {
    name: "Dimas Anggara",
    game: "Valorant",
    item: "2050 Valorant Points",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80",
    rating: 5,
    comment: "Beli skin Kuronami langsung gas topup di sini. Harga jauh lebih murah dibanding tempat lain dan cs nya ramah banget fast respon.",
    date: "25 menit yang lalu"
  },
  {
    name: "Amanda Putri",
    game: "Genshin Impact",
    item: "Blessing of Welkin Moon",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
    rating: 5,
    comment: "Topup Genshin aman dan legal, UID doang tanpa login akun jadi sangat terjamin privasinya. Bakal langganan terus di MOIZYSHOP!",
    date: "1 jam yang lalu"
  },
  {
    name: "Fajar Nugraha",
    game: "Free Fire",
    item: "720 Diamonds",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    rating: 5,
    comment: "Promo kode MOIZYHEMAT nya beneran kepotong banyak. Auto langganan buat push rank bareng squad!",
    date: "2 jam yang lalu"
  }
];

const LIVE_PURCHASES = [
  { phone: "0812-4829-****", game: "Mobile Legends", item: "86 Diamonds", time: "2 detik yang lalu" },
  { phone: "0857-1934-****", game: "Free Fire", item: "Weekly Membership", time: "5 detik yang lalu" },
  { phone: "0896-7281-****", game: "Genshin Impact", item: "Blessing of Welkin Moon", time: "9 detik yang lalu" },
  { phone: "0813-9021-****", game: "Valorant", item: "1000 VP", time: "14 detik yang lalu" },
  { phone: "0878-3829-****", game: "Honor of Kings", item: "264 Tokens", time: "19 detik yang lalu" },
  { phone: "0821-6672-****", game: "Mobile Legends", item: "Weekly Diamond Pass", time: "24 detik yang lalu" }
];
