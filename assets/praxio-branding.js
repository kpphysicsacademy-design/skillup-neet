/* Presentation only: normalize brand text generated dynamically by legacy
 * UI renderers. Do not modify links, application state, identifiers,
 * lesson content or user-authored input. */
(() => {
  'use strict';
  const selector = 'title,.brand,.su-brand-name,[class$="-brand"],[class*="-brand "],[class*="brand-name"],[id$="-brand"],nav[aria-label]';
  const excluded = 'script,style,pre,code,textarea,[contenteditable],#praxio-transition';
  const attrs = ['alt','title','aria-label','aria-description','placeholder'];
  const logos = {
    'skillup-logo-exact.webp':'/assets/praxio-mark.webp',
    'skillup-logo.png':'/assets/praxio-mark-512.png',
    'skillup-logo.svg':'/assets/praxio-mark.svg',
    'skillup-pwa-192.svg':'/assets/praxio-mark.svg',
    'skillup-pwa-512.svg':'/assets/praxio-mark.svg',
    'skillup-pwa-192.png':'/assets/praxio-mark-192.png',
    'skillup-pwa-512.png':'/assets/praxio-mark-512.png'
  };
  function logo(element) {
    const attr = element.matches('img[src]') ? 'src' : element.matches('link[href]') ? 'href' : null;
    if (!attr) return;
    try {
      const url = new URL(element.getAttribute(attr), location.href);
      if (url.origin !== location.origin) return;
      const next = logos[url.pathname.split('/').pop()];
      if (next) element.setAttribute(attr, next);
    } catch (_) {}
  }
  const rename = value => value.replace(/(^|[^\w./@-])skillup(?![\w@/-]|\.[\w])/gi, '$1Praxio');
  const eligible = node => node && node.closest(selector) && !node.closest(excluded);

  function text(node) {
    if (!eligible(node.parentElement)) return;
    const next = rename(node.nodeValue);
    if (next !== node.nodeValue) node.nodeValue = next;
  }
  function attributes(element) {
    if (!eligible(element)) return;
    for (const name of attrs) {
      if (!element.hasAttribute(name)) continue;
      const value = element.getAttribute(name);
      const next = rename(value);
      if (next !== value) element.setAttribute(name, next);
    }
  }
  function scan(root) {
    if (root.nodeType === Node.TEXT_NODE) return text(root);
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE) logo(root);
    if (root.querySelectorAll) for (const element of root.querySelectorAll('img[src],link[href]')) logo(element);
    const regions = [];
    if (root.nodeType === Node.ELEMENT_NODE && eligible(root)) regions.push(root);
    else if (root.querySelectorAll) regions.push(...root.querySelectorAll(selector));
    for (const region of regions) {
      if (!eligible(region)) continue;
      attributes(region);
      for (const element of region.querySelectorAll('[alt],[title],[aria-label],[aria-description],[placeholder]')) attributes(element);
      const walker = document.createTreeWalker(region, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) text(walker.currentNode);
    }
  }
  scan(document);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'characterData') text(record.target);
      else if (record.type === 'attributes') {
        if (record.attributeName === 'src' || record.attributeName === 'href') logo(record.target);
        else attributes(record.target);
      }
      else for (const node of record.addedNodes) scan(node);
    }
  });
  observer.observe(document.documentElement, {
    subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:[...attrs,'src','href']
  });
})();
