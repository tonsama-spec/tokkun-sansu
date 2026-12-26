// ============================================================
// ゆびで 書いた 漢字の 合否はんてい
// ------------------------------------------------------------
// KANJI_JUDGE.judge(書いた線, 漢字, 書き順データ) → { result, message, bad }
//   書いた線 … [[[x, y], …], …]　1画ごとの 点の ならび（109×109 の マスの 中の いち）
//   書き順データ … { 漢字: '線|線|…' }（js/kanji-strokes-g*.js）
//   result … 'ok'     字も 書き順も あっている
//            'order'  字の かたちは あっているが、書き順か 線の むきが ちがう
//            'ng'     かたちか 画数が ちがう
//   bad … ちがって いた 画の ばんごう（0はじまり、書いた線の ほう）
//
// しくみ：字ぜんたいの いちと 大きさを お手本に そろえてから、1画ずつ お手本との ずれを はかる。
// 小さく 書いた・はしに よった だけでは 不合格に しない。数字は 109 の マスでの 長さ。
// ============================================================
const KANJI_JUDGE = (() => {
  const POINTS = 24;        // 1画を いくつの 点で くらべるか
  const MEAN_LIMIT = 10;    // 字ぜんたいの ずれの 平均が これまでなら 合格
  const STROKE_LIMIT = 19;  // 1画だけの ずれは ここまで ゆるす
  const MIN_SIZE = 30;      // これより 小さい 字は よみとれない
  const OTHER_MARGIN = 0.8; // にた 字（土と士 など）の ほうが これだけ 近ければ、その字を 書いたと みなす

  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

  // SVGの 線（M・m・C・c・S・s だけ）を 点の ならびに する
  function parsePath(d) {
    const points = [];
    let x = 0, y = 0, cx = 0, cy = 0;
    for (const [, cmd, args] of d.matchAll(/([MmCcSs])([^A-Za-z]*)/g)) {
      const n = (args.match(/-?(?:\d+\.\d+|\.\d+|\d+)/g) || []).map(Number);
      const relative = cmd === cmd.toLowerCase();
      if (cmd === 'M' || cmd === 'm') {
        x = relative ? x + n[0] : n[0];
        y = relative ? y + n[1] : n[1];
        cx = x; cy = y;
        points.push([x, y]);
        continue;
      }
      const size = cmd === 'C' || cmd === 'c' ? 6 : 4;
      for (let i = 0; i + size <= n.length; i += size) {
        const v = n.slice(i, i + size).map((k, j) => (relative ? k + (j % 2 ? y : x) : k));
        const [x1, y1, x2, y2, x3, y3] = size === 6 ? v : [2 * x - cx, 2 * y - cy, ...v];
        for (let s = 1; s <= 10; s++) {
          const t = s / 10, u = 1 - t;
          points.push([
            u * u * u * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
            u * u * u * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
          ]);
        }
        x = x3; y = y3; cx = x2; cy = y2;
      }
    }
    return points;
  }

  // おなじ 間かくの 点 POINTS こに なおす
  function resample(points) {
    const total = points.reduce((sum, p, i) => (i ? sum + dist(p, points[i - 1]) : 0), 0);
    if (!total) return Array.from({ length: POINTS }, () => points[0].slice());
    const step = total / (POINTS - 1);
    const out = [points[0].slice()];
    let walked = 0;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], len = dist(a, b);
      while (len && out.length < POINTS - 1 && walked + len >= step * out.length) {
        const t = (step * out.length - walked) / len;
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
      walked += len;
    }
    while (out.length < POINTS) out.push(points[points.length - 1].slice());
    return out;
  }

  function box(strokes) {
    const all = strokes.flat();
    const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
    const [x1, x2, y1, y2] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    return { cx: (x1 + x2) / 2, cy: (y1 + y2) / 2, w: x2 - x1, h: y2 - y1 };
  }

  // 書いた 字を お手本の いち・大きさに そろえる（たてと よこは 少しだけ べつべつに のばす）
  function align(strokes, ref) {
    const a = box(strokes), b = box(ref);
    const base = Math.max(b.w, b.h) / Math.max(a.w, a.h);
    const fit = (from, to) => (from > 25 && to > 25 ? Math.min(1.25, Math.max(0.8, to / from / base)) : 1) * base;
    const sx = fit(a.w, b.w), sy = fit(a.h, b.h);
    return strokes.map(s => s.map(([x, y]) => [(x - a.cx) * sx + b.cx, (y - a.cy) * sy + b.cy]));
  }

  const gap = (s, r) => s.reduce((sum, p, i) => sum + dist(p, r[i]), 0) / POINTS;
  const flip = s => s.slice().reverse();
  const mean = list => list.reduce((a, b) => a + b, 0) / list.length;

  // ずれの 合計が いちばん 小さく なる 組み合わせ（ハンガリー法）。書いた i画め → お手本の なん画め
  function assign(cost) {
    const n = cost.length;
    const u = Array(n + 1).fill(0), v = Array(n + 1).fill(0), match = Array(n + 1).fill(0), way = Array(n + 1).fill(0);
    for (let i = 1; i <= n; i++) {
      match[0] = i;
      let j0 = 0;
      const min = Array(n + 1).fill(Infinity), used = Array(n + 1).fill(false);
      do {
        used[j0] = true;
        const i0 = match[j0];
        let delta = Infinity, j1 = 0;
        for (let j = 1; j <= n; j++) {
          if (used[j]) continue;
          const cur = cost[i0 - 1][j - 1] - u[i0] - v[j];
          if (cur < min[j]) { min[j] = cur; way[j] = j0; }
          if (min[j] < delta) { delta = min[j]; j1 = j; }
        }
        for (let j = 0; j <= n; j++) {
          if (used[j]) { u[match[j]] += delta; v[j] -= delta; } else min[j] -= delta;
        }
        j0 = j1;
      } while (match[j0]);
      do { const j1 = way[j0]; match[j0] = match[j1]; j0 = j1; } while (j0);
    }
    const out = [];
    for (let j = 1; j <= n; j++) out[match[j] - 1] = j - 1;
    return out;
  }

  const refCache = {};
  function refOf(kanji, data) {
    if (!refCache[kanji] && data[kanji]) refCache[kanji] = data[kanji].split('|').map(d => resample(parsePath(d)));
    return refCache[kanji] || null;
  }

  // 書き順も むきも 気にせず、いちばん よく かさなる 組み合わせで くらべる
  function shapeOf(strokes, ref) {
    const user = align(strokes, ref);
    const cost = user.map(s => ref.map(r => Math.min(gap(s, r), gap(flip(s), r))));
    const order = assign(cost);
    const gaps = order.map((j, i) => cost[i][j]);
    return { user, order, gaps, mean: mean(gaps) };
  }

  function judge(raw, kanji, data) {
    const ref = refOf(kanji, data);
    if (!ref || !raw.length) return null;
    const strokes = raw.map(resample);
    const size = box(strokes);
    if (Math.max(size.w, size.h) < MIN_SIZE) return { result: 'ng', message: 'もっと　大きく　かいてみよう。', bad: [] };
    if (strokes.length !== ref.length) {
      return { result: 'ng', message: `かくすうが　ちがうよ。${strokes.length}かくで　かいたけど、ただしくは　${ref.length}かく。`, bad: [] };
    }

    // まず 書いた じゅんばんの まま くらべる。だめなら いちばん あう 組み合わせを さがす
    const shape = shapeOf(strokes, ref);
    const straight = shape.user.map((s, i) => gap(s, ref[i]));
    const passes = gaps => mean(gaps) <= MEAN_LIMIT && Math.max(...gaps) <= STROKE_LIMIT;
    if (!passes(shape.gaps)) {
      const bad = shape.gaps.map((g, i) => (g > Math.max(MEAN_LIMIT, shape.mean) ? i : -1)).filter(i => i >= 0);
      return { result: 'ng', message: 'かたちが　ちがう　ところが　あるよ。あかい　せんを　みてね。', bad };
    }
    for (const other of Object.keys(data)) {
      const otherRef = other !== kanji && refOf(other, data);
      if (!otherRef || otherRef.length !== ref.length) continue;
      if (shapeOf(strokes, otherRef).mean < shape.mean * OTHER_MARGIN) {
        return { result: 'ng', message: `「${other}」に　みえるよ。にて　いる　字に　気を　つけよう。`, bad: [] };
      }
    }

    // 入れかわって いても ほとんど おなじ ところに ある 線どうしなら、書いた じゅんばんを 正しいと みる
    if (passes(straight) && mean(straight) <= shape.mean + 1.5) return { result: 'ok', message: '', bad: [] };
    const wrongOrder = shape.order.findIndex((j, i) => j !== i);
    if (wrongOrder >= 0) {
      return { result: 'order', message: `字は　あってる！　かきじゅんが　${wrongOrder + 1}かくめから　ちがうよ。`, bad: [wrongOrder] };
    }
    const reversed = shape.user.map((s, i) => (gap(flip(s), ref[i]) < straight[i] ? i : -1)).filter(i => i >= 0);
    if (!reversed.length) return { result: 'ok', message: '', bad: [] };
    return { result: 'order', message: `字は　あってる！　${reversed[0] + 1}かくめの　せんの　むきが　はんたいだよ。`, bad: reversed };
  }

  return { judge, parsePath };
})();
