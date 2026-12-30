/* ==========================================================================
   Component 7b: Quick-View Product Modal
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState, useEffect } = React;
  const Icons = window.F3Icons;
  const formatINR = window.F3StoreData.formatINR;

  window.F3QuickViewModal = function QuickViewModal({
    product,
    initialToneId,
    tones,
    isWishlisted,
    onToggleWishlist,
    onAddToCart,
    onClose,
  }) {
    const [toneId, setToneId] = useState(initialToneId || (product && product.defaultTone) || 'yellow');
    const [size, setSize] = useState((product && product.sizes[0]) || 'Standard');
    const [qty, setQty] = useState(1);

    useEffect(() => {
      if (product) {
        setToneId(initialToneId || product.defaultTone || tones[0].id);
        setSize(product.sizes[0] || 'Standard');
        setQty(1);
      }
    }, [product, initialToneId, tones]);

    if (!product) return null;

    const activeTone = tones.find((t) => t.id === toneId) || tones[0];

    const handleAdd = () => {
      onAddToCart(product, activeTone, size, qty);
      onClose();
    };

    return h(
      'div',
      {
        className: 'modal',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': `Quick view ${product.title}`,
      },
      h('div', { className: 'modal__backdrop', onClick: onClose }),
      h(
        'div',
        { className: 'modal__dialog' },
        h(
          'button',
          {
            type: 'button',
            className: 'modal__close',
            'aria-label': 'Close quick view',
            onClick: onClose,
          },
          h(Icons.Close, { size: 19 })
        ),

        // Left Image
        h(
          'div',
          { className: 'modal__media' },
          h('img', {
            src: product.image,
            alt: product.alt,
            className: 'modal__img ' + activeTone.filterClass,
          }),
          product.badge && h('span', { className: 'product-card__badge' }, product.badge)
        ),

        // Right Content
        h(
          'div',
          { className: 'modal__content' },
          h(
            'div',
            null,
            h('span', { className: 'product-card__category' }, product.category),
            h('h2', { className: 'modal__title', style: { marginTop: '6px' } }, product.title),
            h(
              'div',
              { className: 'modal__rating', style: { marginTop: '8px' } },
              h(
                'span',
                { style: { display: 'inline-flex', gap: '2px', color: 'var(--gold-accent)' } },
                [1, 2, 3, 4, 5].map((n) =>
                  h(Icons.Star, { key: n, size: 14, filled: n <= Math.round(product.rating) })
                )
              ),
              h('span', null, `${product.rating.toFixed(1)} • ${product.reviews} customer reviews`)
            )
          ),

          h(
            'div',
            { className: 'product-card__price-row', style: { marginTop: 0 } },
            h('span', { className: 'product-card__price', style: { fontSize: '1.42rem' } }, formatINR(product.price)),
            h('span', { className: 'product-card__mrp', style: { fontSize: '0.96rem' } }, formatINR(product.mrp)),
            h('span', { className: 'product-card__offer' }, 'NEW YEAR 30% OFF')
          ),

          h('p', { className: 'modal__desc' }, product.description),

          // Metal Tone Swatches
          h(
            'div',
            null,
            h(
              'div',
              { className: 'modal__option-label' },
              'Metal Finish:',
              h('span', null, activeTone.label)
            ),
            h(
              'div',
              { className: 'swatch-group', role: 'radiogroup', 'aria-label': 'Select metal tone' },
              tones.map((tone) =>
                h('button', {
                  key: tone.id,
                  type: 'button',
                  role: 'radio',
                  'aria-checked': toneId === tone.id,
                  'aria-label': tone.label,
                  title: tone.label,
                  className: 'swatch-btn' + (toneId === tone.id ? ' swatch-btn--active' : ''),
                  style: { backgroundColor: tone.hex, width: '26px', height: '26px' },
                  onClick: () => setToneId(tone.id),
                })
              )
            )
          ),

          // Sizes
          h(
            'div',
            null,
            h(
              'div',
              { className: 'modal__option-label' },
              'Size / Fit:',
              h('span', null, size)
            ),
            h(
              'div',
              { className: 'size-pills' },
              product.sizes.map((s) =>
                h(
                  'button',
                  {
                    key: s,
                    type: 'button',
                    className: 'size-pill' + (size === s ? ' size-pill--active' : ''),
                    onClick: () => setSize(s),
                  },
                  s
                )
              )
            )
          ),

          // Quantity & Add to Bag + Wishlist
          h(
            'div',
            { className: 'modal__actions' },
            h(
              'div',
              { className: 'qty-control', style: { height: '46px' } },
              h(
                'button',
                {
                  type: 'button',
                  className: 'qty-control__btn',
                  style: { height: '100%', width: '36px' },
                  'aria-label': 'Decrease quantity',
                  onClick: () => setQty((q) => Math.max(1, q - 1)),
                },
                h(Icons.Minus, { size: 14 })
              ),
              h('span', { className: 'qty-control__val' }, qty),
              h(
                'button',
                {
                  type: 'button',
                  className: 'qty-control__btn',
                  style: { height: '100%', width: '36px' },
                  'aria-label': 'Increase quantity',
                  onClick: () => setQty((q) => q + 1),
                },
                h(Icons.Plus, { size: 14 })
              )
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'btn btn--gold',
                style: { flex: 1 },
                onClick: handleAdd,
              },
              h(Icons.Bag, { size: 16 }),
              'Add to Bag'
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'icon-btn',
                style: {
                  width: '46px',
                  height: '46px',
                  border: '1px solid var(--border-strong)',
                  borderRadius: 'var(--radius-xs)',
                  color: isWishlisted ? '#B22222' : 'var(--text-charcoal)',
                },
                'aria-label': isWishlisted ? 'Remove from wishlist' : 'Add to wishlist',
                onClick: () => onToggleWishlist(product.id),
              },
              h(Icons.Heart, { size: 18, filled: isWishlisted })
            )
          ),

          // Highlights
          h(
            'div',
            { className: 'modal__perks' },
            product.specs.map((spec, idx) =>
              h(
                'div',
                { className: 'modal__perk', key: idx },
                h(Icons.Check, { size: 14 }),
                h('span', null, spec)
              )
            )
          )
        )
      )
    );
  };
})();
