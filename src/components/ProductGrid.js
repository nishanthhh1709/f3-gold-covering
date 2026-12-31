/* ==========================================================================
   Component 4b: Dynamic Collection / Product Grid
   Supports 3 clean views synced to URL hash:
     • Featured (default): non-Rings, non-Necklace highlights (8 pieces)
     • New Arrivals (#view=new-arrivals): badge-filtered New Arrivals feed
     • Category (#category=<slug>): exact category filter from Side Menu
       (Earrings, Nose Ring, Necklace, Bracelet, Bangles, Tikkas)
   ========================================================================== */
(function () {
  const h = React.createElement;
  const Icons = window.F3Icons;

  window.F3ProductGrid = function ProductGrid({
    products,
    tones,
    menuCategories,
    activeView,
    activeCategory,
    onSelectFeatured,
    onSelectNewArrivals,
    onSelectCategory,
    wishlistIds,
    onToggleWishlist,
    onAddToCart,
    onQuickView,
  }) {
    let displayed = [];
    let eyebrow = 'New Year Signature Edit';
    let title = 'Featured Collection';
    let subtitle =
      'Every piece below reflects our seasonal 30% New Year offer. Open the side Menu to browse New Arrivals or all 6 Categories.';

    if (activeView === 'new-arrivals') {
      displayed = products.filter((p) => p.isNewArrival);
      eyebrow = 'Fresh From Our Atelier';
      title = 'New Arrivals';
      subtitle =
        'Our latest fine Gold Covering launches — freshly handcrafted temple designs, bridal naths, bracelets, and maang tikkas.';
    } else if (activeView === 'category' && activeCategory) {
      displayed = products.filter((p) => p.category === activeCategory);
      eyebrow = 'Category Collection';
      title = activeCategory;
      subtitle = `Explore ${displayed.length} handcrafted ${activeCategory.toLowerCase()} piece${displayed.length === 1 ? '' : 's'} with 6-month warranty and insured delivery across India.`;
    } else {
      displayed = products.filter((p) => p.featuredTopLevel);
    }

    return h(
      'section',
      { id: 'collections', className: 'section section--sand', 'aria-label': title },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-header' },
          h('span', { className: 'eyebrow' }, eyebrow),
          h('h2', { className: 'section-title' }, title),
          h('p', { className: 'section-subtitle' }, subtitle),
          activeView !== 'featured' &&
            h(
              'button',
              {
                type: 'button',
                className: 'btn btn--outline btn--sm',
                style: { marginTop: '18px' },
                onClick: onSelectFeatured,
              },
              'Back to Featured Edit'
            )
        ),

        // Subtle Quick-Jump Filter Pills (syncs cleanly with Side Menu; no Rings/Necklace clutter at top unless selected)
        h(
          'div',
          { className: 'filter-bar', role: 'tablist', 'aria-label': 'Active collection view' },
          h(
            'button',
            {
              type: 'button',
              role: 'tab',
              'aria-selected': activeView === 'featured',
              className: 'filter-pill' + (activeView === 'featured' ? ' filter-pill--active' : ''),
              onClick: onSelectFeatured,
            },
            'Featured'
          ),
          h(
            'button',
            {
              type: 'button',
              role: 'tab',
              'aria-selected': activeView === 'new-arrivals',
              className: 'filter-pill' + (activeView === 'new-arrivals' ? ' filter-pill--active' : ''),
              onClick: onSelectNewArrivals,
            },
            'New Arrivals'
          ),
          menuCategories
            .filter((cat) => cat.id !== 'Necklace' || (activeView === 'category' && activeCategory === 'Necklace'))
            .map((cat) =>
              h(
                'button',
                {
                  key: cat.id,
                  type: 'button',
                  role: 'tab',
                  'aria-selected': activeView === 'category' && activeCategory === cat.id,
                  className:
                    'filter-pill' +
                    (activeView === 'category' && activeCategory === cat.id ? ' filter-pill--active' : ''),
                  onClick: () => onSelectCategory(cat),
                },
                cat.label
              )
            )
        ),

        // Responsive 4-Column Product Grid
        displayed.length > 0
          ? h(
              'div',
              {
                className:
                  'product-grid' +
                  (displayed.length === 2 ? ' product-grid--pair' : displayed.length === 3 ? ' product-grid--trio' : ''),
              },
              displayed.map((product) =>
                h(window.F3ProductCard, {
                  key: product.id,
                  product,
                  tones,
                  isWishlisted: wishlistIds.includes(product.id),
                  onToggleWishlist,
                  onAddToCart,
                  onQuickView,
                })
              )
            )
          : h(
              'div',
              { className: 'empty-state' },
              h('p', null, 'No designs currently listed under ' + title + '.'),
              h(
                'button',
                {
                  type: 'button',
                  className: 'btn btn--primary btn--sm',
                  style: { marginTop: '14px' },
                  onClick: onSelectFeatured,
                },
                h(Icons.ArrowRight, { size: 14 }),
                'View Featured Collection'
              )
            )
      )
    );
  };
})();
