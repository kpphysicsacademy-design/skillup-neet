(() => {
  // Opt-in Practice Standard owns its own UI; retain shared services, skip legacy themes.
  const standardPractice = document.body?.classList.contains('su-practice') === true || document.body?.hasAttribute('data-unit-design') === true;
  // Keep PWA and same-site WebView support; restore the shared footer on app destinations.
  if (!document.querySelector('link[rel="manifest"]')) {
    const pwaManifest = document.createElement('link');
    pwaManifest.rel = 'manifest';
    pwaManifest.href = '/manifest.webmanifest';
    document.head.appendChild(pwaManifest);
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('/service-worker.js', { scope: '/' }).catch(error => {
      console.warn('SkillUp offline support could not be registered', error);
    });
  }

  const legacyBars = [
    '.skillup-bottom-nav',
    '.skillup-universal-nav',
    '.neet-nav',
    '.bottom-nav',
    '.bottom-navigation',
    '.mobile-bottom-nav',
    '.fixed-bottom-nav',
    '.app-bottom-nav',
    '[data-skillup-bottom-nav]',
    '#bottomNav',
    '#bottom-nav',
    '#bottom-navigation',
    'nav[aria-label="SkillUp main navigation"]'
  ].join(',');

  document.querySelectorAll(legacyBars).forEach(element => element.remove());

  const oldStyle = document.getElementById('skillup-bottom-nav-style');
  if (oldStyle) oldStyle.remove();

  // Also remove fixed bottom navigation elements that used a custom class or inline style.
  document.querySelectorAll('nav, [role="navigation"]').forEach(element => {
    if (element.id === 'skillup-footer-navigation') return;
    const style = window.getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    if (style.position === 'fixed' && (style.bottom === '0px' || style.bottom === '0') && rect.height >= 40) {
      element.remove();
    }
  });


  // Chemistry-matched visual system for Maths quiz pages.
  // Keep this scoped to quiz routes so the rest of SkillUp retains its own design.
  if (!standardPractice && /^\/maths-.*quiz.*\.html$/i.test(window.location.pathname)) {
    const theme = document.createElement('style');
    theme.id = 'skillup-chemistry-quiz-theme';
    theme.textContent = `
      :root{color-scheme:light!important;--bg:#f1f7ff!important;--panel:#fff!important;--panel2:#fff!important;--line:#dbe7f8!important;--ink:#17265e!important;--muted:#60718f!important;--green:#58cc02!important;--green2:#278100!important;--blue:#3478f6!important;--red:#e65369!important;--b:#3478f6!important;--n:#17265e!important;--m:#60718f!important;--l:#dbe7f8!important}
      html{color-scheme:light!important;background:#f1f7ff!important}
      body{background:radial-gradient(ellipse at 5% 4%,rgba(88,204,2,.10),transparent 28%),radial-gradient(ellipse at 95% 10%,rgba(95,93,255,.12),transparent 30%),#f1f7ff!important;color:#17265e!important}
      .wrap{max-width:720px}
      .top{background:rgba(241,247,255,.94)!important;backdrop-filter:blur(10px)}
      .back{color:#3478f6!important}.brand{color:#17265e!important}.brand span{color:#3478f6!important}
      .progress{background:#dce8fa!important}.bar{background:linear-gradient(90deg,#58cc02,#9be85b)!important}
      .xp{background:#e3f8d6!important;color:#278100!important}.heart{background:#ffe8ed!important;color:#d9435a!important}
      .meta,.hint,.small{color:#60718f!important}
      .card,.quiz-card,.question-card,.question-container,.question-panel{background:linear-gradient(160deg,#fff,#fbfdff)!important;color:#17265e!important;border:2px solid #d5e8fa!important;border-radius:24px!important;box-shadow:0 7px 0 #dce9f7,0 14px 28px rgba(52,120,246,.08)!important}
      .eyebrow{color:#278100!important;background:#e3f8d6!important;border-radius:999px;padding:6px 11px}
      h1,h2,h3,.question,.title{color:#17265e!important}
      .options,.choices{gap:11px}
      .option,.choice,.answer,.answer-option,.option-btn{background:#fff!important;color:#243b68!important;border:2px solid #dbe7f8!important;border-bottom:4px solid #c9d9f0!important;border-radius:16px!important;transition:transform .16s,border-color .16s,box-shadow .16s,background .16s!important}
      .option:hover:not(:disabled),.choice:hover:not(:disabled),.answer:hover:not(:disabled),.answer-option:hover:not(:disabled),.option-btn:hover:not(:disabled){border-color:#8ebaff!important;background:#f5f9ff!important;transform:translateY(-2px);box-shadow:0 4px 0 #dce9fa!important}
      .option.selected,.choice.selected,.answer.selected,.answer-option.selected{border-color:#3478f6!important;background:#eaf2ff!important}
      .option.correct,.choice.correct,.answer.correct,.answer-option.correct,.correct{border-color:#58cc02!important;background:#e9fbdc!important;color:#245c0c!important}
      .option.wrong,.choice.wrong,.answer.wrong,.answer-option.wrong,.wrong{border-color:#f07c8c!important;background:#fff0f2!important;color:#9f2437!important}
      .feedback{border-radius:14px!important;animation:skillup-quiz-feedback .22s ease-out}
      .feedback.good,.feedback.correct,.feedback.success,.correct-feedback{background:#e3f8d6!important;color:#286f00!important;border:1px solid #c5eca8!important}
      .feedback.bad,.feedback.wrong,.feedback.error,.wrong-feedback{background:#fff0f2!important;color:#9f2437!important;border:1px solid #f5c5cd!important}
      button.primary,.primary,.primary-btn,.next-btn,#next,.check-answer,button[type=submit]{background:#58cc02!important;color:#244b14!important;border-color:#46a302!important;border-bottom-color:#46a302!important;border-radius:15px!important;transition:transform .15s,filter .15s!important}
      button.primary:hover:not(:disabled),.primary:hover:not(:disabled),.next-btn:hover:not(:disabled),#next:hover:not(:disabled){filter:brightness(1.03);transform:translateY(-1px)}
      button.primary:disabled,.primary:disabled,.next-btn:disabled,#next:disabled{background:#b7dca0!important;color:#fff!important;opacity:.8}
      .bigscore{color:#3478f6!important}.reward{background:#e3f8d6!important;color:#278100!important}
      .tile{background:linear-gradient(120deg,#f0ffe8,#edf6ff)!important;border:1px solid #dbe7f8!important;border-radius:18px!important;color:#17265e!important}
      button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #8ebaff!important;outline-offset:3px}
      /* Playful Maths effects: floating geometry, warm orange + indigo accents, gentle motion */
      body:before,body:after{content:"";position:fixed;z-index:0;pointer-events:none;opacity:.22;font-weight:1000;line-height:1;animation:skillup-math-float 12s ease-in-out infinite}
      body:before{content:"π  +  ◇";left:max(8px,calc((100vw - 900px)/2));top:22%;font-size:clamp(24px,4vw,44px);color:#ff9f43;transform:rotate(-12deg)}
      body:after{content:"×  ○  ÷";right:max(8px,calc((100vw - 900px)/2));top:60%;font-size:clamp(20px,3.5vw,38px);color:#6558f5;animation-delay:-5s;transform:rotate(10deg)}
      .wrap{position:relative;z-index:1}
      .bar{background:linear-gradient(90deg,#58cc02,#a3e635,#ffbf47)!important;box-shadow:0 0 12px rgba(88,204,2,.28)}
      .xp,.reward,.pill{transition:transform .2s ease,box-shadow .2s ease}
      .xp:hover,.reward:hover,.pill:hover{transform:translateY(-2px) rotate(-1deg);box-shadow:0 5px 14px rgba(101,88,245,.12)}
      .option,.choice,.answer,.answer-option,.option-btn{animation:skillup-option-in .32s both}
      .option:nth-child(2),.choice:nth-child(2),.answer:nth-child(2),.answer-option:nth-child(2),.option-btn:nth-child(2){animation-delay:.04s}
      .option:nth-child(3),.choice:nth-child(3),.answer:nth-child(3),.answer-option:nth-child(3),.option-btn:nth-child(3){animation-delay:.08s}
      .option:nth-child(4),.choice:nth-child(4),.answer:nth-child(4),.answer-option:nth-child(4),.option-btn:nth-child(4){animation-delay:.12s}
      .option:active:not(:disabled),.choice:active:not(:disabled),.answer:active:not(:disabled),.answer-option:active:not(:disabled),.option-btn:active:not(:disabled){transform:scale(.985)}
      button.primary:not(:disabled),.primary:not(:disabled),.primary-btn:not(:disabled),.next-btn:not(:disabled),#next:not(:disabled),.check-answer:not(:disabled),button[type=submit]:not(:disabled){box-shadow:0 4px 0 #46a302,0 7px 14px rgba(88,204,2,.16)}
      button.primary:hover:not(:disabled),.primary:hover:not(:disabled),.primary-btn:hover:not(:disabled),.next-btn:hover:not(:disabled),#next:hover:not(:disabled),.check-answer:hover:not(:disabled){animation:skillup-button-bounce .38s ease}
      .feedback.good,.feedback.correct,.feedback.success,.correct-feedback,.reward{animation:skillup-reward-pop .42s cubic-bezier(.2,.8,.2,1)}
      @keyframes skillup-math-float{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -16px;rotate:7deg}}
      @keyframes skillup-option-in{from{opacity:.65;translate:0 7px}to{opacity:1;translate:0 0}}
      @keyframes skillup-button-bounce{0%,100%{translate:0 0}45%{translate:0 -3px}70%{translate:0 1px}}
      @keyframes skillup-reward-pop{0%{transform:scale(.96);opacity:.7}65%{transform:scale(1.025)}100%{transform:scale(1);opacity:1}}
      @media(max-width:520px){body:before{top:14%;left:4px}body:after{right:4px;top:70%}}
      @media(prefers-reduced-motion:reduce){body:before,body:after,.option,.choice,.answer,.answer-option,.option-btn{animation:none!important}}
      @keyframes skillup-quiz-feedback{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
      @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
    `;
    document.head.appendChild(theme);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = '#f1f7ff';
    // Remove legacy Eye Shield overlays from quiz pages without affecting other site pages.
    document.querySelectorAll('[id*="eye-shield" i],[class*="eye-shield" i],[aria-label*="eye shield" i]').forEach(el => el.remove());
  }

  // Load the shared Maths header on every Maths route that uses this common script.
  const isMathsQuizPage = /^\/maths-.*quiz.*\.html$/i.test(window.location.pathname);
  if (!standardPractice && window.location.pathname.startsWith('/maths') && window.location.pathname.toLowerCase().endsWith('.html') &&
      !document.querySelector('meta[name="skillup-no-standard-menu"][content="true"]') &&
      !document.querySelector('script[src*="maths-standard-header.js"]')) {
    const mathsHeader = document.createElement('script');
    mathsHeader.src = '/maths-standard-header.js?v=20261129-no-menu-v2';
    document.head.appendChild(mathsHeader);
  }


  // Load the shared Physics visual system on every Physics learning, simulator and practice route.
  if (!standardPractice && /^\/physics-.*\.html$/i.test(window.location.pathname) &&
      !document.querySelector('link[href*="physics-duolingo-quiz.css"]')) {
    const physicsTheme = document.createElement('link');
    physicsTheme.rel = 'stylesheet';
    physicsTheme.href = '/physics-duolingo-quiz.css?v=20261124-soft-palette-v3';
    document.head.appendChild(physicsTheme);
    const physicsDesign = document.createElement('link');
    physicsDesign.rel = 'stylesheet';
    physicsDesign.href = '/physics-design-system.css?v=20261124-central-palette-v2';
    document.head.appendChild(physicsDesign);
  }


  // Always attach the centralized design layer, including pages that already load the legacy theme.
  if (!standardPractice && /^\/physics-.*\.html$/i.test(window.location.pathname) &&
      !document.querySelector('link[href*="physics-design-system.css"]')) {
    const physicsDesign = document.createElement('link');
    physicsDesign.rel = 'stylesheet';
    physicsDesign.href = '/physics-design-system.css?v=20261124-central-palette-v2';
    document.head.appendChild(physicsDesign);
  }


  // Standard three-page navigation for every topic-specific Physics module.
  // Existing topic navigation is retained; missing navigation is added without touching quiz logic.
  const physicsRoute = location.pathname.match(/^\/physics-(.+)-(practice|quiz|learn|simulator)\.html$/i);
  if (!standardPractice && physicsRoute && !/^(master|learning)$/.test(physicsRoute[1]) &&
      !document.querySelector('.su-topic-tabs, nav.tabs, nav.page-tabs, .page-tabs')) {
    const slug = physicsRoute[1];
    const kind = physicsRoute[2].toLowerCase();
    const practiceHref = kind === 'quiz' || kind === 'practice'
      ? location.pathname.split('/').pop()
      : 'physics-' + slug + '-practice.html';
    const tabs = document.createElement('nav');
    tabs.className = 'su-topic-tabs';
    tabs.setAttribute('aria-label', slug.replace(/-/g, ' ') + ' learning pages');
    const links = [
      ['📘 Learn', 'physics-' + slug + '-learn.html', kind === 'learn'],
      ['🎮 Simulator', 'physics-' + slug + '-simulator.html', kind === 'simulator'],
      ['🧠 Practice', practiceHref, kind === 'practice' || kind === 'quiz']
    ];
    links.forEach(([label, href, active]) => {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      if (active) { a.className = 'active'; a.setAttribute('aria-current', 'page'); }
      tabs.appendChild(a);
    });
    const header = document.querySelector('header');
    const main = document.querySelector('main');
    if (header) header.insertAdjacentElement('afterend', tabs);
    else if (main) main.insertAdjacentElement('beforebegin', tabs);
    else document.body.insertAdjacentElement('afterbegin', tabs);
  }

  // Physics: show only the two other destinations on separate topic pages.
  // Keep in-page button-based tab interfaces intact.
  if (!standardPractice && /^\/physics-.*\.html$/i.test(location.pathname)) {
    const currentPath = location.pathname;
    const style = document.createElement('style');
    style.textContent = '.su-two-destinations{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}.su-two-destinations > [hidden]{display:none!important}.su-two-destinations > a{min-width:0!important;min-height:44px!important;width:100%!important;box-sizing:border-box}';
    document.head.appendChild(style);
    document.querySelectorAll('nav.tabs, nav.page-tabs, .su-topic-tabs, .page-tabs').forEach(nav => {
      const links = Array.from(nav.children).filter(el => el.matches('a[href]'));
      if (links.length !== 3) return;
      const kind = a => {
        const label = a.textContent.trim().toLowerCase();
        if (/\blearn\b/.test(label)) return 'learn';
        if (/\b(simulator|simulate)\b/.test(label)) return 'simulator';
        if (/\b(practice|practise|quiz)\b/.test(label)) return 'practice';
        return '';
      };
      if (new Set(links.map(kind)).size !== 3 || links.some(a => !kind(a))) return;
      const same = links.filter(a => {
        try { const url = new URL(a.href, location.href); return url.origin === location.origin && url.pathname === currentPath && !url.hash; }
        catch (_) { return false; }
      });
      const marked = links.filter(a => a.getAttribute('aria-current') === 'page' || a.classList.contains('active'));
      const active = same.length === 1 ? same[0] : same.length === 0 && marked.length === 1 ? marked[0] : null;
      if (!active) return;
      active.hidden = true;
      nav.classList.add('su-two-destinations');
      const colors = {learn:['#c4d4dc','#829eac'],simulator:['#d4cddd','#a197ad'],practice:['#c5d6b7','#819b70']};
      links.filter(a => a !== active).forEach(a => {
        const [bg,border] = colors[kind(a)];
        const rules = {'background':bg,'color':'#000','border':'2px solid '+border,'box-shadow':'0 3px 0 '+border,'min-height':'48px','border-radius':'12px','font-size':'14px','font-weight':'800','text-decoration':'none','display':'grid','place-items':'center','text-align':'center'};
        Object.entries(rules).forEach(([key,value]) => a.style.setProperty(key,value,'important'));
      });
    });
  }

  // Android WebView compatibility: preserve same-site target=_blank navigation.
  document.addEventListener('click', event => {
    const link = event.target && event.target.closest ? event.target.closest('a[target="_blank"]') : null;
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.hasAttribute('download') || link.closest('nav.learning-links[aria-label="Learning resources"]')) return;
    try {
      const destination = new URL(link.href, location.href);
      if (destination.origin !== location.origin) return;
      event.preventDefault();
      location.href = destination.href;
    } catch (error) {
      // Leave malformed or unsupported URLs to the browser's default handling.
    }
  }, false);

  // Shared Botany-quiz visual system: applied to all subject paths and quiz routes.
  // Palette and component treatment are aligned with botany-mcq.html.
  if (!standardPractice && !document.getElementById('skillup-unified-learning-theme')) {
    const style = document.createElement('style');
    style.id = 'skillup-unified-learning-theme';
    style.textContent = `
      :root{
        color-scheme:light!important;
        --su-page:#f3f5ff;--su-ink:#29345d;--su-muted:#737d91;
        --su-line:#e0e4f0;--su-paper:#fff;--su-purple:#51469b;
        --su-purple-soft:#eeeaff;--su-green:#58b92a;--su-green-soft:#eff9eb;
      }
      html,body{background:var(--su-page)!important;color:var(--su-ink)}
      body{font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
      .top,header.top{background:rgba(255,255,255,.96)!important;border-bottom:1px solid var(--su-line)!important}
      .card,.quiz-card,.question-card,.question-container,.question-panel,
      .chapter-card,.concept-card,.topic-card,.subject-card,.unit-card,
      .quiz,.finish,.status,.sheet-card,.cheat-card{
        background:var(--su-paper)!important;color:var(--su-ink)!important;
        border:1.5px solid var(--su-line)!important;border-radius:20px!important;
        box-shadow:0 4px 15px rgba(41,52,93,.055)!important;
      }
      .hero,.page-hero,.subject-hero{
        border-radius:23px!important;
        background:linear-gradient(125deg,#292653 0%,#51469b 100%)!important;
        color:#fff!important;box-shadow:0 10px 24px rgba(45,39,105,.16)!important;
      }
      .hero h1,.page-hero h1,.subject-hero h1{color:#fff!important}
      .hero p,.hero .muted,.page-hero p{color:#e7e6ff!important}
      .eyebrow,.pill,.badge{border-radius:999px}
      .option,.choice,.answer,.answer-option,.option-btn,
      button.answer,button.option{
        border-radius:14px!important;border-color:#e1e4f0!important;
      }
      .option.selected,.choice.selected,.answer.selected,.answer-option.selected{
        background:#f0edff!important;border-color:#8c7be0!important;
      }
      .option.correct,.choice.correct,.answer.correct,.answer-option.correct,
      .correct{background:var(--su-green-soft)!important;border-color:#a9d99b!important;color:#347b2c!important}
      .option.wrong,.choice.wrong,.answer.wrong,.answer-option.wrong,
      .wrong{background:#fff2f0!important;border-color:#e6b7b2!important;color:#963d36!important}
      .btn.check,.btn-primary,.primary-btn,.check-btn,.submit-btn,
      button.primary{background:var(--su-green)!important;color:#fff!important;border-color:var(--su-green)!important}
      .btn.continue,.btn-secondary,.secondary-btn{background:var(--su-purple)!important;color:#fff!important}
      .progress,.progress-track,.track{background:#e4e6f3!important}
      .progress-bar,.progress-fill,.fill{background:var(--su-green)!important}
      a:focus-visible,button:focus-visible{outline:2px solid var(--su-purple)!important;outline-offset:3px}
      @media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
    `;
    document.head.appendChild(style);
  }

  // Load the centralized component/theme layer after page CSS and shared inline defaults.
  // This file owns visual consistency only; it does not replace page scripts or content.
  if (!standardPractice && !document.querySelector('link[data-skillup-design-system]')) {
    const designSystem = document.createElement('link');
    designSystem.rel = 'stylesheet';
    designSystem.href = '/skillup-design-system.css?v=20261125-v2';
    designSystem.dataset.skillupDesignSystem = 'true';
    document.head.appendChild(designSystem);
  }

  // Shared primary navigation mounts only on app and subject hubs.
  if (!document.querySelector('script[data-skillup-footer-loader]')) {
    const footer = document.createElement('script');
    footer.src = '/assets/skillup-footer-nav.js?v=20261218-1';
    footer.dataset.skillupFooterLoader = 'true';
    document.head.appendChild(footer);
  }


  // Canonical Chemistry Learn sessions should appear in the existing home history.
  // Only a rendered Learn panel counts: Practice and Simulator do not advance it.
  if (location.pathname === '/chemistry-mcq.html') {
    const initChemistryLearnHistory = () => {
      const params = new URLSearchParams(location.search);
      const concept = params.get('concept'), micro = params.get('micro');
      if (!concept || !micro) return;
      const learn = document.getElementById('matterLearn');
      const nav = document.getElementById('matterNav');
      if (!learn || !nav) {
        if (params.get('from') === 'home-learning' && params.get('mode') === 'learn') {
          const query = new URLSearchParams({concept,micro});
          location.replace('/chemistry-quicklearn.html?' + query);
        }
        return;
      }
      let wasLearning = false, trackerPromise;
      function trackerReady() {
        if (window.SkillUpLearnHistory) return Promise.resolve(window.SkillUpLearnHistory);
        if (!trackerPromise) trackerPromise = new Promise(resolve => {
          const tracker = document.createElement('script');
          tracker.src = '/assets/learn-session-history.js?v=1';
          tracker.onload = () => resolve(window.SkillUpLearnHistory);
          tracker.onerror = () => { trackerPromise = undefined; resolve(null); };
          document.head.appendChild(tracker);
        });
        return trackerPromise;
      }
      function syncHistory() {
        const visible = !learn.hidden && Boolean(learn.textContent.trim()) && document.body.dataset.matterMode === 'learn';
        if (visible && !wasLearning) {
          const owner = window.SkillUpAuth?.auth?.currentUser?.uid || null;
          trackerReady().then(tracker => {
            if (owner && window.SkillUpAuth?.auth?.currentUser?.uid !== owner) return;
            if (tracker && !learn.hidden && document.body.dataset.matterMode === 'learn') tracker.record('Chemistry', concept, micro);
          });
        }
        wasLearning = visible;
      }
      nav.addEventListener('click', () => queueMicrotask(syncHistory));
      window.addEventListener('popstate', () => queueMicrotask(syncHistory));
      syncHistory();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initChemistryLearnHistory, {once:true});
    else initChemistryLearnHistory();
  }

  // Shared MathJax standard for Physics Learn routes.
  // Explicit *-learn pages plus legacy topic pages whose own navigation marks Learn as active.
  const isPhysicsLearnRoute = /^\\/physics-.*(?:-learn)?\\.html$/i.test(location.pathname) &&
    (/-learn\\.html$/i.test(location.pathname) || location.pathname === '/physics-velocity.html');
  if (isPhysicsLearnRoute && !document.getElementById('MathJax-script')) {
    window.MathJax = window.MathJax || {
      tex: {
        inlineMath: [['\\\\(', '\\\\)']],
        displayMath: [['\\\\[', '\\\\]']],
        processEscapes: true
      },
      options: {
        skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
      },
      chtml: { scale: 1, displayAlign: 'center' }
    };
    const mathJaxScript = document.createElement('script');
    mathJaxScript.id = 'MathJax-script';
    mathJaxScript.async = true;
    mathJaxScript.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js';
    document.head.appendChild(mathJaxScript);
  }

  // 548 quiz-related HTML routes verified to load this shared theme.
})();
