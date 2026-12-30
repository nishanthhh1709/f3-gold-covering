/* ==========================================================================
   Component 4a: Product Card (Image, Swatch Selector, ₹ Price, Add to Bag)
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState } = React;
  const Icons = window.F3Icons;
  const formatINR = window.F3StoreData.formatINR;

  window.F3ProductCard = function ProductCard({
    product,
    tones,
    isWishlisted,
    onToggleWishlist,
    onAddToCart,
    onQuickView,
  }) {
    const [selectedToneId, setSelectedToneId] = useState(product.defaultTone || tones[0].id);
    const activeTone = tones.find((t) => t.id === selectedToneId) || tones[0];

    const handleAdd = (e) => {
      e.stopPropagation();
      onAddToCart(product, activeTone, product.sizes[0], 1);
    };

    const handleWish = (e) => {
      e.stopPropagation();
      onToggleWishlist(product.id);
    };

    return h(
      'article',
      { className: 'product-card' },
      // Product Image Area
      h(
        'div',
        {
          className: 'product-card__media',
          onClick: () => onQuickView(product, selectedToneId),
          role: 'button',
          tabIndex: 0,
          'aria-label': `Quick view ${product.title}`,
          onKeyDown: (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onQuickView(product, selectedToneId);
            }
          },
        },
        h('img', {
          src: product.image,
          alt: product.alt,
          className: 'product-card__img ' + activeTone.filterClass,
          loading: 'lazy',
        }),
        product.badge && h('span', { className: 'product-card__badge' }, product.badge),
        h(
          'button',
          {
            type: 'button',
            className: 'product-card__wish' + (isWishlisted ? ' product-card__wish--active' : ''),
            'aria-label': isWishlisted
              ? `Remove ${product.title} from wishlist`
              : `Save ${product.title} to wishlist`,
            onClick: handleWish,
          },
          h(Icons.Heart, { size: 17, filled: isWishlisted })
        ),
        h(
          'span',
          { className: 'product-card__quickview' },
          'Quick View'
        )
      ),

      // Product Details
      h(
        'div',
        { className: 'product-card__body' },
        h('span', { className: 'product-card__category' }, product.category),
        h(
          'button',
          {
            type: 'button',
            className: 'product-card__title',
            onClick: () => onQuickView(product, selectedToneId),
          },
          product.title
        ),

        // Price in ₹
        h(
          'div',
          { className: 'product-card__price-row' },
          h('span', { className: 'product-card__price' }, formatINR(product.price)),
          h('span', { className: 'product-card__mrp' }, formatINR(product.mrp)),
          h('span', { className: 'product-card__offer' }, '30% OFF')
        ),

        // Metal-Tone Swatch Selector
        h(
          'div',
          { className: 'swatch-row' },
          h(
            'div',
            { className: 'swatch-group', role: 'radiogroup', 'aria-label': `Select metal tone for ${product.title}` },
            tones.map((tone) =>
              h('button', {
                key: tone.id,
                type: 'button',
                role: 'radio',
                'aria-checked': selectedToneId === tone.id,
                'aria-label': tone.label,
                title: tone.label,
                className:
                  'swatch-btn' + (selectedToneId === tone.id ? ' swatch-btn--active' : ''),
                style: { backgroundColor: tone.hex },
                onClick: () => setSelectedToneId(tone.id),
              })
            )
          ),
          h('span', { className: 'swatch-label' }, activeTone.label)
        ),

        // Add to Bag Button
        h(
          'div',
          { className: 'product-card__footer' },
          h(
            'button',
            {
              type: 'button',
              className: 'btn btn--primary btn--sm btn--full',
              onClick: handleAdd,
            },
            h(Icons.Bag, { size: 15 }),
            'Add to Bag'
          )
        )
      )
    );
  };
})();
