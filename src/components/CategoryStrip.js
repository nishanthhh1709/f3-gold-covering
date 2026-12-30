/* ==========================================================================
   Component 3: Category Strip (4 Circular/Rounded Cards with Zoom-on-Hover)
   ========================================================================== */
(function () {
  const h = React.createElement;
  const Icons = window.F3Icons;

  window.F3CategoryStrip = function CategoryStrip({ categories, activeCategory, onSelectCategory }) {
    const handleClick = (categoryId) => {
      onSelectCategory(categoryId);
      const grid = document.getElementById('collections');
      if (grid) {
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    return h(
      'section',
      { id: 'categories', className: 'section', 'aria-label': 'Shop by category' },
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
            'Explore four signature pillars of F3 fine Gold Covering craftsmanship, designed for bridal grandiosity and effortless daily grace.'
          )
        ),
        h(
          'div',
          { className: 'category-grid' },
          categories.map((cat) =>
            h(
              'button',
              {
                key: cat.id,
                type: 'button',
                className:
                  'category-card' + (activeCategory === cat.id ? ' category-card--active' : ''),
                onClick: () => handleClick(cat.id),
                'aria-label': `Filter products by ${cat.name}`,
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
