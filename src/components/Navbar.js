/* ==========================================================================
   Component 1b: Sticky Navbar + Side Menu Drawer
   - Header brand shows shining metallic gold "F3 Gold Covering" beside logo
   - Rings & Necklace removed from top-level nav links
   - Side Menu Drawer available on Desktop & Mobile with:
       • New Arrivals (filters to New Arrivals view)
       • Categories (expandable accordion with exact 6 items:
         Earrings, Nose Ring, Necklace, Bracelet, Bangles, Tikkas)
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState, useEffect } = React;
  const Icons = window.F3Icons;

  const TOP_LINKS = [
    { label: 'Home', action: 'home' },
    { label: 'New Arrivals', action: 'new-arrivals' },
    { label: 'Collections', action: 'featured' },
    { label: 'About', action: 'about' },
  ];

  window.F3Navbar = function Navbar({
    brand,
    contact,
    menuCategories,
    bagCount,
    wishlistCount,
    activeView,
    activeCategory,
    onSelectHome,
    onSelectNewArrivals,
    onSelectFeatured,
    onSelectCategory,
    onOpenSearch,
    onOpenWishlist,
    onOpenCart,
    onOpenAdmin,
  }) {
    const [scrolled, setScrolled] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [categoriesExpanded, setCategoriesExpanded] = useState(true);

    useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 36);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Lock body scroll & close on Escape while side menu drawer is open
    useEffect(() => {
      if (!drawerOpen) return;
      document.body.classList.add('drawer-scroll-locked');
      const onKey = (e) => {
        if (e.key === 'Escape') setDrawerOpen(false);
      };
      document.addEventListener('keydown', onKey);
      return () => {
        document.body.classList.remove('drawer-scroll-locked');
        document.removeEventListener('keydown', onKey);
      };
    }, [drawerOpen]);

    const scrollToEl = (id) => {
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    };

    const handleTopLink = (action) => {
      setDrawerOpen(false);
      if (action === 'home') {
        onSelectHome();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (action === 'new-arrivals') {
        onSelectNewArrivals();
        scrollToEl('collections');
      } else if (action === 'featured') {
        onSelectFeatured();
        scrollToEl('collections');
      } else if (action === 'about') {
        scrollToEl('about');
      }
    };

    const handleDrawerCategory = (cat) => {
      setDrawerOpen(false);
      onSelectCategory(cat);
      scrollToEl('collections');
    };

    return h(
      React.Fragment,
      null,
      h(
        'header',
        { className: 'navbar' + (scrolled ? ' navbar--scrolled' : '') },
        h(
          'div',
          { className: 'container navbar__inner' },
          // Left Cluster: Side Menu Toggle + Circular Logo + Metallic Gold Shine Brand Name
          h(
            'div',
            { className: 'navbar__left' },
            h(
              'button',
              {
                type: 'button',
                className: 'icon-btn navbar__menu-trigger',
                'aria-label': 'Open side navigation menu',
                'aria-expanded': drawerOpen,
                onClick: () => setDrawerOpen(true),
              },
              h(Icons.Menu, { size: 22 })
            ),
            h(
              'a',
              {
                href: '#home',
                className: 'navbar__brand',
                'aria-label': 'F3 Gold Covering Home',
                onClick: (e) => {
                  e.preventDefault();
                  handleTopLink('home');
                },
              },
              h(
                'span',
                { className: 'navbar__logo-wrap' },
                h('img', {
                  src: brand.logo,
                  alt: 'F3 Gold Covering circular logo',
                  className: 'navbar__logo',
                })
              ),
              h(
                'span',
                { className: 'navbar__brand-text' },
                h('span', { className: 'navbar__brand-name gold-shine-text' }, brand.name),
                h('span', { className: 'navbar__brand-tag' }, 'Coimbatore • Est. Fine Craft')
              )
            )
          ),

          // Center: Clean Top-Level Nav (Rings & Necklace intentionally removed)
          h(
            'nav',
            { className: 'navbar__links', 'aria-label': 'Primary navigation' },
            TOP_LINKS.map((item) => {
              const active =
                (item.action === 'new-arrivals' && activeView === 'new-arrivals') ||
                (item.action === 'featured' && activeView === 'featured');
              return h(
                'button',
                {
                  key: item.label,
                  type: 'button',
                  className: 'navbar__link' + (active ? ' navbar__link--active' : ''),
                  onClick: () => handleTopLink(item.action),
                },
                item.label
              );
            })
          ),

          // Right: Search, Wishlist, Shopping Bag
          h(
            'div',
            { className: 'navbar__actions' },
            h(
              'button',
              {
                type: 'button',
                className: 'icon-btn',
                'aria-label': 'Search jewelry',
                onClick: onOpenSearch,
              },
              h(Icons.Search, { size: 20 })
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'icon-btn',
                'aria-label': `Open wishlist (${wishlistCount} saved)`,
                onClick: onOpenWishlist,
              },
              h(Icons.Heart, { size: 20, filled: wishlistCount > 0 }),
              wishlistCount > 0 &&
                h('span', { className: 'icon-btn__badge', 'aria-hidden': 'true' }, wishlistCount)
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'icon-btn',
                'aria-label': `Open shopping bag (${bagCount} items)`,
                onClick: onOpenCart,
              },
              h(Icons.Bag, { size: 20 }),
              h('span', { className: 'icon-btn__badge', 'aria-hidden': 'true' }, bagCount)
            )
          )
        )
      ),

      // Accessible Side Menu Drawer (Desktop & Mobile)
      h(
        'div',
        {
          className: 'side-drawer' + (drawerOpen ? ' side-drawer--open' : ''),
          role: 'dialog',
          'aria-modal': drawerOpen ? 'true' : undefined,
          'aria-label': 'F3 Gold Covering side navigation menu',
          'aria-hidden': !drawerOpen,
        },
        h('div', {
          className: 'side-drawer__backdrop',
          onClick: () => setDrawerOpen(false),
        }),
        h(
          'aside',
          { className: 'side-drawer__panel' },
          h(
            'div',
            { className: 'side-drawer__scroll' },
            // Drawer Head
            h(
              'div',
              { className: 'side-drawer__head' },
              h(
                'div',
                { className: 'navbar__brand' },
                h(
                  'span',
                  { className: 'navbar__logo-wrap', style: { width: '44px', height: '44px' } },
                  h('img', {
                    src: brand.logo,
                    alt: 'F3 Gold Covering logo',
                    className: 'navbar__logo',
                  })
                ),
                h(
                  'span',
                  { className: 'navbar__brand-text' },
                  h('span', { className: 'navbar__brand-name gold-shine-text', style: { fontSize: '1.12rem' } }, brand.name),
                  h('span', { className: 'navbar__brand-tag' }, 'Curated Collections')
                )
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'icon-btn',
                  'aria-label': 'Close navigation menu',
                  onClick: () => setDrawerOpen(false),
                },
                h(Icons.Close, { size: 22 })
              )
            ),

            // TWO PRIMARY NAVIGATION ITEMS
            h(
              'nav',
              { className: 'side-drawer__primary', 'aria-label': 'Primary menu items' },
              // 1. New Arrivals
              h(
                'button',
                {
                  type: 'button',
                  className:
                    'side-drawer__item' +
                    (activeView === 'new-arrivals' ? ' side-drawer__item--active' : ''),
                  onClick: () => handleTopLink('new-arrivals'),
                },
                h(
                  'span',
                  { className: 'side-drawer__item-label' },
                  h(Icons.Sparkles, { size: 18 }),
                  h('span', null, 'New Arrivals'),
                  h('span', { className: 'side-drawer__new-pill' }, 'NEW')
                ),
                h(Icons.ArrowRight, { size: 16 })
              ),

              // 2. Categories (Expandable Accordion with exact 6 items)
              h(
                'div',
                { className: 'side-drawer__accordion' },
                h(
                  'button',
                  {
                    type: 'button',
                    className:
                      'side-drawer__item' +
                      (activeView === 'category' ? ' side-drawer__item--active' : ''),
                    'aria-expanded': categoriesExpanded,
                    onClick: () => setCategoriesExpanded((prev) => !prev),
                  },
                  h(
                    'span',
                    { className: 'side-drawer__item-label' },
                    h(Icons.Gem, { size: 17 }),
                    h('span', null, 'Categories')
                  ),
                  h(
                    'span',
                    {
                      className:
                        'side-drawer__chevron' +
                        (categoriesExpanded ? ' side-drawer__chevron--open' : ''),
                    },
                    h(Icons.ChevronDown, { size: 18 })
                  )
                ),
                h(
                  'div',
                  {
                    className:
                      'side-drawer__sublist-wrap' +
                      (categoriesExpanded ? ' side-drawer__sublist-wrap--open' : ''),
                  },
                  h(
                    'div',
                    { className: 'side-drawer__sublist-inner' },
                    h(
                      'ul',
                      { className: 'side-drawer__sublist' },
                      menuCategories.map((cat) => {
                        const isCatActive =
                          activeView === 'category' && activeCategory === cat.id;
                        return h(
                          'li',
                          { key: cat.id },
                          h(
                            'button',
                            {
                              type: 'button',
                              className:
                                'side-drawer__cat-btn' +
                                (isCatActive ? ' side-drawer__cat-btn--active' : ''),
                              onClick: () => handleDrawerCategory(cat),
                            },
                            h('img', {
                              src: cat.image,
                              alt: cat.label,
                              className: 'side-drawer__cat-thumb',
                            }),
                            h(
                              'span',
                              { className: 'side-drawer__cat-text' },
                              h('strong', null, cat.label),
                              h('small', null, cat.countLabel)
                            ),
                            h(Icons.ArrowRight, { size: 14 })
                          )
                        );
                      })
                    )
                  )
                )
              )
            ),

            // Secondary Quick Links
            h(
              'div',
              { className: 'side-drawer__secondary' },
              h(
                'button',
                { type: 'button', className: 'side-drawer__sec-link', onClick: () => handleTopLink('home') },
                'Home'
              ),
              h(
                'button',
                { type: 'button', className: 'side-drawer__sec-link', onClick: () => handleTopLink('featured') },
                'Featured Collection'
              ),
              h(
                'button',
                { type: 'button', className: 'side-drawer__sec-link', onClick: () => handleTopLink('about') },
                'About Our Showroom'
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'side-drawer__sec-link',
                  onClick: () => {
                    setDrawerOpen(false);
                    scrollToEl('reviews-faq');
                  },
                },
                'Reviews & FAQ'
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'side-drawer__sec-link side-drawer__sec-link--admin',
                  onClick: () => {
                    setDrawerOpen(false);
                    onOpenAdmin();
                  },
                },
                h(Icons.Lock, { size: 14 }),
                h('span', null, 'Admin Dashboard')
              )
            )
          ),

          // Drawer Footer
          h(
            'div',
            { className: 'side-drawer__foot' },
            h('span', null, 'Need sizing or bridal help?'),
            h(
              'a',
              { href: contact.primaryTel, className: 'side-drawer__call' },
              h(Icons.Phone, { size: 16 }),
              contact.primaryPhone
            ),
            h('span', { style: { fontSize: '0.75rem' } }, contact.addressLine1 + ' ' + contact.cityPin)
          )
        )
      )
    );
  };
})();
