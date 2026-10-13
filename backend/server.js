/**
 * MOIZYSHOP - Node.js Express Backend REST API
 * Production-ready server with JSON/SQLite database & Webhook Support
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_DIR = path.join(__dirname, 'data');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..'))); // Serve static files

// Helper functions for JSON database
function readJson(filename) {
  const filePath = path.join(DATA_DIR, filename);
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  }
  return [];
}

function writeJson(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// 1. Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'MOIZYSHOP Node.js Express Backend',
    version: '1.0.0',
    time: new Date().toISOString()
  });
});

// 2. Get Games Catalog
app.get('/api/games', (req, res) => {
  const games = readJson('games.json');
  res.json({ success: true, data: games });
});

// 3. Get Game Detail by ID
app.get('/api/games/:id', (req, res) => {
  const games = readJson('games.json');
  const game = games.find(g => g.id === req.params.id);
  if (!game) {
    return res.status(404).json({ success: false, message: 'Game tidak ditemukan' });
  }
  res.json({ success: true, data: game });
});

// 4. Get Payment Methods
app.get('/api/payments', (req, res) => {
  const payments = readJson('payments.json');
  res.json({ success: true, data: payments });
});

// 5. Account Check / Nickname Verification Simulator
app.post('/api/check-account', (req, res) => {
  const { userId, zoneId } = req.body;
  const mockNames = ['MOIZY_PRO_99', 'ShadowHunter', 'SkyWalker_ID', 'NightsWatch', 'Valkyrie_King', 'GamerLegend_ID'];
  const nickname = mockNames[Math.floor(Math.random() * mockNames.length)];

  res.json({
    success: true,
    verified: true,
    nickname,
    userId,
    zoneId
  });
});

// 6. Validate Promo Code
app.post('/api/promo/validate', (req, res) => {
  const { code, subtotal } = req.body;
  if (!code) {
    return res.status(400).json({ success: false, message: 'Kode promo harus diisi' });
  }

  const promos = readJson('promos.json');
  const promo = promos.find(p => p.code.toUpperCase() === code.trim().toUpperCase() && p.isActive);

  if (!promo) {
    return res.status(400).json({ success: false, message: 'Kode promo tidak valid atau kadaluarsa' });
  }

  if (promo.minSpend && subtotal < promo.minSpend) {
    return res.status(400).json({
      success: false,
      message: `Minimal belanja Rp ${promo.minSpend.toLocaleString('id-ID')} untuk menggunakan kupon ini`
    });
  }

  let discount = 0;
  if (promo.discountNominal) {
    discount = promo.discountNominal;
  } else if (promo.discountPercent) {
    discount = Math.round((subtotal * promo.discountPercent) / 100);
    if (promo.maxDiscount && discount > promo.maxDiscount) {
      discount = promo.maxDiscount;
    }
  }

  res.json({
    success: true,
    promo,
    discount,
    message: `Kupon ${promo.code} berhasil digunakan!`
  });
});

// 7. Create New Order
app.post('/api/orders/create', (req, res) => {
  const {
    gameId,
    gameName,
    gamePublisher,
    accountData,
    item,
    payment,
    promo,
    subtotal,
    fee,
    discount,
    total,
    whatsapp
  } = req.body;

  if (!item || !payment || !whatsapp) {
    return res.status(400).json({ success: false, message: 'Data pesanan tidak lengkap' });
  }

  const invoiceId = 'MOIZY-' + Math.floor(100000 + Math.random() * 900000);
  const now = new Date().toISOString();

  const newOrder = {
    invoiceId,
    createdAt: now,
    updatedAt: now,
    status: 'MENUNGGU_PEMBAYARAN',
    gameId,
    gameName,
    gamePublisher,
    accountData,
    item,
    payment,
    promo,
    subtotal,
    fee,
    discount,
    total,
    whatsapp
  };

  const orders = readJson('orders.json');
  orders.unshift(newOrder);
  writeJson('orders.json', orders);

  res.status(201).json({
    success: true,
    message: 'Pesanan berhasil dibuat',
    order: newOrder
  });
});

// 8. Track Order by Invoice ID or Phone
app.get('/api/orders/:invoiceId', (req, res) => {
  const query = req.params.invoiceId.trim().toUpperCase();
  const orders = readJson('orders.json');
  const order = orders.find(o => 
    o.invoiceId.toUpperCase() === query || 
    o.whatsapp === query || 
    (o.accountData && o.accountData.userId === query)
  );

  if (!order) {
    return res.status(404).json({ success: false, message: 'Pesanan tidak ditemukan' });
  }

  res.json({ success: true, order });
});

// 9. Payment Simulation
app.post('/api/orders/simulate-pay', (req, res) => {
  const { invoiceId } = req.body;
  const orders = readJson('orders.json');
  const index = orders.findIndex(o => o.invoiceId === invoiceId);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Pesanan tidak ditemukan' });
  }

  orders[index].status = 'SUKSES';
  orders[index].updatedAt = new Date().toISOString();
  writeJson('orders.json', orders);

  res.json({
    success: true,
    message: 'Pembayaran sukses diverifikasi',
    order: orders[index]
  });
});

// 10. Admin Endpoints
app.get('/api/admin/orders', (req, res) => {
  const orders = readJson('orders.json');
  res.json({ success: true, data: orders });
});

app.post('/api/admin/orders/update-status', (req, res) => {
  const { invoiceId, status } = req.body;
  const orders = readJson('orders.json');
  const index = orders.findIndex(o => o.invoiceId === invoiceId);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Pesanan tidak ditemukan' });
  }

  orders[index].status = status;
  orders[index].updatedAt = new Date().toISOString();
  writeJson('orders.json', orders);

  res.json({ success: true, order: orders[index] });
});

app.get('/api/admin/stats', (req, res) => {
  const orders = readJson('orders.json');
  let totalRevenue = 0;
  let successOrders = 0;
  let pendingOrders = 0;

  orders.forEach(o => {
    if (o.status === 'SUKSES') {
      totalRevenue += Number(o.total || 0);
      successOrders++;
    } else {
      pendingOrders++;
    }
  });

  res.json({
    success: true,
    stats: {
      totalRevenue,
      totalOrders: orders.length,
      successOrders,
      pendingOrders
    }
  });
});

// 11. Payment Gateway Webhook Callback (Tripay / Midtrans Example)
app.post('/api/payment/webhook', (req, res) => {
  console.log('Received Webhook Callback:', req.body);
  // Example Tripay callback payload handling:
  const { merchant_ref, status } = req.body;
  if (merchant_ref) {
    const orders = readJson('orders.json');
    const index = orders.findIndex(o => o.invoiceId === merchant_ref);
    if (index !== -1) {
      if (status === 'PAID') {
        orders[index].status = 'SUKSES';
      } else if (status === 'EXPIRED') {
        orders[index].status = 'KEDALUWARSA';
      }
      orders[index].updatedAt = new Date().toISOString();
      writeJson('orders.json', orders);
    }
  }
  res.json({ success: true });
});

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 MOIZYSHOP Express Server berjalan di port: ${PORT}`);
  console.log(`🌐 Akses: http://localhost:${PORT}`);
  console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`=======================================================`);
});

