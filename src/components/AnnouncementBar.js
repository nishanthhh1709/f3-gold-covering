/* ==========================================================================
   Component 1a: Announcement Bar
   ========================================================================== */
(function () {
  const h = React.createElement;

  window.F3AnnouncementBar = function AnnouncementBar({ text }) {
    const parts = (text || '').split('•').map((s) => s.trim());

    return h(
      'div',
      { className: 'announcement-bar', role: 'banner', 'aria-label': 'Store announcement' },
      h(
        'div',
        { className: 'announcement-bar__text' },
        parts.map((part, idx) =>
          h(
            React.Fragment,
            { key: idx },
            idx > 0 && h('span', { className: 'announcement-bar__dot', 'aria-hidden': 'true' }, '✦'),
            h('span', null, part)
          )
        )
      )
    );
  };
})();
