(() => {
  'use strict';
  const id = 'skillup-footer-navigation';
  const icons = {
    home: '<path d="m3 10 9-7 9 7v11H3z"/><path d="M9 21v-7h6v7"/>',
    learn: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16"/>',
    tests: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/>',
    buddy: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12h5"/>',
    profile: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2z"/>'
  };
  const tabs = [
    ['home', 'Home', '/index.html'],
    ['learn', 'Learn', '/learn.html'],
    ['buddy', 'Study Buddy', '/daily-progress.html?view=study-buddy'],
    ['tests', 'Tests', '/take-a-test.html'],
    ['profile', 'Profile', '/profile.html']
  ];
  function currentTab() {
    const path = location.pathname.toLowerCase();
    if (path === '/' || path === '/index.html') return location.hash === '#subjects' ? 'learn' : 'home';
    if (/^\/(daily-progress|daily-track|progress|community|mentor-groups|mentor-community|study-rooms)\.html$/.test(path)) return 'buddy';
    if (/^\/(take-a-test|daily-test|maths-olympiad|neet-test|jee-test)(?:[-\w]*)\.html$/.test(path)) return 'tests';
    if (/^\/(profile|plan-upgrade|share)\.html$/.test(path)) return 'profile';
    if (/^\/(learn|ai-quiz|(?:physics|chemistry|botany|zoology|maths|mathematics)(?:[-\w]*))\.html$/.test(path)) return 'learn';
    return '';
  }
  function mount() {
    if (!document.body || document.getElementById(id)) return;
    if (!currentTab()) return;
    // Keep existing fixed study controls usable on focused concept/quiz pages.
    const path = location.pathname.toLowerCase();
    const isSubjectHub = /^\/(?:physics|chemistry|botany|zoology|maths|mathematics)-(?:home(?:-fast)?|class-?\d+)\.html$/.test(path);
    if (currentTab() === 'learn' && !isSubjectHub && !['/','/index.html','/learn.html','/ai-quiz.html'].includes(path)) return;
    const style = document.createElement('style');
    style.id = id + '-style';
    style.textContent = `
      :root{--skillup-footer-height:72px}
      body[data-skillup-footer]{padding-bottom:max(var(--skillup-footer-base-padding,0px),calc(var(--skillup-footer-height) + env(safe-area-inset-bottom,0px)))!important}
      html:has(body[data-skillup-footer]){scroll-padding-bottom:calc(var(--skillup-footer-height) + env(safe-area-inset-bottom,0px))}
      #skillup-footer-navigation{position:fixed!important;z-index:900;inset:auto 0 0!important;display:block!important;box-sizing:border-box!important;width:100%!important;max-width:none!important;margin:0!important;padding:6px max(8px,env(safe-area-inset-right,0px)) calc(6px + env(safe-area-inset-bottom,0px)) max(8px,env(safe-area-inset-left,0px))!important;background:#fff!important;border:0!important;border-top:1px solid #e2e6ed!important;border-radius:0!important;box-shadow:0 -4px 18px rgba(20,32,50,.05)!important;transform:none!important;font-family:system-ui,-apple-system,"Segoe UI",sans-serif!important}
      #skillup-footer-navigation .su-footer-grid{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;width:100%;max-width:640px;margin:0 auto}
      #skillup-footer-navigation .su-footer-tab{display:flex!important;align-items:center!important;justify-content:center!important;flex-direction:column!important;gap:5px!important;box-sizing:border-box!important;min-width:0!important;min-height:59px!important;margin:0!important;padding:5px 2px!important;border:0!important;border-radius:14px!important;box-shadow:none!important;background:transparent!important;color:#687587!important;text-decoration:none!important;font-size:12px!important;font-weight:650!important;line-height:1.2!important;white-space:nowrap!important;letter-spacing:0!important}
      #skillup-footer-navigation .su-footer-tab[data-tab=buddy]{color:#075e4a!important;background:#edf7f2!important;font-size:11px!important;white-space:normal!important;text-align:center!important}
      #skillup-footer-navigation .su-footer-tab[data-tab=buddy] svg{background:#d7eee2!important;padding:5px!important;width:32px!important;height:32px!important;border-radius:13px;box-sizing:border-box}
      #skillup-footer-navigation .su-footer-tab[aria-current=page]{color:#235da9!important;background:#eaf2ff!important}
      #skillup-footer-navigation .su-footer-tab[data-tab=buddy][aria-current=page]{background:#d9efe4!important;color:#07513f!important}
      #skillup-footer-navigation .su-footer-tab:focus-visible{outline:2px solid #235da9!important;outline-offset:-2px!important}
      #skillup-footer-navigation svg{width:22px!important;height:22px!important;flex:none;display:block;stroke:currentColor!important;fill:none!important;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
      @media(max-width:350px){:root{--skillup-footer-height:82px}#skillup-footer-navigation .su-footer-tab{font-size:11px!important}#skillup-footer-navigation .su-footer-tab[data-tab=buddy] svg{width:26px!important;height:26px!important}}
      body:has(#examPanel:not([hidden])) #skillup-footer-navigation{display:none!important}
      body[data-skillup-footer]:has(#examPanel:not([hidden])){padding-bottom:var(--skillup-footer-base-padding,0px)!important}
      @media print{#skillup-footer-navigation{display:none!important}body[data-skillup-footer]{padding-bottom:var(--skillup-footer-base-padding,0px)!important}}
    `;
    document.head.append(style);
    document.body.style.setProperty('--skillup-footer-base-padding',getComputedStyle(document.body).paddingBottom);
    document.body.setAttribute('data-skillup-footer','');
    const nav = document.createElement('nav');
    nav.id = id;
    nav.setAttribute('aria-label','Praxio primary navigation');
    nav.innerHTML = '<div class="su-footer-grid">' + tabs.map(([key,label,href]) => '<a class="su-footer-tab" data-tab="'+key+'" href="'+href+'"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+icons[key]+'</svg><span>'+label+'</span></a>').join('') + '</div>';
    document.body.append(nav);
    function updateActive() {
      const active = currentTab();
      nav.querySelectorAll('[data-tab]').forEach(tab => {
        if (tab.dataset.tab === active) tab.setAttribute('aria-current','page');
        else tab.removeAttribute('aria-current');
      });
    }
    updateActive();
    window.addEventListener('hashchange',updateActive);
    window.addEventListener('pageshow',updateActive);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();

