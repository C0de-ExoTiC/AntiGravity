/* Optional first-party consent gate for CXZ Insights. */
(() => {
  'use strict';
  const ownScript = document.currentScript;
  if (!ownScript) return;
  const collector = 'https://cxz-tools.cxz-it-solutions.workers.dev';
  const key = 'cxz-insights-consent-v1';
  const ttl = 180 * 24 * 60 * 60 * 1000;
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

  function setup(config) {
    if (!config || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(config.site) ||
        !config.origins?.includes(location.hostname) || !config.pages) return;
    const mount = document.querySelector('[data-cxz-insights-settings]');
    if (!mount) return;

    function track() {
      const path = location.pathname;
      if (path !== lastPath) { lastPath = path; navigation++; }
      if (sentFor === navigation) return;
      if (decision !== 'allow' || navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true ||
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

    loadConsent();
    const settings = document.createElement('details');
    const title = document.createElement('summary');
    title.textContent = 'Datenschutz-Einstellungen';
    const desc = document.createElement('p');
    desc.textContent = 'Mit deiner Zustimmung zählt CXZ Insights Aufrufe ausgewählter Seiten. Du kannst deine Entscheidung hier jederzeit ändern.';
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    const buttons = document.createElement('div');
    buttons.className = 'cxz-insights-actions';
    const decline = document.createElement('button');
    decline.type = 'button';
    decline.textContent = 'Ohne Statistik';
    const allow = document.createElement('button');
    allow.type = 'button';
    allow.textContent = 'Statistik erlauben';
    const updateStatus = () => {
      status.textContent = decision === 'allow' ? 'Optionale Statistik ist erlaubt.' : 'Optionale Statistik ist aus.';
      allow.setAttribute('aria-pressed', String(decision === 'allow'));
      decline.setAttribute('aria-pressed', String(decision === 'decline'));
    };
    decline.addEventListener('click', () => { saveConsent('decline'); updateStatus(); });
    allow.addEventListener('click', () => {
      if (decision === 'allow') return;
      saveConsent('allow'); updateStatus(); track();
    });
    window.addEventListener('storage', event => {
      if (event.key !== key && event.key !== null) return;
      decision = undefined; loadConsent(); updateStatus();
    });
    buttons.append(decline, allow);
    settings.append(title, desc, status, buttons);
    mount.replaceChildren(settings);
    updateStatus();
    window.addEventListener('cxz-insights:navigation', track);
    track();
  }

  fetch('/.well-known/cxz-insights.json', { cache: 'no-store', credentials: 'omit' })
    .then(response => response.ok ? response.json() : null)
    .then(setup)
    .catch(() => { /* An unconfigured website leaves optional analytics off. */ });
})();
