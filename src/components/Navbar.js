/* ==========================================================================
   Component 1b: Sticky Navbar & Mobile Drawer Menu
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState, useEffect } = React;
  const Icons = window.F3Icons;

  const NAV_LINKS = [
    { label: 'Home', href: '#home', filter: null },
    { label: 'Collections', href: '#collections', filter: 'All' },
    { label: 'Rings', href: '#collections', filter: 'Rings' },
    { label: 'Necklaces', href: '#collections', filter: 'Necklaces' },
    { label: 'About', href: '#about', filter: null },
  ];

  window.F3Navbar = function Navbar({
    brand,
    contact,
    bagCount,
    wishlistCount,
    activeCategory,
    onSelectNav,
    onOpenSearch,
    onOpenWishlist,
    onOpenCart,
  }) {
    const [scrolled, setScrolled] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 36);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
      if (!drawerOpen) return;
      const onKey = (e) => {
        if (e.key === 'Escape') setDrawerOpen(false);
      };
      document.addEventListener('keydown', onKey);
      return () => document.removeEventListener('keydown', onKey);
    }, [drawerOpen]);

    const handleNavClick = (e, item) => {
      if (item.filter) {
        onSelectNav(item.filter);
      }
      setDrawerOpen(false);
    };

    const isActive = (item) => {
      if (item.filter && item.filter !== 'All') {
        return activeCategory === item.filter;
      }
      return false;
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
          // Mobile menu button
          h(
            'button',
            {
              type: 'button',
              className: 'icon-btn navbar__menu-btn',
              'aria-label': 'Open navigation menu',
              'aria-expanded': drawerOpen,
              onClick: () => setDrawerOpen(true),
            },
            h(Icons.Menu, { size: 22 })
          ),

          // Left: Circular F3 Monogram Logo
          h(
            'a',
            {
              href: '#home',
              className: 'navbar__brand',
              'aria-label': 'F3 Fine Gold Covering Home',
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
              h('span', { className: 'navbar__brand-name' }, brand.name),
              h('span', { className: 'navbar__brand-tag' }, brand.tagline)
            )
          ),

          // Center: Primary Navigation Links
          h(
            'nav',
            { className: 'navbar__links', 'aria-label': 'Primary navigation' },
            NAV_LINKS.map((item) =>
              h(
                'a',
                {
                  key: item.label,
                  href: item.href,
                  className: 'navbar__link' + (isActive(item) ? ' navbar__link--active' : ''),
                  onClick: (e) => handleNavClick(e, item),
                },
                item.label
              )
            )
          ),

          // Right: Search, Wishlist, Shopping Bag (with live badge)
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
              h(
                'span',
                {
                  className: 'icon-btn__badge',
                  'aria-hidden': 'true',
                },
                bagCount
              )
            )
          )
        )
      ),

      // Mobile Drawer Menu
      h(
        'div',
        {
          className: 'mobile-drawer' + (drawerOpen ? ' mobile-drawer--open' : ''),
          role: 'dialog',
          'aria-modal': drawerOpen ? 'true' : undefined,
          'aria-label': 'Mobile navigation menu',
          'aria-hidden': !drawerOpen,
        },
        h('div', {
          className: 'mobile-drawer__backdrop',
          onClick: () => setDrawerOpen(false),
        }),
        h(
          'div',
          { className: 'mobile-drawer__panel' },
          h(
            'div',
            null,
            h(
              'div',
              { className: 'mobile-drawer__head' },
              h(
                'div',
                { className: 'navbar__brand' },
                h(
                  'span',
                  { className: 'navbar__logo-wrap', style: { width: '42px', height: '42px' } },
                  h('img', {
                    src: brand.logo,
                    alt: 'F3 Logo',
                    className: 'navbar__logo',
                  })
                ),
                h(
                  'span',
                  { className: 'navbar__brand-text', style: { display: 'flex' } },
                  h('span', { className: 'navbar__brand-name', style: { fontSize: '1.1rem' } }, brand.name),
                  h('span', { className: 'navbar__brand-tag' }, brand.tagline)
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
            h(
              'div',
              { className: 'mobile-drawer__links' },
              NAV_LINKS.map((item) =>
                h(
                  'a',
                  {
                    key: item.label,
                    href: item.href,
                    className: 'mobile-drawer__link',
                    onClick: (e) => handleNavClick(e, item),
                  },
                  h('span', null, item.label),
                  h(Icons.ArrowRight, { size: 17 })
                )
              )
            )
          ),
          h(
            'div',
            { className: 'mobile-drawer__foot' },
            h('span', null, 'Need sizing or bridal help?'),
            h(
              'a',
              { href: contact.primaryTel, className: 'mobile-drawer__call' },
              h(Icons.Phone, { size: 16 }),
              contact.primaryPhone
            ),
            h(
              'span',
              { style: { fontSize: '0.76rem' } },
              contact.addressLine1 + ' ' + contact.cityPin
            )
          )
        )
      )
    );
  };
})();
