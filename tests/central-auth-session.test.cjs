const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
test('session follows current Firebase user after initialization, logout and account switch',async()=>{
 let notify;
 const auth={currentUser:null,onAuthStateChanged(fn){notify=fn;return ()=>{};},async signOut(){this.currentUser=null;}};
 const firebase={apps:[{}],app:()=>({}),auth:()=>auth,firestore:()=>({})};
 const window={firebase,SKILLUP_FIREBASE_CONFIG:{apiKey:'test',authDomain:'test',projectId:'test'}};
 vm.runInNewContext(fs.readFileSync('central-auth.js','utf8'),{window,sessionStorage:{removeItem(){}}});
 const pending=window.SkillUpAuth.getSession();
 auth.currentUser={uid:'A'};notify(auth.currentUser);
 assert.equal((await pending).user.uid,'A');
 await window.SkillUpAuth.signOut();
 assert.equal(await window.SkillUpAuth.getSession(),null);
 auth.currentUser={uid:'B'};
 assert.equal((await window.SkillUpAuth.getSession()).user.uid,'B');
});

// Deliberately hold Firebase promises open to model account changes while
// requests are in flight. No production credentials or network are used.
function deferredFixture({initialUser = null, ready = true} = {}) {
  let notify, failAuth, completeWrite;
  const writes = [];
  const removed = [];
  const location = {href: 'https://skillupedu.in/physics-home-fast.html'};
  const auth = {
    currentUser: initialUser,
    onAuthStateChanged(callback, onError) {
      notify = callback;
      failAuth = onError;
      if (ready) notify(this.currentUser);
    },
    async signOut() { this.currentUser = null; notify(null); }
  };
  const pendingWrite = new Promise(resolve => { completeWrite = resolve; });
  let startTransaction;
  const transactionStarted = new Promise(resolve => { startTransaction = resolve; });
  const db = {
    collection(name) {
      return {doc(id) { return {
        set(row) { writes.push({name, id, row}); return pendingWrite; }
      }; }};
    },
    async runTransaction(callback) {
      await callback({
        async get() { return {exists: false}; },
        set(_ref, row) { writes.push({row}); }
      });
      startTransaction();
      await pendingWrite;
    }
  };
  const window = {
    firebase: {apps: [{}], app: () => ({}), auth: () => auth, firestore: () => db},
    SKILLUP_FIREBASE_CONFIG: {apiKey: 'test', authDomain: 'test', projectId: 'test'}
  };
  vm.runInNewContext(fs.readFileSync('central-auth.js', 'utf8'), {
    window, location, sessionStorage: {removeItem(key) { removed.push(key); }}
  });
  return {
    api: window.SkillUpAuth, location, writes, removed, completeWrite, transactionStarted,
    failAuth,
    switchUser(user) { auth.currentUser = user; notify(user); }
  };
}

test('protected navigation waits for the initial Firebase auth state', async () => {
  const f = deferredFixture({ready: false});
  const original = f.location.href;
  let finished = false;
  const pending = f.api.requireAuth().then(session => { finished = true; return session; });
  await Promise.resolve();
  assert.equal(finished, false);
  assert.equal(f.location.href, original);
  f.switchUser({uid: 'A'});
  assert.equal((await pending).user.uid, 'A');
  assert.equal(f.location.href, original);
});

test('signed-out protected navigation preserves the return destination', async () => {
  const f = deferredFixture();
  const original = f.location.href;
  assert.equal(await f.api.requireAuth(), null);
  assert.equal(f.location.href, 'central-login.html?next=' + encodeURIComponent(original));
});

test('auth initialization errors do not resolve as authenticated', async () => {
  const f = deferredFixture({ready: false});
  const pending = f.api.requireAuth();
  f.failAuth(new Error('auth service unavailable'));
  await assert.rejects(pending, /auth service unavailable/);
});

test('profile writes remain owner-scoped and reject stale completion', async () => {
  const f = deferredFixture({initialUser: {uid: 'A'}});
  const saving = f.api.saveProfile({name: 'Test', id: 'B', user_id: 'B'});
  assert.equal(f.writes[0].id, 'A');
  assert.equal(f.writes[0].row.id, 'A');
  assert.equal(f.writes[0].row.user_id, 'A');
  f.switchUser({uid: 'B'});
  f.completeWrite();
  await assert.rejects(saving, /Account changed during profile write/);
});

test('unguarded progress writes reject completion after logout and same-account login', async () => {
  const f = deferredFixture({initialUser: {uid: 'A'}});
  const saving = f.api.saveProgress({subject: 'Physics', topic: 'Units', score: 10});
  await f.api.signOut();
  f.switchUser({uid: 'A'});
  f.completeWrite();
  await assert.rejects(saving, /Account changed during progress write/);
  assert.ok(f.removed.includes('skillup.central.session'));
});

test('guarded transaction rejects completion after an account switch', async () => {
  const f = deferredFixture({initialUser: {uid: 'A'}});
  const saving = f.api.saveProgress({subject: 'chemistry', topic: 'moles', score: 10},
    {owner: 'A', finishedAt: 100});
  await f.transactionStarted;
  f.switchUser({uid: 'B'});
  f.completeWrite();
  await assert.rejects(saving, /Account changed during progress write/);
});

test('profile and unguarded progress writes return normally when session is unchanged', async () => {
  const f = deferredFixture({initialUser: {uid: 'A'}});
  const profile = f.api.saveProfile({name: 'Test'});
  const progress = f.api.saveProgress({subject: 'Physics', topic: 'Units', score: 10});
  f.completeWrite();
  assert.equal((await profile).user_id, 'A');
  assert.equal((await progress).user_id, 'A');
});
