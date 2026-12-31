/* ==========================================================================
   Component 8: 4-Column Luxury Footer with Shining Gold "F3 Gold Covering"
   ========================================================================== */
(function () {
  const h = React.createElement;
  const Icons = window.F3Icons;

  window.F3Footer = function Footer({ brand, contact, onOpenAdmin }) {
    return h(
      'footer',
      { id: 'contact', className: 'footer', 'aria-label': 'Store information and footer' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'footer__grid' },
          // Column 1: Brand Identity + Shining Gold Text Effect
          h(
            'div',
            null,
            h(
              'div',
              { className: 'footer__brand-head' },
              h('img', {
                src: brand.logo,
                alt: 'F3 Gold Covering circular logo',
                className: 'footer__logo',
              }),
              h(
                'div',
                null,
                h('div', { className: 'footer__brand-name gold-shine-text gold-shine-text--light' }, brand.name),
                h('div', { className: 'footer__brand-tag' }, brand.tagline)
              )
            ),
            h(
              'p',
              { className: 'footer__about' },
              'Handcrafted fine Gold Covering jewelry celebrating South Indian artistry — Earrings, Bridal Nose Rings, Necklaces, Bracelets, Temple Bangles & Maang Tikkas with insured pan-India shipping.'
            )
          ),

          // Column 2: Customer Care
          h(
            'div',
            null,
            h('h3', { className: 'footer__heading' }, 'Customer Care'),
            h(
              'ul',
              { className: 'footer__list' },
              h(
                'li',
                null,
                h(
                  'a',
                  { href: contact.primaryTel, className: 'footer__contact-link' },
                  h(Icons.Phone, { size: 16 }),
                  h('span', null, contact.primaryPhone)
                )
              ),
              h(
                'li',
                null,
                h(
                  'a',
                  { href: contact.secondaryTel, className: 'footer__contact-link' },
                  h(Icons.Phone, { size: 16 }),
                  h('span', null, contact.secondaryPhone)
                )
              ),
              h(
                'li',
                { style: { fontSize: '0.82rem', color: 'rgba(250,248,245,0.68)', marginTop: '4px' } },
                'Sizing guidance, bridal consultations & 6-month warranty assistance.'
              ),
              h(
                'li',
                null,
                h(
                  'a',
                  { href: '#faq', className: 'footer__contact-link', style: { fontSize: '0.82rem', color: 'var(--gold-soft)' } },
                  'Sizing & Delivery FAQ',
                  h(Icons.ArrowRight, { size: 13 })
                )
              )
            )
          ),

          // Column 3: Store Address & Hours
          h(
            'div',
            null,
            h('h3', { className: 'footer__heading' }, 'Store Address & Hours'),
            h(
              'div',
              { className: 'footer__address' },
              h(
                'div',
                { style: { display: 'flex', gap: '10px', alignItems: 'flex-start' } },
                h('span', { style: { color: 'var(--gold-bright)', marginTop: '3px', flexShrink: 0 } }, h(Icons.MapPin, { size: 16 })),
                h(
                  'p',
                  null,
                  contact.addressLine1,
                  h('br'),
                  contact.addressLine2,
                  h('br'),
                  contact.cityPin
                )
              )
            ),
            h(
              'div',
              { className: 'footer__hours' },
              h(
                'div',
                { style: { display: 'flex', gap: '10px', alignItems: 'flex-start' } },
                h('span', { style: { color: 'var(--gold-bright)', marginTop: '2px', flexShrink: 0 } }, h(Icons.Clock, { size: 15 })),
                h(
                  'div',
                  null,
                  h('div', null, h('strong', null, 'Store Hours: '), '9:30 AM – 8:30 PM'),
                  h('div', { style: { marginTop: '4px' } }, contact.hoursNote)
                )
              )
            )
          ),

          // Column 4: Social Media Anchors with Brand Logos
          h(
            'div',
            null,
            h('h3', { className: 'footer__heading' }, 'Connect With Us'),
            h(
              'div',
              { className: 'footer__socials' },
              h(
                'a',
                {
                  href: contact.instagramUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'footer__social-link',
                  'aria-label': `Follow F3 Gold Covering on Instagram ${contact.instagramHandle}`,
                },
                h('span', { className: 'footer__social-icon' }, h(Icons.Instagram, { size: 18 })),
                h(
                  'span',
                  { className: 'footer__social-text' },
                  h('span', { className: 'footer__social-platform' }, 'Instagram'),
                  h('span', { className: 'footer__social-handle' }, contact.instagramHandle)
                )
              ),
              h(
                'a',
                {
                  href: contact.facebookUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'footer__social-link',
                  'aria-label': `Visit F3 Gold Covering on Facebook ${contact.facebookName}`,
                },
                h('span', { className: 'footer__social-icon' }, h(Icons.Facebook, { size: 18 })),
                h(
                  'span',
                  { className: 'footer__social-text' },
                  h('span', { className: 'footer__social-platform' }, 'Facebook'),
                  h('span', { className: 'footer__social-handle' }, contact.facebookName)
                )
              ),
              h(
                'a',
                {
                  href: contact.whatsappUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'footer__social-link footer__social-link--wa',
                  'aria-label': `Chat with F3 Gold Covering on WhatsApp ${contact.primaryPhone}`,
                },
                h('span', { className: 'footer__social-icon' }, h(Icons.WhatsApp, { size: 18 })),
                h(
                  'span',
                  { className: 'footer__social-text' },
                  h('span', { className: 'footer__social-platform' }, 'WhatsApp DM'),
                  h('span', { className: 'footer__social-handle' }, contact.primaryPhone)
                )
              )
            )
          )
        ),

        // Copyright & Owner Admin Link Bar
        h(
          'div',
          { className: 'footer__bottom' },
          h('p', null, brand.copyright),
          h(
            'div',
            { style: { display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' } },
            h(
              'span',
              { className: 'footer__bottom-note' },
              h(Icons.Shield, { size: 14 }),
              'All type of Gold Covering • Insured Shipping Across India'
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'footer__admin-link',
                onClick: onOpenAdmin,
              },
              h(Icons.Lock, { size: 12 }),
              'Admin'
            )
          )
        )
      )
    );
  };
})();
