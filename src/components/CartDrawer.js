/* ==========================================================================
   Component 7a: Slide-Over Shopping Bag / Cart Drawer
   - Supports quantity controls, live ₹ subtotal, WhatsApp checkout, and
     optional direct order save into Python backend Pending Orders list.
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState } = React;
  const Icons = window.F3Icons;
  const formatINR = window.F3StoreData.formatINR;

  window.F3CartDrawer = function CartDrawer({
    open,
    items,
    contact,
    apiBaseUrl,
    onClose,
    onUpdateQty,
    onRemove,
    onClearCart,
    onToast,
  }) {
    const [showCheckoutForm, setShowCheckoutForm] = useState(false);
    const [cust, setCust] = useState({ name: '', phone: '', city: '' });
    const [submitting, setSubmitting] = useState(false);

    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalMrp = items.reduce((sum, item) => sum + item.mrp * item.qty, 0);
    const savings = Math.max(0, totalMrp - subtotal);
    const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

    const buildWhatsAppOrderUrl = () => {
      const lines = [
        'Hello F3 Gold Covering! I would like to place an order:',
        '',
        ...items.map(
          (item, i) =>
            `${i + 1}. ${item.title} (${item.toneLabel}${item.size ? ', ' + item.size : ''}) x ${item.qty} — ${formatINR(item.price * item.qty)}`
        ),
        '',
        `Total (New Year 30% Offer): ${formatINR(subtotal)}`,
        'Please share payment & insured delivery details.',
      ];
      return `${contact.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
    };

    const handlePlaceBackendOrder = async (e) => {
      e.preventDefault();
      if (!cust.name.trim() || !cust.phone.trim()) return;
      setSubmitting(true);
      try {
        const orderPayload = {
          customerName: cust.name.trim(),
          phone: cust.phone.trim(),
          city: cust.city.trim(),
          items: items.map((i) => ({
            title: i.title,
            category: i.category || 'Jewelry',
            qty: i.qty,
            price: i.price,
            toneLabel: i.toneLabel,
            size: i.size,
          })),
          source: 'Website',
        };
        let savedOrder = null;
        if (window.F3Supabase && window.F3Supabase.isConfigured()) {
          savedOrder = await window.F3Supabase.createOrder(orderPayload);
        } else {
          const res = await fetch(`${apiBaseUrl || ''}/api/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderPayload),
          });
          if (!res.ok) throw new Error('Order failed');
          savedOrder = await res.json();
        }
        setCust({ name: '', phone: '', city: '' });
        setShowCheckoutForm(false);
        onClearCart();
        onClose();
        onToast(`Order ${savedOrder.orderId} saved! Our team will confirm shortly.`);
      } catch (err) {
        onToast('Could not submit order online — please tap Confirm Order on WhatsApp.');
      } finally {
        setSubmitting(false);
      }
    };

    return h(
      'div',
      {
        className: 'drawer' + (open ? ' drawer--open' : ''),
        role: 'dialog',
        'aria-modal': open ? 'true' : undefined,
        'aria-label': 'Shopping bag',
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
            'Your Bag',
            h('span', { className: 'drawer__count' }, totalCount)
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'icon-btn',
              'aria-label': 'Close shopping bag',
              onClick: onClose,
            },
            h(Icons.Close, { size: 22 })
          )
        ),

        h(
          'div',
          { className: 'drawer__body' },
          items.length === 0
            ? h(
                'div',
                { className: 'drawer__empty' },
                h('div', { className: 'drawer__empty-icon' }, h(Icons.Bag, { size: 26 })),
                h('h3', { style: { fontSize: '1.25rem', color: 'var(--text-charcoal)' } }, 'Your jewelry bag is empty'),
                h('p', { style: { fontSize: '0.88rem', maxWidth: '260px' } }, 'Explore our New Arrivals, Earrings, Nose Rings, Necklaces, Bracelets, Bangles & Tikkas.'),
                h(
                  'button',
                  { type: 'button', className: 'btn btn--primary btn--sm', onClick: onClose },
                  'Continue Shopping'
                )
              )
            : items.map((item) =>
                h(
                  'div',
                  { className: 'cart-item', key: item.key },
                  h('img', {
                    src: item.image,
                    alt: item.title,
                    className: 'cart-item__img ' + (item.toneFilterClass || ''),
                  }),
                  h(
                    'div',
                    null,
                    h(
                      'div',
                      { className: 'cart-item__top' },
                      h('h3', { className: 'cart-item__title' }, item.title),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'cart-item__remove',
                          'aria-label': `Remove ${item.title}`,
                          onClick: () => onRemove(item.key),
                        },
                        h(Icons.Trash, { size: 16 })
                      )
                    ),
                    h(
                      'div',
                      { className: 'cart-item__meta' },
                      h('span', { className: 'cart-item__tone-dot', style: { backgroundColor: item.toneHex } }),
                      h('span', null, item.toneLabel + (item.size ? ' • ' + item.size : ''))
                    ),
                    h(
                      'div',
                      { className: 'cart-item__bottom' },
                      h(
                        'div',
                        { className: 'qty-control' },
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'qty-control__btn',
                            'aria-label': `Decrease quantity of ${item.title}`,
                            onClick: () => onUpdateQty(item.key, item.qty - 1),
                          },
                          h(Icons.Minus, { size: 13 })
                        ),
                        h('span', { className: 'qty-control__val' }, item.qty),
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'qty-control__btn',
                            'aria-label': `Increase quantity of ${item.title}`,
                            onClick: () => onUpdateQty(item.key, item.qty + 1),
                          },
                          h(Icons.Plus, { size: 13 })
                        )
                      ),
                      h('span', { className: 'cart-item__price' }, formatINR(item.price * item.qty))
                    )
                  )
                )
              )
        ),

        items.length > 0 &&
          h(
            'div',
            { className: 'drawer__foot' },
            savings > 0 &&
              h(
                'div',
                { className: 'cart-summary-line cart-summary-line--savings' },
                h('span', null, 'New Year 30% Offer Savings'),
                h('span', null, '− ' + formatINR(savings))
              ),
            h(
              'div',
              { className: 'cart-summary-line' },
              h('span', null, 'Insured Pan-India Shipping'),
              h('span', { style: { color: 'var(--whatsapp)', fontWeight: 600 } }, 'FREE')
            ),
            h(
              'div',
              { className: 'cart-summary-line cart-summary-line--total' },
              h('span', null, 'Subtotal'),
              h('span', null, formatINR(subtotal))
            ),
            showCheckoutForm
              ? h(
                  'form',
                  { className: 'cart-checkout-form', onSubmit: handlePlaceBackendOrder },
                  h('input', {
                    required: true,
                    placeholder: 'Your Full Name',
                    value: cust.name,
                    onChange: (e) => setCust(Object.assign({}, cust, { name: e.target.value })),
                  }),
                  h('input', {
                    required: true,
                    placeholder: 'Mobile / WhatsApp Number',
                    value: cust.phone,
                    onChange: (e) => setCust(Object.assign({}, cust, { phone: e.target.value })),
                  }),
                  h('input', {
                    placeholder: 'City (e.g., Coimbatore)',
                    value: cust.city,
                    onChange: (e) => setCust(Object.assign({}, cust, { city: e.target.value })),
                  }),
                  h(
                    'div',
                    { style: { display: 'flex', gap: '8px' } },
                    h('button', { type: 'submit', className: 'btn btn--primary btn--sm', style: { flex: 1 }, disabled: submitting }, submitting ? 'Saving...' : 'Place Order'),
                    h('button', { type: 'button', className: 'btn btn--outline btn--sm', onClick: () => setShowCheckoutForm(false) }, 'Cancel')
                  )
                )
              : h(
                  React.Fragment,
                  null,
                  h(
                    'a',
                    {
                      href: buildWhatsAppOrderUrl(),
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      className: 'btn btn--gold btn--full',
                    },
                    h(Icons.WhatsApp, { size: 17 }),
                    'Confirm Order on WhatsApp'
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'btn btn--outline btn--sm btn--full',
                      onClick: () => setShowCheckoutForm(true),
                    },
                    'Submit Order to Store'
                  )
                ),
            h('p', { className: 'cart-note' }, 'Every order includes F3 velvet pouch packaging & 6-month warranty.')
          )
      )
    );
  };
})();
