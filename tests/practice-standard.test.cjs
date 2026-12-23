const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {validateBank, createSession} = require('../assets/skillup-practice.js');

const html = fs.readFileSync(path.join(__dirname, '../physics-si-prefixes-practice.html'), 'utf8');
const bank = JSON.parse(html.match(/<script type="application\/json" id="practice-bank">([\s\S]*?)<\/script>/)[1]);

test('SI Prefixes content and template contract', () => {
  assert.equal(validateBank(bank).length, 30);
  assert.equal(bank[28].choices[bank[28].correctIndex], '0.0072 g');
  assert.equal(bank[29].choices[bank[29].correctIndex], '10⁶');
  assert.match(html, /href="physics-si-prefixes-learn\.html"/);
  assert.match(html, /href="physics-si-prefixes-simulator\.html"/);
  assert.match(html, /assets\/skillup-practice\.css\?v=1/);
  assert.match(html, /assets\/skillup-practice\.js\?v=1/);
  assert.match(html, /<progress id="progress"/);
  assert.match(html, /role="status"/);
  assert.doesNotMatch(html, /<style\b/);
});

test('full 30-question round, correct scoring and completion', () => {
  const session = createSession(bank);
  assert.equal(session.check(), false);
  assert.equal(session.advance(), false);
  for (const question of bank) {
    assert.equal(session.current().id, question.id);
    assert.equal(session.select(question.correctIndex), true);
    assert.equal(session.check(), true);
    assert.equal(session.check(), false);
    assert.equal(session.select(0), false);
    assert.equal(session.advance(), true);
  }
  assert.equal(session.done(), true);
  assert.equal(session.answered(), 30);
  assert.equal(session.score(), 30);
  assert.equal(session.streak(), 30);
  assert.equal(session.mistakes().length, 0);
  assert.equal(session.reset(true), false);
  assert.equal(session.reset(false), true);
  assert.equal(session.answered(), 0);
});

test('incorrect answers, streak reset, resume and retry only mistakes', () => {
  const session = createSession(bank);
  bank.forEach((question, index) => {
    session.select(index === 1 || index === 28 ? (question.correctIndex + 1) % 4 : question.correctIndex);
    session.check(); session.advance();
  });
  assert.equal(session.score(), 28);
  assert.equal(session.streak(), 1);
  assert.deepEqual(session.mistakes().map(m => m.item.id), [bank[1].id, bank[28].id]);
  const resumed = createSession(bank, session.snapshot());
  assert.equal(resumed.done(), true);
  assert.equal(resumed.score(), 28);
  assert.equal(resumed.reset(true), true);
  assert.equal(resumed.total(), 2);
  assert.equal(resumed.current().id, bank[1].id);
  resumed.select(bank[1].correctIndex); resumed.check();
  const checked = createSession(bank, resumed.snapshot());
  assert.equal(checked.locked(), true);
  assert.equal(checked.score(), 1);
  checked.advance();
  assert.equal(checked.current().id, bank[28].id);
  assert.equal(checked.selected(), null);
});

test('rejects malformed data and ignores stale session snapshots', () => {
  assert.throws(() => validateBank([]));
  assert.throws(() => validateBank([{...bank[0], correctIndex: 4}]));
  assert.throws(() => validateBank([bank[0], bank[0]]));
  assert.throws(() => validateBank([{...bank[0], choices: ['A','A']}]));
  assert.equal(createSession(bank, {round:['unknown'], index:0, answers:[], selected:null}).position(), 1);
  assert.equal(createSession(bank, {round:[bank[0].id], index:0, answers:[{id:bank[0].id,choice:9}], selected:9}).answered(), 0);
});

const unitHTML = fs.readFileSync(path.join(__dirname, '../physics-unit-systems-practice.html'), 'utf8');
const unitBank = JSON.parse(unitHTML.match(/<script type="application\/json" id="practice-bank">([\s\S]*?)<\/script>/)[1]);
test('Unit Systems: 30 valid MCQs, links, authentication and standard layout', () => {
  assert.equal(validateBank(unitBank).length, 30);
  assert.equal(unitBank[0].choices[unitBank[0].correctIndex], 'centimetre');
  assert.equal(unitBank[10].choices[unitBank[10].correctIndex], '10⁵');
  assert.equal(unitBank[11].choices[unitBank[11].correctIndex], '10⁷');
  assert.equal(unitBank[19].choices[unitBank[19].correctIndex], 'kelvin');
  assert.match(unitBank[19].question, /base unit/);
  assert.equal(unitBank[26].choices[unitBank[26].correctIndex], '10⁻⁵ N');
  assert.equal(unitBank[27].choices[unitBank[27].correctIndex], '10⁻⁷ J');
  assert.match(unitHTML, /data-topic="physics-unit-systems"/);
  assert.match(unitHTML, /href="physics-unit-systems-learn\.html"/);
  assert.match(unitHTML, /href="physics-unit-systems-simulator\.html"/);
  assert.match(unitHTML, /assets\/skillup-practice\.css\?v=1/);
  assert.match(unitHTML, /assets\/skillup-practice\.js\?v=1/);
  assert.match(unitHTML, /<script src="\/central-auth\.js"><\/script>/);
  assert.match(unitHTML, /SkillUpAuth\.requireAuth\(location\.href\)/);
  assert.match(unitHTML, /shared-nav\.js\?v=20261224-practice-standard-v1/);
  assert.doesNotMatch(unitHTML, /<style\b|physics-duolingo-quiz\.css|MathJax/);
  assert.equal(new Set([...bank, ...unitBank].map(q => q.id)).size, 60);
});
test('Unit Systems: full round, resume and retry incorrect answers', () => {
  const session = createSession(unitBank);
  unitBank.forEach((question, index) => {
    session.select(index === 0 ? 0 : question.correctIndex);
    assert.equal(session.check(), true);
    assert.equal(session.advance(), true);
  });
  assert.equal(session.done(), true);
  assert.equal(session.score(), 29);
  assert.equal(session.answered(), 30);
  const restored = createSession(unitBank, session.snapshot());
  assert.equal(restored.reset(true), true);
  assert.equal(restored.current().id, unitBank[0].id);
  restored.select(unitBank[0].correctIndex);
  restored.check();
  restored.advance();
  assert.equal(restored.score(), 1);
  assert.equal(restored.done(), true);
});
test('Shared navigation respects standard shell while preserving legacy page behavior', () => {
  const vm = require('node:vm');
  const source = fs.readFileSync(path.join(__dirname, '../shared-nav.js'), 'utf8');
  for (const standard of [true, false]) {
    const added = [], navAdded = [];
    const pathname = '/physics-unit-systems-practice.html';
    function create(tag) {
      return {tag, dataset:{}, classList:{contains:()=>false,add(){}}, style:{setProperty(){}},
        appendChild(el){this.children.push(el);}, children:[], setAttribute(){}, matches:()=>true};
    }
    const existingNav = {children:[]};
    const document = {
      body:{classList:{contains: name => standard && name === 'su-practice'},insertAdjacentElement:(_,el)=>navAdded.push(el)},
      head:{appendChild:el=>added.push(el)},
      createElement:create,
      querySelector:s => s === 'header' ? {insertAdjacentElement:(_,el)=>navAdded.push(el)} : s.includes('nav.tabs') ? existingNav : null,
      querySelectorAll:()=>[], getElementById:()=>null, addEventListener(){}
    };
    const location={pathname,protocol:'https:',href:'https://skillupedu.in'+pathname};
    vm.runInNewContext(source,{document,location,window:{location},navigator:{},console,URL});
    assert.ok(added.some(el=>el.href==='/manifest.webmanifest'));
    assert.ok(added.some(el=>el.src?.includes('skillup-footer-nav.js')));
    assert.equal(added.some(el=>el.href?.includes('physics-duolingo-quiz.css')), !standard);
    assert.equal(added.some(el=>el.href?.includes('physics-design-system.css')), !standard);
    assert.equal(added.some(el=>el.id==='skillup-unified-learning-theme'), !standard);
    assert.equal(added.some(el=>el.href?.includes('skillup-design-system.css')), !standard);
    assert.equal(navAdded.length,0); // existing two-link navigation stays untouched
  }
});
