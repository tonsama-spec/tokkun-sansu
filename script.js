(() => {
  const TOTAL_QUESTIONS = 10;

  const state = {
    op: '+',
    max: 10,
    key: 'add10',
    qIndex: 0,
    correct: 0,
    stars: 0,
    currentAnswer: null,
  };

  const el = {
    homeScreen: document.getElementById('home-screen'),
    gameScreen: document.getElementById('game-screen'),
    resultScreen: document.getElementById('result-screen'),
    progressFill: document.getElementById('progress-fill'),
    starsCount: document.getElementById('stars-count'),
    problem: document.getElementById('problem'),
    visualHint: document.getElementById('visual-hint'),
    choices: document.getElementById('choices'),
    feedback: document.getElementById('feedback'),
    backBtn: document.getElementById('back-btn'),
    retryBtn: document.getElementById('retry-btn'),
    homeBtn: document.getElementById('home-btn'),
    resultEmoji: document.getElementById('result-emoji'),
    resultTitle: document.getElementById('result-title'),
    resultDetail: document.getElementById('result-detail'),
    hintToggle: document.getElementById('hint-toggle'),
  };

  // ---------- 画面切り替え ----------
  function showScreen(screen) {
    [el.homeScreen, el.gameScreen, el.resultScreen].forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
  }

  // ---------- 音 ----------
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }
  function beep(freq, duration, type = 'sine', delay = 0) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const t0 = audioCtx.currentTime + delay;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.3, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }
  function playCorrectSound() { beep(660, 0.12); beep(880, 0.15, 'sine', 0.12); }
  function playWrongSound() { beep(160, 0.25, 'sawtooth'); }

  // ---------- 問題生成 ----------
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateProblem(op, max) {
    let a, b, answer;
    if (op === '+') {
      do {
        a = randInt(0, max);
        b = randInt(0, max - a);
      } while (a === 0 && b === 0);
      answer = a + b;
    } else {
      a = randInt(1, max);
      b = randInt(0, a);
      answer = a - b;
    }
    return { a, b, answer };
  }

  function generateChoices(correct, max) {
    const choices = new Set([correct]);
    const upper = Math.max(max, correct + 5);
    let guard = 0;
    while (choices.size < 4 && guard < 200) {
      choices.add(randInt(0, upper));
      guard++;
    }
    return shuffle(Array.from(choices));
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- 表示 ----------
  function dotsHtml(count, emoji) {
    let out = '';
    for (let i = 0; i < count; i++) out += emoji;
    return out || '・';
  }

  function renderHint(a, b, op) {
    el.visualHint.innerHTML =
      `<span class="hint-group">${dotsHtml(a, '🔵')}</span>` +
      `<span class="hint-op">${op}</span>` +
      `<span class="hint-group">${dotsHtml(b, '🟢')}</span>`;
    el.visualHint.classList.toggle('hidden', !el.hintToggle.checked);
  }

  function renderProblem() {
    el.feedback.textContent = '';
    const { a, b, answer } = generateProblem(state.op, state.max);
    state.currentAnswer = answer;
    el.problem.textContent = `${a} ${state.op} ${b} = ?`;
    renderHint(a, b, state.op);

    const choices = generateChoices(answer, state.max);
    el.choices.innerHTML = '';
    choices.forEach(value => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = value;
      btn.dataset.value = value;
      btn.addEventListener('click', () => handleAnswer(value, btn));
      el.choices.appendChild(btn);
    });
  }

  const PRAISE = ['やったね！', 'せいかい！', 'すごい！', 'その通り！', 'ピンポン！', 'ばっちり！'];

  function handleAnswer(value, btnEl) {
    ensureAudio();
    const buttons = Array.from(el.choices.querySelectorAll('.choice-btn'));
    buttons.forEach(b => (b.disabled = true));

    if (value === state.currentAnswer) {
      btnEl.classList.add('correct');
      state.correct++;
      state.stars++;
      el.starsCount.textContent = `⭐ ${state.stars}`;
      el.feedback.textContent = PRAISE[randInt(0, PRAISE.length - 1)];
      playCorrectSound();
    } else {
      btnEl.classList.add('wrong');
      const correctBtn = buttons.find(b => Number(b.dataset.value) === state.currentAnswer);
      if (correctBtn) correctBtn.classList.add('correct');
      el.feedback.textContent = `ざんねん… せいかいは ${state.currentAnswer} だよ`;
      playWrongSound();
    }

    setTimeout(() => {
      state.qIndex++;
      el.progressFill.style.width = `${(state.qIndex / TOTAL_QUESTIONS) * 100}%`;
      if (state.qIndex >= TOTAL_QUESTIONS) {
        endGame();
      } else {
        renderProblem();
      }
    }, 900);
  }

  // ---------- 結果 ----------
  function getResultMessage(correct, total) {
    const ratio = correct / total;
    if (correct === total) return { emoji: '🏆', title: 'パーフェクト！てんさい！', detail: 'ぜんぶせいかい！すごいね！' };
    if (ratio >= 0.8) return { emoji: '🎉', title: 'すごい！よくできました！', detail: `${correct}/${total}もん せいかい！` };
    if (ratio >= 0.5) return { emoji: '😊', title: 'よくがんばったね！', detail: `${correct}/${total}もん せいかい。もうすこしれんしゅうしよう！` };
    return { emoji: '💪', title: 'もういっかいチャレンジ！', detail: `${correct}/${total}もん せいかい。れんしゅうすればできるようになるよ！` };
  }

  function bestKey(key) { return `tokkun_best_${key}`; }

  function loadBest(key) {
    const v = localStorage.getItem(bestKey(key));
    return v === null ? null : Number(v);
  }

  function saveBestIfBetter(key, correct) {
    const prev = loadBest(key);
    if (prev === null || correct > prev) {
      localStorage.setItem(bestKey(key), String(correct));
      return true;
    }
    return false;
  }

  function refreshHomeBestLabels() {
    document.querySelectorAll('.mode-best').forEach(elm => {
      const key = elm.dataset.bestFor;
      const best = loadBest(key);
      elm.textContent = best === null ? 'ベスト: -' : `ベスト: ${best}/${TOTAL_QUESTIONS}`;
    });
  }

  function endGame() {
    const { emoji, title, detail } = getResultMessage(state.correct, TOTAL_QUESTIONS);
    el.resultEmoji.textContent = emoji;
    el.resultTitle.textContent = title;
    const improved = saveBestIfBetter(state.key, state.correct);
    el.resultDetail.textContent = improved ? `${detail} （ベストきろく更新！）` : detail;
    showScreen(el.resultScreen);
  }

  // ---------- ゲーム開始 ----------
  function startGame(op, max, key) {
    state.op = op;
    state.max = max;
    state.key = key;
    state.qIndex = 0;
    state.correct = 0;
    state.stars = 0;
    el.starsCount.textContent = '⭐ 0';
    el.progressFill.style.width = '0%';
    showScreen(el.gameScreen);
    renderProblem();
  }

  // ---------- イベント ----------
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      ensureAudio();
      startGame(btn.dataset.op, Number(btn.dataset.max), btn.dataset.key);
    });
  });

  el.backBtn.addEventListener('click', () => {
    refreshHomeBestLabels();
    showScreen(el.homeScreen);
  });

  el.retryBtn.addEventListener('click', () => startGame(state.op, state.max, state.key));

  el.homeBtn.addEventListener('click', () => {
    refreshHomeBestLabels();
    showScreen(el.homeScreen);
  });

  el.hintToggle.addEventListener('change', () => {
    el.visualHint.classList.toggle('hidden', !el.hintToggle.checked);
  });

  refreshHomeBestLabels();
})();
