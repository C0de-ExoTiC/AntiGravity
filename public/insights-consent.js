/* Optional first-party consent gate for CXZ Insights. */
(() => {
  'use strict';
  const ownScript = document.currentScript;
  if (!ownScript) return;
  const collector = 'https://cxz-tools.cxz-it-solutions.workers.dev';
  const key = 'cxz-insights-consent-v1';
  const ttl = 180 * 24 * 60 * 60 * 1000;
  const mount = document.querySelector('[data-cxz-insights-settings]');
  if (!mount) return;
  let config;
  let decision;
  let lastPath;
  let navigation = 0;
  let sentFor;

  function saveConsent(value) {
    decision = value;
    try { localStorage.setItem(key, JSON.stringify({ value, expires: Date.now() + ttl })); }
    catch { /* The preference still applies to this page if storage is unavailable. */ }
  }

  function loadConsent() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      if (saved?.expires > Date.now() && ['allow', 'decline'].includes(saved.value)) decision = saved.value;
    } catch { /* Start without consent. */ }
  }

  function track() {
    const path = location.pathname;
    if (path !== lastPath) { lastPath = path; navigation++; }
    if (sentFor === navigation) return;
    if (decision !== 'allow' || !config || navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true ||
        !Object.hasOwn(config.pages, path)) return;
    const page = config.pages[path];
    const script = document.createElement('script');
    script.async = true;
    script.src = collector + '/insights.js';
    script.referrerPolicy = 'no-referrer';
    if (ownScript.nonce) script.nonce = ownScript.nonce;
    script.dataset.site = config.site;
    script.dataset.page = page;
    script.dataset.paths = page;
    // A revoked decision or route change may occur before the script executes.
    const currentNavigation = navigation;
    script.cxzCanTrack = () => {
      if (decision !== 'allow' || location.pathname !== path ||
          navigation !== currentNavigation || sentFor === currentNavigation) return false;
      sentFor = currentNavigation;
      return true;
    };
    script.addEventListener('load', () => script.remove(), { once: true });
    script.addEventListener('error', () => script.remove(), { once: true });
    document.head.append(script);
  }

  function element(tag, label, className) {
    const node = document.createElement(tag);
    node.textContent = label;
    if (className) node.className = className;
    if (tag === 'button') node.type = 'button';
    return node;
  }

  const banner = element('aside', '', 'cxz-insights-banner');
  banner.id = 'cxz-insights-cookie-banner';
  banner.setAttribute('aria-labelledby', 'cxz-insights-banner-title');
  const brands = element('div', '', 'cxz-insights-brands');
  const parentLogo = document.createElement('img');
  parentLogo.src = new URL('cxz-it-consent-mark.png', ownScript.src).href;
  parentLogo.alt = 'CXZ-IT Solutions';
  parentLogo.width = 52;
  parentLogo.height = 54;
  const product = element('span', '', 'cxz-insights-product');
  const chart = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  chart.setAttribute('viewBox', '0 0 24 24');
  chart.setAttribute('aria-hidden', 'true');
  const line = document.createElementNS(chart.namespaceURI, 'path');
  line.setAttribute('d', 'M3 3v16a2 2 0 0 0 2 2h16 M18 17V9 M13 17V5 M8 17v-3');
  chart.append(line);
  product.append(chart, element('span', 'CXZ Insights'));
  brands.append(parentLogo, product);

  const heading = element('h2', 'Cookies & Datenschutz');
  heading.id = 'cxz-insights-banner-title';
  heading.tabIndex = -1;
  const explanation = element('p', 'Notwendige Funktionen und das Speichern deiner Auswahl sind immer aktiv. Mit deiner Zustimmung zählt CXZ Insights Aufrufe ausgewählter Seiten.');
  const status = element('p', '', 'cxz-insights-status');
  status.setAttribute('role', 'status');
  const privacy = element('a', 'Datenschutzerklärung');
  privacy.href = mount.dataset.cxzInsightsPrivacy || '/datenschutz.html';
  const close = element('button', 'Schließen', 'cxz-insights-close');
  const footer = element('button', 'Datenschutz-Einstellungen');
  footer.setAttribute('aria-controls', banner.id);
  const actions = element('div', '', 'cxz-insights-actions');
  const decline = element('button', 'Nur notwendige');
  const allow = element('button', 'Alle erlauben');
  const links = element('div', '', 'cxz-insights-links');
  actions.append(decline, allow);
  links.append(privacy, close);
  banner.append(brands, heading, explanation, status, actions, links);

  let openedFromFooter = false;
  function renderConsent() {
    banner.hidden = !openedFromFooter && decision !== undefined;
    footer.setAttribute('aria-expanded', String(!banner.hidden));
    close.hidden = !openedFromFooter;
    status.hidden = !openedFromFooter;
    status.textContent = decision === 'allow' ? 'Optionale Statistik ist erlaubt.' : 'Optionale Statistik ist aus.';
  }

  function dismissSettings() {
    openedFromFooter = false;
    renderConsent();
    footer.focus({ preventScroll: true });
  }

  function choose(value) {
    const restoreFocus = openedFromFooter;
    saveConsent(value);
    openedFromFooter = false;
    renderConsent();
    if (restoreFocus) footer.focus({ preventScroll: true });
    if (value === 'allow') track();
  }

  footer.addEventListener('click', () => {
    openedFromFooter = true;
    renderConsent();
    heading.focus({ preventScroll: true });
  });
  close.addEventListener('click', dismissSettings);
  banner.addEventListener('keydown', event => {
    if (event.key === 'Escape' && openedFromFooter) dismissSettings();
  });
  decline.addEventListener('click', () => choose('decline'));
  allow.addEventListener('click', () => choose('allow'));
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    decision = undefined;
    loadConsent();
    renderConsent();
  });
  loadConsent();
  renderConsent();
  document.body.prepend(banner);
  mount.replaceChildren(footer);
  window.addEventListener('cxz-insights:navigation', track);

  fetch('/.well-known/cxz-insights.json', { cache: 'no-store', credentials: 'same-origin' })
    .then(response => response.ok ? response.json() : null)
    .then(settings => {
      if (!settings || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(settings.site) ||
          !settings.origins?.includes(location.hostname) || !settings.pages) return;
      config = settings;
      track();
    })
    .catch(() => { /* Missing tracking configuration leaves statistics off. */ });
})();
