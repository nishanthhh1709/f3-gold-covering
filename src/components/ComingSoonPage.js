/* ==========================================================================
   Coming Soon / Website Launching Soon Page
   - Launch Date/Time edited easily inside src/data/launchConfig.js
   - Timezone: Asia/Kolkata / Asia/Delhi (IST, UTC+05:30)
   - Live 1-second countdown (Days, Hours, Minutes, Seconds)
   - Automatically transitions to the main storefront when countdown reaches 0
   ========================================================================== */
(function () {
  const h = React.createElement;
  const { useState, useEffect } = React;
  const Icons = window.F3Icons;

  function calcRemaining(targetMs) {
    const diff = Math.max(0, targetMs - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { diff, days, hours, minutes, seconds };
  }

  const pad2 = (n) => String(n).padStart(2, '0');

  window.F3ComingSoonPage = function ComingSoonPage({
    brand,
    contact,
    launchConfig,
    apiBaseUrl,
    onLaunchComplete,
  }) {
    const targetMs = new Date(launchConfig.launchDateISO).getTime();
    const [timeLeft, setTimeLeft] = useState(() => calcRemaining(targetMs));
    const [notifyValue, setNotifyValue] = useState('');
    const [notifyState, setNotifyState] = useState({ status: 'idle', message: '' });

    useEffect(() => {
      const tick = () => {
        const next = calcRemaining(targetMs);
        setTimeLeft(next);
        if (next.diff <= 0) {
          onLaunchComplete();
        }
      };
      tick();
      const id = setInterval(tick, 1000);
      return () => clearInterval(id);
    }, [targetMs, onLaunchComplete]);

    const handleNotifySubmit = async (e) => {
      e.preventDefault();
      const val = notifyValue.trim();
      if (val.length < 5) {
        setNotifyState({ status: 'error', message: 'Please enter a valid WhatsApp number or email.' });
        return;
      }
      setNotifyState({ status: 'loading', message: 'Saving your reminder...' });
      try {
        if (window.F3Supabase && window.F3Supabase.isConfigured()) {
          const result = await window.F3Supabase.addSubscriber(val);
          setNotifyValue('');
          setNotifyState({
            status: 'success',
            message: result.alreadyExists
              ? 'You are already on our VIP launch list — see you on 04/01/2027!'
              : 'Saved! We will notify you the moment F3 Gold Covering launches.',
          });
          return;
        }
        const endpoint = (apiBaseUrl || '') + '/api/subscribers';
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contact: val }),
        });
        if (!res.ok) throw new Error('Backend unavailable');
        setNotifyValue('');
        setNotifyState({ status: 'success', message: 'Thank you! We will notify you the moment F3 launches.' });
      } catch (err) {
        setNotifyState({ status: 'error', message: 'Could not save right now. Please try again or DM us on WhatsApp.' });
      }
    };

    const units = [
      { label: 'Days', value: pad2(timeLeft.days) },
      { label: 'Hours', value: pad2(timeLeft.hours) },
      { label: 'Minutes', value: pad2(timeLeft.minutes) },
      { label: 'Seconds', value: pad2(timeLeft.seconds) },
    ];

    return h(
      'div',
      { className: 'launch-page', role: 'main', 'aria-label': 'F3 Gold Covering launching soon' },
      // Background Velvet Jewelry Image + Luxury Gradient Veil + Ambient Sparkles
      h('img', {
        src: './assets/coming-soon-bg.jpg',
        alt: '',
        className: 'launch-page__bg',
        'aria-hidden': 'true',
      }),
      h('div', { className: 'launch-page__overlay', 'aria-hidden': 'true' }),
      h(
        'div',
        { className: 'launch-page__sparkles', 'aria-hidden': 'true' },
        [1, 2, 3, 4, 5, 6].map((n) => h('span', { key: n, className: `launch-sparkle launch-sparkle--${n}` }))
      ),

      h(
        'div',
        { className: 'launch-page__inner' },
        // Top Brand Identity: Circular Logo + Shining Gold "F3 Gold Covering"
        h(
          'header',
          { className: 'launch-page__brand' },
          h(
            'div',
            { className: 'launch-page__logo-ring' },
            h('img', {
              src: brand.logo,
              alt: 'F3 Gold Covering logo',
              className: 'launch-page__logo',
            })
          ),
          h(
            'div',
            { className: 'launch-page__brand-name gold-shine-text gold-shine-text--light' },
            brand.name
          ),
          h('div', { className: 'launch-page__brand-sub' }, 'Coimbatore • Fine Gold Covering Jewelry')
        ),

        // Center Launch Card
        h(
          'div',
          { className: 'launch-card' },
          h(
            'div',
            { className: 'launch-card__pill' },
            h(Icons.Sparkles, { size: 14 }),
            h('span', null, 'Official Website Launch')
          ),

          h('h1', { className: 'launch-card__title' }, launchConfig.headline),

          h('p', { className: 'launch-card__desc' }, launchConfig.subheadline),

          // Official Date & Time Strip (Asia/Delhi IST)
          h(
            'div',
            { className: 'launch-schedule' },
            h(
              'div',
              { className: 'launch-schedule__item' },
              h('span', { className: 'launch-schedule__label' }, 'DATE'),
              h('span', { className: 'launch-schedule__value' }, launchConfig.displayDate)
            ),
            h('span', { className: 'launch-schedule__sep', 'aria-hidden': 'true' }),
            h(
              'div',
              { className: 'launch-schedule__item' },
              h('span', { className: 'launch-schedule__label' }, 'TIMING'),
              h('span', { className: 'launch-schedule__value' }, launchConfig.displayTime)
            ),
            h('span', { className: 'launch-schedule__sep', 'aria-hidden': 'true' }),
            h(
              'div',
              { className: 'launch-schedule__item' },
              h('span', { className: 'launch-schedule__label' }, 'TIMEZONE'),
              h('span', { className: 'launch-schedule__value' }, launchConfig.timezoneLabel || 'Asia/Delhi (IST)')
            )
          ),

          // Live Countdown Timer
          h(
            'div',
            { className: 'countdown-grid', role: 'timer', 'aria-live': 'off', 'aria-label': 'Countdown to F3 Gold Covering launch' },
            units.map((u) =>
              h(
                'div',
                { className: 'countdown-box', key: u.label },
                h('div', { className: 'countdown-box__num', key: u.value }, u.value),
                h('div', { className: 'countdown-box__label' }, u.label)
              )
            )
          ),

          // Notify Me Early Access Form
          h(
            'form',
            { className: 'launch-notify', onSubmit: handleNotifySubmit },
            h('input', {
              type: 'text',
              className: 'launch-notify__input',
              placeholder: 'Enter WhatsApp number or email for launch alert',
              value: notifyValue,
              onChange: (e) => setNotifyValue(e.target.value),
              'aria-label': 'WhatsApp number or email for launch alert',
            }),
            h(
              'button',
              { type: 'submit', className: 'btn btn--gold', disabled: notifyState.status === 'loading' },
              notifyState.status === 'loading' ? 'Saving...' : 'Notify Me'
            )
          ),
          notifyState.message &&
            h(
              'p',
              {
                className:
                  'launch-notify__msg' +
                  (notifyState.status === 'error' ? ' launch-notify__msg--err' : ' launch-notify__msg--ok'),
                role: 'status',
              },
              notifyState.message
            )
        ),

        // Footer Social Links & Store Address
        h(
          'footer',
          { className: 'launch-page__foot' },
          h(
            'div',
            { className: 'launch-socials' },
            h(
              'a',
              {
                href: contact.instagramUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'launch-social-btn',
                'aria-label': 'Instagram f3goldcovering',
              },
              h(Icons.Instagram, { size: 17 }),
              h('span', null, contact.instagramHandle)
            ),
            h(
              'a',
              {
                href: contact.facebookUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'launch-social-btn',
                'aria-label': 'Facebook Fthree Covering',
              },
              h(Icons.Facebook, { size: 17 }),
              h('span', null, contact.facebookName)
            ),
            h(
              'a',
              {
                href: contact.whatsappUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'launch-social-btn launch-social-btn--wa',
                'aria-label': 'WhatsApp F3 Gold Covering',
              },
              h(Icons.WhatsApp, { size: 17 }),
              h('span', null, contact.primaryPhone)
            )
          ),
          h(
            'p',
            { className: 'launch-page__addr' },
            `${contact.addressLine1} ${contact.addressLine2}, ${contact.cityPin} • Open 9:30 AM – 8:30 PM`
          )
        )
      )
    );
  };
})();
