/* Rooted Journeys — one opt-in Google tag for GA4 and Google Ads. */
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
  let revoked = false;
  let active = false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  function tag() {
    // Analytics errors must never cancel or delay a call or WhatsApp handoff.
    try { window.gtag.apply(window, arguments); } catch (_) {}
  }
  function allowed() {
    try { return !revoked && localStorage.getItem('rj_analytics') === 'yes'; }
    catch (_) { return false; }
  }

  // The existing choice covers analytics. It is not an advertising opt-in.
  function consent(analytics) {
    return {
      analytics_storage: analytics,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    };
  }

  function start() {
    if (active || !allowed()) return;
    active = true;
    window['ga-disable-' + ga] = false;
    if (window.rjAnalyticsStarted) {
      tag('consent', 'update', consent('granted'));
      return;
    }
    window.rjAnalyticsStarted = true;
    tag('consent', 'default', consent('granted'));
    tag('js', new Date());
    const gaConfig = {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname
    };
    if (options.enhanced === 'off') gaConfig.enhanced_measurement = false;
    tag('config', ga, gaConfig);
    tag('config', ads, {
      send_page_view: false,
      allow_ad_personalization_signals: false
    });
    if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ga;
      document.head.appendChild(script);
    }
  }
  function stop() {
    revoked = true;
    window['ga-disable-' + ga] = true;
    if (active) tag('consent', 'update', consent('denied'));
    active = false;
  }
  function resume() {
    revoked = false;
    if (allowed()) start();
    else if (active) stop();
  }
  window.rjStartAnalytics = resume;
  window.rjStopAnalytics = stop;
  window.addEventListener('storage', e => {
    if (e.key === 'rj_analytics' || e.key === null) resume();
  });
  window.addEventListener('pageshow', e => { if (e.persisted) resume(); });

  function gaEvent(name, origin) {
    tag('event', name, {send_to: ga, contact_source: origin, transport_type: 'beacon'});
  }
  function contact(control, channel, origin, previousEvent) {
    if (!control || !active || !allowed()) return;
    // One dispatch per action, including double taps on an icon and its label.
    const now = performance.now();
    if (lastClick.has(control) && now - lastClick.get(control) < 1000) return;
    lastClick.set(control, now);
    // A unique, non-personal ID lets Ads deduplicate retries of this click.
    let id;
    try { id = window.crypto.randomUUID(); } catch (_) {
      id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    }
    tag('event', 'conversion', {
      send_to: target,
      transaction_id: id,
      transport_type: 'beacon'
    });
    gaEvent(channel, origin);
    if (previousEvent) gaEvent(previousEvent, origin);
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
    if (!el || !active || !allowed()) return;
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
    } else if (el.protocol === 'mailto:' && options.email === 'on') {
      gaEvent('email_click', source);
    }
  }
  document.addEventListener('click', onContactClick, {capture: true, passive: true});
  document.addEventListener('auxclick', onContactClick, {capture: true, passive: true});
  start();
})();
