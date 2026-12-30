/* ==========================================================================
   Component 4b: Featured Product Grid (4-Column Responsive Grid of 8 Cards)
   ========================================================================== */
(function () {
  const h = React.createElement;

  const FILTER_OPTIONS = ['All', 'Rings', 'Earrings', 'Necklaces', 'Bangles'];

  window.F3ProductGrid = function ProductGrid({
    products,
    tones,
    activeCategory,
    onSelectCategory,
    wishlistIds,
    onToggleWishlist,
    onAddToCart,
    onQuickView,
  }) {
    const filtered =
      activeCategory === 'All'
        ? products
        : products.filter((p) => p.category === activeCategory);

    return h(
      'section',
      { id: 'collections', className: 'section section--sand', 'aria-label': 'Featured jewelry collection' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-header' },
          h('span', { className: 'eyebrow' }, 'New Year Signature Edit'),
          h('h2', { className: 'section-title' }, 'Featured Gold Covering Collection'),
          h(
            'p',
            { className: 'section-subtitle' },
            'Every piece below reflects our seasonal 30% New Year offer. Select your preferred gold polish tone or click any ornament for closer details and sizing.'
          )
        ),

        // Category Filter Pills
        h(
          'div',
          { className: 'filter-bar', role: 'tablist', 'aria-label': 'Filter collection by category' },
          FILTER_OPTIONS.map((opt) =>
            h(
              'button',
              {
                key: opt,
                type: 'button',
                role: 'tab',
                'aria-selected': activeCategory === opt,
                className:
                  'filter-pill' + (activeCategory === opt ? ' filter-pill--active' : ''),
                onClick: () => onSelectCategory(opt),
              },
              opt === 'All' ? 'All Pieces (' + products.length + ')' : opt
            )
          )
        ),

        // 4-Column Product Grid
        filtered.length > 0
          ? h(
              'div',
              { className: 'product-grid' },
              filtered.map((product) =>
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
              h('p', null, 'No designs found in this category.'),
              h(
                'button',
                {
                  type: 'button',
                  className: 'btn btn--outline btn--sm',
                  style: { marginTop: '14px' },
                  onClick: () => onSelectCategory('All'),
                },
                'View All Pieces'
              )
            )
      )
    );
  };
})();
