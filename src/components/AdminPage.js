/* ==========================================================================
   Secure Admin Dashboard Page (#admin)
   - Connects to Python backend (backend/server.py) using salted PBKDF2-SHA256
     auth + Bearer session token.
   - Zero hardcoded passwords in frontend JS.
   - If hosted purely on static GitHub Pages without a running backend, offers
     an explicit, clearly labeled "Preview Dashboard (Local Demo Data)" mode
     so the owner can inspect the UI while setting up their Python server.
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState, useEffect, useCallback } = React;
  const Icons = window.F3Icons;
  const formatINR = window.F3StoreData.formatINR;

  const TOKEN_KEY = 'f3_admin_token';
  const API_URL_KEY = 'f3_admin_api_url';
  const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

  function buildDemoDashboard(orders, products) {
    const valid = orders.filter((o) => o.status !== 'Cancelled');
    const totalSales = valid.reduce((s, o) => s + o.totalAmount, 0);
    const catMap = {};
    valid.forEach((o) => {
      (o.items || []).forEach((it) => {
        const c = it.category || 'Other';
        catMap[c] = (catMap[c] || 0) + Number(it.price || 0) * Number(it.qty || 1);
      });
    });
    const salesByCategory = Object.keys(catMap)
      .map((category) => ({ category, amount: catMap[category] }))
      .sort((a, b) => b.amount - a.amount);
    const pendingOrders = orders.filter((o) => o.status === 'Pending');
    const lowStockProducts = products.filter((p) => (p.stock || 0) <= 5);
    return {
      admin: { username: 'preview-mode' },
      metrics: {
        totalSales,
        totalOrders: orders.length,
        pendingCount: pendingOrders.length,
        confirmedCount: orders.filter((o) => o.status === 'Confirmed').length,
        shippedCount: orders.filter((o) => o.status === 'Shipped').length,
        deliveredCount: orders.filter((o) => o.status === 'Delivered').length,
        lowStockCount: lowStockProducts.length,
        subscribersCount: (JSON.parse(window.localStorage.getItem('f3_launch_subscribers') || '[]') || []).length,
      },
      salesByCategory,
      pendingOrders,
      recentOrders: orders,
      lowStockProducts,
      products,
    };
  }

  window.F3AdminPage = function AdminPage({
    brand,
    defaultApiBase,
    fallbackProducts,
    demoOrders,
    onExitAdmin,
    onCatalogUpdated,
  }) {
    const [apiBase, setApiBase] = useState(() => {
      try {
        return window.localStorage.getItem(API_URL_KEY) || defaultApiBase || '';
      } catch (e) {
        return defaultApiBase || '';
      }
    });
    const [token, setToken] = useState(() => {
      try {
        return window.sessionStorage.getItem(TOKEN_KEY) || '';
      } catch (e) {
        return '';
      }
    });
    const [previewMode, setPreviewMode] = useState(false);
    const [backendOnline, setBackendOnline] = useState(null);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [authError, setAuthError] = useState('');
    const [authLoading, setAuthLoading] = useState(false);

    const [dashboard, setDashboard] = useState(null);
    const [activeTab, setActiveTab] = useState('overview'); // overview | pending | orders | products
    const [orderFilter, setOrderFilter] = useState('All');
    const [localOrders, setLocalOrders] = useState(demoOrders);
    const [localProducts, setLocalProducts] = useState(fallbackProducts);
    const [notice, setNotice] = useState('');
    const [newProd, setNewProd] = useState({
      title: '',
      category: 'Earrings',
      price: '',
      mrp: '',
      stock: '10',
      isNewArrival: true,
    });

    const flash = (msg) => {
      setNotice(msg);
      setTimeout(() => setNotice(''), 2800);
    };

    const checkHealth = useCallback(async (base) => {
      try {
        const res = await fetch(`${base}/api/health`, { method: 'GET' });
        setBackendOnline(res.ok);
      } catch (e) {
        setBackendOnline(false);
      }
    }, []);

    useEffect(() => {
      checkHealth(apiBase);
    }, [apiBase, checkHealth]);

    const fetchDashboard = useCallback(
      async (tok, base) => {
        try {
          const res = await fetch(`${base}/api/admin/dashboard`, {
            headers: { Authorization: `Bearer ${tok}` },
          });
          if (res.status === 401) {
            setToken('');
            window.sessionStorage.removeItem(TOKEN_KEY);
            setDashboard(null);
            return;
          }
          if (!res.ok) throw new Error('Failed to load dashboard');
          const json = await res.json();
          setDashboard(json);
          setBackendOnline(true);
        } catch (err) {
          setAuthError('Could not reach backend server to load dashboard.');
        }
      },
      []
    );

    useEffect(() => {
      if (token && !previewMode) {
        fetchDashboard(token, apiBase);
      }
    }, [token, apiBase, previewMode, fetchDashboard]);

    useEffect(() => {
      if (previewMode) {
        setDashboard(buildDemoDashboard(localOrders, localProducts));
      }
    }, [previewMode, localOrders, localProducts]);

    const handleLogin = async (e) => {
      e.preventDefault();
      setAuthError('');
      setAuthLoading(true);
      try {
        window.localStorage.setItem(API_URL_KEY, apiBase);
      } catch (e1) {}
      try {
        const res = await fetch(`${apiBase}/api/admin/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: username.trim(), password }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setAuthError(data.error || 'Invalid credentials.');
          setAuthLoading(false);
          return;
        }
        setToken(data.token);
        setPassword('');
        setPreviewMode(false);
        try {
          window.sessionStorage.setItem(TOKEN_KEY, data.token);
        } catch (e2) {}
      } catch (err) {
        setBackendOnline(false);
        setAuthError(
          'Python backend is not reachable at this URL. Start it with `python backend/server.py`, or open Preview Mode below to explore the UI.'
        );
      } finally {
        setAuthLoading(false);
      }
    };

    const handleLogout = async () => {
      if (token && !previewMode) {
        try {
          await fetch(`${apiBase}/api/admin/logout`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
          });
        } catch (e) {}
      }
      setToken('');
      setPreviewMode(false);
      setDashboard(null);
      try {
        window.sessionStorage.removeItem(TOKEN_KEY);
      } catch (e) {}
    };

    const handleStatusChange = async (orderId, nextStatus) => {
      if (previewMode) {
        setLocalOrders((prev) =>
          prev.map((o) => (o.id === orderId ? Object.assign({}, o, { status: nextStatus }) : o))
        );
        flash(`Order ${orderId} updated to ${nextStatus} (preview)`);
        return;
      }
      try {
        const res = await fetch(`${apiBase}/api/admin/orders/${orderId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: nextStatus }),
        });
        if (!res.ok) throw new Error('Update failed');
        flash(`Order ${orderId} marked as ${nextStatus}`);
        fetchDashboard(token, apiBase);
      } catch (e) {
        flash('Could not update order status.');
      }
    };

    const handleAddProduct = async (e) => {
      e.preventDefault();
      if (!newProd.title.trim() || !newProd.price) return;
      const payload = {
        title: newProd.title.trim(),
        category: newProd.category,
        price: Number(newProd.price),
        mrp: Number(newProd.mrp || Math.round(Number(newProd.price) / 0.7)),
        stock: Number(newProd.stock || 10),
        isNewArrival: Boolean(newProd.isNewArrival),
        image: './assets/prod-antique-jhumka.jpg',
        badge: newProd.isNewArrival ? 'NEW' : '',
      };

      if (previewMode) {
        const created = Object.assign({ id: 'f3-demo-' + Date.now(), rating: 5.0, reviews: 0 }, payload);
        setLocalProducts((prev) => [created, ...prev]);
        setNewProd({ title: '', category: 'Earrings', price: '', mrp: '', stock: '10', isNewArrival: true });
        flash(`Added ${created.title} (preview)`);
        return;
      }
      try {
        const res = await fetch(`${apiBase}/api/admin/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('Add failed');
        setNewProd({ title: '', category: 'Earrings', price: '', mrp: '', stock: '10', isNewArrival: true });
        flash('New product added to SQLite catalog!');
        fetchDashboard(token, apiBase);
        if (onCatalogUpdated) onCatalogUpdated();
      } catch (err) {
        flash('Could not add product.');
      }
    };

    const handleStockAdjust = async (productId, nextStock) => {
      const clamped = Math.max(0, nextStock);
      if (previewMode) {
        setLocalProducts((prev) =>
          prev.map((p) => (p.id === productId ? Object.assign({}, p, { stock: clamped }) : p))
        );
        return;
      }
      try {
        await fetch(`${apiBase}/api/admin/products/${productId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ stock: clamped }),
        });
        fetchDashboard(token, apiBase);
      } catch (e) {}
    };

    const handleToggleNew = async (product) => {
      if (previewMode) {
        setLocalProducts((prev) =>
          prev.map((p) => (p.id === product.id ? Object.assign({}, p, { isNewArrival: !p.isNewArrival }) : p))
        );
        return;
      }
      try {
        await fetch(`${apiBase}/api/admin/products/${product.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ isNewArrival: !product.isNewArrival }),
        });
        fetchDashboard(token, apiBase);
        if (onCatalogUpdated) onCatalogUpdated();
      } catch (e) {}
    };

    // ------------------- LOGIN GATE -------------------
    if (!token && !previewMode) {
      return h(
        'div',
        { className: 'admin-auth' },
        h(
          'div',
          { className: 'admin-auth__card' },
          h(
            'div',
            { className: 'admin-auth__head' },
            h('img', { src: brand.logo, alt: 'F3 Gold Covering logo', className: 'admin-auth__logo' }),
            h('div', { className: 'admin-auth__brand gold-shine-text' }, brand.name),
            h('h1', { className: 'admin-auth__title' }, 'Owner Admin Portal'),
            h(
              'span',
              {
                className:
                  'admin-status-pill ' +
                  (backendOnline === true
                    ? 'admin-status-pill--online'
                    : backendOnline === false
                    ? 'admin-status-pill--offline'
                    : ''),
              },
              backendOnline === true
                ? '● Python Backend Connected'
                : backendOnline === false
                ? '○ Backend Offline (Static Mode)'
                : 'Checking backend...'
            )
          ),

          h(
            'form',
            { className: 'admin-auth__form', onSubmit: handleLogin },
            h(
              'label',
              { className: 'admin-field' },
              h('span', null, 'Admin Username'),
              h('input', {
                type: 'text',
                autoComplete: 'username',
                required: true,
                placeholder: 'Enter admin username',
                value: username,
                onChange: (e) => setUsername(e.target.value),
              })
            ),
            h(
              'label',
              { className: 'admin-field' },
              h('span', null, 'Password'),
              h(
                'div',
                { className: 'admin-password-wrap' },
                h('input', {
                  type: showPass ? 'text' : 'password',
                  autoComplete: 'current-password',
                  required: true,
                  placeholder: 'Enter password',
                  value: password,
                  onChange: (e) => setPassword(e.target.value),
                }),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'admin-password-toggle',
                    onClick: () => setShowPass((s) => !s),
                    'aria-label': showPass ? 'Hide password' : 'Show password',
                  },
                  h(Icons.Eye, { size: 17 })
                )
              )
            ),
            h(
              'label',
              { className: 'admin-field' },
              h('span', null, 'Python Backend API URL'),
              h('input', {
                type: 'url',
                placeholder: 'http://127.0.0.1:8000',
                value: apiBase,
                onChange: (e) => setApiBase(e.target.value),
              })
            ),
            authError && h('div', { className: 'admin-error', role: 'alert' }, authError),
            h(
              'button',
              { type: 'submit', className: 'btn btn--gold btn--full', disabled: authLoading },
              h(Icons.Lock, { size: 15 }),
              authLoading ? 'Signing In...' : 'Secure Sign In'
            )
          ),

          h(
            'div',
            { className: 'admin-auth__alt' },
            h(
              'p',
              null,
              'Start the Python backend with ',
              h('code', null, 'python backend/server.py'),
              ' (run ',
              h('code', null, '--set-admin'),
              ' first to set your password). No backend running yet?'
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'btn btn--outline btn--sm btn--full',
                onClick: () => {
                  setPreviewMode(true);
                  setDashboard(buildDemoDashboard(localOrders, localProducts));
                },
              },
              'Open Dashboard UI Preview (Demo Data Only)'
            ),
            h(
              'button',
              { type: 'button', className: 'admin-back-link', onClick: onExitAdmin },
              '← Back to Storefront'
            )
          )
        )
      );
    }

    // ------------------- DASHBOARD -------------------
    const m = dashboard ? dashboard.metrics : {};
    const maxCat =
      dashboard && dashboard.salesByCategory.length
        ? Math.max(...dashboard.salesByCategory.map((c) => c.amount), 1)
        : 1;
    const filteredOrders =
      dashboard && dashboard.recentOrders
        ? orderFilter === 'All'
          ? dashboard.recentOrders
          : dashboard.recentOrders.filter((o) => o.status === orderFilter)
        : [];

    return h(
      'div',
      { className: 'admin-shell' },
      // Top Admin Bar
      h(
        'header',
        { className: 'admin-topbar' },
        h(
          'div',
          { className: 'container admin-topbar__inner' },
          h(
            'div',
            { className: 'admin-topbar__brand' },
            h('img', { src: brand.logo, alt: 'F3 logo', className: 'admin-topbar__logo' }),
            h(
              'div',
              null,
              h('div', { className: 'gold-shine-text gold-shine-text--light', style: { fontFamily: 'var(--font-serif)', fontSize: '1.15rem', fontWeight: 600 } }, brand.name),
              h('div', { style: { fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold-soft)' } }, previewMode ? 'Admin Dashboard • Local Preview Mode' : 'Admin Dashboard • Live SQLite Backend')
            )
          ),
          h(
            'div',
            { className: 'admin-topbar__actions' },
            h('button', { type: 'button', className: 'btn btn--outline-light btn--sm', onClick: onExitAdmin }, 'Storefront'),
            h(
              'button',
              { type: 'button', className: 'btn btn--gold btn--sm', onClick: handleLogout },
              h(Icons.Logout, { size: 14 }),
              'Logout'
            )
          )
        )
      ),

      h(
        'main',
        { className: 'container admin-main' },
        previewMode &&
          h(
            'div',
            { className: 'admin-banner' },
            'Preview Mode: Changes below are stored temporarily in your browser using sample data. Connect ',
            h('code', null, 'python backend/server.py'),
            ' for real password-protected SQLite persistence.'
          ),
        notice && h('div', { className: 'admin-notice', role: 'status' }, notice),

        // Tab Switcher
        h(
          'div',
          { className: 'admin-tabs', role: 'tablist' },
          [
            { id: 'overview', label: 'Sales Overview' },
            { id: 'pending', label: `Pending List (${m.pendingCount || 0})` },
            { id: 'orders', label: `All Orders (${m.totalOrders || 0})` },
            { id: 'products', label: 'Inventory & New Arrivals' },
          ].map((tab) =>
            h(
              'button',
              {
                key: tab.id,
                type: 'button',
                role: 'tab',
                'aria-selected': activeTab === tab.id,
                className: 'admin-tab' + (activeTab === tab.id ? ' admin-tab--active' : ''),
                onClick: () => setActiveTab(tab.id),
              },
              tab.label
            )
          )
        ),

        // KPI Summary Row
        dashboard &&
          h(
            'div',
            { className: 'admin-kpis' },
            h('div', { className: 'admin-kpi' }, h('span', null, 'Total Sales'), h('strong', null, formatINR(m.totalSales))),
            h('div', { className: 'admin-kpi' }, h('span', null, 'Total Orders'), h('strong', null, m.totalOrders)),
            h('div', { className: 'admin-kpi admin-kpi--warn' }, h('span', null, 'Pending Orders'), h('strong', null, m.pendingCount)),
            h('div', { className: 'admin-kpi' }, h('span', null, 'Delivered'), h('strong', null, m.deliveredCount)),
            h('div', { className: 'admin-kpi admin-kpi--alert' }, h('span', null, 'Low Stock (≤5)'), h('strong', null, m.lowStockCount))
          ),

        // OVERVIEW TAB
        dashboard &&
          activeTab === 'overview' &&
          h(
            'div',
            { className: 'admin-grid-2' },
            h(
              'section',
              { className: 'admin-panel' },
              h('h2', { className: 'admin-panel__title' }, 'Sales by Category'),
              h(
                'div',
                { className: 'admin-bars' },
                dashboard.salesByCategory.map((c) =>
                  h(
                    'div',
                    { className: 'admin-bar-row', key: c.category },
                    h('span', { className: 'admin-bar-label' }, c.category),
                    h(
                      'div',
                      { className: 'admin-bar-track' },
                      h('div', {
                        className: 'admin-bar-fill',
                        style: { width: Math.max(8, Math.round((c.amount / maxCat) * 100)) + '%' },
                      })
                    ),
                    h('span', { className: 'admin-bar-val' }, formatINR(c.amount))
                  )
                )
              )
            ),
            h(
              'section',
              { className: 'admin-panel' },
              h('h2', { className: 'admin-panel__title' }, 'Low-Stock Alerts'),
              dashboard.lowStockProducts.length === 0
                ? h('p', { style: { color: 'var(--text-muted)', fontSize: '0.9rem' } }, 'All items are well stocked.')
                : h(
                    'ul',
                    { className: 'admin-alert-list' },
                    dashboard.lowStockProducts.map((p) =>
                      h(
                        'li',
                        { key: p.id, className: 'admin-alert-item' },
                        h('span', null, h('strong', null, p.title), h('small', null, ' • ' + p.category)),
                        h('span', { className: 'admin-stock-badge' }, `${p.stock} left`)
                      )
                    )
                  ),
              h(
                'p',
                { style: { marginTop: '18px', fontSize: '0.82rem', color: 'var(--text-muted)' } },
                `Launch Notify Subscribers: ${m.subscribersCount || 0}`
              )
            )
          ),

        // PENDING LIST & ALL ORDERS TABLE
        dashboard &&
          (activeTab === 'pending' || activeTab === 'orders') &&
          h(
            'section',
            { className: 'admin-panel' },
            h(
              'div',
              { className: 'admin-panel__head' },
              h('h2', { className: 'admin-panel__title' }, activeTab === 'pending' ? 'Pending Orders Queue' : 'All Orders'),
              activeTab === 'orders' &&
                h(
                  'select',
                  {
                    className: 'admin-select',
                    value: orderFilter,
                    onChange: (e) => setOrderFilter(e.target.value),
                    'aria-label': 'Filter orders by status',
                  },
                  ['All', ...STATUS_OPTIONS].map((s) => h('option', { key: s, value: s }, s))
                )
            ),
            h(
              'div',
              { className: 'admin-table-wrap' },
              h(
                'table',
                { className: 'admin-table' },
                h(
                  'thead',
                  null,
                  h(
                    'tr',
                    null,
                    h('th', null, 'Order ID'),
                    h('th', null, 'Customer'),
                    h('th', null, 'Items'),
                    h('th', null, 'Total'),
                    h('th', null, 'Source'),
                    h('th', null, 'Status'),
                    h('th', null, 'Action')
                  )
                ),
                h(
                  'tbody',
                  null,
                  (activeTab === 'pending' ? dashboard.pendingOrders : filteredOrders).map((o) =>
                    h(
                      'tr',
                      { key: o.id },
                      h('td', null, h('strong', null, o.id)),
                      h(
                        'td',
                        null,
                        h('div', null, o.customerName),
                        h('small', { style: { color: 'var(--text-muted)' } }, `${o.phone}${o.city ? ' • ' + o.city : ''}`)
                      ),
                      h(
                        'td',
                        null,
                        (o.items || []).map((i) => `${i.title} ×${i.qty}`).join(', ')
                      ),
                      h('td', null, h('strong', null, formatINR(o.totalAmount))),
                      h('td', null, o.source || 'Website'),
                      h(
                        'td',
                        null,
                        h('span', { className: `status-chip status-chip--${o.status.toLowerCase()}` }, o.status)
                      ),
                      h(
                        'td',
                        null,
                        h(
                          'select',
                          {
                            className: 'admin-select',
                            value: o.status,
                            onChange: (e) => handleStatusChange(o.id, e.target.value),
                            'aria-label': `Change status for ${o.id}`,
                          },
                          STATUS_OPTIONS.map((s) => h('option', { key: s, value: s }, s))
                        )
                      )
                    )
                  )
                )
              )
            )
          ),

        // INVENTORY TAB
        dashboard &&
          activeTab === 'products' &&
          h(
            'div',
            { className: 'admin-grid-2 admin-grid-2--inv' },
            h(
              'section',
              { className: 'admin-panel' },
              h('h2', { className: 'admin-panel__title' }, 'Catalog Inventory'),
              h(
                'div',
                { className: 'admin-table-wrap' },
                h(
                  'table',
                  { className: 'admin-table' },
                  h(
                    'thead',
                    null,
                    h('tr', null, h('th', null, 'Product'), h('th', null, 'Category'), h('th', null, 'Price'), h('th', null, 'Stock'), h('th', null, 'New'))
                  ),
                  h(
                    'tbody',
                    null,
                    dashboard.products.map((p) =>
                      h(
                        'tr',
                        { key: p.id },
                        h('td', null, h('strong', null, p.title)),
                        h('td', null, p.category),
                        h('td', null, formatINR(p.price)),
                        h(
                          'td',
                          null,
                          h(
                            'div',
                            { className: 'qty-control' },
                            h('button', { type: 'button', className: 'qty-control__btn', onClick: () => handleStockAdjust(p.id, (p.stock || 0) - 1) }, '−'),
                            h('span', { className: 'qty-control__val' }, p.stock ?? 0),
                            h('button', { type: 'button', className: 'qty-control__btn', onClick: () => handleStockAdjust(p.id, (p.stock || 0) + 1) }, '+')
                          )
                        ),
                        h(
                          'td',
                          null,
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'filter-pill' + (p.isNewArrival ? ' filter-pill--active' : ''),
                              style: { padding: '5px 12px', fontSize: '0.68rem' },
                              onClick: () => handleToggleNew(p),
                            },
                            p.isNewArrival ? 'NEW ✓' : 'Mark'
                          )
                        )
                      )
                    )
                  )
                )
              )
            ),
            h(
              'section',
              { className: 'admin-panel' },
              h('h2', { className: 'admin-panel__title' }, 'Add New Product'),
              h(
                'form',
                { className: 'admin-auth__form', onSubmit: handleAddProduct },
                h(
                  'label',
                  { className: 'admin-field' },
                  h('span', null, 'Title'),
                  h('input', { required: true, value: newProd.title, onChange: (e) => setNewProd(Object.assign({}, newProd, { title: e.target.value })) })
                ),
                h(
                  'label',
                  { className: 'admin-field' },
                  h('span', null, 'Category'),
                  h(
                    'select',
                    { className: 'admin-select', value: newProd.category, onChange: (e) => setNewProd(Object.assign({}, newProd, { category: e.target.value })) },
                    ['Earrings', 'Nose Ring', 'Necklace', 'Bracelet', 'Bangles', 'Tikkas'].map((c) => h('option', { key: c, value: c }, c))
                  )
                ),
                h(
                  'div',
                  { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' } },
                  h(
                    'label',
                    { className: 'admin-field' },
                    h('span', null, 'Sale Price (₹)'),
                    h('input', { type: 'number', min: 1, required: true, value: newProd.price, onChange: (e) => setNewProd(Object.assign({}, newProd, { price: e.target.value })) })
                  ),
                  h(
                    'label',
                    { className: 'admin-field' },
                    h('span', null, 'Stock'),
                    h('input', { type: 'number', min: 0, value: newProd.stock, onChange: (e) => setNewProd(Object.assign({}, newProd, { stock: e.target.value })) })
                  )
                ),
                h(
                  'label',
                  { style: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' } },
                  h('input', { type: 'checkbox', checked: newProd.isNewArrival, onChange: (e) => setNewProd(Object.assign({}, newProd, { isNewArrival: e.target.checked })) }),
                  'Feature inside New Arrivals'
                ),
                h('button', { type: 'submit', className: 'btn btn--gold btn--full' }, 'Add Product')
              )
            )
          )
      )
    );
  };
})();
