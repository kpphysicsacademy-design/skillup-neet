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
