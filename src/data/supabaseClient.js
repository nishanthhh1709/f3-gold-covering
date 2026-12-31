/* ==========================================================================
   F3 Gold Covering — Lightweight Zero-Dependency Supabase REST & Auth Client
   Compatible with both new `sb_publishable_...` keys and legacy `anon` JWTs.
   Note: NEVER place `service_role` / `sb_secret_...` keys in frontend code!
   ========================================================================== */
(function () {
  function normalizeBaseUrl(raw) {
    if (!raw) return '';
    return String(raw)
      .trim()
      .replace(/\/rest\/v1\/?$/i, '')
      .replace(/\/+$/, '');
  }

  function getConfig() {
    const cfg = (window.F3StoreData && window.F3StoreData.supabase) || {};
    return {
      url: normalizeBaseUrl(cfg.url || ''),
      key: String(cfg.publishableKey || '').trim(),
    };
  }

  function isLegacyJwt(key) {
    return key.startsWith('eyJ');
  }

  function buildHeaders(accessToken, extraHeaders) {
    const { key } = getConfig();
    const headers = Object.assign(
      {
        apikey: key,
        'Content-Type': 'application/json',
      },
      extraHeaders || {}
    );
    // For sb_publishable_... keys, only attach Authorization when we have a real user JWT
    if (accessToken) {
      headers.Authorization = 'Bearer ' + accessToken;
    } else if (isLegacyJwt(key)) {
      headers.Authorization = 'Bearer ' + key;
    }
    return headers;
  }

  async function parseError(res) {
    try {
      const data = await res.json();
      return data.msg || data.message || data.error_description || data.error || `HTTP ${res.status}`;
    } catch (e) {
      return `HTTP ${res.status}`;
    }
  }

  function mapDbProduct(row) {
    const localList = (window.F3StoreData && window.F3StoreData.products) || [];
    const local = localList.find((p) => p.id === row.id) || {};
    return Object.assign(
      {
        sizes: ['Standard'],
        specs: ['Micro-Gold Covering Finish', '6 Month Color Warranty'],
        alt: row.title,
        featuredTopLevel: row.category !== 'Necklace' && row.category !== 'Rings',
      },
      local,
      {
        id: row.id,
        title: row.title,
        category: row.category,
        price: Number(row.price),
        mrp: Number(row.mrp),
        stock: Number(row.stock ?? 0),
        badge: row.badge || '',
        isNewArrival: Boolean(row.is_new_arrival),
        image: row.image || local.image || './assets/prod-antique-jhumka.jpg',
        defaultTone: row.default_tone || 'yellow',
        rating: Number(row.rating ?? 4.8),
        reviews: Number(row.reviews ?? 0),
        description: row.description || local.description || '',
      }
    );
  }

  function mapDbOrder(row) {
    let items = row.items;
    if (typeof items === 'string') {
      try {
        items = JSON.parse(items);
      } catch (e) {
        items = [];
      }
    }
    return {
      id: row.id,
      customerName: row.customer_name,
      phone: row.phone,
      city: row.city || '',
      address: row.address || '',
      items: Array.isArray(items) ? items : [],
      totalAmount: Number(row.total_amount || 0),
      status: row.status || 'Pending',
      source: row.source || 'Website',
      notes: row.notes || '',
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  function generateOrderId() {
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `F3-${rand}`;
  }

  window.F3Supabase = {
    isConfigured() {
      const { url, key } = getConfig();
      return Boolean(url && key);
    },

    getProjectUrl() {
      return getConfig().url;
    },

    async healthCheck() {
      const { url } = getConfig();
      if (!url) return false;
      try {
        const res = await fetch(`${url}/auth/v1/settings`, {
          method: 'GET',
          headers: buildHeaders(null),
        });
        return res.ok;
      } catch (e) {
        return false;
      }
    },

    async isAdmin(accessToken) {
      const { url } = getConfig();
      const res = await fetch(`${url}/rest/v1/rpc/is_admin`, {
        method: 'POST',
        headers: buildHeaders(accessToken),
        body: '{}',
      });
      if (!res.ok) return false;
      const val = await res.json();
      return val === true;
    },

    async signIn(email, password) {
      const { url } = getConfig();
      const res = await fetch(`${url}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: buildHeaders(null),
        body: JSON.stringify({ email: String(email).trim(), password }),
      });
      if (!res.ok) {
        throw new Error(await parseError(res));
      }
      const session = await res.json();
      const adminOk = await this.isAdmin(session.access_token);
      if (!adminOk) {
        await this.signOut(session.access_token).catch(() => {});
        throw new Error(
          'This account is not listed in public.admins. Run the insert into public.admins SQL with your UID in Supabase.'
        );
      }
      return {
        accessToken: session.access_token,
        refreshToken: session.refresh_token,
        expiresAt: session.expires_at,
        user: session.user,
      };
    },

    async signOut(accessToken) {
      const { url } = getConfig();
      if (!accessToken) return;
      await fetch(`${url}/auth/v1/logout`, {
        method: 'POST',
        headers: buildHeaders(accessToken),
      });
    },

    async getProducts() {
      const { url } = getConfig();
      const res = await fetch(`${url}/rest/v1/products?select=*&order=created_at.asc`, {
        method: 'GET',
        headers: buildHeaders(null),
      });
      if (!res.ok) throw new Error(await parseError(res));
      const rows = await res.json();
      return (Array.isArray(rows) ? rows : []).map(mapDbProduct);
    },

    async createOrder({ customerName, phone, city, address, items, source, notes }) {
      const { url } = getConfig();
      const orderId = generateOrderId();
      const totalAmount = items.reduce(
        (sum, i) => sum + Number(i.price || 0) * Number(i.qty || 1),
        0
      );
      // Use Prefer: return=minimal because public RLS permits INSERT only (no public SELECT on orders)
      const res = await fetch(`${url}/rest/v1/orders`, {
        method: 'POST',
        headers: buildHeaders(null, { Prefer: 'return=minimal' }),
        body: JSON.stringify({
          id: orderId,
          customer_name: customerName,
          phone,
          city: city || '',
          address: address || '',
          items,
          total_amount: totalAmount,
          status: 'Pending',
          source: source || 'Website',
          notes: notes || '',
        }),
      });
      if (!res.ok) {
        throw new Error(await parseError(res));
      }
      return { orderId, totalAmount, status: 'Pending' };
    },

    async addSubscriber(contact) {
      const { url } = getConfig();
      const res = await fetch(`${url}/rest/v1/subscribers`, {
        method: 'POST',
        headers: buildHeaders(null, { Prefer: 'return=minimal' }),
        body: JSON.stringify({ contact }),
      });
      // 409 Conflict simply means this email/phone is already subscribed
      if (res.status === 409) {
        return { ok: true, alreadyExists: true };
      }
      if (!res.ok) {
        throw new Error(await parseError(res));
      }
      return { ok: true, alreadyExists: false };
    },

    async getAdminDashboard(accessToken) {
      const { url } = getConfig();
      const [ordersRes, productsRes, subsRes] = await Promise.all([
        fetch(`${url}/rest/v1/orders?select=*&order=created_at.desc`, {
          headers: buildHeaders(accessToken),
        }),
        fetch(`${url}/rest/v1/products?select=*&order=stock.asc`, {
          headers: buildHeaders(accessToken),
        }),
        fetch(`${url}/rest/v1/subscribers?select=id`, {
          headers: buildHeaders(accessToken, { Prefer: 'count=exact' }),
        }),
      ]);

      if (ordersRes.status === 401 || productsRes.status === 401) {
        const err = new Error('Session expired. Please sign in again.');
        err.status = 401;
        throw err;
      }
      if (!ordersRes.ok) throw new Error(await parseError(ordersRes));
      if (!productsRes.ok) throw new Error(await parseError(productsRes));

      const ordersRaw = await ordersRes.json();
      const productsRaw = await productsRes.json();
      const rangeHeader = subsRes.headers.get('content-range') || '';
      const subsCount = rangeHeader.includes('/')
        ? Number(rangeHeader.split('/')[1]) || 0
        : (subsRes.ok ? (await subsRes.json()).length : 0);

      const orders = (Array.isArray(ordersRaw) ? ordersRaw : []).map(mapDbOrder);
      const products = (Array.isArray(productsRaw) ? productsRaw : []).map(mapDbProduct);

      const valid = orders.filter((o) => o.status !== 'Cancelled');
      const totalSales = valid.reduce((s, o) => s + o.totalAmount, 0);
      const pendingOrders = orders.filter((o) => o.status === 'Pending');
      const lowStockProducts = products.filter((p) => (p.stock || 0) <= 5);

      const catMap = {};
      valid.forEach((o) => {
        (o.items || []).forEach((it) => {
          const c = it.category || 'Other';
          catMap[c] = (catMap[c] || 0) + Number(it.price || 0) * Number(it.qty || 1);
        });
      });

      return {
        metrics: {
          totalSales,
          totalOrders: orders.length,
          pendingCount: pendingOrders.length,
          confirmedCount: orders.filter((o) => o.status === 'Confirmed').length,
          shippedCount: orders.filter((o) => o.status === 'Shipped').length,
          deliveredCount: orders.filter((o) => o.status === 'Delivered').length,
          lowStockCount: lowStockProducts.length,
          subscribersCount: subsCount,
        },
        salesByCategory: Object.keys(catMap)
          .map((category) => ({ category, amount: catMap[category] }))
          .sort((a, b) => b.amount - a.amount),
        pendingOrders,
        recentOrders: orders,
        lowStockProducts,
        products,
      };
    },

    async updateOrderStatus(accessToken, orderId, status) {
      const { url } = getConfig();
      const res = await fetch(`${url}/rest/v1/orders?id=eq.${encodeURIComponent(orderId)}`, {
        method: 'PATCH',
        headers: buildHeaders(accessToken, { Prefer: 'return=representation' }),
        body: JSON.stringify({ status, updated_at: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error(await parseError(res));
      return res.json();
    },

    async createProduct(accessToken, p) {
      const { url } = getConfig();
      const pid = p.id || `f3-${Date.now().toString(36)}`;
      const res = await fetch(`${url}/rest/v1/products`, {
        method: 'POST',
        headers: buildHeaders(accessToken, { Prefer: 'return=representation' }),
        body: JSON.stringify({
          id: pid,
          title: p.title,
          category: p.category,
          price: Number(p.price),
          mrp: Math.max(Number(p.price), Number(p.mrp || p.price)),
          stock: Math.max(0, Number(p.stock ?? 10)),
          badge: p.badge || (p.isNewArrival ? 'NEW' : ''),
          is_new_arrival: Boolean(p.isNewArrival),
          image: p.image || './assets/prod-antique-jhumka.jpg',
          default_tone: p.defaultTone || 'yellow',
          rating: Number(p.rating ?? 4.9),
          reviews: Number(p.reviews ?? 0),
          description: p.description || '',
        }),
      });
      if (!res.ok) throw new Error(await parseError(res));
      return res.json();
    },

    async updateProduct(accessToken, productId, patch) {
      const { url } = getConfig();
      const body = {};
      if ('stock' in patch) body.stock = Math.max(0, Number(patch.stock));
      if ('price' in patch) body.price = Math.max(1, Number(patch.price));
      if ('isNewArrival' in patch) body.is_new_arrival = Boolean(patch.isNewArrival);
      const res = await fetch(`${url}/rest/v1/products?id=eq.${encodeURIComponent(productId)}`, {
        method: 'PATCH',
        headers: buildHeaders(accessToken, { Prefer: 'return=representation' }),
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(await parseError(res));
      return res.json();
    },

    async deleteProduct(accessToken, productId) {
      const { url } = getConfig();
      const res = await fetch(`${url}/rest/v1/products?id=eq.${encodeURIComponent(productId)}`, {
        method: 'DELETE',
        headers: buildHeaders(accessToken),
      });
      if (!res.ok) throw new Error(await parseError(res));
    },

    async seedProducts(accessToken, products) {
      const { url } = getConfig();
      const rows = products.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        price: Number(p.price),
        mrp: Math.max(Number(p.price), Number(p.mrp || p.price)),
        stock: Math.max(0, Number(p.stock ?? 10)),
        badge: p.badge || '',
        is_new_arrival: Boolean(p.isNewArrival),
        image: p.image || '',
        default_tone: p.defaultTone || 'yellow',
        rating: Number(p.rating ?? 4.8),
        reviews: Number(p.reviews ?? 0),
        description: p.description || '',
      }));
      const res = await fetch(`${url}/rest/v1/products?on_conflict=id`, {
        method: 'POST',
        headers: buildHeaders(accessToken, { Prefer: 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(rows),
      });
      if (!res.ok) throw new Error(await parseError(res));
      return { count: rows.length };
    },
  };
})();
