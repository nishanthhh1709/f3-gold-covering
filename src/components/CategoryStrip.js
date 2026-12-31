/* ==========================================================================
   Component 3: Quick Category Strip (Rings & Necklace intentionally excluded)
   Shows: Earrings, Nose Ring, Bracelet, Bangles, Tikkas
   ========================================================================== */
(function () {
  const h = React.createElement;
  const Icons = window.F3Icons;

  window.F3CategoryStrip = function CategoryStrip({ categories, activeView, activeCategory, onSelectCategory }) {
    const handleClick = (cat) => {
      onSelectCategory(cat);
      const grid = document.getElementById('collections');
      if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return h(
      'section',
      { id: 'categories', className: 'section', 'aria-label': 'Explore jewelry categories' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-header' },
          h('span', { className: 'eyebrow' }, 'Curated Silhouettes'),
          h('h2', { className: 'section-title' }, 'Shop by Category'),
          h(
            'p',
            { className: 'section-subtitle' },
            'Discover our signature gold covering collections — or open the side Menu for New Arrivals and Necklaces.'
          )
        ),
        h(
          'div',
          { className: 'category-grid category-grid--5' },
          categories.map((cat) =>
            h(
              'button',
              {
                key: cat.id,
                type: 'button',
                className:
                  'category-card' +
                  (activeView === 'category' && activeCategory === cat.id ? ' category-card--active' : ''),
                onClick: () => handleClick(cat),
                'aria-label': `Browse ${cat.name}`,
              },
              h(
                'div',
                { className: 'category-card__media' },
                h('img', {
                  src: cat.image,
                  alt: cat.alt,
                  className: 'category-card__img',
                  loading: 'lazy',
                })
              ),
              h('h3', { className: 'category-card__title' }, cat.name),
              h('p', { className: 'category-card__meta' }, cat.countLabel),
              h(
                'span',
                { className: 'category-card__cta' },
                'Explore',
                h(Icons.ArrowRight, { size: 13 })
              )
            )
          )
        )
      )
    );
  };
})();
