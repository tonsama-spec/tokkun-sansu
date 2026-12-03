(() => {
  const MAX_HISTORY = 50;
  const HISTORY_KEY = 'tokkun_history';
  const GRADE_ANCHOR_KEY = 'tokkun_grade_anchor';
  const SPENT_KEY = 'tokkun_spent';

  // ショップのこうかんアイテム（cost: null は「いまのもちがね ぜんぶ」）
  const SHOP_ITEMS = [
    {
      id: 'allowance',
      label: 'パパから おこづかいを もらう',
      desc: 'たまったもちがねのぶん、パパにおこづかいをもらおう！',
      cost: null,
    },
    {
      id: 'minecraft',
      label: 'まいんくらふとで ゲームを かう',
      desc: '1000円 たまったら、なにか かってもらおう！',
      cost: 1000,
    },
  ];

  // walking-app_v2 と同じSupabaseプロジェクトを共用（テーブルのみ新規）
  const SUPABASE_URL = 'https://mcgbvijgfajoidpvivps.supabase.co';
  const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1jZ2J2aWpnZmFqb2lkcHZpdnBzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc1NDM3OTAsImV4cCI6MjA5MzExOTc5MH0.5zkum-as0wpyBxW8Bh7SPQPvwxAbJWc6N8wu2V3DCdc';
  const supa = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON) : null;
  const MODE_LABELS = {
    add10: 'たしざん１',
    add20: 'たしざん２',
    sub10: 'ひきざん１',
    sub20: 'ひきざん２',
    word10: 'ぶんしょうもんだい１',
    word20: 'ぶんしょうもんだい２',
    clock1: 'とけい１',
    clock2: 'とけい２',
  };
  const MODE_COLORS = {
    add10: '#4FC3F7',
    add20: '#26C6DA',
    sub10: '#FFA726',
    sub20: '#FF7043',
    word10: '#AB47BC',
    word20: '#7E57C2',
    clock1: '#26A69A',
    clock2: '#00897B',
  };
  // モードの種類：number=計算式, sentence=文章題, clock=いまなんじ, clockAdd=なんぷんご
  const MODE_KIND = {
    add10: 'number', add20: 'number', sub10: 'number', sub20: 'number',
    word10: 'sentence', word20: 'sentence',
    clock1: 'clock', clock2: 'clockAdd',
  };
  // 日課（毎日の3つ）に出すモード。時計・文章題はいつでも自由に遊べる追加モード扱いなので対象外
  const GRADE_MODES = {
    1: ['add10', 'add20', 'sub10', 'sub20'],
  };

  // 文章題モード：どの計算モードの数字を混ぜて使うか（疲れるので1ラウンドは短めに）
  const WORD_TEXT_SOURCES = {
    word10: ['add10', 'sub10'],
    word20: ['add20', 'sub20'],
  };
  const WORD_ROUND_LENGTH = 10;
  const WORD_NAMES = ['たかし', 'さくら', 'けんた', 'みさき', 'ゆうと', 'はなこ'];
  const WORD_ITEMS = ['りんご', 'あめ', 'えんぴつ', 'クッキー', 'おりがみ', 'シール'];
  const WORD_TEMPLATES = {
    '+': [
      '{name}くんは　{item}を　{a}こ　もっていました。あとから　{b}こ　もらいました。ぜんぶで　なんこに　なったでしょう？',
      '{name}さんは　{item}を　{a}こ　もっていました。{b}こ　ふえました。あわせて　なんこでしょう？',
      'はこの中に　{item}が　{a}こ　ありました。{b}こ　たしました。ぜんぶで　なんこでしょう？',
    ],
    '-': [
      '{name}くんは　{item}を　{a}こ　もっていました。{b}こ　たべました。のこりは　なんこでしょう？',
      '{name}さんは　{item}を　{a}こ　もっていました。ともだちに　{b}こ　あげました。のこりは　なんこでしょう？',
      'はこの中に　{item}が　{a}こ　ありました。{b}こ　つかいました。のこりは　なんこでしょう？',
    ],
  };

  function buildWordSentence(a, b, op) {
    const templates = WORD_TEMPLATES[op];
    const template = templates[randInt(0, templates.length - 1)];
    const name = WORD_NAMES[randInt(0, WORD_NAMES.length - 1)];
    const item = WORD_ITEMS[randInt(0, WORD_ITEMS.length - 1)];
    return template.replace('{name}', name).replace('{item}', item).replace('{a}', a).replace('{b}', b);
  }

  // ---------- とけい ----------
  const CLOCK_ROUND_LENGTH = 10;
  const CLOCK_ADD_OPTIONS = [30, 60, 90];

  function wrapHour(h) {
    return ((h - 1) % 12 + 12) % 12 + 1;
  }

  function timeLabel(hour, minute) {
    return minute === 0 ? `${hour}じ` : `${hour}じはん`;
  }

  function addMinutesLabel(addMin) {
    if (addMin === 30) return '30ぷん';
    if (addMin === 60) return '1じかん';
    if (addMin === 90) return '1じかん30ぷん';
    return `${addMin}ぷん`;
  }

  function addMinutesToTime(hour, minute, addMin) {
    const h = hour % 12;
    const cycle = 12 * 60;
    const totalMin = ((h * 60 + minute + addMin) % cycle + cycle) % cycle;
    let newHour = Math.floor(totalMin / 60);
    const newMinute = totalMin % 60;
    if (newHour === 0) newHour = 12;
    return { hour: newHour, minute: newMinute };
  }

  function clockChoices(hour, minute) {
    const correctLabel = timeLabel(hour, minute);
    const altMinute = minute === 0 ? 30 : 0;
    const candidateList = [
      [hour, altMinute],
      [wrapHour(hour + 1), minute],
      [wrapHour(hour - 1), minute],
      [wrapHour(hour + 1), altMinute],
      [wrapHour(hour - 1), altMinute],
      [wrapHour(hour + 2), minute],
      [wrapHour(hour - 2), minute],
    ];
    const wrongSet = new Set();
    for (const [h, m] of candidateList) {
      const label = timeLabel(h, m);
      if (label !== correctLabel) wrongSet.add(label);
      if (wrongSet.size >= 3) break;
    }
    let guard = 0;
    while (wrongSet.size < 3 && guard < 50) {
      const h = randInt(1, 12);
      const m = Math.random() < 0.5 ? 0 : 30;
      const label = timeLabel(h, m);
      if (label !== correctLabel) wrongSet.add(label);
      guard++;
    }
    return shuffle([correctLabel, ...Array.from(wrongSet)]);
  }

  function renderClockSVG(hour, minute) {
    const cx = 60, cy = 60, r = 55;
    const hourAngle = (hour % 12) * 30 + minute * 0.5;
    const minuteAngle = minute * 6;
    const hourRad = (hourAngle - 90) * Math.PI / 180;
    const minRad = (minuteAngle - 90) * Math.PI / 180;
    const hx = cx + 28 * Math.cos(hourRad);
    const hy = cy + 28 * Math.sin(hourRad);
    const mx = cx + 44 * Math.cos(minRad);
    const my = cy + 44 * Math.sin(minRad);
    let ticks = '';
    for (let i = 1; i <= 12; i++) {
      const angle = (i * 30 - 90) * Math.PI / 180;
      const tx = cx + (r - 14) * Math.cos(angle);
      const ty = cy + (r - 14) * Math.sin(angle);
      ticks += `<text x="${tx.toFixed(1)}" y="${(ty + 4).toFixed(1)}" font-size="11" text-anchor="middle" fill="#333">${i}</text>`;
    }
    return `
      <svg viewBox="0 0 120 120">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#333" stroke-width="3" />
        ${ticks}
        <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#333" stroke-width="5" stroke-linecap="round" />
        <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#333" stroke-width="3" stroke-linecap="round" />
        <circle cx="${cx}" cy="${cy}" r="4" fill="#333" />
      </svg>
    `;
  }

  // 各モードの固定問題（プリント教材より）。[a, b] で a op b を表す。重複なし。
  const PROBLEM_SETS = {
    add10: [
      [5,1],[4,2],[4,4], [3,1],[1,2],[1,4], [7,1],[7,2],[3,5], [8,1],[5,3],[4,5],
      [1,1],[2,3],[1,5], [6,1],[6,3],[2,5], [2,1],[4,3],[3,6], [4,1],[1,3],[1,6],
      [3,2],[3,3],[2,6], [5,2],[3,4],[1,7], [6,2],[2,4],[2,7], [2,2],[5,4],[1,8],
    ],
    add20: [
      [9,2],[7,6],[8,8], [8,3],[9,6],[3,8], [9,3],[5,6],[5,8], [8,4],[7,7],[7,8],
      [7,4],[9,7],[5,9], [9,4],[4,7],[4,9], [7,5],[8,7],[8,9], [9,5],[5,7],[6,9],
      [6,5],[6,7],[3,9], [8,5],[4,8],[9,9], [6,6],[6,8],[2,9], [8,6],[9,8],[7,9],
    ],
    sub10: [
      [6,1],[4,2],[5,4], [3,1],[8,2],[9,4], [9,1],[6,2],[8,5], [8,1],[9,3],[7,5],
      [2,1],[5,3],[9,5], [7,1],[7,3],[6,5], [5,1],[6,3],[8,6], [4,1],[8,3],[9,6],
      [5,2],[4,3],[7,6], [7,2],[7,4],[9,7], [3,2],[6,4],[8,7], [9,2],[8,4],[9,8],
    ],
    sub20: [
      [11,2],[15,6],[14,8], [12,3],[11,6],[15,8], [11,3],[13,6],[13,8], [12,4],[12,7],[16,8],
      [13,4],[16,7],[12,9], [11,4],[14,7],[18,9], [14,5],[11,7],[13,9], [12,5],[13,7],[16,9],
      [11,5],[15,7],[15,9], [13,5],[17,8],[11,9], [12,6],[12,8],[14,9], [14,6],[11,8],[17,9],
    ],
  };

  function buildQueueItems(key) {
    const kind = MODE_KIND[key];

    if (kind === 'sentence') {
      const items = [];
      WORD_TEXT_SOURCES[key].forEach(srcKey => {
        const op = srcKey.startsWith('add') ? '+' : '-';
        PROBLEM_SETS[srcKey].forEach(([a, b]) => items.push({ a, b, op }));
      });
      // 文章題は読む時間がかかるため、1ラウンドは短めに絞る
      return shuffle(items).slice(0, WORD_ROUND_LENGTH);
    }

    if (kind === 'clock') {
      const items = [];
      for (let hour = 1; hour <= 12; hour++) {
        [0, 30].forEach(minute => items.push({ hour, minute }));
      }
      return shuffle(items).slice(0, CLOCK_ROUND_LENGTH);
    }

    if (kind === 'clockAdd') {
      const items = [];
      for (let hour = 1; hour <= 12; hour++) {
        [0, 30].forEach(minute => {
          CLOCK_ADD_OPTIONS.forEach(addMin => items.push({ hour, minute, addMin }));
        });
      }
      return shuffle(items).slice(0, CLOCK_ROUND_LENGTH);
    }

    const op = key.startsWith('add') ? '+' : '-';
    return PROBLEM_SETS[key].map(([a, b]) => ({ a, b, op }));
  }

  const state = {
    key: 'add10',
    qIndex: 0,
    correct: 0,
    money: 0,
    currentAnswer: null,
    currentQuestionLabel: '',
    startTime: 0,
    queue: [],
    total: 0,
    mistakes: [],
  };

  const el = {
    homeScreen: document.getElementById('home-screen'),
    gameScreen: document.getElementById('game-screen'),
    resultScreen: document.getElementById('result-screen'),
    progressFill: document.getElementById('progress-fill'),
    problem: document.getElementById('problem'),
    moneyCount: document.getElementById('money-count'),
    gameStart: document.getElementById('game-start'),
    gameStartLabel: document.getElementById('game-start-label'),
    gameStartBtn: document.getElementById('game-start-btn'),
    clockFace: document.getElementById('clock-face'),
    choices: document.getElementById('choices'),
    feedback: document.getElementById('feedback'),
    backBtn: document.getElementById('back-btn'),
    retryBtn: document.getElementById('retry-btn'),
    homeBtn: document.getElementById('home-btn'),
    resultEmoji: document.getElementById('result-emoji'),
    resultTitle: document.getElementById('result-title'),
    resultDetail: document.getElementById('result-detail'),
    resultTime: document.getElementById('result-time'),
    resultMistakes: document.getElementById('result-mistakes'),
    recordsScreen: document.getElementById('records-screen'),
    recordsLinkBtn: document.getElementById('records-link-btn'),
    recordsChart: document.getElementById('records-chart'),
    recordsList: document.getElementById('records-list'),
    profileMoney: document.getElementById('profile-money'),
    shopLinkBtn: document.getElementById('shop-link-btn'),
    shopScreen: document.getElementById('shop-screen'),
    shopBackBtn: document.getElementById('shop-back-btn'),
    shopMoney: document.getElementById('shop-money'),
    shopMessage: document.getElementById('shop-message'),
    shopItems: document.getElementById('shop-items'),
    avatarGrade: document.getElementById('avatar-grade'),
    dailyTaskList: document.getElementById('daily-task-list'),
    dailyDoneMsg: document.getElementById('daily-done-msg'),
    grade1Btn: document.getElementById('grade1-btn'),
    historyScreen: document.getElementById('history-screen'),
    historyLinkBtn: document.getElementById('history-link-btn'),
    historyBackBtn: document.getElementById('history-back-btn'),
  };

  // ---------- 画面切り替え ----------
  function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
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

  function generateChoices(correct) {
    // 正解と同じ桁数の数字だけを選択肢にする（例: 9の正解に11のような桁違いを混ぜない）
    const digits = String(correct).length;
    const dMin = digits === 1 ? 0 : Math.pow(10, digits - 1);
    const dMax = Math.pow(10, digits) - 1;
    const lower = Math.max(dMin, correct - 9);
    const upper = Math.min(dMax, correct + 9);

    const choices = new Set([correct]);
    let guard = 0;
    while (choices.size < 4 && guard < 200) {
      choices.add(randInt(lower, upper));
      guard++;
    }
    guard = 0;
    while (choices.size < 4 && guard < 200) {
      choices.add(randInt(dMin, dMax));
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
  const PRAISE = ['やったね！', 'せいかい！', 'すごい！', 'その通り！', 'ピンポン！', 'ばっちり！'];
  const ENCOURAGE = ['おしい！つぎはできるよ！', 'だいじょうぶ、またチャレンジ！', 'よくかんがえたね、つぎいこう！', 'ドンマイ！つぎがんばろう！'];

  function renderProblem() {
    el.feedback.textContent = '';
    const q = state.queue[state.qIndex];
    const kind = MODE_KIND[state.key];
    let choices;

    el.clockFace.classList.add('hidden');
    el.problem.classList.toggle('sentence', kind !== 'number');

    if (kind === 'number' || kind === 'sentence') {
      const answer = q.op === '+' ? q.a + q.b : q.a - q.b;
      state.currentAnswer = answer;
      state.currentQuestionLabel = `${q.a} ${q.op} ${q.b}`;
      el.problem.textContent = kind === 'sentence' ? buildWordSentence(q.a, q.b, q.op) : `${q.a} ${q.op} ${q.b} = ?`;
      choices = generateChoices(answer);
    } else if (kind === 'clock') {
      state.currentAnswer = timeLabel(q.hour, q.minute);
      state.currentQuestionLabel = `${timeLabel(q.hour, q.minute)}の　とけい`;
      el.problem.textContent = 'いま　なんじ？';
      el.clockFace.innerHTML = renderClockSVG(q.hour, q.minute);
      el.clockFace.classList.remove('hidden');
      choices = clockChoices(q.hour, q.minute);
    } else if (kind === 'clockAdd') {
      const result = addMinutesToTime(q.hour, q.minute, q.addMin);
      state.currentAnswer = timeLabel(result.hour, result.minute);
      state.currentQuestionLabel = `${timeLabel(q.hour, q.minute)}から　${addMinutesLabel(q.addMin)}ご`;
      el.problem.textContent = `いま ${timeLabel(q.hour, q.minute)} です。${addMinutesLabel(q.addMin)}ごは　なんじ？`;
      el.clockFace.innerHTML = renderClockSVG(q.hour, q.minute);
      el.clockFace.classList.remove('hidden');
      choices = clockChoices(result.hour, result.minute);
    }

    el.choices.innerHTML = '';
    choices.forEach(value => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      if (String(value).length > 2) btn.classList.add('small-text');
      btn.textContent = value;
      btn.dataset.value = value;
      btn.addEventListener('click', () => handleAnswer(value, btn));
      el.choices.appendChild(btn);
    });
  }

  function handleAnswer(value, btnEl) {
    ensureAudio();
    // たし算・ひき算は解答速度をはかる問題なので一時停止なしで即座に次へ。
    // それ以外（文章題・とけい）は、答え合わせをしっかり見せてから次へ進む。
    const isTimed = MODE_KIND[state.key] === 'number';
    const buttons = Array.from(el.choices.querySelectorAll('.choice-btn'));
    if (!isTimed) buttons.forEach(b => { b.disabled = true; });

    if (value === state.currentAnswer) {
      state.correct++;
      state.money++;
      el.moneyCount.textContent = `¥${state.money}`;
      playCorrectSound();
      if (!isTimed) {
        btnEl.classList.add('correct');
        el.feedback.textContent = PRAISE[randInt(0, PRAISE.length - 1)];
      }
    } else {
      state.mistakes.push({ question: state.currentQuestionLabel, correct: state.currentAnswer, chosen: value });
      playWrongSound();
      if (!isTimed) {
        btnEl.classList.add('wrong');
        const correctBtn = buttons.find(b => String(b.dataset.value) === String(state.currentAnswer));
        if (correctBtn) correctBtn.classList.add('correct');
        el.feedback.textContent = ENCOURAGE[randInt(0, ENCOURAGE.length - 1)];
      }
    }

    const advance = () => {
      state.qIndex++;
      el.progressFill.style.width = `${(state.qIndex / state.total) * 100}%`;
      if (state.qIndex >= state.total) {
        endGame();
      } else {
        renderProblem();
      }
    };

    if (isTimed) {
      advance();
    } else {
      setTimeout(advance, 1200);
    }
  }

  // ---------- 結果 ----------
  function getResultMessage(correct, total) {
    const ratio = correct / total;
    if (correct === total) return { emoji: '🏆', title: 'パーフェクト！てんさい！', detail: 'ぜんぶせいかい！すごいね！' };
    if (ratio >= 0.8) return { emoji: '🎉', title: 'すごい！よくできました！', detail: `${correct}/${total}もん せいかい！` };
    if (ratio >= 0.5) return { emoji: '😊', title: 'よくがんばったね！', detail: `${correct}/${total}もん せいかい。もうすこしれんしゅうしよう！` };
    return { emoji: '💪', title: 'もういっかいチャレンジ！', detail: `${correct}/${total}もん せいかい。れんしゅうすればできるようになるよ！` };
  }

  function makeId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  // ---------- 学年（4/1で自動進級） ----------
  function schoolYearOf(date) {
    const y = date.getFullYear();
    const m = date.getMonth(); // 0=1月
    return m >= 3 ? y : y - 1; // 4月(index3)〜12月は今年度、1〜3月は前年度扱い
  }

  function loadGradeAnchor() {
    try {
      const raw = localStorage.getItem(GRADE_ANCHOR_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* fallthrough */ }
    const anchor = { grade: 1, schoolYear: schoolYearOf(new Date()) };
    localStorage.setItem(GRADE_ANCHOR_KEY, JSON.stringify(anchor));
    return anchor;
  }

  function currentGrade() {
    const anchor = loadGradeAnchor();
    const yearsPassed = schoolYearOf(new Date()) - anchor.schoolYear;
    return anchor.grade + Math.max(0, yearsPassed);
  }

  function modesForGrade(grade) {
    return GRADE_MODES[grade] || GRADE_MODES[1];
  }

  // ---------- 日課（1日3つ・できるだけ均等に出題） ----------
  function dateKey(date) {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  }

  const DAILY_TASK_COUNT = 4;

  function getDailyTaskModes() {
    const modes = modesForGrade(currentGrade());
    if (modes.length <= DAILY_TASK_COUNT) return modes;
    const restCount = modes.length - DAILY_TASK_COUNT;
    const startRest = new Date().getDate() % modes.length;
    const restIndices = new Set();
    for (let i = 0; i < restCount; i++) restIndices.add((startRest + i) % modes.length);
    return modes.filter((_, i) => !restIndices.has(i));
  }

  function fastestTimeForKey(history, key) {
    const times = history.filter(h => h.key === key && typeof h.seconds === 'number').map(h => h.seconds);
    return times.length ? Math.min(...times) : null;
  }

  function bestForKey(history, key) {
    const scores = history.filter(h => h.key === key).map(h => h.correct);
    return scores.length ? Math.max(...scores) : null;
  }

  // ---------- きろく（プレイ履歴） ----------
  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      let changed = false;
      const history = parsed.map(h => {
        if (!h.id) { changed = true; return { ...h, id: makeId() }; }
        return h;
      });
      if (changed) localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
      return history;
    } catch (e) {
      return [];
    }
  }

  function saveHistoryEntry(entry) {
    const history = loadHistory();
    history.push(entry);
    while (history.length > MAX_HISTORY) history.shift();
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    pushEntryToCloud(entry);
  }

  function deleteHistoryEntry(id) {
    const history = loadHistory().filter(h => h.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    deleteEntryFromCloud(id);
  }

  // ---------- ショップ（もちがねの利用） ----------
  function loadSpent() {
    try {
      const raw = localStorage.getItem(SPENT_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function recordSpend(amount, itemLabel) {
    const spent = loadSpent();
    spent.push({ date: new Date().toISOString(), amount, item: itemLabel });
    localStorage.setItem(SPENT_KEY, JSON.stringify(spent));
  }

  function getMoneyBalance() {
    const earned = loadHistory().reduce((sum, h) => sum + h.correct, 0);
    const spent = loadSpent().reduce((sum, s) => sum + s.amount, 0);
    return earned - spent;
  }

  // ---------- クラウド同期（Supabase） ----------
  function entryToRow(h) {
    return { id: h.id, mode_key: h.key, correct: h.correct, total: h.total, seconds: h.seconds, played_at: h.date };
  }
  function rowToEntry(r) {
    return { id: r.id, key: r.mode_key, correct: r.correct, total: r.total, seconds: r.seconds, date: r.played_at };
  }

  async function pushEntryToCloud(entry) {
    if (!supa) return;
    const { error } = await supa.from('tokkun_history').insert(entryToRow(entry));
    if (error) console.warn('きろくのクラウド保存に失敗しました', error);
  }

  async function deleteEntryFromCloud(id) {
    if (!supa) return;
    const { error } = await supa.from('tokkun_history').delete().eq('id', id);
    if (error) console.warn('きろくのクラウド削除に失敗しました', error);
  }

  // 起動時にクラウドの内容でローカルを上書き同期（別端末・ストレージ消失時の復元用）
  async function syncHistoryFromCloud() {
    if (!supa) return false;
    const { data, error } = await supa.from('tokkun_history').select('*').order('played_at');
    if (error || !data) {
      console.warn('きろくのクラウド取得に失敗しました', error);
      return false;
    }
    const history = data.map(rowToEntry);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    return true;
  }

  function modeLabel(key) { return MODE_LABELS[key] || key; }

  function renderOneChart(key, entries) {
    const data = entries.filter(h => typeof h.seconds === 'number').slice(-15);
    const color = MODE_COLORS[key] || '#999';
    if (data.length < 2) {
      return `<div class="chart-card"><h4>⏱ ${modeLabel(key)}</h4><p class="chart-empty">まだデータが足りません</p></div>`;
    }

    const W = 280, H = 110, padL = 30, padR = 8, padT = 10, padB = 22;
    const seconds = data.map(h => h.seconds);
    const minS = Math.min(...seconds);
    const maxS = Math.max(...seconds);
    const range = maxS - minS || 1;
    const xStep = data.length > 1 ? (W - padL - padR) / (data.length - 1) : 0;

    const points = data.map((h, i) => ({
      x: padL + i * xStep,
      y: padT + (H - padT - padB) * (h.seconds - minS) / range,
      date: h.date,
    }));

    const hGridLines = [0, 0.5, 1].map(f => {
      const y = padT + (H - padT - padB) * f;
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#eee" stroke-width="1" />`;
    }).join('');
    const vGridLines = points.map(p => `<line x1="${p.x.toFixed(1)}" y1="${padT}" x2="${p.x.toFixed(1)}" y2="${H - padB}" stroke="#f2f2f2" stroke-width="1" />`).join('');

    const linePoints = points.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const dots = points.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="${color}" />`).join('');

    const labelStep = Math.max(1, Math.ceil(points.length / 6));
    const dateLabels = points.map((p, i) => {
      if (i % labelStep !== 0 && i !== points.length - 1) return '';
      const d = new Date(p.date);
      const label = `${d.getMonth() + 1}/${d.getDate()}`;
      return `<text x="${p.x.toFixed(1)}" y="${H - 4}" font-size="7" fill="#999" text-anchor="middle">${label}</text>`;
    }).join('');

    return `
      <div class="chart-card">
        <h4>⏱ ${modeLabel(key)}（さいきん${data.length}かい）</h4>
        <svg viewBox="0 0 ${W} ${H}">
          ${hGridLines}
          ${vGridLines}
          <text x="2" y="${padT + 4}" font-size="8" fill="#999">${minS}秒</text>
          <text x="2" y="${H - padB}" font-size="8" fill="#999">${maxS}秒</text>
          <polyline points="${linePoints}" fill="none" stroke="${color}" stroke-width="2" opacity="0.5" />
          ${dots}
          ${dateLabels}
        </svg>
      </div>
    `;
  }

  function renderCorrectChart(key, entries) {
    const data = entries.slice(-15);
    const color = MODE_COLORS[key] || '#999';
    if (data.length < 2) {
      return `<div class="chart-card"><h4>📊 ${modeLabel(key)}</h4><p class="chart-empty">まだデータが足りません</p></div>`;
    }

    const W = 280, H = 110, padL = 30, padR = 8, padT = 10, padB = 22;
    const xStep = (W - padL - padR) / (data.length - 1);

    const points = data.map((h, i) => ({
      x: padL + i * xStep,
      y: padT + (H - padT - padB) * (1 - h.correct / h.total),
      date: h.date,
      correct: h.correct,
      total: h.total,
    }));

    const hGridLines = [0, 0.5, 1].map(f => {
      const y = padT + (H - padT - padB) * f;
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#eee" stroke-width="1" />`;
    }).join('');
    const vGridLines = points.map(p => `<line x1="${p.x.toFixed(1)}" y1="${padT}" x2="${p.x.toFixed(1)}" y2="${H - padB}" stroke="#f2f2f2" stroke-width="1" />`).join('');

    const linePoints = points.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const dots = points.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="${color}" />`).join('');

    const labelStep = Math.max(1, Math.ceil(points.length / 6));
    const dateLabels = points.map((p, i) => {
      if (i % labelStep !== 0 && i !== points.length - 1) return '';
      const d = new Date(p.date);
      const label = `${d.getMonth() + 1}/${d.getDate()}`;
      return `<text x="${p.x.toFixed(1)}" y="${H - 4}" font-size="7" fill="#999" text-anchor="middle">${label}</text>`;
    }).join('');

    return `
      <div class="chart-card">
        <h4>📊 ${modeLabel(key)}（せいかいすう・さいきん${data.length}かい）</h4>
        <svg viewBox="0 0 ${W} ${H}">
          ${hGridLines}
          ${vGridLines}
          <text x="2" y="${padT + 4}" font-size="8" fill="#999">まんてん</text>
          <text x="2" y="${H - padB}" font-size="8" fill="#999">0もん</text>
          <polyline points="${linePoints}" fill="none" stroke="${color}" stroke-width="2" opacity="0.5" />
          ${dots}
          ${dateLabels}
        </svg>
      </div>
    `;
  }

  function renderSpeedCharts(history) {
    const allKeys = Object.keys(MODE_LABELS);
    const timeTrackedKeys = allKeys.filter(k => MODE_KIND[k] === 'number');
    const countOnlyKeys = allKeys.filter(k => MODE_KIND[k] !== 'number');
    const timeHtml = timeTrackedKeys.map(key => renderOneChart(key, history.filter(h => h.key === key))).join('');
    const countHtml = countOnlyKeys.map(key => renderCorrectChart(key, history.filter(h => h.key === key))).join('');
    el.recordsChart.innerHTML = timeHtml + countHtml;
  }

  function renderProfileScreen() {
    const history = loadHistory();

    el.avatarGrade.textContent = `${currentGrade()}ねんせい`;

    const todayKey = dateKey(new Date());
    const playedTodayByMode = new Set(
      history.filter(h => dateKey(new Date(h.date)) === todayKey).map(h => h.key)
    );
    const todaysModes = getDailyTaskModes();

    el.dailyTaskList.innerHTML = todaysModes.map(m => {
      const done = playedTodayByMode.has(m);
      return `
        <div class="daily-task-row ${done ? 'done' : ''}" data-key="${m}">
          <span class="daily-task-check">${done ? '☑' : '☐'}</span>
          <span class="daily-task-label">${modeLabel(m)}をする</span>
        </div>
      `;
    }).join('');
    const allDone = todaysModes.length > 0 && todaysModes.every(m => playedTodayByMode.has(m));
    el.dailyDoneMsg.classList.toggle('hidden', !allDone);

    el.profileMoney.textContent = `¥${getMoneyBalance()}`;
  }

  let pendingShopId = null;

  function renderShopScreen() {
    const balance = getMoneyBalance();
    el.shopMoney.textContent = `¥${balance}`;

    el.shopItems.innerHTML = SHOP_ITEMS.map(item => {
      const isFreeAmount = item.cost === null;
      const cost = isFreeAmount ? balance : item.cost;
      const affordable = cost > 0 && balance >= cost;
      const btnLabel = isFreeAmount ? 'こうかんする' : `¥${item.cost}`;

      if (item.id === pendingShopId) {
        const confirmBody = isFreeAmount ? `
              <p>いくら もらう？（いま ¥${balance}）</p>
              <div class="shop-amount-row">
                <input type="number" id="shop-amount-input" class="shop-amount-input" min="1" max="${balance}" value="${balance}">
                <span>円</span>
              </div>
              <div class="shop-confirm-buttons">
                <button class="shop-confirm-yes" data-id="${item.id}">こうかんする</button>
                <button class="shop-confirm-no" data-id="${item.id}">キャンセル</button>
              </div>
            ` : `
              <p>¥${cost} つかって こうかんしますか？</p>
              <div class="shop-confirm-buttons">
                <button class="shop-confirm-yes" data-id="${item.id}">はい</button>
                <button class="shop-confirm-no" data-id="${item.id}">いいえ</button>
              </div>
            `;
        return `
          <div class="shop-item">
            <div class="shop-item-main">
              <div class="shop-item-info"><div class="shop-item-label">${item.label}</div></div>
            </div>
            <div class="shop-item-confirm">${confirmBody}</div>
          </div>
        `;
      }

      const needMsg = !affordable ? `<div class="shop-item-need">あと ¥${cost - balance} たりないよ</div>` : '';
      return `
        <div class="shop-item">
          <div class="shop-item-main">
            <div class="shop-item-info">
              <div class="shop-item-label">${item.label}</div>
              <div class="shop-item-desc">${item.desc}</div>
              ${needMsg}
            </div>
            <button class="shop-item-btn" data-id="${item.id}" ${affordable ? '' : 'disabled'}>${btnLabel}</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderCharts() {
    renderSpeedCharts(loadHistory());
  }

  let pendingDeleteId = null;

  function renderHistoryList() {
    const history = loadHistory();

    if (history.length === 0) {
      el.recordsList.innerHTML = '<p class="records-empty">まだきろくがありません。れんしゅうしてみよう！</p>';
      return;
    }

    el.recordsList.innerHTML = history.slice().reverse().map(h => {
      if (h.id === pendingDeleteId) {
        return `
          <div class="record-row record-row-confirm">
            <span>このきろくをけしますか？</span>
            <button class="record-confirm-yes" data-id="${h.id}">はい</button>
            <button class="record-confirm-no" data-id="${h.id}">いいえ</button>
          </div>
        `;
      }
      const ratio = h.correct / h.total;
      const emoji = ratio === 1 ? '🏆' : ratio >= 0.8 ? '🎉' : ratio >= 0.5 ? '😊' : '💪';
      const dateStr = new Date(h.date).toLocaleString('ja-JP', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      const timeStr = typeof h.seconds === 'number' ? `<div class="record-time">${h.seconds}秒</div>` : '';
      return `
        <div class="record-row">
          <div class="record-info">
            <div class="record-mode">${emoji} ${modeLabel(h.key)}</div>
            <div class="record-date">${dateStr}</div>
          </div>
          <div class="record-score-wrap">
            <div class="record-score">${h.correct}/${h.total}</div>
            ${timeStr}
            <div class="record-bar"><div class="record-bar-fill" style="width:${ratio * 100}%"></div></div>
          </div>
          <button class="record-delete-btn" data-id="${h.id}" aria-label="このきろくをけす">🗑</button>
        </div>
      `;
    }).join('');
  }

  function refreshHomeBestLabels() {
    const history = loadHistory();
    document.querySelectorAll('.mode-fastest').forEach(elm => {
      const key = elm.dataset.modeKey;
      const fastest = fastestTimeForKey(history, key);
      elm.textContent = fastest === null ? 'さいそく: -' : `さいそく: ${fastest}秒`;
    });
    document.querySelectorAll('.mode-score').forEach(elm => {
      const key = elm.dataset.modeKey;
      const best = bestForKey(history, key);
      const total = buildQueueItems(key).length;
      elm.textContent = best === null ? 'ベスト: -' : `ベスト: ${best}/${total}`;
    });
  }

  function renderMistakes() {
    if (state.mistakes.length === 0) {
      el.resultMistakes.innerHTML = '<p class="result-mistakes-empty">🎉 まちがいなし！パーフェクト！</p>';
      return;
    }
    el.resultMistakes.innerHTML = `
      <p class="result-mistakes-title">まちがえたもんだい（${state.mistakes.length}こ）</p>
      <div class="result-mistakes-list">
        ${state.mistakes.map(m => `
          <div class="mistake-row">
            <span class="mistake-problem">${m.question} → ${m.correct}</span>
            <span class="mistake-chosen">こたえたのは ${m.chosen}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  function endGame() {
    const seconds = Math.round((Date.now() - state.startTime) / 100) / 10;
    const { emoji, title, detail } = getResultMessage(state.correct, state.total);
    el.resultEmoji.textContent = emoji;
    el.resultTitle.textContent = title;
    const prevBest = bestForKey(loadHistory(), state.key);
    const improved = prevBest === null || state.correct > prevBest;
    saveHistoryEntry({ id: makeId(), date: new Date().toISOString(), key: state.key, correct: state.correct, total: state.total, seconds });
    el.resultDetail.textContent = improved ? `${detail} （ベストきろく更新！）` : detail;
    el.resultTime.textContent = MODE_KIND[state.key] !== 'number' ? '' : `かかった時間: ${seconds}秒`;
    renderMistakes();
    showScreen(el.resultScreen);
  }

  // ---------- ゲーム開始 ----------
  function startGame(key) {
    state.key = key;
    state.queue = shuffle(buildQueueItems(key));
    state.total = state.queue.length;
    state.qIndex = 0;
    state.correct = 0;
    state.money = 0;
    state.mistakes = [];
    el.moneyCount.textContent = '¥0';
    el.progressFill.style.width = '0%';
    el.gameStartLabel.textContent = `${modeLabel(key)}　ぜんぶで${state.total}もん`;
    el.gameStart.classList.remove('hidden');
    el.problem.classList.add('hidden');
    el.clockFace.classList.add('hidden');
    el.choices.classList.add('hidden');
    showScreen(el.gameScreen);
  }

  function beginRound() {
    state.startTime = Date.now();
    el.gameStart.classList.add('hidden');
    el.problem.classList.remove('hidden');
    el.choices.classList.remove('hidden');
    renderProblem();
  }

  // ---------- イベント ----------
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      ensureAudio();
      startGame(btn.dataset.key);
    });
  });

  function goToHomeScreen() {
    refreshHomeBestLabels();
    renderCharts();
    showScreen(el.homeScreen);
  }

  el.backBtn.addEventListener('click', goToHomeScreen);

  el.gameStartBtn.addEventListener('click', () => {
    ensureAudio();
    beginRound();
  });

  el.retryBtn.addEventListener('click', () => startGame(state.key));

  el.homeBtn.addEventListener('click', goToHomeScreen);

  el.recordsLinkBtn.addEventListener('click', () => {
    renderProfileScreen();
    showScreen(el.recordsScreen);
  });

  el.grade1Btn.addEventListener('click', goToHomeScreen);

  el.dailyTaskList.addEventListener('click', (e) => {
    const row = e.target.closest('.daily-task-row');
    if (!row) return;
    ensureAudio();
    startGame(row.dataset.key);
  });

  el.shopLinkBtn.addEventListener('click', () => {
    pendingShopId = null;
    el.shopMessage.classList.add('hidden');
    renderShopScreen();
    showScreen(el.shopScreen);
  });

  el.shopBackBtn.addEventListener('click', () => {
    renderProfileScreen();
    showScreen(el.recordsScreen);
  });

  el.shopItems.addEventListener('click', (e) => {
    const buyBtn = e.target.closest('.shop-item-btn');
    if (buyBtn) {
      pendingShopId = buyBtn.dataset.id;
      renderShopScreen();
      return;
    }
    const yesBtn = e.target.closest('.shop-confirm-yes');
    if (yesBtn) {
      const item = SHOP_ITEMS.find(i => i.id === yesBtn.dataset.id);
      const balance = getMoneyBalance();
      let cost = item.cost;
      if (item.cost === null) {
        const input = document.getElementById('shop-amount-input');
        cost = Math.floor(Number(input && input.value) || 0);
        cost = Math.max(1, Math.min(balance, cost));
      }
      if (cost > 0) {
        recordSpend(cost, item.label);
        el.shopMessage.textContent = `🎉 ¥${cost}で「${item.label}」と こうかんしたよ！`;
        el.shopMessage.classList.remove('hidden');
      }
      pendingShopId = null;
      renderShopScreen();
      return;
    }
    const noBtn = e.target.closest('.shop-confirm-no');
    if (noBtn) {
      pendingShopId = null;
      renderShopScreen();
    }
  });

  el.historyLinkBtn.addEventListener('click', () => {
    pendingDeleteId = null;
    renderHistoryList();
    showScreen(el.historyScreen);
  });

  el.historyBackBtn.addEventListener('click', () => {
    refreshHomeBestLabels();
    renderCharts();
    showScreen(el.homeScreen);
  });

  el.recordsList.addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('.record-delete-btn');
    if (deleteBtn) {
      pendingDeleteId = deleteBtn.dataset.id;
      renderHistoryList();
      return;
    }
    const yesBtn = e.target.closest('.record-confirm-yes');
    if (yesBtn) {
      deleteHistoryEntry(yesBtn.dataset.id);
      pendingDeleteId = null;
      renderHistoryList();
      return;
    }
    const noBtn = e.target.closest('.record-confirm-no');
    if (noBtn) {
      pendingDeleteId = null;
      renderHistoryList();
    }
  });

  refreshHomeBestLabels();
  renderProfileScreen();
  showScreen(el.recordsScreen);

  syncHistoryFromCloud().then(ok => {
    if (!ok) return;
    refreshHomeBestLabels();
    renderProfileScreen();
  });
})();
