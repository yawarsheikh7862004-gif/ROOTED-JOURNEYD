/* Rooted Journeys — Advanced Consent Mode v2 for GA4 and Google Ads. */
(() => {
  'use strict';
  if (window.rjMeasurementInstalled) return;
  window.rjMeasurementInstalled = true;

  const ga = 'G-JB68TYJCW5';
  const ads = 'AW-18589522614';
  const target = ads + '/zSCICJ_37M0dELa1lqBF';
  const options = document.currentScript.dataset;
  const source = options.source;
  const lastClick = new WeakMap();
  const preference = 'rj_consent_v2';
  const legacy = 'rj_analytics';
  const none = {analytics: false, advertising: false};
  let choice = none;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  function tag() {
    // Analytics errors must never cancel or delay a call or WhatsApp handoff.
    try { window.gtag.apply(window, arguments); } catch (_) {}
  }

  function signals({analytics, advertising}) {
    return {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: advertising ? 'granted' : 'denied',
      ad_user_data: advertising ? 'granted' : 'denied',
      ad_personalization: 'denied'
    };
  }
  // Always precedes the loader, saved choices and both destination configs.
  tag('consent', 'default', signals(none));

  function readChoice() {
    try {
      const raw = localStorage.getItem(preference);
      if (raw === null) {
        // Require fresh consent for new purposes; do not migrate legacy grants.
        return none;
      }
      const saved = JSON.parse(raw);
      if (typeof saved?.analytics === 'boolean' && typeof saved.advertising === 'boolean') {
        return {analytics: saved.analytics, advertising: saved.advertising, saved: true};
      }
    } catch (_) {}
    return none;
  }

  function clearCookies(pattern) {
    // Restrict cleanup to this site's first-party measurement cookies.
    try {
      for (const pair of document.cookie.split(';')) {
        const name = pair.trim().split('=')[0];
        if (!pattern.test(name)) continue;
        const expire = name + '=; Max-Age=0; Path=/';
        document.cookie = expire;
        document.cookie = expire + '; Domain=' + location.hostname.replace(/^www\./, '');
      }
    } catch (_) {}
  }

  // Advanced Consent Mode. The Google tag enforces denied storage, including
  // for cookieless measurement. Only an explicit choice can change the defaults.
  tag('set', 'ads_data_redaction', true);
  tag('set', 'url_passthrough', false);
  tag('set', 'allow_google_signals', false);
  tag('set', 'user_data', {});

  function apply(next) {
    const old = choice;
    choice = next;
    if (next.saved || next.analytics !== old.analytics || next.advertising !== old.advertising) {
      tag('consent', 'update', signals(next));
    }
    if (old.analytics && !next.analytics) clearCookies(/^_ga(?:_JB68TYJCW5)?$/);
    if (old.advertising && !next.advertising) {
      clearCookies(/^_gcl_[a-zA-Z0-9_]+$/);
      try { localStorage.removeItem('_gcl_ls'); } catch (_) {}
    }
  }

  // Restore preferences synchronously before either destination starts. Never
  // include query strings, fragments, form values or link targets in events.
  apply(readChoice());
  let referrer = '';
  try { referrer = new URL(document.referrer).origin; } catch (_) {}
  const page = {
    page_location: location.origin + location.pathname,
    page_referrer: referrer,
    allow_ad_personalization_signals: false,
    allow_enhanced_conversions: false
  };
  // Apply to the shared tag as well as each destination to strip URL parameters.
  tag('set', page);
  tag('js', new Date());
  const gaConfig = {...page, allow_google_signals: false};
  if (options.enhanced === 'off') gaConfig.enhanced_measurement = false;
  tag('config', ga, gaConfig);
  tag('config', ads, {...page, send_page_view: false});
  if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'origin';
    // Bootstrap the Ads destination directly; GA4 remains configured on the same tag.
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ads;
    document.head.appendChild(script);
  }

  const notice = document.getElementById('rjAnalyticsNotice');
  const settings = document.getElementById('rjSettings');
  const manage = document.getElementById('rjManagePrivacy');
  notice.innerHTML = `
    <strong id="rjPrivacyTitle">Optional cookies</strong> · <a href="privacy-policy.html">Privacy policy</a>
    <label><input type="checkbox" id="rjAnalyticsChoice" autocomplete="off">
      <span><strong>Analytics</strong>Allow Google Analytics cookies for visits and enquiry clicks.</span>
    </label>
    <label><input type="checkbox" id="rjAdsChoice" autocomplete="off">
      <span><strong>Advertising measurement</strong>Allow Google Ads cookies and ad click data to measure phone and WhatsApp clicks. No personalised ads.</span>
    </label>
    <p>Google receives limited cookieless signals even if you reject both options.</p>
    <div class="rj-actions">
      <button id="rjAccept" type="button">Save choices</button>
      <button id="rjDecline" type="button">Reject all</button>
    </div>
    <p id="rjStorageError" role="status" hidden>We couldn’t save your choices. Optional cookies are off on this page.</p>`;
  const analyticsBox = document.getElementById('rjAnalyticsChoice');
  const adsBox = document.getElementById('rjAdsChoice');
  const decline = document.getElementById('rjDecline');
  const error = document.getElementById('rjStorageError');
  let opener;

  function show(open) {
    analyticsBox.checked = choice.analytics;
    adsBox.checked = choice.advertising;
    decline.textContent = choice.analytics || choice.advertising ? 'Withdraw all' : 'Reject all';
    notice.hidden = !open;
    for (const button of [settings, manage]) {
      if (button) button.setAttribute('aria-expanded', String(open));
    }
  }
  function edit(event) {
    opener = event.currentTarget;
    show(true);
    // On small home screens the banner sits just below the booking form.
    if (notice.closest('#booking-form')) notice.scrollIntoView({block:'center', behavior:'instant'});
    analyticsBox.focus({preventScroll:true});
  }
  function save(analytics, advertising) {
    const next = {analytics, advertising};
    try {
      localStorage.setItem(preference, JSON.stringify(next));
      try { localStorage.removeItem(legacy); } catch (_) {}
    } catch (_) {
      // Keep storage denied when the choice cannot be recorded.
      try { localStorage.removeItem(legacy); localStorage.removeItem(preference); } catch (_) {}
      apply(none);
      error.hidden = false;
      show(analytics || advertising);
      return;
    }
    apply({...next, saved:true});
    error.hidden = true;
    show(false);
    opener?.focus({preventScroll:true});
    opener = null;
  }
  function sync() {
    const stored = readChoice();
    if (stored.analytics !== choice.analytics || stored.advertising !== choice.advertising) apply(stored);
    show(!stored.saved);
  }
  settings.hidden = false;
  settings.addEventListener('click', edit);
  manage?.addEventListener('click', edit);
  document.getElementById('rjAccept').addEventListener('click', () => save(analyticsBox.checked, adsBox.checked));
  decline.addEventListener('click', () => save(false, false));
  window.addEventListener('storage', e => {
    if (e.key === preference || e.key === legacy || e.key === null) sync();
  });
  window.addEventListener('pageshow', e => { if (e.persisted) sync(); });

  function gaEvent(name, origin) {
    tag('event', name, {send_to: ga, contact_source: origin, transport_type: 'beacon'});
  }
  function contact(control, channel, origin, previousEvent) {
    if (!control) return;
    // One dispatch per action, including double taps on an icon and its label.
    const now = performance.now();
    if (lastClick.has(control) && now - lastClick.get(control) < 1000) return;
    lastClick.set(control, now);
    // A one-use transaction ID also covers Google's own consent-update retries.
    let id;
    try { id = window.crypto.randomUUID(); } catch (_) {
      id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    }
    // Dispatch directly to the configured Google Ads destination. Keep the
    // request independent of GA4 event routing and avoid personal data.
    tag('event', 'conversion', {
      send_to: target,
      transaction_id: id,
      transport_type: 'beacon',
      allow_ad_personalization_signals: false,
      allow_enhanced_conversions: false
    });
    gaEvent(channel, origin);
    if (choice.analytics && previousEvent) gaEvent(previousEvent, origin);
  }

  // Only the three existing, validated form handlers call this before opening
  // WhatsApp. The trip wizard and invalid attempts never reach these calls.
  window.rjWhatsAppHandoff = function (event) {
    const form = event.currentTarget;
    if (event.type !== 'submit' || !form || form.matches(':invalid')) return;
    if ('submitter' in event && !event.submitter) return;
    if (form.id === 'safariBookingForm') {
      contact(form, 'whatsapp_click', 'safari_form', 'quote_form_handoff');
    } else if (form.id === 'contactInquiryForm') {
      contact(form, 'whatsapp_click', 'contact_form', 'contact_form_handoff');
    } else if (form.id === 'safariEnquiry') {
      contact(form, 'whatsapp_click', 'contact_form');
    }
  };

  function onContactClick(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const el = event.target.closest?.('a[href],button#zoneSelectBtn');
    if (!el) return;
    if (el.id === 'zoneSelectBtn') {
      if (event.type === 'click' && !el.disabled) contact(el, 'whatsapp_click', 'zone_selector');
      return;
    }
    if (el.protocol === 'tel:' && el.pathname) {
      contact(el, 'phone_click', source);
    } else if (el.protocol === 'whatsapp:' ||
        (['https:', 'http:'].includes(el.protocol) &&
         /^(?:wa\.me|(?:www\.|api\.|web\.)?whatsapp\.com)$/i.test(el.hostname))) {
      contact(el, 'whatsapp_click', el.id === 'calcWhatsAppBtn' ? 'calculator' : source);
    } else if (choice.analytics && el.protocol === 'mailto:' && options.email === 'on') {
      gaEvent('email_click', source);
    }
  }
  document.addEventListener('click', onContactClick, {capture: true, passive: true});
  document.addEventListener('auxclick', onContactClick, {capture: true, passive: true});
  show(!choice.saved);
})();
