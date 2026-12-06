/**
 * MOIZYSHOP - API Client Bridge
 * Connects frontend to backend REST API with seamless local fallback
 */

const isLocalEnvironment =
  window.location.protocol === 'file:' ||
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1';
const API_BASE_URL = isLocalEnvironment ? 'http://localhost:5000/api' : null;

const MoizyAPI = {
  isBackendAvailable: false,

  // Check if Backend Server is active
  async checkHealth() {
    if (!API_BASE_URL) return false;

    try {
      const res = await fetch(`${API_BASE_URL}/health`, { method: 'GET', cache: 'no-cache' });
      if (res.ok) {
        this.isBackendAvailable = true;
        console.log('✅ MOIZYSHOP Backend Connected: http://localhost:5000/api');
        return true;
      }
    } catch (e) {
      this.isBackendAvailable = false;
      console.log('ℹ️ Running in Client-First Mode (Backend offline or direct file access)');
    }
    return false;
  },

  // Get Games
  async getGames() {
    if (this.isBackendAvailable) {
      try {
        const res = await fetch(`${API_BASE_URL}/games`);
        const json = await res.json();
        if (json.success) return json.data;
      } catch (e) {}
    }
    return typeof GAMES_DATA !== 'undefined' ? GAMES_DATA : [];
  },

  // Validate Promo Code
  async validatePromo(code, subtotal) {
    if (this.isBackendAvailable) {
      try {
        const res = await fetch(`${API_BASE_URL}/promo/validate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code, subtotal })
        });
        return await res.json();
      } catch (e) {}
    }

    // Local Fallback
    if (typeof PROMO_CODES !== 'undefined') {
      const found = PROMO_CODES.find(p => p.code.toUpperCase() === code.trim().toUpperCase());
      if (!found) return { success: false, message: 'Kode promo tidak valid' };
      if (found.minSpend && subtotal < found.minSpend) {
        return { success: false, message: `Minimal belanja Rp ${found.minSpend.toLocaleString('id-ID')}` };
      }

      let discount = 0;
      if (found.discountNominal) {
        discount = found.discountNominal;
      } else if (found.discountPercent) {
        discount = Math.round((subtotal * found.discountPercent) / 100);
        if (found.maxDiscount && discount > found.maxDiscount) discount = found.maxDiscount;
      }

      return { success: true, promo: found, discount, message: 'Kupon berhasil digunakan!' };
    }
    return { success: false, message: 'Gagal memvalidasi kupon' };
  },

  // Create Order
  async createOrder(orderPayload) {
    if (this.isBackendAvailable) {
      try {
        const res = await fetch(`${API_BASE_URL}/orders/create`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderPayload)
        });
        const json = await res.json();
        if (json.success) return json.order;
      } catch (e) {
        console.error('API create order failed, saving locally', e);
      }
    }
    return null;
  },

  // Get Order by Invoice
  async getOrder(invoiceId) {
    if (this.isBackendAvailable) {
      try {
        const res = await fetch(`${API_BASE_URL}/orders/${encodeURIComponent(invoiceId)}`);
        const json = await res.json();
        if (json.success) return json.order;
      } catch (e) {}
    }
    return null;
  },

  // Simulate Payment
  async simulatePayment(invoiceId) {
    if (this.isBackendAvailable) {
      try {
        const res = await fetch(`${API_BASE_URL}/orders/simulate-pay`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ invoiceId })
        });
        const json = await res.json();
        if (json.success) return json.order;
      } catch (e) {}
    }
    return null;
  },

  // Admin: Get all orders
  async getAdminOrders() {
    if (this.isBackendAvailable) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/orders`);
        const json = await res.json();
        if (json.success) return json.data;
      } catch (e) {}
    }
    return typeof getStoredOrders === 'function' ? getStoredOrders() : [];
  },

  // Admin: Get stats
  async getAdminStats() {
    if (this.isBackendAvailable) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/stats`);
        const json = await res.json();
        if (json.success) return json.stats;
      } catch (e) {}
    }
    return null;
  },

  // Admin: Update order status
  async updateOrderStatus(invoiceId, status) {
    if (this.isBackendAvailable) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/orders/update-status`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ invoiceId, status })
        });
        return await res.json();
      } catch (e) {}
    }
    return null;
  }
};

// Check health on initialization
document.addEventListener('DOMContentLoaded', () => {
  MoizyAPI.checkHealth();
});

