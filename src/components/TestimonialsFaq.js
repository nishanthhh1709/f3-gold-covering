/* ==========================================================================
   Component 6: Customer Testimonials & Expandable FAQ Accordion
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState } = React;
  const Icons = window.F3Icons;

  window.F3TestimonialsFaq = function TestimonialsFaq({ testimonials, faqs }) {
    const [openId, setOpenId] = useState(faqs[0] ? faqs[0].id : null);

    const toggleFaq = (id) => {
      setOpenId((prev) => (prev === id ? null : id));
    };

    return h(
      'section',
      { id: 'reviews-faq', className: 'section section--sand', 'aria-label': 'Customer reviews and frequently asked questions' },
      h(
        'div',
        { className: 'container' },
        // 3-Card Testimonials
        h(
          'div',
          { className: 'section-header' },
          h('span', { className: 'eyebrow' }, 'Client Stories'),
          h('h2', { className: 'section-title' }, 'Loved Across Tamil Nadu & India'),
          h(
            'p',
            { className: 'section-subtitle' },
            'Brides, families, and everyday wearers share why they trust F3 Gold Covering for every occasion.'
          )
        ),

        h(
          'div',
          { className: 'testimonials-grid' },
          testimonials.map((rev) =>
            h(
              'article',
              { className: 'review-card', key: rev.id },
              h(
                'div',
                null,
                h(
                  'div',
                  {
                    className: 'review-card__stars',
                    role: 'img',
                    'aria-label': `${rev.rating} out of 5 stars`,
                  },
                  [1, 2, 3, 4, 5].map((n) =>
                    h(Icons.Star, { key: n, size: 15, filled: n <= rev.rating })
                  )
                ),
                h('p', { className: 'review-card__quote' }, '“' + rev.quote + '”')
              ),
              h(
                'div',
                { className: 'review-card__author' },
                h(
                  'div',
                  null,
                  h('div', { className: 'review-card__name' }, rev.name),
                  h('div', { className: 'review-card__city' }, rev.city)
                ),
                h('span', { className: 'review-card__verified' }, rev.tag)
              )
            )
          )
        ),

        // Expandable FAQ Accordion (Sizing, Delivery, Warranty, Care, Offers)
        h(
          'div',
          { id: 'faq', className: 'faq-wrap' },
          h(
            'div',
            { className: 'section-header', style: { marginBottom: '32px' } },
            h('span', { className: 'eyebrow' }, 'Questions & Guidance'),
            h('h2', { className: 'section-title' }, 'Frequently Asked Questions'),
            h(
              'p',
              { className: 'section-subtitle' },
              'Everything you need to know about jewelry sizing, insured delivery, warranty coverage, and care.'
            )
          ),
          h(
            'div',
            { className: 'faq-list' },
            faqs.map((item) => {
              const isOpen = openId === item.id;
              return h(
                'div',
                {
                  key: item.id,
                  className: 'faq-item' + (isOpen ? ' faq-item--open' : ''),
                },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'faq-trigger',
                    'aria-expanded': isOpen,
                    'aria-controls': item.id + '-panel',
                    onClick: () => toggleFaq(item.id),
                  },
                  h(
                    'span',
                    { className: 'faq-question' },
                    h('span', { className: 'faq-tag' }, item.tag),
                    item.question
                  ),
                  h('span', { className: 'faq-icon', 'aria-hidden': 'true' }, h(Icons.Plus, { size: 15 }))
                ),
                h(
                  'div',
                  {
                    id: item.id + '-panel',
                    role: 'region',
                    className: 'faq-panel',
                  },
                  h(
                    'div',
                    { className: 'faq-panel__inner' },
                    h('p', { className: 'faq-answer' }, item.answer)
                  )
                )
              );
            })
          )
        )
      )
    );
  };
})();
