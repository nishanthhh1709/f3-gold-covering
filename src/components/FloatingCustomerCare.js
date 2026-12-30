/* ==========================================================================
   Floating Message-Shaped "Call Customer Care" Widget
   Clicking displays +91 75021 64425 & automatically triggers tel: dial pad
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState, useRef } = React;
  const Icons = window.F3Icons;

  window.F3FloatingCustomerCare = function FloatingCustomerCare({ contact }) {
    const [open, setOpen] = useState(false);
    const dialLinkRef = useRef(null);

    const handleCareClick = () => {
      // Reveal customer care card with number + immediately trigger dial pad
      setOpen(true);
      if (dialLinkRef.current) {
        dialLinkRef.current.click();
      }
    };

    return h(
      'div',
      { className: 'care-float', 'aria-label': 'Customer care call widget' },
      // Hidden anchor that reliably triggers native phone dial pad on click
      h('a', {
        ref: dialLinkRef,
        href: contact.primaryTel,
        className: 'sr-only',
        tabIndex: -1,
        'aria-hidden': 'true',
      }, contact.primaryPhone),

      // Expanded Customer Care Number Card
      open &&
        h(
          'div',
          { className: 'care-popover', role: 'dialog', 'aria-label': 'Customer care contact details' },
          h(
            'div',
            { className: 'care-popover__head' },
            h('span', { className: 'care-popover__title' }, 'Customer Care'),
            h(
              'button',
              {
                type: 'button',
                className: 'icon-btn',
                style: { width: '28px', height: '28px' },
                'aria-label': 'Close customer care card',
                onClick: () => setOpen(false),
              },
              h(Icons.Close, { size: 15 })
            )
          ),
          h('p', { className: 'care-popover__sub' }, 'Direct dial opened. Tap below to call again anytime:'),
          h(
            'a',
            { href: contact.primaryTel, className: 'care-popover__num' },
            h(Icons.Phone, { size: 16 }),
            h('span', null, contact.primaryPhone)
          ),
          h(
            'a',
            { href: contact.secondaryTel, className: 'care-popover__num' },
            h(Icons.Phone, { size: 16 }),
            h('span', null, contact.secondaryPhone)
          ),
          h(
            'a',
            {
              href: contact.whatsappUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'care-popover__wa',
            },
            h(Icons.WhatsApp, { size: 15 }),
            'WhatsApp Direct Message'
          )
        ),

      // Floating Message-Shaped Call Customer Care Button
      h(
        'button',
        {
          type: 'button',
          className: 'care-bubble',
          onClick: handleCareClick,
          'aria-expanded': open,
          'aria-label': `Call Customer Care at ${contact.primaryPhone}`,
        },
        h('span', { className: 'care-bubble__icon' }, h(Icons.MessagePhone, { size: 16 })),
        h(
          'span',
          { className: 'care-bubble__label' },
          h('span', null, 'Call Customer Care'),
          h('small', null, contact.primaryPhone)
        )
      )
    );
  };
})();
