/* ==========================================================================
   Component 2: Magenta-and-Ivory Split Luxury Hero Banner
   - Headline: "Welcome to F3 Gold Covering"
   - Gold accent sweep + velvet jewelry display visual (./assets/hero-velvet-display.jpg)
   - SHOP NOW CTA + NEW badge
   - Crisp responsive layout across desktop, tablet & mobile
   ========================================================================== */
(function () {
  const h = React.createElement;
  const Icons = window.F3Icons;

  window.F3HeroSection = function HeroSection({ contact, onShopNow, onOpenNewArrivals }) {
    const marqueeCopies = [0, 1, 2, 3];

    return h(
      'section',
      { id: 'home', className: 'hero-v2', 'aria-label': 'F3 Gold Covering hero banner' },
      h(
        'div',
        { className: 'hero-v2__split' },
        // Left: Royal Magenta Editorial Panel with Gold Accent Sweep
        h(
          'div',
          { className: 'hero-v2__left' },
          h('div', { className: 'hero-v2__gold-sweep', 'aria-hidden': 'true' }),
          h(
            'div',
            { className: 'hero-v2__content' },
            h(
              'div',
              { className: 'hero-v2__badge-row' },
              h('span', { className: 'hero-v2__new-badge' }, 'NEW'),
              h('span', { className: 'hero-v2__eyebrow' }, 'Coimbatore • Signature Gold Covering')
            ),
            h(
              'h1',
              { className: 'hero-v2__title' },
              'Welcome to ',
              h('br'),
              h('span', { className: 'gold-shine-text gold-shine-text--light' }, 'F3 Gold Covering')
            ),
            h(
              'p',
              { className: 'hero-v2__subtitle' },
              'Handcrafted South Indian micro-gold covering jewelry — radiant Earrings, Bridal Nose Rings, Bracelets, Temple Bangles & Maang Tikkas finished with our 6-month warranty and insured pan-India shipping.'
            ),
            h(
              'div',
              { className: 'hero-v2__cta-row' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'btn btn--gold',
                  onClick: () => {
                    onShopNow();
                    const el = document.getElementById('collections');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  },
                },
                'SHOP NOW',
                h(Icons.ArrowRight, { size: 16 })
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'btn btn--outline-light',
                  onClick: () => {
                    onOpenNewArrivals();
                    const el = document.getElementById('collections');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  },
                },
                h(Icons.Sparkles, { size: 15 }),
                'New Arrivals'
              )
            ),
            h(
              'div',
              { className: 'hero-v2__stats' },
              h(
                'div',
                null,
                h('div', { className: 'hero-v2__stat-val' }, '30%'),
                h('div', { className: 'hero-v2__stat-lbl' }, 'New Year Off')
              ),
              h(
                'div',
                null,
                h('div', { className: 'hero-v2__stat-val' }, '6 Mo'),
                h('div', { className: 'hero-v2__stat-lbl' }, 'Color Warranty')
              ),
              h(
                'div',
                null,
                h('div', { className: 'hero-v2__stat-val' }, 'Pan-IN'),
                h('div', { className: 'hero-v2__stat-lbl' }, 'Insured Delivery')
              )
            )
          )
        ),

        // Diagonal Gold Divider Accent
        h('div', { className: 'hero-v2__divider', 'aria-hidden': 'true' }),

        // Right: Warm Ivory Frame with Generated Velvet Jewelry Display Visual
        h(
          'div',
          { className: 'hero-v2__right' },
          h(
            'div',
            { className: 'hero-v2__media-frame' },
            h('img', {
              src: './assets/hero-velvet-display.jpg',
              alt: 'F3 Gold Covering luxury temple jewelry displayed on royal magenta velvet and warm ivory silk',
              className: 'hero-v2__img',
            }),
            h(
              'a',
              {
                href: contact.whatsappUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'hero-v2__floating-tag',
              },
              h(Icons.WhatsApp, { size: 15 }),
              h('span', null, 'Bridal & Festive Orders • DM Us')
            )
          )
        )
      ),

      // Smooth Marquee Announcement Ticker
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
