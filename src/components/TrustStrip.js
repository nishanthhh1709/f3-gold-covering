/* ==========================================================================
   Component 5: Trust & Craftsmanship Strip (3-Column Highlight Strip)
   ========================================================================== */
(function () {
  const h = React.createElement;
  const Icons = window.F3Icons;

  const iconMap = {
    gem: Icons.Gem,
    shield: Icons.Shield,
    award: Icons.Award,
  };

  window.F3TrustStrip = function TrustStrip({ items }) {
    return h(
      'section',
      { className: 'trust-strip', 'aria-label': 'Trust and craftsmanship highlights' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'trust-grid' },
          items.map((item) => {
            const IconComp = iconMap[item.icon] || Icons.Gem;
            return h(
              'div',
              { className: 'trust-item', key: item.id },
              h('div', { className: 'trust-item__icon' }, h(IconComp, { size: 26 })),
              h('h3', { className: 'trust-item__title' }, item.title),
              h('p', { className: 'trust-item__desc' }, item.description)
            );
          })
        )
      )
    );
  };
})();
