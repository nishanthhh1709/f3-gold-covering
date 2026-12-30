/* ==========================================================================
   F3 Gold Covering Jewelry — Root React Application
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState, useEffect, useCallback } = React;
  const data = window.F3StoreData;
  const Icons = window.F3Icons;

  const CART_KEY = 'f3_gold_cart_v1';
  const WISH_KEY = 'f3_gold_wishlist_v1';

  const loadStorage = (key, fallback) => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  };

  function App() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [cart, setCart] = useState(() => loadStorage(CART_KEY, []));
    const [wishlistIds, setWishlistIds] = useState(() => loadStorage(WISH_KEY, []));
    const [cartOpen, setCartOpen] = useState(false);
    const [wishlistOpen, setWishlistOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [quickView, setQuickView] = useState(null); // { product, toneId }
    const [toast, setToast] = useState(null);

    const showToast = useCallback((message) => {
      setToast(message);
    }, []);

    useEffect(() => {
      if (!toast) return;
      const t = setTimeout(() => setToast(null), 2800);
      return () => clearTimeout(t);
    }, [toast]);

    // Persist cart & wishlist safely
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

    // Lock body scroll & handle Escape across overlays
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

    const handleAddToCart = useCallback(
      (product, tone, size, qty) => {
        const chosenTone = tone || data.metalTones[0];
        const chosenSize = size || product.sizes[0] || 'Standard';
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

    const handleToggleWishlist = useCallback(
      (productId) => {
        setWishlistIds((prev) => {
          const exists = prev.includes(productId);
          const prod = data.products.find((p) => p.id === productId);
          showToast(
            exists
              ? `Removed ${prod ? prod.title : 'item'} from wishlist`
              : `Saved ${prod ? prod.title : 'item'} to wishlist`
          );
          return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        });
      },
      [showToast]
    );

    const handleMoveWishlistToBag = useCallback(
      (product, tone) => {
        handleAddToCart(product, tone, product.sizes[0], 1);
        setWishlistIds((prev) => prev.filter((id) => id !== product.id));
        setWishlistOpen(false);
        setCartOpen(true);
      },
      [handleAddToCart]
    );

    const bagCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const wishlistProducts = data.products.filter((p) => wishlistIds.includes(p.id));

    return h(
      'div',
      { className: 'f3-app' },
      h(window.F3AnnouncementBar, { text: data.brand.announcement }),

      h(window.F3Navbar, {
        brand: data.brand,
        contact: data.contact,
        bagCount,
        wishlistCount: wishlistIds.length,
        activeCategory,
        onSelectNav: (cat) => setActiveCategory(cat),
        onOpenSearch: () => setSearchOpen(true),
        onOpenWishlist: () => setWishlistOpen(true),
        onOpenCart: () => setCartOpen(true),
      }),

      h(
        'main',
        null,
        h(window.F3HeroSection, {
          brand: data.brand,
          contact: data.contact,
          quotes: data.heroQuotes,
        }),

        h(window.F3CategoryStrip, {
          categories: data.categories,
          activeCategory,
          onSelectCategory: (cat) => setActiveCategory(cat),
        }),

        h(window.F3ProductGrid, {
          products: data.products,
          tones: data.metalTones,
          activeCategory,
          onSelectCategory: (cat) => setActiveCategory(cat),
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

      h(window.F3Footer, { brand: data.brand, contact: data.contact }),

      // Floating Customer Care Message Bubble
      h(window.F3FloatingCustomerCare, { contact: data.contact }),

      // Slide-Over Cart Drawer
      h(window.F3CartDrawer, {
        open: cartOpen,
        items: cart,
        contact: data.contact,
        onClose: () => setCartOpen(false),
        onUpdateQty: handleUpdateQty,
        onRemove: handleRemoveCart,
      }),

      // Wishlist Drawer
      h(window.F3WishlistDrawer, {
        open: wishlistOpen,
        wishlistProducts,
        tones: data.metalTones,
        onClose: () => setWishlistOpen(false),
        onRemove: handleToggleWishlist,
        onMoveToBag: handleMoveWishlistToBag,
      }),

      // Search Overlay
      h(window.F3SearchOverlay, {
        open: searchOpen,
        products: data.products,
        onClose: () => setSearchOpen(false),
        onSelectProduct: (product) => setQuickView({ product, toneId: product.defaultTone }),
      }),

      // Quick-View Modal
      h(window.F3QuickViewModal, {
        product: quickView ? quickView.product : null,
        initialToneId: quickView ? quickView.toneId : null,
        tones: data.metalTones,
        isWishlisted: quickView ? wishlistIds.includes(quickView.product.id) : false,
        onToggleWishlist: handleToggleWishlist,
        onAddToCart: handleAddToCart,
        onClose: () => setQuickView(null),
      }),

      // Toast Confirmation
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
