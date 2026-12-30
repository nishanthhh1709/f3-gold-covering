/* ==========================================================================
   Component 2: Split Luxury Hero Section + Panoramic Banner Quotes + Marquee
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState, useEffect } = React;
  const Icons = window.F3Icons;

  window.F3HeroSection = function HeroSection({ brand, contact, quotes }) {
    const [activeQuote, setActiveQuote] = useState(0);

    useEffect(() => {
      const timer = setInterval(() => {
        setActiveQuote((prev) => (prev + 1) % quotes.length);
      }, 6500);
      return () => clearInterval(timer);
    }, [quotes.length]);

    const current = quotes[activeQuote];
    const marqueeCopies = [0, 1, 2, 3];

    return h(
      'section',
      { id: 'home', className: 'hero', 'aria-label': 'Hero showcase' },

      // Top Split Luxury Headline Block
      h(
        'div',
        { className: 'container hero__intro' },
        h(
          'div',
          null,
          h('span', { className: 'eyebrow eyebrow--left' }, 'Coimbatore • Fine Gold Covering'),
          h(
            'h1',
            { className: 'hero__title' },
            'Timeless Craft, ',
            h('br'),
            h('em', null, 'Modern Elegance')
          )
        ),
        h(
          'div',
          { className: 'hero__right-intro' },
          h(
            'p',
            { className: 'hero__subtitle' },
            'Discover F3’s handcrafted fine Gold Covering jewelry — from heirloom South Indian bridal harams and antique jhumkas to refined daily rings, sealed for lasting 22K radiance and insured across India.'
          ),
          h(
            'div',
            { className: 'hero__cta-row' },
            h(
              'a',
              { href: '#collections', className: 'btn btn--primary' },
              'Explore Collection',
              h(Icons.ArrowRight, { size: 15 })
            ),
            h(
              'a',
              {
                href: contact.whatsappUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'btn btn--outline',
              },
              h(Icons.WhatsApp, { size: 15 }),
              'Order on WhatsApp'
            )
          )
        )
      ),

      // Long Full-Width Left-to-Right Gold Covering Banner with Curated Quotes on Right Side
      h(
        'div',
        { className: 'hero__panoramic' },
        h('img', {
          src: './assets/hero-bridal.jpg',
          alt: 'South Indian bride adorned in layered gold covering necklaces, choker, temple jhumkas, and maang tikka',
          className: 'hero__banner-img',
        }),
        h(
          'div',
          { className: 'hero__panoramic-overlay' },
          h(
            'div',
            { className: 'hero__quotes-grid' },
            // Subtle bottom-left visual caption keeping the bride & jewelry completely unobstructed
            h(
              'div',
              { className: 'hero__visual-caption' },
              h('span', { className: 'hero__visual-caption-dot', 'aria-hidden': 'true' }),
              h('span', null, 'Bridal Gold Covering Heritage')
            ),

            // Right-side Luxury Shop Quotes
            h(
              'div',
              { className: 'hero__quotes-panel' },
              h('span', { className: 'hero__quote-label' }, 'Words of Craft'),
              h(
                'blockquote',
                { className: 'hero__quote-card', key: activeQuote },
                h('p', { className: 'hero__quote-text' }, current.quote),
                h('footer', { className: 'hero__quote-author' }, '— ' + current.author)
              ),
              h(
                'div',
                { className: 'hero__quote-tabs', role: 'tablist', 'aria-label': 'Jewelry quotes' },
                quotes.map((q, idx) =>
                  h('button', {
                    key: idx,
                    type: 'button',
                    role: 'tab',
                    'aria-selected': idx === activeQuote,
                    'aria-label': `Show quote ${idx + 1}`,
                    className: 'hero__quote-dot' + (idx === activeQuote ? ' hero__quote-dot--active' : ''),
                    onClick: () => setActiveQuote(idx),
                  })
                )
              ),
              h(
                'div',
                { className: 'hero__stat-row' },
                h(
                  'div',
                  null,
                  h('div', { className: 'hero__stat-value' }, '30%'),
                  h('div', { className: 'hero__stat-label' }, 'New Year Off')
                ),
                h(
                  'div',
                  null,
                  h('div', { className: 'hero__stat-value' }, '6 Mo'),
                  h('div', { className: 'hero__stat-label' }, 'Color Warranty')
                ),
                h(
                  'div',
                  null,
                  h('div', { className: 'hero__stat-value' }, 'Pan-IN'),
                  h('div', { className: 'hero__stat-label' }, 'Insured Delivery')
                )
              )
            )
          )
        )
      ),

      // Smooth Marquee Announcement Ticker (exact requested offer copy)
      h(
        'div',
        {
          className: 'marquee-band',
          role: 'region',
          'aria-label': 'New Year Offer Marquee',
        },
        h(
          'div',
          { className: 'marquee-band__track' },
          [0, 1].map((half) =>
            h(
              'div',
              { className: 'marquee-band__group', key: half, 'aria-hidden': half === 1 ? 'true' : undefined },
              marqueeCopies.map((c) =>
                h(
                  'span',
                  { className: 'marquee-band__item', key: c },
                  h('span', { className: 'marquee-band__sparkle', 'aria-hidden': 'true' }, '✦'),
                  h('span', null, 'NEW YEAR offers on all covering jewelry in ', h('strong', null, '30%'), '.')
                )
              )
            )
          )
        )
      )
    );
  };
})();
