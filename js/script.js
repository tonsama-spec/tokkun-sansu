(() => {
  // ---------- さいしょに：エラーを画面に出せるようにする ----------
  // 画面の初期状態は「よみこみちゅう…」なので、ここから下のどこかで例外が出ると
  // そのまま固まって見える。原因がわからないまま止まるのをふせぐため、
  // なにが起きたかを必ず画面に出す。（el の組み立て前でも動くようDOMを直接さわる）
  function paintFatalError(detail) {
    const screen = document.getElementById('loading-screen');
    const box = document.getElementById('loading-message');
    const retry = document.getElementById('loading-retry-btn');
    // 起動が終わって遊べているなら、あとから出たエラーで画面を書きかえない
    if (!box || !screen || !screen.classList.contains('active')) return;
    box.innerHTML = '⚠ うまく ひらけませんでした'
      + '<br><span class="loading-sub">したの もじを パパに みせてね</span>'
      + '<br><span class="loading-detail"></span>';
    const slot = box.querySelector('.loading-detail');
    if (slot) slot.textContent = String(detail || '(詳細不明)');
    if (retry) {
      retry.classList.remove('hidden');
      // ボタンの配線より前で死んでいてもおしなおせるようにしておく
      retry.onclick = () => location.reload();
    }
  }
  window.addEventListener('error', e => {
    paintFatalError((e.message || 'error') + ' @ ' + (e.filename || '?') + ':' + (e.lineno || '?'));
  });
  window.addEventListener('unhandledrejection', e => {
    const r = e.reason;
    paintFatalError('Promise: ' + ((r && (r.message || r.error_description)) || r));
  });

  const HISTORY_PAGE_SIZE = 1000; // 1回の よみこみで とる 件数（Supabase の 1回の 上限）
  const MAX_HISTORY_ROWS = 50;   // 「きろく」の 画面に ならべる 件数
  // データはすべてクラウド（Supabase）で管理する。どの端末で開いても同じ内容になるようにするため、
  // ブラウザのローカル保存（localStorage）は「むかしのデータを1回だけクラウドへ引っこす」ときしか使わない。
  // ここはその引っこし元のキー。くわしくは migrateLegacyLocalDataOnce() を見ること。
  const LEGACY_KEYS = {
    history: 'tokkun_history',
    gradeAnchor: 'tokkun_grade_anchor',
    spent: 'tokkun_spent',
    earnedTotal: 'tokkun_earned_total',
    dailyBonus: 'tokkun_daily_bonus_dates',
    dailyTask: 'tokkun_daily_task_modes',
    kanjiStats: 'tokkun_kanji_stats',
    kanjiLearned: 'tokkun_kanji_learned',
  };
  // 引っこしが終わった端末につける目印（これがあれば二度とローカルを読まない）
  const MIGRATED_FLAG = 'tokkun_migrated_to_cloud_v1';

  // もちがねに たせる おかねの しゅるい（ショップの「おこづかいを ついか」）。
  // 台帳には earn の行として「gift:おとしだま」のように 入れる。問題で かせいだ ぶん（reason はモード名）と 見わける ため。
  const GIFT_REASON_PREFIX = 'gift:';
  const GIFT_KINDS = ['おとしだま', 'おこづかい', 'そのほか'];
  const GIFT_MAX_AMOUNT = 1000000; // けたの 打ちまちがい よけ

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

  // ---------- データのいれもの（クラウドの内容をそのまま持つ） ----------
  // 画面の描画はどこからでもすぐ呼べたほうが書きやすいので、起動時に1回だけクラウドから
  // まとめて読みこんで、このcacheを「いまのデータ」として見る。
  // 変更するときは cache を書きかえてから、すぐクラウドへ送る（送信に失敗したら画面に帯を出す）。
  // ＝ 画面に出ているものは、かならずクラウドにあるものと同じ。
  const cache = {
    history: [],       // tokkun_history（プレイ履歴・古い順）
    kanjiStats: {},    // tokkun_kanji_stats（かんじ せいせき）
    kanjiLearned: {},  // tokkun_kanji_learned（ならった かんじ）
    ledger: [],        // tokkun_money_ledger（おかねの増減・古い順）
    params: [],        // tokkun_param_ledger（六角形パラメータの増分・古い順）
    state: {},         // tokkun_state（学年・きょうのもくひょう・日課ボーナス受取日）
    mistakes: [],      // tokkun_mistakes（まだ復習していない、まちがえた問題）
    // tokkun_round_details（きろく1件ぶんの「1問ずつの中み」）。
    // 50件ぜんぶを起動時に読むと重いので、ここだけは「タップした1件を そのとき読む」。
    // { きろくのid: [{q,a,c,ok,s}, ...] }。読んで見つからなかったときは null を入れておく（二度読みしない目印）。
    roundDetails: {},
  };

  function reportSaveError(what, error) {
    console.warn(`${what}のクラウド保存に失敗しました`, error);
    const banner = document.getElementById('save-error-banner');
    if (banner) banner.classList.remove('hidden');
  }

  // 保存は「成功したかどうか」を返す（引っこしのときに、成功した場合だけ目印をつけたいため）
  async function cloudUpsert(table, row, what) {
    if (!supa) { reportSaveError(what, 'つうしんの じゅんびが できていません'); return false; }
    const { error } = await supa.from(table).upsert(row);
    if (error) { reportSaveError(what, error); return false; }
    return true;
  }

  async function cloudDeleteById(table, id, what) {
    if (!supa) { reportSaveError(what, 'つうしんの じゅんびが できていません'); return false; }
    const { error } = await supa.from(table).delete().eq('id', id);
    if (error) { reportSaveError(what, error); return false; }
    return true;
  }

  // ---------- 小さな設定（tokkun_state） ----------
  function getState(key, fallback) {
    const v = cache.state[key];
    return v === undefined || v === null ? fallback : v;
  }

  function setState(key, value) {
    cache.state[key] = value;
    cloudUpsert('tokkun_state', { key, value, updated_at: new Date().toISOString() }, 'せってい');
  }

  // ---------- おかねの台帳（tokkun_money_ledger） ----------
  // もちがね ＝ もらった合計 － つかった合計。
  // 「合計額」を1つの数字で持つと、2台の端末で遊んだときに かた方の加算が消えてしまうので、
  // 1回ぶんずつの行としてためる。
  function addMoneyEntry(kind, amount, reason) {
    if (!(amount > 0)) return;
    const row = { id: makeId(), kind, amount, reason: reason || null, created_at: new Date().toISOString() };
    cache.ledger.push(row);
    cloudUpsert('tokkun_money_ledger', row, 'おかねのきろく');
  }

  function ledgerSum(kind) {
    return cache.ledger.filter(r => r.kind === kind).reduce((sum, r) => sum + r.amount, 0);
  }

  // 通信がつながらないまま返事が来ないと、画面が「よみこみちゅう…」のまま
  // 永久に止まってしまう。かならず時間で打ち切る。
  function withTimeout(promise, ms, label) {
    return Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error(label + ' timeout ' + ms + 'ms')), ms)),
    ]);
  }

  // よみこみに失敗した理由をおぼえておき、エラー画面に出す（原因しらべ用）
  let lastLoadError = '';

  // きろく1ページぶん（古い順）。range は 0はじまりの「何件めから 何件めまで」。
  function fetchHistoryPage(from) {
    return supa.from('tokkun_history').select('*')
      .order('played_at').order('id').range(from, from + HISTORY_PAGE_SIZE - 1);
  }

  // レベルは「いままでの さいこう記録」で きまるので、きろくは ぜんぶ よみこむ（古い順）。
  //
  // 遊ぶほど きろくは ふえつづける（日課が1日10こ＝年3650件）。
  // 1ページずつ 順ばんに 取ると、件数ぶんだけ つうしんの 往復が ふえて、
  // 2万件では 21往復＝回線しだいで よみこみの 15秒うちきり（loadAllFromCloud）に とどいてしまう。
  // そこで
  //   ① さきに 件数だけ きく（1往復）
  //   ② いるページを ぜんぶ 同時に 取る（まとめて1往復ぶんの 待ち時間）
  // の2段がまえにして、件数が ふえても 待ち時間が ふえないようにしてある。
  async function fetchAllHistory() {
    const { count, error: countError } = await supa.from('tokkun_history')
      .select('id', { count: 'exact', head: true });
    // 件数が とれなかった ときは、むかしながらの「1ページずつ」に もどす（取りこぼすよりは おそいほうがよい）
    if (countError || typeof count !== 'number') return fetchAllHistorySerially();

    // 取っている あいだに ほかの 端末で 1回 あそばれる ことが あるので、1ページ 多めに 取る
    const pages = Math.floor(count / HISTORY_PAGE_SIZE) + 1;
    const results = await Promise.all(
      Array.from({ length: pages }, (_, i) => fetchHistoryPage(i * HISTORY_PAGE_SIZE))
    );
    const bad = results.find(r => r.error || !r.data);
    if (bad) return { data: null, error: bad.error };

    // ページを 取って いる あいだに 行が ふえたり 消えたり すると、
    // 何件めから 何件めまで が ずれて おなじ行が 2回 来る ことが ある。id で まとめて ふせぐ。
    const seen = new Set();
    const all = [];
    results.forEach(r => r.data.forEach(row => {
      if (seen.has(row.id)) return;
      seen.add(row.id);
      all.push(row);
    }));
    return { data: all, error: null };
  }

  // 件数が とれなかった ときの よび。おわりが 来るまで 1ページずつ 取る。
  async function fetchAllHistorySerially() {
    const all = [];
    for (;;) {
      const { data, error } = await fetchHistoryPage(all.length);
      if (error || !data) return { data: null, error };
      all.push(...data);
      if (data.length < HISTORY_PAGE_SIZE) return { data: all, error: null };
    }
  }

  // ---------- 起動時のよみこみ ----------
  // 1つでも失敗したら false を返す（空っぽのまま遊ばせて、クラウドを上書きして壊すのをふせぐ）
  async function loadAllFromCloud() {
    if (!supa) return false;
    const [history, stats, learned, ledger, stateRows] = await withTimeout(Promise.all([
      fetchAllHistory(),
      supa.from('tokkun_kanji_stats').select('*'),
      supa.from('tokkun_kanji_learned').select('*'),
      supa.from('tokkun_money_ledger').select('*').order('created_at'),
      supa.from('tokkun_state').select('*'),
    ]), 15000, 'クラウドのよみこみ');
    const names = ['tokkun_history', 'tokkun_kanji_stats', 'tokkun_kanji_learned', 'tokkun_money_ledger', 'tokkun_state'];
    const rows = [history, stats, learned, ledger, stateRows];
    const idx = rows.findIndex(r => r.error || !r.data);
    if (idx >= 0) {
      const err = rows[idx].error;
      console.warn('クラウドからのよみこみに失敗しました', names[idx], err);
      lastLoadError = names[idx] + ': ' + ((err && (err.message || err.hint)) || 'データなし');
      return false;
    }
    cache.history = history.data.map(rowToEntry);
    cache.kanjiStats = {};
    stats.data.forEach(r => { cache.kanjiStats[r.kanji] = { seen: r.seen, correct: r.correct }; });
    cache.kanjiLearned = {};
    learned.data.forEach(r => { cache.kanjiLearned[r.kanji] = { learned: r.learned, updatedAt: r.updated_at }; });
    cache.ledger = ledger.data.map(r => ({ id: r.id, kind: r.kind, amount: r.amount, reason: r.reason, created_at: r.created_at }));
    cache.state = {};
    stateRows.data.forEach(r => { cache.state[r.key] = r.value; });
    // パラメータ・まちがえた問題は失敗しても遊べるので、おそくても起動をとめない
    await withTimeout(loadParamsFromCloud(), 10000, 'パラメータのよみこみ')
      .catch(e => console.warn('パラメータのよみこみをあきらめました', e));
    await withTimeout(loadMistakesFromCloud(), 10000, 'まちがえた問題のよみこみ')
      .catch(e => console.warn('まちがえた問題のよみこみをあきらめました', e));
    return true;
  }

  // 復習（マイページの「🔁 復習する」）用に、まだ復習していない「まちがえた問題」を持っておく。
  // あとから足したテーブルなので、db/schema.sql をまだ実行していない端末でも
  // アプリ全体が起動できなくならないようにする（失敗しても遊べる）。
  async function loadMistakesFromCloud() {
    cache.mistakes = [];
    if (!supa) return;
    const { data, error } = await supa.from('tokkun_mistakes').select('*').order('created_at');
    if (error || !data) {
      console.warn('まちがえた問題のよみこみに失敗しました（db/schema.sql を実行したか確認してください）', error);
      return;
    }
    cache.mistakes = data.map(r => ({ id: r.id, modeKey: r.mode_key, question: r.question, createdAt: r.created_at }));
  }

  // パラメータだけは「失敗しても遊べる」ようにしてある。
  // あとから足したテーブルなので、db/schema.sql をまだ実行していない端末でも
  // アプリ全体が起動できなくならないようにするため（保存に失敗したときは画面の帯で知らせる）。
  async function loadParamsFromCloud() {
    cache.params = [];
    if (!supa) return;
    const { data, error } = await supa.from('tokkun_param_ledger').select('*').order('created_at');
    if (error || !data) {
      console.warn('パラメータのよみこみに失敗しました（db/schema.sql を実行したか確認してください）', error);
      return;
    }
    cache.params = data.map(r => ({
      id: r.id, grade: r.grade, axis: r.axis, mode_key: r.mode_key, points: r.points, created_at: r.created_at,
    }));
  }

  const MODE_LABELS = {
    add10: 'たしざん１',
    add20: 'たしざん２',
    addStep1: 'たしざん３',
    addStep2: 'たしざん４',
    sub10: 'ひきざん１',
    sub20: 'ひきざん２',
    word10: 'ぶんしょうもんだい１',
    word20: 'ぶんしょうもんだい２',
    clock1: 'とけい１',
    clock2: 'とけい２',
    clock3: 'とけい３',
    kanji1: 'かんじ１',
    coin1: 'おかね１',
    coin2: 'おかね２',
    kanji2: 'かんじ１',
    kanji3: 'かんじ１',
    kotoba1: 'ことば１',
    kotoba2: 'ことば２',
    kukuY2: 'かけざん１', kuku2: 'かけざん２', kukuB2: 'かけざん３',
    kukuYB2: 'かけざん１', // 2027-01-02 だけ あった モード（6〜9のだんを 読む）。きろくの 名まえを 出す ために のこす
    hissan1: 'ひっ算１',
    hissan2: 'ひっ算２',
    clock4: 'とけい１',
    clock5: 'とけい２',
    clock6: 'とけい３',
    kanjiWord1: 'かんじ２',
    kanjiWord2: 'かんじ２',
    kanjiWord3: 'かんじ２',
    dokkai1: 'よみとり１',
    dokkai2: 'よみとり２',
  };
  const MODE_COLORS = {
    add10: '#4FC3F7',
    add20: '#26C6DA',
    addStep1: '#29B6F6',
    addStep2: '#0288D1',
    sub10: '#FFA726',
    sub20: '#FF7043',
    word10: '#AB47BC',
    word20: '#7E57C2',
    clock1: '#26A69A',
    clock2: '#00897B',
    clock3: '#00695C',
    kanji1: '#795548',
    coin1: '#FFC107',
    coin2: '#7CB342',
    kanji2: '#6D4C41',
    kanji3: '#5D4037',
    kotoba1: '#EC407A',
    kotoba2: '#AD1457',
    kukuY2: '#8E24AA', kukuYB2: '#8E24AA', kuku2: '#5C6BC0', kukuB2: '#3949AB',
    hissan1: '#1E88E5',
    hissan2: '#FB8C00',
    clock4: '#4DB6AC',
    clock5: '#009688',
    clock6: '#00796B',
    kanjiWord1: '#43A047',
    kanjiWord2: '#2E7D32',
    kanjiWord3: '#1B5E20',
    dokkai1: '#D81B60',
    dokkai2: '#AD1457',
  };
  // モードの種類：number=計算式, sentence=文章題, clock=いまなんじ（じ・じはん）, clockAdd=なんぷんご（じ・じはん）,
  //   clockSet=とけいをあわせる, clockMin=なんじなんぷん（2年生）, clockAddMin=じかんのけいさん（2年生）,
  //   hissan=ひっ算（たてに組んだ式）, kanji=かんじ穴あき, coin=こうかできんがくをつくる, kotoba=ことば（4たく）,
  //   kanjiWord=かんじレベル２（じゅくごの読み方を4択でえらぶ）,
  //   stepAdd=おなじ数ずつ たしていく（2＋2→4＋2→6＋2。かけ算の じゅんび）
  const MODE_KIND = {
    add10: 'number', add20: 'number', sub10: 'number', sub20: 'number',
    addStep1: 'stepAdd', addStep2: 'stepAdd',
    word10: 'sentence', word20: 'sentence',
    clock1: 'clock', clock2: 'clockAdd', clock3: 'clockSet',
    kanji1: 'kanji',
    coin1: 'coin',
    coin2: 'coin',
    kanji2: 'kanji',
    kanji3: 'kanji',
    kotoba1: 'kotoba',
    kotoba2: 'kotoba',
    kukuY2: 'kukuYomi', // 九九を 声に 出して 読む（こたえは えらばない）
    kuku2: 'number', kukuB2: 'number',
    hissan1: 'hissan', hissan2: 'hissan',
    clock4: 'clockMin', clock5: 'clockMin',
    clock6: 'clockAddMin',
    kanjiWord1: 'kanjiWord', kanjiWord2: 'kanjiWord', kanjiWord3: 'kanjiWord',
    dokkai1: 'dokkai', dokkai2: 'dokkai',
  };
  // とけい４・５で出す「分」のきざみ。5＝5分ごと、1＝1分ごと（1のときは5の倍数を出さない）
  const CLOCK_MIN_STEP = { clock4: 5, clock5: 1 };
  // 1ラウンド（そのモードの問題を全部ときおわる）ごとにもらえるお金（円）。
  // むかしは「1問せいかいごとに1〜3円」だったが、たしざん・ひきざんは1ラウンドの問題が多くて
  // もらいすぎになったので、どのモードも「ときおわったら5円」の固定にした。
  const MONEY_PER_ROUND = 5;
  // ステータス（見習い〜マスター）の対象モード。新しいモードを追加するときはここにも必ず追加する。
  // かんじだけは「おぼえた字の数」でレベルが決まる（STATUS_LEVEL_STRATEGYのmastery）。それ以外はタイム（はやさ）で決まる。
  const STATUS_MODE_KEYS = ['add10', 'add20', 'addStep1', 'addStep2', 'sub10', 'sub20', 'word10', 'word20', 'clock1', 'clock2', 'clock3', 'coin1', 'kanji1', 'kotoba1', 'kanji2', 'kanji3', 'kuku2', 'hissan1', 'hissan2', 'clock4', 'clock5', 'clock6', 'coin2', 'kanjiWord1', 'kanjiWord2', 'kanjiWord3', 'dokkai1', 'dokkai2', 'kotoba2'];
  // 九九を 読む モードは、さいごまで 読んだ 回数（1回で 1つ 上がる）。
  const STUDY_MODE_KEYS = new Set(); // 3〜6年の「１」。中みは STUDY_QUESTS
  const STUDY_MAX_MISTAKES = 2;      // これより 多く まちがえた 回は、レベルに 数えない
  const STATUS_LEVEL_STRATEGY = { kanji1: 'mastery', kanji2: 'mastery', kanji3: 'mastery', kukuY2: 'rounds' };
  // かんじのレベルアップ条件（おぼえた字の数）。レベルが10段階になったので9個ずつ（Lv.2〜Lv.10）。
  const KANJI_LEVEL_THRESHOLDS = [9, 18, 27, 36, 44, 53, 62, 71, 80];
  const KANJI_LEVEL_THRESHOLDS_G2 = [18, 36, 53, 71, 89, 107, 124, 142, 160];
  const KANJI_LEVEL_THRESHOLDS_G3 = [22, 44, 67, 89, 111, 133, 156, 178, 200];
  const KANJI_LEVEL_THRESHOLDS_G4 = [22, 45, 67, 90, 112, 135, 157, 180, 202];
  const KANJI_LEVEL_THRESHOLDS_G5 = [21, 43, 64, 86, 107, 129, 150, 172, 193];
  const KANJI_LEVEL_THRESHOLDS_G6 = [21, 42, 64, 85, 106, 127, 149, 170, 191];
  // 学年ごとのモード一覧（マイページ・ホームの学年タブなどで使う）（合計レベル・とっくんの見た目はSTATUS_MODE_KEYS全体で計算）。
  const GRADE_STATUS_KEYS = {
    1: ['add10', 'add20', 'addStep1', 'addStep2', 'sub10', 'sub20', 'word10', 'word20', 'clock1', 'clock2', 'clock3', 'coin1', 'kanji1', 'kotoba1', 'kanjiWord1', 'dokkai1'],
    2: ['kukuY2', 'kuku2', 'kukuB2', 'hissan1', 'hissan2', 'clock4', 'clock5', 'clock6', 'coin2', 'kanji2', 'kanjiWord2', 'dokkai2', 'kotoba2'],
    3: ['kanji3', 'kanjiWord3'],
  };
  // 学年（1〜6）。ここに 足すと 学年タブ・まなびのもりの すべてに 出る。
  const GRADE_STATUS_LABELS = {
    1: '1ねんせい', 2: '2ねんせい', 3: '3ねんせい',
    4: '4ねんせい', 5: '5ねんせい', 6: '6ねんせい',
  };
  const MAX_GRADE = 6;
  // クエスト（たたかう モード）が ある 学年だけを 返す。
  // 学年は 6年まで あるが、たたかう モードは まだ 1〜3年ぶんしか 無いので、
  // マイページ・ホームの 学年タブは この 一覧に しぼる。
  //（学習コンテンツ＝まなびのもりは 6年まで あるので、そちらは learnKeysFor を つかう）
  function questGrades() {
    return Object.keys(GRADE_STATUS_LABELS).map(Number)
      .filter(g => (GRADE_STATUS_KEYS[g] || []).length > 0);
  }
  // クエストが 無い 学年を えらんで しまった ときは、いちばん 近い 下の 学年に よせる
  function clampQuestGrade(grade) {
    const list = questGrades();
    if (list.indexOf(grade) >= 0) return grade;
    const lower = list.filter(g => g <= grade);
    return lower.length ? lower[lower.length - 1] : (list[0] || 1);
  }
  // ホーム画面の「きょうか」タブ。モードがふえてきたので、さんすう／こくごでサブメニューに分ける。
  // 新しいモードを追加するときはここにも必ず追加する。
  const MODE_GENRE = {
    add10: 'math', add20: 'math', addStep1: 'math', addStep2: 'math', sub10: 'math', sub20: 'math',
    word10: 'math', word20: 'math',
    clock1: 'math', clock2: 'math', clock3: 'math',
    coin1: 'math',
    kukuY2: 'math', kuku2: 'math', kukuB2: 'math', hissan1: 'math', hissan2: 'math',
    clock4: 'math', clock5: 'math', clock6: 'math', coin2: 'math',
    kanji1: 'kokugo', kanjiWord1: 'kokugo', kotoba1: 'kokugo', dokkai1: 'kokugo',
    kanji2: 'kokugo', kanjiWord2: 'kokugo', dokkai2: 'kokugo', kotoba2: 'kokugo',
    kanji3: 'kokugo', kanjiWord3: 'kokugo',
  };
  const GENRE_ORDER = ['math', 'kokugo'];
  const GENRE_LABELS = { math: '🧮 さんすう', kokugo: '📘 こくご' };
  // ============================================================
  // まなびのもり（べんきょう だけ する メニュー）
  // ------------------------------------------------------------
  // クエスト（たたかう モード）とは 入口を 分けて ある。
  // 入口は マイページの「🌲 まなびのもり」ボタンだけで、ホーム画面には 出さない
  //（「きょうは べんきょうだけ」の ときに 敵のカードを 通らずに 行けるように するため）。
  // 専用の 画面を もつ ものを ふやす ときは LEARN_INFO と GRADE_LEARN_FIXED の 両方に 足すこと。
  // データで つくる 題材（レッスン）は js/learn-data-g*.js に 書くだけで よい。
  // ============================================================
  const LEARN_INFO = {
    kuku:   { name: '九九を　まなぼう',   sub: 'まるの かずを ならべて、だんごとに たしかめる',   icon: '🔢', sprite: 'abacus' },
    hissan: { name: 'ひっ算を　まなぼう', sub: 'くり上がり・くり下がりを ステップで 見る',         icon: '✏️', sprite: 'calculator' },
    tokei:  { name: 'とけいを　まなぼう', sub: 'みじかい はり・ながい はりの よみかた',            icon: '🕐', sprite: 'wallclock' },
    zukan:  { name: 'かんじずかん',       sub: 'おぼえた かんじを 1字ずつ しらべる（よみ・れいぶん）', icon: '📖', sprite: 'book' },
  };
  // 学年ごとに 出す「作りこみの」学習コンテンツ（専用の 画面を もつ もの）。
  const GRADE_LEARN_FIXED = {
    1: ['zukan'],
    2: ['kuku', 'hissan', 'tokei', 'zukan'],
    3: ['zukan'],
  };

  // ---------- レッスン（データで つくる 学習ページ） ----------
  // 題材は js/learn-data-g1.js 〜 g6.js に 書く。専用の 画面を 作らなくても、
  // データを 足すだけで まなびのもりに カードが ふえる。
  // （書きかたは learn-data-g1.js の あたまの せつめいを 見ること）
  // データファイルは const で 書いて いる（＝window には のらない）ので、
  // 既存の KANJI_DATA_G2 などと 同じく 名前で 直せつ うけとる。
  // ファイルが 読みこまれて いない ときでも こわれないよう typeof で たしかめる。
  const LEARN_DATA_BY_GRADE = {
    1: typeof LEARN_DATA_G1 === 'undefined' ? [] : LEARN_DATA_G1,
    2: typeof LEARN_DATA_G2 === 'undefined' ? [] : LEARN_DATA_G2,
    3: typeof LEARN_DATA_G3 === 'undefined' ? [] : LEARN_DATA_G3,
    4: typeof LEARN_DATA_G4 === 'undefined' ? [] : LEARN_DATA_G4,
    5: typeof LEARN_DATA_G5 === 'undefined' ? [] : LEARN_DATA_G5,
    6: typeof LEARN_DATA_G6 === 'undefined' ? [] : LEARN_DATA_G6,
  };
  const LESSONS = {};
  const LESSON_KEYS_BY_GRADE = {};
  for (let g = 1; g <= MAX_GRADE; g++) {
    const list = LEARN_DATA_BY_GRADE[g];
    if (!Array.isArray(list)) continue;
    list.forEach(lesson => {
      if (!lesson || !lesson.key) return;
      if (LESSONS[lesson.key]) {
        console.warn('まなびのもり：題材キーが かぶって います →', lesson.key);
        return;
      }
      LESSONS[lesson.key] = Object.assign({}, lesson, { grade: g });
      (LESSON_KEYS_BY_GRADE[g] = LESSON_KEYS_BY_GRADE[g] || []).push(lesson.key);
      // まなびのもりの カードに 出す ための 登録（専用画面の ものと 同じ かたちに そろえる）
      LEARN_INFO[lesson.key] = {
        name: lesson.name,
        sub: lesson.sub || '',
        icon: lesson.icon || '📘',
        sprite: lesson.sprite || 'book',
      };
    });
  }

  // ---------- 問題の まえの べんきょう ----------
  // どの 学年の クエストも、レベルが これより 下の うちは
  // 「スタート → まなびのもりの 内容 → もんだい スタート！」の じゅんに する。
  const PRESTUDY_LEVEL = 3;
  // クエスト → さきに べんきょうする 内容。1回に 1つずつ、はじめる たびに じゅんばんに かわる。
  //   [題材のキー, その中の なん番め]（九九は だん。のこりは タブの ばんごうで、0はじまり）
  // かんじ・じゅくごは ここに 書かない（これから 出る 字を その場で レッスンに する。kanjiPrestudyLesson）。
  const PRESTUDY_TOPICS = {
    add10:    [['kazu1', 0], ['kazu1', 1]],
    sub10:    [['kazu1', 1], ['kazu1', 0]],
    add20:    [['kuriagari1', 0]],
    sub20:    [['kurisagari1', 0]],
    addStep1: [['tobitashi1', 0]],
    addStep2: [['tobitashi1', 1]],
    word10:   [['bunsho1', 0], ['bunsho1', 1]],
    word20:   [['bunsho1', 1], ['bunsho1', 0]],
    clock1:   [['tokei1', 0]],
    clock2:   [['tokei1', 1]],
    clock3:   [['tokei1', 2]],
    coin1:    [['okane1', 0]],
    kotoba1:  [['kotobaNakama1', 0], ['kana1', 0]],
    dokkai1:  [['yomitori1', 0], ['yomitori1', 1]],
    num1:     [['ookiikazu1', 0], ['kazu1', 1]],
    shape1:   [['katachi1', 0]],
    length1:  [['nagasa1', 0]],
    write1:   [['kana1', 0]],

    dokkai2: [['yomitori2', 0], ['yomitori2', 1]],
    kuku2:   [2, 5, 3, 4, 6, 7, 8, 9, 1].map(dan => ['kuku', dan]),
    kukuB2:  [5, 2, 3, 4, 6, 7, 8, 9, 1].map(dan => ['kuku', dan]),
    hissan1: [['hissan', 0], ['hissan', 1]],
    hissan2: [['hissan', 2], ['hissan', 3]],
    clock4:  [['tokei', 0], ['tokei', 1]],
    clock5:  [['tokei', 2]],
    clock6:  [['tokei', 3]],
    kotoba2: [['shugoJutsugo', 0], ['shugoJutsugo', 1], ['shugoJutsugo', 2], ['nakamaKotoba2', 0], ['nakamaKotoba2', 1]],
    num2:    [['ookiikazu2', 0]],
    frac2:   [['bunsuuHajime2', 0]],
    coin2:   [['okane2', 0]],
    unit2:   [['tanni2', 0]],
    kasa2:   [['tanni2', 1]],
    kasaMl2: [['tanni2', 2]],
    shape2:  [['sankakuShikaku2', 0]],

    div3a:    [['warizan3', 0]],
    div3b:    [['amari3', 0]],
    hissan3:  [['ookiiHissan3', 0]],
    hissan4:  [['ookiiHissan3', 1]],
    hissan5:  [['kakeHissan3', 0]],
    dec3:     [['shousuu3', 0]],
    frac3:    [['bunsuu3', 0]],
    unit3:    [['omosa3', 0], ['byou3', 0]],
    shape3:   [['enKyu3', 0]],
    shiki3:   [['shikibun3', 0]],
    data3:    [['graph3', 0]],
    kotoba3:  [['shushokugo3', 0], ['kosoado3', 0]],
    kotobaB3: [['kanyouku3', 0], ['kanyouku3', 1], ['jisho3', 0]],
    romajiq3: [['romaji3', 0]],
    bushu3:   [['henTsukuri3', 0]],

    keisan4: [['ookikazu4', 0], ['gaisuu4', 0], ['warizanHissan4', 0], ['shousuuKake4', 0], ['bunsuu4', 0]],
    zukei4:  [['kakudo4', 0], ['suichoku4', 0], ['suichoku4', 1], ['menseki4', 0]],
    bunsho4: [['kawarikata4', 0], ['warizanHissan4', 0], ['shousuuKake4', 0]],
    data4:   [['oregraph4', 0]],
    kanjiq4: [['douon4', 0]],
    kotoba4: [['tsunagi4', 0], ['kojiseigo4', 0], ['keigo4', 0]],

    keisan5: [['baisuuyakusuu5', 0], ['baisuuyakusuu5', 1], ['baisuuyakusuu5', 2], ['shousuu5', 0], ['shousuu5', 1], ['bunsuu5', 0], ['bunsuu5', 1]],
    zukei5:  [['menseki5', 0], ['menseki5', 1], ['taiseki5', 0], ['enshuu5', 0], ['kakuchuu5', 0], ['zukeiKaku5', 0]],
    wariai5: [['hayasa5', 0], ['tanniryou5', 0], ['wariai5', 0]],
    data5:   [['heikin5', 0], ['obigraph5', 0]],
    kanjiq5: [['wagokango5', 0], ['fukugougo5', 0]],
    kotoba5: [['keigo5', 0], ['bunKumitate5', 0]],

    keisan6: [['bunsuuKake6', 0], ['bunsuuKake6', 1], ['hi6', 0], ['mojiShiki6', 0]],
    zukei6:  [['taishou6', 0], ['enMenseki6', 0], ['kakuchuTaiseki6', 0], ['kakudaizu6', 0]],
    hirei6:  [['hirei6', 0], ['hirei6', 1]],
    data6:   [['baai6', 0], ['data6', 0]],
    kanjiq6: [['jukugo6', 0]],
    kotoba6: [['koten6', 0], ['koten6', 1]],
  };

  // その学年で まなびのもりに ならべる キー（かんじずかんは いちばん 下に する）
  function learnKeysFor(grade) {
    const fixed = GRADE_LEARN_FIXED[grade] || [];
    const keys = fixed.filter(k => k !== 'zukan').concat(LESSON_KEYS_BY_GRADE[grade] || []);
    if (fixed.indexOf('zukan') >= 0) keys.push('zukan');
    return keys;
  }
  // たしざん・ひきざん（スピード系モード）で自己ベスト（いちばん速いタイム）を更新したときのボーナス（円）
  const SPEED_BONUS_AMOUNT = 10;

  // ============================================================
  // クエスト表示（ホーム画面）
  // ------------------------------------------------------------
  // name … ぼうけんっぽい よび名（大きく出す）
  // sub  … もとの モード名と 中み（小さく出す。これが ないと どの もんだいか わからなく なる）
  // icon … カードの 左の 絵。色は MODE_COLORS を つかう。
  // 新しいモードを ふやす ときは、ここにも かならず 足すこと。
  // ============================================================
  // ============================================================
  // ドット絵アイコン（Pixel Grove / CC0 1.0）
  // ------------------------------------------------------------
  // 絵は js/pixel-sprites.js に 入っている。ここでは
  //   1. どの絵文字を どのスプライトに するかの 対応表
  //   2. 画面に 出ている canvas を まとめて 12fps で 描きかえる ループ
  // を もつ。
  // スプライトが 見つからない ときは もとの 絵文字を そのまま 出すので、
  // 対応表に 書きもれが あっても 画面は こわれない。
  // ============================================================
  const SPRITE_SIZE = 71;        // もとの絵の大きさ（pixel-sprites.js 側の canvas）
  const SPRITE_FPS = 12;
  const SPRITE_LOOP_FRAMES = 48; // 48コマで1周（4びょう）

  // クエストカードの アイコン（モードキー → スプライト名）
  const QUEST_SPRITES = {
    add10: 'plus',      add20: 'plus',
    addStep1: 'plus',   addStep2: 'plus',
    sub10: 'minus',     sub20: 'minus',
    word10: 'pencil',   word20: 'pencil',
    clock1: 'clock',    clock4: 'clock',
    clock2: 'hourglass', clock5: 'hourglass',
    clock3: 'wallclock', clock6: 'wallclock',
    kanji1: 'book',     kanji2: 'notebook',  kanji3: 'open_textbook',
    kanjiWord1: 'bookshelf', kanjiWord2: 'bookshelf', kanjiWord3: 'bookshelf',
    coin1: 'coin',      coin2: 'coinpurse',
    kotoba1: 'chat',    kotoba2: 'chat',
    dokkai1: 'manuscript_sheet', dokkai2: 'manuscript_sheet',
    kukuY2: 'abacus',
    kuku2: 'abacus',    kukuB2: 'abacus',
    hissan1: 'calculator', hissan2: 'calculator',
  };

  // たたかう敵（モードキー → スプライト名）
  const MONSTER_SPRITES = {
    add10: 'slime',     add20: 'slimeking',
    addStep1: 'slime',  addStep2: 'slimeking',
    sub10: 'bat',       sub20: 'bat',
    word10: 'ghost',    word20: 'ghost',
    clock1: 'golem',    clock2: 'golem',  clock3: 'golem',
    clock4: 'golem',    clock5: 'golem',  clock6: 'golem',
    kanji1: 'dragon',   kanji2: 'dragon', kanji3: 'dragon',
    kanjiWord1: 'owl',  kanjiWord2: 'owl', kanjiWord3: 'owl',
    coin1: 'pig',       coin2: 'pig',
    kotoba1: 'frog',    kotoba2: 'frog',
    dokkai1: 'fox',     dokkai2: 'fox',
    kukuY2: 'octopus',
    kuku2: 'octopus',   kukuB2: 'octopus',
    hissan1: 'ogre',    hissan2: 'ogre',
    review: 'fairy',
  };

  // しょうごう（バッジid → スプライト名）
  const BADGE_SPRITES = {
    'first-clear': 'star',      'clear-10': 'ironsword',
    'clear-50': 'woodenshield', 'clear-100': 'crown',
    'streak-3': 'flame',        'streak-7': 'flame',   'streak-14': 'flame',
    'kuku-master': 'octopus',   'keisan-5': 'abacus',
    'hissan-max': 'ogre',       'tokei-8': 'clock',
    'coin-master': 'pig',       'kanji-25': 'book',    'kanji-80': 'dragon',
    'zukan-g1': 'confetti',     'zukan-g2': 'confetti',
    'kotoba-8': 'frog',         'dokkai-10': 'fox',
    'money-500': 'coinpurse',   'money-1000': 'diamond',
  };

  function hasSprite(name) {
    return !!(name && window.PIXEL_SPRITES && window.PIXEL_SPRITES[name]);
  }

  // スプライト1つぶんの HTML。無ければ 絵文字を そのまま かえす。
  // cls には もともと その絵文字に ついていた クラス名を わたす（大きさ・アニメの指定が のこるように）。
  function spriteHTML(name, emoji, cls) {
    const klass = cls ? `${cls} px-sprite` : 'px-sprite';
    if (!hasSprite(name)) return `<span class="${cls || ''}">${emoji || ''}</span>`;
    return `<canvas class="${klass}" width="${SPRITE_SIZE}" height="${SPRITE_SIZE}" data-sprite="${name}"></canvas>`;
  }

  // すでに ある 要素を スプライトに 置きかえる（textContent で 絵文字を 入れていた ところ用）
  function setSprite(elm, name, emoji) {
    if (!elm) return;
    if (hasSprite(name)) {
      elm.dataset.sprite = name;
      elm.classList.add('px-sprite-box');
      elm.innerHTML = `<canvas class="px-sprite" width="${SPRITE_SIZE}" height="${SPRITE_SIZE}" data-sprite="${name}"></canvas>`;
      paintSprites();
    } else {
      delete elm.dataset.sprite;
      elm.classList.remove('px-sprite-box');
      elm.textContent = emoji || '';
    }
  }

  // 画面に 出ている スプライトを ぜんぶ 描きかえる。
  // スプライト1つに canvas は 1まいしか ないので、場所ごとの canvas に drawImage で うつす。
  let spriteFrame = 0;
  function paintSprites() {
    const list = document.querySelectorAll('canvas.px-sprite');
    for (let i = 0; i < list.length; i++) {
      const cv = list[i];
      if (!cv.offsetParent) continue; // 出ていない画面のぶんは 描かない
      const draw = window.PIXEL_SPRITES[cv.dataset.sprite];
      if (!draw) continue;
      const ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
      ctx.drawImage(draw(spriteFrame), 0, 0);
    }
  }

  // ループは 1本だけ。requestAnimationFrame なので、
  // ほかの タブを 見ている あいだは 自動で とまる（電池にやさしい）。
  let spriteLastPaint = 0;
  function spriteTick(now) {
    requestAnimationFrame(spriteTick);
    if (now - spriteLastPaint < 1000 / SPRITE_FPS) return;
    spriteLastPaint = now;
    spriteFrame = (spriteFrame + 1) % SPRITE_LOOP_FRAMES;
    paintSprites();
  }
  requestAnimationFrame(spriteTick);

  // 名まえは ここに 書かない。どの画面も modeLabel(key)（MODE_LABELS）で そろえる。
  const QUEST_INFO = {
    add10:      { icon: '➕',  sub: '10までの　かず' },
    add20:      { icon: '➕',  sub: '20までの　かず' },
    addStep1:   { icon: '➕',  sub: '2〜5ずつ　たしていく' },
    addStep2:   { icon: '➕',  sub: '6〜9ずつ　たしていく' },
    sub10:      { icon: '➖',  sub: '10までの　かず' },
    sub20:      { icon: '➖',  sub: '20までの　かず' },
    word10:     { icon: '📝', sub: '10までの　ぶんしょうもんだい' },
    word20:     { icon: '📝', sub: '20までの　ぶんしょうもんだい' },
    clock1:     { icon: '🕐', sub: 'いま　なんじ？' },
    clock2:     { icon: '🕑', sub: 'なんぷんご　は　なんじ？' },
    clock3:     { icon: '🕒', sub: 'じこくに　あわせよう' },
    kanji1:     { icon: '📘', sub: '１ねんせいの　かんじ' },
    kanjiWord1: { icon: '📖', sub: 'よみと　かんじ' },
    coin1:      { icon: '🪙', sub: 'きんがくを　つくろう' },
    coin2:      { icon: '💴', sub: '1000・5000・10000円さつも　つかう（〜99999円）' },
    kotoba1:    { icon: '💬', sub: 'じょし・はんたいことば' },
    dokkai1:    { icon: '📄', sub: 'おはなしを　よんで' },
    kukuY2:     { icon: '🗣', sub: 'かけ算を　はつおんして　みよう！' },
    kuku2:      { icon: '✖️',  sub: '×1 〜 ×4' },
    kukuB2:     { icon: '✖️',  sub: '×5 〜 ×9' },
    hissan1:    { icon: '🧮', sub: '2けたの　たしざん' },
    hissan2:    { icon: '🧮', sub: '2けたの　ひきざん' },
    clock4:     { icon: '🕐', sub: '5ふんきざみ' },
    clock5:     { icon: '🕑', sub: '1ぷんきざみ' },
    clock6:     { icon: '🕒', sub: 'なんぷんご・まえ' },
    kanji2:     { icon: '📗', sub: '２ねんせいの　かんじ' },
    kanjiWord2: { icon: '📖', sub: 'よみと　かんじ' },
    dokkai2:    { icon: '📄', sub: 'せつめい文を　よんで' },
    kotoba2:    { icon: '💬', sub: 'しゅご・じゅつご' },
    kanji3:     { icon: '📙', sub: '３ねんせいの　かんじ' },
    kanjiWord3: { icon: '📖', sub: 'よみと　かんじ' },
  };
  // クエストごとの 敵。HPは「のこりの 問題数」。
  // 名前は 子どもが 口に 出して たのしい ように、見た まま わかる ものに して ある。
  const MONSTERS = {
    add10:      { face: '👾', name: 'スライム' },
    add20:      { face: '👾', name: 'スライムキング' },
    addStep1:   { face: '👾', name: 'ぴょんぴょんスライム' },
    addStep2:   { face: '👾', name: 'おおとびスライム' },
    sub10:      { face: '🦇', name: 'コウモリ' },
    sub20:      { face: '🦇', name: 'おおコウモリ' },
    word10:     { face: '👻', name: 'ものしりゴースト' },
    word20:     { face: '👻', name: 'ものしりゴースト王' },
    clock1:     { face: '⏰', name: 'とけいゴーレム' },
    clock2:     { face: '⏰', name: 'はりまわしゴーレム' },
    clock3:     { face: '⏰', name: 'じこくあわせゴーレム' },
    kanji1:     { face: '🐲', name: 'かんじりゅう' },
    kanjiWord1: { face: '🦉', name: 'じゅくごフクロウ' },
    coin1:      { face: '🐷', name: 'コインこぞう' },
    coin2:      { face: '🐷', name: 'おさつぶた' },
    kotoba1:    { face: '🐸', name: 'ことばガエル' },
    dokkai1:    { face: '🦊', name: 'ものがたりギツネ' },
    kukuY2:     { face: '🐙', name: 'となえタコ' },
    kuku2:      { face: '🐙', name: 'よっつタコ' },
    kukuB2:     { face: '🐙', name: 'ここのつタコ' },
    hissan1:    { face: '🧌', name: 'けいさんオーガ' },
    hissan2:    { face: '🧌', name: 'くりさがりオーガ' },
    clock4:     { face: '⏰', name: 'ふんどけいゴーレム' },
    clock5:     { face: '⏰', name: 'めもりゴーレム' },
    clock6:     { face: '⏰', name: 'じかんまものり' },
    kanji2:     { face: '🐲', name: 'かんじりゅう・弟' },
    kanjiWord2: { face: '🦉', name: 'じゅくごフクロウ王' },
    dokkai2:    { face: '🦊', name: 'せつめいギツネ' },
    kotoba2:    { face: '🐸', name: 'ことばガエル王' },
    kanji3:     { face: '🐲', name: 'かんじりゅう・兄' },
    kanjiWord3: { face: '🦉', name: 'じゅくごフクロウ長老' },
    review:     { face: '🪄', name: 'おさらいの せい' },
  };

  // ============================================================
  // しょうごう（実績バッジ）
  // ------------------------------------------------------------
  // じょうけんは ぜんぶ、いま ある データから その場で 計算する。
  //   history      … 1ラウンドぶんの きろく（correct / total / key / date）
  //   かんじのせいせき … おぼえた 字の 数
  //   もちがね・れんぞく日数
  // 「クリア」は ぜんもん 正かいした ラウンドの こと（敵を たおした ＝ 新ルール）。
  // とった しょうごうは tokkun_state の badges に ためて、あたらしく とった ときだけ
  // 結果画面に バナーを 出す。
  // ============================================================
  const BADGES = [
    // --- ぼうけんの あしあと ---
    { id: 'first-clear', emoji: '🌟', name: 'はじめの　いっぽ',   desc: 'はじめて　敵を　たおす',           check: c => c.clears >= 1 },
    { id: 'clear-10',    emoji: '⚔️',  name: 'かけだし　ハンター', desc: '10かい　たおす',                   check: c => c.clears >= 10 },
    { id: 'clear-50',    emoji: '🛡',  name: 'ベテラン　ハンター', desc: '50かい　たおす',                   check: c => c.clears >= 50 },
    { id: 'clear-100',   emoji: '👑', name: 'でんせつの　ハンター', desc: '100かい　たおす',                 check: c => c.clears >= 100 },
    // --- つづける ---
    { id: 'streak-3',    emoji: '🔥', name: 'みっか　ぼうず　だっしゅつ', desc: '3日　つづける',             check: c => c.streak >= 3 },
    { id: 'streak-7',    emoji: '🔥', name: 'いっしゅうかん　つづけた', desc: '7日　つづける',               check: c => c.streak >= 7 },
    { id: 'streak-14',   emoji: '🔥', name: 'ふたまわり　つづけた', desc: '14日　つづける',                  check: c => c.streak >= 14 },
    // --- さんすう ---
    { id: 'kuku-master', emoji: '🐙', name: '九九マスター',       desc: 'かけざん２と３を　Lv.10に',    check: c => c.lv('kuku2') >= 10 && c.lv('kukuB2') >= 10 },
    { id: 'keisan-5',    emoji: '🧮', name: 'けいさんの　たつじん', desc: 'たしざん・ひきざんの　１と２を　Lv.5', check: c => ['add10', 'add20', 'sub10', 'sub20'].every(k => c.lv(k) >= 5) },
    { id: 'hissan-max',  emoji: '🧌', name: 'ひっ算マスター',     desc: 'ひっ算１・２を　Lv.10に',          check: c => c.lv('hissan1') >= 10 && c.lv('hissan2') >= 10 },
    { id: 'tokei-8',     emoji: '⏰', name: 'とけいマスター',     desc: 'とけい　ぜんぶ　Lv.8いじょう',      check: c => ['clock1', 'clock2', 'clock3', 'clock4', 'clock5', 'clock6'].every(k => c.lv(k) >= 8) },
    { id: 'coin-master', emoji: '🐷', name: 'おかねの　たつじん', desc: 'おかね１を　Lv.10に',                check: c => c.lv('coin1') >= 10 },
    // --- こくご ---
    { id: 'kanji-25',    emoji: '📘', name: 'かんじハンター',     desc: 'かんじを　25字　おぼえる',          check: c => c.kanjiGot >= 25 },
    { id: 'kanji-80',    emoji: '🐲', name: 'かんじコレクター',   desc: 'かんじを　80字　おぼえる',          check: c => c.kanjiGot >= 80 },
    { id: 'zukan-g1',    emoji: '🎊', name: '１ねんせい　コンプリート', desc: '1ねんせいの　かんじを　ぜんぶ', check: c => c.zukanDone(1) },
    { id: 'zukan-g2',    emoji: '🎊', name: '２ねんせい　コンプリート', desc: '2ねんせいの　かんじを　ぜんぶ', check: c => c.zukanDone(2) },
    { id: 'kotoba-8',    emoji: '🐸', name: 'ことばの　たつじん', desc: 'ことばを　Lv.8いじょうに',          check: c => Math.max(c.lv('kotoba1'), c.lv('kotoba2')) >= 8 },
    { id: 'dokkai-10',   emoji: '🦊', name: 'ものがたり　つう',   desc: 'よみとりを　10かい　たおす',        check: c => c.clearsOf('dokkai1') + c.clearsOf('dokkai2') >= 10 },
    // --- おかね ---
    { id: 'money-500',   emoji: '💰', name: 'こづかい　じょうず', desc: 'もちがねを　500円に',              check: c => c.balance >= 500 },
    { id: 'money-1000',  emoji: '💎', name: 'だいふごう',         desc: 'もちがねを　1000円に',             check: c => c.balance >= 1000 },
  ];

  // はんていに つかう 材料を まとめて 作る（1回 作って 使いまわす）
  function badgeContext() {
    const history = loadHistory();
    const stats = loadKanjiStats();
    const cleared = history.filter(h => h.total > 0 && h.correct === h.total);
    const kanjiGot = Object.keys(stats).filter(k => isKanjiMastered(k, stats)).length;
    const levelCache = {};
    return {
      clears: cleared.length,
      clearsOf: key => cleared.filter(h => h.key === key).length,
      streak: playStreakDays(history),
      balance: getMoneyBalance(),
      kanjiGot,
      lv: key => {
        if (levelCache[key] === undefined) levelCache[key] = levelInfoForKey(history, key).level;
        return levelCache[key];
      },
      zukanDone: grade => {
        const ds = KANJI_DATASETS[ZUKAN_GRADE_KEY[grade]];
        return !!ds && ds.data.length > 0 && ds.data.every(d => isKanjiMastered(d.kanji, stats));
      },
    };
  }

  function earnedBadgeIds() {
    const ctx = badgeContext();
    return BADGES.filter(b => {
      try { return b.check(ctx); } catch (e) { return false; }
    }).map(b => b.id);
  }

  // とった しょうごうを ためて、こんかい あたらしく とった ものを かえす。
  // ほかの 端末で とった ぶんが 消えないよう、ためてある ものと 足しあわせて 書く。
  function syncBadges() {
    const known = getState('badges', []);
    const knownSet = new Set(Array.isArray(known) ? known : []);
    const now = earnedBadgeIds();
    const fresh = now.filter(id => !knownSet.has(id));
    if (fresh.length > 0) {
      setState('badges', Array.from(new Set([...knownSet, ...now])));
    }
    return fresh;
  }

  function renderBadgeSection() {
    const earned = new Set(earnedBadgeIds());
    // 画面に 出す まえに、とった ぶんは ためて おく（バナーを 出しそびれても 消えない）
    syncBadges();
    const got = BADGES.filter(b => earned.has(b.id)).length;
    const pct = Math.round((got / BADGES.length) * 100);
    el.badgeSummary.innerHTML = `
      <span class="zk-head">
        <span class="zk-title">あつめた　しょうごう</span>
        <span class="zk-count dot">${got} / ${BADGES.length}</span>
      </span>
      <span class="zk-bar"><span class="zk-fill" style="width:${pct}%"></span></span>
    `;
    el.badgeSummary.classList.toggle('complete', got >= BADGES.length);
    el.badgeGrid.innerHTML = BADGES.map(b => {
      const on = earned.has(b.id);
      return `
        <div class="badge-cell ${on ? 'got' : 'yet'}" title="${b.desc}">
          <span class="badge-emoji">${on ? spriteHTML(BADGE_SPRITES[b.id], b.emoji) : '🔒'}</span>
          <span class="badge-name">${on ? b.name : '？？？'}</span>
          <span class="badge-desc">${b.desc}</span>
        </div>`;
    }).join('');
    paintSprites();
  }

  // エリア（学年）の よび名
  const AREA_LABELS = {
    1: '🌾 １ねんせいの　へいげん',
    2: '🌲 ２ねんせいの　もり',
    3: '⛰ ３ねんせいの　やま',
    4: '🏖 ４ねんせいの　うみべ',
    5: '🌋 ５ねんせいの　かざん',
    6: '🏰 ６ねんせいの　おしろ',
  };

  // ---------- ステータス（見習い〜マスターの6段階） ----------
  // レベルは10段階（前は6段階だったが、変化がゆっくりすぎたので細分化した）
  const LEVELS = [
    { name: 'みならい', emoji: '🌱' },
    { name: 'かけだし', emoji: '🔧' },
    { name: 'しょきゅう', emoji: '🥉' },
    { name: 'ちゅうきゅう', emoji: '🥈' },
    { name: 'じょうきゅう', emoji: '🥇' },
    { name: 'せんもんか', emoji: '🎖' },
    { name: 'たつじん', emoji: '🏅' },
    { name: 'ちょうたつじん', emoji: '⭐' },
    { name: 'えいゆう', emoji: '🌟' },
    { name: 'マスター', emoji: '👑' },
  ];
  // とっくんのアバター絵の枚数（見た目(画像)はこの数にまとめて選ぶ）
  const AVATAR_IMAGE_COUNT = 15;
  // 学年ごとにアバター絵を変えられるようにする下地。今は2・3年生ぶんの絵がまだないので、
  // どの学年でもいまの絵（既定フォルダ）を使う。その学年専用の絵ができたら、ここに
  // 「2: 'grade2'」のようにフォルダ名を追加するだけで切りかえられる。
  const AVATAR_GRADE_FOLDER = {};
  // 中みが JPEG の 絵は .jpg。中みと ちがう なまえ（.png）だと、iPhone などで 出ない ことが あるため、
  // 絵を 足す ときは かならず 中みに あわせる（file コマンドで たしかめられる）。
  const AVATAR_JPG_TIERS = [2, 4, 5, 7, 8, 10, 11, 13, 14];
  function avatarImagePath(grade, imageTier) {
    const folder = AVATAR_GRADE_FOLDER[grade];
    const ext = AVATAR_JPG_TIERS.includes(imageTier) ? 'jpg' : 'png';
    return `assets/images/avatar/${folder ? `${folder}/` : ''}tier${imageTier}.${ext}`;
  }

  // 電波が わるいなどで 読みこめなかったら、すこし まって 1回だけ 読みなおす
  function setAvatarImage(img, path) {
    img.onerror = () => {
      img.onerror = null;
      setTimeout(() => {
        if (img.getAttribute('src') === path) img.src = `${path}?retry=${Date.now()}`;
      }, 1500);
    };
    if (img.getAttribute('src') !== path) img.src = path;
  }
  // そうびは全身まとめて1つのティアで変化する（スロットごとに別々だと「鉄の剣なのに緑の服」のように
  // 見た目とテキストがちぐはぐになってしまうため、あたま・からだ・ぶき・たては常におなじティアを表示する）
  const WEAPON_BY_TIER = ['きの　ぼう', 'きの　けん', 'どうの　けん', 'てつの　けん', 'はがねの　けん', 'ぎんの　けん', 'きんの　けん', 'みずの　けん', 'ひかる　けん', 'でんせつの　けん'];
  const SHIELD_BY_TIER = [null, 'きの　たて', 'かわの　たて', 'てつの　たて', 'ぎんの　たて', 'きんの　たて', 'みずの　たて', 'ほのおの　たて', 'ひかる　たて', 'でんせつの　たて'];
  const ARMOR_BY_TIER = ['みどりの　シャツ', 'かわの　よろい', 'くさりの　よろい', 'てつの　よろい', 'ぎんの　よろい', 'きんの　よろい', 'すいしょうの　よろい', 'ひすいの　よろい', 'にじいろの　よろい', 'でんせつの　よろい'];
  const HEAD_BY_TIER = [null, 'リボン', 'ぼうし', 'バンダナ', 'かわの　ずきん', 'てつの　かぶと', 'ぎんの　かんむり', 'きんの　かんむり', 'ひかる　かんむり', 'でんせつの　かんむり'];
  const EQUIPMENT_SLOTS = [
    { key: 'head', label: 'あたま', emoji: '👑', items: HEAD_BY_TIER },
    { key: 'armor', label: 'からだ', emoji: '🎽', items: ARMOR_BY_TIER },
    { key: 'weapon', label: 'ぶき', emoji: '🗡️', items: WEAPON_BY_TIER },
    { key: 'shield', label: 'たて', emoji: '🛡️', items: SHIELD_BY_TIER },
  ];
  // レベルアップ条件：まちがいが LEVEL_MAX_MISTAKES問までの回のうち、いちばん速かった時間（秒）がこの値以下だったらレベルアップ
  // レベルが10段階になったぶん、しきい値も9個ずつ（Lv.2〜Lv.10）。さいごの目標（マスター／Lv.10）はこれまでと同じ時間のまま、
  // 一番下のレベル（Lv.1→Lv.2）だけ、さらにゆるめた（最初の一歩をもっと軽くするため、1段目だけ差を大きくしてある）。
  // たしざん・ひきざん（add10・add20・sub10・sub20）の 1ラウンドの問題数。
  // 2026-12-26 までは 36問 ぜんぶ 出して いた。下の 秒数は 36問の ときに きめた ものなので、
  // perRound() で いまの 問題数ぶんに ちぢめて つかう（1問あたりの はやさの 基準は かわらない）。
  const NUMBER_ROUND_LENGTH = 25;
  const NUMBER_OLD_ROUND_LENGTH = 36;
  const NUMBER_ROUND_KEYS = ['add10', 'add20', 'sub10', 'sub20'];
  const perRound = (list) => list.map(sec => Math.ceil(sec * NUMBER_ROUND_LENGTH / NUMBER_OLD_ROUND_LENGTH));
  const NUMBER_LEVEL_SECONDS = perRound([260, 200, 180, 160, 140, 120, 100, 80, 60]);
  // 20までのたしざん・ひきざんは繰り上がり・繰り下がりがあって難しいので、ふつうより30秒ずつゆるめにする
  const NUMBER_LEVEL_SECONDS_20 = perRound([290, 230, 210, 190, 170, 150, 130, 110, 90]);
  // ひきざんは、たしざんと同じ実力でも どうしても 時間が かかる。
  //   ・「3＋8」は「8から3つ数えたす」と ひっくりかえせるが、「8－3」は ひっくりかえせない
  //   ・多くの子が「3に いくつ たすと 8？」と、たしざんに 直して 解くので ひと手間 多い
  //   ・たしざんほど 暗記が すすまず、最後まで 計算で 解く ことが 多い
  // そのため、たしざんと同じ秒数だと ひきざんだけ レベルが 上がりにくく なる。
  // たしざんより だいたい15%ぶん ゆるめた 秒数を つかう。
  const SUB_LEVEL_SECONDS = perRound([300, 230, 205, 185, 165, 140, 115, 95, 70]);
  const SUB_LEVEL_SECONDS_20 = perRound([335, 265, 240, 220, 195, 175, 150, 125, 105]);
  // 文章題は読む時間もかかるので、ぜんたいてきに　もうすこしゆるめにした
  const WORD_LEVEL_SECONDS = [230, 200, 170, 145, 120, 100, 85, 70, 55];
  // 2年生のおかね（さつも使う・〜99999円）は、こうかの数が増えてタップも多くなるので
  // 1年生のおかね（WORD_LEVEL_SECONDSを流用）より ゆるめ（だいたい1.5倍）にする。
  const COIN_LEVEL_SECONDS_G2 = [345, 300, 255, 218, 180, 150, 128, 105, 83];
  const CLOCK_LEVEL_SECONDS = [115, 100, 90, 80, 70, 60, 52, 45, 38];
  // ことばは10問で、文を読む時間がかかるので、とけい（10問）よりゆるめにした
  const KOTOBA_LEVEL_SECONDS = [200, 175, 155, 135, 118, 102, 88, 75, 62];
  // ここから2年生ぶん。
  // 九九は1ラウンド20問（ほかは10問）なので、そのぶん長めにとってある。
  const KUKU_LEVEL_SECONDS = [200, 175, 155, 135, 118, 102, 88, 74, 62];
  // ひっ算はくり上がり・くり下がりを考えるので、おなじ10問でもとけい１よりゆっくりめ。
  const HISSAN_LEVEL_SECONDS = [160, 140, 125, 110, 96, 84, 72, 61, 50];
  // ひっ算２（2けたの ひきざん）も、SUB_LEVEL_SECONDS と同じ りゆうで ひっ算１より 時間が かかる。
  // くり下がりは 十のくらいを くずす ひと手間が 入るぶん、くり上がりより さらに むずかしい。
  // ひっ算１より だいたい15%ぶん ゆるめる。
  const HISSAN_SUB_LEVEL_SECONDS = [184, 161, 144, 127, 110, 97, 83, 70, 58];
  // 「なんじなんぷん」は目もりを数えるぶん、とけい１（じ・じはん）よりゆるめ。
  const CLOCK_MIN_LEVEL_SECONDS = [150, 132, 118, 104, 92, 80, 70, 60, 50];
  // 1ぷんきざみは1つずつ目もりを数えるので、さらにゆるめ。
  const CLOCK_MIN1_LEVEL_SECONDS = [185, 163, 145, 128, 113, 99, 86, 73, 61];
  // じかんのけいさんは頭の中で針をうごかすので、2年生のとけいではいちばんゆるめ。
  const CLOCK_CALC_LEVEL_SECONDS = [210, 185, 165, 145, 128, 112, 97, 83, 70];
  // よみとりは1ラウンド4〜5問だが、本文を読む時間がかかるので いちばん ゆるめにしてある。
  const DOKKAI_LEVEL_SECONDS = [300, 265, 235, 205, 180, 158, 138, 120, 100];
  // 2年生のよみとりは本文が10文ぜんごと長いので、1年生ぶんより さらに ゆるめ。
  const DOKKAI_LEVEL_SECONDS_G2 = [430, 385, 345, 305, 270, 240, 210, 185, 160];
  // たしざん３・４（おなじ数ずつ たす）は 16問。1問ごとに こたえあわせを 見せる
  // 1.2びょう（あわせて やく19びょう）も ふくまれるので、そのぶんも 入れて ある。
  const STEP_ADD_LEVEL_SECONDS = [185, 162, 142, 125, 110, 96, 83, 71, 60];
  const STEP_ADD_LEVEL_SECONDS_HARD = [240, 210, 184, 161, 141, 123, 106, 91, 77];
  const LEVEL_SECONDS_BY_KEY = {
    addStep1: STEP_ADD_LEVEL_SECONDS, addStep2: STEP_ADD_LEVEL_SECONDS_HARD,
    add10: NUMBER_LEVEL_SECONDS, add20: NUMBER_LEVEL_SECONDS_20,
    sub10: SUB_LEVEL_SECONDS, sub20: SUB_LEVEL_SECONDS_20,
    word10: WORD_LEVEL_SECONDS, word20: WORD_LEVEL_SECONDS,
    clock1: CLOCK_LEVEL_SECONDS, clock2: CLOCK_LEVEL_SECONDS,
    coin1: WORD_LEVEL_SECONDS, coin2: COIN_LEVEL_SECONDS_G2,
    clock3: WORD_LEVEL_SECONDS,
    kotoba1: KOTOBA_LEVEL_SECONDS, kotoba2: KOTOBA_LEVEL_SECONDS,
    kuku2: KUKU_LEVEL_SECONDS, kukuB2: KUKU_LEVEL_SECONDS.map(sec => Math.round(sec * 1.25)), // ×5からは 数が 大きいので ゆるめ
    hissan1: HISSAN_LEVEL_SECONDS, hissan2: HISSAN_SUB_LEVEL_SECONDS,
    clock4: CLOCK_MIN_LEVEL_SECONDS, clock5: CLOCK_MIN1_LEVEL_SECONDS,
    clock6: CLOCK_CALC_LEVEL_SECONDS,
    kanjiWord1: KOTOBA_LEVEL_SECONDS, kanjiWord2: KOTOBA_LEVEL_SECONDS, kanjiWord3: KOTOBA_LEVEL_SECONDS,
    dokkai1: DOKKAI_LEVEL_SECONDS, dokkai2: DOKKAI_LEVEL_SECONDS_G2,
  };
  // 文章題モード：どの計算モードの数字を混ぜて使うか（疲れるので1ラウンドは短めに）
  const WORD_TEXT_SOURCES = {
    word10: ['add10', 'sub10'],
    word20: ['add20', 'sub20'],
  };
  const WORD_ROUND_LENGTH = 5;
  const WORD_NAMES = ['たかし', 'さくら', 'けんた', 'みさき', 'ゆうと', 'はなこ'];
  // 「たべました」は食べ物だけ、「つかいました」は道具だけに出す（えんぴつを食べた、のような変な文にならないように）
  const WORD_ITEMS_FOOD = ['りんご', 'あめ', 'クッキー'];
  const WORD_ITEMS_OBJECT = ['えんぴつ', 'おりがみ', 'シール'];
  const WORD_ITEMS_ANY = [...WORD_ITEMS_FOOD, ...WORD_ITEMS_OBJECT];
  // [ ] で かこんだ ところは、ヒントを おした ときに マーカーを 引く ところ（画面には [ ] は 出ない）
  const WORD_TEMPLATES = {
    '+': [
      { items: WORD_ITEMS_ANY, text: '{name}くんは　{item}を　[{a}こ]　もっていました。あとから　[{b}こ　もらいました]。[ぜんぶで]　なんこに　なったでしょう？',
        hint: '「もらいました」で　ふえるよ。ふえるのは　なにざん　かな？' },
      { items: WORD_ITEMS_ANY, text: '{name}さんは　{item}を　[{a}こ]　もっていました。[{b}こ　ふえました]。[あわせて]　なんこでしょう？',
        hint: '「ふえました」と「あわせて」は　なにざん　かな？' },
      { items: WORD_ITEMS_ANY, text: 'はこの中に　{item}が　[{a}こ]　ありました。[{b}こ　たしました]。[ぜんぶで]　なんこでしょう？',
        hint: '「たしました」と「ぜんぶで」は　なにざん　かな？' },
    ],
    '-': [
      { items: WORD_ITEMS_FOOD, text: '{name}くんは　{item}を　[{a}こ]　もっていました。[{b}こ　たべました]。[のこりは]　なんこでしょう？',
        hint: '「たべました」で　へるよ。へるのは　なにざん　かな？' },
      { items: WORD_ITEMS_ANY, text: '{name}さんは　{item}を　[{a}こ]　もっていました。ともだちに　[{b}こ　あげました]。[のこりは]　なんこでしょう？',
        hint: '「あげました」で　へるよ。へるのは　なにざん　かな？' },
      { items: WORD_ITEMS_OBJECT, text: 'はこの中に　{item}が　[{a}こ]　ありました。[{b}こ　つかいました]。[のこりは]　なんこでしょう？',
        hint: '「つかいました」で　へるよ。へるのは　なにざん　かな？' },
    ],
  };

  function buildWordSentence(a, b, op) {
    const templates = WORD_TEMPLATES[op];
    const template = templates[randInt(0, templates.length - 1)];
    const name = WORD_NAMES[randInt(0, WORD_NAMES.length - 1)];
    const item = template.items[randInt(0, template.items.length - 1)];
    const text = template.text.replace('{name}', name).replace('{item}', item).replace('{a}', a).replace('{b}', b);
    return { html: text.replace(/\[(.+?)\]/g, '<span class="hint-mark">$1</span>'), hint: template.hint };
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

  // とけい３（なん時なん分に　あわせる）用。5分きざみの任意の分を「〜じ〜ふん」で言えるようにする
  function timeLabelFull(hour, minute) {
    if (minute === 0) return `${hour}じ`;
    if (minute === 30) return `${hour}じはん`;
    return `${hour}じ${minute}ふん`;
  }

  function addMinutesLabel(addMin) {
    if (addMin === 30) return '30ぷん';
    if (addMin === 60) return '1じかん';
    if (addMin === 90) return '1じかん30ぷん';
    return `${addMin}ぷん`;
  }

  // ---------- とけい（2年生・なんじなんぷん） ----------
  // 「ぷん」と「ふん」の読み分け。1の位が 1・3・4・6・8 と、10の倍数（10・20・30…＝じゅっぷん）が「ぷん」。
  // 画面には数字で出すが、声に出して読むときに正しくなるようにそろえてある。
  const MINUTE_PUN_ONES = new Set([1, 3, 4, 6, 8, 10]);

  function minuteSuffix(minute) {
    const ones = minute % 10;
    return MINUTE_PUN_ONES.has(ones === 0 ? 10 : ones) ? 'ぷん' : 'ふん';
  }

  // 「◯ふん」「◯ぷん」だけの言い方（じかんのけいさんの「20ぷんご」などに使う）
  function minuteCountLabel(minute) {
    return `${minute}${minuteSuffix(minute)}`;
  }

  // なんじなんぷん（2年生）。ちょうどの時だけ「◯じ」、それ以外は「◯じ◯ふん」。
  // 30分も「はん」ではなく「30ぷん」と出す（2年生は分の読みをおぼえるのが目あてなので）。
  function timeLabelMin(hour, minute) {
    return minute === 0 ? `${hour}じ` : `${hour}じ${minuteCountLabel(minute)}`;
  }

  function wrapMinute(m) {
    return ((m % 60) + 60) % 60;
  }

  // じかんのけいさんで出す「◯ふんご／◯ふんまえ」（マイナスがまえ）
  const CLOCK_CALC_DELTAS = [5, 10, 15, 20, 30, -5, -10, -15, -20, -30];

  function clockCalcDeltaLabel(delta) {
    return delta >= 0 ? `${minuteCountLabel(delta)}ご` : `${minuteCountLabel(-delta)}まえ`;
  }

  // 候補のなかから、正解とかぶらないまちがいを3つえらぶ（かぶったぶんは最後にランダムでおぎなう）
  function pickClockWrongLabels(correctLabel, candidates) {
    const wrongSet = new Set();
    for (const [h, m] of candidates) {
      const label = timeLabelMin(h, m);
      if (label !== correctLabel) wrongSet.add(label);
      if (wrongSet.size >= 3) break;
    }
    let guard = 0;
    while (wrongSet.size < 3 && guard < 80) {
      const label = timeLabelMin(randInt(1, 12), randInt(0, 59));
      if (label !== correctLabel) wrongSet.add(label);
      guard++;
    }
    return Array.from(wrongSet).slice(0, 3);
  }

  // とけい４・５のせんたくし。まちがいは「分を読みまちがえた」「短針を1時間よみまちがえた」の2パターンを中心にする
  function clockMinChoices(hour, minute, step) {
    const correctLabel = timeLabelMin(hour, minute);
    const candidates = [
      [hour, wrapMinute(minute + step)],
      [hour, wrapMinute(minute - step)],
      [wrapHour(hour + 1), minute],
      [wrapHour(hour - 1), minute],
      [hour, wrapMinute(minute + 5)],
      [hour, wrapMinute(minute - 5)],
      [wrapHour(hour + 1), wrapMinute(minute + step)],
    ];
    return shuffle([correctLabel, ...pickClockWrongLabels(correctLabel, candidates)]);
  }

  // とけい６のせんたくし。2年生がつまずくまちがいを、わざとまちがい候補に入れてある。
  //   ・60分をこえたのに「じ」をくり上げわすれる（4じ50ぷん＋20ぷん → 4じ70ぷん）
  //   ・0分をわったのに「じ」を1つもどしわすれる（4じ10ぷん－20ぷん → 4じ50ぷん）
  function clockCalcChoices(hour, minute, addMin) {
    const result = addMinutesToTime(hour, minute, addMin);
    const correctLabel = timeLabelMin(result.hour, result.minute);
    const noCarry = minute + addMin;
    const wrongs = [];
    const push = (label) => {
      if (label !== correctLabel && !wrongs.includes(label)) wrongs.push(label);
    };

    if (noCarry >= 60) {
      // 「4じ70ぷん」は timeLabelMin では作れない形なので、ここだけ直接つくる
      push(`${hour}じ${minuteCountLabel(noCarry)}`);
    } else if (noCarry < 0) {
      push(timeLabelMin(hour, wrapMinute(noCarry)));
    }
    [
      [result.hour, wrapMinute(result.minute + addMin)], // たす／ひくをぎゃくにした
      [wrapHour(result.hour + 1), result.minute],
      [wrapHour(result.hour - 1), result.minute],
      [result.hour, wrapMinute(result.minute + 5)],
      [result.hour, wrapMinute(result.minute - 5)],
    ].forEach(([h, m]) => { if (wrongs.length < 3) push(timeLabelMin(h, m)); });

    let guard = 0;
    while (wrongs.length < 3 && guard < 80) {
      push(timeLabelMin(randInt(1, 12), randInt(0, 59)));
      guard++;
    }
    return shuffle([correctLabel, ...wrongs.slice(0, 3)]);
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

  // detailed=true で「分の目もり」を60本ひく（2年生の なんじなんぷん用。
  // 目もりが無いと1分きざみは読みようがないため）。1年生のとけい１〜３は今までどおり目もりなし。
  // detailedのときは文字ばんの外がわに「5・10・15…」の分の目じるしも しこんでおく（最初は見えない。
  // 3びょう まよったら scheduleDelayedHints() が .clock-min-hint に .show を つけて出す）。
  // そのぶん外がわに あきが いるので、detailedのときだけ viewBoxを 少し大きくする（はりや文字ばんの大きさは かえない）。
  // countFromDelta は「○ふんご・○ふんまえ」（とけい６）のときだけ、お題の ずらす分（符号つき）を わたす。
  // わたすと、目じるしは「0ふん」固定ではなく いまの長い針の いちを 0 にして、
  // delta が ＋なら 時計まわりに、－なら 反時計まわりに 5・10・15…と かぞえた ものになる
  // （「いまの針から 何分で とどくか」が そのまま読めるように するため）。
  function renderClockSVG(hour, minute, detailed = false, countFromDelta = null) {
    const size = detailed ? 150 : 120;
    const cx = size / 2, cy = size / 2, r = 55;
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
    let minuteTicks = '';
    if (detailed) {
      for (let i = 0; i < 60; i++) {
        const angle = (i * 6 - 90) * Math.PI / 180;
        const isFive = i % 5 === 0;
        const inner = r - (isFive ? 9 : 5);
        const x1 = cx + inner * Math.cos(angle), y1 = cy + inner * Math.sin(angle);
        const x2 = cx + (r - 2) * Math.cos(angle), y2 = cy + (r - 2) * Math.sin(angle);
        minuteTicks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isFive ? '#555' : '#c0c0c0'}" stroke-width="${isFive ? 1.8 : 0.9}" stroke-linecap="round" />`;
      }
    }
    // 1〜12の外がわに「5・10・15…」の分の目じるし（最初は.clock-min-hintがopacity:0で見えない）
    let minuteHints = '';
    if (detailed) {
      const dir = countFromDelta != null && countFromDelta < 0 ? -1 : 1;
      for (let i = 1; i <= 12; i++) {
        const angle = (i * 30 - 90) * Math.PI / 180;
        const nx = cx + (r + 13) * Math.cos(angle);
        const ny = cy + (r + 13) * Math.sin(angle);
        const absMin = (i * 5) % 60;
        // ふつうは「12時＝0ふん」固定。countFromDeltaがある ときだけ、いまの針（minute）からの
        // かぞえかた（かける ほうこうは delta の 符号）に なおす。
        const label = countFromDelta == null
          ? absMin
          : (((dir === 1 ? absMin - minute : minute - absMin) % 60) + 60) % 60;
        // countFromDeltaが あるときは、こたえに たどりつくまでの ぶんだけ 出す（0は いまの針の いちなので 出さない。
        // 55まで ぜんぶ 出すと 見づらいため）。
        if (countFromDelta != null && (label <= 0 || label > Math.abs(countFromDelta))) continue;
        minuteHints += `<text class="clock-min-hint" x="${nx.toFixed(1)}" y="${(ny + 3).toFixed(1)}" font-size="9" text-anchor="middle">${label}</text>`;
      }
    }
    return `
      <svg viewBox="0 0 ${size} ${size}">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#333" stroke-width="3" />
        ${minuteTicks}
        ${ticks}
        ${minuteHints}
        <line class="clock-hour-hand" x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#333" stroke-width="5" stroke-linecap="round" />
        <line class="clock-minute-hand" x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#333" stroke-width="3" stroke-linecap="round" />
        <circle cx="${cx}" cy="${cy}" r="4" fill="#333" />
      </svg>
    `;
  }

  let clockAddMinAnimFrame = null;

  // とけい６（○ふんご・○ふんまえ）の 答え合わせの あと、はりを じっさいに ${addMin}ぶん 動かして見せる。
  // x1,y1（中心）は renderClockSVG が 描いた <line> からそのまま読む。x2,y2（さき）は毎フレーム
  // 角度から計算しなおす（renderClockSVGの 計算式と そろえてある）。
  // hourAngle・minuteAngleは total（のべ分数）からそのまま出す。360度ずれても cos/sin は
  // 同じ向きになるので、12をまたいでも・時だけ進んでも 特別な分岐なしで 正しい向きに回る。
  function animateClockHands(hour, minute, addMin, onDone) {
    if (clockAddMinAnimFrame) { cancelAnimationFrame(clockAddMinAnimFrame); clockAddMinAnimFrame = null; }
    const hourHand = el.clockFace.querySelector('.clock-hour-hand');
    const minuteHand = el.clockFace.querySelector('.clock-minute-hand');
    if (!hourHand || !minuteHand) { if (onDone) onDone(); return; }
    const cx = Number(hourHand.getAttribute('x1'));
    const cy = Number(hourHand.getAttribute('y1'));
    const fromTotal = hour * 60 + minute;
    const toTotal = fromTotal + addMin;
    const duration = Math.max(400, Math.abs(addMin) * 30);
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3); // おわりぎわを ゆっくりにして 止まる場所を 追えるようにする
      const total = fromTotal + (toTotal - fromTotal) * eased;
      const hourRad = (total * 0.5 - 90) * Math.PI / 180;
      const minRad = (total * 6 - 90) * Math.PI / 180;
      hourHand.setAttribute('x2', (cx + 28 * Math.cos(hourRad)).toFixed(1));
      hourHand.setAttribute('y2', (cy + 28 * Math.sin(hourRad)).toFixed(1));
      minuteHand.setAttribute('x2', (cx + 44 * Math.cos(minRad)).toFixed(1));
      minuteHand.setAttribute('y2', (cy + 44 * Math.sin(minRad)).toFixed(1));
      if (t < 1) { clockAddMinAnimFrame = requestAnimationFrame(tick); return; }
      clockAddMinAnimFrame = null;
      if (onDone) onDone();
    }
    clockAddMinAnimFrame = requestAnimationFrame(tick);
  }

  // ---------- とけい３（ボタンで　じこくを　あわせる） ----------
  const CLOCK_SET_ROUND_LENGTH = 5;
  const CLOCK_SET_DELTAS = [30, 60]; // 分。1年生むけに「30ふん」「1じかん」だけにしぼる
  const CLOCK_SET_DEFAULT_TOTAL_MINUTES = 360; // 初期表示は6時ちょうど（12時=0分を基準に、6時間ぶん=360分）

  function clockSetDeltaLabel(delta) {
    if (delta === 30) return '30ふん（はん）';
    if (delta === 60) return '1じかん';
    return `${delta}ふん`;
  }

  // ラウンド分の「なん時なん分に　あわせてね」というお題をつくる（ボタンに合わせて30分きざみ。デフォの6時ちょうどと同じものは出さない）
  // 6じちょうどは はりの はじめの いちと 同じなので 出さない。
  // 候補を ぜんぶ ならべてから、にがてな じこくが 出やすく なるように えらぶ。
  function buildClockSetItems(key) {
    const items = [];
    for (let hour = 1; hour <= 12; hour++) {
      [0, 30].forEach(minute => {
        if (hour === 6 && minute === 0) return;
        items.push({ hour, minute });
      });
    }
    return pickWeightedItems(key, items, CLOCK_SET_ROUND_LENGTH);
  }

  // 針を1本の縦線（12時/0分の位置を基準=0度）として描く。初期表示は6時なので、
  // 長針は12時のまま（0度）、短針だけ半周させた180度にしておく。あとはJSでtransform属性を書きかえて動かす
  function renderClockSetSVG() {
    const cx = 60, cy = 60, r = 55;
    let ticks = '';
    for (let i = 1; i <= 12; i++) {
      const angle = (i * 30 - 90) * Math.PI / 180;
      const tx = cx + (r - 14) * Math.cos(angle);
      const ty = cy + (r - 14) * Math.sin(angle);
      ticks += `<text x="${tx.toFixed(1)}" y="${(ty + 4).toFixed(1)}" font-size="11" text-anchor="middle" fill="#333">${i}</text>`;
    }
    const hourDeg = CLOCK_SET_DEFAULT_TOTAL_MINUTES * 0.5;
    const minuteDeg = CLOCK_SET_DEFAULT_TOTAL_MINUTES * 6;
    return `
      <svg viewBox="0 0 120 120">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#333" stroke-width="3" />
        ${ticks}
        <line class="clockset-hour-hand" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 28}" stroke="#333" stroke-width="5" stroke-linecap="round" transform="rotate(${hourDeg} ${cx} ${cy})" />
        <line class="clockset-minute-hand" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 44}" stroke="#333" stroke-width="3" stroke-linecap="round" transform="rotate(${minuteDeg} ${cx} ${cy})" />
        <circle cx="${cx}" cy="${cy}" r="4" fill="#333" />
      </svg>
    `;
  }

  let clockSetAnimFrame = null;

  // 針をfromTotalからtoTotalまで、毎フレームJSで角度を計算しながら自前でなめらかに動かす。
  // CSSのtransitionに任せると、180度やそれ以上の回転は「どっちまわりか」をブラウザが
  // 勝手に（行列ぶんかいで）決めてしまい、ぐるっと回らず針が不自然にワープして見える
  // （＋30ふんや＋1じかんでそれが目立った）ため、角度じたいをこちらで補間する。
  // 1時間（60分）ぶん動くのに1000msかけるペースで、動かす量が多いほど時間も長くする。
  function animateClockSetHands(fromTotal, toTotal) {
    if (clockSetAnimFrame) cancelAnimationFrame(clockSetAnimFrame);
    const hourHand = el.clockFace.querySelector('.clockset-hour-hand');
    const minuteHand = el.clockFace.querySelector('.clockset-minute-hand');
    if (!hourHand || !minuteHand) return;
    const duration = Math.abs(toTotal - fromTotal) * (1000 / 60);
    const start = performance.now();
    function tick(now) {
      const t = duration > 0 ? Math.min(1, (now - start) / duration) : 1;
      const current = fromTotal + (toTotal - fromTotal) * t;
      hourHand.setAttribute('transform', `rotate(${current * 0.5} 60 60)`);
      minuteHand.setAttribute('transform', `rotate(${current * 6} 60 60)`);
      clockSetAnimFrame = t < 1 ? requestAnimationFrame(tick) : null;
    }
    clockSetAnimFrame = requestAnimationFrame(tick);
  }

  // 針の角度（たまった分数）から、いまの時計が指している「なん時なん分」を求める
  function wrappedClockSetTime() {
    const cycle = 720;
    const wrapped = ((state.clockSetTotalMinutes % cycle) + cycle) % cycle;
    let hour = Math.floor(wrapped / 60);
    const minute = wrapped % 60;
    if (hour === 0) hour = 12;
    return { hour, minute };
  }

  function renderClockSetArea() {
    if (clockSetAnimFrame) { cancelAnimationFrame(clockSetAnimFrame); clockSetAnimFrame = null; }
    state.clockSetTotalMinutes = CLOCK_SET_DEFAULT_TOTAL_MINUTES;
    el.clockFace.innerHTML = renderClockSetSVG();
    el.clockFace.classList.remove('hidden');
    el.clocksetArea.classList.remove('hidden');
    el.clocksetConfirmBtn.classList.remove('correct', 'wrong');
    el.clocksetConfirmBtn.disabled = false;
    el.clocksetResetBtn.disabled = false;
    el.clocksetPlusGrid.innerHTML = CLOCK_SET_DELTAS.map(d => `
      <button class="clockset-btn clockset-btn-plus" data-delta="${d}">+${clockSetDeltaLabel(d)}</button>
    `).join('');
    el.clocksetMinusGrid.innerHTML = CLOCK_SET_DELTAS.map(d => `
      <button class="clockset-btn clockset-btn-minus" data-delta="${-d}">-${clockSetDeltaLabel(d)}</button>
    `).join('');
  }

  // ---------- サクランボ式のヒント（くり上がりのたしざん・くり下がりのひきざん） ----------
  // 問題が出てから2びょうたっても こたえていない ときに、式の下にうっすら 浮かび上がらせる。
  //   たしざん  9 + 4 → 小さい 4 を 1 と 3 に わける（9 + 1 = 10、そこに 3）
  //   たしざん  3 + 9 → 小さい 3 を 2 と 1 に わける（9 + 1 = 10、そこに 2）
  //   ひきざん 14 - 8 → まえの 14 を 10 と 4 に わける（10 - 8 を 先に 計算する「げんかほう」）
  const SAKURANBO_DELAY_MS = 3000;
  // くり下がりの 2だんめの ヒント（10と 引く数に ななめせんを 引いて、のこりを 書く）。
  // さくらんぼが 出てから、さらに 3びょう まよったら 出す。
  const SAKURANBO_STEP2_DELAY_MS = SAKURANBO_DELAY_MS + 3000;
  // かんじの「べつのよみ」ヒントを 出すまでの 時間
  //（よみを 思い出す 時間を 先に あげたいため）。
  const KANJI_HINT_DELAY_MS = 3000;
  // とけい４〜６（2年生）で、文字ばんの外に「5・10・15…」の分の目じるしを 出すまでの 時間。
  const CLOCK_MIN_HINT_DELAY_MS = 3000;

  // この問題に サクランボが いるかどうか。くり上がり・くり下がりの ない 問題（たしざん１・ひきざん１）は null。
  // target は サクランボを ぶら下げる 数字（'a' = まえ、'b' = うしろ）、
  // left / right は その下に ならぶ 左・右の 丸の中の数。
  function sakuranboSplit(q) {
    if (!q || typeof q.a !== 'number' || typeof q.b !== 'number') return null;
    if (q.op === '+' && q.a < 10 && q.b < 10 && q.a + q.b > 10) {
      // わるのは つねに 小さい ほうの数。小さい数を わけた ほうがあたまの中で 計算しやすいため
      // （例：3 + 9 は 9 を 7と2 に わるより、3 を 2と1 に わって 9 + 1 = 10 にする ほうがらく）。
      // 10 に する あいては わらない ほうの数なので、その数に むけている側の 丸に
      // 「10 にするのに つかうぶん」を おく（線が そのまま つながって 見えるように）。
      if (q.a < q.b) {
        const toTen = 10 - q.b;                    // うしろの数を 10 にするのに つかうぶん
        return { target: 'a', left: q.a - toTen, right: toTen };
      }
      const toTen = 10 - q.a;                      // まえの数を 10 にするのに つかうぶん
      return { target: 'b', left: toTen, right: q.b - toTen };
    }
    // ひきざんは 引かれる数（まえ）を 10 と のこり に わけないと 「10 から引く」形に ならないので、
    // こちらは 小さい ほうでは なく まえの数を わる。
    if (q.op === '-' && q.a > 10 && q.b < 10 && q.a % 10 < q.b) {
      // rest は 2だんめの ヒントで 10の下に 書く数（15 - 7 なら 10 - 7 = 3。あとは 3 と 5 を たすだけ）
      return { target: 'a', left: 10, right: q.a - 10, rest: 10 - q.b };
    }
    return null;
  }

  function sakuranboHTML(split) {
    return `
      <span class="sakuranbo" aria-hidden="true">
        <svg viewBox="0 0 140 98">
          <line x1="70" y1="6" x2="36" y2="40" />
          <line x1="70" y1="6" x2="104" y2="40" />
          <circle cx="36" cy="68" r="27" />
          <circle cx="104" cy="68" r="27" />
          <text x="36" y="68">${split.left}</text>
          <text x="104" y="68">${split.right}</text>
          ${split.rest ? `<g class="sakuranbo-step2">
            <line class="strike" x1="14" y1="90" x2="58" y2="46" />
            <circle class="pair" cx="104" cy="68" r="27" />
            <text class="rest" x="36" y="117">${split.rest}</text>
          </g>` : ''}
        </svg>
      </span>
    `;
  }

  // たしざん・ひきざんの式。数字を span で つつんで、その真下に サクランボを かさねる。
  function renderNumberFormulaHTML(q) {
    const split = sakuranboSplit(q);
    const term = (value, name) =>
      `<span class="num-term">${value}${split && split.target === name ? sakuranboHTML(split) : ''}${
        split && split.rest && name === 'b' ? '<span class="sakuranbo-step2 num-strike" aria-hidden="true"></span>' : ''}</span>`;
    return `${term(q.a, 'a')} ${q.op} ${term(q.b, 'b')} = ?`;
  }

  // 「まよったら そっと出る ヒント」の タイマー。
  // 問題を 出しなおす ときは かならず clearDelayedHints() で 止める
  //（前の問題の タイマーが のこっていると、つぎの問題で いきなり ヒントが 出て しまう）。
  let hintTimers = [];

  function clearDelayedHints() {
    hintTimers.forEach(clearTimeout);
    hintTimers = [];
  }

  // いま出ている問題に しこんである ヒントを、それぞれの まち時間のあとに フェードインさせる。
  //   .sakuranbo   … くり上がり・くり下がりの わけかた（3びょう、サクランボのチェックがONのときだけ）
  //   .sakuranbo-step2 … くり下がりの つづき。10から 引いた のこり（6びょう、同上）
  //   .kanji-hint  … おなじ字の べつのよみ（3びょう）
  //   .clock-min-hint … とけい４〜６の「5・10・15…」分の目じるし（3びょう）
  // kanji-hint・clock-min-hintは チェックボックスが 出ない画面でも 出したいヒントなので、
  // サクランボの「ヒントを出す」設定（sakuranboHintOn）には かからない。
  function scheduleDelayedHints() {
    clearDelayedHints();
    [
      ['.sakuranbo', SAKURANBO_DELAY_MS, el.problem, true],
      ['.sakuranbo-step2', SAKURANBO_STEP2_DELAY_MS, el.problem, true],
      ['.kanji-hint', KANJI_HINT_DELAY_MS, el.problem, false],
      ['.clock-min-hint', CLOCK_MIN_HINT_DELAY_MS, el.clockFace, false],
    ].forEach(([selector, wait, container, gated]) => {
      const hints = Array.from(container.querySelectorAll(selector));
      if (hints.length === 0) return;
      if (gated && !sakuranboHintOn()) return;
      // 問題の とちゅうで チェックを 入れた ときは、もう たった 時間の ぶんだけ 早く 出す
      const delay = Math.max(0, wait - (Date.now() - state.questionStartTime));
      hintTimers.push(setTimeout(() => hints.forEach(h => h.classList.add('show')), delay));
    });
  }

  // ---------- 「ヒントを 出す」チェック（さくらんぼ） ----------
  // スタート前と 問題の 下の 2か所に 出るが、設定は 1つ（クラウドに のこる）。
  // はじめて つかう ときは これまでどおり「出す」。
  function sakuranboHintOn() {
    return getState('sakuranbo_hint', true) !== false;
  }

  // たしざん１など、さくらんぼが 1問も 出ない ラウンドには チェックを 出さない
  function roundHasSakuranbo() {
    return state.queue.some(q => MODE_KIND[state.key === 'review' ? q.__srcKey : state.key] === 'number' && sakuranboSplit(q));
  }

  function syncHintToggles() {
    [el.startHintToggle, el.gameHintToggle].forEach(label => {
      label.querySelector('input').checked = sakuranboHintOn();
    });
  }

  // スタート画面に もどす とき（ラウンドの はじめ）の じゅんび
  function resetHintUI() {
    syncHintToggles();
    el.startHintToggle.classList.toggle('hidden', !roundHasSakuranbo());
    el.voiceToggle.querySelector('input').checked = kukuVoiceOn();
    el.voiceToggle.classList.toggle('hidden', !canSpeak() || !state.queue.some(q => q.op === '×'));
    el.gameHintToggle.classList.add('hidden');
    el.hintRow.classList.add('hidden');
  }

  // ---------- 文章の 問題の「ヒント」ボタン ----------
  // よみとりの ヒントは お題の データから さがす
  //（まえに まちがえて ほぞんされた 問題には、ヒントが 入って いないため）。
  function dokkaiHint(itemKey, q) {
    const topic = (DOKKAI_DATASETS[itemKey] || []).find(t => t.title === q.title);
    return topic && topic.questions.find(item => item.q === q.q);
  }

  // 文の 中の ことばに、あとから マーカーを 引けるように しるしを つける
  function withHintMarks(html, words) {
    return (words || []).reduce((s, w) => s.replace(w, `<span class="hint-mark">${w}</span>`), html);
  }

  function prepareHintButton(hint) {
    el.hintRow.classList.toggle('hidden', !hint);
    el.hintBtn.disabled = false;
    el.hintMsg.textContent = 'こまったら　おしてね';
    el.hintMsg.classList.remove('show');
    el.hintMsg.dataset.hint = hint || '';
  }

  // ひっ算は おす たびに 1だんずつ くわしく なる
  function showHissanHint() {
    if (state.hissanBuilding) { showHissanBuildHint(); return; }
    const q = state.queue[state.qIndex];
    state.hissanHintStep++;
    el.problem.innerHTML = renderHissanQuizBoard(q, state.hissanHintStep);
    // 式の とちゅうで 改行しないように する
    el.hintMsg.innerHTML = hissanHintText(q, state.hissanHintStep)
      .replace(/\d+(?:[＋－＝]\d+)+/g, '<span class="hint-formula">$&</span>');
    el.hintMsg.classList.add('show');
    el.hintBtn.disabled = state.hissanHintStep >= HISSAN_HINT_STEPS;
  }

  // 3けたの ひっ算（4たくクイズの 図）の ヒント。2けたの ひっ算と 同じように、
  // 1回め：一のくらいに 色　2回めから：こたえを 1けたずつ。いちばん 上の けたは 出さない。
  function showColumnHint(v) {
    const step = ++state.hissanHintStep;
    const answer = v.op === '+' ? v.a + v.b : (v.op === '-' ? v.a - v.b : v.a * v.b);
    el.problem.querySelector('.quiz-visual').innerHTML =
      lessonVisualHTML(Object.assign({}, v, { step: step - 1, focus: Math.max(0, step - 2) }));
    el.hintMsg.innerHTML = columnHintText(v, step);
    el.hintMsg.classList.add('show');
    el.hintBtn.disabled = step >= String(answer).length;
  }

  function columnHintText(v, step) {
    const digit = (n, i) => Math.floor(n / Math.pow(10, i)) % 10;
    const formula = (s) => `<span class="hint-formula">${s}</span>`;
    const sign = { '+': '＋', '-': '－', '×': '×' }[v.op];
    if (step === 1) return `一のくらいから　けいさんするよ。${formula(`${digit(v.a, 0)}${sign}${digit(v.b, 0)}`)} は？`;
    const target = step - 2;
    const place = `${LESSON_PLACE_LABELS[target]}のくらい：`;
    let carry = 0; // 下の くらいからの くり上がり（ひき算では かした 1）
    for (let i = 0; ; i++) {
      const a = digit(v.a, i);
      const b = v.op === '×' ? v.b : digit(v.b, i);
      if (v.op === '-') {
        const top = a - carry;
        const borrow = top < b;
        if (i === target) {
          return borrow
            ? `${place}ひけないから　となりから 10 もらって　${formula(`${top + 10}－${b}＝${top + 10 - b}`)}`
            : `${place}${formula(`${top}－${b}＝${top - b}`)}${carry ? '（1 あげた あと）' : ''}`;
        }
        carry = borrow ? 1 : 0;
      } else {
        const sum = v.op === '×' ? a * b + carry : a + b + carry;
        if (i === target) {
          const plus = carry ? `＋${carry}` : '';
          const up = Math.floor(sum / 10);
          return `${place}${formula(`${a}${sign}${b}${plus}＝${sum}`)}${up ? `。${up} を　くり上げるよ` : ''}`;
        }
        carry = Math.floor(sum / 10);
      }
    }
  }

  function showSentenceHint() {
    el.hintBtn.disabled = true;
    el.hintMsg.textContent = el.hintMsg.dataset.hint;
    if (hasFurigana(currentItemKey())) addFurigana(el.hintMsg);
    el.hintMsg.classList.add('show');
    const marks = Array.from(el.problem.querySelectorAll('.hint-mark'));
    marks.forEach(m => m.classList.add('show'));
    const figure = el.problem.querySelector('.quiz-visual');
    if (figure) { figure.classList.add('glow-on'); tickGlow(); }
    // よみとりの 本文は 中で スクロールするので、マーカーの ところまで うごかす
    const box = el.problem.querySelector('.dokkai-text');
    if (box && marks[0]) {
      box.scrollTop += marks[0].getBoundingClientRect().top - box.getBoundingClientRect().top - 12;
    }
  }

  // かんじの「べつのよみ」ヒント。おなじ字の ほかの よみを 1つ 出す。
  // 例：「みぎ」の もんだいで まよったら →「う」とも よむよ！
  // 音と訓を むすびつけて 字を 思い出せるように するのが ねらい。
  //
  // 出さない ばあいが 2つ ある。
  //   1. よみが 1つしか ない字（円・王 など）＝ 出せる ものが ない
  //   2. そのよみが、いま ならんでいる せんたくしの ほかの字にも あてはまる とき
  //      （例：「草」の もんだいで せんたくしに「早」が ある のに「そう」と 出すと、
  //        どちらでも 合って しまい、かえって まよわせる）
  function kanjiReadingHintHTML(itemKey, q, choices) {
    const ds = KANJI_DATASETS[itemKey];
    const entry = ds && ds.data.find(d => d.kanji === q.kanji);
    if (!entry) return '';
    const rivalReadings = new Set();
    (choices || []).forEach(choice => {
      if (choice === q.kanji) return;
      const rival = ds.data.find(d => d.kanji === choice);
      if (rival) rival.patterns.forEach(pt => rivalReadings.add(pt.reading));
    });
    const pick = entry.patterns
      .map(pt => pt.reading)
      .find(r => r !== q.reading && !rivalReadings.has(r));
    if (!pick) return '';
    return `<span class="kanji-hint">💡「${pick}」とも　よむよ！</span>`;
  }

  // ---------- かんじ（1年生でならう80字の穴あき問題） ----------
  const KANJI_ROUND_LENGTH = 15;
  const KANJI_MASTER_THRESHOLD = 1; // 正解1回で「おぼえた」判定
  const KANJI_DONT_KNOW = '__dontknow__'; // 「わからない」ボタンの値。どの漢字とも一致しない
  // 学校でならった（ので問題に出していい）かんじの登録は tokkun_kanji_learned テーブルで持つ
  const KANJI_LEARN_MIN_REQUIRED = 10; // とうろくがこの数以下だと「まずかんじをおぼえよう！」でれんしゅうできない
  const KANJI_KEY_TO_GRADE = { kanji1: 1, kanji2: 2, kanji3: 3, kanji4: 4, kanji5: 5, kanji6: 6 };

  // 似ている字のグループ（kanji-data.js／kanji-data-g2.js）から「この字に対する似た字リスト」を作る
  function buildConfusableMap(groups) {
    const map = {};
    (groups || []).forEach(group => { group.forEach(k => { map[k] = group; }); });
    return map;
  }
  const KANJI_CONFUSABLE_MAP = buildConfusableMap(KANJI_CONFUSABLE_GROUPS);
  const KANJI_CONFUSABLE_MAP_G2 = buildConfusableMap(KANJI_CONFUSABLE_GROUPS_G2);
  const KANJI_CONFUSABLE_MAP_G3 = buildConfusableMap(KANJI_CONFUSABLE_GROUPS_G3);
  const KANJI_CONFUSABLE_MAP_G4 = buildConfusableMap(KANJI_CONFUSABLE_GROUPS_G4);
  const KANJI_CONFUSABLE_MAP_G5 = buildConfusableMap(KANJI_CONFUSABLE_GROUPS_G5);
  const KANJI_CONFUSABLE_MAP_G6 = buildConfusableMap(KANJI_CONFUSABLE_GROUPS_G6);
  // 学年ごとのかんじデータ一式。新しい学年のかんじモードを追加するときはここに登録する。
  // 字そのものは学年間で重複しない前提なので、tokkun_kanji_statsは共通で使える。
  const KANJI_DATASETS = {
    kanji1: { data: KANJI_DATA, confusableMap: KANJI_CONFUSABLE_MAP, thresholds: KANJI_LEVEL_THRESHOLDS },
    kanji2: { data: KANJI_DATA_G2, confusableMap: KANJI_CONFUSABLE_MAP_G2, thresholds: KANJI_LEVEL_THRESHOLDS_G2 },
    kanji3: { data: KANJI_DATA_G3, confusableMap: KANJI_CONFUSABLE_MAP_G3, thresholds: KANJI_LEVEL_THRESHOLDS_G3 },
    kanji4: { data: KANJI_DATA_G4, confusableMap: KANJI_CONFUSABLE_MAP_G4, thresholds: KANJI_LEVEL_THRESHOLDS_G4 },
    kanji5: { data: KANJI_DATA_G5, confusableMap: KANJI_CONFUSABLE_MAP_G5, thresholds: KANJI_LEVEL_THRESHOLDS_G5 },
    kanji6: { data: KANJI_DATA_G6, confusableMap: KANJI_CONFUSABLE_MAP_G6, thresholds: KANJI_LEVEL_THRESHOLDS_G6 },
  };
  // かんじずかんの学年タブ→かんじモードキーの対応
  const ZUKAN_GRADE_KEY = { 1: 'kanji1', 2: 'kanji2', 3: 'kanji3', 4: 'kanji4', 5: 'kanji5', 6: 'kanji6' };

  function loadKanjiStats() {
    return cache.kanjiStats;
  }

  function saveKanjiStats(stats) {
    cache.kanjiStats = stats;
  }

  function recordKanjiAnswer(kanji, isCorrect) {
    const stats = loadKanjiStats();
    const s = stats[kanji] || { seen: 0, correct: 0 };
    s.seen++;
    if (isCorrect) s.correct++;
    stats[kanji] = s;
    saveKanjiStats(stats);
    pushKanjiStatToCloud(kanji, s);
  }

  // ---------- かんじ正答率のクラウド保存（Supabase） ----------
  function pushKanjiStatToCloud(kanji, stat) {
    cloudUpsert('tokkun_kanji_stats',
      { kanji, seen: stat.seen, correct: stat.correct, updated_at: new Date().toISOString() },
      'かんじせいせき');
  }

  function isKanjiMastered(kanji, stats) {
    const s = stats[kanji];
    return !!s && s.correct >= KANJI_MASTER_THRESHOLD;
  }

  // ---------- ならったかんじ（学校でまだならっていない字を問題に出さないための登録） ----------
  function loadKanjiLearned() {
    return cache.kanjiLearned;
  }

  function saveKanjiLearned(learned) {
    cache.kanjiLearned = learned;
  }

  // learned[kanji]は { learned: true/false, updatedAt: ISO日時 } の形。
  // （古いバージョンではtrue/falseの値だけを入れていたので、その形も読めるようにしておく）
  function isKanjiLearned(kanji, learned) {
    const r = learned[kanji];
    if (!r) return false;
    return typeof r === 'boolean' ? r : !!r.learned;
  }

  // タップでON/OFFするたびに、そのままクラウドへ保存する
  function setKanjiLearned(kanji, isLearned) {
    const learned = loadKanjiLearned();
    const record = { learned: isLearned, updatedAt: new Date().toISOString() };
    learned[kanji] = record;
    saveKanjiLearned(learned);
    pushKanjiLearnedToCloud(kanji, record);
  }

  // ---------- ならったかんじのクラウド保存（Supabase） ----------
  function pushKanjiLearnedToCloud(kanji, record) {
    cloudUpsert('tokkun_kanji_learned',
      { kanji, learned: record.learned, updated_at: record.updatedAt },
      'ならったかんじ');
  }

  // モードキー（kanji1/kanji2/kanji3）に対応する学年の字のうち、ならった、と登録された字だけを返す
  function learnedDatasetFor(key) {
    const ds = KANJI_DATASETS[key];
    const learned = loadKanjiLearned();
    return ds.data.filter(d => isKanjiLearned(d.kanji, learned));
  }

  // ---------- まだ ならって いない 漢字 ----------
  // さきの 学年の 問題を 出す とき、読めない 漢字で つまずかない ように する。
  //   ・下の 学年の 字と、「ならったかんじ」に とうろくした 字は 読める
  //   ・1〜3年の クイズ・ことば・よみとりは ふりがな（js/furigana.js）を つけるので、そこに ある ことばも 読める
  //   ・じゅくごは ふりがなを つけると こたえが わかって しまうので、読める 問題だけを 出す
  // とうろくが ふえると 読める 問題も ふえて、しぜんに むずかしい 問題まで すすむ。
  const HAN = /[\u3400-\u9fff]/;
  let kanjiGradeMap = null;
  function canReadKanji(ch) {
    if (!kanjiGradeMap) {
      kanjiGradeMap = {};
      Object.keys(ZUKAN_GRADE_KEY).forEach(g => KANJI_DATASETS[ZUKAN_GRADE_KEY[g]].data.forEach(d => { kanjiGradeMap[d.kanji] = Number(g); }));
    }
    const g = kanjiGradeMap[ch];
    if (!g || g === 1 || g < currentGrade()) return true; // 小学校で ならわない 字は しらべようが ないので とおす
    return isKanjiLearned(ch, loadKanjiLearned());
  }

  const FURIGANA = (typeof FURIGANA_WORDS === 'undefined' ? [] : FURIGANA_WORDS)
    .map(mark => ({ text: mark.replace(/\[.*?\]|[{}]/g, ''), mark }))
    .sort((a, b) => b.text.length - a.text.length);

  // ならった 字でも 音読み・訓読みを ぜんぶ 知って いる わけでは ないので、
  // この 学年までは ならった 字にも ふりがなを つける（問題・レッスンも この 学年の ぶんまで）
  const FURIGANA_ALWAYS_GRADE = 3;

  // 文を [文字, ふりがなの ことば または null] に 分ける
  function splitFurigana(text) {
    const always = currentGrade() <= FURIGANA_ALWAYS_GRADE;
    const parts = [];
    let plain = '';
    for (let i = 0; i < text.length;) {
      const hit = FURIGANA.find(({ text: w }) => text.startsWith(w, i)
        && !(HAN.test(w[0]) && HAN.test(text[i - 1] || ''))
        && !(HAN.test(w[w.length - 1]) && HAN.test(text[i + w.length] || ''))
        && (always || [...w].some(ch => !canReadKanji(ch))));
      if (hit) {
        if (plain) parts.push([plain, null]);
        plain = '';
        parts.push([hit.text, hit.mark]);
        i += hit.text.length;
      } else {
        plain += text[i++];
      }
    }
    if (plain) parts.push([plain, null]);
    return parts;
  }

  // 画面に 出した 文に ふりがなを つける（図の 中の 文字＝SVG は のぞく）
  function addFurigana(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (HAN.test(n.data) && !n.parentElement.closest('svg, ruby, .furi-done')) nodes.push(n);
    }
    nodes.forEach(n => {
      const parts = splitFurigana(n.data);
      if (!parts.some(p => p[1])) return;
      const span = document.createElement('span');
      span.className = 'furi-done'; // よみとりの 本文は つかいまわすので、2回 つけない ための しるし
      span.innerHTML = parts.map(([text, mark]) => (mark
        ? mark.replace(/(?:\{(.*?)\}|([\u3400-\u9fff]+))\[(.*?)\]/g, (_, a, b, yomi) => `<ruby class="furi">${a || b}<rt>${yomi}</rt></ruby>`)
        : text.replace(/&/g, '&amp;').replace(/</g, '&lt;'))).join('');
      n.replaceWith(span);
    });
  }

  const FURIGANA_QUIZ_KEYS = new Set([
    typeof QUIZ_DATA_G1 === 'undefined' ? {} : QUIZ_DATA_G1,
    typeof QUIZ_DATA_G2 === 'undefined' ? {} : QUIZ_DATA_G2,
    typeof QUIZ_DATA_G3 === 'undefined' ? {} : QUIZ_DATA_G3,
    typeof STUDY_DATA === 'undefined' ? {} : STUDY_DATA[3],
  ].flatMap(Object.keys));

  function hasFurigana(key) {
    return ['kotoba1', 'kotoba2', 'dokkai1', 'dokkai2'].includes(key) || FURIGANA_QUIZ_KEYS.has(key);
  }

  function isReadableItem(key, item) {
    if (key === 'bushuA3') return true; // 漢字の 形を 見る もんだい。読めなくて よい（氵・亻などは「習う 漢字」に 無い）
    const text = MODE_KIND[key] === 'kanjiWord' ? item.word
      : JSON.stringify(item, (k, v) => (k === 'hint' && !hasFurigana(key) ? undefined : v));
    const rest = hasFurigana(key) ? splitFurigana(text).filter(p => !p[1]).map(p => p[0]).join('') : text;
    return [...rest].every(ch => !HAN.test(ch) || canReadKanji(ch));
  }

  // 1ラウンドに いる 数（よみとりは お題 1つ）と、もとの 問題
  function readableSourceOf(key) {
    const kind = MODE_KIND[key];
    if (kind === 'kotoba') return { items: KOTOBA_DATASETS[key] || [], need: KOTOBA_ROUND_LENGTH };
    if (kind === 'kanjiWord') return { items: KANJI_WORD_DATASETS[key] || [], need: KANJI_WORD_ROUND_LENGTH };
    if (kind === 'dokkai') return { items: DOKKAI_DATASETS[key] || [], need: 1 };
    return null; // けいさん・とけいなど、漢字を 読まなくて よい モード
  }

  // 読める 問題だけ に する。1ラウンドぶんも 無い ときは、じぶんで えらんで はじめた ときに こまるので ぜんぶ
  function readableItems(key) {
    const { items, need } = readableSourceOf(key);
    const ok = items.filter(item => isReadableItem(key, item));
    return ok.length >= need ? ok : items;
  }

  // 日課に 出して よいか（読める 問題が 1ラウンドぶん あるか）
  function isModeReadable(key) {
    const src = readableSourceOf(key);
    return !src || src.items.filter(item => isReadableItem(key, item)).length >= src.need;
  }

  // かんじモードは、ならった字が一定数より多くないと問題がつくれない（＆出すぎてやる気をなくさないため）
  function hasEnoughLearnedKanji(key) {
    if (MODE_KIND[key] !== 'kanji') return true;
    return learnedDatasetFor(key).length > KANJI_LEARN_MIN_REQUIRED;
  }

  // まだ1回も正解していない「未修得」の字を優先して出す。おぼえた字も復習用に低い重みでときどきまぜる
  // （おぼえた字どうしでは、正答率がひくいほど少し出やすくする）
  function pickWeightedKanjiSet(count, dataset) {
    const stats = loadKanjiStats();
    const candidates = dataset.map(d => {
      const s = stats[d.kanji];
      const seen = s ? s.seen : 0;
      const correct = s ? s.correct : 0;
      const accuracy = seen > 0 ? correct / seen : 0;
      const weight = isKanjiMastered(d.kanji, stats) ? (1 - accuracy) * 0.3 + 0.1 : 1;
      return { kanji: d.kanji, weight };
    });
    const chosen = [];
    for (let i = 0; i < count && candidates.length > 0; i++) {
      const total = candidates.reduce((sum, c) => sum + c.weight, 0);
      let r = Math.random() * total;
      let idx = candidates.length - 1;
      for (let j = 0; j < candidates.length; j++) {
        r -= candidates[j].weight;
        if (r <= 0) { idx = j; break; }
      }
      chosen.push(candidates[idx].kanji);
      candidates.splice(idx, 1);
    }
    return chosen;
  }

  // 正解の字に似た字をできるだけ選択肢にまぜつつ、4択ぶん選ぶ
  function generateKanjiChoices(correctKanji, dataset, confusableMap) {
    const allKanji = dataset.map(d => d.kanji);
    const clusterMates = shuffle((confusableMap[correctKanji] || []).filter(k => k !== correctKanji && allKanji.includes(k)));
    const chosen = clusterMates.slice(0, 3);
    const fallbackPool = shuffle(allKanji.filter(k => k !== correctKanji && !chosen.includes(k)));
    let fi = 0;
    while (chosen.length < 3 && fi < fallbackPool.length) {
      chosen.push(fallbackPool[fi]);
      fi++;
    }
    return shuffle([correctKanji, ...chosen]);
  }

  // ---------- おかね（こうかで　きんがくを　つくる） ----------
  const COIN_ROUND_LENGTH = 5;
  const COIN_VALUES = {
    coin1: [500, 100, 50, 10, 5, 1],
    coin2: [10000, 5000, 1000, 500, 100, 50, 10, 5, 1],
  };
  const COIN_RANGE = { coin1: [6, 500], coin2: [1001, 99999] };
  const COIN_BILL_MIN = 1000; // これ以上は おさつ（四角）で 見せる
  // 99999円は 29まいも いるので、こたえに いる まい数が 多すぎる 金がくは 出さない
  const COIN_MAX_PIECES = 14;

  function coinPiecesNeeded(target, values) {
    let rest = target;
    return values.reduce((count, v) => {
      const n = Math.floor(rest / v);
      rest -= n * v;
      return count + n;
    }, 0);
  }

  // 額面そのままではない（複数まい組み合わせる練習になる）金額をつくる
  function randomCoinTarget(key) {
    const values = COIN_VALUES[key];
    const [min, max] = COIN_RANGE[key];
    let target;
    do {
      target = randInt(min, max);
    } while (values.includes(target) || coinPiecesNeeded(target, values) > COIN_MAX_PIECES);
    return target;
  }

  // ---------- ことば（じょし・はんたいことば・なかまはずれ・カタカナ・ようすのことば・よみかた） ----------
  const KOTOBA_ROUND_LENGTH = 10;
  // 学年ごとのことばデータ。新しい学年のことばモードを追加するときはここに登録する。
  const KOTOBA_DATASETS = {
    kotoba1: typeof KOTOBA_DATA === 'undefined' ? [] : KOTOBA_DATA,
    kotoba2: typeof KOTOBA_DATA_G2 === 'undefined' ? [] : KOTOBA_DATA_G2,
  };
  // UPPER_QUESTS の モードは 数が 多いので、学年ごとに 1つの ファイルに まとめて 書いて ある
  //（js/quiz-data-g1.js 〜 g6.js）。中の キーが そのまま モードキーに なる。
  [
    typeof QUIZ_DATA_G1 === 'undefined' ? {} : QUIZ_DATA_G1,
    typeof QUIZ_DATA_G2 === 'undefined' ? {} : QUIZ_DATA_G2,
    typeof QUIZ_DATA_G3 === 'undefined' ? {} : QUIZ_DATA_G3,
    typeof QUIZ_DATA_G4 === 'undefined' ? {} : QUIZ_DATA_G4,
    typeof QUIZ_DATA_G5 === 'undefined' ? {} : QUIZ_DATA_G5,
    typeof QUIZ_DATA_G6 === 'undefined' ? {} : QUIZ_DATA_G6,
  ].concat(typeof STUDY_DATA === 'undefined' ? [] : Object.values(STUDY_DATA)).forEach(byMode => {
    Object.keys(byMode).forEach(key => { KOTOBA_DATASETS[key] = byMode[key]; });
  });
  // 4〜6年の もんだいには、しゅるいごとの ヒントを つける
  Object.entries(typeof UPPER_HINTS === 'undefined' ? {} : UPPER_HINTS).forEach(([key, hints]) => {
    KOTOBA_DATASETS[key].forEach(q => { q.hint = q.hint || hints[q.type]; });
  });

  // ---------- かんじ レベル２（じゅくごの読み方を4択でえらぶ） ----------
  const KANJI_WORD_ROUND_LENGTH = 10;
  // 学年ごとの じゅくご＋読み方 データ（{word, reading} の配列）。
  const KANJI_WORD_DATASETS = {
    kanjiWord1: typeof KANJI_WORD_DATA === 'undefined' ? [] : KANJI_WORD_DATA,
    kanjiWord2: typeof KANJI_WORD_DATA_G2 === 'undefined' ? [] : KANJI_WORD_DATA_G2,
    kanjiWord3: typeof KANJI_WORD_DATA_G3 === 'undefined' ? [] : KANJI_WORD_DATA_G3,
    kanjiWord4: typeof KANJI_WORD_DATA_G4 === 'undefined' ? [] : KANJI_WORD_DATA_G4,
    kanjiWord5: typeof KANJI_WORD_DATA_G5 === 'undefined' ? [] : KANJI_WORD_DATA_G5,
    kanjiWord6: typeof KANJI_WORD_DATA_G6 === 'undefined' ? [] : KANJI_WORD_DATA_G6,
  };

  // まちがいの選択肢は、同じ学年のプールの中から他のじゅくごをランダムに3つえらぶ。
  // field は 'reading'（よみを えらぶ とき）か 'word'（かんじを えらぶ とき）。
  // 同じ よみ・同じ じゅくご が 2つ ならばない よう、Set で 重複を とりのぞいてから えらぶ。
  function generateKanjiWordChoices(correct, pool, field) {
    const others = shuffle(Array.from(new Set(pool.map(p => p[field]))).filter(v => v !== correct));
    return shuffle([correct, ...others.slice(0, 3)]);
  }

  // ---------- よみとり（文章を読んで4択でこたえる） ----------
  // 1ラウンド＝お題1つぶん。そのお題に入っている問題（4〜5こ）を、書いてある じゅんばんに ぜんぶ出す。
  // 本文は どの問題でも おなじものを 出す（読みかえしながら こたえられるように）。
  const DOKKAI_DATASETS = {
    dokkai1: typeof DOKKAI_DATA === 'undefined' ? [] : DOKKAI_DATA,
    dokkai2: typeof DOKKAI_DATA_G2 === 'undefined' ? [] : DOKKAI_DATA_G2,
  };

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

  // ---------- おなじ数ずつ たす（たしざん３・４。かけ算の じゅんび） ----------
  // 2＋2＝4 → 4＋2＝6 → 6＋2＝8 のように、まえの こたえに おなじ数を たしていく。
  // 九九の「だん」を ながれで おぼえられるように、1つの数を 9つぶん（6なら 54）まで
  // とちゅうで ほかの数を まぜずに 8問 つづけて 出す。
  // 1ラウンドは 2つの数で 16問。どの 2つに するかは 日がわり（下の 2くみを 1日おき）で、
  // おなじ日は 何回 やっても おなじ数が 出る（くりかえして おぼえるため）。
  // 1年生は「×」を まだ ならわないので、式には 出さず「2が 4つで 8」と ことばで 見せる。
  const STEP_ADD_NUMBERS = { addStep1: [[2, 4], [3, 5]], addStep2: [[6, 8], [7, 9]] };
  const STEP_ADD_GROUPS = 9;

  function buildStepAddItems(key) {
    const items = [];
    const now = new Date();
    // 0:00 きりかわりの 日づけを 通し番号に する（月を またいでも かならず 1日おきに なる）
    const dayNumber = Math.round(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    const pairs = STEP_ADD_NUMBERS[key];
    pairs[dayNumber % pairs.length].forEach(n => {
      for (let i = 1; i < STEP_ADD_GROUPS; i++) items.push({ a: n * i, b: n, op: '+' });
    });
    return items;
  }

  // 式の下に 出す「まとまり」の図。いま たす まとまりだけ 色を かえる。
  // まだ 出て いない まとまりも 空の わくで 先に ならべて おくので、
  // 問題が すすんでも 高さが かわらない（＝下の せんたくしボタンが 動かない）。
  function renderStepAddHTML(q) {
    const current = q.a / q.b + 1; // いま たす まとまりが 何こめか
    const groups = Array.from({ length: STEP_ADD_GROUPS }, (_, i) => {
      const nth = i + 1;
      const cls = nth === current ? ' now' : (nth > current ? ' empty' : '');
      const dots = nth <= current ? '<i></i>'.repeat(q.b) : '';
      const total = nth < current ? q.b * nth : (nth === current ? '?' : '');
      return `<span class="step-group${cls}"><span class="step-dots">${dots}</span><span class="step-total">${total}</span></span>`;
    }).join('');
    return `<div>${q.a} + ${q.b} = ?</div><div class="step-groups" aria-hidden="true">${groups}</div>`;
  }

  // ---------- 九九（2年生のかけざんモード） ----------
  const KUKU_ROUND_LENGTH = 20;
  const KUKU_TIMES = { kuku2: [1, 4], kukuB2: [5, 9] }; // モード → かける数の はんい
  const KUKU_MISS_WAIT_MS = 2200; // まちがえた とき、となえかたを 読む 時間

  // ---------- 九九を 声に 出して 読む（かけざん１） ----------
  // こたえは えらばない。式・こたえ・となえかた・図を 見せて 声で 読み、まねして 読んだら「つぎへ」。
  // スタート画面で 好きな だんを えらび、×1〜×9を 読む。1日の うちに 1〜9の だんを ぜんぶ 読んだら
  // 「きょうの ノルマ たっせい」＝クリア 1回（きろく・おかね・レベルは このとき だけ）。
  const KUKU_YOMI_DANS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const KUKU_YOMI_MIN_MS = 1200; // 「つぎへ」が おせるように なるまで、みじかくても これだけ まつ

  const kukuYomiItems = dan => KUKU_YOMI_DANS.map(b => ({ a: dan, b, op: '×' }));

  // きょう 読んだ だん。{ date, dans:[2, 5], seconds, rounds: きょう ぜんぶ 読みおわった 回数 }
  function kukuYomiToday() {
    const date = dailyEffectiveDateKey(new Date());
    const saved = getState('kuku_yomi_today', null);
    return saved && saved.date === date && Array.isArray(saved.dans) ? saved : { date, dans: [], seconds: 0, rounds: 0 };
  }

  function renderKukuDanMenu(message) {
    const today = kukuYomiToday();
    const left = KUKU_YOMI_DANS.length - today.dans.length;
    el.kukuDanMsg.textContent = message || (today.dans.length ? `きょうの　ノルマまで　あと　${left}つ！`
      : today.rounds ? 'きょうの　ノルマ　たっせい！　もっと　よんでも　いいよ' : 'すきな　だんを　えらぼう。ぜんぶ　よんだら　ノルマ　たっせい！');
    el.kukuDanGrid.innerHTML = KUKU_YOMI_DANS.map(dan => {
      const done = today.dans.includes(dan) || (today.rounds > 0 && !today.dans.length);
      return `<button class="kuku-dan-btn${done ? ' done' : ''}" data-dan="${dan}">${dan}のだん<small>${done ? '⭕ よんだ' : 'よむ ▶'}</small></button>`;
    }).join('');
  }

  function startKukuDan(dan) {
    state.queue = kukuYomiItems(dan);
    state.total = state.queue.length;
    state.qIndex = 0;
    state.correct = 0;
    beginRound();
  }

  // 1つの だんを 読みおわった。ぜんぶ そろったら true（＝結果の 画面へ）
  function finishKukuDan() {
    const today = kukuYomiToday();
    const { a: dan } = state.queue[0];
    const dans = today.dans.includes(dan) ? today.dans : today.dans.concat(dan);
    const seconds = (today.seconds || 0) + (Date.now() - state.startTime) / 1000;
    const complete = dans.length === KUKU_YOMI_DANS.length;
    setState('kuku_yomi_today', { date: today.date, dans: complete ? [] : dans, seconds: complete ? 0 : seconds, rounds: today.rounds + (complete ? 1 : 0) });
    if (!complete) {
      startGame(state.key, true);
      renderKukuDanMenu(`${dan}のだん　よめたね！　あと　${KUKU_YOMI_DANS.length - dans.length}つ！`);
      playCorrectSound();
      return false;
    }
    // きろくは 1〜9の だん ぜんぶで 1回ぶん
    state.correct = state.total = KUKU_YOMI_DANS.length * 9;
    state.startTime = Date.now() - seconds * 1000;
    state.paramPoints = { [state.key]: PARAM_ROUND_FULL_POINTS };
    return true;
  }

  function renderKukuYomi(q) {
    el.problem.innerHTML = `<div class="kuku-lead"><b>${q.a}のだん</b>　つづいて　よんでみよう</div>
      <div>${q.a} × ${q.b} ＝ <span class="kuku-answer">${q.a * q.b}</span></div>
      <div class="kuku-call">🗣 ${kukuYomi(q.a, q.b)}</div>
      <div class="kuku-groups pop" aria-hidden="true">${kukuGroupsHTML(q, true)}</div>`;
    el.choices.innerHTML = `<button class="kuku-again-btn" ${canSpeak() && kukuVoiceOn() ? '' : 'disabled'}>🔊 もういちど</button>
      <button class="kuku-next-btn" disabled>よんだ！　つぎへ ▶</button>`;
    const nextBtn = el.choices.querySelector('.kuku-next-btn');
    const shownAt = Date.now();
    // 声が おわってから おせるように する（声が 出ない ときは すこし まつだけ）
    speakKuku(q.a, q.b, () => setTimeout(() => { nextBtn.disabled = false; }, Math.max(0, KUKU_YOMI_MIN_MS - (Date.now() - shownAt))));
    el.choices.querySelector('.kuku-again-btn').addEventListener('click', () => speakKuku(q.a, q.b));
    nextBtn.addEventListener('click', () => {
      nextBtn.disabled = true; // 2回 おしても 1つしか すすまない
      ensureAudio();
      flashMonster(true);
      state.correct++;
      goToNextQuestion();
    });
  }

  function goToNextQuestion() {
    state.qIndex++;
    updateMonsterHp();
    if (state.qIndex >= state.total) endGame();
    else renderProblem();
  }

  // ヒント：「a が b つ」の カタマリ。1れつ 5つまで なので、×5までと のこりに 分かれて 見える。
  // 下の 数は そこまでの ごうけい（さいごの 1つが こたえなので「?」）。
  function kukuGroupsHTML(q, showTotal = false) {
    const cols = q.a === 4 ? 2 : Math.min(3, q.a);
    const dots = '<i></i>'.repeat(q.a);
    return Array.from({ length: q.b }, (_, i) => `<span class="kuku-group"><span class="kuku-dots" style="--cols:${cols}">${dots}</span><b>${
      i + 1 === q.b && !showTotal ? '?' : q.a * (i + 1)}</b></span>`).join('');
  }

  // ---------- 九九を 声で 読む（スマホや パソコンに 入って いる 読み上げを つかう） ----------
  const KUKU_SPEECH_START_MS = 1000; // これだけ まっても 声が 出はじめなければ、まつのを やめる
  const KUKU_SPEECH_MAX_MS = 5000;
  let kukuUtterance = null; // とちゅうで 消されないように、読みおわるまで 持って おく

  function kukuVoiceOn() {
    return getState('kuku_voice', true) !== false;
  }

  function canSpeak() {
    return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function';
  }

  function stopSpeaking() {
    if (!kukuUtterance) return;
    kukuUtterance = null;
    speechSynthesis.cancel();
  }

  // 読みおわったら（声が 出せない ときは すぐ あきらめて）onDone を 1回だけ よぶ
  function speakKuku(a, b, onDone = () => {}) {
    const voices = canSpeak() ? speechSynthesis.getVoices() : [];
    const voice = voices.find(v => /^ja/i.test(v.lang));
    // 日本語の 声が 入って いない きかいでは 読まない
    if (!canSpeak() || !kukuVoiceOn() || (voices.length > 0 && !voice)) { onDone(); return; }
    stopSpeaking();
    // ひらがなの「は」は「わ」と 読まれる ことが あるので、カタカナに して わたす
    const text = kukuYomi(a, b).replace(/[ぁ-ん]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60)).replace('　', '、');
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    if (voice) u.voice = voice;
    u.rate = 0.9;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(startTimer);
      clearTimeout(maxTimer);
      if (kukuUtterance === u) kukuUtterance = null;
      onDone();
    };
    const giveUp = () => { speechSynthesis.cancel(); finish(); };
    const startTimer = setTimeout(giveUp, KUKU_SPEECH_START_MS);
    const maxTimer = setTimeout(giveUp, KUKU_SPEECH_MAX_MS);
    u.onstart = () => clearTimeout(startTimer);
    u.onend = finish;
    u.onerror = finish;
    kukuUtterance = u;
    speechSynthesis.speak(u);
  }

  // ヒントは 1回め：カタマリと となえかたの はじめ、2回め：となえかたを さいごまで
  const KUKU_HINT_STEPS = 2;
  function showKukuHint() {
    const q = state.queue[state.qIndex];
    const step = ++state.hissanHintStep;
    const [head, tail] = kukuYomiParts(q.a, q.b);
    el.problem.querySelector('.kuku-groups').innerHTML = kukuGroupsHTML(q);
    el.hintMsg.innerHTML = `${q.a}が　${q.b}つ<br><span class="kuku-yomi">🗣 ${head}　${step < KUKU_HINT_STEPS ? '…？' : tail}</span>`;
    el.hintMsg.classList.add('show');
    el.hintBtn.disabled = step >= KUKU_HINT_STEPS;
    if (step >= KUKU_HINT_STEPS) speakKuku(q.a, q.b);
  }

  // ---------- ひっ算（2年生のひっ算モード） ----------
  const HISSAN_QUIZ_ROUND_LENGTH = 10;

  // { a, b, op } の形の問題を計算する。たしざん・ひきざん・かけざんのぜんぶをここ1か所で引きうける
  // （出題画面と たいけつモードで同じ計算をつかうため。× をふやすときもここだけ直せばよい）。
  function solveOp(q) {
    if (q.op === '+') return q.a + q.b;
    if (q.op === '-') return q.a - q.b;
    return q.a * q.b;
  }

  // ひっ算モードの問題をつくる。
  //   ・こたえも2けたになる組み合わせだけ（マスが3けたにふえないように）
  //   ・hissan1（たしざん）はくり上がりなしのみ。hissan2（ひきざん）は
  //     「くり下がりあり」と「なし」がだいたい半分ずつになるように交互でえらぶ
  // ひっ算の出題。やさしい（くり上がり・くり下がりなし）と むずかしい の わりあいは これまでと同じで、
  // その中から「一のくらいの組み合わせ」の正答率が ひくい ものほど 出やすく なるように えらぶ。
  function buildHissanQuizItems(key) {
    const op = key === 'hissan1' ? '+' : '-';
    const easy = [];
    const hardItems = [];
    const seen = new Set();
    let guard = 0;
    while (easy.length + hardItems.length < HISSAN_QUIZ_ROUND_LENGTH * 8 && guard < 4000) {
      guard++;
      const a = randInt(10, 99);
      const b = randInt(10, 99);
      const answer = op === '+' ? a + b : a - b;
      if (answer < 10 || answer > 99) continue;
      const seenKey = `${a}:${b}`;
      if (seen.has(seenKey)) continue;
      seen.add(seenKey);
      const hard = op === '+' ? (a % 10) + (b % 10) >= 10 : (a % 10) < (b % 10);
      (hard ? hardItems : easy).push({ a, b, op });
    }
    // ひっ算１は やさしい問題だけ。ひっ算２は はんぶんずつ。
    if (key === 'hissan1') return shuffle(pickWeightedItems(key, easy, HISSAN_QUIZ_ROUND_LENGTH));
    const half = Math.floor(HISSAN_QUIZ_ROUND_LENGTH / 2);
    return shuffle([
      ...pickWeightedItems(key, easy, HISSAN_QUIZ_ROUND_LENGTH - half),
      ...pickWeightedItems(key, hardItems, half),
    ]);
  }

  // ひっ算の式を、くらいごとにばらす。
  // くり上がり／くり下がりはデータに書かず、数字から判定する（データの書きまちがいでズレないように）。
  function hissanParts(a, b, isAdd) {
    const answer = isAdd ? a + b : a - b;
    const aOnes = a % 10, aTens = Math.floor(a / 10);
    const bOnes = b % 10, bTens = Math.floor(b / 10);
    return {
      a, b, answer, isAdd,
      aOnes, aTens, bOnes, bTens,
      ansOnes: answer % 10,
      ansTens: Math.floor(answer / 10),
      carry: isAdd && aOnes + bOnes >= 10,
      borrow: !isAdd && aOnes < bOnes,
    };
  }

  // ひっ算のマス目（学習画面と 問題画面で 共通）。
  //   active … いま計算している くらい（'ones' / 'tens'）。その列だけ 色をつける
  //   memo   … くり上がりの1・くり下がりの しるしを 出すか（'give' は 十のくらいの ぶんだけ）
  //   onesHTML / tensHTML … こたえの マスの 中み
  function hissanCellsHTML(q, { active, memo, onesHTML, tensHTML }) {
    const tensOn = active === 'tens' ? ' hissan-col-active' : '';
    const onesOn = active === 'ones' ? ' hissan-col-active' : '';
    let tensMemo = '';
    let onesMemo = '';
    let struck = '';
    if (memo && q.carry) {
      // くり上がり：十のくらいの上に小さい1を書く
      tensMemo = '<span class="hissan-carry hissan-pop">1</span>';
    } else if (memo && q.borrow) {
      // くり下がり：十のくらいの数字に斜線をひき、1へらした数を上に書く。一のくらいには「もらった10」
      tensMemo = `<span class="hissan-borrow hissan-pop">${q.aTens - 1}</span>`;
      onesMemo = memo === 'give' ? '' : '<span class="hissan-borrow hissan-pop">10</span>';
      struck = ' hissan-struck';
    }
    return `
      <div class="hissan-cell hissan-head"></div>
      <div class="hissan-cell hissan-head${tensOn}">十の<br>くらい</div>
      <div class="hissan-cell hissan-head${onesOn}">一の<br>くらい</div>

      <div class="hissan-cell hissan-memo"></div>
      <div class="hissan-cell hissan-memo${tensOn}">${tensMemo}</div>
      <div class="hissan-cell hissan-memo${onesOn}">${onesMemo}</div>

      <div class="hissan-cell hissan-sign"></div>
      <div class="hissan-cell${tensOn}${struck}">${q.aTens}</div>
      <div class="hissan-cell${onesOn}">${q.aOnes}</div>

      <div class="hissan-cell hissan-sign">${q.isAdd ? '＋' : '－'}</div>
      <div class="hissan-cell${tensOn}">${q.bTens}</div>
      <div class="hissan-cell${onesOn}">${q.bOnes}</div>

      <div class="hissan-rule"></div>

      <div class="hissan-cell hissan-sign"></div>
      <div class="hissan-cell hissan-ans${tensOn}">${tensHTML}</div>
      <div class="hissan-cell hissan-ans${onesOn}">${onesHTML}</div>
    `;
  }

  // ひっ算モードの出題。hintStep は ヒントを おした 回数。
  //   1：一のくらいに 色　2：一のくらいの こたえと くり上がり・くり下がり　3：十のくらいに 色（こたえは 出さない）
  const HISSAN_HINT_STEPS = 3;
  function renderHissanQuizBoard(q, hintStep) {
    const blank = '<span class="hissan-blank">?</span>';
    const tiles = [['a', q.a], ['op', q.op === '+' ? '＋' : '－'], ['b', q.b]]
      .map(([slot, label]) => `<span class="hissan-tile" data-slot="${slot}">${label}</span>`).join('');
    return `<div class="hissan-tiles">${tiles}</div><div class="hissan-board hissan-board-quiz">${hissanCellsHTML(hissanParts(q.a, q.b, q.op === '+'), {
      active: ['', 'ones', 'ones', 'tens'][hintStep],
      memo: hintStep >= 2,
      onesHTML: hintStep >= 2 ? `<span class="${hintStep === 2 ? 'hissan-pop' : ''}">${solveOp(q) % 10}</span>` : blank,
      tensHTML: blank,
    })}</div>`;
  }

  // ---------- ひっ算の 組み立て ----------
  // よこの 式（32 ＋ 16）の 数と しるしを 指で うごかして、ひっ算の かたちに 入れる。
  // ぜんぶ 入ったら こたえの ボタンが 出る。組み立ての 時間は タイムに 入れない。
  const HISSAN_SLOT_NAMES = { a: 'うえの　だん', op: '下の　だんの　ひだり', b: '下の　だん' };
  const HISSAN_DROP_MARGIN = 26; // マスから これくらい ずれて いても 入れる（px）

  function startHissanBuild(q) {
    const board = el.problem.querySelector('.hissan-board');
    const cells = board.children;
    // マス目の ならびは hissanCellsHTML の とおり（見出し3・しるし3の つぎが 上の だん、その つぎが 下の だん）
    const slots = { a: [cells[7], cells[8]], op: [cells[9]], b: [cells[10], cells[11]] };
    const startedAt = Date.now();
    state.hissanBuilding = slots;
    Object.values(slots).flat().forEach(cell => cell.classList.add('hissan-slot'));
    el.choices.classList.add('building');
    el.hintMsg.textContent = 'うえの　数と　しるしを　ゆびで　うごかして、ひっ算に　しよう！';
    el.hintMsg.classList.add('show');

    const say = text => {
      el.hintMsg.textContent = text;
      el.hintMsg.classList.add('show');
    };
    const hitSlot = (x, y) => Object.keys(slots).filter(name => slots[name][0].classList.contains('hissan-slot'))
      .map(name => {
        const first = slots[name][0].getBoundingClientRect();
        const last = slots[name][slots[name].length - 1].getBoundingClientRect();
        const dx = Math.max(first.left - x, 0, x - last.right);
        const dy = Math.max(first.top - y, 0, y - first.bottom);
        return { name, far: Math.hypot(dx, dy) };
      })
      .filter(hit => hit.far <= HISSAN_DROP_MARGIN)
      .sort((x1, x2) => x1.far - x2.far).map(hit => hit.name)[0];

    const place = (tile, name) => {
      tile.classList.remove('draggable');
      tile.classList.add('placed');
      slots[name].forEach(cell => cell.classList.remove('hissan-slot', 'glow'));
      beep(880, 0.08);
      if (el.problem.querySelector('.hissan-tile.draggable')) return;
      // ぜんぶ 入った → こたえを えらぶ
      state.hissanBuilding = null;
      state.startTime += Date.now() - startedAt;
      state.questionStartTime = Date.now();
      el.choices.classList.remove('building');
      prepareHintButton(hissanHintText(q, 1));
      say('できた！　こたえは　どれかな？');
    };

    el.problem.querySelectorAll('.hissan-tile').forEach(tile => {
      const own = tile.dataset.slot;
      tile.classList.add('draggable');
      let from = null;
      tile.addEventListener('pointerdown', e => {
        if (from || !tile.classList.contains('draggable')) return;
        e.preventDefault();
        ensureAudio();
        from = { id: e.pointerId, x: e.clientX, y: e.clientY };
        tile.setPointerCapture(e.pointerId);
        tile.classList.add('dragging');
      });
      tile.addEventListener('pointermove', e => {
        if (!from || e.pointerId !== from.id) return;
        tile.style.transform = `translate(${e.clientX - from.x}px, ${e.clientY - from.y}px) scale(1.1)`;
      });
      const drop = e => {
        if (!from || e.pointerId !== from.id) return;
        const moved = Math.hypot(e.clientX - from.x, e.clientY - from.y);
        from = null;
        const rect = tile.getBoundingClientRect();
        tile.classList.remove('dragging');
        tile.style.transform = '';
        if (e.type === 'pointercancel') return;
        // 数の まんなかか、指の ところの どちらかが マスに あれば よい
        const name = hitSlot(rect.left + rect.width / 2, rect.top + rect.height / 2) || hitSlot(e.clientX, e.clientY);
        // おなじ 数どうし（22＋22）は、どちらの だんに 入れても よい
        if (name && (name === own || (name !== 'op' && own !== 'op' && q.a === q.b))) place(tile, name);
        else if (name) say(`「${tile.textContent}」は　${HISSAN_SLOT_NAMES[own]}に　入れよう`);
        else if (moved < 10) say('おしたまま、ゆびで　うごかしてね');
      };
      tile.addEventListener('pointerup', drop);
      tile.addEventListener('pointercancel', drop);
    });
  }

  // 組み立ての とちゅうの ヒント：まだ 入れて いない ものの ばしょを 光らせる
  function showHissanBuildHint() {
    const tile = el.problem.querySelector('.hissan-tile.draggable');
    const own = tile.dataset.slot;
    const slots = state.hissanBuilding;
    const open = [own, 'a', 'b'].find(name => slots[name][0].classList.contains('hissan-slot'));
    Object.values(slots).flat().forEach(cell => cell.classList.remove('glow'));
    slots[open].forEach(cell => cell.classList.add('glow'));
    el.hintMsg.textContent = `「${tile.textContent}」を　ひかって　いる　ところに　入れよう`;
    el.hintMsg.classList.add('show');
  }

  // 3行に おさまる 長さに すること（.hint-row の 高さは きめうち）
  function hissanHintText(q, hintStep) {
    const p = hissanParts(q.a, q.b, q.op === '+');
    const sign = p.isAdd ? '＋' : '－';
    if (hintStep === 1) {
      return p.borrow
        ? `一のくらいから　けいさんするよ。${p.aOnes}－${p.bOnes} は　ひけないね。`
        : `一のくらいから　けいさんするよ。${p.aOnes}${sign}${p.bOnes} は？`;
    }
    if (hintStep === 2) {
      if (p.carry) return `${p.aOnes}＋${p.bOnes}＝${p.aOnes + p.bOnes}。1 を　十のくらいに　くり上げるよ。`;
      if (p.borrow) return `となりから 10 もらって　${10 + p.aOnes}－${p.bOnes}＝${p.ansOnes}。${p.aTens} は ${p.aTens - 1} になるよ。`;
      return `${p.aOnes}${sign}${p.bOnes}＝${p.ansOnes}。一のくらいは　${p.ansOnes} だね。`;
    }
    if (p.carry) return `つぎは　十のくらい。くり上がりの 1 も　たして　1＋${p.aTens}＋${p.bTens} は？`;
    if (p.borrow) return `つぎは　十のくらい。1 あげたので　${p.aTens - 1}－${p.bTens} は？`;
    return `つぎは　十のくらい。${p.aTens}${sign}${p.bTens} は？`;
  }

  // ============================================================
  // にがてな問題ほど出やすくする（正答率による重みづけ抽選）
  // ------------------------------------------------------------
  // かんじ１（kanji）は、字ごとの せいせき（tokkun_kanji_stats）を つかった しくみが べつに あるので そのまま。
  // ここで あつかうのは「たくさんの中から 一部だけ 出す」モード。
  // ============================================================
  const WEIGHTED_MODE_KEYS = new Set([
    'add10', 'add20', 'sub10', 'sub20',
    'word10', 'word20',
    'clock1', 'clock2', 'clock3', 'clock4', 'clock5', 'clock6',
    'coin1', 'coin2', 'kotoba1', 'kotoba2', 'kuku2', 'kukuB2', 'hissan1', 'hissan2',
    'kanjiWord1', 'kanjiWord2', 'kanjiWord3',
    'dokkai1', 'dokkai2',
  ]);

  // 正答率を ためる ときの「見出し」。1問1問では なく、つまずきの出る“とくちょう”ごとに まとめる。
  // （例：とけい４・５は「分」ごと、とけい６は「なんぷんご」ごと、ひっ算は「一のくらいの組み合わせ」ごと）
  // こうして おくと、まだ一度も出して いない 組み合わせでも、にた問題の せいせきが 生きる。
  function itemStatId(key, q) {
    const kind = MODE_KIND[key];
    // じゅくごは よみ／かんじで せいせきを べつべつに ためる。
    // （むき なしの 古いきろくは そのまま「よみ」ぶんとして 生きる）
    if (kind === 'kanjiWord') return q.dir === 'toKanji' ? `${q.word}|k` : q.word;
    // ことばは「なかまはずれは　どれ？」のように 問題文が 同じものが あるので、こたえも くっつけて 見分ける
    if (kind === 'kotoba') return `${q.sentence}|${q.answer}`;
    if (kind === 'dokkai') return q.title;
    if (kind === 'clockMin') return `m${q.minute}`;
    if (kind === 'clockAddMin') return `d${q.addMin}`;
    if (kind === 'clockAdd') return `${q.hour}:${q.minute}+${q.addMin}`;
    if (kind === 'clock' || kind === 'clockSet') return `${q.hour}:${q.minute}`;
    if (kind === 'coin') return `c${q.target % 10}`;           // 一のくらい（1円玉・5円玉の つかい方）
    if (kind === 'hissan') return `${q.a % 10}${q.op}${q.b % 10}`; // くり上がり・くり下がりの出る ところ
    if (kind === 'number' || kind === 'sentence') return `${q.a}${q.op}${q.b}`;
    return null;
  }

  // せいせきは tokkun_state の「item_stats」に {"モード|見出し": [出した数, 正かいした数]} でためる
  // （テーブルを ふやさなくて すむように、せっていと同じ入れものを つかう）。
  // ★ここだけは おかね・パラメータと ちがって「1行まとめ保存」なので、2台で 同時に 遊ぶと
  //   あとから 書いた ほうで 上書きされ、かた方の せいせきが 消える。
  //   こわれるのは「出やすさ」だけで、きろく・おかね・パラメータには えいきょうしない。
  //   きっちり 合わせたく なったら、tokkun_kanji_stats と同じように 1件1行の テーブルに 分ける こと。
  function loadItemStats() {
    let stats = getState('item_stats', null);
    if (!stats || typeof stats !== 'object' || Array.isArray(stats)) {
      stats = {};
      cache.state.item_stats = stats;
    }
    return stats;
  }

  let itemStatsDirty = false;

  // いま出ている問題が どのモードの ものかを かえす（復習のときは、もとの モード）
  function currentItemKey() {
    const q = state.queue[state.qIndex];
    return state.key === 'review' && q && q.__srcKey ? q.__srcKey : state.key;
  }

  function recordItemAnswer(key, q, isCorrect) {
    if (!WEIGHTED_MODE_KEYS.has(key)) return;
    const id = itemStatId(key, q);
    if (!id) return;
    const stats = loadItemStats();
    const cur = stats[`${key}|${id}`];
    const seen = Array.isArray(cur) ? cur[0] : 0;
    const correct = Array.isArray(cur) ? cur[1] : 0;
    stats[`${key}|${id}`] = [seen + 1, correct + (isCorrect ? 1 : 0)];
    itemStatsDirty = true;
  }

  // ---------- まちがえた 漢字の 問題だけ（かんじ・じゅくごの 4たく） ----------
  // { 'モード|見出し': あと なん回 せいかいで はずれるか }。まちがえると 入り、つづけて 2回 せいかいで はずれる
  // （書く ほうの にがては kanji_test_weak で、べつに ためる）。
  const KANJI_MISS_CLEAR = 2;

  function kanjiMissId(key, q) {
    if (MODE_KIND[key] === 'kanji') return `${key}|${q.kanji}`;
    return MODE_KIND[key] === 'kanjiWord' ? `${key}|${itemStatId(key, q)}` : null;
  }

  function kanjiQuizKeys() {
    return Object.keys(MODE_KIND).filter(k => MODE_KIND[k] === 'kanji' || MODE_KIND[k] === 'kanjiWord');
  }

  function kanjiQuizItems(key) {
    if (MODE_KIND[key] === 'kanji') {
      return learnedDatasetFor(key).map(d => {
        const p = d.patterns[randInt(0, d.patterns.length - 1)];
        return { kanji: d.kanji, reading: p.reading, sentence: p.sentence };
      });
    }
    return (KANJI_WORD_DATASETS[key] || []).flatMap(q => ['toReading', 'toKanji'].map(dir => Object.assign({}, q, { dir })));
  }

  function loadKanjiMiss() {
    const saved = getState('kanji_quiz_miss', null);
    if (saved) return saved;
    // はじめての ときは、これまでの せいせきで せいかいが 8わりに とどかない ものを 入れて おく
    const miss = {};
    const kanjiStats = loadKanjiStats();
    const itemStats = loadItemStats();
    kanjiQuizKeys().forEach(key => kanjiQuizItems(key).forEach(q => {
      const id = kanjiMissId(key, q);
      const s = MODE_KIND[key] === 'kanji' ? kanjiStats[q.kanji] : itemStats[id];
      const [seen, correct] = Array.isArray(s) ? s : [s ? s.seen : 0, s ? s.correct : 0];
      if (seen > 0 && correct / seen < 0.8) miss[id] = KANJI_MISS_CLEAR;
    }));
    return miss;
  }

  function recordKanjiMiss(key, q, isCorrect) {
    const id = kanjiMissId(key, q);
    if (!id) return;
    const miss = { ...loadKanjiMiss() };
    if (isCorrect && !miss[id]) return;
    const left = isCorrect ? miss[id] - 1 : KANJI_MISS_CLEAR;
    if (left > 0) miss[id] = left;
    else delete miss[id];
    setState('kanji_quiz_miss', miss);
  }

  // key を 省くと ぜんぶの 学年・モード
  function kanjiMissItems(key) {
    const miss = loadKanjiMiss();
    return (key ? [key] : kanjiQuizKeys()).flatMap(k => kanjiQuizItems(k)
      .filter(q => miss[kanjiMissId(k, q)]).map(q => Object.assign(q, { __srcKey: k })));
  }

  // 1ラウンドは 10もんまで。のこりは また つぎに
  const KANJI_MISS_ROUND_LENGTH = 10;
  function startKanjiMiss(key) {
    const items = shuffle(kanjiMissItems(key)).slice(0, KANJI_MISS_ROUND_LENGTH);
    if (items.length) startReviewRound(items, '❌ まちがえた　かんじ');
  }

  // 1問ごとにクラウドへ送ると通信が多すぎるので、ラウンドのさいごに1回だけ送る
  function flushItemStats() {
    if (!itemStatsDirty) return;
    itemStatsDirty = false;
    setState('item_stats', loadItemStats());
  }

  const ITEM_WEIGHT_UNSEEN = 1.2; // まだ出していない問題（はじめは まんべんなく 出したい）
  const ITEM_WEIGHT_MIN = 0.25;   // いつも正かいできる問題（たまに 復習で 出る くらい）
  const ITEM_WEIGHT_MAX = 1.8;    // いつも まちがえる問題（いちばん 出やすい）

  // 候補の中から count こ えらぶ。正答率が ひくい ものほど えらばれやすい。
  // 同じ問題が 1ラウンドに 2回 出ないよう、えらんだ ものは 候補から はずす。
  function pickWeightedItems(key, items, count) {
    const stats = loadItemStats();
    const pool = items.map(q => {
      const id = itemStatId(key, q);
      const rec = id ? stats[`${key}|${id}`] : null;
      const seen = Array.isArray(rec) ? rec[0] : 0;
      const accuracy = seen > 0 ? rec[1] / seen : 1;
      const weight = seen === 0
        ? ITEM_WEIGHT_UNSEEN
        : ITEM_WEIGHT_MIN + (ITEM_WEIGHT_MAX - ITEM_WEIGHT_MIN) * (1 - accuracy);
      return { q, weight };
    });
    const chosen = [];
    for (let i = 0; i < count && pool.length > 0; i++) {
      let total = 0;
      for (const item of pool) total += item.weight;
      let r = Math.random() * total;
      let idx = pool.length - 1;
      for (let j = 0; j < pool.length; j++) {
        r -= pool[j].weight;
        if (r <= 0) { idx = j; break; }
      }
      chosen.push(pool[idx].q);
      pool.splice(idx, 1);
    }
    return chosen;
  }

  function buildQueueItems(key) {
    const kind = MODE_KIND[key];

    if (kind === 'sentence') {
      const items = [];
      WORD_TEXT_SOURCES[key].forEach(srcKey => {
        const op = srcKey.startsWith('add') ? '+' : '-';
        PROBLEM_SETS[srcKey].forEach(([a, b]) => items.push({ a, b, op }));
      });
      // 文章題は読む時間がかかるため、1ラウンドは短めに絞る
      return pickWeightedItems(key, items, WORD_ROUND_LENGTH);
    }

    if (kind === 'clock') {
      const items = [];
      for (let hour = 1; hour <= 12; hour++) {
        [0, 30].forEach(minute => items.push({ hour, minute }));
      }
      return pickWeightedItems(key, items, CLOCK_ROUND_LENGTH);
    }

    if (kind === 'clockAdd') {
      const items = [];
      for (let hour = 1; hour <= 12; hour++) {
        [0, 30].forEach(minute => {
          CLOCK_ADD_OPTIONS.forEach(addMin => items.push({ hour, minute, addMin }));
        });
      }
      return pickWeightedItems(key, items, CLOCK_ROUND_LENGTH);
    }

    // とけい４（5ふんきざみ）・とけい５（1ぷんきざみ）。
    // 1ぷんきざみのときは5の倍数を出さない（5の倍数ばかりだと目もりを1つずつ数える練習にならないため）。
    // 候補を ぜんぶ ならべてから、にがてな「分」が 出やすく なるように えらぶ。
    if (kind === 'clockMin') {
      const step = CLOCK_MIN_STEP[key] || 5;
      const items = [];
      for (let hour = 1; hour <= 12; hour++) {
        for (let minute = 0; minute < 60; minute++) {
          if (step === 5 && minute % 5 !== 0) continue;
          if (step === 1 && minute % 5 === 0) continue;
          items.push({ hour, minute });
        }
      }
      return pickWeightedItems(key, items, CLOCK_ROUND_LENGTH);
    }

    // とけい６（じかんのけいさん）。出発のじこくは5ふんきざみにして、計算しやすくしてある。
    if (kind === 'clockAddMin') {
      const items = [];
      for (let hour = 1; hour <= 12; hour++) {
        for (let m = 0; m < 12; m++) {
          CLOCK_CALC_DELTAS.forEach(addMin => items.push({ hour, minute: m * 5, addMin }));
        }
      }
      return pickWeightedItems(key, items, CLOCK_ROUND_LENGTH);
    }

    if (kind === 'kukuYomi') {
      return kukuYomiItems(1); // えらんだ だんは startKukuDan で 入れる
    }

    if (kind === 'stepAdd') {
      return buildStepAddItems(key);
    }

    if (kind === 'hissan') {
      return buildHissanQuizItems(key);
    }

    if (kind === 'kanji') {
      const pool = learnedDatasetFor(key);
      const picked = pickWeightedKanjiSet(KANJI_ROUND_LENGTH, pool);
      // 1字に読みパターンが複数あるときは、出すたびにどれかをランダムで選ぶ（読みの練習にかたよりが出ないように）
      return picked.map(k => {
        const d = pool.find(x => x.kanji === k);
        const pattern = d.patterns[randInt(0, d.patterns.length - 1)];
        return { kanji: d.kanji, reading: pattern.reading, sentence: pattern.sentence };
      });
    }

    if (kind === 'clockSet') {
      return buildClockSetItems(key);
    }

    if (kind === 'kotoba') {
      if (STUDY_MODE_KEYS.has(key)) {
        // 「１」は 学ぶ じゅんばんが だいじ。10こ えらんで、書いて ある じゅんに 出す
        const items = readableItems(key);
        const picked = new Set(shuffle(items).slice(0, KOTOBA_ROUND_LENGTH));
        return items.filter(q => picked.has(q));
      }
      return pickWeightedItems(key, readableItems(key), KOTOBA_ROUND_LENGTH);
    }

    // じゅくごは「よみを えらぶ（toReading）」と「かんじを えらぶ（toKanji）」の2むきを 出す。
    // むきごとに べつの問題として せいせきを ためるので、
    // 「読めるけど 書けない」ほうが しぜんに 多く 出るようになる。
    if (kind === 'kanjiWord') {
      const pool = readableItems(key);
      const items = [];
      pool.forEach(q => {
        items.push(Object.assign({}, q, { dir: 'toReading' }));
        items.push(Object.assign({}, q, { dir: 'toKanji' }));
      });
      // 1ラウンドに 同じ じゅくごが 2回（よみ・かんじ）出ないよう、
      // 多めに えらんでから 先に あたった ほうだけ のこす。
      const picked = pickWeightedItems(key, items, KANJI_WORD_ROUND_LENGTH * 2);
      const seen = new Set();
      const out = [];
      for (const q of picked) {
        if (seen.has(q.word)) continue;
        seen.add(q.word);
        out.push(q);
        if (out.length >= KANJI_WORD_ROUND_LENGTH) break;
      }
      return out;
    }

    // よみとりは お題を1つ えらび、その中の問題を そのままの じゅんばんで 出す。
    // 1問ずつに 本文（title・type・text）を もたせておくと、復習で1問だけ出しなおすときも
    // おなじ本文を いっしょに 出せる。
    if (kind === 'dokkai') {
      const topics = readableItems(key);
      if (topics.length === 0) return [];
      // お題ぜんたいの正答率で えらぶ（まちがいの多かった お題が また 出やすい）
      const topic = pickWeightedItems(key, topics, 1)[0];
      return topic.questions.map(item => ({
        title: topic.title,
        type: topic.type,
        text: topic.text,
        q: item.q,
        choices: item.choices,
        answer: item.answer,
      }));
    }

    if (kind === 'coin') {
      // 金がくは その場で つくるので、まず 候補を 多めに 用意してから えらぶ
      const targets = new Set();
      let guard = 0;
      while (targets.size < COIN_ROUND_LENGTH * 12 && guard < 500) {
        targets.add(randomCoinTarget(key));
        guard++;
      }
      const items = Array.from(targets).map(target => ({ target }));
      return pickWeightedItems(key, items, COIN_ROUND_LENGTH);
    }

    // 九九は「かける数」で 2つに 分ける（かけざん２＝×1〜×4、かけざん３＝むずかしい ×5〜×9）。
    // それぞれから20問えらぶ（たしざん・ひきざんと同じ「number」のあつかい＝スピードしょうぶ）
    if (KUKU_TIMES[key]) {
      const [from, to] = KUKU_TIMES[key];
      const items = [];
      for (let a = 1; a <= 9; a++) {
        for (let b = from; b <= to; b++) items.push({ a, b, op: '×' });
      }
      return pickWeightedItems(key, items, KUKU_ROUND_LENGTH);
    }

    const op = key.startsWith('add') ? '+' : '-';
    // 36問の 中から 25問。にがてな 問題ほど 出やすい
    return pickWeightedItems(key, PROBLEM_SETS[key].map(([a, b]) => ({ a, b, op })), NUMBER_ROUND_LENGTH);
  }

  const state = {
    key: 'add10',
    qIndex: 0,
    correct: 0,
    currentAnswer: null,
    currentQuestionLabel: '',
    startTime: 0,
    questionStartTime: 0, // いまの1問を出した時こく（パラメータの「はやさ」ボーナスの計算につかう）
    paramPoints: {},      // このラウンドでたまったパラメータのポイント（モードキーごと。復習は問題ごとに元のキーがちがうため）
    queue: [],
    total: 0,
    mistakes: [],
    details: [],          // 1問ずつの きろく（あとで「くわしい きろく」に出す。くわしくは pushAnswerDetail）
  };

  const el = {
    loadingScreen: document.getElementById('loading-screen'),
    loadingMessage: document.getElementById('loading-message'),
    loadingRetryBtn: document.getElementById('loading-retry-btn'),
    homeScreen: document.getElementById('home-screen'),
    gameScreen: document.getElementById('game-screen'),
    resultScreen: document.getElementById('result-screen'),
    monsterFace: document.getElementById('monster-face'),
    monsterName: document.getElementById('monster-name'),
    progressFill: document.getElementById('progress-fill'),
    progressCount: document.getElementById('progress-count'),
    problem: document.getElementById('problem'),
    gameStart: document.getElementById('game-start'),
    gameStartLabel: document.getElementById('game-start-label'),
    kukuDanMenu: document.getElementById('kuku-dan-menu'),
    kukuDanMsg: document.getElementById('kuku-dan-msg'),
    kukuDanGrid: document.getElementById('kuku-dan-grid'),
    gameStartBtn: document.getElementById('game-start-btn'),
    gameStartNote: document.getElementById('game-start-note'),
    kanjiMissBtn: document.getElementById('kanji-miss-btn'),
    skipPrestudyBtn: document.getElementById('skip-prestudy-btn'),
    modeRecordBtn: document.getElementById('mode-record-btn'),
    prestudyBtn: document.getElementById('prestudy-btn'),
    voiceToggle: document.getElementById('voice-toggle'),
    startHintToggle: document.getElementById('start-hint-toggle'),
    gameHintToggle: document.getElementById('game-hint-toggle'),
    hintRow: document.getElementById('hint-row'),
    hintBtn: document.getElementById('hint-btn'),
    hintMsg: document.getElementById('hint-msg'),
    battleStartBtn: document.getElementById('battle-start-btn'),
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
    resultMoneySection: document.getElementById('result-money-section'),
    resultCoin: document.getElementById('result-coin'),
    resultEarnedValue: document.getElementById('result-earned-value'),
    resultBalanceRow: document.getElementById('result-balance-row'),
    resultBalanceValue: document.getElementById('result-balance-value'),
    resultMistakes: document.getElementById('result-mistakes'),
    resultParam: document.getElementById('result-param'),
    resultParamHexagon: document.getElementById('result-param-hexagon'),
    resultParamMsg: document.getElementById('result-param-msg'),
    paramHexagon: document.getElementById('param-hexagon'),
    paramBreakdown: document.getElementById('param-breakdown'),
    recordsScreen: document.getElementById('records-screen'),
    homeBaseBtn: document.getElementById('home-base-btn'),
    recordsList: document.getElementById('records-list'),
    profileMoney: document.getElementById('profile-money'),
    shopLinkBtn: document.getElementById('shop-link-btn'),
    shopScreen: document.getElementById('shop-screen'),
    shopBackBtn: document.getElementById('shop-back-btn'),
    shopMoney: document.getElementById('shop-money'),
    shopMessage: document.getElementById('shop-message'),
    giftOpenBtn: document.getElementById('gift-open-btn'),
    giftForm: document.getElementById('gift-form'),
    giftKinds: document.getElementById('gift-kinds'),
    giftAmountInput: document.getElementById('gift-amount-input'),
    giftError: document.getElementById('gift-error'),
    giftCancelBtn: document.getElementById('gift-cancel-btn'),
    giftAddBtn: document.getElementById('gift-add-btn'),
    shopItems: document.getElementById('shop-items'),
    shopExchangeList: document.getElementById('shop-exchange-list'),
    avatarGradeTabs: document.getElementById('avatar-grade-tabs'),
    avatarIconWrap: document.getElementById('avatar-icon-wrap'),
    avatarIcon: document.getElementById('avatar-icon'),
    avatarRank: document.getElementById('avatar-rank'),
    dailyTaskList: document.getElementById('daily-task-list'),
    dailyDoneMsg: document.getElementById('daily-done-msg'),
    reviewLinkBtn: document.getElementById('review-link-btn'),
    reviewCount: document.getElementById('review-count'),
    profileBadgeBtn: document.getElementById('profile-badge-btn'),
    profileBadgeCount: document.getElementById('profile-badge-count'),
    badgeSummary: document.getElementById('badge-summary'),
    badgeGrid: document.getElementById('badge-grid'),
    advXp: document.getElementById('player-xp'),
    dailyProgress: document.getElementById('daily-progress'),
    profileStreak: document.getElementById('profile-streak'),
    goAdventureBtn: document.getElementById('go-adventure-btn'),
    historyScreen: document.getElementById('history-screen'),
    historyTitle: document.getElementById('history-title'),
    historyLinkBtn: document.getElementById('history-link-btn'),
    historyBackBtn: document.getElementById('history-back-btn'),
    recordDetailScreen: document.getElementById('record-detail-screen'),
    recordDetailTitle: document.getElementById('record-detail-title'),
    recordDetailSummary: document.getElementById('record-detail-summary'),
    recordDetailList: document.getElementById('record-detail-list'),
    recordDetailBackBtn: document.getElementById('record-detail-back-btn'),
    homeGenreTabs: document.getElementById('home-genre-tabs'),
    homeAreaLabel: document.getElementById('home-area-label'),
    questList: document.getElementById('quest-list'),
    resultQuest: document.getElementById('result-quest'),
    resultRewards: document.getElementById('result-rewards'),
    resultChest: document.getElementById('result-chest'),
    manabiLinkBtn: document.getElementById('manabi-link-btn'),
    manabiScreen: document.getElementById('manabi-screen'),
    manabiBackBtn: document.getElementById('manabi-back-btn'),
    manabiGradeTabs: document.getElementById('manabi-grade-tabs'),
    manabiList: document.getElementById('manabi-list'),
    zukanBackBtn: document.getElementById('zukan-back-btn'),
    zukanScreen: document.getElementById('zukan-screen'),
    zukanGradeTabs: document.getElementById('zukan-grade-tabs'),
    zukanProgress: document.getElementById('zukan-progress'),
    zukanDetail: document.getElementById('zukan-detail'),
    zukanGrid: document.getElementById('zukan-grid'),
    kanjiTestScreen: document.getElementById('kanji-test-screen'),
    kanjiTestBackBtn: document.getElementById('kanji-test-back-btn'),
    kanjiSearchLinkBtn: document.getElementById('kanji-search-link-btn'),
    kanjiSearch: document.getElementById('kanji-search'),
    kanjiSearchForm: document.getElementById('kanji-search-form'),
    kanjiSearchInput: document.getElementById('kanji-search-input'),
    kanjiSearchMsg: document.getElementById('kanji-search-msg'),
    kanjiSearchList: document.getElementById('kanji-search-list'),
    kanjiSearchDetail: document.getElementById('kanji-search-detail'),
    kanjiSearchYomi: document.getElementById('kanji-search-yomi'),
    kanjiSearchChar: document.getElementById('kanji-search-char'),
    kanjiSearchAnim: document.getElementById('kanji-search-anim'),
    kanjiSearchNote: document.getElementById('kanji-search-note'),
    kanjiTestLinkBtn: document.getElementById('kanji-test-link-btn'),
    kanjiTestTitle: document.getElementById('kanji-test-title'),
    kanjiTestMenu: document.getElementById('kanji-test-menu'),
    kanjiTestGrades: document.getElementById('kanji-test-grades'),
    kanjiTestPlay: document.getElementById('kanji-test-play'),
    kanjiTestPrevBtn: document.getElementById('kanji-test-prev-btn'),
    kanjiTestCount: document.getElementById('kanji-test-count'),
    kanjiTestNextBtn: document.getElementById('kanji-test-next-btn'),
    kanjiTestAnswerBtn: document.getElementById('kanji-test-answer-btn'),
    kanjiTestHintBtn: document.getElementById('kanji-test-hint-btn'),
    kanjiTestIntro: document.getElementById('kanji-test-intro'),
    kanjiStudy: document.getElementById('kanji-study'),
    kanjiStudyLinkBtn: document.getElementById('kanji-study-link-btn'),
    kanjiStudyPrevBtn: document.getElementById('kanji-study-prev-btn'),
    kanjiStudyCount: document.getElementById('kanji-study-count'),
    kanjiStudyNextBtn: document.getElementById('kanji-study-next-btn'),
    kanjiStudyDoneBtn: document.getElementById('kanji-study-done-btn'),
    kanjiStudyYomi: document.getElementById('kanji-study-yomi'),
    kanjiStudyChar: document.getElementById('kanji-study-char'),
    kanjiStudyAnim: document.getElementById('kanji-study-anim'),
    kanjiStudyNote: document.getElementById('kanji-study-note'),
    kanjiTestUndoBtn: document.getElementById('kanji-test-undo-btn'),
    kanjiTestJudgeBtn: document.getElementById('kanji-test-judge-btn'),
    kanjiStudyWriteBtn: document.getElementById('kanji-study-write-btn'),
    kanjiStudyUndoBtn: document.getElementById('kanji-study-undo-btn'),
    kanjiStudyJudgeBtn: document.getElementById('kanji-study-judge-btn'),
    kanjiStudyMsg: document.getElementById('kanji-study-msg'),
    kanjiStudyPadWrap: document.getElementById('kanji-study-pad-wrap'),
    kanjiStudySample: document.getElementById('kanji-study-sample'),
    kanjiStudyPad: document.getElementById('kanji-study-pad'),
    kanjiStudyBoxes: document.getElementById('kanji-study-boxes'),
    kanjiTestOkBtn: document.getElementById('kanji-test-ok-btn'),
    kanjiTestNgBtn: document.getElementById('kanji-test-ng-btn'),
    kanjiTestScore: document.getElementById('kanji-test-score'),
    kanjiTestWeak: document.getElementById('kanji-test-weak'),
    kanjiTestYomi: document.getElementById('kanji-test-yomi'),
    kanjiTestBox: document.getElementById('kanji-test-box'),
    kanjiTestNote: document.getElementById('kanji-test-note'),
    kanjiTestEnd: document.getElementById('kanji-test-end'),
    kanjiTestAgainBtn: document.getElementById('kanji-test-again-btn'),
    kanjiTestFinishBtn: document.getElementById('kanji-test-finish-btn'),
    kanjiTestList: document.getElementById('kanji-test-list'),
    kanjiLearnLinkBtn: document.getElementById('kanji-learn-link-btn'),
    kanjiLearnBackBtn: document.getElementById('kanji-learn-back-btn'),
    kanjiLearnScreen: document.getElementById('kanji-learn-screen'),
    kanjiLearnGradeTabs: document.getElementById('kanji-learn-grade-tabs'),
    kanjiLearnProgress: document.getElementById('kanji-learn-progress'),
    kanjiLearnWarning: document.getElementById('kanji-learn-warning'),
    kanjiLearnGrid: document.getElementById('kanji-learn-grid'),
    manabuKukuBackBtn: document.getElementById('manabu-kuku-back-btn'),
    manabuKukuScreen: document.getElementById('manabu-kuku-screen'),
    manabuDanGrid: document.getElementById('manabu-dan-grid'),
    manabuDanHeading: document.getElementById('manabu-dan-heading'),
    manabuGroups: document.getElementById('manabu-groups'),
    manabuEquation: document.getElementById('manabu-equation'),
    manabuPrevBtn: document.getElementById('manabu-prev-btn'),
    manabuNextBtn: document.getElementById('manabu-next-btn'),
    manabuStepLabel: document.getElementById('manabu-step-label'),
    manabuHissanBackBtn: document.getElementById('manabu-hissan-back-btn'),
    manabuHissanScreen: document.getElementById('manabu-hissan-screen'),
    hissanTypeGrid: document.getElementById('hissan-type-grid'),
    hissanPrevBtn: document.getElementById('hissan-prev-btn'),
    hissanNextBtn: document.getElementById('hissan-next-btn'),
    hissanStepLabel: document.getElementById('hissan-step-label'),
    hissanProblem: document.getElementById('hissan-problem'),
    hissanBoard: document.getElementById('hissan-board'),
    hissanPic: document.getElementById('hissan-pic'),
    hissanExplain: document.getElementById('hissan-explain'),
    hissanNextProblemBtn: document.getElementById('hissan-next-problem-btn'),
    manabuTokeiBackBtn: document.getElementById('manabu-tokei-back-btn'),
    manabuTokeiScreen: document.getElementById('manabu-tokei-screen'),
    tokeiTopicGrid: document.getElementById('tokei-topic-grid'),
    tokeiPrevBtn: document.getElementById('tokei-prev-btn'),
    tokeiNextBtn: document.getElementById('tokei-next-btn'),
    tokeiStepLabel: document.getElementById('tokei-step-label'),
    tokeiQuestion: document.getElementById('tokei-question'),
    tokeiFace: document.getElementById('tokei-face'),
    tokeiReadout: document.getElementById('tokei-readout'),
    tokeiExplain: document.getElementById('tokei-explain'),
    manabuLessonScreen: document.getElementById('manabu-lesson-screen'),
    lessonBackBtn: document.getElementById('lesson-back-btn'),
    lessonTitle: document.getElementById('lesson-title'),
    lessonTopicGrid: document.getElementById('lesson-topic-grid'),
    lessonPrevBtn: document.getElementById('lesson-prev-btn'),
    lessonNextBtn: document.getElementById('lesson-next-btn'),
    lessonStepLabel: document.getElementById('lesson-step-label'),
    lessonStepView: document.getElementById('lesson-step-view'),
    lessonHeading: document.getElementById('lesson-heading'),
    lessonVisual: document.getElementById('lesson-visual'),
    lessonBody: document.getElementById('lesson-body'),
    lessonPoint: document.getElementById('lesson-point'),
    lessonQuiz: document.getElementById('lesson-quiz'),
    equipmentScreen: document.getElementById('equipment-screen'),
    equipmentBackBtn: document.getElementById('equipment-back-btn'),
    equipmentAvatarWrap: document.getElementById('equipment-avatar-wrap'),
    equipmentAvatarIcon: document.getElementById('equipment-avatar-icon'),
    equipmentRank: document.getElementById('equipment-rank'),
    equipmentBar: document.getElementById('equipment-bar'),
    coinArea: document.getElementById('coin-area'),
    coinRunningTotal: document.getElementById('coin-running-total'),
    coinCollected: document.getElementById('coin-collected'),
    coinGrid: document.getElementById('coin-grid'),
    coinResetBtn: document.getElementById('coin-reset-btn'),
    coinConfirmBtn: document.getElementById('coin-confirm-btn'),
    clocksetArea: document.getElementById('clockset-area'),
    clocksetPlusGrid: document.getElementById('clockset-plus-grid'),
    clocksetMinusGrid: document.getElementById('clockset-minus-grid'),
    clocksetResetBtn: document.getElementById('clockset-reset-btn'),
    clocksetConfirmBtn: document.getElementById('clockset-confirm-btn'),
    battleScreen: document.getElementById('battle-screen'),
    battleBackBtn: document.getElementById('battle-back-btn'),
    battleProgressFillTop: document.getElementById('battle-progress-fill-top'),
    battleProgressFillBottom: document.getElementById('battle-progress-fill-bottom'),
    battleScoreTop: document.getElementById('battle-score-top'),
    battleScoreBottom: document.getElementById('battle-score-bottom'),
    battleProblemTop: document.getElementById('battle-problem-top'),
    battleProblemBottom: document.getElementById('battle-problem-bottom'),
    battleChoicesTop: document.getElementById('battle-choices-top'),
    battleChoicesBottom: document.getElementById('battle-choices-bottom'),
    battleResult: document.getElementById('battle-result'),
    battleResultEmoji: document.getElementById('battle-result-emoji'),
    battleResultTitle: document.getElementById('battle-result-title'),
    battleResultDetail: document.getElementById('battle-result-detail'),
    battleRetryBtn: document.getElementById('battle-retry-btn'),
    battleHomeBtn: document.getElementById('battle-home-btn'),
  };

  // ---------- 画面切り替え ----------
  // 画面は .screen.active の切りかえだけで、ほかは display:none（CSS）。
  // なので非表示の画面ぶんの高さは無くなり、そのたびに window のスクロール位置がずれる・0にまきもどる。
  // そこで、はなれる画面の いまのスクロール位置を おぼえておき、もどってきたら そこへ もどす
  // （例：マイページを下のほうまでスクロールしてから問題をといて戻ると、スクロール0に飛ばされず続きから見られる）。
  const screenScrollY = new Map();
  let activeScreen = null;

  function showScreen(screen) {
    if (screen === activeScreen) return; // もう その画面なら 何もしない（スクロールもさわらない）
    if (activeScreen) screenScrollY.set(activeScreen, window.scrollY);
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
    // たいけつ画面だけは画面ぴったりに固定して、スクロールでガタつかないようにする
    document.body.classList.toggle('battle-active', screen === el.battleScreen);
    // 問題を とく 画面も 固定する（くわしくは CSS の body.game-active）
    document.body.classList.toggle('game-active', screen === el.gameScreen);
    if (screen === el.gameScreen) screen.scrollTop = 0;
    window.scrollTo(0, screenScrollY.get(screen) || 0);
    stopSpeaking();
    activeScreen = screen;
  }

  // ---------- 画面の拡大を止める ----------
  // iOSのSafariは user-scalable=no を無視するため、拡大ジェスチャ自体を打ち消す。
  // （連打したときに画面が拡大されてしまうのを防ぐ）
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(type => {
    document.addEventListener(type, e => {
      // たいけつ画面は2人がほぼ同時にタップするのがふつうの操作。
      // ここで拡大ジェスチャとかん違いして打ち消すと、タイミングによっては
      // 2本指ぶんのタッチ（＝2人のタップ）がどちらも認識されなくなることがあるため対象外にする。
      if (document.body.classList.contains('battle-active')) return;
      e.preventDefault();
    }, { passive: false });
  });
  // ダブルタップ拡大のとりこぼし対策（短い間隔の2回目のタップを拡大あつかいさせない）
  let lastTouchEnd = 0;
  document.addEventListener('touchend', e => {
    const now = Date.now();
    if (now - lastTouchEnd < 350 && e.touches.length === 0) {
      // ボタン以外（余白）の連打だけ打ち消す。ボタンはクリックが消えないようそのまま通す
      const t = e.target;
      const onControl = t && t.closest && t.closest('button, a, input, select, textarea');
      if (!onControl) e.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });

  // ---------- 音 ----------
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    loadSoundBuffers();
  }
  function beep(freq, duration, type = 'sine', delay = 0, volume = 0.3) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const t0 = audioCtx.currentTime + delay;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  // 正解・不正解の効果音（assets/sounds の音声ファイルを使用）
  // 毎回 cloneNode().play() で鳴らすと、再生のたびにブラウザがmp3を
  // デコードし直すため、まれに再生開始が1秒前後遅れることがある。
  // そのため AudioContext で一度だけデコードしたバッファを使い回し、
  // AudioBufferSourceNode で鳴らすことでデコード待ちをなくす
  // （バッファ読み込み完了前だけ従来方式にフォールバック）。
  const soundCorrect = new Audio('assets/sounds/correct.mp3');
  const soundWrong = new Audio('assets/sounds/wrong.mp3');
  const soundBuffers = { correct: null, wrong: null };
  let soundBuffersLoading = false;
  function loadSoundBuffers() {
    if (soundBuffersLoading || !audioCtx) return;
    soundBuffersLoading = true;
    const load = (url, key) => {
      fetch(url)
        .then(res => res.arrayBuffer())
        .then(data => audioCtx.decodeAudioData(data))
        .then(buffer => { soundBuffers[key] = buffer; })
        .catch(() => {});
    };
    load('assets/sounds/correct.mp3', 'correct');
    load('assets/sounds/wrong.mp3', 'wrong');
  }
  function playAudioClip(audio, bufferKey) {
    const buffer = soundBuffers[bufferKey];
    if (audioCtx && buffer) {
      const src = audioCtx.createBufferSource();
      src.buffer = buffer;
      src.connect(audioCtx.destination);
      src.start(0);
      return;
    }
    const node = audio.cloneNode();
    node.play().catch(() => {});
  }
  function playCorrectSound() { playAudioClip(soundCorrect, 'correct'); }
  function playWrongSound() { playAudioClip(soundWrong, 'wrong'); }

  // けっか画面のお金カウントアップ時の「ぴろろろろ〜」音
  function playMoneyCountSound(durationSec) {
    if (!audioCtx) return;
    const noteCount = Math.max(6, Math.round(durationSec * 16));
    for (let i = 0; i < noteCount; i++) {
      const freq = 700 + i * 55;
      const delay = (i / noteCount) * durationSec;
      beep(freq, 0.07, 'square', delay, 0.12);
    }
    beep(1568, 0.3, 'sine', durationSec + 0.03, 0.22);
  }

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
    updateMonsterHp();
    const q = state.queue[state.qIndex];
    // 復習（state.key === 'review'）のときだけ、問題ごとに元のモードキーが違う（q.__srcKeyに持たせてある）
    const itemKey = state.key === 'review' ? q.__srcKey : state.key;
    const kind = MODE_KIND[itemKey];
    let choices;
    let hint = '';

    el.clockFace.classList.add('hidden');
    el.clockFace.classList.remove('detailed'); // 分の目もりつき（2年生）の大きい文字ばんはここでいったん解除する
    el.coinArea.classList.add('hidden');
    el.clocksetArea.classList.add('hidden');
    el.problem.classList.toggle('sentence', kind !== 'number' && kind !== 'kukuYomi' && kind !== 'stepAdd' && kind !== 'kanjiWord' && kind !== 'dokkai');
    // たしざん・ひきざんのときだけ、サクランボの場所を あけておく
    el.problem.classList.toggle('number', kind === 'number' && q.op !== '×');
    el.problem.classList.toggle('kuku', q.op === '×' && (kind === 'number' || kind === 'kukuYomi'));
    // かんじのときだけ、「べつのよみ」ヒントの ばしょを 下に あけておく
    el.problem.classList.toggle('kanji', kind === 'kanji');
    el.problem.classList.toggle('kotoba', kind === 'kotoba' && !QUIZ_AREA[itemKey]);
    el.problem.classList.toggle('dokkai', kind === 'dokkai');
    el.problem.classList.toggle('quiz-figure', QUIZ_AREA[itemKey] === 'figure');
    el.problem.classList.toggle('quiz-text', QUIZ_AREA[itemKey] === 'text');
    if (kind !== 'dokkai') delete el.problem.dataset.dokkaiTitle;
    // よみとりは せんたくしが 文に なるので、2れつではなく 1れつに ならべる
    el.choices.classList.toggle('dokkai', kind === 'dokkai');
    el.choices.classList.toggle('kuku-yomi', kind === 'kukuYomi');

    if (kind === 'number' || kind === 'sentence') {
      const answer = solveOp(q);
      state.currentAnswer = answer;
      state.currentQuestionLabel = `${q.a} ${q.op} ${q.b}`;
      if (kind === 'sentence') {
        const sentence = buildWordSentence(q.a, q.b, q.op);
        el.problem.innerHTML = sentence.html;
        hint = sentence.hint;
      } else {
        // くり上がり・くり下がりがある問題には、この中に サクランボが しこまれている
        el.problem.innerHTML = renderNumberFormulaHTML(q);
        if (q.op === '×') {
          el.problem.innerHTML = `<div>${el.problem.innerHTML}</div><div class="kuku-groups" aria-hidden="true"></div>`;
          state.hissanHintStep = 0;
          hint = 'kuku';
        }
      }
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
    } else if (kind === 'clockMin') {
      const label = timeLabelMin(q.hour, q.minute);
      state.currentAnswer = label;
      state.currentQuestionLabel = `${label}の　とけい`;
      el.problem.textContent = 'いま　なんじなんぷん？';
      el.clockFace.innerHTML = renderClockSVG(q.hour, q.minute, true);
      el.clockFace.classList.remove('hidden');
      el.clockFace.classList.add('detailed');
      choices = clockMinChoices(q.hour, q.minute, CLOCK_MIN_STEP[itemKey] || 5);
    } else if (kind === 'clockAddMin') {
      const result = addMinutesToTime(q.hour, q.minute, q.addMin);
      const fromLabel = timeLabelMin(q.hour, q.minute);
      const deltaLabel = clockCalcDeltaLabel(q.addMin);
      state.currentAnswer = timeLabelMin(result.hour, result.minute);
      state.currentQuestionLabel = `${fromLabel}の　${deltaLabel}`;
      el.problem.textContent = `いま ${fromLabel} です。${deltaLabel}は　なんじ？`;
      el.clockFace.innerHTML = renderClockSVG(q.hour, q.minute, true, q.addMin);
      el.clockFace.classList.remove('hidden');
      el.clockFace.classList.add('detailed');
      choices = clockCalcChoices(q.hour, q.minute, q.addMin);
    } else if (kind === 'kukuYomi') {
      state.currentAnswer = q.a * q.b;
      state.currentQuestionLabel = `${q.a} × ${q.b}　${kukuYomi(q.a, q.b)}`;
    } else if (kind === 'stepAdd') {
      const answer = solveOp(q);
      state.currentAnswer = answer;
      state.currentQuestionLabel = `${q.a} + ${q.b}`;
      el.problem.innerHTML = renderStepAddHTML(q);
      choices = generateChoices(answer);
    } else if (kind === 'hissan') {
      const answer = solveOp(q);
      state.currentAnswer = answer;
      state.currentQuestionLabel = `${q.a} ${q.op === '+' ? '＋' : '－'} ${q.b}`;
      state.hissanHintStep = 0;
      el.problem.innerHTML = renderHissanQuizBoard(q, 0);
      hint = hissanHintText(q, 1);
      choices = generateChoices(answer);
    } else if (kind === 'kanji') {
      state.currentAnswer = q.kanji;
      state.currentQuestionLabel = q.sentence.replace('＿＿', q.kanji);
      const kanjiDs = KANJI_DATASETS[itemKey];
      const learnedPool = learnedDatasetFor(itemKey);
      choices = generateKanjiChoices(q.kanji, learnedPool, kanjiDs.confusableMap);
      // ヒントは 3びょう たつまで 見えない（CSSで opacity:0）。ばしょは 先に とって あるので
      // あとから 出ても せんたくしボタンの いちは ずれない。
      // せんたくしが きまってから 作る（せんたくしと かぶる よみは 出さない ため）。
      el.problem.innerHTML = q.sentence.replace('＿＿', `<span class="kanji-blank">${q.reading}</span>`)
        + kanjiReadingHintHTML(itemKey, q, choices);
    } else if (kind === 'kotoba') {
      state.currentAnswer = q.answer;
      state.currentQuestionLabel = q.sentence.includes('□') ? q.sentence.replace('□', `（${q.answer}）`) : q.sentence;
      const body = q.sentence.includes('□')
        ? q.sentence.replace('□', '<span class="kotoba-blank">□</span>')
        : q.sentence;
      state.hissanHintStep = 0;
      el.problem.innerHTML = `<span class="kotoba-type">${q.type}</span>` + (QUIZ_AREA[itemKey]
        ? `<div class="quiz-body"><div>${body}</div>${q.visual ? `<div class="quiz-visual">${lessonVisualHTML(q.visual)}</div>` : ''}</div>`
        : withHintMarks(body, q.mark));
      hint = q.hint;
      choices = shuffle(q.choices);
    } else if (kind === 'kanjiWord') {
      // むきが ついていない 古い（復習の）問題は、これまでどおり「よみを えらぶ」あつかい
      const toKanji = q.dir === 'toKanji';
      const pool = KANJI_WORD_DATASETS[itemKey] || [];
      state.currentAnswer = toKanji ? q.word : q.reading;
      state.currentQuestionLabel = toKanji ? `${q.reading} → ${q.word}` : `${q.word}（${q.reading}）`;
      el.problem.innerHTML = `<span class="kw-ask">${toKanji ? 'かんじは　どれ？' : 'よみかたは　どれ？'}</span>` +
        (toKanji ? q.reading : q.word);
      choices = generateKanjiWordChoices(state.currentAnswer, pool, toKanji ? 'word' : 'reading');
    } else if (kind === 'dokkai') {
      state.currentAnswer = q.answer;
      state.currentQuestionLabel = `${q.title}：${q.q}`;
      // 同じお題の あいだは 本文を 作りなおさず、といかけの ところだけ 入れかえる。
      // 毎回 作りなおすと 本文の スクロールが 先頭に もどって しまい、
      // うしろの ほうを きかれる たびに 下まで スクロールし なおす ことに なるため。
      const sameTopic = el.problem.dataset.dokkaiTitle === q.title && el.problem.querySelector('.dokkai-q');
      if (sameTopic) {
        el.problem.querySelector('.dokkai-q').textContent = q.q;
      } else {
        el.problem.innerHTML = `
          <div class="dokkai-head"><span class="dokkai-type">${q.type}</span>${q.title}</div>
          <div class="dokkai-text">${q.text.map(line => `<p><span>${line}</span></p>`).join('')}</div>
          <div class="dokkai-q">${q.q}</div>
        `;
        el.problem.dataset.dokkaiTitle = q.title;
      }
      const info = dokkaiHint(itemKey, q);
      const marks = (info && info.mark) || [];
      hint = info && info.hint;
      // 本文は つかいまわすので、まえの 問題の マーカーは ここで けす
      el.problem.querySelectorAll('.dokkai-text p > span').forEach((line, i) => {
        line.className = marks.includes(i) ? 'hint-mark' : '';
      });
      choices = shuffle(q.choices);
    } else if (kind === 'coin') {
      state.currentAnswer = q.target;
      state.currentQuestionLabel = `${q.target}円を　つくろう`;
      el.problem.textContent = `💰 ${q.target}円を　つくろう`;
      renderCoinArea(itemKey);
    } else if (kind === 'clockSet') {
      state.currentAnswer = { hour: q.hour, minute: q.minute };
      state.currentQuestionLabel = `${timeLabelFull(q.hour, q.minute)}に　あわせる`;
      el.problem.textContent = `⏰ ${timeLabelFull(q.hour, q.minute)}に　してください`;
      renderClockSetArea();
    }

    el.choices.innerHTML = '';
    el.choices.classList.remove('building');
    state.hissanBuilding = null;
    if (kind === 'kukuYomi') renderKukuYomi(q);
    if (kind !== 'coin' && kind !== 'clockSet' && kind !== 'kukuYomi') {
      choices.forEach(value => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        if (String(value).length > 2) btn.classList.add('small-text');
        btn.textContent = value;
        btn.dataset.value = value;
        btn.addEventListener('click', () => handleAnswer(value, btn));
        el.choices.appendChild(btn);
      });

      if (kind === 'kanji') {
        const dontKnowBtn = document.createElement('button');
        dontKnowBtn.className = 'choice-btn dontknow-btn';
        dontKnowBtn.textContent = '🤔 わからない';
        dontKnowBtn.dataset.value = KANJI_DONT_KNOW;
        dontKnowBtn.addEventListener('click', () => handleAnswer(KANJI_DONT_KNOW, dontKnowBtn));
        el.choices.appendChild(dontKnowBtn);
      }
    }

    if (hasFurigana(itemKey) && q.type !== 'よみかた') { // 読みかたを きく 問題は こたえが 見えて しまう
      addFurigana(el.problem);
      addFurigana(el.choices);
    }
    prepareHintButton(hint);
    if (STUDY_MODE_KEYS.has(itemKey)) showSentenceHint(); // 「１」は せつめいを さいしょから 見せる
    el.gameHintToggle.classList.toggle('hidden', kind !== 'number' || !roundHasSakuranbo());
    state.questionStartTime = Date.now();
    scheduleDelayedHints();
    if (kind === 'hissan') startHissanBuild(q);
  }

  // ---------- おかねコイン タップUI ----------
  function renderCoinArea(key) {
    state.coinTotal = 0;
    state.coinPile = [];
    el.coinArea.classList.remove('hidden');
    el.coinRunningTotal.textContent = '¥0';
    el.coinCollected.innerHTML = '';
    el.coinConfirmBtn.classList.remove('correct', 'wrong');
    el.coinConfirmBtn.disabled = false;
    el.coinResetBtn.disabled = false;
    const values = COIN_VALUES[key];
    el.coinGrid.classList.toggle('with-bills', values[0] >= COIN_BILL_MIN);
    el.coinGrid.innerHTML = values.map(v => `
      <button class="coin-btn${v >= COIN_BILL_MIN ? ' is-bill' : ''}" data-value="${v}">${v}円</button>
    `).join('');
  }

  function updateCoinTotalDisplay() {
    el.coinRunningTotal.textContent = `¥${state.coinTotal}`;
  }

  function coinChipHTML(v) {
    return `<span class="coin-chip${v >= COIN_BILL_MIN ? ' is-bill' : ''}" data-value="${v}">${v}</span>`;
  }

  function renderCoinPile() {
    el.coinCollected.innerHTML = state.coinPile.map(coinChipHTML).join('');
  }

  el.coinGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.coin-btn');
    if (!btn || btn.disabled) return;
    ensureAudio();
    state.coinTotal += Number(btn.dataset.value);
    state.coinPile.push(Number(btn.dataset.value));
    updateCoinTotalDisplay();
    renderCoinPile();
  });

  el.coinResetBtn.addEventListener('click', () => {
    ensureAudio();
    state.coinTotal = 0;
    state.coinPile = [];
    updateCoinTotalDisplay();
    renderCoinPile();
  });

  el.coinConfirmBtn.addEventListener('click', () => {
    ensureAudio();
    const isCorrect = state.coinTotal === state.currentAnswer;
    flashMonster(isCorrect);
    recordItemAnswer(currentItemKey(), state.queue[state.qIndex], isCorrect);
    pushAnswerDetail(`${state.currentAnswer}円`, `${state.coinTotal}円`, isCorrect);
    el.coinConfirmBtn.disabled = true;
    el.coinResetBtn.disabled = true;
    document.querySelectorAll('.coin-btn').forEach(b => { b.disabled = true; });

    if (isCorrect) {
      state.correct++;
      updateMonsterHp();
      addParamPointsForCorrect(currentItemKey());
      playCorrectSound();
      el.coinConfirmBtn.classList.add('correct');
      el.feedback.textContent = PRAISE[randInt(0, PRAISE.length - 1)];
    } else {
      state.mistakes.push({ question: state.currentQuestionLabel, correct: `${state.currentAnswer}円`, chosen: `${state.coinTotal}円` });
      const q = state.queue[state.qIndex];
      recordMistakeForReview(state.key === 'review' ? q.__srcKey : state.key, q);
      playWrongSound();
      el.coinConfirmBtn.classList.add('wrong');
      el.feedback.textContent = `せいかいは ${state.currentAnswer}円 だったよ`;
    }

    setTimeout(() => {
      state.qIndex++;
      updateMonsterHp();
      if (state.qIndex >= state.total) {
        endGame();
      } else {
        renderProblem();
      }
    }, 1200);
  });

  function handleClockSetDeltaClick(e) {
    const btn = e.target.closest('.clockset-btn');
    if (!btn || btn.disabled) return;
    ensureAudio();
    const from = state.clockSetTotalMinutes;
    state.clockSetTotalMinutes += Number(btn.dataset.delta);
    animateClockSetHands(from, state.clockSetTotalMinutes);
  }
  el.clocksetPlusGrid.addEventListener('click', handleClockSetDeltaClick);
  el.clocksetMinusGrid.addEventListener('click', handleClockSetDeltaClick);

  el.clocksetResetBtn.addEventListener('click', () => {
    ensureAudio();
    const from = state.clockSetTotalMinutes;
    state.clockSetTotalMinutes = CLOCK_SET_DEFAULT_TOTAL_MINUTES;
    animateClockSetHands(from, CLOCK_SET_DEFAULT_TOTAL_MINUTES);
  });

  el.clocksetConfirmBtn.addEventListener('click', () => {
    ensureAudio();
    const current = wrappedClockSetTime();
    const isCorrect = current.hour === state.currentAnswer.hour && current.minute === state.currentAnswer.minute;
    flashMonster(isCorrect);
    recordItemAnswer(currentItemKey(), state.queue[state.qIndex], isCorrect);
    pushAnswerDetail(
      timeLabelFull(state.currentAnswer.hour, state.currentAnswer.minute),
      timeLabelFull(current.hour, current.minute),
      isCorrect,
    );
    el.clocksetConfirmBtn.disabled = true;
    el.clocksetResetBtn.disabled = true;
    document.querySelectorAll('.clockset-btn').forEach(b => { b.disabled = true; });

    if (isCorrect) {
      state.correct++;
      updateMonsterHp();
      addParamPointsForCorrect(currentItemKey());
      playCorrectSound();
      el.clocksetConfirmBtn.classList.add('correct');
      el.feedback.textContent = PRAISE[randInt(0, PRAISE.length - 1)];
    } else {
      state.mistakes.push({
        question: state.currentQuestionLabel,
        correct: timeLabelFull(state.currentAnswer.hour, state.currentAnswer.minute),
        chosen: timeLabelFull(current.hour, current.minute),
      });
      const q = state.queue[state.qIndex];
      recordMistakeForReview(state.key === 'review' ? q.__srcKey : state.key, q);
      playWrongSound();
      el.clocksetConfirmBtn.classList.add('wrong');
      el.feedback.textContent = `せいかいは ${timeLabelFull(state.currentAnswer.hour, state.currentAnswer.minute)} だったよ`;
    }

    setTimeout(() => {
      state.qIndex++;
      updateMonsterHp();
      if (state.qIndex >= state.total) {
        endGame();
      } else {
        renderProblem();
      }
    }, 1200);
  });

  // 1問 こたえるたびに、その1問ぶんを state.details に ためる。
  // あとで「くわしい きろく」に そのまま 出すので、モードごとに 形が ちがわないよう
  // 問題文・こたえは ぜんぶ 画面に出す 文字列に して から 入れる。
  //   q … 問題文 / a … せいかい / c … こたえたの / ok … 合っていたか / s … その1問にかかった秒
  // ※ かならず「答え合わせの あと・つぎの問題に すすむ まえ」に よぶこと
  //   （state.questionStartTime は renderProblem でまた 上書きされるため）。
  function pushAnswerDetail(correctLabel, chosenLabel, isCorrect) {
    consumeAnsweredMistake(state.queue[state.qIndex]);
    const seconds = Math.round(Math.max(0, Date.now() - state.questionStartTime) / 100) / 10;
    state.details.push({
      q: String(state.currentQuestionLabel),
      a: String(correctLabel),
      c: String(chosenLabel),
      ok: isCorrect,
      s: seconds,
    });
  }

  function handleAnswer(value, btnEl) {
    ensureAudio();
    const q = state.queue[state.qIndex];
    const itemKey = state.key === 'review' ? q.__srcKey : state.key;
    // たし算・ひき算は解答速度をはかる問題なので一時停止なしで即座に次へ。
    // それ以外（文章題・とけい）は、答え合わせをしっかり見せてから次へ進む。
    // 復習は いろいろなモードが混ざるので、スピード勝負にはせず毎回しっかり見せる。
    // 九九を まちがえた ときだけは、となえかたを 見せてから すすむ。
    const isKuku = q.op === '×';
    const kukuMiss = isKuku && value !== state.currentAnswer;
    const isTimed = state.key !== 'review' && MODE_KIND[state.key] === 'number' && !kukuMiss;
    const buttons = Array.from(el.choices.querySelectorAll('.choice-btn'));
    if (!isTimed) buttons.forEach(b => { b.disabled = true; });

    if (MODE_KIND[itemKey] === 'kanji') {
      recordKanjiAnswer(state.currentAnswer, value === state.currentAnswer);
    }
    // にがてな問題を また出す ための せいせき（かんじ１いがい）
    recordKanjiMiss(itemKey, q, value === state.currentAnswer); // recordItemAnswer より さき（はじめの 1回は せいせきから 作るため）
    recordItemAnswer(itemKey, q, value === state.currentAnswer);

    const chosenLabel = value === KANJI_DONT_KNOW ? 'わからない' : value;
    pushAnswerDetail(state.currentAnswer, chosenLabel, value === state.currentAnswer);

    flashMonster(value === state.currentAnswer);
    if (value === state.currentAnswer) {
      state.correct++;
      updateMonsterHp(); // 正かいした しゅんかんに HP を へらす
      addParamPointsForCorrect(itemKey);
      playCorrectSound();
      if (!isTimed) {
        btnEl.classList.add('correct');
        el.feedback.textContent = PRAISE[randInt(0, PRAISE.length - 1)];
      }
    } else {
      state.mistakes.push({ question: state.currentQuestionLabel, correct: state.currentAnswer, chosen: chosenLabel });
      recordMistakeForReview(itemKey, q);
      playWrongSound();
      if (!isTimed) {
        btnEl.classList.add('wrong');
        const correctBtn = buttons.find(b => String(b.dataset.value) === String(state.currentAnswer));
        if (correctBtn) correctBtn.classList.add('correct');
        el.feedback.textContent = ENCOURAGE[randInt(0, ENCOURAGE.length - 1)];
      }
    }

    // おなじ数ずつ たす 問題は、つぎの式が この こたえから はじまるので、
    // 合っていても まちがっていても 正しい こたえを 図と ことばで 見せてから すすむ
    if (MODE_KIND[itemKey] === 'stepAdd') {
      const totalEl = el.problem.querySelector('.step-group.now .step-total');
      if (totalEl) totalEl.textContent = state.currentAnswer;
      const fact = `${q.b}が　${q.a / q.b + 1}つで　${state.currentAnswer}`;
      el.feedback.textContent = value === state.currentAnswer ? `⭕ ${fact}！` : `${fact}　だよ`;
    }

    if (isKuku && !isTimed) {
      el.feedback.textContent = `${kukuMiss ? '' : '⭕ '}${q.a} × ${q.b} ＝ ${q.a * q.b}　🗣 ${kukuYomi(q.a, q.b)}`;
    }

    const advance = goToNextQuestion;

    if (isKuku && !isTimed) {
      // こたえと となえかたを 見せて、声で 読みおわったら すすむ。
      // まちがえた ときの 時間と、声を まつ 時間は タイムに 入れない
      el.hintBtn.disabled = true;
      const { queue } = state;
      const answeredAt = Date.now();
      const minWait = kukuMiss ? KUKU_MISS_WAIT_MS : 1200;
      speakKuku(q.a, q.b, () => setTimeout(() => {
        // とちゅうで やめたり、べつの 問題を はじめたり して いたら すすめない
        if (state.queue !== queue || activeScreen !== el.gameScreen) return;
        state.startTime += Date.now() - answeredAt - (kukuMiss ? 0 : minWait);
        advance();
      }, Math.max(300, minWait - (Date.now() - answeredAt))));
    } else if (isTimed) {
      advance();
    } else if (MODE_KIND[itemKey] === 'clockAddMin') {
      // こたえの じこくまで、じっさいに はりを 動かして見せてから すすむ（動かすぶんは q.addMin）
      animateClockHands(q.hour, q.minute, q.addMin, () => setTimeout(advance, 700));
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
    const anchor = getState('grade_anchor', null);
    if (anchor && typeof anchor === 'object' && typeof anchor.grade === 'number') return anchor;
    const fresh = { grade: 1, schoolYear: schoolYearOf(new Date()) };
    setState('grade_anchor', fresh);
    return fresh;
  }

  function currentGrade() {
    const anchor = loadGradeAnchor();
    const yearsPassed = schoolYearOf(new Date()) - anchor.schoolYear;
    // 6年生より上には しない（卒業しても 画面が こわれないように）
    return Math.min(MAX_GRADE, anchor.grade + Math.max(0, yearsPassed));
  }

  // ---------- きょうのもくひょう（1日10こ・いまレベルが低い＝苦手なモードを優先して出す） ----------
  function dateKey(date) {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  }

  // 日課・復習・パラメータ加算の「1日」は、0:00ちょうどで切り替える（カレンダーの日付そのまま）。
  function dailyEffectiveDateKey(date) {
    return dateKey(date);
  }

  // ---------- 復習（マイページの「🔁 復習する」） ----------
  // まちがえた問題は、あとで同じものを出しなおせるように、きいた key と そのときの問題データ（q）を
  // まるごとクラウドに残しておく（きろく自体ではないので tokkun_history とは別テーブル）。
  function recordMistakeForReview(key, q) {
    if (!key || !q) return;
    // 復習中にまた間違えたときは q に __srcKey が付いたままなので、保存前にのぞく
    const question = Object.assign({}, q);
    delete question.__srcKey;
    delete question.__mistakeId;
    const row = { id: makeId(), mode_key: key, question, created_at: new Date().toISOString() };
    cache.mistakes.push({ id: row.id, modeKey: key, question, createdAt: row.created_at });
    cloudUpsert('tokkun_mistakes', row, 'まちがえた問題');
  }

  // きょう（0:00できりかわる1日）ぶんの、まだ復習していない「まちがえた問題」
  function todaysMistakes() {
    const todayKey = dailyEffectiveDateKey(new Date());
    return cache.mistakes.filter(m => dailyEffectiveDateKey(new Date(m.createdAt)) === todayKey);
  }

  // 復習で 1問 こたえる たびに 呼ぶ：その 1問だけを 復習ずみに する
  // （ひらいた だけ・とちゅうで やめた ぶんは のこる。また まちがえたら recordMistakeForReview で 新しく たまる）
  function consumeAnsweredMistake(q) {
    const id = q && q.__mistakeId;
    if (!id) return;
    cache.mistakes = cache.mistakes.filter(m => m.id !== id);
    cloudDeleteById('tokkun_mistakes', id, '復習ずみのまちがい');
  }

  function loadDailyTaskState() {
    return getState('daily_task_modes', null);
  }

  function saveDailyTaskState(state) {
    setState('daily_task_modes', state);
  }

  // 日課の えらびかたルールを 変えたら この番号を 上げる。
  // 今日ぶんが すでに 選んであっても、番号が ちがえば 古いルールの ぶんとみなして 選びなおす。
  const DAILY_TASK_RULE_VERSION = 4;
  const DAILY_TASK_COUNT = 10;
  // 日課は「いまの学年（currentGrade。4月に 1つ 上がる）」の モードから、
  // そのときレベルが低い（苦手な）ものを 毎日10こ えらぶ。
  // （例：たしざん1がLv.5でもとけいがLv.1なら、とけいが日課に出る）。
  // さいこうレベル（Lv.10）に なった モードは 出さず、そのぶん つぎの 学年の モードを 出す。
  // その学年の レベル（しょうごうの Lv.）が ここまで 来たら、つぎの 学年の モードを なんこ まぜるか。
  // 10この うちに ふくむ（ぜんぶの 数は ふえない）。
  const DAILY_NEXT_GRADE_COUNTS = { 7: 1, 8: 2, 9: 3, 10: 4 };
  // つぎの 学年の モードは、やさしい じゅんに 出す。学年の レベルが 7で 1だんめ、8で 2だんめ…と ひらく。
  // ここに 無い モードは 1だんめ（漢字が 読めるかは isModeReadable が べつに 見る）。
  const DAILY_NEXT_STEPS = {
    kukuB2: 2, hissan2: 2, clock5: 2, coin2: 2, unit2: 2, kasa2: 2, kanjiWord2: 2,
    clock6: 3, kasaMl2: 3, frac2: 3, shape2: 3, kotoba2: 3,
    dokkai2: 4,
  };
  // まえの モードが この レベルに なるまで（＝Lv.7を こえるまで）、つづきの モードは 日課に 出さない
  const DAILY_NEXT_AFTER_LEVEL = 8;
  const DAILY_NEXT_AFTER = { kuku2: 'kukuY2', kukuB2: 'kuku2', hissan2: 'hissan1', clock5: 'clock4', clock6: 'clock5', kasa2: 'unit2', kasaMl2: 'kasa2', dokkai2: 'kotoba2',
    div3b: 'div3a', hissan4: 'hissan3', hissan5: 'hissan4', kotobaB3: 'kotoba3' }; // 3〜6年の「１」→「２」は STUDY_QUESTS が 足す
  // 計算の はやさの 基礎練なので、Lv.10に なっても、どの 学年でも まいにち 出す モード。
  // 1年生では 10この うちに ふくみ、2年生いじょうでは「ふくしゅう」に 出す。
  const DAILY_ALWAYS_KEYS = ['add20', 'sub20'];
  // Lv.10に なるまで まいにち かならず 日課に 入れる モード（10この うちに ふくむ）。
  const DAILY_TASK_FIXED_KEYS = { 1: ['addStep1', 'addStep2'] };
  // ふくしゅう：1つ 前の 学年で、レベルが これより 下の モードは 日課10こに くわえて 出す。
  const DAILY_REVIEW_LEVEL = 7;

  // 文字列を適当な数値に変換するだけの簡易ハッシュ（同じ日・同じキーなら常に同じ値になる＝
  // レベルが同点のときの並び順を「今日は何となくこの順」で安定させるために使う）
  function simpleHash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    // よく かきまぜる（clock4・clock5・clock6 のように 名前が にた モードが かたまって えらばれないように）
    h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
    h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
    return (h ^ (h >>> 16)) >>> 0;
  }

  // きょうの 日課。{ modes: 日課の10こ, review: 前の 学年の ふくしゅう }
  function getDailyTasks(history) {
    const grade = currentGrade();
    const todayKey = dailyEffectiveDateKey(new Date());
    // すでに今日（0:00切り替え）ぶんを選んであれば、それをそのまま使う。
    // これで、日課をやっている途中に他のモードを遊んでレベルが変わっても、
    // 次の0:00まで「その日に出した日課」が入れ替わらない。
    // （grade の 無い きろくは、1年生 だけだった ころの もの）
    const saved = loadDailyTaskState();
    if (saved && saved.dateKey === todayKey && (saved.grade || 1) === grade
        && saved.ruleVersion === DAILY_TASK_RULE_VERSION
        && Array.isArray(saved.modes) && saved.modes.length > 0) {
      const known = list => (Array.isArray(list) ? list : []).filter(m => MODE_KIND[m]);
      // きょう えらんで あった ぶんに 読めない 問題が まざって いたら、それだけ はずす
      const own = [].concat(...Object.keys(GRADE_STATUS_KEYS).filter(g => Number(g) <= grade).map(g => GRADE_STATUS_KEYS[g]));
      return { modes: known(saved.modes).filter(m => own.includes(m) || isModeReadable(m)), review: known(saved.review) };
    }

    // ならった 字が 足りない「かんじ」は、おしても 問題が はじまらないので 出さない
    const keysOf = g => (GRADE_STATUS_KEYS[g] || []).filter(hasEnoughLearnedKanji);
    const levelOf = key => levelInfoForKey(history, key).level;
    // レベルが 低い（苦手な）ものから えらぶ
    const pickWeakest = (keys, count) => keys
      .map(key => ({ key, level: levelOf(key), tieBreak: simpleHash(todayKey + key) }))
      .sort((a, b) => a.level - b.level || a.tieBreak - b.tieBreak)
      .slice(0, count)
      .map(r => r.key);

    const isAlways = key => DAILY_ALWAYS_KEYS.includes(key);
    const isMaster = key => levelOf(key) >= LEVELS.length;
    // いつも 出す ものは べつに 入れるので、えらぶ 候補からは はずす
    const candidatesOf = g => keysOf(g).filter(key => !isAlways(key) && !isMaster(key));

    const own = candidatesOf(grade);
    const masteredCount = keysOf(grade).filter(key => !isAlways(key) && isMaster(key)).length;
    const gradeLevel = avatarTierFor(equipmentInfo(history, grade));
    const nextCount = DAILY_NEXT_GRADE_COUNTS[gradeLevel] || 0;

    const fixed = (DAILY_TASK_FIXED_KEYS[grade] || []).filter(key => own.includes(key));
    let picked = keysOf(grade).filter(isAlways).concat(fixed);
    const addWeakest = (keys, count) => {
      picked = picked.concat(pickWeakest(keys.filter(key => !picked.includes(key)), Math.max(0, count)));
    };
    // まだ 読めない 漢字が 多い モードは あとまわし（ほかで 足りない ときだけ 出す）
    const isUnlocked = key => !DAILY_NEXT_AFTER[key] || levelOf(DAILY_NEXT_AFTER[key]) >= DAILY_NEXT_AFTER_LEVEL;
    addWeakest(own.filter(key => isModeReadable(key) && isUnlocked(key)), DAILY_TASK_COUNT - picked.length - nextCount);
    // Lv.10に なって へった ぶんは つぎの 学年から おぎなう
    const nextReadable = candidatesOf(grade + 1).filter(isModeReadable);
    const nextStep = Math.max(1, gradeLevel - 6);
    const nextOpen = nextReadable.filter(key => (DAILY_NEXT_STEPS[key] || 1) <= nextStep && isUnlocked(key));
    const nextRoom = Math.min(DAILY_TASK_COUNT - picked.length, Math.max(nextCount, masteredCount));
    addWeakest(nextOpen, nextRoom);
    addWeakest(own.filter(isUnlocked), DAILY_TASK_COUNT - picked.length);
    // まだ 足りない ぶんは 下の 学年から おぎなう。それでも 足りない ときだけ、まだ 早い「２」も 出す
    for (let g = grade - 1; g >= 1 && picked.length < DAILY_TASK_COUNT; g--) {
      addWeakest(candidatesOf(g).filter(isUnlocked), DAILY_TASK_COUNT - picked.length);
    }
    addWeakest(own, DAILY_TASK_COUNT - picked.length);

    const review = (grade > 1 ? DAILY_ALWAYS_KEYS : [])
      .concat(candidatesOf(grade - 1).filter(key => !picked.includes(key) && !STUDY_MODE_KEYS.has(key) && levelOf(key) < DAILY_REVIEW_LEVEL));

    // 表示はレベル順ではなく、いつものモード並び順にそろえる（毎回順番がバラバラだと見づらいため）。
    // いまの 学年 → つぎの 学年 → 下の 学年 の じゅん。
    const order = [grade, grade + 1].concat(Array.from({ length: grade - 1 }, (_, i) => grade - 1 - i));
    const modes = [].concat(...order.map(g => (GRADE_STATUS_KEYS[g] || []).filter(key => picked.includes(key))));
    saveDailyTaskState({ dateKey: todayKey, grade, modes, review, ruleVersion: DAILY_TASK_RULE_VERSION });
    return { modes, review };
  }

  // 日課 ＋ ふくしゅう の ぜんぶ
  function getDailyTaskModes(history) {
    const { modes, review } = getDailyTasks(history);
    return modes.concat(review);
  }

  function isDailyTasksAllDone(history) {
    const todayKey = dailyEffectiveDateKey(new Date());
    const playedTodayByMode = new Set(
      history.filter(h => dailyEffectiveDateKey(new Date(h.date)) === todayKey).map(h => h.key)
    );
    const todaysModes = getDailyTaskModes(history);
    return todaysModes.length > 0 && todaysModes.every(m => playedTodayByMode.has(m));
  }

  // 日課の＋30円ボーナスは廃止した（お金はどのモードも「ときおわったら5円」だけにした）。
  // この関数は、むかしの端末から引っこしてきた「ボーナスをもらった日」を合わせるときにだけ使う。
  function loadDailyBonusDates() {
    const dates = getState('daily_bonus_dates', []);
    return Array.isArray(dates) ? dates : [];
  }

  // 36問だった ころの きろくを、いまの 25問ぶんに なおして くらべる。
  // そのまま くらべると、むかしの タイムが おそく 見えて レベルが 下がったり、
  // むかしの「36問せいかい」が ずっと ベストの ままに なったり するため。
  // （きろくの データそのものは 書きかえない）
  function roundScale(h) {
    return NUMBER_ROUND_KEYS.includes(h.key) && h.total > NUMBER_ROUND_LENGTH ? NUMBER_ROUND_LENGTH / h.total : 1;
  }
  function comparableSeconds(h) {
    return Math.round(h.seconds * roundScale(h) * 10) / 10;
  }
  function comparableCorrect(h) {
    return Math.floor(h.correct * roundScale(h) + 1e-6);
  }

  function fastestTimeForKey(history, key) {
    const times = history.filter(h => h.key === key && typeof h.seconds === 'number').map(comparableSeconds);
    return times.length ? Math.min(...times) : null;
  }

  function bestForKey(history, key) {
    const scores = history.filter(h => h.key === key).map(comparableCorrect);
    return scores.length ? Math.max(...scores) : null;
  }

  // タップミスで レベルが 上がらないのを ふせぐため、この数までの まちがいは ゆるす
  const LEVEL_MAX_MISTAKES = 1;

  // レベルの はんていに つかえる回の中で いちばん速かった時間（秒）。1回もなければnull
  function bestLevelTimeForKey(history, key) {
    const times = history
      .filter(h => h.key === key && h.total - h.correct <= LEVEL_MAX_MISTAKES && typeof h.seconds === 'number')
      .map(comparableSeconds);
    return times.length ? Math.min(...times) : null;
  }

  // 現在のレベルと、次のレベルに上がるための条件を返す
  function levelInfoForKey(history, key) {
    if (STATUS_LEVEL_STRATEGY[key] === 'mastery') {
      return kanjiMasteryLevelInfo(history, key);
    }
    if (STATUS_LEVEL_STRATEGY[key] === 'rounds') {
      const rounds = history.filter(h => h.key === key && h.correct >= h.total - STUDY_MAX_MISTAKES).length;
      return { level: Math.min(LEVELS.length, rounds), isRounds: true };
    }
    const thresholds = LEVEL_SECONDS_BY_KEY[key] || NUMBER_LEVEL_SECONDS;
    const hasPlayed = history.some(h => h.key === key);
    if (!hasPlayed) {
      return { level: 0, best: null, nextThreshold: null };
    }
    const best = bestLevelTimeForKey(history, key);
    let level = 1;
    if (best !== null) {
      thresholds.forEach(t => { if (best <= t) level++; });
    }
    const nextThreshold = level - 1 < thresholds.length ? thresholds[level - 1] : null;
    return { level, best, nextThreshold };
  }

  // かんじは「おぼえた字の数」でレベルが決まる（タイムではない）
  function kanjiMasteryLevelInfo(history, key) {
    const hasPlayed = history.some(h => h.key === key);
    const stats = loadKanjiStats();
    const ds = KANJI_DATASETS[key];
    const masteredCount = ds.data.filter(d => isKanjiMastered(d.kanji, stats)).length;
    if (!hasPlayed) {
      return { level: 0, masteredCount, total: ds.data.length, nextThreshold: ds.thresholds[0], isMastery: true };
    }
    let level = 1;
    ds.thresholds.forEach(t => { if (masteredCount >= t) level++; });
    const nextThreshold = level - 1 < ds.thresholds.length ? ds.thresholds[level - 1] : null;
    return { level, masteredCount, total: ds.data.length, nextThreshold, isMastery: true };
  }

  // きろくを古い順に見ていき、自己ベスト（そのときまでの最速タイム）を更新した回数を数える
  function countSpeedBonuses(history, key) {
    let best = null;
    let count = 0;
    history.forEach(h => {
      if (h.key !== key || typeof h.seconds !== 'number') return;
      if (best === null || h.seconds < best) {
        best = h.seconds;
        count++;
      }
    });
    return count;
  }

  // 指定したモードぶんの合計レベル（プロフィール画面のかざり表示用）。keysを省略すると全モード。
  function totalLevelSum(history, keys) {
    return (keys || STATUS_MODE_KEYS).reduce((sum, key) => sum + levelInfoForKey(history, key).level, 0);
  }

  // そうび・アバターの絵は全身まとめて1つのティアで変化する（スロットごとに別々に進ませると、
  // 「鉄の剣なのに緑の服」のように見た目とテキストがちぐはぐになってしまうため）。
  // avgは丸める前の生の値（例:6.75）。アバターの絵えらびはこちらを使い、10段階の称号より細かい
  // 15枚の絵をなめらかに切り替えるのに使う（丸めた整数tierだけだと絵の枚数ぶん出し切れないため）。
  // keysは見ているモードの一覧（＝選んだ学年ぶんのモード。GRADE_STATUS_KEYSから渡す）。
  // まだ1回もやっていないモードは、へいきんに入れない。
  // （あとから新しいモードを足したとき、やっていないぶんでへいきんが下がって、
  //   そうびやとっくんの見た目が「下がった」ように見えてしまうのをふせぐため。
  //   ただし、さいしょに1モードだけ集中して一気に最強の見た目になるのもおかしいので、
  //   EQUIP_MIN_MODES ぶんは かならず分母に数える。）
  const EQUIP_MIN_MODES = 5;

  function overallEquipInfo(history, keys) {
    const levels = keys.map(key => levelInfoForKey(history, key).level);
    const played = levels.filter(lv => lv > 0);
    const divisor = Math.max(1, played.length, Math.min(keys.length, EQUIP_MIN_MODES));
    const sum = played.reduce((s, lv) => s + lv, 0);
    const avg = sum / divisor;
    const tier = Math.min(LEVELS.length, Math.max(1, Math.round(avg)));
    const pct = Math.max(2, Math.min(100, Math.round((avg / LEVELS.length) * 100)));
    return { tier, pct, avg };
  }

  // 4つのそうびスロットは全部おなじティアを見る（ばらばらに進めない）。
  // grade未指定、または存在しない学年のときは1年生ぶんのモードで見る。
  function equipmentInfo(history, grade) {
    const keys = GRADE_STATUS_KEYS[grade] || GRADE_STATUS_KEYS[1];
    // あとから 足した モードは はじめは Lv.1 なので、そのまま まぜると 学年の レベルが 下がり、
    // 出て いた つぎの 学年の 問題まで 消えて しまう。入れない ときと くらべて 高い ほうを つかう。
    const all = overallEquipInfo(history, keys);
    const base = overallEquipInfo(history, keys.filter(key => !EXTRA_MODE_KEYS.has(key)));
    const info = all.avg > base.avg ? all : base;
    return { weapon: info, shield: info, armor: info, head: info };
  }

  // とっくんの称号ティア（1〜10）
  function avatarTierFor(equipInfo) {
    return equipInfo.armor.tier;
  }

  // アバターの絵（1〜AVATAR_IMAGE_COUNT）は、丸める前の生の値から決める
  // （称号は10段階だが絵は15枚あるので、なめらかに15段階ぶん切り替わるようにする）
  function avatarImageTierFor(equipInfo) {
    return Math.min(AVATAR_IMAGE_COUNT, Math.max(1, Math.round((equipInfo.armor.avg * AVATAR_IMAGE_COUNT) / LEVELS.length)));
  }

  // ---------- きろく（プレイ履歴） ----------
  function loadHistory() {
    return cache.history;
  }

  function saveHistoryEntry(entry) {
    cache.history.push(entry);
    cloudUpsert('tokkun_history', entryToRow(entry), 'きろく');
  }

  // きろくを1件けしたら、その回でもらったパラメータのポイントもいっしょにけす。
  // （グラフだけのこると「やっていないのに のびたまま」になってしまうため。
  //   パラメータの行は、その回のきろくと おなじ id で保存してある＝1ラウンド1行で1対1。）
  function deleteHistoryEntry(id) {
    cache.history = cache.history.filter(h => h.id !== id);
    cloudDeleteById('tokkun_history', id, 'きろくのさくじょ');
    deleteRoundDetails(id);
    if (cache.params.some(r => r.id === id)) {
      cache.params = cache.params.filter(r => r.id !== id);
      cloudDeleteById('tokkun_param_ledger', id, 'パラメータのさくじょ');
    }
  }

  // ---------- きろくの明細（1問ずつの中み） ----------
  // きろく1件ぶんを 1行に まとめて 保存する。id は そのラウンドの きろくと おなじ。
  // あとから 足した テーブルなので、db/schema.sql を まだ 実行していなくても
  // 遊べなく ならないように する（保存に しっぱいしたら 画面の帯で 知らせるだけ）。
  function saveRoundDetails(roundId, modeKey, items) {
    if (!roundId || !items || items.length === 0) return;
    cache.roundDetails[roundId] = items;
    cloudUpsert('tokkun_round_details',
      { id: roundId, mode_key: modeKey, items, created_at: new Date().toISOString() },
      'くわしいきろく');
  }

  function deleteRoundDetails(id) {
    delete cache.roundDetails[id];
    cloudDeleteById('tokkun_round_details', id, 'くわしいきろくのさくじょ');
  }

  // きろくを タップした ときに、その1件だけ よみに行く（50件ぜんぶを 起動時に 読むと 重いため）。
  // 見つからなかった ときも null を おぼえておいて、おなじ きろくを 何度も よみに 行かないようにする。
  async function fetchRoundDetails(id) {
    if (Object.prototype.hasOwnProperty.call(cache.roundDetails, id)) return cache.roundDetails[id];
    if (!supa) return null;
    const { data, error } = await supa.from('tokkun_round_details').select('items').eq('id', id).maybeSingle();
    if (error) {
      console.warn('くわしいきろくのよみこみに失敗しました（db/schema.sql を実行したか確認してください）', error);
      return null; // おぼえない（つうしんが なおったら また よみに行けるように）
    }
    cache.roundDetails[id] = data && Array.isArray(data.items) ? data.items : null;
    return cache.roundDetails[id];
  }

  // ---------- ショップ（もちがねの利用） ----------
  // きろくに 出すのは「つかった」行と「おこづかいを ついか」した行。
  // 問題を といて もらった ぶんは 1回ごとに ふえて 多すぎるので 出さない。
  function isGiftRow(r) {
    return r.kind === 'earn' && typeof r.reason === 'string' && r.reason.startsWith(GIFT_REASON_PREFIX);
  }

  function loadMoneyLog() {
    return cache.ledger
      .filter(r => r.kind === 'spend' || isGiftRow(r))
      .map(r => {
        const isGift = isGiftRow(r);
        return { id: r.id, date: r.created_at, amount: r.amount, isGift, item: isGift ? r.reason.slice(GIFT_REASON_PREFIX.length) : r.reason };
      });
  }

  // まちがえて こうかん・ついか した ときに、その1件を なかった ことに する。
  // もちがね ＝ earn合計 − spend合計 なので、その行を 1つ 消せば もとの 金がくに もどる。
  // ※ きろく自体は 消えて しまう（もとに もどせない）ので、画面では かならず 2回 きく。
  function undoMoneyEntry(id) {
    if (!loadMoneyLog().some(r => r.id === id)) return false;
    cache.ledger = cache.ledger.filter(r => r.id !== id);
    cloudDeleteById('tokkun_money_ledger', id, 'おかねのとりけし');
    return true;
  }

  function recordSpend(amount, itemLabel) {
    addMoneyEntry('spend', amount, itemLabel);
  }

  function getMoneyBalance() {
    return ledgerSum('earn') - ledgerSum('spend');
  }

  // ---------- きろくの行の変換（クラウド⇔アプリ） ----------
  function entryToRow(h) {
    return { id: h.id, mode_key: h.key, correct: h.correct, total: h.total, seconds: h.seconds, played_at: h.date };
  }
  function rowToEntry(r) {
    return { id: r.id, key: r.mode_key, correct: r.correct, total: r.total, seconds: r.seconds, date: r.played_at };
  }

  function modeLabel(key) { return MODE_LABELS[key] || key; }

  function gradeOfMode(key) {
    return Number(Object.keys(GRADE_STATUS_KEYS).find(g => GRADE_STATUS_KEYS[g].includes(key)));
  }

  function renderOneChart(key, entries) {
    const data = entries.filter(h => typeof h.seconds === 'number').slice(-15)
      .map(h => Object.assign({}, h, { seconds: comparableSeconds(h) }));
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

  // マイページのアバターがどの学年のステータスを見るか（タブで切りかえる）
  let selectedProfileGrade = null;

  function renderAvatarGradeTabs() {
    const grades = questGrades();
    el.avatarGradeTabs.innerHTML = grades.map(g => {
      const isActive = g === selectedProfileGrade;
      return `<button class="avatar-grade-tab-btn ${isActive ? 'active' : ''}" data-grade="${g}">${GRADE_STATUS_LABELS[g]}</button>`;
      // ラベルは学年のまま（エリア名は長いので、でかけるボタンのほうに出す）
    }).join('');
  }

  function renderProfileScreen() {
    const history = loadHistory();
    if (selectedProfileGrade === null) selectedProfileGrade = currentGrade();
    selectedProfileGrade = clampQuestGrade(selectedProfileGrade);
    renderAvatarGradeTabs();

    const gradeKeys = GRADE_STATUS_KEYS[selectedProfileGrade] || GRADE_STATUS_KEYS[1];
    const totalLv = totalLevelSum(history, gradeKeys);
    const equipInfo = equipmentInfo(history, selectedProfileGrade);
    const tier = avatarTierFor(equipInfo);
    const imageTier = avatarImageTierFor(equipInfo);
    el.avatarIconWrap.className = `avatar-icon-wrap avatar-tier-${imageTier}`;
    setAvatarImage(el.avatarIcon, avatarImagePath(selectedProfileGrade, imageTier));
    el.avatarRank.textContent = `${LEVELS[tier - 1].emoji} ${LEVELS[tier - 1].name}　ごうけいLv.${totalLv}`;

    // つぎの ランクまで（えいゆうへの すすみ ぐあい）
    const nextRank = LEVELS[tier] || null;
    el.advXp.innerHTML = `
      <span class="dot">${nextRank ? `つぎは ${nextRank.name}` : 'さいこうランク！'}</span>
      <span class="xp-bar"><span class="xp-fill" style="width:${equipInfo.armor.pct}%"></span></span>
      <span class="dot">${equipInfo.armor.pct}%</span>
    `;

    // えらんで いる エリアへ でかける ボタン
    el.goAdventureBtn.innerHTML = `
      <span class="go-player-label dot">もんだいを　とく</span>
      <span class="go-player-area">${AREA_LABELS[selectedProfileGrade] || AREA_LABELS[1]}</span>
    `;

    // しょうごうの 一覧は そうび画面に ある。ここでは 数だけ 出して、入口に 気づけるように する。
    el.profileBadgeCount.textContent = String(earnedBadgeIds().length);
    syncBadges();

    const todayKey = dailyEffectiveDateKey(new Date());
    const playedTodayByMode = new Set(
      history.filter(h => dailyEffectiveDateKey(new Date(h.date)) === todayKey).map(h => h.key)
    );
    const daily = getDailyTasks(history);
    renderDailyProgress(history);

    // ぜんもん 正かいした（＝敵を たおした）モードは「クリア」、
    // ちょうせんは したが まちがいが あった モードは「ちょうせんちゅう」。
    const clearedToday = new Set(
      history
        .filter(h => dailyEffectiveDateKey(new Date(h.date)) === todayKey && h.total > 0 && h.correct === h.total)
        .map(h => h.key)
    );

    // いまの 学年と ちがう モードには「⭐2ねんせい」のように 学年を つける
    const gradeTag = m => {
      const g = gradeOfMode(m);
      return g === currentGrade() ? '' : `${g > currentGrade() ? '⭐' : ''}${GRADE_STATUS_LABELS[g]}　`;
    };
    const taskRow = m => {
      const cleared = clearedToday.has(m);
      const tried = playedTodayByMode.has(m);
      const info = QUEST_INFO[m];
      const monster = MONSTERS[m];
      const level = levelInfoForKey(history, m).level;
      const stateCls = cleared ? 'cleared' : (tried ? 'tried' : '');
      const mark = cleared ? '🏆' : (tried ? '⚔️' : '⬜');
      const go = cleared ? 'クリア' : (tried ? 'もう一回' : 'いく ▶');
      return `
        <div class="daily-task-row ${stateCls}" data-key="${m}">
          <span class="daily-task-check">${mark}</span>
          <span class="daily-task-label">
            <span class="dt-name">${modeLabel(m)}</span>
            <span class="dt-sub">${gradeTag(m)}${monster && !cleared ? `${monster.face} ${monster.name}` : (info ? info.sub : '')}</span>
            <span class="q-lv"><span class="q-lv-num dot">Lv.${level}</span>${questLevelBlocks(level)}</span>
          </span>
          <span class="daily-task-go">${go}</span>
        </div>
      `;
    };
    el.dailyTaskList.innerHTML = daily.modes.map(taskRow).join('')
      + (daily.review.length ? `<h3 class="daily-review-heading">🔁 まえの　がくねんの　ふくしゅう</h3>` : '')
      + daily.review.map(taskRow).join('');
    const allDone = isDailyTasksAllDone(history);
    el.dailyDoneMsg.classList.toggle('hidden', !allDone);

    el.profileMoney.textContent = String(getMoneyBalance());
    el.profileStreak.textContent = String(playStreakDays(history));

    const reviewCount = todaysMistakes().length;
    el.reviewCount.textContent = reviewCount;
    el.reviewLinkBtn.classList.toggle('hidden', reviewCount === 0);
  }

  function renderEquipmentScreen() {
    renderBadgeSection();
    const history = loadHistory();
    const grade = selectedProfileGrade || currentGrade();
    const equipInfo = equipmentInfo(history, grade);
    const tier = avatarTierFor(equipInfo);
    const imageTier = avatarImageTierFor(equipInfo);

    el.equipmentAvatarWrap.className = `equipment-avatar-wrap avatar-tier-${imageTier}`;
    setAvatarImage(el.equipmentAvatarIcon, avatarImagePath(grade, imageTier));
    el.equipmentRank.textContent = `${LEVELS[tier - 1].emoji} ${LEVELS[tier - 1].name}（Lv.${tier}）`;

    const overall = equipInfo.armor;
    el.equipmentBar.innerHTML = `<div class="equipment-bar-fill" style="width:${overall.pct}%"></div>`;

    renderParamSection(grade);
  }

  let pendingShopId = null;

  function renderShopScreen() {
    const balance = getMoneyBalance();
    el.shopMoney.textContent = `${balance}円`;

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

    renderExchangeLog();
  }

  // ---------- おこづかいを ついか ----------
  let selectedGiftKind = GIFT_KINDS[0];

  function renderGiftKinds() {
    el.giftKinds.innerHTML = GIFT_KINDS.map(k =>
      `<button class="gift-kind-btn ${k === selectedGiftKind ? 'active' : ''}" data-kind="${k}" aria-pressed="${k === selectedGiftKind}">${k}</button>`
    ).join('');
  }

  function toggleGiftForm(open) {
    el.giftForm.classList.toggle('hidden', !open);
    el.giftOpenBtn.setAttribute('aria-expanded', String(open));
    if (!open) return;
    selectedGiftKind = GIFT_KINDS[0];
    el.giftAmountInput.value = '';
    el.giftError.textContent = '';
    renderGiftKinds();
  }

  // 「１０，０００円」のような 全角・カンマ・円つきでも 読めるように する。読めなければ null
  function parseGiftAmount(text) {
    const digits = String(text).normalize('NFKC').replace(/[,、\s円¥]/g, '');
    return /^\d+$/.test(digits) ? Number(digits) : null;
  }

  function submitGift() {
    if (el.giftForm.classList.contains('hidden')) return;
    const amount = parseGiftAmount(el.giftAmountInput.value);
    if (!amount) {
      el.giftError.textContent = 'きんがくを　すうじで　いれてね';
      return;
    }
    if (amount > GIFT_MAX_AMOUNT) {
      el.giftError.textContent = `1かいに　${GIFT_MAX_AMOUNT.toLocaleString()}円までだよ`;
      return;
    }
    addMoneyEntry('earn', amount, GIFT_REASON_PREFIX + selectedGiftKind);
    toggleGiftForm(false);
    el.giftAmountInput.blur(); // スマホの キーボードを とじる
    el.shopMessage.textContent = `🎉 「${selectedGiftKind}」¥${amount}を　ついかしたよ！`;
    el.shopMessage.classList.remove('hidden');
    pendingShopId = null;
    pendingUndoMoneyId = null;
    renderShopScreen();
  }

  // ショップでこうかん（換金）・ついかした履歴を、新しい順にひょうじする。
  // 1件ずつ「↩ もどす」で とりけせる（まちがえた とき用）。
  let pendingUndoMoneyId = null;

  function renderExchangeLog() {
    const log = loadMoneyLog();
    if (log.length === 0) {
      el.shopExchangeList.innerHTML = '<p class="shop-exchange-empty">まだ　きろくは　ないよ</p>';
      return;
    }
    el.shopExchangeList.innerHTML = log.slice().reverse().map(s => {
      const d = new Date(s.date);
      const dateLabel = `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      if (s.id === pendingUndoMoneyId) {
        return `
          <div class="shop-exchange-row shop-exchange-row-confirm">
            <span class="shop-exchange-confirm-text">${s.isGift ? `ついかした ¥${s.amount} を とりけす？` : `¥${s.amount} を もどす？`}<br><span class="shop-exchange-confirm-sub">（この きろくは きえるよ）</span></span>
            <button class="shop-exchange-yes" data-id="${s.id}">はい</button>
            <button class="shop-exchange-no" data-id="${s.id}">いいえ</button>
          </div>
        `;
      }
      return `
        <div class="shop-exchange-row">
          <div class="shop-exchange-info">
            <div class="shop-exchange-item">${s.item}</div>
            <div class="shop-exchange-date">${dateLabel}</div>
          </div>
          <div class="shop-exchange-amount ${s.isGift ? 'plus' : ''}">${s.isGift ? '+' : '-'}¥${s.amount}</div>
          <button class="shop-exchange-undo-btn" data-id="${s.id}" aria-label="この きろくを とりけす">↩ もどす</button>
        </div>
      `;
    }).join('');
  }

  let pendingDeleteId = null;
  let historyModeKey = null; // null＝ぜんぶの きろく

  function openModeHistory(key) {
    pendingDeleteId = null;
    historyModeKey = key;
    renderHistoryList();
    showScreen(el.historyScreen);
    window.scrollTo(0, 0);
  }

  // ぼうけんの にっし。日づけが かわる ところに 見出しを はさんで、日記のように ならべる。
  function renderHistoryList() {
    const history = historyModeKey ? loadHistory().filter(h => h.key === historyModeKey) : loadHistory();
    el.historyTitle.textContent = historyModeKey ? `📜 ${modeLabel(historyModeKey)}の　きろく` : '📜 ぼうけんの　にっし';

    if (history.length === 0) {
      el.recordsList.innerHTML = `<p class="records-empty">${historyModeKey
        ? 'まだ きろくが ありません。スタートして みよう！'
        : 'まだ きろくが ありません。クエストに でかけよう！'}</p>`;
      return;
    }

    let chart = '';
    if (historyModeKey) {
      chart = MODE_KIND[historyModeKey] === 'number'
        ? renderOneChart(historyModeKey, history)
        : renderCorrectChart(historyModeKey, history);
    }

    const WEEK = ['にち', 'げつ', 'か', 'すい', 'もく', 'きん', 'ど'];
    let lastDay = null;
    el.recordsList.innerHTML = chart + history.slice(-MAX_HISTORY_ROWS).reverse().map(h => {
      const day = dailyEffectiveDateKey(new Date(h.date));
      let dayHead = '';
      if (day !== lastDay) {
        lastDay = day;
        // その日に 何回 クエストに 行ったかも 出す
        const sameDay = history.filter(x => dailyEffectiveDateKey(new Date(x.date)) === day);
        const d = new Date(h.date);
        dayHead = `
          <div class="log-day">
            <span class="log-date dot">${d.getMonth() + 1}月${d.getDate()}日（${WEEK[d.getDay()]}）</span>
            <span class="log-times">⚔️ ${sameDay.length}かい</span>
          </div>`;
      }
      return dayHead + historyRowHtml(h);
    }).join('');
  }

  function historyRowHtml(h) {
    if (h.id === pendingDeleteId) {
      return `
        <div class="record-row record-row-confirm">
          <span>この きろくを けしますか？</span>
          <button class="record-confirm-yes" data-id="${h.id}">はい</button>
          <button class="record-confirm-no" data-id="${h.id}">いいえ</button>
        </div>
      `;
    }
    const ratio = h.correct / h.total;
    const emoji = ratio === 1 ? '🏆' : ratio >= 0.8 ? '🎉' : ratio >= 0.5 ? '😊' : '💪';
    const timeStr = new Date(h.date).toLocaleString('ja-JP', { hour: '2-digit', minute: '2-digit' });
    const secStr = typeof h.seconds === 'number' ? `<div class="record-time">${h.seconds}秒</div>` : '';
    const monster = MONSTERS[h.key];
    const grade = gradeOfMode(h.key);
    const gradeText = !historyModeKey && grade ? `${GRADE_STATUS_LABELS[grade]}　` : '';
    return `
      <div class="record-row">
        <div class="record-open" role="button" tabindex="0" data-detail-id="${h.id}" aria-label="このきろくのくわしいないようをみる">
          <div class="record-info">
            <div class="record-mode">${emoji} ${modeLabel(h.key)}</div>
            <div class="record-date">${gradeText}${timeStr}${monster ? `　${monster.face} ${monster.name}` : ''}</div>
          </div>
          <div class="record-score-wrap">
            <div class="record-score">${h.correct}/${h.total}</div>
            ${secStr}
            <div class="record-bar"><div class="record-bar-fill" style="width:${ratio * 100}%"></div></div>
          </div>
          <span class="record-chevron" aria-hidden="true">›</span>
        </div>
        <button class="record-delete-btn" data-id="${h.id}" aria-label="このきろくをけす">🗑</button>
      </div>
    `;
  }

  // ---------- くわしい きろく（きろくの行を タップすると ひらく） ----------
  // 1問ずつの「どんな問題が 出て・何秒で こたえたか」を ならべる。
  // 明細は タップした ときに クラウドから 1件だけ 読む（起動を おそく しないため）。
  let recordDetailId = null; // いま ひらいている きろくの id（おそく とどいた 返事を すてるのに つかう）

  function openRecordDetail(id) {
    const h = loadHistory().find(x => x.id === id);
    if (!h) return;
    recordDetailId = id;
    el.recordDetailTitle.textContent = `📝 ${modeLabel(h.key)}の　きろく`;
    el.recordDetailSummary.innerHTML = recordDetailSummaryHtml(h);
    el.recordDetailList.innerHTML = '<p class="record-detail-note">よみこみちゅう…</p>';
    showScreen(el.recordDetailScreen);
    window.scrollTo(0, 0);
    fetchRoundDetails(id).then(items => {
      if (recordDetailId !== id) return; // そのあいだに べつの きろくを ひらいていたら すてる
      el.recordDetailList.innerHTML = recordDetailListHtml(items);
    });
  }

  function recordDetailSummaryHtml(h) {
    const d = new Date(h.date);
    const WEEK = ['にち', 'げつ', 'か', 'すい', 'もく', 'きん', 'ど'];
    const dateStr = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日（${WEEK[d.getDay()]}）`
      + ` ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const monster = MONSTERS[h.key];
    const totalSec = typeof h.seconds === 'number'
      ? `<div class="record-detail-stat"><span>ぜんぶで</span><strong>${h.seconds}秒</strong></div>` : '';
    const avgSec = typeof h.seconds === 'number' && h.total > 0
      ? `<div class="record-detail-stat"><span>1もん へいきん</span><strong>${(Math.round(h.seconds / h.total * 10) / 10)}秒</strong></div>` : '';
    return `
      <div class="record-detail-card">
        <div class="record-detail-date">${dateStr}${monster ? `　${monster.face} ${monster.name}` : ''}</div>
        <div class="record-detail-stats">
          <div class="record-detail-stat"><span>せいかい</span><strong>${h.correct}/${h.total}もん</strong></div>
          ${totalSec}
          ${avgSec}
        </div>
      </div>
    `;
  }

  function recordDetailListHtml(items) {
    if (!items || items.length === 0) {
      return `<p class="record-detail-note">この きろくには くわしい ないようが ないよ。<br>`
        + `（くわしい きろくは、あたらしく あそんだぶんから 見られるよ）</p>`;
    }
    // いちばん はやかった／おそかった 1問に めじるしを つける（どれも おなじ 秒数なら 付けない）
    const secs = items.map(it => (typeof it.s === 'number' ? it.s : null)).filter(v => v !== null);
    const minSec = secs.length >= 3 ? Math.min(...secs) : null;
    const maxSec = secs.length >= 3 ? Math.max(...secs) : null;
    const marksDiffer = minSec !== null && maxSec !== null && minSec !== maxSec;
    let fastestDone = false;
    let slowestDone = false;

    const rows = items.map((it, i) => {
      // ⚡🐢 は それぞれ 1つだけ（おなじ 秒数が ならんだ ときは さいしょの 1問に つける）
      let mark = '';
      if (marksDiffer && !fastestDone && it.s === minSec) { mark = '⚡'; fastestDone = true; }
      else if (marksDiffer && !slowestDone && it.s === maxSec) { mark = '🐢'; slowestDone = true; }
      const secStr = typeof it.s === 'number' ? `${it.s}秒` : '';
      const wrongLine = it.ok ? '' : `
        <div class="qd-wrong">こたえたのは ${lessonEsc(it.c)}　→　せいかいは <strong>${lessonEsc(it.a)}</strong></div>`;
      return `
        <div class="qd-row ${it.ok ? 'ok' : 'ng'}">
          <span class="qd-no">${i + 1}</span>
          <div class="qd-main">
            <div class="qd-q">${lessonEsc(it.q)}</div>
            ${wrongLine}
          </div>
          <div class="qd-right">
            <span class="qd-mark">${it.ok ? '⭕' : '❌'}</span>
            <span class="qd-sec">${secStr}${mark}</span>
          </div>
        </div>
      `;
    }).join('');

    const okCount = items.filter(it => it.ok).length;
    return `<p class="record-detail-note sub">ぜんぶで ${items.length}もん／せいかい ${okCount}もん</p>` + rows;
  }

  // ============================================================
  // パラメータ（六角形の「ちから」）
  // ------------------------------------------------------------
  // 既存の「ステータス」（Lv.1〜10・まちがい1問までの回のタイムで決まる）とは別のしくみ。
  // こちらは1問とくたびに必ずポイントがたまり、値はぜったいに下がらない
  // （下がると へこんで やる気をなくしてしまうため）。
  // 軸は6つ＝六角形。学年ごとに「どの軸にどのモードが入るか」を変えられる。
  // ============================================================
  const PARAM_AXIS_ORDER = ['keisan', 'bunsho', 'tokei', 'okane', 'kanji', 'kotoba'];
  // 4〜6年では「とけい」「おかね」は 単ど くの たんげんとしては 出ないので、
  // その2つの 軸を その学年で 大じな たんげんに よみかえて つかう。
  // （軸そのものを ふやすと 六角形が 六角形で なく なるため）
  // 1・2年は「とけい」の 軸に かたち・ながさ・かさも 入るので「はかる」と よぶ（長い 名まえは 図から はみ出す）。
  const PARAM_AXIS_LABELS_BY_GRADE = {
    1: { tokei: 'はかる' },
    2: { tokei: 'はかる' },
    3: { tokei: 'ずけい', okane: 'データ' },
    4: { tokei: 'ずけい', okane: 'データ' },
    5: { tokei: 'ずけい', okane: 'データ' },
    6: { tokei: 'ずけい', okane: 'データ' },
  };
  function paramAxisLabel(grade, axis) {
    const byGrade = PARAM_AXIS_LABELS_BY_GRADE[grade] || {};
    return byGrade[axis] || PARAM_AXIS_LABELS[axis];
  }
  const PARAM_AXIS_LABELS = {
    keisan: 'けいさん',
    bunsho: 'ぶんしょう',
    tokei: 'とけい',
    okane: 'おかね',
    kanji: 'かんじ',
    kotoba: 'ことば',
  };
  // 学年ごとの軸の中身。まだ問題を作っていない軸は空配列にしておく（画面では「じゅんびちゅう」と出る）。
  // 2年生のモードを作ったら、ここにモードキーを足すだけでパラメータに入る。
  const PARAM_AXIS_MODES = {
    1: {
      keisan: ['add10', 'add20', 'addStep1', 'addStep2', 'sub10', 'sub20'],
      bunsho: ['word10', 'word20', 'dokkai1'],
      tokei: ['clock1', 'clock2', 'clock3'],
      okane: ['coin1'],
      kanji: ['kanji1', 'kanjiWord1'],
      kotoba: ['kotoba1'],
    },
    2: {
      keisan: ['kukuY2', 'kuku2', 'kukuB2', 'hissan1', 'hissan2'],
      bunsho: ['dokkai2'],
      tokei: ['clock4', 'clock5', 'clock6'],
      okane: ['coin2'],
      kanji: ['kanji2', 'kanjiWord2'],
      kotoba: ['kotoba2'],
    },
    3: {
      keisan: [], bunsho: [], tokei: [], okane: [], kanji: ['kanji3', 'kanjiWord3'], kotoba: [],
    },
    4: { keisan: [], bunsho: [], tokei: [], okane: [], kanji: [], kotoba: [] },
    5: { keisan: [], bunsho: [], tokei: [], okane: [], kanji: [], kotoba: [] },
    6: { keisan: [], bunsho: [], tokei: [], okane: [], kanji: [], kotoba: [] },
  };
  // ============================================================
  // まとめて 登録する クエスト（4〜6年 ぜんぶと、1〜3年に あとから 足した ぶん）
  // ------------------------------------------------------------
  // 1〜3年の はじめからの モードは 上の 表（MODE_LABELS・QUEST_INFO・MODE_KIND …）に
  // 直せつ 書いて あるが、4〜6年は モードが 18こ あり、
  // 10ちかい 表に 手で 書きうつすと かならず 書きもれが 出る。
  // そこで ここに 1か所 まとめて 書いて、下の ループで 各表に 流しこむ。
  //
  // 出しかたは ぜんぶ「4たくクイズ」（kind: 'kotoba'）で そろえて ある。
  // もんだいは js/quiz-data-g1.js 〜 g6.js に 書く（かたちは kotoba-data.js と 同じ）。
  //
  //   key    … モードのID（もんだいデータの キーとも そろえる）
  //   grade  … 学年
  //   axis   … 六角形の どの 軸に ポイントを 入れるか
  //   label  … どの画面でも つかう みじかい 名まえ
  //   sub    … クエストカードの 小さい字（中みの せつめい）
  //   sec    … 1問あたりの 目安の 秒数（これより 速いと ボーナス）
  // ここから下は 省いても よい
  //   pace   … レベルアップの 秒数を KOTOBA_LEVEL_SECONDS の 何倍に するか
  //   area   … 'figure'＝図つき、'text'＝文だけ。問題の らんの 高さを そろえて、
  //            せんたくしボタンの いちが 問題ごとに 動かないように する
  //   enemy  … [スプライト名, 絵文字, てきの 名まえ]
  //   extra  … 学年の レベル（平均）を 下げない モード（あとから 足した ぶん。equipmentInfo を 見ること）
  // ============================================================
  const UPPER_QUESTS = [
    // ---------- 1〜3年（まなびのもりに あって、もんだいが なかった たんげん） ----------
    { key: 'num1', grade: 1, axis: 'keisan', genre: 'math', icon: '🔢', sprite: 'abacus',
      color: '#29B6F6', sec: 7, pace: 0.8, area: 'figure', enemy: ['slime', '👾', 'かぞえスライム'], extra: true,
      label: 'かず１', sub: 'いくつと　いくつ・100までの　かず' },
    { key: 'shape1', grade: 1, axis: 'tokei', genre: 'math', icon: '🔺', sprite: 'cube',
      color: '#66BB6A', sec: 7, pace: 0.8, area: 'figure', enemy: ['golem', '🧱', 'つみきゴーレム'], extra: true,
      label: 'かたち１', sub: 'まる・さんかく・しかく' },
    { key: 'length1', grade: 1, axis: 'tokei', genre: 'math', icon: '📏', sprite: 'ruler',
      color: '#26A69A', sec: 8, pace: 0.9, area: 'figure', enemy: ['golem', '🧱', 'のっぽゴーレム'], extra: true,
      label: 'ながさくらべ', sub: 'ながさ・かさ・ひろさ' },
    { key: 'write1', grade: 1, axis: 'kotoba', genre: 'kokugo', icon: '✏️', sprite: 'pencil',
      color: '#F06292', sec: 9, pace: 0.9, area: 'text', enemy: ['frog', '🐸', 'かきかたガエル'], extra: true,
      label: 'かきかた', sub: 'っ・ゃゅょ・のばす　おん・は　へ　を' },
    { key: 'num2', grade: 2, axis: 'keisan', genre: 'math', icon: '🔢', sprite: 'abacus',
      color: '#1E88E5', sec: 9, pace: 0.9, area: 'figure', enemy: ['slimeking', '👾', 'ひゃくスライム'], extra: true,
      label: 'かず２', sub: '1000までの　かず' },
    { key: 'frac2', grade: 2, axis: 'keisan', genre: 'math', icon: '🍰', sprite: 'cake',
      color: '#EF5350', sec: 9, pace: 0.9, area: 'figure', enemy: ['octopus', '🐙', 'はんぶんダコ'], extra: true,
      label: 'ぶんすう１', sub: '2分の1・4分の1' },
    { key: 'unit2', grade: 2, axis: 'tokei', genre: 'math', icon: '📏', sprite: 'ruler',
      color: '#00ACC1', sec: 11, pace: 1.1, area: 'figure', enemy: ['golem', '🧱', 'めもりゴーレム・弟'], extra: true,
      label: 'たんい１', sub: 'ながさ（cm・mm）' },
    { key: 'kasa2', grade: 2, axis: 'tokei', genre: 'math', icon: '🥛',
      color: '#039BE5', sec: 11, pace: 1.1, area: 'figure', enemy: ['golem', '🧱', 'ますますゴーレム'], extra: true,
      label: 'かさ１', sub: 'L・dL（リットル・デシリットル）' },
    { key: 'kasaMl2', grade: 2, axis: 'tokei', genre: 'math', icon: '💧',
      color: '#5C6BC0', sec: 11, pace: 1.1, area: 'figure', enemy: ['slime', '👾', 'しずくスライム'], extra: true,
      label: 'かさ２', sub: 'mL（ミリリットル）' },
    { key: 'shape2', grade: 2, axis: 'tokei', genre: 'math', icon: '📐', sprite: 'triangle_ruler',
      color: '#43A047', sec: 9, pace: 0.9, area: 'figure', enemy: ['golem', '🧱', 'ちょっかくゴーレム'], extra: true,
      label: 'かたち２', sub: '三角形・四角形・直角' },
    { key: 'div3a', grade: 3, axis: 'keisan', genre: 'math', icon: '➗', sprite: 'divide',
      color: '#42A5F5', sec: 6, pace: 0.8, area: 'text', enemy: ['octopus', '🐙', 'わけわけダコ'],
      label: 'わりざん２', sub: '九九で　とける　わり算' },
    { key: 'div3b', grade: 3, axis: 'keisan', genre: 'math', icon: '➗', sprite: 'divide',
      color: '#1E88E5', sec: 12, pace: 1.2, area: 'text', enemy: ['octopus', '🐙', 'あまりダコ'],
      label: 'わりざん３', sub: 'あまりの　ある　わり算' },
    { key: 'hissan3', grade: 3, axis: 'keisan', genre: 'math', icon: '🧮', sprite: 'calculator',
      color: '#3949AB', sec: 15, pace: 1.4, area: 'figure', enemy: ['ogre', '🧌', 'くりあがりオーガ'],
      label: 'ひっ算４', sub: '3けたの　たし算' },
    { key: 'hissan4', grade: 3, axis: 'keisan', genre: 'math', icon: '🧮', sprite: 'calculator',
      color: '#FB8C00', sec: 17, pace: 1.6, area: 'figure', enemy: ['ogre', '🧌', 'ゼロまたぎオーガ'],
      label: 'ひっ算５', sub: '3けたの　ひき算' },
    { key: 'hissan5', grade: 3, axis: 'keisan', genre: 'math', icon: '🧮', sprite: 'calculator',
      color: '#8E24AA', sec: 15, pace: 1.4, area: 'figure', enemy: ['ogre', '🧌', 'かけざんオーガ'],
      label: 'ひっ算６', sub: '2けた・3けた　×　1けた' },
    { key: 'dec3', grade: 3, axis: 'keisan', genre: 'math', icon: '🔟', sprite: 'abacus',
      color: '#00897B', sec: 10, pace: 1, area: 'figure', enemy: ['slime', '👾', 'てんてんスライム'],
      label: 'しょうすう２', sub: '0.1の　いくつぶん・たし算ひき算' },
    { key: 'frac3', grade: 3, axis: 'keisan', genre: 'math', icon: '🍰', sprite: 'cake',
      color: '#E53935', sec: 9, pace: 0.9, area: 'figure', enemy: ['octopus', '🐙', 'ぶんすうダコ'],
      label: 'ぶんすう３', sub: '分母・分子・たし算ひき算' },
    { key: 'unit3', grade: 3, axis: 'tokei', genre: 'math', icon: '⚖️', sprite: 'scale',
      color: '#6D4C41', sec: 12, pace: 1.2, area: 'figure', enemy: ['golem', '🧱', 'ずっしりゴーレム'],
      label: 'たんい３', sub: '重さ・時間と　秒' },
    { key: 'shape3', grade: 3, axis: 'tokei', genre: 'math', icon: '⭕', sprite: 'compass',
      color: '#26A69A', sec: 9, pace: 0.9, area: 'figure', enemy: ['golem', '🧱', 'まんまるゴーレム'],
      label: 'かたち４', sub: '円と　球・半径と　直径' },
    { key: 'shiki3', grade: 3, axis: 'bunsho', genre: 'math', icon: '📝', sprite: 'notebook',
      color: '#AB47BC', sec: 12, pace: 1.2, area: 'text', enemy: ['ghost', '👻', 'しかくゴースト'],
      label: '□の　しき２', sub: 'わからない　数を　もとめる' },
    { key: 'data3', grade: 3, axis: 'okane', genre: 'math', icon: '📊', sprite: 'chart',
      color: '#FFA726', sec: 11, pace: 1.1, area: 'figure', enemy: ['pig', '🐷', 'グラフぶた'],
      label: 'データ２', sub: '表と　ぼうグラフ' },
    { key: 'kotoba3', grade: 3, axis: 'kotoba', genre: 'kokugo', icon: '💬', sprite: 'chat',
      color: '#EC407A', sec: 12, pace: 1.2, area: 'text', enemy: ['frog', '🐸', 'ことばガエル・兄'],
      label: 'ことば４', sub: 'しゅうしょくご・こそあどことば' },
    { key: 'kotobaB3', grade: 3, axis: 'kotoba', genre: 'kokugo', icon: '📖', sprite: 'bookshelf',
      color: '#C2185B', sec: 11, pace: 1.1, area: 'text', enemy: ['fox', '🦊', 'ことわざギツネ'],
      label: 'ことば５', sub: 'かんようく・ことわざ・じてん' },
    { key: 'romajiq3', grade: 3, axis: 'kotoba', genre: 'kokugo', icon: '🔤', sprite: 'notebook',
      color: '#7E57C2', sec: 9, pace: 0.9, area: 'text', enemy: ['frog', '🐸', 'ローマガエル'],
      label: 'ローマ字２', sub: '読みかたと　書きかた' },
    { key: 'bushu3', grade: 3, axis: 'kanji', genre: 'kokugo', icon: '🈴', sprite: 'book',
      color: '#5D4037', sec: 9, pace: 0.9, area: 'figure', enemy: ['dragon', '🐲', 'へんつくりりゅう'],
      label: 'へんと　つくり２', sub: '漢字の　組み立て' },

    // ---------- 4年 ----------
    { key: 'keisan4', grade: 4, axis: 'keisan', genre: 'math', icon: '🔢', sprite: 'abacus',
      color: '#42A5F5', sec: 14, area: 'figure', label: 'けいさん２',
      sub: '大きな数・がい数・わり算' },
    { key: 'zukei4', grade: 4, axis: 'tokei', genre: 'math', icon: '📐', sprite: 'triangle_ruler',
      color: '#26A69A', sec: 16, label: 'ずけい２',
      sub: '角度・すいちょく・面積' },
    { key: 'bunsho4', grade: 4, axis: 'bunsho', genre: 'math', icon: '📝', sprite: 'pencil',
      color: '#AB47BC', sec: 22, label: 'ぶんしょう２',
      sub: '4年の　たんげん' },
    { key: 'data4', grade: 4, axis: 'okane', genre: 'math', icon: '📈', sprite: 'chart',
      color: '#FFA726', sec: 18, label: 'データ２',
      sub: '折れ線グラフ・表' },
    { key: 'kanjiq4', grade: 4, axis: 'kanji', genre: 'kokugo', icon: '📘', sprite: 'book',
      color: '#795548', sec: 12, label: 'ちしき２',
      sub: '同じ読みの　漢字・部首' },
    { key: 'kotoba4', grade: 4, axis: 'kotoba', genre: 'kokugo', icon: '📗', sprite: 'book',
      color: '#66BB6A', sec: 14, label: 'ことば２',
      sub: 'つなぎことば・慣用句・敬語' },

    // ---------- 5年 ----------
    { key: 'keisan5', grade: 5, axis: 'keisan', genre: 'math', icon: '🔢', sprite: 'abacus',
      color: '#1E88E5', sec: 16, area: 'figure', label: 'けいさん２',
      sub: '倍数約数・小数・分数' },
    { key: 'zukei5', grade: 5, axis: 'tokei', genre: 'math', icon: '📐', sprite: 'triangle_ruler',
      color: '#00897B', sec: 18, label: 'ずけい２',
      sub: '面積・体積・円周' },
    { key: 'wariai5', grade: 5, axis: 'bunsho', genre: 'math', icon: '💯', sprite: 'chart',
      color: '#8E24AA', sec: 22, label: 'わりあい２',
      sub: '速さ・単位量・百分率' },
    { key: 'data5', grade: 5, axis: 'okane', genre: 'math', icon: '🥧', sprite: 'chart',
      color: '#FB8C00', sec: 18, label: 'データ２',
      sub: '平均・帯グラフ・円グラフ' },
    { key: 'kanjiq5', grade: 5, axis: 'kanji', genre: 'kokugo', icon: '📘', sprite: 'book',
      color: '#6D4C41', sec: 12, label: 'ちしき２',
      sub: '和語漢語外来語・複合語' },
    { key: 'kotoba5', grade: 5, axis: 'kotoba', genre: 'kokugo', icon: '🙇', sprite: 'book',
      color: '#43A047', sec: 14, label: 'ことば２',
      sub: '敬語・文の組み立て' },

    // ---------- 6年 ----------
    { key: 'keisan6', grade: 6, axis: 'keisan', genre: 'math', icon: '🔢', sprite: 'abacus',
      color: '#1565C0', sec: 16, area: 'figure', label: 'けいさん２',
      sub: '分数のかけわり・比・文字と式' },
    { key: 'zukei6', grade: 6, axis: 'tokei', genre: 'math', icon: '🦋', sprite: 'triangle_ruler',
      color: '#00695C', sec: 18, label: 'ずけい２',
      sub: '対称・円の面積・体積' },
    { key: 'hirei6', grade: 6, axis: 'bunsho', genre: 'math', icon: '📈', sprite: 'chart',
      color: '#6A1B9A', sec: 22, label: 'ひれい２',
      sub: '比例・反比例・拡大図' },
    { key: 'data6', grade: 6, axis: 'okane', genre: 'math', icon: '🎲', sprite: 'dice',
      color: '#EF6C00', sec: 20, label: 'データ２',
      sub: '場合の数・代表値' },
    { key: 'kanjiq6', grade: 6, axis: 'kanji', genre: 'kokugo', icon: '🈴', sprite: 'book',
      color: '#5D4037', sec: 12, label: 'ちしき２',
      sub: '熟語の成り立ち・打ち消し' },
    { key: 'kotoba6', grade: 6, axis: 'kotoba', genre: 'kokugo', icon: '📜', sprite: 'scroll',
      color: '#2E7D32', sec: 16, label: 'ことば２',
      sub: '古文・漢文・敬語' },

    // ---------- 1字ずつ 出す かんじ（1〜3年と 同じ しくみ。ならった 字だけから 出る） ----------
    { key: 'kanji4', grade: 4, axis: 'kanji', genre: 'kokugo', icon: '📘', sprite: 'book',
      color: '#8D6E63', sec: 7, label: 'かんじ', kind: 'kanji',
      sub: '4年生の　漢字（202字）' },
    { key: 'kanji5', grade: 5, axis: 'kanji', genre: 'kokugo', icon: '📘', sprite: 'notebook',
      color: '#795548', sec: 7, label: 'かんじ', kind: 'kanji',
      sub: '5年生の　漢字（193字）' },
    { key: 'kanji6', grade: 6, axis: 'kanji', genre: 'kokugo', icon: '📘', sprite: 'open_textbook',
      color: '#6D4C41', sec: 7, label: 'かんじ', kind: 'kanji',
      sub: '6年生の　漢字（191字）' },

    // ---------- じゅくご（よみ⇔かんじを 4たくで えらぶ。1〜3年と 同じ しくみ） ----------
    { key: 'kanjiWord4', grade: 4, axis: 'kanji', genre: 'kokugo', icon: '📖', sprite: 'bookshelf',
      color: '#A1887F', sec: 9, label: 'じゅくご', kind: 'kanjiWord',
      sub: 'よみと　かんじ（4年）' },
    { key: 'kanjiWord5', grade: 5, axis: 'kanji', genre: 'kokugo', icon: '📖', sprite: 'bookshelf',
      color: '#8D6E63', sec: 9, label: 'じゅくご', kind: 'kanjiWord',
      sub: 'よみと　かんじ（5年）' },
    { key: 'kanjiWord6', grade: 6, axis: 'kanji', genre: 'kokugo', icon: '📖', sprite: 'bookshelf',
      color: '#795548', sec: 9, label: 'じゅくご', kind: 'kanjiWord',
      sub: 'よみと　かんじ（6年）' },
  ];

  // ---------- 3〜6年の「１」（学びながら とく、いちばん やさしい モード） ----------
  // もんだいは js/quiz-data-study.js。[キー, どの モードの 前に 入れるか, なまえ, 中み]
  // いろ・え・ジャンルは 後ろの モードと 同じ。レベルは タイムでは なく、やりとげた 回数で 上がる。
  const STUDY_QUESTS = [
    ['divA3', 'div3a', 'わりざん１', '同じ　数ずつ　分けて　みよう'],
    ['hissanA3', 'hissan3', 'ひっ算３', '3けたの　ひっ算を　1けたずつ'],
    ['decA3', 'dec3', 'しょうすう１', '0.1って　なに？'],
    ['fracA3', 'frac3', 'ぶんすう２', '分数を　図で　見よう'],
    ['unitA3', 'unit3', 'たんい２', 'はかりと　びょうの　はじめ'],
    ['shapeA3', 'shape3', 'かたち３', '円の　名前を　おぼえよう'],
    ['shikiA3', 'shiki3', '□の　しき１', '□は　いくつかな'],
    ['dataA3', 'data3', 'データ１', 'ぼうグラフを　読もう'],
    ['kotobaA3', 'kotoba3', 'ことば３', 'これ・それ・あれ・どれ'],
    ['romajiA3', 'romajiq3', 'ローマ字１', 'a・i・u・e・o から'],
    ['bushuA3', 'bushu3', 'へんと　つくり１', '漢字の　左と　右'],
    ['keisanA4', 'keisan4', 'けいさん１', '大きな数・わり算の　はじめ'],
    ['zukeiA4', 'zukei4', 'ずけい１', '角・平行・広さの　はじめ'],
    ['bunshoA4', 'bunsho4', 'ぶんしょう１', 'しきの　作りかた'],
    ['dataA4', 'data4', 'データ１', '折れ線グラフを　読もう'],
    ['kanjiqA4', 'kanjiq4', 'ちしき１', '同じ読みの　漢字の　はじめ'],
    ['kotobaA4', 'kotoba4', 'ことば１', 'だから・しかし・です・ます'],
    ['keisanA5', 'keisan5', 'けいさん１', '偶数・倍数・分数の　はじめ'],
    ['zukeiA5', 'zukei5', 'ずけい１', '三角形の面積・体積の　はじめ'],
    ['wariaiA5', 'wariai5', 'わりあい１', '速さと　%の　はじめ'],
    ['dataA5', 'data5', 'データ１', '平均と　円グラフの　はじめ'],
    ['kanjiqA5', 'kanjiq5', 'ちしき１', 'ことばの　なかま分け'],
    ['kotobaA5', 'kotoba5', 'ことば１', '敬語と　主語・述語の　はじめ'],
    ['keisanA6', 'keisan6', 'けいさん１', '分数の計算・比・x の　はじめ'],
    ['zukeiA6', 'zukei6', 'ずけい１', '対称・円の面積の　はじめ'],
    ['hireiA6', 'hirei6', 'ひれい１', '2ばいに　すると　どう　なる？'],
    ['dataA6', 'data6', 'データ１', 'ならべかたと　まん中の　数'],
    ['kanjiqA6', 'kanjiq6', 'ちしき１', '熟語の　はじめ'],
    ['kotobaA6', 'kotoba6', 'ことば１', 'むかしの　ことばの　はじめ'],
  ];
  STUDY_QUESTS.forEach(([key, before, label, sub]) => {
    const at = UPPER_QUESTS.findIndex(q => q.key === before);
    UPPER_QUESTS.splice(at, 0, Object.assign({}, UPPER_QUESTS[at], { key, label, sub, area: 'figure', extra: true, kind: undefined }));
    STUDY_MODE_KEYS.add(key);
    STATUS_LEVEL_STRATEGY[key] = 'rounds';
    DAILY_NEXT_AFTER[before] = key; // 日課では「１」を 先に 出す
  });

  const QUIZ_AREA = {};                // モードキー → 'figure' / 'text'
  const EXTRA_MODE_KEYS = new Set(['kukuY2', 'kukuB2']); // 学年の レベルを 下げない モード（あとから 足した ぶん）

  // 上の 定義を、1〜3年と 同じ 表に 流しこむ。
  // ここで 流しこんで おけば、画面がわは 1〜3年の モードと まったく 同じに あつかえる。
  UPPER_QUESTS.forEach(q => {
    MODE_LABELS[q.key] = q.label;
    MODE_COLORS[q.key] = q.color;
    MODE_KIND[q.key] = q.kind || 'kotoba';   // とくに 書かなければ 4たくクイズ
    MODE_GENRE[q.key] = q.genre;
    QUEST_SPRITES[q.key] = q.sprite;
    QUEST_INFO[q.key] = { icon: q.icon, sub: q.sub };
    (GRADE_STATUS_KEYS[q.grade] = GRADE_STATUS_KEYS[q.grade] || []).push(q.key);
    const axes = (PARAM_AXIS_MODES[q.grade] = PARAM_AXIS_MODES[q.grade] || {});
    (axes[q.axis] = axes[q.axis] || []).push(q.key);
    if (q.pace) LEVEL_SECONDS_BY_KEY[q.key] = KOTOBA_LEVEL_SECONDS.map(sec => Math.round(sec * q.pace));
    if (q.enemy) {
      MONSTER_SPRITES[q.key] = q.enemy[0];
      MONSTERS[q.key] = { face: q.enemy[1], name: q.enemy[2] };
    }
    if (q.area) {
      QUIZ_AREA[q.key] = q.area;
      WEIGHTED_MODE_KEYS.add(q.key);
    }
    if (q.extra) EXTRA_MODE_KEYS.add(q.key);
  });

  // モードキー → { grade, axis }（どの学年のどの軸にポイントを入れるか）
  const PARAM_MODE_INDEX = (() => {
    const index = {};
    Object.keys(PARAM_AXIS_MODES).forEach(gradeStr => {
      const grade = Number(gradeStr);
      PARAM_AXIS_ORDER.forEach(axis => {
        (PARAM_AXIS_MODES[grade][axis] || []).forEach(key => { index[key] = { grade, axis }; });
      });
    });
    return index;
  })();

  // 1ラウンド満点でもらえるポイント。モードごとに問題数がちがうので、
  // 「満点ならどのモードでも同じ点」にそろえて、どの軸も同じペースで伸びるようにする。
  const PARAM_ROUND_FULL_POINTS = 300;
  const PARAM_PERFECT_BONUS = 1.2;      // 満点ならラウンド合計を1.2倍
  const PARAM_DAILY_FULL_ROUNDS = 3;    // 同じ軸は1日3ラウンドまで満額
  const PARAM_DAILY_REDUCED_RATE = 0.3; // それ以降は30%（一気にカンストするのをふせぐ）
  const PARAM_MAX_LEVEL = 20;
  const PARAM_LEVEL_STEP = 300;         // つぎのレベルまでの必要累計 ＝ 300 ×（Lv−1）²
  // 1問あたりの目安時間（秒）。これより速いとボーナス、おそいと少なめになる。
  const PARAM_TARGET_SECONDS = {
    add10: 4, add20: 4, sub10: 4, sub20: 4,
    addStep1: 5, addStep2: 7,
    word10: 15, word20: 15,
    clock1: 8, clock2: 8, clock3: 20,
    coin1: 20, coin2: 40,
    kanji1: 6, kanji2: 6, kanji3: 6,
    kotoba1: 8, kotoba2: 8,
    kuku2: 4, kukuB2: 6,
    hissan1: 8, hissan2: 8,
    clock4: 10, clock5: 13, clock6: 16,
    kanjiWord1: 8, kanjiWord2: 8, kanjiWord3: 8,
    dokkai1: 30, dokkai2: 45,
  };
  // 4〜6年ぶんは UPPER_QUESTS から 足す（この表の 定義より 前では まだ 書けないため）
  UPPER_QUESTS.forEach(q => { PARAM_TARGET_SECONDS[q.key] = q.sec; });

  const PARAM_RANKS = [
    { min: 100, label: 'SS' },
    { min: 90, label: 'S' },
    { min: 70, label: 'A' },
    { min: 50, label: 'B' },
    { min: 30, label: 'C' },
    { min: 15, label: 'D' },
    { min: 0, label: 'E' },
  ];

  function paramRank(value) {
    return (PARAM_RANKS.find(r => value >= r.min) || PARAM_RANKS[PARAM_RANKS.length - 1]).label;
  }

  // 累計ポイント → レベル・ランク・六角形の長さ（0〜100）
  function paramInfo(points) {
    const p = Math.max(0, points);
    const level = Math.min(PARAM_MAX_LEVEL, Math.floor(Math.sqrt(p / PARAM_LEVEL_STEP)) + 1);
    const curNeed = PARAM_LEVEL_STEP * Math.pow(level - 1, 2);
    const nextNeed = level >= PARAM_MAX_LEVEL ? null : PARAM_LEVEL_STEP * Math.pow(level, 2);
    const progress = nextNeed === null ? 1 : (p - curNeed) / (nextNeed - curNeed);
    // 1問といただけでも形が少し変わるように、レベルのとちゅうも連続した長さにする。
    // 切りすて（floor）にしてあるのは、100（＝さいこうランクSS）が
    // ほんとうに Lv.20 になったときだけ出るようにするため。
    const value = Math.min(100, Math.floor(((level - 1 + (nextNeed === null ? 0 : progress)) / (PARAM_MAX_LEVEL - 1)) * 100));
    return { points: Math.round(p), level, nextNeed, progress: Math.max(0, Math.min(1, progress)), value, rank: paramRank(value) };
  }

  function paramSpeedFactor(key, seconds) {
    const target = PARAM_TARGET_SECONDS[key] || 8;
    if (seconds <= target * 0.5) return 1.3;
    if (seconds <= target) return 1.1;
    if (seconds <= target * 2) return 1.0;
    return 0.8;
  }

  // ---------- パラメータの合計（tokkun_param_ledgerの行をたし算するだけ） ----------
  function paramPointsOf(grade, axis) {
    return cache.params
      .filter(r => r.grade === grade && r.axis === axis)
      .reduce((sum, r) => sum + r.points, 0);
  }

  // 軸の内訳（モードごとのポイントと回数）。多い順にならべる。
  function paramBreakdownOf(grade, axis) {
    const modes = (PARAM_AXIS_MODES[grade] || {})[axis] || [];
    return modes.map(key => {
      const rows = cache.params.filter(r => r.grade === grade && r.axis === axis && r.mode_key === key);
      return {
        key,
        points: rows.reduce((sum, r) => sum + r.points, 0),
        rounds: rows.length,
      };
    }).sort((a, b) => b.points - a.points);
  }

  function countParamRoundsToday(grade, axis) {
    const todayKey = dailyEffectiveDateKey(new Date());
    return cache.params.filter(r =>
      r.grade === grade && r.axis === axis && dailyEffectiveDateKey(new Date(r.created_at)) === todayKey
    ).length;
  }

  // 1問せいかいするたびに、その問題ぶんのポイントをためる（保存はラウンド終了時にまとめて1行）。
  // key は その問題の もとの モードキー（復習でも __srcKey を わたすので、ちゃんと そのモードの軸に たまる）。
  function addParamPointsForCorrect(key) {
    if (!PARAM_MODE_INDEX[key]) return;
    const seconds = Math.max(0, (Date.now() - state.questionStartTime) / 1000);
    const base = PARAM_ROUND_FULL_POINTS / Math.max(1, state.total);
    state.paramPoints[key] = (state.paramPoints[key] || 0) + base * paramSpeedFactor(key, seconds);
  }

  // ラウンド終了時に、たまったポイントを保存する。
  // 合計を1行で持つと2台で遊んだとき片方の加算が消えるので、おかねの台帳と同じく1ラウンド＝1行でためる。
  // roundId には、その回のきろく（tokkun_history）と おなじ id をわたす。
  // そうしておくと、あとで きろくを1件けしたときに、この行もいっしょにけせる。
  function awardRoundParams(key, rawPoints, isPerfect, roundId) {
    const info = PARAM_MODE_INDEX[key];
    if (!info) return null;
    const cappedToday = countParamRoundsToday(info.grade, info.axis) >= PARAM_DAILY_FULL_ROUNDS;
    let points = rawPoints * (isPerfect ? PARAM_PERFECT_BONUS : 1);
    if (cappedToday) points *= PARAM_DAILY_REDUCED_RATE;
    points = Math.round(points);
    if (points <= 0) return null;

    const before = paramPointsOf(info.grade, info.axis);
    const row = {
      id: roundId || makeId(), grade: info.grade, axis: info.axis, mode_key: key,
      points, created_at: new Date().toISOString(),
    };
    cache.params.push(row);
    cloudUpsert('tokkun_param_ledger', row, 'パラメータ');
    return { grade: info.grade, axis: info.axis, gained: points, before, after: before + points, capped: cappedToday };
  }

  // ---------- 六角形のえがきかた ----------
  // labelRatio は「軸の名前を、六角形の何倍の長さのところに置くか」。
  // 大きくしすぎると、いちばん上と下のラベルが枠からはみ出てタップしづらくなる。
  // よこ幅（w）は、左右の軸の名前（「ぶんしょう」など）が切れないぶんだけ六角形より広くとってある。
  const PARAM_HEX = { w: 380, h: 296, cx: 190, cy: 146, r: 92, labelRatio: 1.32 };

  function paramHexPoint(index, ratio) {
    const angle = (-90 + index * 60) * Math.PI / 180;
    const r = PARAM_HEX.r * ratio;
    return { x: PARAM_HEX.cx + r * Math.cos(angle), y: PARAM_HEX.cy + r * Math.sin(angle) };
  }

  function paramHexPolygon(values) {
    return values.map((v, i) => {
      const p = paramHexPoint(i, Math.max(0.04, v / 100));
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');
  }

  // grade の6軸ぶんの表示用データ（ポイント・ランク・長さ）をつくる
  function paramAxesFor(grade) {
    return PARAM_AXIS_ORDER.map(axis => {
      const modes = (PARAM_AXIS_MODES[grade] || {})[axis] || [];
      const info = paramInfo(paramPointsOf(grade, axis));
      return { axis, label: paramAxisLabel(grade, axis), ready: modes.length > 0, ...info };
    });
  }

  // selectedAxis をわたすと、その軸だけ色をかえる
  function renderParamHexagonSvg(axes, prevValues, selectedAxis) {
    const rings = [0.25, 0.5, 0.75, 1].map(ratio => {
      const pts = PARAM_AXIS_ORDER.map((_, i) => {
        const p = paramHexPoint(i, ratio);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" class="param-hex-ring${ratio === 1 ? ' outer' : ''}" />`;
    }).join('');

    const spokes = PARAM_AXIS_ORDER.map((_, i) => {
      const p = paramHexPoint(i, 1);
      return `<line x1="${PARAM_HEX.cx}" y1="${PARAM_HEX.cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" class="param-hex-spoke" />`;
    }).join('');

    const values = axes.map(a => a.value);
    const prevPoly = prevValues
      ? `<polygon points="${paramHexPolygon(prevValues)}" class="param-hex-prev" />`
      : '';

    const dots = values.map((v, i) => {
      const p = paramHexPoint(i, Math.max(0.04, v / 100));
      return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" class="param-hex-dot" />`;
    }).join('');

    const labels = axes.map((a, i) => {
      const p = paramHexPoint(i, PARAM_HEX.labelRatio);
      const anchor = p.x < PARAM_HEX.cx - 10 ? 'end' : (p.x > PARAM_HEX.cx + 10 ? 'start' : 'middle');
      const hitW = 76;
      const hitX = anchor === 'end' ? p.x - hitW + 8 : (anchor === 'start' ? p.x - 8 : p.x - hitW / 2);
      const valueText = a.ready ? `${a.rank} ${a.value}` : 'じゅんびちゅう';
      return `
        <g class="param-axis ${a.ready ? '' : 'not-ready'} ${selectedAxis === a.axis ? 'selected' : ''}" data-axis="${a.axis}">
          <rect x="${hitX.toFixed(1)}" y="${(p.y - 20).toFixed(1)}" width="${hitW}" height="40" class="param-axis-hit" />
          <text x="${p.x.toFixed(1)}" y="${(p.y - 3).toFixed(1)}" text-anchor="${anchor}" class="param-axis-name">${a.label}</text>
          <text x="${p.x.toFixed(1)}" y="${(p.y + 13).toFixed(1)}" text-anchor="${anchor}" class="param-axis-value">${valueText}</text>
        </g>
      `;
    }).join('');

    return `
      <svg class="param-hex-svg" viewBox="0 0 ${PARAM_HEX.w} ${PARAM_HEX.h}" role="img" aria-label="パラメータ">
        ${rings}
        ${spokes}
        ${prevPoly}
        <polygon points="${paramHexPolygon(values)}" class="param-hex-now" />
        ${dots}
        ${labels}
      </svg>
    `;
  }

  // 中心からビョンと伸びるアニメーション（軸ごとに少しずらすとゲームっぽく見える）
  function animateParamHexagon(container, fromValues, toValues, durationMs = 900) {
    const svg = container.querySelector('.param-hex-svg');
    if (!svg) return;
    const poly = svg.querySelector('.param-hex-now');
    const dots = Array.from(svg.querySelectorAll('.param-hex-dot'));
    const staggerMs = 70;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const current = toValues.map((to, i) => {
        const t = Math.max(0, Math.min(1, (elapsed - i * staggerMs) / durationMs));
        const eased = 1 - Math.pow(1 - t, 3);
        return fromValues[i] + (to - fromValues[i]) * eased;
      });
      poly.setAttribute('points', paramHexPolygon(current));
      current.forEach((v, i) => {
        if (!dots[i]) return;
        const p = paramHexPoint(i, Math.max(0.04, v / 100));
        dots[i].setAttribute('cx', p.x.toFixed(1));
        dots[i].setAttribute('cy', p.y.toFixed(1));
      });
      if (elapsed < durationMs + staggerMs * toValues.length) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // ---------- マイページのパラメータ ----------
  let selectedParamAxis = null;

  function renderParamBreakdown(grade, axis) {
    if (!axis) {
      return '<p class="param-breakdown-hint">六角形の　なまえを　タップすると、うちわけが　みれるよ。</p>';
    }
    const label = paramAxisLabel(grade, axis);
    const rows = paramBreakdownOf(grade, axis);
    if (rows.length === 0) {
      return `<p class="param-breakdown-hint">「${label}」は　まだ　じゅんびちゅう。もんだいが　できたら　ここに　でるよ。</p>`;
    }
    const total = paramInfo(paramPointsOf(grade, axis));
    const maxPoints = Math.max(1, ...rows.map(r => r.points));
    return `
      <div class="param-breakdown-head">
        <span class="param-breakdown-title">${label}の　うちわけ</span>
        <span class="param-breakdown-total">${total.rank} ${total.value}　（Lv.${total.level}／${total.points}ポイント）</span>
      </div>
      ${rows.map(r => `
        <div class="param-breakdown-row">
          <span class="param-breakdown-name" style="--c:${MODE_COLORS[r.key] || '#999'}">${modeLabel(r.key)}</span>
          <span class="param-breakdown-bar">
            <span class="param-breakdown-fill" style="width:${Math.round((r.points / maxPoints) * 100)}%;background:${MODE_COLORS[r.key] || '#999'}"></span>
          </span>
          <span class="param-breakdown-num">${r.points}pt<span class="param-breakdown-rounds">${r.rounds}かい</span></span>
        </div>
      `).join('')}
    `;
  }

  function renderParamSection(rawGrade) {
    // 学年がすすんで（4年生など）まだ用意のない学年になっても落ちないようにする
    const grade = PARAM_AXIS_MODES[rawGrade] ? rawGrade : 1;
    const axes = paramAxesFor(grade);
    if (selectedParamAxis && !PARAM_AXIS_ORDER.includes(selectedParamAxis)) selectedParamAxis = null;
    el.paramHexagon.innerHTML = renderParamHexagonSvg(axes, null, selectedParamAxis);
    el.paramBreakdown.innerHTML = renderParamBreakdown(grade, selectedParamAxis);
  }

  // ---------- まなびのもり（べんきょう だけ する メニュー） ----------
  // 学年タブで きりかえて、その学年の 学習コンテンツだけを カードで ならべる。
  let selectedManabiGrade = null;

  function renderManabiGradeTabs() {
    const grades = Object.keys(GRADE_STATUS_LABELS).map(Number);
    el.manabiGradeTabs.innerHTML = grades.map(g => {
      const hasContent = learnKeysFor(g).length > 0;
      const isActive = g === selectedManabiGrade;
      return `
        <button class="grade-tab-btn ${isActive ? 'active' : ''} ${hasContent ? '' : 'disabled'}"
          data-grade="${g}" ${hasContent ? '' : 'disabled'}>
          ${GRADE_STATUS_LABELS[g]}${hasContent ? '' : '（じゅんびちゅう）'}
        </button>
      `;
    }).join('');
  }

  function renderManabiScreen() {
    if (selectedManabiGrade === null) selectedManabiGrade = selectedProfileGrade || currentGrade();
    // その学年に まだ 学習コンテンツが 無い ときは、ある 学年に よせる
    if (!learnKeysFor(selectedManabiGrade).length) {
      const fallback = Object.keys(GRADE_STATUS_LABELS).map(Number).find(g => learnKeysFor(g).length);
      if (fallback) selectedManabiGrade = fallback;
    }
    renderManabiGradeTabs();

    const keys = learnKeysFor(selectedManabiGrade);
    if (keys.length === 0) {
      el.manabiList.innerHTML = '<p class="manabi-empty">この がくねんの まなびは じゅんびちゅう。</p>';
      return;
    }
    el.manabiList.innerHTML = keys.map(key => {
      const info = LEARN_INFO[key];
      if (!info) return '';
      return `
        <button class="manabi-card" data-learn-key="${key}">
          <span class="manabi-icon">${spriteHTML(info.sprite, info.icon)}</span>
          <span class="manabi-body">
            <span class="manabi-name">${info.name}</span>
            <span class="manabi-sub">${info.sub}</span>
          </span>
          <span class="manabi-go">まなぶ ▶</span>
        </button>`;
    }).join('');
    paintSprites();
  }

  // まなびのもりへ（マイページ＝きょてん からの 入口）
  function goToManabiScreen(grade) {
    if (grade) selectedManabiGrade = grade;
    renderManabiScreen();
    showScreen(el.manabiScreen);
  }

  // まなびのもりの カードから それぞれの 学習画面を ひらく
  function openLearnScreen(key) {
    if (key === 'kuku') return openManabuKukuScreen();
    if (key === 'hissan') return openManabuHissanScreen();
    if (key === 'tokei') return openManabuTokeiScreen();
    if (key === 'zukan') {
      selectedZukanKanji = null;
      selectedZukanGrade = selectedManabiGrade;
      renderZukanScreen();
      showScreen(el.zukanScreen);
      return;
    }
    // のこりは データで つくる レッスン（js/learn-data-g*.js）
    if (LESSONS[key]) openLessonScreen(key);
  }

  // ============================================================
  // レッスン（データで つくる 学習ページ）
  // ------------------------------------------------------------
  // js/learn-data-g1.js 〜 g6.js に 書いた 題材を、そのまま 画面に する しくみ。
  // 1ページ＝1ステップで、トピックに quiz が あれば さいごに たしかめページが 1つ つく。
  // ここは「どの題材でも 同じ」ところだけを もつ。題材の 中みは データ側に 書く。
  // ============================================================
  let lessonKey = null;        // いま ひらいて いる 題材のキー
  let lessonTopicIndex = 0;    // 上の タブ（小トピック）
  let lessonPage = 0;          // 0はじまり。steps の あとが たしかめページ
  let lessonTap = 0;           // いまの ページで なん回 タップしたか（0 なら 図だけ）
  let lessonTapStates = [];    // タップごとの 中み（タップの 無い ページでは からっぽ）
  let lessonTapFirst = null;   // タップする まえの 中み（図を うごかす ページと、say の ある ページだけ）
  let lessonTapScene = false;  // 図を うごかす ページか
  let lessonQuizIndex = 0;     // たしかめの 何問め
  let lessonQuizPicked = null; // えらんだ 番ごう（まだ こたえて いなければ null）

  // データは 自分で 書く ものだが、「<」などを そのまま 出すと 画面が こわれるので にがす
  function lessonEsc(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  // 本文だけ \n を 改行に する
  function lessonText(text) {
    return lessonEsc(text).replace(/\n/g, '<br>');
  }
  // 0.30000000000000004 のような 見た目を ふせぐ
  function lessonNum(val) {
    return Math.round(Number(val) * 1000) / 1000;
  }

  function currentLessonTopic() {
    const lesson = LESSONS[lessonKey];
    if (!lesson || !Array.isArray(lesson.topics) || !lesson.topics.length) return null;
    if (lessonTopicIndex >= lesson.topics.length) lessonTopicIndex = 0;
    return lesson.topics[lessonTopicIndex];
  }

  // そのトピックの ページ数（ステップ ＋ たしかめ1ページ）
  function lessonPageCount(topic) {
    if (!topic) return 0;
    return (topic.steps || []).length + ((topic.quiz || []).length ? 1 : 0);
  }

  // ---------- 図の へん・ちょう点などを じゅんばんに 光らせる ----------
  // しくみは lesson-figures.js の glow。光って いない あいだは なにも しない
  const GLOW_TICK_MS = 700;
  const GLOW_HOLD = 2; // さいごまで 光ったら、これだけ とまってから つぎへ
  function tickGlow() {
    document.querySelectorAll('.fg[data-glow]').forEach(fig => {
      if (fig.closest('.lesson-tap-fig')) return; // タップで すすむ 図は showLessonTap が うごかす
      // もんだいの 図は、ヒントを おすまで（たしかめは こたえるまで）光らせない
      if (fig.closest('.quiz-visual:not(.glow-on), .lesson-quiz-visual:not(.glow-on)')) return;
      if (!fig.offsetParent) return; // 見えて いない 画面
      const steps = fig.dataset.glow.split(',').map(Number);
      let t = fig.glowTick || 0;
      fig.glowTick = t + 1 >= steps.reduce((a, n) => a + n + GLOW_HOLD, 0) ? 0 : t + 1;
      let phase = 0;
      while (t >= steps[phase] + GLOW_HOLD) t -= steps[phase++] + GLOW_HOLD;
      const at = Math.min(t, steps[phase] - 1);
      fig.querySelectorAll('.fg-glow').forEach(g => g.classList.toggle('on', Number(g.dataset.p) === phase && Number(g.dataset.k) <= at));
      fig.querySelectorAll('.fg-glow-names > span').forEach(n => n.classList.toggle('on', Number(n.dataset.p) === phase));
      const count = fig.querySelector('.fg-glow-names > .on b');
      if (count) count.textContent = `${at + 1}${count.dataset.unit}`;
    });
  }
  setInterval(tickGlow, GLOW_TICK_MS);

  // ---------- タップで 1つずつ すすむ ページ ----------
  // 文を いちどに 出すと 読まずに とばして しまうので、さいしょは 図だけに する。
  // 書きかたは lesson-figures.js の【タップで すすむ】
  const LESSON_TAP_GAP_MS = 300;     // 連打で 読みとばさない ように、これより はやい タップは きかない
  const LESSON_TAP_STAGGER_MS = 280; // 1タップで いくつも 光る ときの ずらし
  let lessonTapReadyAt = 0;

  function lessonTapText(text) {
    return lessonText(text).replace(/\*(.+?)\*/g, '<b class="hot">$1</b>');
  }

  // ---- 図を うごかす ページ（taps の「なにを」が 部品の 番号か、つぎの 図） ----
  const LESSON_PARTS = '.lv-w, .lv-card, .lv-table tbody tr, .fg-seg, .fg-item, .fg-op, .coin-chip, .lv-kasa-item, .lv-kasa-op, .lv-line, .lv-frac-n, .lv-frac-d';
  const LESSON_TWEEN_MS = 700;
  const TWEEN_ROUND = new Set(['n', 'filled', 'cross', 't', 'h', 'o']);  // とちゅうも 整数で ないと こまる もの
  const TWEEN_KEEP = new Set(['step', 'a', 'b', 'd', 'rows', 'cols', 'per', 'frame', 'size', 'max', 'min', 'cm', 'label', 'coins']);
  let lessonTween = 0; // うごいて いる 図を 止める ための 番号

  // '0 2-4' → [0, 2, 3, 4]
  function lessonPartNumbers(what) {
    return String(what).split(' ').flatMap(w => {
      const [a, b = a] = w.split('-').map(Number);
      return Array.from({ length: b - a + 1 }, (_, i) => a + i);
    });
  }

  // 図 a と b の あいだ（t は 0〜1）。数だけを すこしずつ かえる。時計は「なん分めか」に なおして まわす
  function mixLessonVisual(a, b, t, key) {
    if (typeof a === 'number' && typeof b === 'number') {
      if (TWEEN_KEEP.has(key)) return b;
      const n = a + (b - a) * t;
      return TWEEN_ROUND.has(key) ? Math.round(n) : n;
    }
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return b;
    if (Array.isArray(b)) return TWEEN_KEEP.has(key) && key !== 'rows' ? b : b.map((x, i) => mixLessonVisual(a[i], x, t, key === 'values' ? 'value' : ''));
    const out = {};
    Object.keys(b).forEach(k => { out[k] = mixLessonVisual(a[k], b[k], t, k); });
    if (b.m != null && b.h != null && a.m != null && a.h != null) {
      const from = a.h * 60 + a.m;
      const now = from + (b.h * 60 + b.m - from) * t;
      out.h = Math.floor(now / 60);
      out.m = now % 60;
    }
    return out;
  }

  function buildLessonScene(step) {
    let visual = step.visual;
    const states = step.taps.map(([text, what]) => {
      if (what && typeof what === 'object') visual = what;
      return { text, visual, parts: typeof what === 'string' ? lessonPartNumbers(what) : [] };
    });
    return { html: '', states, extra: '', scene: true, first: { text: step.say || '', visual: step.visual, parts: [] } };
  }

  function showLessonScene(s, prev, animate) {
    const box = el.lessonVisual.querySelector('.lesson-tap-fig');
    const token = ++lessonTween;
    const furigana = LESSONS[lessonKey].grade <= FURIGANA_ALWAYS_GRADE;
    const draw = (v) => {
      box.innerHTML = lessonVisualHTML(v);
      if (furigana) addFurigana(box);
      box.lessonFigure = v;
    };
    const quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let busy = 0;
    if (box.lessonFigure !== s.visual) {
      const moves = animate && !quiet && prev
        && JSON.stringify(mixLessonVisual(prev.visual, s.visual, 0.37)) !== JSON.stringify(s.visual);
      if (moves) {
        const start = performance.now();
        busy = LESSON_TWEEN_MS;
        const tick = (now) => {
          if (token !== lessonTween || !box.isConnected) return;
          const t = Math.min(1, Math.max(0, (now - start) / LESSON_TWEEN_MS));
          draw(t < 1 ? mixLessonVisual(prev.visual, s.visual, t * t * (3 - 2 * t)) : s.visual);
          if (t < 1) requestAnimationFrame(tick);
        };
        tick(start);
        box.lessonFigure = s.visual;
      } else {
        draw(s.visual);
      }
    }
    // この 図で あとから 出て くる 部品は、まだ かくして おく（文の ことばは 色だけ つけない）
    const waiting = new Set(lessonTapStates.slice(lessonTap).filter(x => x.visual === s.visual).flatMap(x => x.parts));
    lessonTapStates.slice(0, lessonTap).filter(x => x.visual === s.visual).forEach(x => x.parts.forEach(n => waiting.delete(n)));
    if (!busy) {
      lessonParts(box).forEach((part, i) => {
        const at = s.parts.indexOf(i);
        part.classList.toggle('tap-wait', waiting.has(i));
        part.classList.toggle('tap-new', animate && at >= 0);
        part.style.animationDelay = animate && at > 0 ? `${at * 120}ms` : '';
      });
      busy = Math.max(0, s.parts.length - 1) * 120;
    }
    return busy;
  }

  // 文の ことばは、色を つける もの（kind が ある もの）だけを 数える
  function lessonParts(box) {
    const parts = Array.from(box.querySelectorAll(LESSON_PARTS)).filter(part => !part.matches('.lv-w') || /lv-w lv-/.test(part.className));
    // こまかい 部品が 無い 図（数直線 ＋ 式 など）は、たてに ならんだ 1つずつを 部品に する
    const items = parts.length < 2 ? box.querySelectorAll('.lv-stack-item') : [];
    return items.length > 1 ? Array.from(items) : parts;
  }

  // taps を 書いて いない ページ（4年から 上）。せつめいを 1文ずつ 出し、
  // その 文に 出て くる 部品を いっしょに 出す。文に 出て こない 部品は じゅんに わりふる
  function buildLessonSync(step) {
    const lines = (String(step.body || '').replace(/\n/g, '').match(/[^。！？]*(?:「[^」]*」[^。！？]*)*[。！？]*/g) || []).map(t => t.trim()).filter(Boolean);
    if (!lines.length) return null;
    const box = document.createElement('div');
    box.innerHTML = lessonVisualHTML(step.visual);
    const parts = lessonParts(box);
    const names = parts.map(part => {
      const main = part.querySelector('.lv-card-label, td') || part;
      return main.textContent.trim().replace(/[。、]$/, '');
    });
    const at = names.map((name, i) => {
      const hit = name.length > 1 ? lines.findIndex(t => t.includes(name)) : -1;
      return hit >= 0 ? hit : Math.floor(i * lines.length / names.length);
    });
    const states = lines.map((line, k) => {
      const hot = names.filter((name, i) => at[i] === k && name.length > 1 && line.includes(name)).sort((a, b) => b.length - a.length)[0];
      return {
        text: hot ? line.replace(hot, () => `*${hot}*`) : line,
        visual: step.visual,
        parts: parts.length > 1 ? at.flatMap((n, i) => (n === k ? [i] : [])) : [],
      };
    });
    if (step.point) states.push({ text: step.point, visual: step.visual, parts: [], last: true });
    const extra = `<details class="lesson-more"><summary>📖 せつめいを　まとめて　読む</summary><div>${lessonText(step.body)}</div></details>`;
    return { html: '', states, extra, scene: true, long: true, first: { text: '', visual: step.visual, parts: [] } };
  }

  // タップの ページなら { html, states, extra } を、ちがえば null を かえす
  function buildLessonTaps(step) {
    const v = step.visual;
    if (!v) return null;
    if (step.taps && v.type !== 'geo' && v.type !== 'prism') return buildLessonScene(step);
    const parts = v.type === 'stack' ? (v.items || []) : [v];
    const figure = step.taps ? parts[0] : parts.find(it => it.glow);
    if (!figure) return v.type === 'pour' ? null : buildLessonSync(step);
    const phases = step.taps || figure.glow;
    const html = lessonVisualHTML({ ...figure, glow: phases.map(([, what, unit]) => ['', what, unit]) });
    const counts = html.match(/data-glow="([\d,]*)"/)[1].split(',').map(Number);
    const states = phases.flatMap(([say, , unit], p) => {
      if (Array.isArray(say)) return say.map((text, k) => ({ p, from: k, to: k, text }));
      let text = say;
      if (!step.taps) text = unit && counts[p] > 1 && !/\d/.test(say) ? `${say}　*${counts[p]}${unit}*` : (say.length <= 6 ? `*${say}*` : say);
      return [{ p, from: 0, to: counts[p] - 1, text }];
    });
    const rest = parts.filter(it => it !== figure);
    let extra = '';
    if (!step.taps && (step.point || step.body || rest.length)) {
      states.push({ p: -1, from: 0, to: 0, text: step.point || '', last: true });
      extra = rest.map(it => `<div class="lv-stack-item">${lessonVisualHTML(it)}</div>`).join('')
        + (step.body ? `<details class="lesson-more"><summary>📖 くわしく</summary><div>${lessonText(step.body)}</div></details>` : '');
    }
    return { html, states, extra };
  }

  function renderLessonTapPage(taps) {
    el.lessonVisual.innerHTML = `
      <p class="lesson-tap-say${taps.long ? ' long' : ''}" aria-live="polite"></p>
      <div class="lesson-tap-fig">${taps.html}</div>
      <div class="lesson-tap-dots">${taps.states.map(() => '<i></i>').join('')}</div>
      <p class="lesson-tap-hint"></p>`;
    el.lessonBody.innerHTML = taps.extra ? `<div class="lesson-tap-extra hidden">${taps.extra}</div>` : '';
    el.lessonPoint.classList.add('hidden');
  }

  function showLessonTap(animate) {
    const s = lessonTapStates[lessonTap - 1] || lessonTapFirst;
    const isEnd = lessonTap >= lessonTapStates.length;
    const say = el.lessonVisual.querySelector('.lesson-tap-say');
    say.innerHTML = s ? `<span class="${animate ? 'pop' : ''}${s.last ? ' point' : ''}">${lessonTapText(s.text)}</span>` : '';
    if (LESSONS[lessonKey].grade <= FURIGANA_ALWAYS_GRADE) addFurigana(say);
    const sceneMs = lessonTapScene ? showLessonScene(s, lessonTapStates[lessonTap - 2] || lessonTapFirst, animate) : 0;
    el.lessonVisual.querySelectorAll('.fg-glow').forEach(g => {
      const k = Number(g.dataset.k);
      const on = !!s && Number(g.dataset.p) === s.p && k <= s.to;
      const isNew = on && animate && k >= s.from;
      g.classList.toggle('on', on);
      g.classList.toggle('pop', isNew);
      g.style.animationDelay = isNew ? `${(k - s.from) * LESSON_TAP_STAGGER_MS}ms` : '';
    });
    el.lessonVisual.querySelectorAll('.lesson-tap-dots i').forEach((dot, i) => dot.classList.toggle('on', i < lessonTap));
    el.lessonVisual.querySelector('.lesson-tap-hint').textContent = isEnd ? '「つぎ ▶」へ　すすもう' : (lessonTap === 0 ? '👆 タップしてね' : '');
    const extra = el.lessonBody.querySelector('.lesson-tap-extra');
    if (extra) extra.classList.toggle('hidden', !isEnd);
    lessonTapReadyAt = Date.now() + LESSON_TAP_GAP_MS + sceneMs + (s && animate && !lessonTapScene ? (s.to - s.from) * LESSON_TAP_STAGGER_MS : 0);
    updateLessonNav();
  }

  function updateLessonNav() {
    const pages = lessonPageCount(currentLessonTopic());
    const isLast = lessonPage >= pages - 1;
    const tapsDone = lessonTap >= lessonTapStates.length;
    el.lessonPrevBtn.disabled = lessonPage <= 0 && lessonTap <= 0;
    el.lessonNextBtn.disabled = isLast && tapsDone;
    return isLast && tapsDone;
  }

  // 1つ すすむ。タップが のこって いれば タップ、なければ つぎの ページ
  function goLessonForward() {
    if (lessonTapStates.length && Date.now() < lessonTapReadyAt) return;
    if (lessonTap < lessonTapStates.length) {
      lessonTap++;
      showLessonTap(true);
      updatePrestudyBtn(updateLessonNav());
      return;
    }
    const topic = currentLessonTopic();
    if (lessonPage >= lessonPageCount(topic) - 1) return;
    lessonPage++;
    lessonTap = 0;
    // たしかめページに 入る ときは 1問めから やりなおす
    if (lessonPage === (topic.steps || []).length) {
      lessonQuizIndex = 0;
      lessonQuizPicked = null;
    }
    renderLessonStage();
  }

  function goLessonBack() {
    if (lessonTap > 0) {
      lessonTap--;
      showLessonTap(false);
      return;
    }
    if (lessonPage <= 0) return;
    lessonPage--;
    lessonTap = Infinity; // まえの ページは さいごまで 出した ところから
    renderLessonStage();
  }

  // ---------- 図（visual）を HTMLに する ----------
  function lessonVisualHTML(v) {
    if (!v) return '';
    if (typeof v === 'string') return `<div class="lv-text">${lessonText(v)}</div>`;
    switch (v.type) {
      case 'text':
        // mono: true は ひっ算など「けたを たてに そろえたい」とき（はんかくスペースを のこす）
        return `<div class="lv-text ${v.mono ? 'lv-mono' : ''} ${v.big ? 'lv-big' : ''}">${String(v.text).split('\n').map(t => `<span class="lv-line">${lessonText(t)}</span>`).join('')}</div>` +
          (v.sub ? `<div class="lv-text-sub">${lessonText(v.sub)}</div>` : '');

      case 'sentence':
        return `<div class="lv-sentence">${(v.words || []).map(w =>
          `<span class="lv-w ${w.kind ? 'lv-' + w.kind : ''}">${lessonEsc(w.text)}</span>`
        ).join('')}</div>`;

      case 'cards':
        return `<div class="lv-cards">${(v.items || []).map(it => `
          <span class="lv-card ${it.kind ? 'lv-' + it.kind : ''}">
            <span class="lv-card-label">${lessonEsc(it.label)}</span>
            ${it.sub ? `<span class="lv-card-sub">${lessonEsc(it.sub)}</span>` : ''}
          </span>`).join('')}</div>`;

      // おかね。rows の 1つが 1だん：{ label, coins:[10000, 500, …] }（問題の 画面と 同じ おさつ・こうか）
      case 'money':
        return `<div class="lv-money">${v.rows.map(r => `
          <div class="lv-money-row">
            ${r.label ? `<span class="lv-money-label">${lessonEsc(r.label)}</span>` : ''}
            <span class="lv-money-coins">${r.coins.map(coinChipHTML).join('')}</span>
          </div>`).join('')}</div>`;

      case 'table':
        return `<div class="lv-table-wrap"><table class="lv-table">
          ${v.head ? `<thead><tr>${v.head.map(h => `<th>${lessonEsc(h)}</th>`).join('')}</tr></thead>` : ''}
          <tbody>${(v.rows || []).map(r =>
            `<tr>${r.map(c => `<td>${lessonEsc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>`;

      case 'hissan':     return lessonHissanHTML(v);
      case 'numberline': return lessonNumberlineHTML(v);
      case 'fraction':   return lessonFractionHTML(v);
      case 'blocks':     return lessonBlocksHTML(v);
      case 'kasa':       return lessonKasaHTML(v);
      case 'pour':       return lessonPourHTML(v);
      // いくつかの 図を たてに ならべる（図 ＋ 式 など）
      case 'stack':      return (v.items || []).map(it => `<div class="lv-stack-item">${lessonVisualHTML(it)}</div>`).join('');
      case 'html':       return v.html || '';
      default: {
        // のこりは 図の 部品（js/lesson-figures.js）
        const figure = typeof LESSON_FIGURES === 'undefined' ? null : LESSON_FIGURES[v.type];
        return figure ? figure(v) : '';
      }
    }
  }

  // 数直線
  function lessonNumberlineHTML(v) {
    const min = Number(v.min || 0);
    const max = Number(v.max != null ? v.max : 10);
    const step = Number(v.step || 1);
    if (!(max > min) || !(step > 0)) return '';
    const W = 320, H = 70, padX = 20, axisY = 38;
    const x = (val) => padX + (W - padX * 2) * ((val - min) / (max - min));
    let ticks = '';
    // けた落ちで 目もりが ずれないよう、かけ算で 位置を 出す
    const count = Math.round((max - min) / step);
    for (let i = 0; i <= count; i++) {
      const val = lessonNum(min + step * i);
      const px = x(val).toFixed(1);
      ticks += `<line x1="${px}" y1="${axisY - 5}" x2="${px}" y2="${axisY + 5}" class="lv-nl-tick"/>`;
      ticks += `<text x="${px}" y="${axisY + 22}" class="lv-nl-num">${lessonEsc(val)}</text>`;
    }
    const marks = (v.marks || []).map(m => {
      const px = x(Number(m.at)).toFixed(1);
      return `<circle cx="${px}" cy="${axisY}" r="6" class="lv-nl-dot ${m.kind ? 'lv-' + m.kind : ''}"/>` +
        (m.label ? `<text x="${px}" y="${axisY - 14}" class="lv-nl-label">${lessonEsc(m.label)}</text>` : '');
    }).join('');
    return `<svg class="lv-numberline" viewBox="0 0 ${W} ${H}" role="img" aria-label="すうちょくせん">
      <line x1="${padX}" y1="${axisY}" x2="${W - padX}" y2="${axisY}" class="lv-nl-axis"/>
      ${ticks}${marks}
    </svg>`;
  }

  // 分数（帯分数は whole を つける）
  function lessonFractionHTML(v) {
    const one = (n, d) => `
      <span class="lv-frac">
        <span class="lv-frac-n">${lessonEsc(n)}</span>
        <span class="lv-frac-bar"></span>
        <span class="lv-frac-d">${lessonEsc(d)}</span>
      </span>`;
    return `<div class="lv-frac-wrap">
      ${v.whole != null ? `<span class="lv-frac-whole">${lessonEsc(v.whole)}</span>` : ''}
      ${one(v.n, v.d)}
      ${v.label ? `<span class="lv-frac-label">${lessonEsc(v.label)}</span>` : ''}
    </div>`;
  }

  // かさ：ますに 入った 水の 図。書きかたは learn-data-g1.js の あたまを 見ること。
  // ますの 1辺は ほんとうの 立方体と おなじ わりあい（1L＝10cm、1dL＝やく4.6cm、1mL＝1cm）。
  const KASA_VESSELS = {
    L:   { size: 100, ticks: true },
    dL:  { size: 46 },
    mL:  { size: 10 },
    cup: { size: 34 },
  };
  function lessonKasaHTML(v) {
    const vessel = (it) => {
      const base = KASA_VESSELS[it.v] || KASA_VESSELS.L;
      const s = Number(it.size || base.size);
      const fill = Math.max(0, Math.min(10, it.fill == null ? 10 : Number(it.fill)));
      const pad = 2;
      const y = (n) => pad + s * (1 - n / 10); // n = 下から 何めもりめか（10が いっぱい）
      const marks = it.marks || {};
      const markW = Object.keys(marks).length ? 44 : 0;
      let ticks = '';
      if (base.ticks || it.ticks) {
        for (let n = 1; n <= 9; n++) {
          ticks += `<line class="lv-kasa-tick" x1="${pad}" x2="${pad + s * (n === 5 ? 0.4 : 0.22)}" y1="${y(n)}" y2="${y(n)}"/>`;
        }
      }
      const texts = Object.keys(marks).map(n =>
        `<text class="lv-kasa-mark" x="${pad + s + 6}" y="${y(Number(n))}">${lessonEsc(marks[n])}</text>`).join('');
      const w = s + pad * 2 + markW;
      const h = s + pad * 2;
      return `<span class="lv-kasa-item">
        <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
          <rect class="lv-kasa-water ${it.pour ? 'pour' : ''}" x="${pad}" y="${y(fill)}" width="${s}" height="${s * fill / 10}"/>
          ${ticks}
          <path class="lv-kasa-wall" ${s < 20 ? 'style="stroke-width:1.5"' : ''} d="M${pad} ${pad}V${pad + s}H${pad + s}V${pad}"/>
          ${texts}
        </svg>
        ${it.label ? `<span class="lv-kasa-label">${lessonText(it.label)}</span>` : ''}
        ${it.sub ? `<span class="lv-kasa-sub">${lessonText(it.sub)}</span>` : ''}
      </span>`;
    };
    return `<div class="lv-kasa">${(v.rows || []).map(row => `<div class="lv-kasa-row">${row.map(it => {
      if (typeof it === 'string') return `<span class="lv-kasa-op">${lessonEsc(it)}</span>`;
      return vessel(it).repeat(Math.max(1, Math.min(10, Number(it.n || 1)))); // n = おなじ ますを いくつ ならべるか
    }).join('')}</div>`).join('')}</div>`;
  }

  // ---------- 水を 入れて みる（おして いる あいだ 水が 出て、かさが その場で かわる） ----------
  // ボタンは ますより 上に ある。文字の らんは 高さを きめて あるので、水が ふえても ボタンは 動かない。
  const POUR_MAX_ML = 1000;           // 1Lの ます
  const POUR_ML_PER_SECOND = 120;     // おしっぱなしで 1Lに なるまで やく8びょう
  const POUR_VESSEL = { x: 60, y: 34, size: 170 };

  function pourAmountText(ml) {
    const l = Math.floor(ml / 1000);
    const dl = Math.floor((ml % 1000) / 100);
    const rest = ml % 100;
    return [l ? `${l}L` : '', dl ? `${dl}dL` : '', rest || ml === 0 ? `${rest}mL` : ''].filter(Boolean).join('　');
  }

  // goal（mL）を 書くと「ぴったり」を ねらう あそびに なる。unit: 'dL' は mLを まだ ならって いない とき用（1dLきざみ）
  function lessonPourHTML(v) {
    const { x, y, size } = POUR_VESSEL;
    let ticks = '';
    for (let n = 1; n <= 10; n++) {
      const ty = y + size * (1 - n / 10);
      if (n < 10) ticks += `<line class="lv-kasa-tick" x1="${x}" x2="${x + (n === 5 ? 60 : 34)}" y1="${ty}" y2="${ty}"/>`;
      ticks += `<text class="lv-kasa-mark" x="${x + size + 8}" y="${ty}">${n === 10 ? '1L' : `${n}dL`}</text>`;
    }
    const isDl = v.unit === 'dL';
    return `<div class="lv-pour${isDl ? ' dl' : ''}" data-ml="0" data-goal="${Number(v.goal || 0)}">
      <div class="lv-pour-buttons">
        <button type="button" class="lv-pour-btn main" data-pour="hold">水を　出す<small>おして　いる　あいだ　出るよ</small></button>
        <button type="button" class="lv-pour-btn" data-pour="100">＋1dL</button>
        ${isDl ? '' : '<button type="button" class="lv-pour-btn" data-pour="10">＋10mL</button>'}
        <button type="button" class="lv-pour-btn" data-pour="reset">からにする</button>
      </div>
      <div class="lv-pour-now">いま　<b class="lv-pour-ml">${isDl ? '0dL' : '0mL'}</b></div>
      <div class="lv-pour-dl">${isDl ? '0めもりぶん' : '＝　0mL'}</div>
      <svg class="lv-pour-svg" viewBox="0 0 290 210" aria-hidden="true">
        <path class="lv-pour-tap" d="M70 4H138Q152 4 152 18V26H138V18H70Z"/>
        <rect class="lv-pour-stream" x="140" y="26" width="10" height="${y + size - 26}"/>
        <rect class="lv-kasa-water" x="${x}" y="${y + size}" width="${size}" height="0"/>
        ${ticks}
        <path class="lv-kasa-wall" d="M${x} ${y}V${y + size}H${x + size}V${y}"/>
      </svg>
      <div class="lv-pour-msg" aria-live="polite"></div>
    </div>`;
  }

  // 文字は 10mLきざみ（1mLずつだと 速くて 読めない）。dLだけの ときは いちばん 近い めもりに する
  function snapPourAmount(box, ml) {
    return box.classList.contains('dl') ? Math.round(ml / 100) * 100 : Math.floor(ml / 10 + 1e-6) * 10;
  }

  // 入って いる 水の 量を かえて、図と 文字を いっしょに 書きなおす
  function setPourAmount(box, raw) {
    const ml = Math.max(0, Math.min(POUR_MAX_ML, raw));
    box.dataset.ml = ml;
    const shown = snapPourAmount(box, ml);
    const h = POUR_VESSEL.size * ml / POUR_MAX_ML;
    const water = box.querySelector('.lv-kasa-water');
    water.setAttribute('y', POUR_VESSEL.y + POUR_VESSEL.size - h);
    water.setAttribute('height', h);
    const isDl = box.classList.contains('dl');
    box.querySelector('.lv-pour-ml').textContent = isDl ? `${shown / 100}dL` : `${shown}mL`;
    box.querySelector('.lv-pour-dl').textContent = isDl
      ? (shown >= POUR_MAX_ML ? '＝　1L' : `${shown / 100}めもりぶん`) : `＝　${pourAmountText(shown)}`;
  }

  // 水を 止めた ときの ひとこと
  function showPourMessage(box) {
    const ml = Number(box.dataset.ml);
    const goal = Number(box.dataset.goal);
    let msg = '';
    if (goal && ml === goal) msg = `⭕ ぴったり　${pourAmountText(goal)}！`;
    else if (goal && ml > goal) msg = 'いれすぎ！「からにする」で　もういちど';
    else if (goal && ml > 0) msg = `あと　${pourAmountText(goal - ml)}`;
    else if (ml >= POUR_MAX_ML) msg = box.classList.contains('dl') ? 'いっぱい！　1L ＝ 10dL' : 'いっぱい！　1L ＝ 10dL ＝ 1000mL';
    box.querySelector('.lv-pour-msg').textContent = msg;
  }

  let stopPouring = null; // 水が 出て いる あいだだけ、止める ための 関数が 入る

  function startPouring(box) {
    if (stopPouring) stopPouring();
    let last = performance.now();
    let frame = 0;
    box.classList.add('pouring');
    box.querySelector('.lv-pour-msg').textContent = '';
    const stop = () => {
      cancelAnimationFrame(frame);
      stopPouring = null;
      box.classList.remove('pouring');
      // はなした ところの 文字と 水の 高さが ずれないように そろえる
      setPourAmount(box, snapPourAmount(box, Number(box.dataset.ml)));
      showPourMessage(box);
    };
    const tick = (now) => {
      // 「つぎ」などで ページが かわったら 止める
      if (!box.isConnected) { stop(); return; }
      setPourAmount(box, Number(box.dataset.ml) + POUR_ML_PER_SECOND * Math.max(0, now - last) / 1000);
      last = now;
      if (Number(box.dataset.ml) >= POUR_MAX_ML) { stop(); return; }
      frame = requestAnimationFrame(tick);
    };
    stopPouring = stop;
    frame = requestAnimationFrame(tick);
  }

  el.lessonVisual.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('[data-pour="hold"]');
    if (!btn || (e.pointerType === 'mouse' && e.button !== 0)) return;
    startPouring(btn.closest('.lv-pour'));
  });
  // 指が ボタンから すべって はなれても かならず 止まるように、画面ぜんたいで うける
  ['pointerup', 'pointercancel', 'blur'].forEach(type => {
    window.addEventListener(type, () => { if (stopPouring) stopPouring(); });
  });
  // ながおしで 出る ブラウザの メニューを 出さない
  el.lessonVisual.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.lv-pour')) e.preventDefault();
  });
  el.lessonVisual.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pour]');
    if (!btn) return;
    const box = btn.closest('.lv-pour');
    const kind = btn.dataset.pour;
    if (kind === 'hold') {
      if (e.detail !== 0) return;      // 指・マウスは pointerdown で すんで いる
      setPourAmount(box, Number(box.dataset.ml) + (box.classList.contains('dl') ? 100 : 50)); // キーボードで おした とき
    } else {
      setPourAmount(box, kind === 'reset' ? 0 : Number(box.dataset.ml) + Number(kind));
    }
    showPourMessage(box);
  });

  // マス（かけ算・面積・分数の いくつぶん など）
  function lessonBlocksHTML(v) {
    const rows = Math.max(1, Math.min(12, Number(v.rows || 1)));
    const cols = Math.max(1, Math.min(12, Number(v.cols || 1)));
    const filled = v.filled == null ? rows * cols : Number(v.filled);
    let cells = '';
    for (let i = 0; i < rows * cols; i++) {
      cells += `<span class="lv-block ${i < filled ? 'on' : ''}"></span>`;
    }
    return `<div class="lv-blocks-wrap">
      <div class="lv-blocks" style="grid-template-columns: repeat(${cols}, 1fr);">${cells}</div>
      ${v.label ? `<div class="lv-blocks-label">${lessonEsc(v.label)}</div>` : ''}
    </div>`;
  }


  // ひっ算のマス目（レッスン用）。
  // 2年の「ひっ算をまなぼう」は 2けた 専用なので、こちらは けた数を 数から きめて
  // 3けた・4けたでも 出せるように して ある。見た目の CSS は 2年のものを そのまま つかう。
  //   a, b  … 上の数・下の数
  //   op    … '+' か '-'
  //   step  … どこまで 計算ずみに するか。0＝くらいを そろえただけ、
  //           1＝一のくらいまで、2＝十のくらいまで… 省略すると ぜんぶ 出す
  //   focus … 色を つける くらい（0＝一のくらい）。省略すると step から きめる
  const LESSON_PLACE_LABELS = ['一', '十', '百', '千', '万'];

  function lessonHissanHTML(v) {
    const a = Math.abs(Number(v.a));
    const b = Math.abs(Number(v.b));
    const op = v.op || '+';
    const isSub = op === '-';
    const isMul = op === '×' || op === '*';
    const isAdd = !isSub && !isMul;
    const answer = isSub ? a - b : (isMul ? a * b : a + b);
    const width = Math.max(String(a).length, String(b).length, String(Math.abs(answer)).length);
    const step = v.step == null ? width : Number(v.step);
    const focus = v.focus == null ? step - 1 : Number(v.focus);

    // くらい i（0＝一のくらい）の 数字。その くらいが 無い ときは 空マスに する
    const digitAt = (n, i) => Math.floor(n / Math.pow(10, i)) % 10;
    const cellDigit = (n, i) => (i === 0 || Math.pow(10, i) <= n ? String(digitAt(n, i)) : '');

    // くり上がり・くり下がりを くらいごとに 先に 出して おく
    const carry = [];   // carry[i] … i のくらいから 1つ 上へ くり上げた 1
    const borrow = [];  // borrow[i] … i のくらいが 1つ 上から かりた 1
    if (isMul) {
      // かけ算は くり上がりが 2 や 7 に なる ことも ある（8 × 9 ＝ 72 など）ので 数ごと もつ
      let c = 0;
      for (let i = 0; i < width; i++) {
        c = Math.floor((digitAt(a, i) * b + c) / 10);
        carry[i] = c;
      }
    } else if (isAdd) {
      let c = 0;
      for (let i = 0; i < width; i++) {
        c = digitAt(a, i) + digitAt(b, i) + c >= 10 ? 1 : 0;
        carry[i] = c;
      }
    } else {
      let brw = 0;
      for (let i = 0; i < width; i++) {
        brw = digitAt(a, i) - brw < digitAt(b, i) ? 1 : 0;
        borrow[i] = brw;
      }
    }

    // くらいを 高い ほうから ならべる（見出し・メモ・上の数・下の数・こたえ の 5だん）
    const places = [];
    for (let i = width - 1; i >= 0; i--) places.push(i);

    const colCls = (i) => (i === focus && (step > 0 || v.focus != null) ? ' hissan-col-active' : '');
    const heads = places.map(i =>
      `<div class="hissan-cell hissan-head${colCls(i)}">${LESSON_PLACE_LABELS[i] || ''}の<br>くらい</div>`).join('');

    // メモが 見えはじめる step。
    // くり上がりは「1つ下の くらいを 計算した とき」に 上へ 書く（2年の 画面と 同じ 見せかた）。
    // くり下がりは れんさして いっぺんに きまる（0を またぐ とき）ので、
    // れんさの 出どころの くらいを 計算した ときに まとめて 出す。
    const memoFrom = (i) => {
      if (!isSub) return i;
      let j = i;
      while (j > 0 && borrow[j - 1]) j--;
      return j + 1;
    };

    // メモ（くり上がりの1／くり下がりで へらした 数）
    const memos = places.map(i => {
      const shown = step >= memoFrom(i);
      let memo = '';
      if (shown && !isSub && i > 0 && carry[i - 1]) {
        memo = `<span class="hissan-carry hissan-pop">${carry[i - 1]}</span>`;
      } else if (shown && isSub) {
        if (i === 0 && borrow[0]) {
          memo = '<span class="hissan-borrow hissan-pop">10</span>';
        } else if (i > 0 && (borrow[i - 1] || borrow[i])) {
          const real = digitAt(a, i) + (borrow[i] ? 10 : 0) - (borrow[i - 1] ? 1 : 0);
          memo = `<span class="hissan-borrow hissan-pop">${real}</span>`;
        }
      }
      return `<div class="hissan-cell hissan-memo${colCls(i)}">${memo}</div>`;
    }).join('');

    // くり下がりで 下に 1 かした くらいは、もとの 数字に ななめ線を ひく
    const tops = places.map(i => {
      const struck = isSub && i > 0 && borrow[i - 1] && step >= memoFrom(i) ? ' hissan-struck' : '';
      return `<div class="hissan-cell${colCls(i)}${struck}">${cellDigit(a, i)}</div>`;
    }).join('');
    const bottoms = places.map(i =>
      `<div class="hissan-cell${colCls(i)}">${isMul ? (i === 0 ? String(b) : '') : cellDigit(b, i)}</div>`).join('');

    const answers = places.map(i => {
      if (step < i + 1) return `<div class="hissan-cell hissan-ans${colCls(i)}"></div>`;
      const d = cellDigit(answer, i);
      const pop = step === i + 1 ? ' class="hissan-pop"' : '';
      return `<div class="hissan-cell hissan-ans${colCls(i)}"><span${pop}>${d}</span></div>`;
    }).join('');

    // けた数が ふえても 画面から はみ出さないように、列の はばを 少し せまく する
    const cw = width >= 4 ? 44 : 54;
    const cols = `40px repeat(${width}, ${cw}px)`;

    return `<div class="lv-hissan${step >= width ? ' done' : ''}" style="grid-template-columns: ${cols};">
      <div class="hissan-cell hissan-head"></div>${heads}
      <div class="hissan-cell hissan-memo"></div>${memos}
      <div class="hissan-cell hissan-sign"></div>${tops}
      <div class="hissan-cell hissan-sign">${isSub ? '－' : (isMul ? '×' : '＋')}</div>${bottoms}
      <div class="hissan-rule"></div>
      <div class="hissan-cell hissan-sign"></div>${answers}
    </div>`;
  }

  // ---------- 画面を 出す ----------
  function renderLessonTopicGrid() {
    const lesson = LESSONS[lessonKey];
    const topics = (lesson && lesson.topics) || [];
    // トピックが 1つだけの ときは タブを 出さない（おしても 変わらない ボタンは まぎらわしい）
    if (topics.length <= 1) {
      el.lessonTopicGrid.innerHTML = '';
      el.lessonTopicGrid.classList.add('hidden');
      return;
    }
    el.lessonTopicGrid.classList.remove('hidden');
    el.lessonTopicGrid.innerHTML = topics.map((t, i) => `
      <button class="hissan-type-btn ${i === lessonTopicIndex ? 'active' : ''}" data-index="${i}">
        <span class="hissan-type-main">${lessonEsc(t.main || '')}</span>
        <span class="hissan-type-sub">${lessonEsc(t.sub || '')}</span>
      </button>`).join('');
  }

  function renderLessonStage() {
    const topic = currentLessonTopic();
    if (!topic) return;
    const pages = lessonPageCount(topic);
    if (lessonPage > pages - 1) lessonPage = Math.max(0, pages - 1);

    el.lessonStepLabel.textContent = `ステップ ${lessonPage + 1} / ${pages}`;

    const steps = topic.steps || [];
    const isQuizPage = lessonPage >= steps.length;
    el.lessonStepView.classList.toggle('hidden', isQuizPage);
    el.lessonQuiz.classList.toggle('hidden', !isQuizPage);
    const step = steps[lessonPage] || {};
    const taps = isQuizPage ? null : buildLessonTaps(step);
    lessonTapStates = taps ? taps.states : [];
    lessonTapFirst = taps && taps.scene ? taps.first : (step.say ? { p: -1, from: 0, to: 0, text: step.say } : null);
    lessonTapScene = !!(taps && taps.scene);
    lessonTween++;
    lessonTap = Math.min(lessonTap, lessonTapStates.length);
    const isDone = updateLessonNav();
    if (isQuizPage) {
      renderLessonQuiz();
      return;
    }

    updatePrestudyBtn(isDone); // たしかめの 無い レッスンは さいごの ページで おわり
    el.lessonStepView.classList.toggle('tappable', !!taps);
    if (taps) {
      el.lessonHeading.innerHTML = lessonText(step.heading);
      renderLessonTapPage(taps);
      if (LESSONS[lessonKey].grade <= FURIGANA_ALWAYS_GRADE) addFurigana(el.lessonStepView);
      showLessonTap(false);
      return;
    }
    el.lessonHeading.innerHTML = lessonText(step.heading);
    el.lessonVisual.innerHTML = lessonVisualHTML(step.visual);
    el.lessonBody.innerHTML = lessonText(step.body);
    el.lessonPoint.innerHTML = step.point ? `<span class="lesson-point-mark">💡</span>${lessonText(step.point)}` : '';
    el.lessonPoint.classList.toggle('hidden', !step.point);
    if (LESSONS[lessonKey].grade <= FURIGANA_ALWAYS_GRADE) addFurigana(el.lessonStepView);
  }

  // たしかめ（1問ずつ。こたえると 正かいと わけが 出る）
  // もんだい文と 図（えらぶ ボタンより 上の ぶぶん）
  function lessonQuizTopHTML(q, answered) {
    return `<p class="lesson-quiz-q">${lessonText(q.q)}</p>
      ${q.visual ? `<div class="lesson-quiz-visual${answered ? ' glow-on' : ''}">${lessonVisualHTML(q.visual)}</div>` : ''}`;
  }

  // 図の 高さや えらぶ 数は 問題ごとに ちがう。その たびに ボタンが 上下しないように、
  // この トピックで いちばん 高い 問題に 合わせて 場所を とって おく
  function reserveLessonQuizSpace(quiz) {
    const box = document.createElement('div');
    box.className = 'lesson-quiz-measure';
    box.innerHTML = quiz.map(q => `<div class="lesson-quiz-top">${lessonQuizTopHTML(q)}</div>
      <div class="lesson-quiz-choices">${q.choices.map(c => `<button class="lesson-quiz-choice">${lessonEsc(c)}</button>`).join('')}</div>`).join('');
    if (LESSONS[lessonKey].grade <= FURIGANA_ALWAYS_GRADE) addFurigana(box);
    el.lessonQuiz.appendChild(box);
    ['.lesson-quiz-top', '.lesson-quiz-choices'].forEach(sel => {
      const tallest = Math.max(...[...box.querySelectorAll(sel)].map(n => n.offsetHeight));
      el.lessonQuiz.querySelector(sel).style.minHeight = `${tallest}px`;
    });
    box.remove();
  }

  function renderLessonQuiz() {
    const topic = currentLessonTopic();
    const quiz = (topic && topic.quiz) || [];
    if (!quiz.length) {
      el.lessonQuiz.innerHTML = '';
      return;
    }
    if (lessonQuizIndex >= quiz.length) {
      updatePrestudyBtn(true);
      el.lessonQuiz.innerHTML = `
        <div class="lesson-quiz-done">
          <div class="lesson-quiz-done-emoji">🎉</div>
          <p class="lesson-quiz-done-msg">たしかめ　おわり！　よく　がんばったね。</p>
          <button class="lesson-quiz-again" data-lesson-quiz-again="1">🔄 もういちど</button>
        </div>`;
      return;
    }

    const q = quiz[lessonQuizIndex];
    const picked = lessonQuizPicked;
    const answered = picked !== null;
    const choices = (q.choices || []).map((c, i) => {
      let cls = '';
      if (answered) {
        if (i === q.answer) cls = 'correct';
        else if (i === picked) cls = 'wrong';
        else cls = 'dim';
      }
      return `<button class="lesson-quiz-choice ${cls}" data-choice="${i}" ${answered ? 'disabled' : ''}>${lessonEsc(c)}</button>`;
    }).join('');

    let feedback = '';
    if (answered) {
      feedback = picked === q.answer
        ? '<p class="lesson-quiz-judge ok">⭕ せいかい！</p>'
        : `<p class="lesson-quiz-judge ng">❌ こたえは「${lessonEsc(q.choices[q.answer])}」</p>`;
      // せつめいや 図は 問題ごとに 高さが ちがうので、「つぎ」ボタンは その上に 置く
      const last = lessonQuizIndex + 1 >= quiz.length;
      feedback += `<button class="lesson-quiz-next" data-lesson-quiz-next="1">${last ? 'おわる ▶' : 'つぎの もんだい ▶'}</button>`;
      if (q.explain) feedback += `<p class="lesson-quiz-explain">${lessonText(q.explain)}</p>`;
      if (q.explainVisual) feedback += `<div class="lesson-quiz-visual glow-on">${lessonVisualHTML(q.explainVisual)}</div>`;
    }

    el.lessonQuiz.innerHTML = `
      <div class="lesson-quiz-head">たしかめ　${lessonQuizIndex + 1} / ${quiz.length}</div>
      <div class="lesson-quiz-top">${lessonQuizTopHTML(q, answered)}</div>
      <div class="lesson-quiz-choices">${choices}</div>
      <div class="lesson-quiz-feedback">${feedback}</div>`;
    if (LESSONS[lessonKey].grade <= FURIGANA_ALWAYS_GRADE) addFurigana(el.lessonQuiz);
    reserveLessonQuizSpace(quiz);
  }

  function openLessonScreen(key, topicIndex = 0) {
    const lesson = LESSONS[key];
    if (!lesson) return;
    lessonKey = key;
    lessonTopicIndex = topicIndex;
    lessonPage = 0;
    lessonTap = 0;
    lessonQuizIndex = 0;
    lessonQuizPicked = null;
    // 前に ひらいて いた 題材の たしかめが のこらないように まっさらに する
    // （とちゅうで もどった ときに、つぎの 題材で 前の もんだいが 出て しまうのを ふせぐ）
    el.lessonQuiz.innerHTML = '';
    el.lessonTitle.textContent = `${lesson.icon || '📘'} ${lesson.name}`;
    renderLessonTopicGrid();
    renderLessonStage();
    showScreen(el.manabuLessonScreen);
  }

  // ---------- 問題の まえの べんきょう（まなびのもりの 画面を そのまま つかう） ----------
  let prestudyActive = false;
  let prestudyDone = false;

  function isKanjiQuest(key) {
    return MODE_KIND[key] === 'kanji' || MODE_KIND[key] === 'kanjiWord';
  }

  // かんじ・じゅくごは、これから 出る ものから 5つを 1ページずつ 見せる レッスンに する
  const PRESTUDY_KANJI_COUNT = 5;
  function kanjiPrestudyLesson(key) {
    const isWord = MODE_KIND[key] === 'kanjiWord';
    const steps = state.queue.slice(0, PRESTUDY_KANJI_COUNT).map(q => (isWord ? {
      heading: 'こえに　だして　よもう',
      visual: { type: 'text', text: q.word, big: true, sub: q.reading },
      body: `「${q.reading}」と　よむよ。`,
    } : {
      heading: 'こえに　だして　よもう',
      visual: { type: 'text', text: q.kanji, big: true, sub: q.reading },
      body: q.sentence.replace('＿＿', q.kanji),
    }));
    return {
      key: 'prestudyKanji', icon: '📘',
      name: isWord ? 'じゅくごを　おぼえよう' : 'かんじを　おぼえよう',
      topics: [{ key: 'today', main: '', sub: '', steps }],
    };
  }

  function needsPrestudy(key) {
    return (!!PRESTUDY_TOPICS[key] || isKanjiQuest(key)) && levelInfoForKey(loadHistory(), key).level < PRESTUDY_LEVEL;
  }

  function hasSeenPrestudy(key) {
    return (Number(getState('prestudy_count', {})[key]) || 0) > 0;
  }

  function openPrestudy(key) {
    const topics = PRESTUDY_TOPICS[key] || [['prestudyKanji', 0]];
    const count = Number(getState('prestudy_count', {})[key]) || 0;
    const [learnKey, index] = topics[count % topics.length];
    if (isKanjiQuest(key)) LESSONS.prestudyKanji = kanjiPrestudyLesson(key);
    prestudyActive = true;
    prestudyDone = false;
    document.body.classList.add('prestudy');
    if (learnKey === 'kuku') {
      manabuKukuDan = index;
      openManabuKukuScreen();
    } else if (learnKey === 'hissan') {
      hissanTypeIndex = index;
      hissanProblemIndex = Math.floor(count / topics.length); // おなじ しゅるいでも 数を かえる
      openManabuHissanScreen();
    } else if (learnKey === 'tokei') {
      openManabuTokeiScreen(index);
    } else {
      openLessonScreen(learnKey, index);
    }
    // 「もんだい スタート！」は「まえ／つぎ」の すぐ下に 置く（図の 高さで いちが ずれないように）
    const screen = document.querySelector('.screen.active');
    screen.querySelector('.manabu-nav').after(el.prestudyBtn);
    window.scrollTo(0, 0);
    updatePrestudyBtn();
  }

  // さいごまで すすんだら「もんだい スタート！」を おせるように する
  function updatePrestudyBtn(finished) {
    if (!prestudyActive) return;
    const justDone = finished && !prestudyDone;
    if (justDone) prestudyDone = true;
    el.prestudyBtn.disabled = !prestudyDone;
    el.prestudyBtn.textContent = prestudyDone ? '⚔️ もんだい　スタート！' : '🌲 さいごまで　やったら　もんだい　スタート！';
    if (justDone) el.prestudyBtn.scrollIntoView({ block: 'nearest' });
  }

  function endPrestudy() {
    prestudyActive = false;
    document.body.classList.remove('prestudy');
    showScreen(el.gameScreen);
  }

  // 学習画面の「もどる」。問題の まえの べんきょう中は スタート画面へ もどる
  function leaveLearnScreen() {
    if (prestudyActive) endPrestudy();
    else goToManabiScreen();
  }

  // ---------- かんじずかん ----------
  let selectedZukanKanji = null;
  let selectedZukanGrade = null;

  function renderZukanGradeTabs() {
    const grades = Object.keys(ZUKAN_GRADE_KEY).map(Number);
    el.zukanGradeTabs.innerHTML = grades.map(g => {
      const isActive = g === selectedZukanGrade;
      return `
        <button class="grade-tab-btn ${isActive ? 'active' : ''}" data-grade="${g}">
          ${GRADE_STATUS_LABELS[g]}
        </button>
      `;
    }).join('');
  }

  // ずかんの じょうたい。'got'＝おぼえた／'met'＝であった（出たけど まだ 正かいして いない）／'none'＝まだ
  function zukanState(kanji, stats) {
    if (isKanjiMastered(kanji, stats)) return 'got';
    const st = stats[kanji];
    return st && st.seen > 0 ? 'met' : 'none';
  }

  function renderZukanDetail(entry, stats) {
    if (!entry) {
      el.zukanDetail.classList.add('hidden');
      el.zukanDetail.innerHTML = '';
      return;
    }
    el.zukanDetail.classList.remove('hidden');
    if (!isKanjiMastered(entry.kanji, stats)) {
      const st = stats[entry.kanji] || { seen: 0, correct: 0 };
      el.zukanDetail.innerHTML = st.seen > 0
        ? `<p class="zukan-detail-locked">👀 であった　ことは　あるよ。あと　1かい　せいかいすると　ずかんに　のるよ！（${st.seen}かい　であった）</p>`
        : `<p class="zukan-detail-locked">❓ まだ　であって　いない　かんじ。「かんじ」の　クエストで　さがそう！</p>`;
      return;
    }
    const s = stats[entry.kanji] || { seen: 0, correct: 0 };
    const readings = entry.patterns.map(p => p.reading).join('・');
    const sentences = entry.patterns.map(p => p.sentence.replace('＿＿', entry.kanji)).join('<br>');
    el.zukanDetail.innerHTML = `
      <div class="zukan-detail-kanji">${entry.kanji}</div>
      <p class="zukan-detail-reading">よみかた：${readings}</p>
      <p class="zukan-detail-sentence">${sentences}</p>
      <p class="zukan-detail-stats">せいかい ${s.correct}かい／ぜんぶ ${s.seen}かい</p>
    `;
  }

  function renderZukanScreen() {
    if (selectedZukanGrade === null) selectedZukanGrade = 1;
    renderZukanGradeTabs();
    const dataset = KANJI_DATASETS[ZUKAN_GRADE_KEY[selectedZukanGrade] || 'kanji1'].data;
    const stats = loadKanjiStats();
    const states = dataset.map(d => zukanState(d.kanji, stats));
    const got = states.filter(x => x === 'got').length;
    const met = states.filter(x => x === 'met').length;
    const pct = dataset.length ? Math.round((got / dataset.length) * 100) : 0;
    el.zukanProgress.innerHTML = `
      <span class="zk-head">
        <span class="zk-title">${GRADE_STATUS_LABELS[selectedZukanGrade] || ''}の　かんじ</span>
        <span class="zk-count dot">${got} / ${dataset.length}</span>
      </span>
      <span class="zk-bar"><span class="zk-fill" style="width:${pct}%"></span></span>
      <span class="zk-legend">
        <span>🏆 おぼえた <b class="dot">${got}</b></span>
        <span>👀 であった <b class="dot">${met}</b></span>
        <span>❓ まだ <b class="dot">${dataset.length - got - met}</b></span>
      </span>
      ${got >= dataset.length && dataset.length > 0 ? '<span class="zk-complete">🎊 コンプリート！</span>' : ''}
    `;
    el.zukanProgress.classList.toggle('complete', got >= dataset.length && dataset.length > 0);

    el.zukanGrid.innerHTML = dataset.map((d, i) => {
      const state = states[i];
      const selected = selectedZukanKanji === d.kanji;
      const face = state === 'none' ? '❓' : d.kanji;
      return `
        <div class="zukan-cell zk-${state}${selected ? ' selected' : ''}" data-kanji="${d.kanji}">${face}</div>
      `;
    }).join('');

    const selectedEntry = selectedZukanKanji ? dataset.find(d => d.kanji === selectedZukanKanji) : null;
    renderZukanDetail(selectedEntry, stats);
  }

  // ---------- ならったかんじ とうろく ----------
  let selectedKanjiLearnGrade = null;

  function renderKanjiLearnGradeTabs() {
    const grades = Object.keys(ZUKAN_GRADE_KEY).map(Number);
    el.kanjiLearnGradeTabs.innerHTML = grades.map(g => {
      const isActive = g === selectedKanjiLearnGrade;
      return `
        <button class="grade-tab-btn ${isActive ? 'active' : ''}" data-grade="${g}">
          ${GRADE_STATUS_LABELS[g]}
        </button>
      `;
    }).join('');
  }

  function renderKanjiLearnScreen() {
    if (selectedKanjiLearnGrade === null) selectedKanjiLearnGrade = 1;
    renderKanjiLearnGradeTabs();
    const key = ZUKAN_GRADE_KEY[selectedKanjiLearnGrade] || 'kanji1';
    const dataset = KANJI_DATASETS[key].data;
    const learned = loadKanjiLearned();
    const learnedCount = dataset.filter(d => isKanjiLearned(d.kanji, learned)).length;
    el.kanjiLearnProgress.textContent = `${learnedCount}／${dataset.length}　とうろくした`;
    el.kanjiLearnWarning.classList.toggle('hidden', learnedCount > KANJI_LEARN_MIN_REQUIRED);

    el.kanjiLearnGrid.innerHTML = dataset.map(d => {
      const on = isKanjiLearned(d.kanji, learned);
      return `
        <div class="kanji-learn-cell ${on ? 'on' : ''}" data-kanji="${d.kanji}">${d.kanji}</div>
      `;
    }).join('');
  }

  // かんじモードがとうろく不足でブロックされたとき、その学年のとうろく画面を開く
  function openKanjiLearnScreenForMode(key) {
    selectedKanjiLearnGrade = KANJI_KEY_TO_GRADE[key] || 1;
    renderKanjiLearnScreen();
    showScreen(el.kanjiLearnScreen);
  }

  // ---------- 九九をまなぼう（かけ算のしくみをアニメーションで見せる） ----------
  let manabuKukuDan = 2; // だん（かける数）
  let manabuKukuStep = 1; // いくつぶんか（1〜9）

  // 九九のとなえかた（js/kuku-data.js の表をひく）。表にない組み合わせのときは空文字を返して、
  // 読み方の行ごと出さないようにする（「undefined」と表示されるのをふせぐ）。
  // となえかたを［しし, じゅうろく］の ように、式の ぶぶんと こたえの ぶぶんに 分ける
  function kukuYomiParts(dan, step) {
    const yomi = (typeof KUKU_YOMI !== 'undefined' && KUKU_YOMI[dan] && KUKU_YOMI[dan][step]) || '';
    if (yomi.includes('　')) return yomi.split('　');
    const digit = ['', 'いち', 'に', 'さん', 'し', 'ご', 'ろく', 'しち', 'はち', 'く'];
    const total = dan * step;
    const tens = Math.floor(total / 10);
    const answer = (tens > 1 ? digit[tens] : '') + (tens ? 'じゅう' : '') + digit[total % 10];
    return yomi.endsWith(answer) ? [yomi.slice(0, -answer.length), answer] : [yomi, ''];
  }

  function kukuYomi(dan, step) {
    return kukuYomiParts(dan, step).join('　').trim();
  }

  function renderManabuDanGrid() {
    el.manabuDanGrid.innerHTML = Array.from({ length: 9 }, (_, i) => i + 1).map(dan => `
      <button class="manabu-dan-btn ${dan === manabuKukuDan ? 'active' : ''}" data-dan="${dan}">${dan}</button>
    `).join('');
  }

  // 九九の答えぶんの数字がパッと出るのではなく、少しずつ増えて見えるようにするアニメーション
  function animateManabuTotal(elm, from, to) {
    const duration = 300;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      elm.textContent = Math.round(from + (to - from) * t);
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderManabuKukuStage() {
    const dan = manabuKukuDan;
    const step = manabuKukuStep;
    const total = dan * step;
    const prevTotal = Math.max(0, dan * (step - 1));

    el.manabuDanHeading.textContent = `${dan}のだん`;
    el.manabuStepLabel.textContent = `${dan} × ${step}`;
    el.manabuPrevBtn.disabled = step <= 1;
    el.manabuNextBtn.disabled = step >= 9;
    updatePrestudyBtn(step >= 9);

    el.manabuGroups.innerHTML = Array.from({ length: step }, (_, i) => {
      const isNew = i === step - 1;
      const dots = Array.from({ length: dan }, () => '<span class="manabu-dot"></span>').join('');
      return `<div class="manabu-group${isNew ? ' manabu-group-new' : ''}">${dots}</div>`;
    }).join('');

    const sumParts = Array.from({ length: step }, () => dan).join(' ＋ ');
    const yomi = kukuYomi(dan, step);
    el.manabuEquation.innerHTML = `
      <div class="manabu-sum">${sumParts} ＝ <span class="manabu-total-sum">${total}</span></div>
      <div class="manabu-formula">${dan} × ${step} = <span class="manabu-total">${prevTotal}</span></div>
      ${yomi ? `<div class="manabu-yomi">🗣 ${yomi}</div>` : ''}
    `;
    animateManabuTotal(el.manabuEquation.querySelector('.manabu-total'), prevTotal, total);
  }

  function openManabuKukuScreen() {
    manabuKukuStep = 1;
    renderManabuDanGrid();
    renderManabuKukuStage();
    showScreen(el.manabuKukuScreen);
  }

  // ---------- ひっ算をまなぼう（よこの式→たてに ならべる→一のくらい→十のくらい、の順に見せる） ----------
  // ステップの ならびは hissanPhases。くり上がり・くり下がりが あると、そこを 1つずつ 見せる ぶん ふえる。
  // マス目は「まだ書いていないところ」も空マスとして先に出しているので、
  // ステップが進んでも画面の高さが変わらない（＝「つぎ」ボタンの位置がずれない）。
  //   yoko:よこの式 tate:たてに ならべる cant:ひけない give:となりから 10 もらう break:10こに ばらす
  //   sum:一のくらいを あわせる carry:10こで ぼう1本に する ones:一のくらい tens:十のくらい done:こたえ
  function hissanPhases(q) {
    const middle = q.borrow ? ['cant', 'give', 'break', 'ones'] : (q.carry ? ['sum', 'carry'] : ['ones']);
    return ['yoko', 'tate', ...middle, 'tens', 'done'];
  }
  let hissanTypeIndex = 0;    // もんだいのしゅるい（たしざん／ひきざん × くり上がりあり／なし）
  let hissanProblemIndex = 0; // そのしゅるいの中の何問め（「べつの もんだい」でふえる）
  let hissanStep = 1;

  function hissanTypes() {
    return typeof HISSAN_DATA === 'undefined' ? [] : HISSAN_DATA;
  }

  function hissanCurrent() {
    const types = hissanTypes();
    if (types.length === 0) return null;
    const type = types[hissanTypeIndex] || types[0];
    const [a, b] = type.problems[hissanProblemIndex % type.problems.length];
    return hissanParts(a, b, type.op === '+');
  }

  function renderHissanTypeGrid() {
    el.hissanTypeGrid.innerHTML = hissanTypes().map((t, i) => `
      <button class="hissan-type-btn ${i === hissanTypeIndex ? 'active' : ''}" data-index="${i}">
        <span class="hissan-type-main">${t.label}</span>
        <span class="hissan-type-sub">${t.sub}</span>
      </button>
    `).join('');
  }

  // マス目は はじめから たての 形で 作り、ステップ1では CSS（.yoko）で 数字を よこ1れつに ずらして おく。
  // ステップ2で .yoko を はずすと、数字が 自分の マスへ うごく（うごかす ために 作りなおさない）。
  function renderHissanBoard(q) {
    const board = el.hissanBoard;
    const slide = hissanStep === 2 && board.classList.contains('yoko');
    board.classList.toggle('yoko', hissanStep === 1);
    board.classList.toggle('kurai', hissanStep <= 2);
    if (slide) return;
    const phases = hissanPhases(q);
    const phase = phases[hissanStep - 1];
    const from = (name) => phases.includes(name) && hissanStep > phases.indexOf(name);
    const answerHTML = (name, digit) =>
      (from(name) ? `<span class="${phase === name ? 'hissan-pop' : ''}">${digit}</span>` : '');
    board.innerHTML = hissanCellsHTML(q, {
      active: { cant: 'ones', give: 'tens', break: 'ones', sum: 'ones', carry: 'ones', ones: 'ones', tens: 'tens' }[phase],
      memo: phase === 'give' ? 'give' : from('carry') || from('break'),
      onesHTML: answerHTML(q.carry ? 'carry' : 'ones', q.ansOnes),
      tensHTML: answerHTML('tens', q.ansTens),
    });
    // メモは 書いた ときだけ はずむ（ステップが すすむ たびに はずむと、そこへ 目が いって しまう）
    board.querySelectorAll('.hissan-carry, .hissan-borrow').forEach(memo => {
      const now = phase === 'carry' || phase === (memo.closest('.hissan-cell') === board.children[5] ? 'break' : 'give');
      memo.classList.toggle('hissan-pop', now);
    });
    board.classList.toggle('cant', phase === 'cant');
  }

  // ---- ひっ算の となりの 絵（10の ぼうと ばら） ----
  // ブロックは 1こずつ 別の <rect>。ぼうは 10こを たてに つないだ もので、ばらすと その 10こが そのまま ちらばる。
  // 場所だけを 書きかえて、うごきは CSS の transition に まかせる（「まえ」で もどっても うごく）。
  // 左（x 0〜94）が 十のくらい、右（x 100〜168）が 一のくらい。
  function hissanPicUnits(q, phase) {
    const phases = hissanPhases(q);
    const from = (name) => phases.includes(name) && phases.indexOf(phase) >= phases.indexOf(name);
    const units = [];
    // ぼう：col ばんめの 列の、top から 下へ 10こ
    const stick = (col, top, cls) => {
      for (let i = 0; i < 10; i++) units.push({ x: 2 + col * 10.2, y: top + i * 7, s: 1, cls, wait: 0 });
    };
    // ばら：1だん 5こ。slot は 左上から かぞえた 番号
    const loose = (slot, top, cls, wait = 0) =>
      units.push({ x: 103 + (slot % 5) * 13, y: top + Math.floor(slot / 5) * 13, s: 1.55, cls, wait });

    if (q.isAdd) {
      const joined = from('sum') || from('ones');
      const hot = phase === 'sum' || phase === 'ones' ? ' hot' : '';
      const tensHot = phase === 'tens' ? ' hot' : '';
      const row = from('tens');
      for (let i = 0; i < q.aTens; i++) stick(i, row ? 74 : 34, 'a' + tensHot);
      for (let i = 0; i < q.bTens; i++) stick(row ? q.aTens + (q.carry ? 1 : 0) + i : i, row ? 74 : 118, 'b' + tensHot);
      for (let i = 0; i < q.aOnes + q.bOnes; i++) {
        const cls = (i < q.aOnes ? 'a' : 'b') + hot;
        if (from('carry') && i < 10) {
          // 10こ あつまって ぼうに なり、十のくらいへ
          units.push({ x: 2 + q.aTens * 10.2, y: (row ? 74 : 34) + i * 7, s: 1, cls: 'ten' + tensHot, wait: i * 30 });
        } else if (joined) {
          loose(i, 84, cls);
        } else {
          loose(i < q.aOnes ? i : i - q.aOnes, i < q.aOnes ? 56 : 140, cls);
        }
      }
      return units;
    }

    const gaveIndex = q.borrow ? q.aTens - 1 : -1;
    const tensLeft = q.aTens - (q.borrow ? 1 : 0);
    const broken = from('break');
    for (let i = 0; i < q.aTens; i++) {
      if (i === gaveIndex && from('give')) {
        for (let k = 0; k < 10; k++) {
          const gone = from('ones') && k >= 10 - q.bOnes;
          if (broken) loose(k, 74, 'ten' + (gone ? ' gone' : ''), phase === 'break' ? k * 40 : 0);
          else units.push({ x: 131, y: 46 + k * 7, s: 1, cls: 'ten', wait: 0 });
        }
      } else {
        stick(i, 74, 'a' + (from('tens') && i >= tensLeft - q.bTens ? ' gone' : ''));
      }
    }
    for (let i = 0; i < q.aOnes; i++) {
      const gone = !q.borrow && from('ones') && i >= q.aOnes - q.bOnes;
      loose(i, q.borrow ? 124 : 96, 'a' + (phase === 'cant' ? ' hot' : '') + (gone ? ' gone' : ''));
    }
    return units;
  }

  function renderHissanPic(q) {
    const phase = hissanPhases(q)[hissanStep - 1];
    const units = hissanPicUnits(q, phase);
    const key = `${q.a}${q.isAdd ? '+' : '-'}${q.b}`;
    if (el.hissanPic.dataset.key !== key) {
      el.hissanPic.dataset.key = key;
      el.hissanPic.innerHTML = `
        <svg viewBox="0 0 170 206" role="img" aria-label="10の ぼうと ばらの 絵">
          <text x="47" y="18">10の　ぼう</text><text x="134" y="18">ばら</text>
          <line x1="97" y1="26" x2="97" y2="190" />
          ${units.map(() => '<rect width="6.2" height="6.2" rx="1.4" />').join('')}
          <text x="47" y="204" class="n"></text><text x="134" y="204" class="n"></text>
        </svg>`;
    }
    const rects = el.hissanPic.querySelectorAll('rect');
    units.forEach((u, i) => {
      rects[i].setAttribute('class', u.cls);
      rects[i].style.transform = `translate(${u.x.toFixed(1)}px, ${u.y}px) scale(${u.s})`;
      rects[i].style.transitionDelay = `${u.wait}ms`;
    });
    // いま 何本・何こ あるか（とちゅうの ぼうは、ばらすまで 数えない）
    const left = units.filter(u => !u.cls.includes('gone'));
    const counts = el.hissanPic.querySelectorAll('.n');
    const sticks = left.filter(u => u.s === 1 && u.x < 97).length / 10;
    const moving = left.some(u => u.s === 1 && u.x > 97);
    const ones = left.filter(u => u.s !== 1).length;
    counts[0].textContent = `${sticks}本`;
    counts[1].textContent = moving ? `10と ${ones}こ` : `${ones}こ`;
  }

  // ステップごとの説明文。画面の 文字は すくなく、1つの ステップで 1つの ことだけ 言う
  function hissanExplainText(q) {
    const sign = q.isAdd ? '＋' : '－';
    const tensNow = q.aTens - (q.borrow ? 1 : 0);
    switch (hissanPhases(q)[hissanStep - 1]) {
      case 'yoko':
        return `いつもの　${q.isAdd ? 'たしざん' : 'ひきざん'}だね。<br>「つぎ」で　<strong>ひっ算</strong>に　へんしん！`;
      case 'tate':
        return 'これが　<strong>ひっ算</strong>！<br><strong>くらいを　そろえて</strong>　たてに　かくよ。';
      case 'cant':
        return `一のくらいから　けいさんするよ。<br>${q.aOnes} － ${q.bOnes} は　<strong>ひけない！</strong>`;
      case 'give':
        return `となりから　<strong>10</strong>　もらおう。<br>十のくらいは　${q.aTens} → <strong>${tensNow}</strong>`;
      case 'break':
        return `もらった　10と　${q.aOnes}で<br><strong>${10 + q.aOnes}</strong>　に　なった！`;
      case 'sum':
        return `一のくらいから　けいさんするよ。<br>${q.aOnes} ＋ ${q.bOnes} ＝ <strong>${q.aOnes + q.bOnes}</strong>`;
      case 'carry':
        return `10こで　<strong>ぼう　1本</strong>に　して　となりへ。<br>のこりは　<strong>${q.ansOnes}</strong>`;
      case 'ones':
        return q.borrow
          ? `これなら　ひける！<br>${10 + q.aOnes} － ${q.bOnes} ＝ <strong>${q.ansOnes}</strong>`
          : `一のくらいから　けいさんするよ。<br>${q.aOnes} ${sign} ${q.bOnes} ＝ <strong>${q.ansOnes}</strong>`;
      case 'tens':
        return `つぎは　十のくらい。<br>${q.carry ? '1 ＋ ' : ''}${tensNow} ${sign} ${q.bTens} ＝ <strong>${q.ansTens}</strong>`;
      default:
        return `🎉 できた！<br>${q.a} ${sign} ${q.b} ＝ <strong>${q.answer}</strong>`;
    }
  }

  function renderHissanStage() {
    const q = hissanCurrent();
    if (!q) return;
    const stepCount = hissanPhases(q).length;
    el.hissanProblem.textContent = `${q.a} ${q.isAdd ? '＋' : '－'} ${q.b} を　ひっ算で　とこう`;
    el.hissanStepLabel.textContent = `ステップ ${hissanStep} / ${stepCount}`;
    el.hissanPrevBtn.disabled = hissanStep <= 1;
    el.hissanNextBtn.disabled = hissanStep >= stepCount;
    updatePrestudyBtn(hissanStep >= stepCount);
    el.hissanBoard.classList.toggle('done', hissanStep >= stepCount);
    renderHissanBoard(q);
    renderHissanPic(q);
    el.hissanExplain.innerHTML = hissanExplainText(q);
  }

  function openManabuHissanScreen() {
    hissanStep = 1;
    renderHissanTypeGrid();
    renderHissanStage();
    showScreen(el.manabuHissanScreen);
  }

  // ---------- とけいをまなぼう（2年生・はりのやくそく〜じかんのけいさんを　アニメで見せる） ----------
  // 画面の作りは「九九」「ひっ算」とそろえてある。ナビ（まえ／つぎ）は時計より上にあるので、
  // 針や説明の行数がかわってもボタンの位置はずれない。
  // 針の位置は「12時ちょうど＝0」からの“のべ分数”で持つ（720でわったあまりが じこく）。
  // こうしておくと、11じ40ぷんの45ふんごのように12をまたぐときも、針が前まわりにぐるっと回る。
  const TOKEI_TOPICS = [
    { key: 'hari',  main: 'はりの　やくそく',      sub: 'みじかい・ながい',   steps: 4,  detailed: false },
    { key: 'five',  main: '5ふんごとの　よみかた', sub: 'ちょうしん　×　5',   steps: 12, detailed: false },
    { key: 'one',   main: '1ぷんごとの　よみかた', sub: 'めもりを　かぞえる', steps: 6,  detailed: true },
    { key: 'calc',  main: '○ふんご・○ふんまえ',   sub: 'はりを　うごかす',   steps: 6,  detailed: true },
  ];

  // 「1ぷんごと」で見せる れい（5のかたまり＋あまり で よむ れんしゅう）
  const TOKEI_ONE_EXAMPLES = [
    { hour: 2, minute: 3 }, { hour: 2, minute: 8 }, { hour: 2, minute: 13 },
    { hour: 2, minute: 27 }, { hour: 2, minute: 41 }, { hour: 2, minute: 56 },
  ];
  // 「○ふんご・○ふんまえ」で見せる れい（60をこえる・0をわる の両方が出るようにえらんである）
  // ずらす 分は、じっさいの 問題（CLOCK_CALC_DELTAS＝±5〜±30）に 出る ものだけに する。
  // 学習で 練習した 「40ふんご」が 問題には 出ない、という ちぐはぐを ふせぐため。
  const TOKEI_CALC_EXAMPLES = [
    { hour: 3, minute: 30, delta: 30 },   // ちょうど60ぷん＝1じかん
    { hour: 9, minute: 50, delta: 30 },   // 60を こえる
    { hour: 7, minute: 10, delta: -20 },  // 0を わる（じを 1つ もどす）
    { hour: 1, minute: 45, delta: 30 },   // 60を こえる
    { hour: 5, minute: 5, delta: -15 },   // 0を わる
    { hour: 11, minute: 45, delta: 30 },  // 12を またぐ
  ];

  let tokeiTopicIndex = 0;
  let tokeiStep = 1;
  let tokeiFaceKey = '';      // いま描いてある文字ばんの種類。話題がかわったときだけ描きなおす
  let tokeiHandsTotal = 0;    // いま針が指している位置（のべ分数）
  let tokeiAnimFrame = null;
  let tokeiRevealTimer = null;

  // のべ分数から「○じ○ふん」の見出しをつくる（12でわったあまりが じ、0じは12じ）
  function tokeiReadLabel(total) {
    const wrapped = ((Math.round(total) % 720) + 720) % 720;
    const hour = Math.floor(wrapped / 60) === 0 ? 12 : Math.floor(wrapped / 60);
    return timeLabelMin(hour, wrapped % 60);
  }

  // 学習用の大きい時計。針は1本の縦線（12時＝0度）として描いておき、あとから
  // JSで transform の rotate を書きかえて回す（renderClockSetSVG と同じやり方）。
  // 分の数字（0・5・10…）はいつも描いておき、出すかどうかはCSSのクラスで切りかえる
  // （ステップごとに描きなおすと、針のアニメーションがリセットされてしまうため）。
  function renderTokeiFaceSVG(detailed) {
    const cx = 120, cy = 120, r = 98;
    let ticks = '';
    for (let i = 0; i < 60; i++) {
      const isFive = i % 5 === 0;
      if (!detailed && !isFive) continue;
      const a = (i * 6 - 90) * Math.PI / 180;
      const inner = r - (isFive ? 13 : 7);
      const x1 = cx + inner * Math.cos(a), y1 = cy + inner * Math.sin(a);
      const x2 = cx + (r - 2) * Math.cos(a), y2 = cy + (r - 2) * Math.sin(a);
      ticks += `<line class="tokei-tick${isFive ? ' five' : ''}" data-tick="${i}"`
        + ` x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`;
    }
    let nums = '';
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 - 90) * Math.PI / 180;
      const nx = cx + (r - 30) * Math.cos(a), ny = cy + (r - 30) * Math.sin(a);
      const mx = cx + (r + 17) * Math.cos(a), my = cy + (r + 17) * Math.sin(a);
      nums += `<text class="tokei-num" data-num="${i}" x="${nx.toFixed(1)}" y="${(ny + 7).toFixed(1)}" text-anchor="middle">${i}</text>`;
      nums += `<text class="tokei-min-num" data-num="${i}" x="${mx.toFixed(1)}" y="${(my + 4).toFixed(1)}" text-anchor="middle">${(i * 5) % 60}</text>`;
    }
    return `
      <svg viewBox="0 0 240 240">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#333" stroke-width="4" />
        ${ticks}
        ${nums}
        <line class="tokei-hour-hand" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 56}" />
        <line class="tokei-minute-hand" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 86}" />
        <circle cx="${cx}" cy="${cy}" r="6" fill="#333" />
      </svg>
    `;
  }

  function setTokeiHands(total) {
    const hourHand = el.tokeiFace.querySelector('.tokei-hour-hand');
    const minuteHand = el.tokeiFace.querySelector('.tokei-minute-hand');
    if (!hourHand || !minuteHand) return;
    hourHand.setAttribute('transform', `rotate(${total * 0.5} 120 120)`);
    minuteHand.setAttribute('transform', `rotate(${total * 6} 120 120)`);
  }

  function stopTokeiAnim() {
    if (tokeiAnimFrame) { cancelAnimationFrame(tokeiAnimFrame); tokeiAnimFrame = null; }
    if (tokeiRevealTimer) { clearTimeout(tokeiRevealTimer); tokeiRevealTimer = null; }
  }

  // 針を fromTotal から toTotal まで、毎フレーム角度を計算して自前で回す。
  // 1じかんぶん動くのに1000msのペース。5ふんだけ動くときは速すぎるので下げどまりをつける。
  function animateTokeiHands(fromTotal, toTotal, onDone) {
    if (tokeiAnimFrame) { cancelAnimationFrame(tokeiAnimFrame); tokeiAnimFrame = null; }
    const diff = Math.abs(toTotal - fromTotal);
    const duration = diff === 0 ? 0 : Math.max(280, diff * (1000 / 60));
    const start = performance.now();
    function tick(now) {
      const t = duration > 0 ? Math.min(1, (now - start) / duration) : 1;
      // おわりぎわをゆっくりにして、止まる場所を目で追えるようにする
      const eased = 1 - Math.pow(1 - t, 3);
      setTokeiHands(fromTotal + (toTotal - fromTotal) * eased);
      if (t < 1) { tokeiAnimFrame = requestAnimationFrame(tick); return; }
      tokeiAnimFrame = null;
      if (onDone) onDone();
    }
    tokeiAnimFrame = requestAnimationFrame(tick);
  }

  function highlightTokeiNum(num) {
    el.tokeiFace.querySelectorAll('.on').forEach(n => n.classList.remove('on'));
    if (!num) return;
    el.tokeiFace.querySelectorAll(`.tokei-num[data-num="${num}"], .tokei-min-num[data-num="${num}"]`)
      .forEach(n => n.classList.add('on'));
  }

  // 「1ぷんごと」で、かぞえた こまかい めもりを じゅんばんに 光らせる
  function highlightTokeiTicks(indices) {
    el.tokeiFace.querySelectorAll('.tokei-tick.counted').forEach(t => {
      t.classList.remove('counted');
      t.style.animationDelay = '';
    });
    (indices || []).forEach((i, k) => {
      const t = el.tokeiFace.querySelector(`.tokei-tick[data-tick="${i}"]`);
      if (!t) return;
      t.style.animationDelay = `${(k * 0.12).toFixed(2)}s`;
      t.classList.add('counted');
    });
  }

  // ステップ1つぶんの中身（針の位置・見出し・よみかた・せつめい）をつくる
  function tokeiStepData(topicKey, step) {
    if (topicKey === 'hari') {
      const base = 3 * 60;
      if (step === 1) {
        return {
          total: base, focus: 'hour',
          question: 'みじかい　はり　＝　なん時',
          readout: timeLabelMin(3, 0),
          explain: 'みじかくて　ふとい　はりは、<b>なん時</b>かを　おしえてくれるよ。いまは「3」を　さしているから　3じ。',
        };
      }
      if (step === 2) {
        return {
          total: base, focus: 'minute', highlightNum: 12,
          question: 'ながい　はり　＝　なん分',
          readout: timeLabelMin(3, 0),
          explain: 'ながくて　ほそい　はりは、<b>なん分</b>かを　おしえてくれるよ。「12」を　さしているときは　0ふん＝「ちょうど」。',
        };
      }
      if (step === 3) {
        return {
          total: base + 60, focus: 'minute',
          question: 'ながい　はりが　1まわり　すると…',
          readout: timeLabelMin(4, 0),
          explain: 'ながい　はりの　<b>1まわり＝60ぷん＝1じかん</b>。そのあいだに　みじかい　はりは「3」から「4」へ　1つぶん　すすむよ。',
        };
      }
      return {
        total: base + 60, highlightNum: 4,
        question: 'まとめ',
        readout: timeLabelMin(4, 0),
        explain: 'みじかい　はり＝なん時、ながい　はり＝なん分。みじかい　はりが　つぎの　すうじに　つくまでが　1じかんだよ。',
      };
    }

    if (topicKey === 'five') {
      const minute = (step - 1) * 5;
      const num = step === 1 ? 12 : step - 1;
      return {
        total: 3 * 60 + minute, focus: 'minute', highlightNum: num, showMinNums: true,
        question: 'ちょうしんの　すうじ　×　5　＝　なん分',
        readout: timeLabelMin(3, minute),
        explain: minute === 0
          ? 'ながい　はりが「12」の　ときは　<b>0ふん</b>。「3じ　ちょうど」と　よむよ。'
          : `ながい　はりが「${num}」だから　<b>5　×　${num}　＝　${minute}</b>。だから　${timeLabelMin(3, minute)}。`,
      };
    }

    if (topicKey === 'one') {
      const ex = TOKEI_ONE_EXAMPLES[step - 1];
      const base = Math.floor(ex.minute / 5) * 5;
      const rest = ex.minute % 5;
      const num = base === 0 ? 12 : base / 5;
      const ticks = Array.from({ length: rest }, (_, i) => base + i + 1);
      return {
        total: ex.hour * 60 + ex.minute, focus: 'minute', highlightNum: num, showMinNums: true,
        countTicks: ticks,
        question: 'こまかい　めもりを　かぞえよう',
        readout: timeLabelMin(ex.hour, ex.minute),
        explain: rest === 0
          ? `ながい　はりは　ちょうど「${num}」。だから　<b>${minuteCountLabel(base)}</b>だよ。`
          : base === 0
            ? `ながい　はりは「12」から　めもり　<b>${rest}つ</b>ぶん。だから　<b>${minuteCountLabel(ex.minute)}</b>で　${timeLabelMin(ex.hour, ex.minute)}。`
            : `「${num}」までで　<b>${minuteCountLabel(base)}</b>、そこから　めもり　<b>${rest}つ</b>ぶん。${base}　＋　${rest}　＝　<b>${ex.minute}</b>　で　${timeLabelMin(ex.hour, ex.minute)}。`,
      };
    }

    const ex = TOKEI_CALC_EXAMPLES[step - 1];
    const startTotal = ex.hour * 60 + ex.minute;
    const endTotal = startTotal + ex.delta;
    const sum = ex.minute + ex.delta;
    let explain;
    if (ex.delta >= 0) {
      if (sum === 60) {
        explain = `${minuteCountLabel(ex.minute)}　＋　${minuteCountLabel(ex.delta)}　＝　60。<b>60ぷんで　1じかん</b>だから、ぴったり　${tokeiReadLabel(endTotal)}。`;
      } else if (sum > 60) {
        explain = `${minuteCountLabel(ex.minute)}　＋　${minuteCountLabel(ex.delta)}　＝　${sum}。<b>60を　こえた</b>ので　じが　1つ　すすんで、のこりの　${minuteCountLabel(sum - 60)}で　${tokeiReadLabel(endTotal)}。`;
      } else {
        explain = `${minuteCountLabel(ex.minute)}　＋　${minuteCountLabel(ex.delta)}　＝　${sum}。じは　そのままで　${tokeiReadLabel(endTotal)}。`;
      }
    } else if (sum < 0) {
      explain = `${minuteCountLabel(ex.minute)}　－　${minuteCountLabel(-ex.delta)}　は　たりないので、じを　1つ　もどして　<b>60ぷん　かりてくる</b>。${ex.minute + 60}　－　${-ex.delta}　＝　${sum + 60}　で　${tokeiReadLabel(endTotal)}。`;
    } else {
      explain = `${minuteCountLabel(ex.minute)}　－　${minuteCountLabel(-ex.delta)}　＝　${sum}。じは　そのままで　${tokeiReadLabel(endTotal)}。`;
    }
    return {
      total: endTotal, startTotal, focus: 'minute', showMinNums: true,
      question: `${timeLabelMin(ex.hour, ex.minute)}の　${clockCalcDeltaLabel(ex.delta)}は？`,
      readout: tokeiReadLabel(endTotal),
      explain,
    };
  }

  function renderTokeiTopicGrid() {
    el.tokeiTopicGrid.innerHTML = TOKEI_TOPICS.map((t, i) => `
      <button class="hissan-type-btn ${i === tokeiTopicIndex ? 'active' : ''}" data-index="${i}">
        <span class="hissan-type-main">${t.main}</span>
        <span class="hissan-type-sub">${t.sub}</span>
      </button>
    `).join('');
  }

  // こたえの文字を　ぽんと　出しなおす（同じクラスを付けかえるだけだと2回めからアニメが動かないので、
  // いちど消してからレイアウトを読みなおして付けなおす）
  function popTokeiReadout() {
    el.tokeiReadout.classList.remove('pop');
    void el.tokeiReadout.offsetWidth;
    el.tokeiReadout.classList.add('pop');
  }

  function renderTokeiStage() {
    stopTokeiAnim();
    const topic = TOKEI_TOPICS[tokeiTopicIndex];
    const data = tokeiStepData(topic.key, tokeiStep);

    el.tokeiStepLabel.textContent = `ステップ ${tokeiStep} / ${topic.steps}`;
    el.tokeiPrevBtn.disabled = tokeiStep <= 1;
    el.tokeiNextBtn.disabled = tokeiStep >= topic.steps;
    updatePrestudyBtn(tokeiStep >= topic.steps);
    el.tokeiQuestion.textContent = data.question;
    el.tokeiExplain.innerHTML = data.explain;

    // 文字ばん（こまかい目もりの有無）は話題ごとにちがうので、話題がかわったときだけ描きなおす
    const freshFace = tokeiFaceKey !== topic.key;
    if (freshFace) {
      el.tokeiFace.innerHTML = renderTokeiFaceSVG(topic.detailed);
      tokeiFaceKey = topic.key;
    }
    el.tokeiFace.classList.toggle('show-min-nums', !!data.showMinNums);
    el.tokeiFace.classList.toggle('focus-hour', data.focus === 'hour');
    el.tokeiFace.classList.toggle('focus-minute', data.focus === 'minute');
    highlightTokeiNum(data.highlightNum);
    highlightTokeiTicks(data.countTicks);

    if (data.startTotal !== undefined) {
      // 「○ふんご」は、はじめの じこくを 見せてから 針を うごかして、止まってから こたえを出す
      tokeiHandsTotal = data.startTotal;
      setTokeiHands(tokeiHandsTotal);
      el.tokeiReadout.textContent = '？';
      el.tokeiReadout.classList.add('thinking');
      tokeiRevealTimer = setTimeout(() => {
        tokeiRevealTimer = null;
        tokeiHandsTotal = data.total;
        animateTokeiHands(data.startTotal, data.total, () => {
          el.tokeiReadout.textContent = data.readout;
          el.tokeiReadout.classList.remove('thinking');
          popTokeiReadout();
        });
      }, 700);
      return;
    }

    el.tokeiReadout.textContent = data.readout;
    el.tokeiReadout.classList.remove('thinking');
    popTokeiReadout();
    if (freshFace) {
      setTokeiHands(data.total);
    } else {
      animateTokeiHands(tokeiHandsTotal, data.total);
    }
    tokeiHandsTotal = data.total;
  }

  function openManabuTokeiScreen(topicIndex = 0) {
    tokeiTopicIndex = topicIndex;
    tokeiStep = 1;
    tokeiFaceKey = '';
    renderTokeiTopicGrid();
    renderTokeiStage();
    showScreen(el.manabuTokeiScreen);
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

  // お金の数字をfromからtoまでカウントアップ表示する
  function animateMoneyCountUp(fromValue, toValue, durationMs, targetEl) {
    const diff = toValue - fromValue;
    if (diff <= 0) { targetEl.textContent = `¥${toValue}`; return; }
    const startTime = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      targetEl.textContent = `¥${Math.round(fromValue + diff * progress)}`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // けっか画面：かくとくしたお金が「もちがね」に入っていくアニメーション＋カウントアップ音
  function animateMoneyGain(earned, fromBalance, toBalance) {
    el.resultMoneySection.classList.remove('hidden');
    el.resultEarnedValue.textContent = earned;
    el.resultBalanceValue.textContent = `¥${fromBalance}`;
    el.resultCoin.classList.remove('fly');
    el.resultChest.classList.remove('open');
    el.resultChest.textContent = '📦';

    if (earned <= 0) return;

    // たからばこが ゆれて → ひらいて → 中から コインが とぶ
    requestAnimationFrame(() => el.resultChest.classList.add('open'));
    setTimeout(() => { el.resultChest.textContent = '🎁'; }, 260);
    requestAnimationFrame(() => el.resultCoin.classList.add('fly'));
    setTimeout(() => {
      ensureAudio();
      playMoneyCountSound(0.8);
      animateMoneyCountUp(fromBalance, toBalance, 800, el.resultBalanceValue);
      el.resultBalanceRow.classList.add('pulse');
      setTimeout(() => el.resultBalanceRow.classList.remove('pulse'), 800);
    }, 450);
  }

  function endGame() {
    clearDelayedHints();
    if (MODE_KIND[state.key] === 'kukuYomi' && !finishKukuDan()) return;
    if (state.key === 'review') {
      endReviewGame();
      return;
    }
    el.retryBtn.classList.remove('hidden');
    const seconds = Math.round((Date.now() - state.startTime) / 100) / 10;
    renderResultQuestHeader(state.key, state.correct, state.total);
    const { emoji, title, detail } = MODE_KIND[state.key] === 'kukuYomi'
      ? { emoji: '🗣', title: 'きょうの　ノルマ　たっせい！', detail: '1〜9のだん、ぜんぶ　よめたね！' }
      : getResultMessage(state.correct, state.total);
    el.resultEmoji.textContent = emoji;
    el.resultTitle.textContent = title;
    const prevBest = bestForKey(loadHistory(), state.key);
    const improved = prevBest === null || state.correct > prevBest;
    const isNumberMode = MODE_KIND[state.key] === 'number';
    const prevFastest = isNumberMode ? fastestTimeForKey(loadHistory(), state.key) : null;
    const isNewSpeedBest = isNumberMode && (prevFastest === null || seconds < prevFastest);
    const balanceBefore = getMoneyBalance();
    // きろくと、この回のパラメータは おなじ id でそろえる（きろくをけしたら ポイントもけせるように）
    const roundId = makeId();
    flushItemStats(); // この回の「にがて」のせいせきを クラウドへ
    // Lv.や そうびが 上がったかを 見るため、きろくを 足す まえの じょうたいを ひかえて おく
    // （loadHistory() は 中み そのものを 返すので、slice() で うつしを とる）
    const historyBefore = loadHistory().slice();
    const levelBefore = levelInfoForKey(historyBefore, state.key).level;
    const tierBefore = avatarTierFor(equipmentInfo(historyBefore, selectedHomeGrade));
    saveHistoryEntry({ id: roundId, date: new Date().toISOString(), key: state.key, correct: state.correct, total: state.total, seconds });
    saveRoundDetails(roundId, state.key, state.details);
    renderResultRewards(state.key, levelBefore, tierBefore);
    // 今回もらえるお金は、きろくから計算しなおすのではなく、わかっている額をそのまま加算する。
    // ときおわったぶんの5円＋（たしざん・ひきざんで自己ベストを出したときだけ）スピードボーナス。
    const earnedThisRound = MONEY_PER_ROUND + (isNewSpeedBest ? SPEED_BONUS_AMOUNT : 0);
    addMoneyEntry('earn', earnedThisRound, state.key);
    const balanceAfter = getMoneyBalance();
    el.resultDetail.textContent = improved && MODE_KIND[state.key] !== 'kukuYomi' ? `${detail} （ベストきろく更新！）` : detail;
    el.resultTime.textContent = isNumberMode
      ? `かかった時間: ${seconds}秒${isNewSpeedBest ? `　⚡自己ベスト更新！+${SPEED_BONUS_AMOUNT}円` : ''}`
      : '';
    const paramResult = awardRoundParams(state.key, state.paramPoints[state.key] || 0, state.correct === state.total, roundId);
    renderResultParam(paramResult);
    renderMistakes();
    showScreen(el.resultScreen);
    animateMoneyGain(earnedThisRound, balanceBefore, balanceAfter);
  }

  // 復習はいろいろなモードが混ざるので、きろく・おかねは増やさない
  // （もういちど同じ問題を出しなおしているだけで、新しい記録ではないため）。
  // 六角形のパラメータだけは、といた問題それぞれの もとのモードの軸に ちゃんと たまるように 加算する
  //（まとめて1行にはできない＝モードごとに grade・axis が ちがう ことが あるため、
  //  key ごとに べつの行として 保存する。復習の行は きろくとひもづかないので、roundId は 共有しない）。
  function endReviewGame() {
    const { emoji, title, detail } = getResultMessage(state.correct, state.total);
    renderResultQuestHeader('review', state.correct, state.total);
    el.resultRewards.innerHTML = '';
    el.resultRewards.classList.add('hidden');
    el.resultEmoji.textContent = emoji;
    el.resultTitle.textContent = title;
    el.resultDetail.textContent = detail;
    el.resultTime.textContent = '';
    Object.keys(state.paramPoints).forEach(key => awardRoundParams(key, state.paramPoints[key], false));
    el.resultParam.classList.add('hidden');
    el.resultMoneySection.classList.add('hidden');
    el.retryBtn.classList.add('hidden');
    flushItemStats();
    renderMistakes();
    showScreen(el.resultScreen);
  }

  // Lv.アップ・あたらしい そうび の おしらせ。あがって いない ときは 何も 出さない。
  function renderResultRewards(key, levelBefore, tierBefore) {
    const history = loadHistory();
    const levelAfter = levelInfoForKey(history, key).level;
    const tierAfter = avatarTierFor(equipmentInfo(history, selectedHomeGrade));
    const banners = [];
    if (levelAfter > levelBefore) {
      banners.push(`
        <span class="reward-banner lv">
          <span class="rb-icon">⬆️</span>
          <span class="rb-text">
            <b class="dot">Lv.アップ！</b>
            <span>${modeLabel(key)}　Lv.${levelBefore} → <b>Lv.${levelAfter}</b></span>
          </span>
        </span>`);
    }
    if (tierAfter > tierBefore) {
      const gear = EQUIPMENT_SLOTS
        .map(slot => slot.items[tierAfter - 1])
        .filter(Boolean)
        .join('・');
      banners.push(`
        <span class="reward-banner gear">
          <span class="rb-icon">✨</span>
          <span class="rb-text">
            <b class="dot">あたらしい そうび！</b>
            <span>${LEVELS[tierAfter - 1].emoji} ${LEVELS[tierAfter - 1].name}　${gear}</span>
          </span>
        </span>`);
    }
    // あたらしく とった しょうごう
    syncBadges().forEach(id => {
      const b = BADGES.find(x => x.id === id);
      if (!b) return;
      banners.push(`
        <span class="reward-banner badge">
          <span class="rb-icon">${spriteHTML(BADGE_SPRITES[b.id], b.emoji)}</span>
          <span class="rb-text">
            <b class="dot">しょうごう　かくとく！</b>
            <span>${b.name}（${b.desc}）</span>
          </span>
        </span>`);
    });

    el.resultRewards.innerHTML = banners.join('');
    el.resultRewards.classList.toggle('hidden', banners.length === 0);
  }

  // 敵の HP を こうしんする。
  // HP は「正かいした ぶん」だけ へる（まちがえても へらない）。
  // ＝ ノルマの 問題を ぜんもん 正かいして はじめて 敵を たおせる。
  // 「のこり◯もん」は べつに 出す（HPだけだと、あと何問で おわるかが わからなく なるため）。
  function updateMonsterHp() {
    const hp = Math.max(0, state.total - state.correct);
    const leftQuestions = Math.max(0, state.total - state.qIndex);
    const pct = state.total > 0 ? (hp / state.total) * 100 : 0;
    el.progressFill.style.width = `${pct}%`;
    el.progressCount.innerHTML = state.total > 0
      ? `<span class="pc-hp dot">HP ${hp}</span><span class="pc-left">のこり ${leftQuestions}もん</span>`
      : '';
    const beaten = state.total > 0 && hp === 0;
    const isBoss = !beaten && leftQuestions === 1;
    el.monsterFace.classList.toggle('boss', isBoss);
    el.monsterFace.classList.toggle('beaten', beaten);
    if (beaten) {
      // たおした しゅんかんだけは ドット絵を やめて、はじける マークに する
      el.monsterFace.classList.remove('px-sprite-box');
      delete el.monsterFace.dataset.sprite;
      el.monsterFace.textContent = '💥';
      el.monsterFace.classList.remove('hit', 'miss');
    }
    el.monsterName.textContent = beaten
      ? 'たおした！'
      : (isBoss ? 'さいごの　1もん！' : (MONSTERS[state.key] || { name: '' }).name);
  }

  // 敵を ひかえめに 出す（ラウンドの はじめ）
  function resetMonster(key) {
    const m = MONSTERS[key] || { face: '👾', name: '' };
    setSprite(el.monsterFace, MONSTER_SPRITES[key], m.face);
    el.monsterFace.classList.remove('boss', 'hit', 'miss', 'beaten');
    el.monsterName.textContent = m.name;
    el.progressFill.style.width = '100%';
    el.progressCount.textContent = '';
  }

  // こたえた ときの えんしゅつ（正かい＝ダメージ、まちがい＝こうげきが そらされる）
  function flashMonster(isCorrect) {
    el.monsterFace.classList.remove('hit', 'miss');
    void el.monsterFace.offsetWidth; // アニメを やりなおす ための リセット
    el.monsterFace.classList.add(isCorrect ? 'hit' : 'miss');
  }

  // 結果画面のいちばん上の帯。クエスト名と、クリアできたかを出す。
  // 高さは CSS で きめうちに して、下の ボタンの いちが 毎回 ずれないように して ある。
  function renderResultQuestHeader(key, correct, total) {
    const monster = MONSTERS[key] || { face: '👾', name: 'てき' };
    // ぜんもん 正かいで はじめて「クリア」。1つでも まちがえたら HP が のこる。
    const perfect = total > 0 && correct === total;
    const hpLeft = Math.max(0, total - correct);
    const title = key === 'review' ? '🔁 ふくしゅう' : modeLabel(key);
    el.resultQuest.className = `result-quest${perfect ? ' perfect' : ''}`;
    el.resultQuest.innerHTML = `
      <span class="rq-monster">${perfect ? '💥' : spriteHTML(MONSTER_SPRITES[key], monster.face)}</span>
      <span class="rq-text">
        <span class="rq-banner dot">${perfect
          ? 'クエスト　クリア！'
          : `${monster.name}の　HPが　${hpLeft}　のこった`}</span>
        <span class="rq-name">${title}</span>
        ${perfect ? '' : '<span class="rq-hint">ぜんもん　せいかいで　たおせるよ！</span>'}
      </span>
    `;
  }

  // けっか画面の六角形：前の形を点線でのこして、こんかい伸びたところをアニメーションで見せる
  function renderResultParam(paramResult) {
    if (!paramResult) {
      el.resultParam.classList.add('hidden');
      return;
    }
    const axes = paramAxesFor(paramResult.grade);
    const beforeInfo = paramInfo(paramResult.before);
    const afterInfo = paramInfo(paramResult.after);
    const axisLabel = paramAxisLabel(paramResult.grade, paramResult.axis);
    const prevValues = axes.map(a => (a.axis === paramResult.axis ? beforeInfo.value : a.value));

    el.resultParam.classList.remove('hidden');
    el.resultParamHexagon.innerHTML = renderParamHexagonSvg(axes, prevValues, paramResult.axis);

    const rankedUp = afterInfo.rank !== beforeInfo.rank;
    el.resultParam.classList.toggle('rankup', rankedUp);
    el.resultParamMsg.innerHTML = rankedUp
      ? `✨ ${axisLabel}が　ランクアップ！　<strong>${beforeInfo.rank} → ${afterInfo.rank}</strong>`
      : `${axisLabel} ＋${paramResult.gained}ポイント${paramResult.capped ? '（きょうは　たくさん　やったので　すこし）' : ''}`;

    // 画面が切りかわってから動かす（切りかえ前だと伸びるところが見えない）
    requestAnimationFrame(() => {
      animateParamHexagon(el.resultParamHexagon, prevValues, axes.map(a => a.value));
    });
  }

  // ---------- ゲーム開始 ----------
  // skipPrestudy … 「もう一回！」の とき。さっき べんきょうした ばかりなので、すぐ 問題に する
  function startGame(key, skipPrestudy = false) {
    if (!hasEnoughLearnedKanji(key)) {
      openKanjiLearnScreenForMode(key);
      return;
    }
    clearDelayedHints();
    state.key = key;
    const built = buildQueueItems(key);
    // 九九の となえかたは ×1から じゅんに 出す。
    // よみとりは 本文の ながれ、stepAdd は まえの こたえに つづく じゅんばんなので かえない
    const keepOrder = ['dokkai', 'stepAdd', 'kukuYomi'].includes(MODE_KIND[key]) || STUDY_MODE_KEYS.has(key);
    state.queue = keepOrder ? built : shuffle(built);
    state.total = state.queue.length;
    state.qIndex = 0;
    state.correct = 0;
    state.paramPoints = {};
    state.mistakes = [];
    state.details = [];
    resetMonster(key);
    const isKukuYomi = MODE_KIND[key] === 'kukuYomi';
    if (isKukuYomi) renderKukuDanMenu();
    el.kukuDanMenu.classList.toggle('hidden', !isKukuYomi);
    el.gameStartBtn.classList.toggle('hidden', isKukuYomi);
    el.gameStartLabel.textContent = isKukuYomi
      ? `${modeLabel(key)}\nかけ算を　はつおんして　みよう！` : `${modeLabel(key)}　ぜんぶで${state.total}もん`;
    el.battleStartBtn.classList.toggle('hidden', MODE_KIND[key] !== 'number');
    state.prestudy = !skipPrestudy && needsPrestudy(key);
    el.gameStartNote.classList.toggle('hidden', !state.prestudy);
    el.skipPrestudyBtn.classList.toggle('hidden', !state.prestudy || !hasSeenPrestudy(key));
    el.modeRecordBtn.classList.remove('hidden');
    const missCount = isKanjiQuest(key) ? kanjiMissItems(key).length : 0;
    el.kanjiMissBtn.classList.toggle('hidden', !missCount);
    el.kanjiMissBtn.textContent = `❌ まちがえた　もんだいだけ（${missCount}）`;
    resetHintUI();
    el.gameStart.classList.remove('hidden');
    el.problem.classList.add('hidden');
    el.clockFace.classList.add('hidden');
    el.choices.classList.add('hidden');
    el.coinArea.classList.add('hidden');
    el.clocksetArea.classList.add('hidden');
    showScreen(el.gameScreen);
  }

  // ---------- 復習（マイページの「🔁 復習する」。きょうまちがえた問題を、モードを問わず全部出しなおす） ----------
  function startReview() {
    const items = todaysMistakes();
    if (items.length === 0) return;
    // q自体はどのモードの形（{a,b,op}や{hour,minute}など）でも、元のモードキーを__srcKeyに持たせておく
    startReviewRound(items.map(m => Object.assign({}, m.question, { __srcKey: m.modeKey, __mistakeId: m.id })), '🔁 復習');
  }

  // いろいろな モードの 問題を まぜて 出す（きろく・お金は ふえない）
  function startReviewRound(queue, label) {
    clearDelayedHints();
    state.key = 'review';
    state.queue = shuffle(queue);
    state.total = state.queue.length;
    state.qIndex = 0;
    state.correct = 0;
    state.paramPoints = {};
    state.mistakes = [];
    state.details = [];
    resetMonster('review');
    el.gameStartLabel.textContent = `${label}　ぜんぶで${state.total}もん`;
    el.kanjiMissBtn.classList.add('hidden');
    el.battleStartBtn.classList.add('hidden');
    el.kukuDanMenu.classList.add('hidden');
    el.gameStartBtn.classList.remove('hidden');
    state.prestudy = false;
    el.gameStartNote.classList.add('hidden');
    el.skipPrestudyBtn.classList.add('hidden');
    el.modeRecordBtn.classList.add('hidden');
    resetHintUI();
    el.gameStart.classList.remove('hidden');
    el.problem.classList.add('hidden');
    el.clockFace.classList.add('hidden');
    el.choices.classList.add('hidden');
    el.coinArea.classList.add('hidden');
    el.clocksetArea.classList.add('hidden');
    showScreen(el.gameScreen);
  }

  // ---------- たいけつモード（画面を半分にして2人でタップ対決、きろくは残さない） ----------
  // 2人は同じ順番の問題を解くが、はやおし（連動）ではなくそれぞれ自分のペースで進む
  // （どちらかが正解しても、もう片方の問題は変わらない）。
  // さきに BATTLE_GOAL 問 せいかいした方のかち。といた数に上限はない。
  // 数字と進捗バーは、どちらも「せいかい数／目標数」。誤答しても へらない（せいかいを見せる 0.7秒ぶん おくれるだけ）。
  // 用意した問題がなくなっても、同じ並び順の問題をくり返して出し続ける。
  const BATTLE_GOAL = 25;
  const battleState = {
    key: 'add10',
    queue: [],
    active: false,
    startTime: 0,
    top: { attemptIndex: 0, correctCount: 0, locked: false, correctAnswer: null },
    bottom: { attemptIndex: 0, correctCount: 0, locked: false, correctAnswer: null },
  };

  function battleSideEls(side) {
    return side === 'top'
      ? { problem: el.battleProblemTop, choices: el.battleChoicesTop, progressFill: el.battleProgressFillTop, score: el.battleScoreTop }
      : { problem: el.battleProblemBottom, choices: el.battleChoicesBottom, progressFill: el.battleProgressFillBottom, score: el.battleScoreBottom };
  }

  // たいけつは 2人が 同時に ボタンを おす。
  // click で うけると、2本目の指が ついた しゅんかんに ブラウザが
  // 「ピンチ（2本指で 拡大）かも」と 考えて、1本目の click を キャンセルして しまう。
  // （iPhone は user-scalable=no を 無視するので とくに 起きやすい）
  // pointerdown なら 指ごとに すぐ とどくので、同時に おしても 両方 きく。
  const SUPPORTS_POINTER = typeof window.PointerEvent === 'function';
  function onFastTap(btn, handler) {
    if (!SUPPORTS_POINTER) {           // ふるい ブラウザむけの ほけん
      btn.addEventListener('click', handler);
      return;
    }
    btn.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return; // 右クリックは むし
      e.preventDefault();  // あとから くる click（ダブル発火）を とめる
      handler();
    });
  }

  function renderBattleChoicesFor(side, answer) {
    const { choices: grid } = battleSideEls(side);
    const choices = generateChoices(answer);
    grid.innerHTML = '';
    choices.forEach(value => {
      const btn = document.createElement('button');
      btn.className = 'battle-choice-btn';
      if (String(value).length > 2) btn.classList.add('small-text');
      btn.textContent = value;
      btn.dataset.value = value;
      onFastTap(btn, () => handleBattleAnswer(side, value, btn));
      grid.appendChild(btn);
    });
  }

  function renderBattleSideRound(side) {
    if (!battleState.active) return;
    const s = battleState[side];
    const sideEls = battleSideEls(side);
    sideEls.progressFill.style.width = `${Math.min(100, (s.correctCount / BATTLE_GOAL) * 100)}%`;
    sideEls.score.textContent = `⭕ ${s.correctCount} / ${BATTLE_GOAL}`;

    if (s.correctCount >= BATTLE_GOAL) {
      sideEls.problem.textContent = '🎉 ゴール！';
      sideEls.choices.innerHTML = '';
      endBattle(side);
      return;
    }

    const q = battleState.queue[s.attemptIndex % battleState.queue.length];
    const answer = solveOp(q);
    s.correctAnswer = answer;
    s.locked = false;
    sideEls.problem.textContent = `${q.a} ${q.op} ${q.b} = ?`;
    renderBattleChoicesFor(side, answer);
  }

  function handleBattleAnswer(side, value, btnEl) {
    const s = battleState[side];
    if (!battleState.active || s.locked) return;
    ensureAudio();
    s.locked = true;
    const sideEls = battleSideEls(side);
    const buttons = Array.from(sideEls.choices.querySelectorAll('.battle-choice-btn'));
    buttons.forEach(b => { b.disabled = true; });

    if (value === s.correctAnswer) {
      // せいかい時はスピード対決のテンポをくずさないよう、待たずにすぐ次の問題を出す
      s.correctCount++;
      playCorrectSound();
      s.attemptIndex++;
      renderBattleSideRound(side);
    } else {
      // ごかい時だけ、せいかいを見せてから次の問題へ（はやおしの勢いは落ちないよう短めに）
      btnEl.classList.add('wrong');
      const correctBtn = buttons.find(b => Number(b.dataset.value) === s.correctAnswer);
      if (correctBtn) correctBtn.classList.add('correct');
      playWrongSound();

      setTimeout(() => {
        if (!battleState.active) return;
        s.attemptIndex++;
        renderBattleSideRound(side);
      }, 700);
    }
  }

  function startBattle(key) {
    clearDelayedHints();
    battleState.key = key;
    battleState.queue = shuffle(buildQueueItems(key));
    battleState.active = true;
    battleState.startTime = Date.now();
    battleState.top = { attemptIndex: 0, correctCount: 0, locked: false, correctAnswer: null };
    battleState.bottom = { attemptIndex: 0, correctCount: 0, locked: false, correctAnswer: null };
    el.battleResult.classList.add('hidden');
    showScreen(el.battleScreen);
    renderBattleSideRound('top');
    renderBattleSideRound('bottom');
  }

  // 先に BATTLE_GOAL 問 せいかいした方のかち（はやおし対決）
  function endBattle(winnerSide) {
    battleState.active = false;
    const seconds = Math.round((Date.now() - battleState.startTime) / 100) / 10;
    let emoji, title;
    if (winnerSide === 'top') {
      emoji = '🔴';
      title = '🔴 あかの　かち！';
    } else if (winnerSide === 'bottom') {
      emoji = '🔵';
      title = '🔵 あおの　かち！';
    } else {
      emoji = '🤝';
      title = 'ひきわけ！';
    }
    el.battleResultEmoji.textContent = emoji;
    el.battleResultTitle.textContent = title;
    el.battleResultDetail.innerHTML = `🔴 あか ⭕${battleState.top.correctCount} － ⭕${battleState.bottom.correctCount} あお 🔵<br>⏱ タイム: ${seconds}秒`;
    el.battleResult.classList.remove('hidden');
  }

  function leaveBattle() {
    battleState.active = false;
    leaveGame();
  }

  function beginRound() {
    state.startTime = Date.now();
    el.gameStart.classList.add('hidden');
    el.problem.classList.remove('hidden');
    el.choices.classList.remove('hidden');
    renderProblem();
  }

  // ---------- イベント ----------
  // マイページの「きょうのもくひょう」から直接はじめたときだけ、ときおわったらマイページにもどる
  let gameFromDailyGoal = false;

  // クエストカードは あとから 作りなおす ので、入れものに まとめて つける
  el.questList.addEventListener('click', (e) => {
    const btn = e.target.closest('.quest-card');
    if (!btn) return;
    ensureAudio();
    gameFromDailyGoal = false;
    startGame(btn.dataset.key);
  });


  // ホーム画面に出すモードボタンを「いまえらんでいる学年」「いまえらんでいるきょうか」ぶんだけにする
  let selectedHomeGrade = 1;
  let selectedHomeGenre = 'math';

  // その学年に、そのきょうかのモードが1つでもあるか
  function gradeHasGenre(grade, genre) {
    const keys = GRADE_STATUS_KEYS[grade] || [];
    return keys.some(key => MODE_GENRE[key] === genre);
  }

  function renderHomeGenreTabs() {
    el.homeGenreTabs.innerHTML = GENRE_ORDER.map(genre => {
      const hasContent = gradeHasGenre(selectedHomeGrade, genre);
      const isActive = genre === selectedHomeGenre;
      return `
        <button class="grade-tab-btn ${isActive ? 'active' : ''} ${hasContent ? '' : 'disabled'}"
          data-genre="${genre}" ${hasContent ? '' : 'disabled'}>
          ${GENRE_LABELS[genre]}${hasContent ? '' : '（じゅんびちゅう）'}
        </button>
      `;
    }).join('');
  }

  function applyHomeGradeFilter() {
    // いまのきょうかタブに、いまの学年のモードが無いときは、ある方のきょうかに自動できりかえる
    if (!gradeHasGenre(selectedHomeGrade, selectedHomeGenre)) {
      const fallback = GENRE_ORDER.find(g => gradeHasGenre(selectedHomeGrade, g));
      if (fallback) selectedHomeGenre = fallback;
    }
    renderHomeGenreTabs();
    el.homeAreaLabel.textContent = AREA_LABELS[selectedHomeGrade] || AREA_LABELS[1];
    renderQuestList();
  }

  el.homeGenreTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.grade-tab-btn');
    if (!btn || btn.disabled) return;
    selectedHomeGenre = btn.dataset.genre;
    applyHomeGradeFilter();
  });

  // 何日 つづけて 遊んだか。きょう まだ 遊んで いない ときは、きのうまでの れんぞく日数を 出す
  // （「きょう やれば つづく」ことが わかるように、0には しない）。
  function playStreakDays(history) {
    const days = new Set(history.map(h => dailyEffectiveDateKey(new Date(h.date))));
    if (days.size === 0) return 0;
    const cursor = new Date();
    if (!days.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    let count = 0;
    while (days.has(dateKey(cursor)) && count < 400) {
      count++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }

  // Lv.1〜10 を 10この ブロックで 見せる（マスターは 金色）
  function questLevelBlocks(level) {
    let html = '<span class="q-blocks" aria-hidden="true">';
    for (let i = 1; i <= LEVELS.length; i++) {
      const cls = level >= LEVELS.length ? 'max' : (i <= level ? 'on' : '');
      html += `<i class="${cls}"></i>`;
    }
    return html + '</span>';
  }

  // きょうの ノルマバー（拠点に出す。1こ 1マスで たっせい ぐあいが 一目で わかる）
  function renderDailyProgress(history) {
    const todayKey = dailyEffectiveDateKey(new Date());
    const playedToday = new Set(
      history.filter(h => dailyEffectiveDateKey(new Date(h.date)) === todayKey).map(h => h.key)
    );
    const modes = getDailyTaskModes(history);
    const done = modes.filter(m => playedToday.has(m)).length;
    el.dailyProgress.innerHTML = `
      <span class="today-head">
        <span class="today-title">きょうの　ノルマ</span>
        <span class="today-count dot">${done} / ${modes.length}</span>
      </span>
      <span class="pips">${modes.map(m => `<span class="pip${playedToday.has(m) ? ' on' : ''}"></span>`).join('')}</span>
    `;
    el.dailyProgress.classList.toggle('all-done', done >= modes.length && modes.length > 0);
  }

  // クエストカード（もんだいモード）
  function renderQuestList() {
    const history = loadHistory();
    const todayKey = dailyEffectiveDateKey(new Date());
    const playedToday = new Set(
      history.filter(h => dailyEffectiveDateKey(new Date(h.date)) === todayKey).map(h => h.key)
    );
    const todaysModes = new Set(getDailyTaskModes(history));
    const keys = (GRADE_STATUS_KEYS[selectedHomeGrade] || GRADE_STATUS_KEYS[1])
      .filter(key => MODE_GENRE[key] === selectedHomeGenre);

    el.questList.innerHTML = keys.map(key => {
      const info = QUEST_INFO[key] || { icon: '❓', sub: '' };
      const level = levelInfoForKey(history, key).level;
      const isMaster = level >= LEVELS.length;
      const isToday = todaysModes.has(key) && !playedToday.has(key);
      const best = bestForKey(history, key);
      const fastest = fastestTimeForKey(history, key);
      const record = best === null
        ? 'まだ　ちょうせんして　いない'
        : MODE_KIND[key] === 'kukuYomi' ? `${history.filter(h => h.key === key).length}かい　ノルマ　たっせい`
        : `ベスト ${best}もん${fastest === null ? '' : ` ／ さいそく ${fastest}秒`}`;
      const tag = isMaster ? '<span class="q-tag master">マスター</span>'
        : (isToday ? '<span class="q-tag">きょう</span>' : '');
      return `
        <button class="quest-card${isToday ? ' is-today' : ''}${isMaster ? ' is-master' : ''}" data-key="${key}">
          <span class="q-icon" style="--qc:${MODE_COLORS[key] || '#888'}">${spriteHTML(QUEST_SPRITES[key], info.icon)}</span>
          <span class="q-body">
            <span class="q-name">${tag}${modeLabel(key)}</span>
            <span class="q-sub">${info.sub}</span>
            <span class="q-lv"><span class="q-lv-num dot">Lv.${level}</span>${questLevelBlocks(level)}</span>
            <span class="q-record">${record}</span>
          </span>
          <span class="q-go">${isMaster ? 'もういちど' : 'いく ▶'}</span>
        </button>`;
    }).join('');
    paintSprites();
  }

  function goToHomeScreen(grade) {
    clearDelayedHints();
    flushItemStats(); // とちゅうで やめても、そこまでの せいせきは のこす
    if (grade) selectedHomeGrade = grade;
    // たたかう モードが まだ 無い 学年（4〜6年）に 入っても 空に ならないように よせる
    selectedHomeGrade = clampQuestGrade(selectedHomeGrade);
    applyHomeGradeFilter();
    showScreen(el.homeScreen);
  }

  // 問題から ぬける。日課・ふくしゅうから はじめた ときは マイページ、それいがいは ホームへ
  function leaveGame() {
    if (!gameFromDailyGoal) {
      goToHomeScreen();
      return;
    }
    gameFromDailyGoal = false;
    clearDelayedHints();
    flushItemStats();
    renderProfileScreen();
    showScreen(el.recordsScreen);
  }

  el.backBtn.addEventListener('click', () => {
    // 九九を 読んで いる とちゅうは、だんを えらぶ ところへ もどる
    if (MODE_KIND[state.key] === 'kukuYomi' && el.gameStart.classList.contains('hidden')) {
      stopSpeaking();
      startGame(state.key, true);
    } else leaveGame();
  });

  el.gameStartBtn.addEventListener('click', () => {
    ensureAudio();
    if (state.prestudy) openPrestudy(state.key);
    else beginRound();
  });

  el.kukuDanGrid.addEventListener('click', e => {
    const btn = e.target.closest('.kuku-dan-btn');
    if (!btn) return;
    ensureAudio();
    startKukuDan(Number(btn.dataset.dan));
  });

  el.kanjiMissBtn.addEventListener('click', () => {
    ensureAudio();
    startKanjiMiss(state.key);
  });

  el.skipPrestudyBtn.addEventListener('click', () => {
    ensureAudio();
    state.prestudy = false;
    beginRound();
  });

  el.modeRecordBtn.addEventListener('click', () => openModeHistory(state.key));

  el.prestudyBtn.addEventListener('click', () => {
    if (!prestudyActive || !prestudyDone) return;
    ensureAudio();
    stopTokeiAnim();
    // つぎに はじめる ときは つぎの 内容に する
    const counts = Object.assign({}, getState('prestudy_count', {}));
    counts[state.key] = (Number(counts[state.key]) || 0) + 1;
    setState('prestudy_count', counts);
    state.prestudy = false;
    endPrestudy();
    beginRound();
  });

  el.retryBtn.addEventListener('click', () => startGame(state.key, true));

  el.homeBtn.addEventListener('click', leaveGame);

  el.voiceToggle.querySelector('input').addEventListener('change', e => setState('kuku_voice', e.target.checked));

  [el.startHintToggle, el.gameHintToggle].forEach(label => {
    label.querySelector('input').addEventListener('change', (e) => {
      setState('sakuranbo_hint', e.target.checked);
      syncHintToggles();
      if (label !== el.gameHintToggle) return;
      // といて いる とちゅうの 問題にも すぐ きかせる
      if (!sakuranboHintOn()) {
        el.problem.querySelectorAll('.sakuranbo, .sakuranbo-step2').forEach(h => h.classList.remove('show'));
      }
      scheduleDelayedHints();
    });
  });
  el.hintBtn.addEventListener('click', () => {
    const { visual } = state.queue[state.qIndex];
    if (state.queue[state.qIndex].op === '×') showKukuHint();
    else if (MODE_KIND[currentItemKey()] === 'hissan') showHissanHint();
    else if (visual && visual.type === 'hissan') showColumnHint(visual);
    else showSentenceHint();
  });

  el.battleStartBtn.addEventListener('click', () => {
    ensureAudio();
    startBattle(state.key);
  });

  el.battleBackBtn.addEventListener('click', () => leaveBattle());
  el.battleHomeBtn.addEventListener('click', () => leaveBattle());
  el.battleRetryBtn.addEventListener('click', () => startBattle(battleState.key));

  // エリア（冒険画面）から 拠点（マイページ）へ もどる
  el.homeBaseBtn.addEventListener('click', () => {
    renderProfileScreen();
    showScreen(el.recordsScreen);
  });

  // 上の学年タブで えらんだ エリアへ でかける（学年を えらぶ ところを 1つに まとめた）
  // 拠点の「🎖」を おしたら、そうび画面（しょうごうの 一覧）へ
  el.profileBadgeBtn.addEventListener('click', () => {
    renderEquipmentScreen();
    showScreen(el.equipmentScreen);
  });

  el.goAdventureBtn.addEventListener('click', () => {
    goToHomeScreen(selectedProfileGrade || currentGrade());
  });

  // 拠点の「🌲 まなびのもり」→ べんきょう だけの メニューへ
  el.manabiLinkBtn.addEventListener('click', () => {
    goToManabiScreen(selectedProfileGrade || currentGrade());
  });

  el.manabiBackBtn.addEventListener('click', () => {
    renderProfileScreen();
    showScreen(el.recordsScreen);
  });

  el.manabiGradeTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.grade-tab-btn');
    if (!btn || btn.disabled) return;
    selectedManabiGrade = Number(btn.dataset.grade);
    renderManabiScreen();
  });

  el.manabiList.addEventListener('click', (e) => {
    const card = e.target.closest('[data-learn-key]');
    if (!card) return;
    ensureAudio();
    openLearnScreen(card.dataset.learnKey);
  });

  el.dailyTaskList.addEventListener('click', (e) => {
    const row = e.target.closest('.daily-task-row');
    if (!row) return;
    ensureAudio();
    gameFromDailyGoal = true;
    startGame(row.dataset.key);
  });

  el.reviewLinkBtn.addEventListener('click', () => {
    ensureAudio();
    gameFromDailyGoal = true; // ときおわったらマイページにもどる（もくひょうのときと同じあつかい）
    startReview();
  });

  el.shopLinkBtn.addEventListener('click', () => {
    pendingShopId = null;
    pendingUndoMoneyId = null;
    el.shopMessage.classList.add('hidden');
    toggleGiftForm(false);
    renderShopScreen();
    showScreen(el.shopScreen);
    paintSprites();
  });

  el.shopBackBtn.addEventListener('click', () => {
    pendingUndoMoneyId = null;
    renderProfileScreen();
    showScreen(el.recordsScreen);
  });

  // お年玉などを もちがねに たす
  el.giftOpenBtn.addEventListener('click', () => {
    el.shopMessage.classList.add('hidden');
    toggleGiftForm(el.giftForm.classList.contains('hidden'));
  });
  el.giftKinds.addEventListener('click', (e) => {
    const btn = e.target.closest('.gift-kind-btn');
    if (!btn) return;
    selectedGiftKind = btn.dataset.kind;
    renderGiftKinds();
  });
  el.giftAddBtn.addEventListener('click', submitGift);
  el.giftCancelBtn.addEventListener('click', () => toggleGiftForm(false));
  el.giftAmountInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing) submitGift();
  });

  // かんきん・ついかの とりけし。1回目で きき、2回目（はい）で やっと もどす。
  el.shopExchangeList.addEventListener('click', (e) => {
    const undoBtn = e.target.closest('.shop-exchange-undo-btn');
    if (undoBtn) {
      pendingUndoMoneyId = undoBtn.dataset.id;
      el.shopMessage.classList.add('hidden');
      renderShopScreen();
      return;
    }
    const yesBtn = e.target.closest('.shop-exchange-yes');
    if (yesBtn) {
      const row = loadMoneyLog().find(s => s.id === yesBtn.dataset.id);
      if (row && row.isGift && getMoneyBalance() < row.amount) {
        // もう つかって しまった ぶんを けすと、もちがねが マイナスに なる
        el.shopMessage.textContent = 'もう　つかっているので　とりけせないよ';
        el.shopMessage.classList.remove('hidden');
      } else if (row && undoMoneyEntry(row.id)) {
        el.shopMessage.textContent = row.isGift
          ? `↩ ¥${row.amount}の　ついかを　とりけしたよ（もちがね ¥${getMoneyBalance()}）`
          : `↩ ¥${row.amount} もどしたよ（もちがね ¥${getMoneyBalance()}）`;
        el.shopMessage.classList.remove('hidden');
      }
      pendingUndoMoneyId = null;
      pendingShopId = null;
      renderShopScreen();
      return;
    }
    const noBtn = e.target.closest('.shop-exchange-no');
    if (noBtn) {
      pendingUndoMoneyId = null;
      renderShopScreen();
    }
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
    historyModeKey = null;
    renderHistoryList();
    showScreen(el.historyScreen);
  });

  el.historyBackBtn.addEventListener('click', () => {
    if (historyModeKey) {
      historyModeKey = null;
      showScreen(el.gameScreen); // スタート画面は そのまま のこって いる
      return;
    }
    goToHomeScreen();
  });

  el.avatarGradeTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.avatar-grade-tab-btn');
    if (!btn) return;
    selectedProfileGrade = Number(btn.dataset.grade);
    selectedParamAxis = null;
    renderProfileScreen();
  });

  // 六角形の軸の名前をタップ → その軸のうちわけ（どのモードで何ポイントためたか）を出す
  el.paramHexagon.addEventListener('click', (e) => {
    const axisEl = e.target.closest('.param-axis');
    if (!axisEl) return;
    const axis = axisEl.dataset.axis;
    selectedParamAxis = selectedParamAxis === axis ? null : axis;
    renderParamSection(selectedProfileGrade || currentGrade());
  });

  el.zukanBackBtn.addEventListener('click', () => {
    goToManabiScreen();
  });

  el.zukanGradeTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.grade-tab-btn');
    if (!btn) return;
    selectedZukanGrade = Number(btn.dataset.grade);
    selectedZukanKanji = null;
    renderZukanScreen();
  });

  el.zukanGrid.addEventListener('click', (e) => {
    const cell = e.target.closest('.zukan-cell');
    if (!cell) return;
    const kanji = cell.dataset.kanji;
    selectedZukanKanji = selectedZukanKanji === kanji ? null : kanji;
    renderZukanScreen();
  });

  // ---------- かんじテスト・かんじを おぼえる（どちらも 紙に 書く） ----------
  // テスト：読みを 見せて、紙に 書いてから「こたえ」（書き順アニメ）で たしかめる。
  //   「ならったかんじ」に とうろくした 字を、学年ごとに ぜんぶ 出す。お金・レベルには かかわらない。
  //   とちゅうで やめても、つぎは つづきから できる。にがてな 字などを さきに 出す（sortKanjiTestItems）。
  //   ❌の 字は「にがてな かんじ」に たまり、⭕が KANJI_WEAK_CLEAR 回 つづくと はずれる。
  // おぼえる：まだ とうろくして いない 字を 1つずつ 見せる。「おぼえた！」で「ならったかんじ」に 入る。
  const kanjiTest = { view: 'test', grade: 1, items: [], index: 0, token: 0 };
  const kanjiStudy = { grade: 1, items: [], index: 0, unlockTimer: null, writing: false, round: 0, judged: null };
  const KANJI_WEAK_CLEAR = 2;
  const KANJI_WEAK_KEY = 'weak'; // startKanjiTest に 学年の かわりに わたすと「にがて」の ふくしゅう
  const KANJI_MISS_KEY = 'miss'; // 4たくの かんじ・じゅくごで まちがえた 問題だけ
  const KANJI_STROKE_SPEED = 1.3; // 大きいほど はやい

  // { 漢字: あと なん回 ⭕で はずれるか }
  function loadKanjiWeak() {
    return getState('kanji_test_weak', {});
  }

  function kanjiTestPool(grade) {
    if (grade === KANJI_WEAK_KEY) {
      const weak = loadKanjiWeak();
      return Object.keys(ZUKAN_GRADE_KEY).flatMap(g => kanjiTestPool(Number(g))).filter(d => weak[d.kanji]);
    }
    return learnedDatasetFor(ZUKAN_GRADE_KEY[grade]);
  }

  function kanjiStudyPool(grade) {
    const learned = loadKanjiLearned();
    return KANJI_DATASETS[ZUKAN_GRADE_KEY[grade]].data.filter(d => !isKanjiLearned(d.kanji, learned));
  }

  // とちゅうの テスト { 学年: { index, items: [[漢字, けっか, weakBefore], …] } }
  function loadKanjiProgress(grade) {
    return getState('kanji_test_progress', {})[grade] || null;
  }

  function saveKanjiProgress(grade, progress) {
    if (grade === KANJI_WEAK_KEY) return;
    const all = { ...getState('kanji_test_progress', {}) };
    if (!progress && !all[grade]) return;
    if (progress) all[grade] = progress;
    else delete all[grade];
    setState('kanji_test_progress', all);
  }

  function showKanjiTestPanel(panel) {
    kanjiTest.token++; // うごいて いる 書き順を とめる
    [el.kanjiTestMenu, el.kanjiTestPlay, el.kanjiTestEnd, el.kanjiStudy, el.kanjiSearch, el.kanjiSearchDetail].forEach(p => p.classList.toggle('hidden', p !== panel));
    window.scrollTo(0, 0);
  }

  function openKanjiTestMenu(view = kanjiTest.view) {
    kanjiTest.view = view;
    const isStudy = view === 'study';
    el.kanjiTestTitle.textContent = isStudy ? '📖 かんじを　おぼえる' : '✏️ かんじテスト';
    el.kanjiTestIntro.textContent = isStudy
      ? 'まだ　おぼえて　いない　かんじを　れんしゅうしよう。「おぼえた！」を　おすと「ならったかんじ」に　入るよ。'
      : 'よみを　見て、かみに　かんじを　かこう。「ならったかんじ」に　とうろくした　字が　ぜんぶ　でるよ。';
    const grades = Object.keys(ZUKAN_GRADE_KEY).map(Number);
    const button = (grade, label, count, extra = '') => `
      <button class="kt-grade-btn ${extra}" data-grade="${grade}" ${count.on ? '' : 'disabled'}>
        <span>${label}</span><span class="kt-grade-count">${count.text}</span>
      </button>`;
    if (isStudy) {
      el.kanjiTestGrades.innerHTML = grades.map(g => {
        const left = kanjiStudyPool(g).length;
        return button(g, GRADE_STATUS_LABELS[g], { on: left > 0, text: left ? `のこり　${left}字` : '👑 ぜんぶ　おぼえた' });
      }).join('');
      el.kanjiTestWeak.innerHTML = '';
    } else {
      const weakPool = kanjiTestPool(KANJI_WEAK_KEY);
      const missCount = kanjiMissItems().length;
      el.kanjiTestGrades.innerHTML = button(KANJI_WEAK_KEY, '🔁 にがての　ふくしゅう',
        { on: weakPool.length > 0, text: weakPool.length ? `にがてな字　${weakPool.length}` : 'いまは　なし' }, 'weak')
        + button(KANJI_MISS_KEY, '❌ まちがえた　4たく',
          { on: missCount > 0, text: missCount ? `よみ・じゅくご　${missCount}もん` : 'いまは　なし' }, 'weak')
        + grades.map(g => {
          const count = kanjiTestPool(g).length;
          const progress = count ? loadKanjiProgress(g) : null;
          const main = button(g, `${GRADE_STATUS_LABELS[g]}の　テスト`, {
            on: count > 0,
            text: progress ? `つづき　${progress.index + 1}もんめ` : (count ? `ならった字　${count}` : 'とうろく　なし'),
          });
          return progress ? `<div class="kt-grade-row">${main}<button class="kt-restart-btn" data-grade="${g}">さいしょ<br>から</button></div>` : main;
        }).join('');
      renderKanjiWeakList(weakPool);
    }
    showKanjiTestPanel(el.kanjiTestMenu);
    showScreen(el.kanjiTestScreen);
  }

  function renderKanjiWeakList(weakPool) {
    if (!weakPool.length) {
      el.kanjiTestWeak.innerHTML = '';
      return;
    }
    const weak = loadKanjiWeak();
    el.kanjiTestWeak.innerHTML = `
      <details>
        <summary>にがてな　かんじを　見る</summary>
        <p class="kanji-learn-intro">⭕が　${KANJI_WEAK_CLEAR}回　つづくと、ここから　きえるよ。</p>
        <div class="kt-list">${weakPool.map(d => `
          <div class="kt-list-item"><span class="kt-list-kanji" data-kanji="${d.kanji}">${kanjiGlyphHTML(d.kanji)}</span><span class="kt-list-mark">あと${weak[d.kanji]}回</span></div>`).join('')}</div>
      </details>`;
    // 書き順データが とどいたら、おなじ 書体に そろえる
    Promise.all([...new Set(weakPool.map(d => gradeOfKanji(d.kanji)))].map(loadKanjiStrokes)).then(() => {
      el.kanjiTestWeak.querySelectorAll('.kt-list-kanji').forEach(s => { s.innerHTML = kanjiGlyphHTML(s.dataset.kanji); });
    }).catch(() => {});
  }

  function newKanjiTestItem(d) {
    return {
      kanji: d.kanji,
      grade: gradeOfKanji(d.kanji),
      sentence: kanjiTestSentence(d),
      result: null,                               // 'ok' | 'ng'
      weakBefore: loadKanjiWeak()[d.kanji] || 0,  // つけなおした ときに 2回 かぞえない ように、はじめの すがたを とっておく
    };
  }

  // 出す じゅんばん：にがてな 字 → さいきん おぼえた 字 → のこり。
  // それぞれの 中では、しばらく テストして いない 字が さき（同じ 日なら もとの ならびの まま）
  const KANJI_RECENT_DAYS = 7;
  function sortKanjiTestItems(items) {
    const weak = loadKanjiWeak();
    const learned = loadKanjiLearned();
    const last = getState('kanji_test_last', {});
    const recentFrom = Date.now() - KANJI_RECENT_DAYS * 24 * 60 * 60 * 1000;
    const group = k => (weak[k] ? 0 : (new Date((learned[k] || {}).updatedAt || 0).getTime() >= recentFrom ? 1 : 2));
    const keyed = items.map(item => ({ item, group: group(item.kanji), last: last[item.kanji] || 0 }));
    keyed.sort((a, b) => a.group - b.group || a.last - b.last);
    return keyed.map(k => k.item);
  }

  // さいごに テストした 日 { 漢字: その日の 0時の ミリ秒 }（dateKey は 0うめ して いなくて 大小を くらべられない）
  function saveKanjiLastTested(kanji) {
    const last = getState('kanji_test_last', {});
    const today = new Date().setHours(0, 0, 0, 0);
    if (last[kanji] !== today) setState('kanji_test_last', { ...last, [kanji]: today });
  }

  function startKanjiTest(grade, fresh = false) {
    const pool = kanjiTestPool(grade);
    if (pool.length === 0) return;
    if (fresh) saveKanjiProgress(grade, null);
    const progress = grade === KANJI_WEAK_KEY ? null : loadKanjiProgress(grade);
    kanjiTest.grade = grade;
    kanjiTest.index = 0;
    let items = [];
    if (progress) {
      // つづきから。とうろくを はずした 字は のぞく
      const byKanji = Object.fromEntries(pool.map(d => [d.kanji, d]));
      progress.items.forEach(([kanji, result, weakBefore], i) => {
        if (!byKanji[kanji]) return;
        const item = newKanjiTestItem(byKanji[kanji]);
        if (result) Object.assign(item, { result, weakBefore });
        item.passed = i < progress.index;
        if (item.passed) kanjiTest.index++;
        items.push(item);
      });
    }
    const inTest = new Set(items.map(i => i.kanji));
    items = items.concat(shuffle(pool.filter(d => !inTest.has(d.kanji))).map(newKanjiTestItem));
    // もう すすんだ ぶんは そのまま。のこりは（つづきの ときも）大事な 字から
    const isPast = i => i.passed || i.result;
    items = items.filter(isPast).concat(sortKanjiTestItems(items.filter(i => !isPast(i))));
    kanjiTest.items = items;
    kanjiTest.index = Math.min(kanjiTest.index, items.length - 1);
    el.kanjiTestTitle.textContent = grade === KANJI_WEAK_KEY ? '🔁 にがての　ふくしゅう' : `✏️ ${GRADE_STATUS_LABELS[grade]}の　テスト`;
    showKanjiTestPanel(el.kanjiTestPlay);
    new Set(items.map(i => i.grade)).forEach(g => loadKanjiStrokes(g).catch(() => {})); // さきに 読みこんで おく
    renderKanjiTest();
  }

  function gradeOfKanji(kanji) {
    return Object.keys(ZUKAN_GRADE_KEY).map(Number)
      .find(g => KANJI_DATASETS[ZUKAN_GRADE_KEY[g]].data.some(d => d.kanji === kanji));
  }

  function markKanjiTest(item, result) {
    item.result = result;
    saveKanjiLastTested(item.kanji);
    const left = result === 'ng' ? KANJI_WEAK_CLEAR : Math.max(0, item.weakBefore - 1);
    const weak = { ...loadKanjiWeak() };
    if ((weak[item.kanji] || 0) === left) return;
    if (left) weak[item.kanji] = left;
    else delete weak[item.kanji];
    setState('kanji_test_weak', weak);
  }

  // まるつけ したら そのまま つぎの もんだいへ
  function judgeKanjiTest(result) {
    markKanjiTest(kanjiTest.items[kanjiTest.index], result);
    goNextKanjiTest();
  }

  function goNextKanjiTest() {
    if (kanjiTest.index >= kanjiTest.items.length - 1) {
      showKanjiTestEnd();
      return;
    }
    kanjiTest.index++;
    renderKanjiTest();
  }

  // 同じ 読みの 字（工・公・校 など）と まよわない ように、つかいかたの 文も 1つ 見せる。
  // 「媛（えひめけん）」のように 2字ぶんの 読みに なる ものは、kanji-yomi.js の 3つめに 書いた 文を つかう。
  function kanjiTestSentence(d, blank = '？') {
    const own = (KANJI_YOMI[d.kanji] || '').split('|')[2];
    if (own) return own.replace('＿＿', `<b class="kt-blank">${blank}</b>`);
    const p = d.patterns[randInt(0, d.patterns.length - 1)];
    return p.sentence.replace('＿＿', `<b class="kt-blank">${p.reading}</b>`);
  }

  function kanjiYomiHTML(kanji, sentence) {
    const [on, kun] = (KANJI_YOMI[kanji] || '|').split('|');
    const row = (label, yomi) => `
      <div class="kt-yomi-row"><span class="kt-yomi-label">${label}</span><span>${yomi ? yomi.replace(/・/g, '・<wbr>') : '—'}</span></div>`;
    return row('おんよみ', on) + row('くんよみ', kun) + `<p class="kt-sentence">${sentence}</p>`;
  }

  function saveCurrentKanjiProgress() {
    const { items, index, grade } = kanjiTest;
    saveKanjiProgress(grade, { index, items: items.map(i => [i.kanji, i.result, i.weakBefore]) });
  }

  function renderKanjiTest() {
    kanjiTest.token++;
    const { items, index } = kanjiTest;
    const item = items[index];
    if (index > 0 || items.some(i => i.result)) saveCurrentKanjiProgress();
    el.kanjiTestCount.textContent = `${index + 1} / ${items.length}`;
    el.kanjiTestPrevBtn.disabled = index === 0;
    el.kanjiTestNextBtn.textContent = index === items.length - 1 ? 'おわり ▶' : 'つぎ ▶';
    el.kanjiTestYomi.innerHTML = kanjiYomiHTML(item.kanji, item.sentence);
    kanjiTestPad.reset('<span class="kt-think">かみか　ゆびで　かこう</span>');
    kanjiTestPad.setEnabled(true);
    el.kanjiTestNote.textContent = '';
    el.kanjiTestAnswerBtn.textContent = '👀 こたえ';
    el.kanjiTestHintBtn.disabled = false;
    // まるつけは「こたえ」「はんてい」の あと
    showKanjiTestMarks(false);
    paintKanjiTestMarks();
  }

  function paintKanjiTestMarks() {
    const { result } = kanjiTest.items[kanjiTest.index];
    el.kanjiTestOkBtn.classList.toggle('chosen', result === 'ok');
    el.kanjiTestNgBtn.classList.toggle('chosen', result === 'ng');
  }

  // 同じ ばしょで「けす・はんてい」と「⭕・❌」を いれかえる。
  // はんていを 連打して そのまま ❌を おして しまわない ように、出て すぐは おせなく する
  let kanjiTestMarkTimer = null;
  function showKanjiTestMarks(show) {
    [el.kanjiTestOkBtn, el.kanjiTestNgBtn].forEach(b => { b.classList.toggle('hidden', !show); b.disabled = true; });
    [el.kanjiTestUndoBtn, el.kanjiTestJudgeBtn].forEach(b => { b.classList.toggle('hidden', show); b.disabled = true; });
    clearTimeout(kanjiTestMarkTimer);
    if (show) {
      kanjiTestMarkTimer = setTimeout(() => {
        [el.kanjiTestOkBtn, el.kanjiTestNgBtn].forEach(b => { b.disabled = false; });
      }, 500);
    }
  }

  // ゆびで 書いた 字を はんていして、⭕❌まで つける（ちがうと 思ったら ⭕❌の ボタンで なおせる）。
  // 書き取りの まるつけと 同じで、字の かたちが 合って いれば 書き順が ちがっても ⭕。
  async function judgeKanjiTestWriting() {
    const item = kanjiTest.items[kanjiTest.index];
    const verdict = await judgeKanjiPad(kanjiTestPad, item, el.kanjiTestYomi);
    if (!verdict || kanjiTest.items[kanjiTest.index] !== item) return;
    markKanjiTest(item, verdict.result === 'ng' ? 'ng' : 'ok');
    kanjiTestPad.setEnabled(false);
    kanjiTestPad.showResult(kanjiGhostHTML(item.kanji), verdict.bad);
    el.kanjiTestNote.textContent = '';
    showKanjiMessage(el.kanjiTestYomi, KANJI_VERDICT_LABEL[verdict.result] + verdict.message);
    el.kanjiTestHintBtn.disabled = true;
    showKanjiTestMarks(true);
    paintKanjiTestMarks();
    saveCurrentKanjiProgress();
  }

  // ---------- ゆびで 書く マス ----------
  const KANJI_VERDICT_LABEL = { ok: '⭕ ごうかく！', order: '🔺 ', ng: '❌ ' };

  // box（.kt-box）に ゆび・ペンで 線を 書けるように する。いちは 書き順データと 同じ 109×109 で もつ
  function createKanjiPad(box, onChange) {
    const pad = { strokes: [], background: '', enabled: false, pointerId: null };
    const line = (points, cls) => `<polyline class="${cls}" points="${points.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}"/>`;
    const svg = (inner) => `<svg class="kt-strokes" viewBox="0 0 109 109" aria-hidden="true">${inner}</svg>`;
    const draw = () => {
      box.innerHTML = pad.strokes.length ? svg((pad.ghost || '') + pad.strokes.map(s => line(s, 'pen')).join('')) : pad.background;
    };
    const place = (e) => {
      const r = box.getBoundingClientRect();
      const limit = v => Math.min(109, Math.max(0, v));
      return [limit((e.clientX - r.left) / r.width * 109), limit((e.clientY - r.top) / r.height * 109)];
    };
    // background … まだ 何も 書いて いない ときの なかみ　ghost … なぞる ための うすい 字
    pad.reset = (background = '', ghost = '') => {
      Object.assign(pad, { strokes: [], pointerId: null, background: ghost ? svg(ghost) : background, ghost });
      draw();
      onChange();
    };
    pad.setEnabled = (on) => {
      pad.enabled = on;
      pad.pointerId = null;
      box.classList.toggle('writable', on);
    };
    pad.undo = () => { pad.strokes.pop(); draw(); onChange(); };
    pad.showResult = (ghost, bad) => {
      box.innerHTML = svg(ghost + pad.strokes.map((s, i) => line(s, bad.includes(i) ? 'pen bad' : 'pen')).join(''));
    };
    box.addEventListener('pointerdown', (e) => {
      if (!pad.enabled || pad.pointerId !== null || (e.pointerType === 'mouse' && e.button !== 0)) return; // 2本めの ゆび・手のひらは むし
      e.preventDefault();
      kanjiTest.token++; // ヒントの アニメを とめる
      pad.pointerId = e.pointerId;
      try { box.setPointerCapture(e.pointerId); } catch (err) { /* 書く ことは できる */ }
      pad.strokes.push([place(e)]);
      draw();
    });
    box.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pad.pointerId) return;
      const stroke = pad.strokes[pad.strokes.length - 1];
      const moves = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      (moves.length ? moves : [e]).forEach(m => stroke.push(place(m)));
      box.querySelector('svg').lastElementChild.setAttribute('points', stroke.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '));
    });
    const finish = (e) => {
      if (e.pointerId !== pad.pointerId) return;
      pad.pointerId = null;
      const stroke = pad.strokes[pad.strokes.length - 1];
      const length = stroke.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - stroke[i - 1][0], p[1] - stroke[i - 1][1]) : 0), 0);
      if (length < 3) pad.strokes.pop(); // さわった だけ
      draw();
      onChange();
    };
    box.addEventListener('pointerup', finish);
    box.addEventListener('pointercancel', finish);
    // iPhoneの 虫めがね（ながおし・ダブルタップ）と 拡大は、さわった しゅんかんに 打ち消さないと 止まらない
    box.addEventListener('touchstart', (e) => { if (pad.enabled) e.preventDefault(); }, { passive: false });
    // iPhoneで、書いて いる ときに 画面が うごかない ように する
    box.addEventListener('touchmove', (e) => { if (pad.enabled) e.preventDefault(); }, { passive: false });
    return pad;
  }

  // はんていの けっかは 例文の ばしょに 出す（マスの 下だと、スマホでは 画面の そとに かくれる）
  function showKanjiMessage(yomiEl, text) {
    const line = yomiEl.querySelector('.kt-sentence');
    line.classList.add('message');
    line.textContent = text;
  }

  async function judgeKanjiPad(pad, item, yomiEl) {
    if (!pad.strokes.length) return null;
    try {
      await loadKanjiStrokes(item.grade);
    } catch (e) {
      showKanjiMessage(yomiEl, 'よみこめなかったよ。もう　いちど　おしてね。');
      return null;
    }
    return pad.strokes.length ? KANJI_JUDGE.judge(pad.strokes, item.kanji, window.KANJI_STROKES) : null;
  }

  // ながおしの メニューを 出さない（入力らんは はりつけなどに つかうので のこす）
  document.getElementById('kanji-test-screen').addEventListener('contextmenu', (e) => {
    if (!e.target.closest('input')) e.preventDefault();
  });

  const kanjiTestPad = createKanjiPad(el.kanjiTestBox, () => {
    const empty = kanjiTestPad.strokes.length === 0;
    el.kanjiTestUndoBtn.disabled = empty;
    el.kanjiTestJudgeBtn.disabled = empty;
  });

  // こたえ：うすい 字の 上を、書き順で なぞって 見せる（つぎへ すすむまで くりかえす）
  function showKanjiTestAnswer() {
    const { kanji, grade } = kanjiTest.items[kanjiTest.index];
    el.kanjiTestAnswerBtn.textContent = '🔄 もういちど';
    el.kanjiTestHintBtn.disabled = true;
    kanjiTestPad.setEnabled(false);
    if (el.kanjiTestOkBtn.classList.contains('hidden')) showKanjiTestMarks(true);
    playKanjiStrokes({ kanji, grade, box: el.kanjiTestBox, note: el.kanjiTestNote, loop: true });
  }

  // ヒント：ぜんぶの 画の 半分だけ（6画なら 3画まで。きりすて）
  function showKanjiTestHint() {
    const { kanji, grade } = kanjiTest.items[kanjiTest.index];
    kanjiTestPad.reset(); // ヒントの あとは はじめから 書く
    playKanjiStrokes({ kanji, grade, box: el.kanjiTestBox, note: el.kanjiTestNote, half: true });
  }

  // 書き順データは 学年ごとに 100KBあまり あるので、つかう 学年の ぶんだけ あとから 読みこむ
  const kanjiStrokeLoads = {};
  function loadKanjiStrokes(grade) {
    if (!kanjiStrokeLoads[grade]) {
      kanjiStrokeLoads[grade] = new Promise((resolve, reject) => {
        const own = document.querySelector('script[src*="js/script.js"]');
        const version = own ? (own.getAttribute('src').match(/\?.*$/) || [''])[0] : '';
        const script = document.createElement('script');
        script.src = `js/kanji-strokes-g${grade}.js${version}`;
        script.onload = resolve;
        script.onerror = () => {
          delete kanjiStrokeLoads[grade]; // つぎに おした ときに もう いちど ためす
          script.remove();
          reject(new Error('strokes'));
        };
        document.head.appendChild(script);
      });
    }
    return kanjiStrokeLoads[grade];
  }

  function kanjiStrokesOf(kanji) {
    return ((window.KANJI_STROKES || {})[kanji] || '').split('|').filter(Boolean);
  }

  function kanjiGhostHTML(kanji) {
    return kanjiStrokesOf(kanji).map(d => `<path class="ghost" d="${d}"/>`).join('');
  }

  // 書き順と おなじ 線の 字（データが まだ 無い ときは ふつうの 文字）
  function kanjiGlyphHTML(kanji) {
    const strokes = kanjiStrokesOf(kanji);
    if (!strokes.length) return `<span class="kt-kanji">${kanji}</span>`;
    return `<svg class="kt-strokes" viewBox="0 0 109 109" role="img" aria-label="${kanji}">${strokes.map(d => `<path class="full" d="${d}"/>`).join('')}</svg>`;
  }

  // 1画ずつ、書く はやさに 近い はやさで 線を のばす
  //   half … 半分の 画だけ（こたえが わからない ように、うすい 字は 出さない）　loop … くりかえす
  async function playKanjiStrokes({ kanji, grade, box, note, half = false, loop = false }) {
    const token = ++kanjiTest.token;
    const alive = () => token === kanjiTest.token && el.kanjiTestScreen.classList.contains('active');
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
    try {
      await loadKanjiStrokes(grade);
    } catch (e) {
      if (!alive()) return;
      if (!half) box.innerHTML = kanjiGlyphHTML(kanji);
      note.textContent = 'かきじゅんを　よみこめなかったよ。';
      return;
    }
    if (!alive()) return;
    const all = kanjiStrokesOf(kanji);
    const strokes = half ? all.slice(0, Math.floor(all.length / 2)) : all;
    if (!strokes.length) {
      if (half) note.textContent = '1かくで　かける　字だよ';
      return;
    }
    do {
      const ghost = half ? '' : kanjiGhostHTML(kanji);
      box.innerHTML = `<svg class="kt-strokes" viewBox="0 0 109 109" aria-hidden="true">${ghost}${strokes.map(d => `<path class="ink" d="${d}"/>`).join('')}</svg>`;
      const inks = box.querySelectorAll('.ink');
      await wait(300 / KANJI_STROKE_SPEED);
      for (let i = 0; i < inks.length; i++) {
        if (!alive()) return;
        const path = inks[i];
        const length = path.getTotalLength() + 1;
        const ms = Math.max(350, Math.min(1100, length * 11)) / KANJI_STROKE_SPEED;
        note.textContent = half ? `ヒント　${i + 1}かくめ` : `${i + 1}かくめ　／　ぜんぶで　${all.length}かく`;
        path.style.strokeDasharray = `${length} ${length}`;
        path.style.strokeDashoffset = length;
        path.classList.add('now');
        path.getBoundingClientRect(); // ここで いちど 描かせてから のばす
        path.style.transition = `stroke-dashoffset ${ms}ms ease-in-out`;
        path.style.strokeDashoffset = 0;
        await wait(ms + 250 / KANJI_STROKE_SPEED);
        path.classList.replace('now', 'done');
      }
      if (!alive()) return;
      note.textContent = half ? `ヒントは　${strokes.length}かくめまで。つづきを　かいてみよう` : `ぜんぶで　${all.length}かく`;
      if (loop) await wait(1200);
    } while (loop && alive());
  }

  function renderKanjiTestList() {
    const { items } = kanjiTest;
    const mark = { ok: '⭕', ng: '❌' };
    el.kanjiTestScore.textContent = `おつかれさま！　⭕　${items.filter(i => i.result === 'ok').length}　／　${items.length}`;
    el.kanjiTestList.innerHTML = items.map((item, i) => `
      <button class="kt-list-item" data-index="${i}"><span class="kt-list-no">${i + 1}</span><span class="kt-list-kanji">${kanjiGlyphHTML(item.kanji)}</span><span class="kt-list-mark">${mark[item.result] || '－'}</span></button>`).join('');
  }

  function showKanjiTestEnd() {
    saveKanjiProgress(kanjiTest.grade, null);
    renderKanjiTestList();
    showKanjiTestPanel(el.kanjiTestEnd);
  }

  // ---------- かんじを おぼえる ----------
  function startKanjiStudy(grade) {
    const pool = kanjiStudyPool(grade);
    if (pool.length === 0) return;
    kanjiStudy.grade = grade;
    kanjiStudy.index = 0;
    kanjiStudy.items = pool.map(d => ({ data: d, done: false, passed: 0 })); // passed … ゆびで 書いて 合格した 回数
    kanjiStudy.writing = false;
    el.kanjiTestTitle.textContent = `📖 ${GRADE_STATUS_LABELS[grade]}の　かんじ`;
    showKanjiTestPanel(el.kanjiStudy);
    renderKanjiStudy();
  }

  // 「おぼえた！」は 書かなくても おせる（「かいてみる」は やりたい ときだけ）。
  // 連打で つぎの 字まで すすまない ように、出て すぐは おせなく する
  function unlockKanjiStudyDone() {
    el.kanjiStudyDoneBtn.disabled = true;
    clearTimeout(kanjiStudy.unlockTimer);
    kanjiStudy.unlockTimer = setTimeout(() => { el.kanjiStudyDoneBtn.disabled = false; }, 800);
  }

  function renderKanjiStudy() {
    const { items, index, grade } = kanjiStudy;
    const { data, done, passed } = items[index];
    const { kanji } = data;
    el.kanjiStudyCount.textContent = `のこり ${items.filter(i => !i.done).length}`;
    el.kanjiStudyDoneBtn.textContent = done ? '↩ とりけす' : '✨ おぼえた！';
    el.kanjiStudyDoneBtn.classList.toggle('undo', done);
    unlockKanjiStudyDone();
    el.kanjiStudyYomi.innerHTML = kanjiYomiHTML(kanji, kanjiTestSentence(data, kanji));
    el.kanjiStudyChar.innerHTML = '';
    el.kanjiStudyAnim.innerHTML = '';
    el.kanjiStudyNote.textContent = '';
    [el.kanjiStudyPadWrap, el.kanjiStudyUndoBtn, el.kanjiStudyJudgeBtn].forEach(e => e.classList.toggle('hidden', !kanjiStudy.writing));
    [el.kanjiStudyBoxes, el.kanjiStudyMsg].forEach(e => e.classList.toggle('hidden', kanjiStudy.writing));
    el.kanjiStudyWriteBtn.textContent = kanjiStudy.writing ? '📖 おてほん' : '👆 かいてみる';
    if (kanjiStudy.writing) {
      kanjiTest.token++; // うごいて いる 書き順を とめる
      kanjiStudy.round = passed % KANJI_STUDY_ROUNDS.length; // とちゅうで おてほんを 見ても つづきから
      startKanjiStudyRound();
      return;
    }
    el.kanjiStudyMsg.textContent = '✏️ ノートにも　かいて　みよう！';
    playKanjiStrokes({ kanji, grade, box: el.kanjiStudyAnim, note: el.kanjiStudyNote, loop: true });
    const showChar = () => {
      if (kanjiStudy.items[kanjiStudy.index].data === data) el.kanjiStudyChar.innerHTML = kanjiGlyphHTML(kanji);
    };
    loadKanjiStrokes(grade).then(showChar, showChar);
  }

  // ゆびで 3回 書く。1回めは なぞり、2回めは お手本を 見ながら、3回めは 見ないで
  const KANJI_STUDY_ROUNDS = ['うすい　字を　なぞろう', 'おてほんを　見て　かこう', '見ないで　かこう'];

  const kanjiStudyPad = createKanjiPad(el.kanjiStudyPad, () => {
    const empty = kanjiStudyPad.strokes.length === 0;
    el.kanjiStudyUndoBtn.disabled = empty;
    el.kanjiStudyJudgeBtn.disabled = empty;
  });

  async function startKanjiStudyRound() {
    const { items, index, grade, round } = kanjiStudy;
    const { kanji } = items[index].data;
    const same = () => kanjiStudy.writing && kanjiStudy.round === round && kanjiStudy.items === items && kanjiStudy.index === index;
    kanjiStudy.judged = null;
    showKanjiMessage(el.kanjiStudyYomi, `${round + 1}かいめ：${KANJI_STUDY_ROUNDS[round]}`);
    el.kanjiStudyJudgeBtn.textContent = '✍️ はんてい';
    el.kanjiStudySample.innerHTML = '';
    kanjiStudyPad.setEnabled(false);
    kanjiStudyPad.reset();
    try {
      await loadKanjiStrokes(grade);
    } catch (e) {
      if (same()) showKanjiMessage(el.kanjiStudyYomi, 'よみこめなかったよ。「おてほん」を　おして　やりなおしてね。');
      return;
    }
    if (!same()) return;
    if (round < 2) el.kanjiStudySample.innerHTML = kanjiGlyphHTML(kanji);
    kanjiStudyPad.reset('', round === 0 ? kanjiGhostHTML(kanji) : '');
    kanjiStudyPad.setEnabled(true);
  }

  // 「はんてい」→ 合格なら「つぎへ」、不合格なら「もういちど」に かわる 1つの ボタン。
  // おぼえる ときは 書き順も 大事なので、書き順まで 合って いる ときだけ 合格
  async function pressKanjiStudyJudge() {
    const { items, index, grade, round, judged } = kanjiStudy;
    if (judged) {
      if (judged === 'ok') kanjiStudy.round = (round + 1) % KANJI_STUDY_ROUNDS.length;
      startKanjiStudyRound();
      return;
    }
    const { kanji } = items[index].data;
    const verdict = await judgeKanjiPad(kanjiStudyPad, { kanji, grade }, el.kanjiStudyYomi);
    if (!verdict || kanjiStudy.judged || kanjiStudy.items !== items || kanjiStudy.index !== index || !kanjiStudy.writing) return;
    kanjiStudy.judged = verdict.result;
    kanjiStudyPad.setEnabled(false);
    kanjiStudyPad.showResult(kanjiGhostHTML(kanji), verdict.bad);
    const passed = verdict.result === 'ok';
    if (passed) items[index].passed = Math.max(items[index].passed, round + 1);
    const finished = passed && round === KANJI_STUDY_ROUNDS.length - 1;
    showKanjiMessage(el.kanjiStudyYomi, finished ? '👑 3かい　ごうかく！「おぼえた！」を　おそう' : KANJI_VERDICT_LABEL[verdict.result] + verdict.message);
    el.kanjiStudyJudgeBtn.textContent = passed && !finished ? 'つぎへ ▶' : '🔄 もういちど';
    el.kanjiStudyUndoBtn.disabled = true;
    // 連打で けっかを 見ないまま すすまない ように
    el.kanjiStudyJudgeBtn.disabled = true;
    setTimeout(() => { if (kanjiStudy.judged) el.kanjiStudyJudgeBtn.disabled = false; }, 600);
  }

  function moveKanjiStudy(step) {
    const count = kanjiStudy.items.length;
    kanjiStudy.index = (kanjiStudy.index + step + count) % count;
    renderKanjiStudy();
  }

  function toggleKanjiStudyDone() {
    const { items, index } = kanjiStudy;
    const item = items[index];
    item.done = !item.done;
    setKanjiLearned(item.data.kanji, item.done);
    if (!item.done) {
      renderKanjiStudy();
      return;
    }
    // つぎの まだの 字へ。ぜんぶ おわったら 学年えらびに もどる
    const step = items.findIndex((_, i) => !items[(index + i) % items.length].done);
    if (step < 0) openKanjiTestMenu();
    else moveKanjiStudy(step);
  }

  // ---------- かんじを さがす ----------
  // よみ（音・訓）、じゅくごの よみ、かんじ そのもの で さがす。小学校の 1026字ぜんぶが あいて（とうろくは かかわらない）
  let kanjiSearchIndex = null;
  let kanjiSearchScroll = 0; // 字を 見て もどった とき、けっかの つづきから 見られる ように

  function toSearchKana(text) {
    return text.normalize('NFKC').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/\s/g, '');
  }

  function getKanjiSearchIndex() {
    if (!kanjiSearchIndex) {
      kanjiSearchIndex = Object.keys(ZUKAN_GRADE_KEY).map(Number).flatMap(grade => KANJI_DATASETS[ZUKAN_GRADE_KEY[grade]].data.map(data => {
        const yomi = (KANJI_YOMI[data.kanji] || '|').split('|').slice(0, 2).flatMap(y => toSearchKana(y).split('・')).filter(Boolean);
        const full = yomi.map(y => y.replace(/[()]/g, ''));             // まな(ぶ) → まなぶ
        const stems = yomi.map(y => y.replace(/\(.*$/, ''));           // まな(ぶ) → まな
        return { data, grade, full, exact: new Set([...full, ...stems, ...data.patterns.map(p => toSearchKana(p.reading))]) };
      }));
    }
    return kanjiSearchIndex;
  }

  // ぴったりの 字 → じゅくごに 入って いる 字 → よみの はじめが おなじ 字 の じゅん
  function searchKanji(query) {
    const index = getKanjiSearchIndex();
    const byKanji = chars => [...chars].map(c => index.find(k => k.data.kanji === c)).filter(Boolean);
    const typed = byKanji(query);
    if (typed.length) return [...new Set(typed)];
    const words = Object.values(KANJI_WORD_DATASETS).flat().filter(w => toSearchKana(w.reading) === query);
    return [...new Set([
      ...index.filter(k => k.exact.has(query)),
      ...words.flatMap(w => byKanji(w.word)),
      ...index.filter(k => k.full.some(y => y.startsWith(query))),
    ])];
  }

  function renderKanjiSearch() {
    // ローマ字で うって いる とちゅうの「k」などは むしする
    const query = toSearchKana(el.kanjiSearchInput.value).replace(/[a-z]+$/i, '');
    const found = query ? searchKanji(query) : [];
    if (!query) el.kanjiSearchMsg.textContent = 'ひらがなで　よみを　いれてね。（れい：やま、がっこう）　小学校の　かんじが　ぜんぶ　さがせるよ。';
    else if (!found.length) el.kanjiSearchMsg.textContent = 'みつからなかったよ。べつの　よみで　さがしてみよう。';
    else el.kanjiSearchMsg.textContent = `${found.length}字　みつかったよ。見たい　字を　おしてね。`;
    el.kanjiSearchList.innerHTML = found.map(k => `
      <button class="kt-list-item" data-kanji="${k.data.kanji}"><span class="kt-list-kanji" data-kanji="${k.data.kanji}">${kanjiGlyphHTML(k.data.kanji)}</span><span class="kt-list-mark">${k.grade}年生</span></button>`).join('');
    // 書き順データが とどいたら、おなじ 書体に そろえる
    [...new Set(found.map(k => k.grade))].forEach(grade => {
      loadKanjiStrokes(grade).then(() => {
        el.kanjiSearchList.querySelectorAll('.kt-list-kanji').forEach(s => {
          if (s.querySelector('.kt-kanji')) s.innerHTML = kanjiGlyphHTML(s.dataset.kanji);
        });
      }).catch(() => {});
    });
  }

  function openKanjiSearch() {
    el.kanjiTestTitle.textContent = '🔍 かんじを　さがす';
    showKanjiTestPanel(el.kanjiSearch);
    showScreen(el.kanjiTestScreen);
  }

  function showKanjiSearchDetail(kanji) {
    const { data, grade } = getKanjiSearchIndex().find(k => k.data.kanji === kanji);
    kanjiSearchScroll = window.scrollY;
    el.kanjiSearchInput.blur(); // キーボードを しまう
    el.kanjiTestTitle.textContent = `🔍 ${GRADE_STATUS_LABELS[grade]}の　かんじ`;
    const own = (KANJI_YOMI[kanji] || '').split('|')[2];
    const sentences = own ? [own.replace('＿＿', `<ruby>${kanji}</ruby>`)]
      : data.patterns.map(p => p.sentence.replace('＿＿', `<ruby>${kanji}<rt>${p.reading}</rt></ruby>`));
    el.kanjiSearchYomi.innerHTML = kanjiYomiHTML(kanji, sentences.join('<br>'));
    el.kanjiSearchChar.innerHTML = '';
    el.kanjiSearchAnim.innerHTML = '';
    el.kanjiSearchNote.textContent = '';
    showKanjiTestPanel(el.kanjiSearchDetail);
    window.scrollTo(0, 0);
    playKanjiStrokes({ kanji, grade, box: el.kanjiSearchAnim, note: el.kanjiSearchNote, loop: true });
    const token = kanjiTest.token;
    const showChar = () => { if (token === kanjiTest.token) el.kanjiSearchChar.innerHTML = kanjiGlyphHTML(kanji); };
    loadKanjiStrokes(grade).then(showChar, showChar);
  }

  el.kanjiSearchLinkBtn.addEventListener('click', () => {
    el.kanjiSearchInput.value = '';
    renderKanjiSearch();
    openKanjiSearch();
    el.kanjiSearchInput.focus();
  });
  el.kanjiSearchInput.addEventListener('input', renderKanjiSearch);
  el.kanjiSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    el.kanjiSearchInput.blur();
  });
  el.kanjiSearchList.addEventListener('click', (e) => {
    const cell = e.target.closest('.kt-list-item');
    if (cell) showKanjiSearchDetail(cell.dataset.kanji);
  });

  el.kanjiTestLinkBtn.addEventListener('click', () => openKanjiTestMenu('test'));
  el.kanjiStudyLinkBtn.addEventListener('click', () => openKanjiTestMenu('study'));
  el.kanjiStudyPrevBtn.addEventListener('click', () => moveKanjiStudy(-1));
  el.kanjiStudyNextBtn.addEventListener('click', () => moveKanjiStudy(1));
  el.kanjiStudyDoneBtn.addEventListener('click', toggleKanjiStudyDone);
  el.kanjiStudyWriteBtn.addEventListener('click', () => {
    kanjiStudy.writing = !kanjiStudy.writing;
    renderKanjiStudy();
  });
  el.kanjiStudyUndoBtn.addEventListener('click', () => kanjiStudyPad.undo());
  el.kanjiStudyJudgeBtn.addEventListener('click', pressKanjiStudyJudge);
  el.kanjiTestUndoBtn.addEventListener('click', () => kanjiTestPad.undo());
  el.kanjiTestJudgeBtn.addEventListener('click', judgeKanjiTestWriting);
  el.kanjiTestBackBtn.addEventListener('click', () => {
    if (!el.kanjiSearchDetail.classList.contains('hidden')) {
      openKanjiSearch(); // 入れた ことばと けっかは そのまま
      window.scrollTo(0, kanjiSearchScroll);
      return;
    }
    if (!el.kanjiSearch.classList.contains('hidden')) {
      renderProfileScreen();
      showScreen(el.recordsScreen);
      return;
    }
    if (el.kanjiTestMenu.classList.contains('hidden')) {
      openKanjiTestMenu();
      return;
    }
    renderProfileScreen();
    showScreen(el.recordsScreen);
  });
  el.kanjiTestGrades.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled) return;
    if (btn.dataset.grade === KANJI_MISS_KEY) {
      gameFromDailyGoal = true; // おわったら マイページに もどる
      startKanjiMiss();
      return;
    }
    const grade = btn.dataset.grade === KANJI_WEAK_KEY ? KANJI_WEAK_KEY : Number(btn.dataset.grade);
    if (kanjiTest.view === 'study') startKanjiStudy(grade);
    else startKanjiTest(grade, btn.classList.contains('kt-restart-btn'));
  });
  el.kanjiTestAnswerBtn.addEventListener('click', showKanjiTestAnswer);
  el.kanjiTestHintBtn.addEventListener('click', showKanjiTestHint);
  el.kanjiTestPrevBtn.addEventListener('click', () => {
    if (kanjiTest.index === 0) return;
    kanjiTest.index--;
    renderKanjiTest();
  });
  el.kanjiTestNextBtn.addEventListener('click', () => {
    goNextKanjiTest();
  });
  el.kanjiTestOkBtn.addEventListener('click', () => judgeKanjiTest('ok'));
  el.kanjiTestNgBtn.addEventListener('click', () => judgeKanjiTest('ng'));
  el.kanjiTestList.addEventListener('click', (e) => {
    const cell = e.target.closest('.kt-list-item');
    if (!cell) return;
    const item = kanjiTest.items[Number(cell.dataset.index)];
    markKanjiTest(item, item.result === 'ok' ? 'ng' : 'ok');
    renderKanjiTestList();
  });
  el.kanjiTestAgainBtn.addEventListener('click', () => {
    if (kanjiTestPool(kanjiTest.grade).length) startKanjiTest(kanjiTest.grade);
    else openKanjiTestMenu(); // にがてが ぜんぶ なくなった
  });
  el.kanjiTestFinishBtn.addEventListener('click', () => openKanjiTestMenu());

  el.kanjiLearnLinkBtn.addEventListener('click', () => {
    selectedKanjiLearnGrade = null;
    renderKanjiLearnScreen();
    showScreen(el.kanjiLearnScreen);
  });

  el.kanjiLearnBackBtn.addEventListener('click', () => {
    renderProfileScreen();
    showScreen(el.recordsScreen);
  });

  el.kanjiLearnGradeTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.grade-tab-btn');
    if (!btn) return;
    selectedKanjiLearnGrade = Number(btn.dataset.grade);
    renderKanjiLearnScreen();
  });

  el.kanjiLearnGrid.addEventListener('click', (e) => {
    const cell = e.target.closest('.kanji-learn-cell');
    if (!cell) return;
    const kanji = cell.dataset.kanji;
    setKanjiLearned(kanji, !isKanjiLearned(kanji, loadKanjiLearned()));
    renderKanjiLearnScreen();
  });

  el.manabuKukuBackBtn.addEventListener('click', () => {
    leaveLearnScreen();
  });

  el.manabuDanGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.manabu-dan-btn');
    if (!btn) return;
    manabuKukuDan = Number(btn.dataset.dan);
    manabuKukuStep = 1;
    renderManabuDanGrid();
    renderManabuKukuStage();
  });

  el.manabuPrevBtn.addEventListener('click', () => {
    if (manabuKukuStep <= 1) return;
    manabuKukuStep--;
    renderManabuKukuStage();
  });

  el.manabuNextBtn.addEventListener('click', () => {
    if (manabuKukuStep >= 9) return;
    manabuKukuStep++;
    renderManabuKukuStage();
  });

  el.manabuHissanBackBtn.addEventListener('click', () => {
    leaveLearnScreen();
  });

  el.hissanTypeGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.hissan-type-btn');
    if (!btn) return;
    hissanTypeIndex = Number(btn.dataset.index);
    hissanProblemIndex = 0;
    hissanStep = 1;
    renderHissanTypeGrid();
    renderHissanStage();
  });

  el.hissanPrevBtn.addEventListener('click', () => {
    if (hissanStep <= 1) return;
    hissanStep--;
    renderHissanStage();
  });

  el.hissanNextBtn.addEventListener('click', () => {
    if (hissanStep >= hissanPhases(hissanCurrent()).length) return;
    hissanStep++;
    renderHissanStage();
  });

  el.hissanNextProblemBtn.addEventListener('click', () => {
    hissanProblemIndex++;
    hissanStep = 1;
    renderHissanStage();
  });

  el.manabuTokeiBackBtn.addEventListener('click', () => {
    stopTokeiAnim();
    leaveLearnScreen();
  });

  el.tokeiTopicGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.hissan-type-btn');
    if (!btn) return;
    tokeiTopicIndex = Number(btn.dataset.index);
    tokeiStep = 1;
    renderTokeiTopicGrid();
    renderTokeiStage();
  });

  el.tokeiPrevBtn.addEventListener('click', () => {
    if (tokeiStep <= 1) return;
    tokeiStep--;
    renderTokeiStage();
  });

  el.tokeiNextBtn.addEventListener('click', () => {
    if (tokeiStep >= TOKEI_TOPICS[tokeiTopicIndex].steps) return;
    tokeiStep++;
    renderTokeiStage();
  });

  // ---------- レッスン（データで つくる 学習ページ） ----------
  el.lessonBackBtn.addEventListener('click', () => {
    leaveLearnScreen();
  });

  el.lessonTopicGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.hissan-type-btn');
    if (!btn) return;
    lessonTopicIndex = Number(btn.dataset.index);
    lessonPage = 0;
    lessonTap = 0;
    lessonQuizIndex = 0;
    lessonQuizPicked = null;
    renderLessonTopicGrid();
    renderLessonStage();
  });

  el.lessonPrevBtn.addEventListener('click', goLessonBack);
  el.lessonNextBtn.addEventListener('click', goLessonForward);

  // 図の まわりは どこを タップしても すすむ。ページの さいごでは すすまない
  // （連打の いきおいで、つぎの ページや たしかめの こたえを おして しまわない ように）
  el.lessonStepView.addEventListener('click', (e) => {
    if (e.target.closest('button, details, a')) return;
    if (lessonTap < lessonTapStates.length) goLessonForward();
  });

  el.lessonQuiz.addEventListener('click', (e) => {
    const choice = e.target.closest('.lesson-quiz-choice');
    if (choice) {
      if (lessonQuizPicked !== null) return; // 2回おしても 変わらない
      lessonQuizPicked = Number(choice.dataset.choice);
      renderLessonQuiz();
      return;
    }
    if (e.target.closest('[data-lesson-quiz-next]')) {
      lessonQuizIndex++;
      lessonQuizPicked = null;
      renderLessonQuiz();
      return;
    }
    if (e.target.closest('[data-lesson-quiz-again]')) {
      lessonQuizIndex = 0;
      lessonQuizPicked = null;
      renderLessonQuiz();
    }
  });


  el.avatarIconWrap.addEventListener('click', () => {
    renderEquipmentScreen();
    showScreen(el.equipmentScreen);
  });
  el.avatarIconWrap.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      renderEquipmentScreen();
      showScreen(el.equipmentScreen);
    }
  });

  el.equipmentBackBtn.addEventListener('click', () => {
    renderProfileScreen();
    showScreen(el.recordsScreen);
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
      return;
    }
    // 行そのものを タップ → その回の くわしい きろく
    const openArea = e.target.closest('.record-open');
    if (openArea) openRecordDetail(openArea.dataset.detailId);
  });

  // キーボードでも ひらけるように（行は button ではないので じぶんで ひろう）
  el.recordsList.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const openArea = e.target.closest('.record-open');
    if (!openArea) return;
    e.preventDefault();
    openRecordDetail(openArea.dataset.detailId);
  });

  el.recordDetailBackBtn.addEventListener('click', () => {
    recordDetailId = null;
    showScreen(el.historyScreen);
  });

  el.loadingRetryBtn.addEventListener('click', () => location.reload());

  // ---------- むかしのローカルデータの引っこし（1回だけ） ----------
  // 初期開発のころはブラウザのローカル保存を本体にしていた。その端末にしか無いきろく・もちがねを、
  // はじめてこの版を開いたときに1回だけクラウドへ送って合流させる。
  // 合流のしかたは「どの端末からやっても同じ結果になる」ように、
  // きろく＝idでまとめる／かんじ＝回数の多いほう／もちがね＝多いほう にしてある。
  function readLegacy(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  // むかしのお金のルール（1問せいかいごとに1〜3円／日課を達成した日に30円）。
  // いまは「ときおわったら5円」だけだが、ローカルに「もらった合計」が入っていない古い端末の
  // 合計を当時のルールで計算しなおすために、ここにだけのこしてある。
  const LEGACY_MONEY_PER_CORRECT = {
    add10: 1, add20: 1, sub10: 1, sub20: 1,
    word10: 3, word20: 3,
    clock1: 2, clock2: 2, clock3: 2,
    kanji1: 1, kanji2: 1, kanji3: 1,
    coin1: 2,
  };
  const LEGACY_DAILY_BONUS_AMOUNT = 30;

  // ローカルに「もらった合計」が入っていない古い端末のための計算（むかしの計算方法）
  function legacyEarnedTotalOf(history, bonusDates) {
    const earned = history.reduce((sum, h) => sum + h.correct * (LEGACY_MONEY_PER_CORRECT[h.key] || 1), 0);
    const speed = Object.keys(MODE_KIND)
      .filter(key => MODE_KIND[key] === 'number')
      .reduce((sum, key) => sum + countSpeedBonuses(history, key) * SPEED_BONUS_AMOUNT, 0);
    return earned + bonusDates.length * LEGACY_DAILY_BONUS_AMOUNT + speed;
  }

  async function migrateLegacyLocalDataOnce() {
    if (localStorage.getItem(MIGRATED_FLAG)) return;
    const jobs = [];

    // きろく：idでかさならないので、そのままクラウドへ送ってよい
    const legacyHistory = (readLegacy(LEGACY_KEYS.history, []) || []).filter(h => h && h.id);
    legacyHistory.forEach(h => {
      jobs.push(cloudUpsert('tokkun_history', entryToRow(h), 'きろくの引っこし'));
      if (!cache.history.some(x => x.id === h.id)) cache.history.push(h);
    });
    cache.history.sort((a, b) => new Date(a.date) - new Date(b.date));

    // かんじ せいせき：seen・correct それぞれ「多いほう」をのこす
    const legacyStats = readLegacy(LEGACY_KEYS.kanjiStats, {}) || {};
    Object.keys(legacyStats).forEach(kanji => {
      const local = legacyStats[kanji] || {};
      const cloud = cache.kanjiStats[kanji] || { seen: 0, correct: 0 };
      const merged = {
        seen: Math.max(cloud.seen || 0, local.seen || 0),
        correct: Math.max(cloud.correct || 0, local.correct || 0),
      };
      if (merged.seen === cloud.seen && merged.correct === cloud.correct) return;
      cache.kanjiStats[kanji] = merged;
      jobs.push(cloudUpsert('tokkun_kanji_stats',
        { kanji, seen: merged.seen, correct: merged.correct, updated_at: new Date().toISOString() },
        'かんじせいせきの引っこし'));
    });

    // ならった かんじ：あとでさわったほう（updatedAtが新しいほう）をのこす
    const legacyLearned = readLegacy(LEGACY_KEYS.kanjiLearned, {}) || {};
    Object.keys(legacyLearned).forEach(kanji => {
      const raw = legacyLearned[kanji];
      // むかしは true/false だけを入れていたので、その形も読む（時刻は「いちばん古い」あつかい）
      const local = typeof raw === 'boolean'
        ? { learned: raw, updatedAt: new Date(0).toISOString() }
        : raw;
      if (!local) return;
      const cloud = cache.kanjiLearned[kanji];
      const cloudTime = cloud && cloud.updatedAt ? new Date(cloud.updatedAt) : null;
      const localTime = local.updatedAt ? new Date(local.updatedAt) : new Date(0);
      if (cloudTime && cloudTime >= localTime) return;
      const record = { learned: !!local.learned, updatedAt: localTime.toISOString() };
      cache.kanjiLearned[kanji] = record;
      jobs.push(cloudUpsert('tokkun_kanji_learned',
        { kanji, learned: record.learned, updated_at: record.updatedAt },
        'ならったかんじの引っこし'));
    });

    // つかったきろく：同じ買いものを2台ぶん二重に数えないよう、日時から決まるidをつける
    const legacySpent = (readLegacy(LEGACY_KEYS.spent, []) || []).filter(x => x && x.amount > 0);
    legacySpent.forEach(sp => {
      const id = `legacy-spend-${sp.date}-${sp.amount}`;
      if (cache.ledger.some(r => r.id === id)) return;
      const row = { id, kind: 'spend', amount: sp.amount, reason: sp.item || null, created_at: sp.date };
      cache.ledger.push(row);
      jobs.push(cloudUpsert('tokkun_money_ledger', row, 'つかったきろくの引っこし'));
    });

    // 日課ボーナスをもらった日：両方を合わせる（おかねは下の「もらった合計」にふくまれている）
    const legacyBonusDates = (readLegacy(LEGACY_KEYS.dailyBonus, []) || []).filter(d => typeof d === 'string');
    if (legacyBonusDates.length > 0) {
      const merged = Array.from(new Set(loadDailyBonusDates().concat(legacyBonusDates))).sort();
      cache.state.daily_bonus_dates = merged;
      jobs.push(cloudUpsert('tokkun_state',
        { key: 'daily_bonus_dates', value: merged, updated_at: new Date().toISOString() },
        '日課ボーナスの引っこし'));
    }

    // 学年・きょうのもくひょう：クラウドにまだ無いときだけ引きつぐ
    const legacyAnchor = readLegacy(LEGACY_KEYS.gradeAnchor, null);
    if (legacyAnchor && typeof legacyAnchor.grade === 'number' && !getState('grade_anchor', null)) {
      cache.state.grade_anchor = legacyAnchor;
      jobs.push(cloudUpsert('tokkun_state',
        { key: 'grade_anchor', value: legacyAnchor, updated_at: new Date().toISOString() },
        '学年の引っこし'));
    }
    const legacyTask = readLegacy(LEGACY_KEYS.dailyTask, null);
    if (legacyTask && !getState('daily_task_modes', null)) {
      cache.state.daily_task_modes = legacyTask;
      jobs.push(cloudUpsert('tokkun_state',
        { key: 'daily_task_modes', value: legacyTask, updated_at: new Date().toISOString() },
        'きょうのもくひょうの引っこし'));
    }

    // もちがね：ローカルの「もらった合計」のほうが多いぶんだけ、台帳に足す
    const rawEarned = Number(readLegacy(LEGACY_KEYS.earnedTotal, NaN));
    const legacyEarned = Number.isNaN(rawEarned)
      ? legacyEarnedTotalOf(legacyHistory, legacyBonusDates)
      : rawEarned;
    const diff = legacyEarned - ledgerSum('earn');
    if (diff > 0) {
      const row = { id: makeId(), kind: 'earn', amount: diff, reason: 'migration', created_at: new Date().toISOString() };
      cache.ledger.push(row);
      jobs.push(cloudUpsert('tokkun_money_ledger', row, 'もちがねの引っこし'));
    }

    const results = await Promise.all(jobs);
    // ぜんぶ送れたときだけ「引っこしずみ」の目印をつける（失敗したら次の起動でやりなおす）
    if (results.every(Boolean)) {
      localStorage.setItem(MIGRATED_FLAG, new Date().toISOString());
      if (jobs.length > 0) console.info(`むかしのデータ ${jobs.length}件をクラウドへ引っこしました`);
    }
  }

  // ---------- 起動 ----------
  function showBootError(message) {
    const detail = lastLoadError
      ? `<br><span class="loading-detail">${lastLoadError}</span>`
      : '';
    el.loadingMessage.innerHTML = `⚠ ${message}<br><span class="loading-sub">インターネットに つながっているか かくにんして、もういちど ためしてね。</span>${detail}`;
    el.loadingRetryBtn.classList.remove('hidden');
    showScreen(el.loadingScreen);
  }

  async function boot() {
    if (!supa) {
      showBootError('つうしんの じゅんびが できませんでした');
      return;
    }
    // データはすべてクラウドにある。よみこめないまま遊ばせると、空っぽの内容でクラウドを
    // 上書きしてしまうおそれがあるので、ここで止める（ローカルに控えを持たない作りのため）。
    const loaded = await loadAllFromCloud();
    if (!loaded) {
      showBootError('データを よみこめませんでした');
      return;
    }
    await migrateLegacyLocalDataOnce();
    // ホーム（きょてん）は goToHomeScreen で 出しなおすので、ここでは 作らない
    renderProfileScreen();
    showScreen(el.recordsScreen);
  }

  // 例外が出たまま放置すると「よみこみちゅう…」で固まって原因がわからなくなるので、
  // かならずうけとめて画面に出す。
  boot().catch(e => {
    console.error('起動に失敗しました', e);
    paintFatalError('boot: ' + ((e && e.message) || e));
  });
})();
