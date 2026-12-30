/* Unified Maths practice navigation. No quiz engine or score state is replaced. */
(() => {
  'use strict';
  const file = location.pathname.split('/').pop();
  if (!/^maths-.+-(?:quiz|practice)\.html$/i.test(file) && file !== 'maths-chord-properties-class9-quiz-archive.html') return;
  const root = document.documentElement;
  root.classList.add('su-maths-practice');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  function findTarget(href, mode) {
    try {
      const u = new URL(href, location.href);
      return u.origin === location.origin && /^\/maths-[^/]+\.html$/i.test(u.pathname) && u.pathname.endsWith('-' + mode + '.html') ? u.pathname : '';
    } catch (_) { return ''; }
  }
  function makeHeader() {
    let header = $('header');
    if (!header) {
      header = document.createElement('header');
      document.body.prepend(header);
    }
    header.classList.add('su-mp-header');
    let row = $('.nav', header) || header;
    row.classList.add('su-mp-header-row');
    let back = $('a[href*="maths-home.html"]', row);
    if (!back) {
      back = document.createElement('a');
      back.href = 'maths-home.html';
      row.prepend(back);
    }
    back.classList.add('back', 'su-mp-back');
    back.textContent = '←';
    back.setAttribute('aria-label', 'Back to Maths path');
    let brand = $('.brand', row);
    if (!brand) {
      brand = document.createElement('span');
      brand.className = 'brand';
      back.after(brand);
    }
    brand.replaceChildren(document.createTextNode('SkillUp '), Object.assign(document.createElement('span'), {textContent:'Maths'}));
    // Keep the original live XP/streak/hearts elements in their engine-owned positions.
    for (const pill of $$('.pill', row)) {
      if (pill.matches('#xp, #streak, #hearts, .xp, .streak, .heart') || $('#xp,#streak,#hearts', pill)) pill.classList.add('su-mp-stat');
    }
    if (row === header && $('.progress', row)) row.classList.add('su-mp-header-progress');
    const old = $('main.wrap > .top:first-child');
    if (old && !old.querySelector('#xp,#streak,#hearts')) old.classList.add('su-mp-old-heading');
  }
  function makeHero() {
    let hero = $('.hero, .page-hero, .intro');
    if (!hero) {
      hero = document.createElement('section');
      hero.className = 'hero';
      const h = document.createElement('h1');
      const intro = $('#intro h1');
      const clean = document.title.split(/\s*[|·–—]\s*/)[0].replace(/\s*[-:]\s*(?:Maths|SkillUp).*$/i,'').replace(/\s+(?:Quiz|Practice)\s*$/i,'').trim();
      h.textContent = intro?.textContent?.trim() || (clean && !/^(SkillUp|Maths)$/i.test(clean) ? clean : file.replace(/^maths-/, '').replace(/-(?:quiz|practice)\.html$/, '').split('-').map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(' '));
      hero.append(h);
      const main = $('main') || $('.wrap') || document.body;
      main.prepend(hero);
    }
    hero.classList.add('su-mp-hero');
    return hero;
  }
  async function modes(hero) {
    const integrated = $('#tabquiz') && $('#tablearn') && $('#tabsimulator');
    if (integrated) {
      const nav = $('#tabquiz').parentElement;
      nav.classList.add('su-mp-modes');
      nav.setAttribute('aria-label','Learning modes');
      for (const [id,label] of [['tabquiz','Quiz'],['tablearn','Learn'],['tabsimulator','Simulator']]) $('#'+id).textContent=label;
      return;
    }
    const links = $$('a[href]').filter(a => ['learn','simulator'].some(m => findTarget(a.href,m)));
    let route = {}, registryLoaded = false;
    try {
      const response = await fetch('/assets/maths-practice-routes.json?v=20261231-maths-study-v2');
      if (!response.ok) throw new Error('Route registry unavailable');
      route = (await response.json())[file] || {}; registryLoaded = true;
    } catch(e) { console.warn('Maths practice route registry:', e.message); }
    const nav = document.createElement('nav');
    nav.className = 'topic-actions su-mp-modes';
    nav.setAttribute('aria-label','Learning modes');
    for (const [mode,label] of [['learn','Learn'],['simulator','Simulator']]) {
      const href = route[mode];
      const verified = href && findTarget(href,mode);
      const original = links.find(a => verified && findTarget(a.href,mode) === verified);
      // Only emit verified registry destinations. If registry failed preserve explicit original links.
      const fallback = !registryLoaded && links.find(a => findTarget(a.href,mode));
      const a = original || fallback || (verified ? document.createElement('a') : null);
      if (a) {
        const parent = a.parentElement;
        if (verified) {
          let destination=href;
          if (route.contextModes?.includes(mode)) {
            const url=new URL(href,location.href);
            url.searchParams.set('fromQuiz',file);
            destination=url.pathname+url.search+url.hash;
          }
          a.setAttribute('href',destination);
        }
        a.textContent = label;
        a.removeAttribute('aria-labelledby');
        a.setAttribute('aria-label',label);
        nav.append(a);
        if (parent && parent !== hero && parent !== document.body && parent !== document.querySelector('main') && !parent.children.length && !parent.textContent.trim() && parent.matches('nav,.topic-actions,.topic-links,.study-links,.links')) parent.remove();
        for (const duplicate of links) {
          if (duplicate !== a && duplicate.isConnected && findTarget(duplicate.href,mode) === findTarget(a.href,mode)) {
            const box = duplicate.parentElement;
            duplicate.remove();
            if (box && !box.children.length && !box.textContent.trim() && box.matches('nav,.topic-actions,.topic-links,.study-links,.links')) box.remove();
          }
        }
      } else {
        const disabled = document.createElement('span');
        disabled.setAttribute('aria-disabled','true');
        disabled.setAttribute('aria-label',label + ' not available yet');
        disabled.title = label + ' is not available for this topic yet';
        disabled.textContent = label;
        nav.append(disabled);
      }
    }
    const progress = $('.progress-row,.progress-label,.track,.progress',hero);
    hero.insertBefore(nav,progress && progress.parentElement===hero ? progress : null);
    if (nav.querySelector('[aria-disabled]')) {
      const status = document.createElement('p');
      status.className = 'su-mp-unavailable';
      const absent = Array.from(nav.querySelectorAll('[aria-disabled]')).map(el=>el.textContent);
      status.textContent = absent.join(' and ') + (absent.length===1?' is':' are') + ' not available yet.';
      nav.after(status);
    }
  }
  async function init() {
    if (root.dataset.mathsPracticeReady || root.dataset.mathsPracticeInitializing) return;
    root.dataset.mathsPracticeInitializing='true';
    makeHeader();
    await modes(makeHero());
    root.dataset.mathsPracticeReady='true';
    delete root.dataset.mathsPracticeInitializing;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();