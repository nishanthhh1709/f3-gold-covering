/* ==========================================================================
   Supporting Navbar Overlays: Search Modal & Wishlist Drawer
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState, useEffect, useRef } = React;
  const Icons = window.F3Icons;
  const formatINR = window.F3StoreData.formatINR;

  window.F3SearchOverlay = function SearchOverlay({ open, products, onClose, onSelectProduct }) {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
      if (open) {
        setQuery('');
        setTimeout(() => {
          if (inputRef.current) inputRef.current.focus();
        }, 60);
      }
    }, [open]);

    if (!open) return null;

    const q = query.trim().toLowerCase();
    const matches = q
      ? products.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        )
      : products;

    return h(
      'div',
      {
        className: 'search-overlay',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': 'Search F3 collection',
      },
      h('div', { className: 'search-overlay__backdrop', onClick: onClose }),
      h(
        'div',
        { className: 'search-overlay__panel' },
        h(
          'div',
          { className: 'search-overlay__bar' },
          h(Icons.Search, { size: 20 }),
          h('input', {
            ref: inputRef,
            type: 'search',
            className: 'search-overlay__input',
            placeholder: 'Search jhumkas, chokers, bangles, rings...',
            value: query,
            onChange: (e) => setQuery(e.target.value),
            'aria-label': 'Search jewelry catalog',
          }),
          h(
            'button',
            {
              type: 'button',
              className: 'icon-btn',
              'aria-label': 'Close search',
              onClick: onClose,
            },
            h(Icons.Close, { size: 20 })
          )
        ),
        h(
          'div',
          { className: 'search-overlay__results' },
          matches.length === 0
            ? h(
                'p',
                { style: { padding: '28px', textAlign: 'center', color: 'var(--text-muted)' } },
                `No designs matching “${query}”. Try “jhumka”, “choker”, “kada”, or “ring”.`
              )
            : matches.map((p) =>
                h(
                  'button',
                  {
                    key: p.id,
                    type: 'button',
                    className: 'search-result-item',
                    onClick: () => {
                      onClose();
                      onSelectProduct(p);
                    },
                  },
                  h('img', { src: p.image, alt: p.title, className: 'search-result-item__img' }),
                  h(
                    'div',
                    null,
                    h('div', { className: 'search-result-item__title' }, p.title),
                    h('div', { className: 'search-result-item__meta' }, p.category + ' • 30% New Year Off')
                  ),
                  h('span', { className: 'search-result-item__price' }, formatINR(p.price))
                )
              )
        )
      )
    );
  };

  window.F3WishlistDrawer = function WishlistDrawer({
    open,
    wishlistProducts,
    tones,
    onClose,
    onRemove,
    onMoveToBag,
  }) {
    return h(
      'div',
      {
        className: 'drawer' + (open ? ' drawer--open' : ''),
        role: 'dialog',
        'aria-modal': open ? 'true' : undefined,
        'aria-label': 'Saved wishlist',
        'aria-hidden': !open,
      },
      h('div', { className: 'drawer__backdrop', onClick: onClose }),
      h(
        'aside',
        { className: 'drawer__panel' },
        h(
          'div',
          { className: 'drawer__head' },
          h(
            'h2',
            { className: 'drawer__title' },
            'Saved Pieces',
            h('span', { className: 'drawer__count' }, wishlistProducts.length)
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'icon-btn',
              'aria-label': 'Close wishlist',
              onClick: onClose,
            },
            h(Icons.Close, { size: 22 })
          )
        ),
        h(
          'div',
          { className: 'drawer__body' },
          wishlistProducts.length === 0
            ? h(
                'div',
                { className: 'drawer__empty' },
                h('div', { className: 'drawer__empty-icon' }, h(Icons.Heart, { size: 26 })),
                h('h3', { style: { fontSize: '1.25rem', color: 'var(--text-charcoal)' } }, 'No saved favorites yet'),
                h('p', { style: { fontSize: '0.88rem', maxWidth: '250px' } }, 'Tap the heart icon on any piece to save it here for bridal comparisons or gifting.')
              )
            : wishlistProducts.map((p) => {
                const defaultTone = tones.find((t) => t.id === p.defaultTone) || tones[0];
                return h(
                  'div',
                  { className: 'cart-item', key: p.id },
                  h('img', { src: p.image, alt: p.title, className: 'cart-item__img' }),
                  h(
                    'div',
                    null,
                    h(
                      'div',
                      { className: 'cart-item__top' },
                      h('h3', { className: 'cart-item__title' }, p.title),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'cart-item__remove',
                          'aria-label': `Remove ${p.title} from wishlist`,
                          onClick: () => onRemove(p.id),
                        },
                        h(Icons.Trash, { size: 16 })
                      )
                    ),
                    h('div', { className: 'cart-item__meta' }, p.category + ' • ' + formatINR(p.price)),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'btn btn--primary btn--sm',
                        style: { marginTop: '10px', padding: '7px 14px' },
                        onClick: () => onMoveToBag(p, defaultTone),
                      },
                      h(Icons.Bag, { size: 13 }),
                      'Move to Bag'
                    )
                  )
                );
              })
        )
      )
    );
  };
})();
