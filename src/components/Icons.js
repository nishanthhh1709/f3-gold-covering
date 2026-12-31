/* ==========================================================================
   F3 Jewelry Storefront — Crisp Luxury SVG Icons & Social Brand Marks
   ========================================================================== */
(function () {
  const h = React.createElement;

  const baseProps = (size, className) => ({
    width: size || 20,
    height: size || 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className || undefined,
    'aria-hidden': 'true',
  });

  window.F3Icons = {
    Search: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('circle', { cx: 11, cy: 11, r: 7.5 }),
        h('line', { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })
      ),

    Heart: ({ size, filled, className }) =>
      h('svg', Object.assign({}, baseProps(size, className), {
        fill: filled ? 'currentColor' : 'none',
      }),
        h('path', {
          d: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z',
        })
      ),

    Bag: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('path', { d: 'M6 7h12l1 13H5L6 7z' }),
        h('path', { d: 'M9 7a3 3 0 0 1 6 0' })
      ),

    Menu: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('line', { x1: 3, y1: 6, x2: 21, y2: 6 }),
        h('line', { x1: 3, y1: 12, x2: 21, y2: 12 }),
        h('line', { x1: 3, y1: 18, x2: 21, y2: 18 })
      ),

    Close: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('line', { x1: 18, y1: 6, x2: 6, y2: 18 }),
        h('line', { x1: 6, y1: 6, x2: 18, y2: 18 })
      ),

    Plus: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('line', { x1: 12, y1: 5, x2: 12, y2: 19 }),
        h('line', { x1: 5, y1: 12, x2: 19, y2: 12 })
      ),

    Minus: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('line', { x1: 5, y1: 12, x2: 19, y2: 12 })
      ),

    Trash: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('polyline', { points: '3 6 5 6 21 6' }),
        h('path', { d: 'M19 6l-1 14H6L5 6' }),
        h('path', { d: 'M10 11v6M14 11v6' }),
        h('path', { d: 'M9 6V4h6v2' })
      ),

    ArrowRight: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('line', { x1: 5, y1: 12, x2: 19, y2: 12 }),
        h('polyline', { points: '13 6 19 12 13 18' })
      ),

    Phone: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('path', {
          d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
        })
      ),

    MessagePhone: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('path', { d: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' }),
        h('path', { d: 'M9.8 8.6a.6.6 0 0 1 .7-.1l1.1.7a.6.6 0 0 1 .2.8l-.5.8a6 6 0 0 0 2.1 2.1l.8-.5a.6.6 0 0 1 .8.2l.7 1.1a.6.6 0 0 1-.1.7l-.7.7c-.8.7-2.2.5-3.9-.8s-2.9-2.8-2.8-4c0-.5.2-1 .6-1.4z' })
      ),

    MapPin: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }),
        h('circle', { cx: 12, cy: 10, r: 3 })
      ),

    Clock: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('circle', { cx: 12, cy: 12, r: 9 }),
        h('polyline', { points: '12 7 12 12 15.5 14' })
      ),

    Gem: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('polygon', { points: '6 3 18 3 22 9 12 21 2 9 6 3' }),
        h('polyline', { points: '2 9 12 12 22 9' }),
        h('polyline', { points: '12 21 8.5 9 12 3 15.5 9 12 21' })
      ),

    Shield: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }),
        h('polyline', { points: '9 12 11 14 15 10' })
      ),

    Award: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('circle', { cx: 12, cy: 8.5, r: 5.5 }),
        h('path', { d: 'M8.5 13.2L7 22l5-2.8L17 22l-1.5-8.8' })
      ),

    ChevronDown: ({ size, className }) =>
      h('svg', baseProps(size || 18, className),
        h('polyline', { points: '6 9 12 15 18 9' })
      ),

    Lock: ({ size, className }) =>
      h('svg', baseProps(size || 18, className),
        h('rect', { x: 4, y: 11, width: 16, height: 10, rx: 2 }),
        h('path', { d: 'M8 11V7a4 4 0 0 1 8 0v4' })
      ),

    Sparkles: ({ size, className }) =>
      h('svg', baseProps(size || 18, className),
        h('path', { d: 'M12 3l1.6 4.8L18.5 9.5l-4.9 1.7L12 16l-1.6-4.8L5.5 9.5l4.9-1.7L12 3z' }),
        h('path', { d: 'M19 15l.7 2.1L22 18l-2.3.9L19 21l-.7-2.1L16 18l2.3-.9L19 15z' })
      ),

    Eye: ({ size, className }) =>
      h('svg', baseProps(size || 18, className),
        h('path', { d: 'M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z' }),
        h('circle', { cx: 12, cy: 12, r: 3 })
      ),

    Logout: ({ size, className }) =>
      h('svg', baseProps(size || 18, className),
        h('path', { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' }),
        h('polyline', { points: '16 17 21 12 16 7' }),
        h('line', { x1: 21, y1: 12, x2: 9, y2: 12 })
      ),

    Truck: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('rect', { x: 1, y: 5, width: 14, height: 11, rx: 1 }),
        h('polygon', { points: '15 8 20 8 23 12 23 16 15 16 15 8' }),
        h('circle', { cx: 5.5, cy: 18, r: 2 }),
        h('circle', { cx: 18.5, cy: 18, r: 2 })
      ),

    Check: ({ size, className }) =>
      h('svg', baseProps(size, className),
        h('polyline', { points: '20 6 9 17 4 12' })
      ),

    Star: ({ size, filled, className }) =>
      h('svg', Object.assign({}, baseProps(size || 15, className), {
        fill: filled === false ? 'none' : 'currentColor',
        strokeWidth: 1.4,
      }),
        h('polygon', { points: '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' })
      ),

    Instagram: ({ size, className }) =>
      h('svg', baseProps(size || 18, className),
        h('rect', { x: 2.5, y: 2.5, width: 19, height: 19, rx: 5 }),
        h('circle', { cx: 12, cy: 12, r: 4 }),
        h('circle', { cx: 17.5, cy: 6.5, r: 1, fill: 'currentColor', stroke: 'none' })
      ),

    Facebook: ({ size, className }) =>
      h('svg', Object.assign({}, baseProps(size || 18, className), { fill: 'currentColor', stroke: 'none' }),
        h('path', {
          d: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z',
        })
      ),

    WhatsApp: ({ size, className }) =>
      h('svg', Object.assign({}, baseProps(size || 18, className), { fill: 'currentColor', stroke: 'none' }),
        h('path', {
          d: 'M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.41zm-8.46 18.35h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.87 9.87 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.87-9.94 9.87zm5.44-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z',
        })
      ),
  };
})();
