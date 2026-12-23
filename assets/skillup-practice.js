/* SkillUp Practice Standard v1. Data and session model are independent of the DOM. */
(function () {
  'use strict';

  function validateBank(bank) {
    if (!Array.isArray(bank) || !bank.length) throw new Error('Question bank is empty');
    const ids = new Set();
    for (const item of bank) {
      if (!item || typeof item.id !== 'string' || !item.id.trim() || ids.has(item.id) ||
          typeof item.question !== 'string' || !item.question.trim() ||
          !Array.isArray(item.choices) || item.choices.length < 2 || item.choices.length > 8 ||
          item.choices.some(choice => typeof choice !== 'string' || !choice.trim()) ||
          new Set(item.choices.map(choice => choice.trim())).size !== item.choices.length ||
          !Number.isInteger(item.correctIndex) || item.correctIndex < 0 || item.correctIndex >= item.choices.length ||
          typeof item.explanation !== 'string' || !item.explanation.trim()) {
        throw new Error('Invalid question: ' + (item && item.id || 'unknown'));
      }
      ids.add(item.id);
    }
    return bank;
  }

  function createSession(bank, saved) {
    validateBank(bank);
    const byId = new Map(bank.map(item => [item.id, item]));
    const allIds = bank.map(item => item.id);
    let round = allIds.slice(), index = 0, answers = [], selected = null;
    const validChoice = (id, choice) => Number.isInteger(choice) &&
      choice >= 0 && choice < byId.get(id).choices.length;

    // Accept only internally consistent snapshots; stale, partial or invalid state starts fresh.
    if (saved && Array.isArray(saved.round) && saved.round.length &&
        new Set(saved.round).size === saved.round.length && saved.round.every(id => byId.has(id)) &&
        Number.isInteger(saved.index) && saved.index >= 0 && saved.index <= saved.round.length &&
        Array.isArray(saved.answers) &&
        (saved.answers.length === saved.index || saved.answers.length === saved.index + 1) &&
        saved.answers.length <= saved.round.length &&
        saved.answers.every((answer, i) => answer && answer.id === saved.round[i] && validChoice(answer.id, answer.choice)) &&
        (saved.selected === null || (saved.index < saved.round.length && validChoice(saved.round[saved.index], saved.selected))) &&
        (saved.answers.length === saved.index || saved.selected === saved.answers[saved.index].choice)) {
      round = saved.round.slice();
      index = saved.index;
      answers = saved.answers.map(answer => ({...answer}));
      selected = saved.selected;
    }

    const done = () => index >= round.length;
    const locked = () => !done() && answers.length > index;
    const current = () => done() ? null : byId.get(round[index]);
    const score = () => answers.filter(answer => byId.get(answer.id).correctIndex === answer.choice).length;
    const mistakes = () => answers.filter(answer => byId.get(answer.id).correctIndex !== answer.choice)
      .map(answer => ({item: byId.get(answer.id), choice: answer.choice}));
    const streak = () => {
      let count = 0;
      for (let i = answers.length - 1; i >= 0 && byId.get(answers[i].id).correctIndex === answers[i].choice; i--) count++;
      return count;
    };
    return {
      current, done, locked, score, streak, mistakes,
      position: () => index + 1,
      total: () => round.length,
      answered: () => answers.length,
      selected: () => selected,
      select(choice) {
        if (done() || locked() || !validChoice(round[index], choice)) return false;
        selected = choice; return true;
      },
      check() {
        if (done() || locked() || selected === null) return false;
        answers.push({id: round[index], choice: selected}); return true;
      },
      advance() {
        if (!locked()) return false;
        index++; selected = null; return true;
      },
      reset(onlyWrong) {
        const ids = onlyWrong ? mistakes().map(mistake => mistake.item.id) : allIds;
        if (!ids.length) return false;
        round = ids.slice(); index = 0; answers = []; selected = null; return true;
      },
      snapshot: () => ({round: round.slice(), index, answers: answers.map(answer => ({...answer})), selected})
    };
  }

  function mount(root, document) {
    const $ = id => document.getElementById(id);
    const bank = validateBank(JSON.parse($('practice-bank').textContent));
    const key = 'skillup:practice:' + root.dataset.topic + ':v' + root.dataset.version;
    let saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(key)); } catch (_) { /* storage optional */ }
    const session = createSession(bank, saved);
    const save = () => {
      try { sessionStorage.setItem(key, JSON.stringify(session.snapshot())); } catch (_) { /* quiz still works */ }
    };
    function make(tag, className, text) {
      const element = document.createElement(tag);
      if (className) element.className = className;
      if (text !== undefined) element.textContent = text;
      return element;
    }

    function renderProgress() {
      const count = session.answered(), total = session.total();
      $('progressText').textContent = session.done() ? 'Practice complete' : 'Question ' + session.position() + ' of ' + total;
      $('percent').textContent = Math.round(count / total * 100) + '% answered';
      $('progress').max = total;
      $('progress').value = count;
      $('streak').textContent = session.streak();
      $('xp').textContent = session.score() * 10;
    }

    function renderAnswerState() {
      const item = session.current(), locked = session.locked(), selected = session.selected();
      const options = $('options');
      options.disabled = locked;
      Array.from(options.children).forEach((option, i) => {
        let state = selected === i ? 'selected' : 'neutral';
        let marker = '';
        if (locked) {
          if (i === item.correctIndex) { state = 'correct'; marker = 'Correct answer'; }
          else if (i === selected) { state = 'wrong'; marker = 'Your answer'; }
        }
        option.dataset.state = state;
        option.querySelector('input').checked = i === selected;
        option.querySelector('.sp-marker').textContent = marker;
      });
      $('check').hidden = locked;
      $('check').disabled = selected === null || locked;
      $('continue').hidden = !locked;
      $('continue').textContent = session.position() === session.total() ? 'See results →' : 'Continue →';
      const feedback = $('feedback');
      if (!locked) {
        feedback.textContent = '';
        delete feedback.dataset.state;
      } else {
        const correct = selected === item.correctIndex;
        feedback.dataset.state = correct ? 'correct' : 'wrong';
        feedback.textContent = (correct ? 'Correct! ' : 'Not quite. Correct answer: ' + item.choices[item.correctIndex] + '. ') + item.explanation;
      }
      renderProgress();
    }

    function renderQuestion(focus) {
      $('quiz').hidden = false;
      $('finish').hidden = true;
      const item = session.current();
      $('question').textContent = item.question;
      const options = $('options');
      options.replaceChildren();
      item.choices.forEach((choice, index) => {
        const label = make('label', 'sp-option');
        const radio = make('input');
        radio.type = 'radio';
        radio.name = 'practice-option';
        radio.value = String(index);
        radio.addEventListener('change', () => {
          if (radio.checked && session.select(index)) { renderAnswerState(); save(); }
        });
        const letter = make('span', 'sp-letter', String.fromCharCode(65 + index));
        letter.setAttribute('aria-hidden', 'true');
        label.append(radio, letter, make('span', 'sp-choice', choice), make('span', 'sp-marker', ''));
        options.appendChild(label);
      });
      renderAnswerState();
      if (focus) $('question').focus();
    }

    function renderResults(focus) {
      renderProgress();
      $('quiz').hidden = true;
      $('finish').hidden = false;
      const correct = session.score(), total = session.total(), mistakes = session.mistakes();
      $('score').textContent = correct + ' / ' + total;
      $('resultSummary').textContent = Math.round(correct / total * 100) + '% correct · ' + correct * 10 + ' XP earned';
      const review = $('wrongReview');
      review.replaceChildren();
      if (!mistakes.length) {
        review.appendChild(make('p', '', 'All answers correct. Well done!'));
      } else {
        review.appendChild(make('h3', '', 'Review incorrect answers'));
        mistakes.forEach(({item, choice}) => {
          const article = make('article', 'sp-review');
          article.append(
            make('h3', '', item.question),
            make('p', 'sp-wrong', 'Your answer: ' + item.choices[choice]),
            make('p', 'sp-right', 'Correct answer: ' + item.choices[item.correctIndex]),
            make('p', '', item.explanation)
          );
          review.appendChild(article);
        });
      }
      $('retryWrong').hidden = mistakes.length === 0;
      $('retryWrong').textContent = 'Retry incorrect answers (' + mistakes.length + ')';
      if (focus) $('resultTitle').focus();
    }

    $('check').addEventListener('click', () => {
      if (session.check()) { renderAnswerState(); save(); $('continue').focus(); }
    });
    $('continue').addEventListener('click', () => {
      if (session.advance()) {
        save();
        session.done() ? renderResults(true) : renderQuestion(true);
      }
    });
    for (const [id, onlyWrong] of [['retry', false], ['retryWrong', true]]) {
      $(id).addEventListener('click', () => {
        if (session.reset(onlyWrong)) { save(); renderQuestion(true); }
      });
    }
    session.done() ? renderResults(false) : renderQuestion(false);
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = {validateBank, createSession};
  if (typeof document !== 'undefined') {
    const root = document.querySelector('[data-practice]');
    if (root) {
      try { mount(root, document); }
      catch (error) {
        console.error('SkillUp practice could not start:', error);
        const question = document.getElementById('question');
        if (question) question.textContent = 'Practice could not load. Refresh the page to try again.';
      }
    }
  }
})();
