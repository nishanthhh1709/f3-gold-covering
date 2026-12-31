/* ==========================================================================
   F3 Gold Covering — Root React Application & URL Hash State Router
   Handles:
     1. Pre-launch Coming Soon Gate (until 04/01/2027 10:30 AM IST)
     2. Owner Admin Dashboard Route (#admin) — always reachable securely
     3. URL-synced Side Menu Views (#view=new-arrivals, #category=<slug>, #home)
     4. Optional live sync with Python backend (falls back cleanly on GitHub Pages)
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState, useEffect, useCallback } = React;
  const data = window.F3StoreData;
  const launchCfg = window.F3LaunchConfig;
  const Icons = window.F3Icons;

  const CART_KEY = 'f3_gold_cart_v2';
  const WISH_KEY = 'f3_gold_wishlist_v2';
  const PREVIEW_FLAG_KEY = 'f3_owner_preview_active';
  const ADMIN_TOKEN_KEY = 'f3_sb_access_token';

  const loadStorage = (key, fallback) => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  };

  function isBeforeLaunch() {
    if (!launchCfg || !launchCfg.enabled) return false;
    const launchMs = new Date(launchCfg.launchDateISO).getTime();
    return Number.isFinite(launchMs) && Date.now() < launchMs;
  }

  function parseRouteFromHash() {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (raw === 'admin') {
      return { page: 'admin', activeView: 'featured', activeCategory: null };
    }
    if (raw === 'view=new-arrivals') {
      return { page: 'store', activeView: 'new-arrivals', activeCategory: null };
    }
    if (raw.startsWith('category=')) {
      const slug = raw.slice('category='.length).trim().toLowerCase();
      const found = data.menuCategories.find((c) => c.slug === slug);
      if (found) {
        return { page: 'store', activeView: 'category', activeCategory: found.id };
      }
    }
    return { page: 'store', activeView: 'featured', activeCategory: null };
  }

  function App() {
    const initialRoute = parseRouteFromHash();

    const [launched, setLaunched] = useState(() => !isBeforeLaunch());
    const [ownerPreviewVerified, setOwnerPreviewVerified] = useState(false);
    const [page, setPage] = useState(initialRoute.page); // store | admin
    const [activeView, setActiveView] = useState(initialRoute.activeView); // featured | new-arrivals | category
    const [activeCategory, setActiveCategory] = useState(initialRoute.activeCategory);
    const [catalog, setCatalog] = useState(data.products);

    const [cart, setCart] = useState(() => loadStorage(CART_KEY, []));
    const [wishlistIds, setWishlistIds] = useState(() => loadStorage(WISH_KEY, []));
    const [cartOpen, setCartOpen] = useState(false);
    const [wishlistOpen, setWishlistOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [quickView, setQuickView] = useState(null);
    const [toast, setToast] = useState(null);

    const showToast = useCallback((message) => setToast(message), []);

    // Live catalog fetch from Supabase (falls back cleanly to local storeData.products when empty/offline)
    const refreshCatalogFromBackend = useCallback(async () => {
      try {
        if (window.F3Supabase && window.F3Supabase.isConfigured()) {
          const rows = await window.F3Supabase.getProducts();
          if (Array.isArray(rows) && rows.length > 0) {
            setCatalog(rows);
          }
          return;
        }
      } catch (err) {
        // Keep local storeData catalog gracefully
      }
    }, []);

    useEffect(() => {
      refreshCatalogFromBackend();
    }, [refreshCatalogFromBackend]);

    // Server-verify any active owner preview session on load (prevents spoofed sessionStorage bypass)
    useEffect(() => {
      if (launched) return;
      let activeFlag = false;
      let tok = '';
      try {
        activeFlag = window.sessionStorage.getItem(PREVIEW_FLAG_KEY) === '1';
        tok = window.sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
      } catch (e) {}
      if (!activeFlag || !tok || !window.F3Supabase || !window.F3Supabase.isConfigured()) return;
      let cancelled = false;
      window.F3Supabase.isAdmin(tok)
        .then((ok) => {
          if (cancelled) return;
          if (ok) {
            setOwnerPreviewVerified(true);
          } else {
            try {
              window.sessionStorage.removeItem(PREVIEW_FLAG_KEY);
            } catch (e) {}
            setOwnerPreviewVerified(false);
          }
        })
        .catch(() => {
          if (!cancelled) setOwnerPreviewVerified(false);
        });
      return () => {
        cancelled = true;
      };
    }, [launched]);

    // Sync state when browser hash changes (Back/Forward buttons or shared URLs)
    useEffect(() => {
      const onHashChange = () => {
        const r = parseRouteFromHash();
        setPage(r.page);
        if (r.page === 'store') {
          setActiveView(r.activeView);
          setActiveCategory(r.activeCategory);
        }
      };
      window.addEventListener('hashchange', onHashChange);
      return () => window.removeEventListener('hashchange', onHashChange);
    }, []);

    // Toast auto-dismiss
    useEffect(() => {
      if (!toast) return;
      const t = setTimeout(() => setToast(null), 2800);
      return () => clearTimeout(t);
    }, [toast]);

    // Persist cart & wishlist
    useEffect(() => {
      try {
        window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
      } catch (err) {}
    }, [cart]);

    useEffect(() => {
      try {
        window.localStorage.setItem(WISH_KEY, JSON.stringify(wishlistIds));
      } catch (err) {}
    }, [wishlistIds]);

    // Lock body scroll & Escape handling for modals/drawers
    const anyOverlayOpen = cartOpen || wishlistOpen || searchOpen || Boolean(quickView);
    useEffect(() => {
      document.body.classList.toggle('scroll-locked', anyOverlayOpen);
      if (!anyOverlayOpen) return;
      const onKey = (e) => {
        if (e.key === 'Escape') {
          setCartOpen(false);
          setWishlistOpen(false);
          setSearchOpen(false);
          setQuickView(null);
        }
      };
      document.addEventListener('keydown', onKey);
      return () => document.removeEventListener('keydown', onKey);
    }, [anyOverlayOpen]);

    // Route Navigation helpers syncing URL hash
    const selectHome = useCallback(() => {
      setPage('store');
      setActiveView('featured');
      setActiveCategory(null);
      window.location.hash = 'home';
    }, []);

    const selectFeatured = useCallback(() => {
      setPage('store');
      setActiveView('featured');
      setActiveCategory(null);
      window.location.hash = 'collections';
    }, []);

    const selectNewArrivals = useCallback(() => {
      setPage('store');
      setActiveView('new-arrivals');
      setActiveCategory(null);
      window.location.hash = 'view=new-arrivals';
    }, []);

    const selectCategory = useCallback((cat) => {
      setPage('store');
      setActiveView('category');
      setActiveCategory(cat.id);
      window.location.hash = `category=${cat.slug}`;
    }, []);

    const openAdmin = useCallback(() => {
      setPage('admin');
      window.location.hash = 'admin';
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, []);

    const exitAdmin = useCallback(() => {
      setPage('store');
      window.location.hash = 'home';
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, []);

    const enterOwnerPreview = useCallback(async (accessToken) => {
      if (!accessToken || !window.F3Supabase) return;
      const ok = await window.F3Supabase.isAdmin(accessToken);
      if (!ok) {
        showToast('Admin verification required to preview before launch.');
        return;
      }
      try {
        window.sessionStorage.setItem(PREVIEW_FLAG_KEY, '1');
      } catch (e) {}
      setOwnerPreviewVerified(true);
      setPage('store');
      window.location.hash = 'home';
      window.scrollTo({ top: 0, behavior: 'auto' });
      showToast('Owner Preview active — public visitors still see the Coming Soon timer.');
    }, [showToast]);

    const exitOwnerPreview = useCallback(() => {
      try {
        window.sessionStorage.removeItem(PREVIEW_FLAG_KEY);
      } catch (e) {}
      setOwnerPreviewVerified(false);
      setPage('store');
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, []);

    // Cart & Wishlist Actions
    const handleAddToCart = useCallback(
      (product, tone, size, qty) => {
        const chosenTone = tone || data.metalTones[0];
        const chosenSize = size || (product.sizes && product.sizes[0]) || 'Standard';
        const amount = qty || 1;
        const itemKey = `${product.id}__${chosenTone.id}__${chosenSize}`;

        setCart((prev) => {
          const existing = prev.find((item) => item.key === itemKey);
          if (existing) {
            return prev.map((item) =>
              item.key === itemKey ? Object.assign({}, item, { qty: item.qty + amount }) : item
            );
          }
          return [
            ...prev,
            {
              key: itemKey,
              id: product.id,
              title: product.title,
              category: product.category,
              price: product.price,
              mrp: product.mrp,
              image: product.image,
              toneId: chosenTone.id,
              toneLabel: chosenTone.label,
              toneHex: chosenTone.hex,
              toneFilterClass: chosenTone.filterClass,
              size: chosenSize,
              qty: amount,
            },
          ];
        });
        showToast(`Added ${product.title} (${chosenTone.label}) to your bag`);
      },
      [showToast]
    );

    const handleUpdateQty = useCallback((itemKey, nextQty) => {
      if (nextQty <= 0) {
        setCart((prev) => prev.filter((item) => item.key !== itemKey));
      } else {
        setCart((prev) =>
          prev.map((item) => (item.key === itemKey ? Object.assign({}, item, { qty: nextQty }) : item))
        );
      }
    }, []);

    const handleRemoveCart = useCallback((itemKey) => {
      setCart((prev) => prev.filter((item) => item.key !== itemKey));
    }, []);

    const handleClearCart = useCallback(() => setCart([]), []);

    const handleToggleWishlist = useCallback(
      (productId) => {
        setWishlistIds((prev) => {
          const exists = prev.includes(productId);
          const prod = catalog.find((p) => p.id === productId);
          showToast(
            exists
              ? `Removed ${prod ? prod.title : 'item'} from wishlist`
              : `Saved ${prod ? prod.title : 'item'} to wishlist`
          );
          return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        });
      },
      [catalog, showToast]
    );

    const handleMoveWishlistToBag = useCallback(
      (product, tone) => {
        handleAddToCart(product, tone, (product.sizes && product.sizes[0]) || 'Standard', 1);
        setWishlistIds((prev) => prev.filter((id) => id !== product.id));
        setWishlistOpen(false);
        setCartOpen(true);
      },
      [handleAddToCart]
    );

    // 1. Owner Admin Page (always reachable at #admin even prior to launch!)
    if (page === 'admin') {
      return h(window.F3AdminPage, {
        brand: data.brand,
        defaultApiBase: data.apiBaseUrl,
        fallbackProducts: catalog,
        demoOrders: data.demoOrders,
        isPreLaunch: !launched,
        onExitAdmin: exitAdmin,
        onEnterOwnerPreview: enterOwnerPreview,
        onCatalogUpdated: refreshCatalogFromBackend,
      });
    }

    // 2. Official Launch Gate: Before 04/01/2027 10:30 AM IST, public visitors ONLY see Coming Soon!
    //    Only a server-verified logged-in Supabase Admin can enter Owner Preview mode.
    if (!launched && !ownerPreviewVerified) {
      return h(window.F3ComingSoonPage, {
        brand: data.brand,
        contact: data.contact,
        launchConfig: launchCfg,
        apiBaseUrl: data.apiBaseUrl,
        onLaunchComplete: () => {
          setLaunched(true);
          window.location.hash = 'home';
        },
      });
    }

    // 3. Full Live Storefront
    const bagCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const wishlistProducts = catalog.filter((p) => wishlistIds.includes(p.id));

    return h(
      'div',
      { className: 'f3-app' },
      h(window.F3AnnouncementBar, { text: data.brand.announcement }),

      !launched &&
        ownerPreviewVerified &&
        h(
          'div',
          { className: 'owner-preview-bar', role: 'status', 'aria-live': 'polite' },
          h(
            'span',
            { className: 'owner-preview-bar__text' },
            h(Icons.Eye, { size: 14 }),
            'Owner Preview Mode — public visitors only see the Coming Soon timer until 04/01/2027 10:30 AM IST.'
          ),
          h(
            'div',
            { className: 'owner-preview-bar__actions' },
            h('button', { type: 'button', className: 'owner-preview-bar__btn', onClick: openAdmin }, 'Admin'),
            h('button', { type: 'button', className: 'owner-preview-bar__btn owner-preview-bar__btn--exit', onClick: exitOwnerPreview }, 'Exit Preview')
          )
        ),

      h(window.F3Navbar, {
        brand: data.brand,
        contact: data.contact,
        menuCategories: data.menuCategories,
        bagCount,
        wishlistCount: wishlistIds.length,
        activeView,
        activeCategory,
        onSelectHome: selectHome,
        onSelectNewArrivals: selectNewArrivals,
        onSelectFeatured: selectFeatured,
        onSelectCategory: selectCategory,
        onOpenSearch: () => setSearchOpen(true),
        onOpenWishlist: () => setWishlistOpen(true),
        onOpenCart: () => setCartOpen(true),
        onOpenAdmin: openAdmin,
      }),

      h(
        'main',
        null,
        h(window.F3HeroSection, {
          contact: data.contact,
          onShopNow: selectFeatured,
          onOpenNewArrivals: selectNewArrivals,
        }),

        h(window.F3CategoryStrip, {
          categories: data.quickCategories,
          activeView,
          activeCategory,
          onSelectCategory: selectCategory,
        }),

        h(window.F3ProductGrid, {
          products: catalog,
          tones: data.metalTones,
          menuCategories: data.menuCategories,
          activeView,
          activeCategory,
          onSelectFeatured: selectFeatured,
          onSelectNewArrivals: selectNewArrivals,
          onSelectCategory: selectCategory,
          wishlistIds,
          onToggleWishlist: handleToggleWishlist,
          onAddToCart: handleAddToCart,
          onQuickView: (product, toneId) => setQuickView({ product, toneId }),
        }),

        h(window.F3TrustStrip, { items: data.trustItems }),

        h(window.F3AboutHeritage, { contact: data.contact }),

        h(window.F3TestimonialsFaq, {
          testimonials: data.testimonials,
          faqs: data.faqs,
        })
      ),

      h(window.F3Footer, { brand: data.brand, contact: data.contact, onOpenAdmin: openAdmin }),

      h(window.F3FloatingCustomerCare, { contact: data.contact }),

      h(window.F3CartDrawer, {
        open: cartOpen,
        items: cart,
        contact: data.contact,
        apiBaseUrl: data.apiBaseUrl,
        onClose: () => setCartOpen(false),
        onUpdateQty: handleUpdateQty,
        onRemove: handleRemoveCart,
        onClearCart: handleClearCart,
        onToast: showToast,
      }),

      h(window.F3WishlistDrawer, {
        open: wishlistOpen,
        wishlistProducts,
        tones: data.metalTones,
        onClose: () => setWishlistOpen(false),
        onRemove: handleToggleWishlist,
        onMoveToBag: handleMoveWishlistToBag,
      }),

      h(window.F3SearchOverlay, {
        open: searchOpen,
        products: catalog,
        onClose: () => setSearchOpen(false),
        onSelectProduct: (product) => setQuickView({ product, toneId: product.defaultTone }),
      }),

      h(window.F3QuickViewModal, {
        product: quickView ? quickView.product : null,
        initialToneId: quickView ? quickView.toneId : null,
        tones: data.metalTones,
        isWishlisted: quickView ? wishlistIds.includes(quickView.product.id) : false,
        onToggleWishlist: handleToggleWishlist,
        onAddToCart: handleAddToCart,
        onClose: () => setQuickView(null),
      }),

      toast &&
        h(
          'div',
          { className: 'toast', role: 'status', 'aria-live': 'polite' },
          h(Icons.Check, { size: 16 }),
          h('span', null, toast)
        )
    );
  }

  const rootEl = document.getElementById('root');
  if (rootEl) {
    ReactDOM.createRoot(rootEl).render(h(App));
  }
})();
