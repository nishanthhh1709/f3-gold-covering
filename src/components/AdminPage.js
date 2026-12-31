/* ==========================================================================
   Secure Owner Admin Portal & Sales Dashboard (#admin)
   Powered directly by Supabase Auth + PostgreSQL Row Level Security (RLS).
   - Verifies email + password against Supabase Auth
   - Confirms membership in `public.admins` via `is_admin()` RPC
   - Zero hardcoded passwords or secret keys in frontend code!
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState, useEffect, useCallback } = React;
  const Icons = window.F3Icons;
  const formatINR = window.F3StoreData.formatINR;
  const sb = window.F3Supabase;

  const TOKEN_KEY = 'f3_sb_access_token';
  const USER_KEY = 'f3_sb_admin_email';
  const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

  window.F3AdminPage = function AdminPage({
    brand,
    fallbackProducts,
    isPreLaunch,
    onExitAdmin,
    onEnterOwnerPreview,
    onCatalogUpdated,
  }) {
    const [token, setToken] = useState(() => {
      try {
        return window.sessionStorage.getItem(TOKEN_KEY) || '';
      } catch (e) {
        return '';
      }
    });
    const [adminEmail, setAdminEmail] = useState(() => {
      try {
        return window.sessionStorage.getItem(USER_KEY) || '';
      } catch (e) {
        return '';
      }
    });
    const [online, setOnline] = useState(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [authError, setAuthError] = useState('');
    const [authLoading, setAuthLoading] = useState(false);

    const [dashboard, setDashboard] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');
    const [orderFilter, setOrderFilter] = useState('All');
    const [notice, setNotice] = useState('');
    const [busy, setBusy] = useState(false);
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
      setTimeout(() => setNotice(''), 3200);
    };

    useEffect(() => {
      if (sb && sb.isConfigured()) {
        sb.healthCheck().then(setOnline);
      } else {
        setOnline(false);
      }
    }, []);

    const loadDashboard = useCallback(async (tok) => {
      try {
        const data = await sb.getAdminDashboard(tok);
        setDashboard(data);
        setOnline(true);
      } catch (err) {
        if (err && err.status === 401) {
          setToken('');
          setDashboard(null);
          try {
            window.sessionStorage.removeItem(TOKEN_KEY);
            window.sessionStorage.removeItem(USER_KEY);
          } catch (e) {}
          setAuthError('Your session expired. Please sign in again.');
        } else {
          flash(err.message || 'Could not refresh dashboard.');
        }
      }
    }, []);

    useEffect(() => {
      if (token) {
        loadDashboard(token);
      }
    }, [token, loadDashboard]);

    const handleLogin = async (e) => {
      e.preventDefault();
      setAuthError('');
      setAuthLoading(true);
      try {
        const session = await sb.signIn(email, password);
        setToken(session.accessToken);
        setAdminEmail((session.user && session.user.email) || email.trim());
        setPassword('');
        try {
          window.sessionStorage.setItem(TOKEN_KEY, session.accessToken);
          window.sessionStorage.setItem(USER_KEY, (session.user && session.user.email) || email.trim());
        } catch (e2) {}
      } catch (err) {
        setAuthError(err.message || 'Invalid email or password.');
      } finally {
        setAuthLoading(false);
      }
    };

    const handleLogout = async () => {
      try {
        await sb.signOut(token);
      } catch (e) {}
      setToken('');
      setAdminEmail('');
      setDashboard(null);
      try {
        window.sessionStorage.removeItem(TOKEN_KEY);
        window.sessionStorage.removeItem(USER_KEY);
        window.sessionStorage.removeItem('f3_owner_preview_active');
      } catch (e) {}
    };

    const handleStatusChange = async (orderId, nextStatus) => {
      try {
        await sb.updateOrderStatus(token, orderId, nextStatus);
        flash(`Order ${orderId} updated to ${nextStatus}.`);
        loadDashboard(token);
      } catch (err) {
        flash('Error updating status: ' + (err.message || 'try again'));
      }
    };

    const handleAddProduct = async (e) => {
      e.preventDefault();
      if (!newProd.title.trim() || !newProd.price) return;
      setBusy(true);
      try {
        await sb.createProduct(token, {
          title: newProd.title.trim(),
          category: newProd.category,
          price: Number(newProd.price),
          mrp: Number(newProd.mrp || Math.round(Number(newProd.price) / 0.7)),
          stock: Number(newProd.stock || 10),
          isNewArrival: Boolean(newProd.isNewArrival),
          image: './assets/prod-antique-jhumka.jpg',
          badge: newProd.isNewArrival ? 'NEW' : '',
        });
        setNewProd({ title: '', category: 'Earrings', price: '', mrp: '', stock: '10', isNewArrival: true });
        flash('New product saved to Supabase!');
        await loadDashboard(token);
        if (onCatalogUpdated) onCatalogUpdated();
      } catch (err) {
        flash('Could not add product: ' + (err.message || 'error'));
      } finally {
        setBusy(false);
      }
    };

    const handleSeedCatalog = async () => {
      setBusy(true);
      try {
        const res = await sb.seedProducts(token, fallbackProducts);
        flash(`Loaded ${res.count} F3 starter products into Supabase!`);
        await loadDashboard(token);
        if (onCatalogUpdated) onCatalogUpdated();
      } catch (err) {
        flash('Seed failed: ' + (err.message || 'error'));
      } finally {
        setBusy(false);
      }
    };

    const handleStockAdjust = async (productId, nextStock) => {
      try {
        await sb.updateProduct(token, productId, { stock: Math.max(0, nextStock) });
        loadDashboard(token);
      } catch (err) {
        flash('Could not update stock.');
      }
    };

    const handleToggleNew = async (product) => {
      try {
        await sb.updateProduct(token, product.id, { isNewArrival: !product.isNewArrival });
        await loadDashboard(token);
        if (onCatalogUpdated) onCatalogUpdated();
      } catch (err) {
        flash('Could not update New Arrival flag.');
      }
    };

    const handleDeleteProduct = async (product) => {
      if (!window.confirm(`Delete "${product.title}" from Supabase?`)) return;
      try {
        await sb.deleteProduct(token, product.id);
        flash(`Deleted ${product.title}.`);
        await loadDashboard(token);
        if (onCatalogUpdated) onCatalogUpdated();
      } catch (err) {
        flash('Could not delete product.');
      }
    };

    // ------------------- LOGIN SCREEN -------------------
    if (!token) {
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
                  (online === true ? 'admin-status-pill--online' : online === false ? 'admin-status-pill--offline' : ''),
              },
              online === true
                ? '● Supabase Database Connected'
                : online === false
                ? '○ Cannot Reach Supabase'
                : 'Connecting to Supabase...'
            )
          ),

          h(
            'form',
            { className: 'admin-auth__form', onSubmit: handleLogin },
            h(
              'label',
              { className: 'admin-field' },
              h('span', null, 'Admin Email'),
              h('input', {
                type: 'email',
                autoComplete: 'username',
                required: true,
                placeholder: 'you@example.com',
                value: email,
                onChange: (e) => setEmail(e.target.value),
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
                  placeholder: 'Enter your Supabase admin password',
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
            authError && h('div', { className: 'admin-error', role: 'alert' }, authError),
            h(
              'button',
              { type: 'submit', className: 'btn btn--gold btn--full', disabled: authLoading },
              h(Icons.Lock, { size: 15 }),
              authLoading ? 'Verifying...' : 'Secure Sign In'
            )
          ),

          h(
            'div',
            { className: 'admin-auth__alt' },
            h('p', null, 'Protected by Supabase Auth & PostgreSQL Row Level Security.'),
            h('button', { type: 'button', className: 'admin-back-link', onClick: onExitAdmin }, '← Back to Storefront')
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
              h('div', { style: { fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold-soft)' } }, `Live Supabase • ${adminEmail}`)
            )
          ),
          h(
            'div',
            { className: 'admin-topbar__actions' },
            h('button', { type: 'button', className: 'btn btn--outline-light btn--sm', onClick: () => loadDashboard(token) }, 'Refresh'),
            isPreLaunch
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'btn btn--outline-light btn--sm',
                    onClick: () => onEnterOwnerPreview && onEnterOwnerPreview(token),
                  },
                  h(Icons.Eye, { size: 14 }),
                  'Preview Live Storefront'
                )
              : h('button', { type: 'button', className: 'btn btn--outline-light btn--sm', onClick: onExitAdmin }, 'Storefront'),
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
        notice && h('div', { className: 'admin-notice', role: 'status' }, notice),

        // Quick Seed Prompt if Supabase products table is still empty
        dashboard &&
          dashboard.products.length === 0 &&
          h(
            'div',
            {
              className: 'admin-banner',
              style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14px', flexWrap: 'wrap' },
            },
            h(
              'span',
              null,
              'Your Supabase ',
              h('code', null, 'products'),
              ' table is currently empty. Load all 13 F3 Gold Covering starter products in one click!'
            ),
            h(
              'button',
              { type: 'button', className: 'btn btn--gold btn--sm', disabled: busy, onClick: handleSeedCatalog },
              busy ? 'Loading...' : 'Load Starter Catalog (13 Products)'
            )
          ),

        h(
          'div',
          { className: 'admin-tabs', role: 'tablist' },
          [
            { id: 'overview', label: 'Sales Overview' },
            { id: 'pending', label: `Pending List (${m.pendingCount || 0})` },
            { id: 'orders', label: `All Orders (${m.totalOrders || 0})` },
            { id: 'products', label: `Inventory (${(dashboard && dashboard.products.length) || 0})` },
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

        !dashboard
          ? h('p', { style: { padding: '24px 0', color: 'var(--text-muted)' } }, 'Loading live data from Supabase...')
          : h(
              React.Fragment,
              null,
              h(
                'div',
                { className: 'admin-kpis' },
                h('div', { className: 'admin-kpi' }, h('span', null, 'Total Sales'), h('strong', null, formatINR(m.totalSales))),
                h('div', { className: 'admin-kpi' }, h('span', null, 'Total Orders'), h('strong', null, m.totalOrders)),
                h('div', { className: 'admin-kpi admin-kpi--warn' }, h('span', null, 'Pending Orders'), h('strong', null, m.pendingCount)),
                h('div', { className: 'admin-kpi' }, h('span', null, 'Delivered'), h('strong', null, m.deliveredCount)),
                h('div', { className: 'admin-kpi admin-kpi--alert' }, h('span', null, 'Low Stock (≤5)'), h('strong', null, m.lowStockCount))
              ),

              activeTab === 'overview' &&
                h(
                  'div',
                  { className: 'admin-grid-2' },
                  h(
                    'section',
                    { className: 'admin-panel' },
                    h('h2', { className: 'admin-panel__title' }, 'Sales by Category'),
                    dashboard.salesByCategory.length === 0
                      ? h('p', { style: { color: 'var(--text-muted)', fontSize: '0.9rem' } }, 'No sales recorded yet. Orders placed via the Cart Drawer will appear here live!')
                      : h(
                          'div',
                          { className: 'admin-bars' },
                          dashboard.salesByCategory.map((c) =>
                            h(
                              'div',
                              { className: 'admin-bar-row', key: c.category },
                              h('span', { className: 'admin-bar-label' }, c.category),
                              h('div', { className: 'admin-bar-track' }, h('div', { className: 'admin-bar-fill', style: { width: Math.max(8, Math.round((c.amount / maxCat) * 100)) + '%' } })),
                              h('span', { className: 'admin-bar-val' }, formatINR(c.amount))
                            )
                          )
                        )
                  ),
                  h(
                    'section',
                    { className: 'admin-panel' },
                    h('h2', { className: 'admin-panel__title' }, 'Low-Stock Alerts & Launch List'),
                    dashboard.lowStockProducts.length === 0
                      ? h('p', { style: { color: 'var(--text-muted)', fontSize: '0.9rem' } }, 'No low-stock items right now.')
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
                    h('p', { style: { marginTop: '18px', fontSize: '0.86rem', color: 'var(--text-charcoal)' } }, h('strong', null, 'Launch Notify Subscribers: '), m.subscribersCount || 0)
                  )
                ),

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
                        { className: 'admin-select', value: orderFilter, onChange: (e) => setOrderFilter(e.target.value) },
                        ['All', ...STATUS_OPTIONS].map((s) => h('option', { key: s, value: s }, s))
                      )
                  ),
                  (activeTab === 'pending' ? dashboard.pendingOrders : filteredOrders).length === 0
                    ? h('p', { style: { color: 'var(--text-muted)', fontSize: '0.9rem', padding: '16px 0' } }, 'No orders in this list yet.')
                    : h(
                        'div',
                        { className: 'admin-table-wrap' },
                        h(
                          'table',
                          { className: 'admin-table' },
                          h(
                            'thead',
                            null,
                            h('tr', null, h('th', null, 'Order ID'), h('th', null, 'Customer'), h('th', null, 'Items'), h('th', null, 'Total'), h('th', null, 'Status'), h('th', null, 'Update'))
                          ),
                          h(
                            'tbody',
                            null,
                            (activeTab === 'pending' ? dashboard.pendingOrders : filteredOrders).map((o) =>
                              h(
                                'tr',
                                { key: o.id },
                                h('td', null, h('strong', null, o.id)),
                                h('td', null, h('div', null, o.customerName), h('small', { style: { color: 'var(--text-muted)' } }, `${o.phone}${o.city ? ' • ' + o.city : ''}`)),
                                h('td', null, (o.items || []).map((i) => `${i.title} ×${i.qty}`).join(', ')),
                                h('td', null, h('strong', null, formatINR(o.totalAmount))),
                                h('td', null, h('span', { className: `status-chip status-chip--${o.status.toLowerCase()}` }, o.status)),
                                h(
                                  'td',
                                  null,
                                  h(
                                    'select',
                                    { className: 'admin-select', value: o.status, onChange: (e) => handleStatusChange(o.id, e.target.value) },
                                    STATUS_OPTIONS.map((s) => h('option', { key: s, value: s }, s))
                                  )
                                )
                              )
                            )
                          )
                        )
                      )
                ),

              activeTab === 'products' &&
                h(
                  'div',
                  { className: 'admin-grid-2 admin-grid-2--inv' },
                  h(
                    'section',
                    { className: 'admin-panel' },
                    h('h2', { className: 'admin-panel__title' }, 'Catalog Inventory (Supabase)'),
                    h(
                      'div',
                      { className: 'admin-table-wrap' },
                      h(
                        'table',
                        { className: 'admin-table' },
                        h('thead', null, h('tr', null, h('th', null, 'Product'), h('th', null, 'Category'), h('th', null, 'Price'), h('th', null, 'Stock'), h('th', null, 'New'), h('th', null, ''))),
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
                              ),
                              h(
                                'td',
                                null,
                                h(
                                  'button',
                                  { type: 'button', className: 'cart-item__remove', 'aria-label': `Delete ${p.title}`, onClick: () => handleDeleteProduct(p) },
                                  h(Icons.Trash, { size: 15 })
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
                      h('label', { className: 'admin-field' }, h('span', null, 'Title'), h('input', { required: true, value: newProd.title, onChange: (e) => setNewProd(Object.assign({}, newProd, { title: e.target.value })) })),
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
                        h('label', { className: 'admin-field' }, h('span', null, 'Sale Price (₹)'), h('input', { type: 'number', min: 1, required: true, value: newProd.price, onChange: (e) => setNewProd(Object.assign({}, newProd, { price: e.target.value })) })),
                        h('label', { className: 'admin-field' }, h('span', null, 'Stock'), h('input', { type: 'number', min: 0, value: newProd.stock, onChange: (e) => setNewProd(Object.assign({}, newProd, { stock: e.target.value })) }))
                      ),
                      h('label', { style: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' } }, h('input', { type: 'checkbox', checked: newProd.isNewArrival, onChange: (e) => setNewProd(Object.assign({}, newProd, { isNewArrival: e.target.checked })) }), 'Feature inside New Arrivals'),
                      h('button', { type: 'submit', className: 'btn btn--gold btn--full', disabled: busy }, busy ? 'Saving...' : 'Add Product')
                    )
                  )
                )
            )
      )
    );
  };
})();
