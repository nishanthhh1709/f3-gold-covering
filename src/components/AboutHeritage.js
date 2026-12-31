/* ==========================================================================
   Editorial About & Coimbatore Heritage Section (linked from #about)
   ========================================================================== */
(function () {
  const h = React.createElement;
  const Icons = window.F3Icons;

  window.F3AboutHeritage = function AboutHeritage({ contact }) {
    return h(
      'section',
      { id: 'about', className: 'section', 'aria-label': 'About F3 Gold Covering' },
      h(
        'div',
        { className: 'container about-grid' },
        // Visual Collage
        h(
          'div',
          { className: 'about-media' },
          h(
            'div',
            { className: 'about-media__main' },
            h('img', {
              src: './assets/about-craftsmanship.jpg',
              alt: 'Close-up of intricately carved F3 antique gold covering stone bangles',
              loading: 'lazy',
            })
          ),
          h(
            'div',
            { className: 'about-media__secondary' },
            h('img', {
              src: './assets/about-heritage.jpg',
              alt: 'Traditional South Indian henna-adorned hands wearing stacked gold and green bridal bangles',
              loading: 'lazy',
            })
          )
        ),

        // Editorial Story
        h(
          'div',
          { className: 'about-content' },
          h('span', { className: 'eyebrow eyebrow--left' }, 'Our Coimbatore Showroom'),
          h(
            'h2',
            { className: 'about-content__title' },
            'Fine Gold Covering, Built on Honesty & Heritage'
          ),
          h(
            'p',
            { className: 'about-content__text' },
            'Tucked on Thomas Street right behind Roshan Bangles in Coimbatore, F3 Gold Covering curates fine South Indian ornaments — Earrings, Bridal Nose Rings, Bracelets, Temple Bangles, Maang Tikkas, and heirloom Necklaces.'
          ),
          h(
            'p',
            { className: 'about-content__text' },
            'Every piece is hand-inspected for crisp carving, comfortable weight, and multi-layer micro-gold brilliance so you can celebrate weddings, festivals, and quiet milestones with total confidence.'
          ),
          h(
            'div',
            { className: 'about-highlights' },
            h(
              'div',
              null,
              h('div', { className: 'about-highlight__num' }, '100%'),
              h('div', { className: 'about-highlight__label' }, 'Quality-checked micro-gold covering finish')
            ),
            h(
              'div',
              null,
              h('div', { className: 'about-highlight__num' }, '6 Months'),
              h('div', { className: 'about-highlight__label' }, 'Dedicated F3 color-care warranty support')
            )
          ),
          h(
            'div',
            { className: 'about-actions' },
            h(
              'a',
              { href: contact.primaryTel, className: 'btn btn--primary btn--sm' },
              h(Icons.Phone, { size: 15 }),
              'Call Showroom'
            ),
            h(
              'a',
              {
                href: contact.whatsappUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'btn btn--outline btn--sm',
              },
              h(Icons.WhatsApp, { size: 15 }),
              'Chat on WhatsApp'
            )
          )
        )
      )
    );
  };
})();
