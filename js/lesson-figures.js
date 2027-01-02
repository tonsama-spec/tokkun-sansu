// ============================================================
// まなびのもり：図の 部品（算数の 図解）
// ------------------------------------------------------------
// learn-data-g*.js の visual に { type: 'dots', ... } のように 書くと、ここの 関数が 図に する。
// 色（kind）は どの図でも 同じ：a=青 / b=オレンジ / g=みどり / dim=グレー / x=なし（点線）
//
// ・dots   … ●の まとまり。rows の 中は まとまりか「＋」などの 文字
//            { type:'dots', rows:[[ {n:8, frame:10}, '＋', {n:5, kind:'b', cross:2, per:5, label:'5'} ]] }
//            frame=空の わくを ふくめた 数、cross=うしろから なん個 けすか、per=よこに ならべる 数
// ・tens   … 100の いた・10の ぼう・ばら。{ type:'tens', rows:[[ {h:2, t:3, o:4, label:'234'} ]] }（size で 大きさ。省くと 4.4）
// ・tape   … テープ図。rows の 1つが 1本。{ label, top, segs:[{w:3, label:'3', kind:'a'}] }
//            { d:5, n:2 } と 書くと「5つに 分けた 2つぶん」。max で 本どうしの 長さを そろえる
// ・pie    … 円。items に { n:1, d:4, label } か { segs:[{p:40, label, kind}] }（p は %）
// ・chart  … グラフ。kind: 'bar' / 'line' / 'hist' / 'xy'
// ・clock  … 時計。items に { h, m, s, from, label }（from=ぬり はじめの 分）。文字を はさむと 矢印などに なる
// ・scale  … はかり。{ max:1000, step:200, at:600, unit:'g' }
// ・ruler  … ものさし。{ cm:8, bars:[{from:0, to:4.5, label}] }
// ・angle  … 角。{ items:[{deg:60, label}], protractor:true }
// ・box    … 立方体を つんだ 直方体。{ w, d, h, labels:[よこ, おく, 高さ] }
// ・prism  … 柱。items に { n:3, label }（n は 底面の 角の数。0 なら 円柱）
// ・strip  … 倍数・約数の ならび。{ max:24, rows:[{label, at:[4,8], hit:[12]}] }
// ・rooms  … ますの 中に ●。{ items:[{cells:6, n:4, label}] }
// ・area   … 分数の かけ算の 面積図。{ rows:3, cols:5, r:2, c:4 }
// ・tree   … 樹形図。{ of:['A','B','C'] }
// ・geo    … 自由な 図形。{ w, h, items:[ ... ] }（下の geo を 見ること）
//
// 【光らせる】 geo と prism は glow: [[名まえ, なにを, 数えかた], ...] を つけると、じゅんばんに 光る
//   なにを … スペースで くぎると 1つずつ、＋で つなぐと いっしょに 光る。番号は items の なん番めか
//     'i3' その もの　's0' へんを 1本ずつ　's0.2' へんの 3本め　'c0' ちょう点を 1つずつ　'c0.1' ちょう点の 2つめ
//     prism は 'f' 面 / 's' 辺 / 'c' 頂点 を 1つずつ
//     ならびで 書くと、文字の かわりに ['l', x1, y1, x2, y2] の ような 図形も 入れられる
//   数えかた … '本' などを 書くと 1本、2本… と 番号が つく
//   レッスンでは いつも 光り、もんだいでは ヒントを おしてから（たしかめは こたえてから）光る。
//   名まえは こたえに なって しまうので、もんだいの 図では '' に する。うごかすのは script.js の tickGlow
//
// 【タップで すすむ】 glow の ある 図の ページ（レッスン）は、さいしょ 図だけを 出して、タップで 1つずつ 光らせる。
//   ことばは glow の 名まえ。さいごの タップで point・表が 出て、body は「くわしく」を おすと 読める。
//   ことばを きちんと きめたい ときは、ページに taps: [[ことば, なにを, 数えかた], ...] を 書く（glow・body・point は いらない）
//     ことばを ならびに すると、1タップで 1つずつ 光る（['これは　*へん*', 'へんが　2本', …]）
//     geo・prism で ない 図は、「なにを」に つぎの どれかを 書く
//       '0 2-4' … 図の 部品（カード・ことば・●の まとまり・テープの 1こま・お金・表の 行・文字の 1行 など）を
//                 出て くる じゅんに 0から 数えた 番号。その タップまで かくれて いる（文の ことばは 色が つく）
//       { type: … } … つぎの 図。まえの 図と 形が 同じなら、数の ちがいの ぶんだけ なめらかに うごく
//                 （時計の はり・水・数直線の 点・ぼうグラフ・ものさし・はかり・●の 数）
//       なし … ことばだけ かわる
//     say: 'ことば' を ページに 書くと、タップする まえから 出る（なげかけに つかう）
//     *　* で かこんだ ところは 赤い 太字。みじかく、1行に おさめる
// ============================================================
const LESSON_FIGURES = (() => {
  const esc = (t) => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const f = (n) => Math.round(n * 10) / 10;
  const rad = (deg) => deg * Math.PI / 180;
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const svg = (w, h, body) => `<svg class="fg-svg" style="width:${f(w)}px" viewBox="0 0 ${f(w)} ${f(h)}" aria-hidden="true">${body}</svg>`;
  const text = (x, y, t, cls = '') => `<text class="fg-t ${cls}" x="${f(x)}" y="${f(y)}">${esc(t)}</text>`;
  const line = (x1, y1, x2, y2, cls = '') => `<line class="fg-l ${cls}" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
  const poly = (pts, cls = '') => `<polygon class="fg-s ${cls}" points="${pts.map(p => p.map(f).join(',')).join(' ')}"/>`;
  const circle = (x, y, r, cls = '') => `<circle class="fg-s ${cls}" cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`;
  const path = (d, cls = '') => `<path class="fg-s ${cls}" d="${d}"/>`;
  const caption = (t) => (t ? `<span class="fg-label">${esc(t)}</span>` : '');
  const flow = (rows, draw) => `<div class="fg">${rows.map(row => `<div class="fg-row">${row.map(it =>
    (typeof it === 'string' ? `<span class="fg-op">${esc(it)}</span>` : `<span class="fg-item">${draw(it)}${caption(it.label)}</span>`)
  ).join('')}</div>`).join('')}</div>`;
  // おうぎ形（まうえから 時計まわり、a0〜a1 は 0〜1）
  const sector = (cx, cy, r, a0, a1, cls) => {
    if (a1 - a0 >= 0.9999) return circle(cx, cy, r, cls);
    const pt = (a) => `${f(cx + r * Math.sin(2 * Math.PI * a))} ${f(cy - r * Math.cos(2 * Math.PI * a))}`;
    return path(`M${cx} ${cy}L${pt(a0)}A${r} ${r} 0 ${a1 - a0 > 0.5 ? 1 : 0} 1 ${pt(a1)}Z`, cls);
  };

  // 光る ところ。parts(文字) は [図形, 番号を 書く ばしょ] の ならびを 返す
  const MARK = {
    l: (x1, y1, x2, y2) => [[`<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}"/>`], [(x1 + x2) / 2, (y1 + y2) / 2]],
    c: (x, y, r) => [[`<circle cx="${f(x)}" cy="${f(y)}" r="${Math.max(6, f(r))}"${r <= 6 ? ' class="dot"' : ''}/>`], [x, y]],
    p: (pts) => [[`<path d="M${pts.map(p => p.map(f).join(' ')).join('L')}Z"/>`], [0, 1].map(i => pts.reduce((a, p) => a + p[i], 0) / pts.length)],
    d: (d) => [[`<path d="${d}"/>`], null],
    r: (x, y, turn = 0) => [[`<path transform="translate(${x} ${y}) rotate(${-turn})" d="M0 -10H10V0"/>`], [x, y]],
    face: (pts) => [[`<path class="fill" d="M${pts.map(p => p.map(f).join(' ')).join('L')}Z"/>`], [0, 1].map(i => pts.reduce((a, p) => a + p[i], 0) / pts.length)],
  };
  const sides = (pts) => pts.map((p, i) => ['l', ...p, ...pts[(i + 1) % pts.length]]);
  const corners = (pts) => pts.map(p => ['c', ...p, 6]);
  const geoParts = (items) => (word) => {
    const [, kind, item, at] = word.match(/^([isc])(\d+)(?:\.(\d+))?$/);
    const it = items[item];
    const list = kind === 'i' ? [it] : (kind === 's' ? sides : corners)(it[1]);
    return at === undefined ? list : [list[at]];
  };
  function glow(phases, parts) {
    const steps = [];
    const body = phases.map(([, what, unit], p) => {
      // 1つの ステップ ＝ いっしょに 光る 図形の ならび
      const list = (Array.isArray(what) ? what : (what || '').split(' ').filter(Boolean)).flatMap(w => (Array.isArray(w) ? [[w]]
        : w.includes('+') ? [w.split('+').flatMap(parts)] : parts(w).map(m => [m])));
      steps.push(list.length);
      return list.map((marks, k) => `<g class="fg-glow" data-p="${p}" data-k="${k}">${marks.map(([kind, ...args]) => {
        const [shape, at] = MARK[kind](...args);
        return `<g class="under">${shape}</g><g class="over">${shape}</g>` +
          (unit && at ? `<circle class="num" cx="${f(at[0])}" cy="${f(at[1])}" r="9"/>${text(at[0], at[1], k + 1, 'small num-t')}` : '');
      }).join('')}</g>`).join('');
    }).join('');
    const names = phases.some(p => p[0]) ? `<div class="fg-glow-names">${phases.map(([name, , unit], p) =>
      `<span data-p="${p}">${esc(name)}${unit ? `　<b data-unit="${unit}"></b>` : ''}</span>`).join('')}</div>` : '';
    return { body, names, attr: ` data-glow="${steps.join(',')}"` };
  }

  function dots(v) {
    return flow(v.rows, (it) => {
      const total = Math.max(it.n, it.frame || 0);
      const per = Math.min(it.per || 5, total);
      const c = it.size || 15;
      let body = '';
      range(total).forEach(i => {
        const x = (i % per) * c + c / 2 + 1;
        const y = Math.floor(i / per) * c + c / 2 + 1;
        body += circle(x, y, c * 0.38, i < it.n ? (it.kind || 'a') : 'x');
        if (it.cross && i < it.n && i >= it.n - it.cross) body += line(x - c / 2, y + c / 2, x + c / 2, y - c / 2, 'cross');
      });
      return svg(per * c + 2, Math.ceil(total / per) * c + 2, body);
    });
  }

  function tens(v) {
    return flow(v.rows, (it) => {
      const u = it.size || 4.4, S = u * 10, gap = 4;
      let body = '', x = 1, y = 1, bottom = S;
      const grid = (gx, gy, cols, cls) => {
        body += `<rect class="fg-s ${cls}" x="${f(gx)}" y="${f(gy)}" width="${f(u * cols)}" height="${S}"/>`;
        for (let i = 1; i < 10; i++) body += line(gx, gy + u * i, gx + u * cols, gy + u * i, 'thin');
        for (let i = 1; i < cols; i++) body += line(gx + u * i, gy, gx + u * i, gy + S, 'thin');
      };
      let width = 0;
      range(it.h || 0).forEach(i => { // 100の いたは 3まいごとに 下の だんへ
        const gx = 1 + (i % 3) * (S + gap), gy = 1 + Math.floor(i / 3) * (S + gap);
        grid(gx, gy, 10, 'g');
        width = Math.max(width, gx + S); bottom = Math.max(bottom, gy + S);
      });
      x = width ? width + gap * 2 : 1;
      range(it.t || 0).forEach(() => { grid(x, y, 1, 'a'); x += u + gap; });
      if (it.t) x += gap;
      range(it.o || 0).forEach(i => {
        body += `<rect class="fg-s b" x="${f(x + Math.floor(i / 5) * 9)}" y="${f(y + S - 7 - (i % 5) * 9)}" width="7" height="7"/>`;
      });
      if (it.o) x += Math.ceil(it.o / 5) * 9;
      return svg(x + 2, bottom + 2, body);
    });
  }

  function tape(v) {
    const rows = v.rows.map(r => (r.d
      ? Object.assign({}, r, { segs: range(r.d).map(i => ({ w: 1 / r.d, kind: i < r.n ? (r.kind || 'a') : 'x' })) })
      : r));
    const sum = (r) => r.segs.reduce((s, g) => s + g.w, 0);
    const max = v.max || Math.max(...rows.map(sum));
    // 名まえの はばを そろえて、帯の 左はしが ずれないように する（長さを くらべる 図なので）
    const nameWidth = Math.max(0, ...rows.map(r => [...(r.label || '')].reduce((n, c) => n + (/[ -~]/.test(c) ? 0.65 : 1), 0)));
    return `<div class="fg fg-tape" style="--name:${f(nameWidth + 0.2)}em">${rows.map(r => {
      const width = 100 * sum(r) / max;
      return `<div class="fg-tape-row">${nameWidth ? `<span class="fg-tape-name">${esc(r.label)}</span>` : ''}
        <span class="fg-tape-body"><span style="width:${f(width)}%">
          ${r.top ? `<span class="fg-tape-top">${esc(r.top)}</span>` : ''}
          <span class="fg-tape-bar">${r.segs.map(g =>
            `<span class="fg-seg ${g.kind || 'a'}" style="flex:${f(g.w * 1000)} 1 0">${esc(g.label)}</span>`).join('')}</span>
          ${r.segs.some(g => g.under) ? `<span class="fg-tape-under">${r.segs.map(g =>
            `<span style="flex:${f(g.w * 1000)} 1 0">${esc(g.under)}</span>`).join('')}</span>` : ''}
        </span></span></div>`;
    }).join('')}</div>`;
  }

  function pie(v) {
    return flow([v.items], (it) => {
      const R = it.r || 42, c = R + 3;
      if (it.segs) {
        let a = 0, body = '', labels = '';
        it.segs.forEach((g, i) => {
          const b = a + g.p / 100;
          body += sector(c, c, R, a, b, g.kind || ['a', 'b', 'g', 'dim'][i % 4]);
          const mid = 2 * Math.PI * (a + b) / 2;
          if (g.label) labels += text(c + R * 0.55 * Math.sin(mid), c - R * 0.55 * Math.cos(mid), g.label, 'small');
          a = b;
        });
        return svg(c * 2, c * 2, body + labels);
      }
      const wholes = Math.max(1, Math.ceil(it.n / it.d));
      const body = range(wholes).map(k => range(it.d).map(i =>
        sector(c + k * (c * 2 + 2), c, R, i / it.d, (i + 1) / it.d, k * it.d + i < it.n ? 'a' : 'x')).join('')).join('');
      return svg(wholes * (c * 2 + 2), c * 2, body);
    });
  }

  function chart(v) {
    const W = 300, H = 188, L = 40, R = 10, T = 28, B = 26;
    const from = v.from || 0;
    const Y = (n) => H - B - (H - T - B) * (n - from) / (v.max - from);
    let body = '';
    for (let n = from; n <= v.max + 1e-9; n += v.step) {
      body += line(L, Y(n), W - R, Y(n), n === from ? '' : 'grid') + text(L - 6, Y(n), f(n), 'small end');
    }
    body += line(L, T, L, H - B);
    if (v.unit) body += text(4, 8, `（${v.unit}）`, 'small start');
    if (v.kind === 'xy') {
      const X = (n) => L + (W - L - R) * n / v.xmax;
      for (let n = v.xstep; n <= v.xmax; n += v.xstep) body += line(X(n), T, X(n), H - B, 'grid') + text(X(n), H - 13, n, 'small');
      body += `<polyline class="fg-plot" points="${v.pts.map(p => `${f(X(p[0]))},${f(Y(p[1]))}`).join(' ')}"/>`;
      return `<div class="fg">${svg(W, H, body)}</div>`;
    }
    const n = v.values.length, step = (W - L - R) / n, bw = v.kind === 'hist' ? step : Math.min(36, step * 0.6);
    const X = (i) => L + step * (i + 0.5);
    v.labels.forEach((t, i) => { body += text(X(i), H - 13, t, 'small'); });
    if (v.kind === 'line') {
      body += `<polyline class="fg-plot" points="${v.values.map((y, i) => `${f(X(i))},${f(Y(y))}`).join(' ')}"/>`;
      v.values.forEach((y, i) => { body += circle(X(i), Y(y), 4, 'b'); });
    } else {
      v.values.forEach((y, i) => {
        body += `<rect class="fg-s ${v.mark === i ? 'b' : 'a'}" x="${f(X(i) - bw / 2)}" y="${f(Y(y))}" width="${f(bw)}" height="${f(Y(from) - Y(y))}"/>`;
        if (v.show) body += text(X(i), (Y(from) - Y(y) > 24 ? Y(from) - 10 : Y(y) - 9), y, 'small');
      });
    }
    if (v.avg != null) body += line(L, Y(v.avg), W - R, Y(v.avg), 'hot dash');
    if (from) body += `<path class="fg-wave" d="M${L - 9} ${H - B - 9}q4.5 -6 9 0t9 0"/>`; // とちゅうを はぶいた しるし
    return `<div class="fg">${svg(W, H, body)}${caption(v.label)}</div>`;
  }

  function clock(v) {
    return flow([v.items], (it) => {
      const c = 52, R = 48;
      let body = circle(c, c, R, 'face');
      const at = (deg, r) => [c + r * Math.sin(rad(deg)), c - r * Math.cos(rad(deg))];
      if (it.from != null) body += sector(c, c, 25, it.from / 60, it.m / 60, 'b'); // from 分から すすんだ ぶん
      range(60).forEach(i => { body += line(...at(i * 6, R), ...at(i * 6, i % 5 ? R - 3 : R - 7), 'thin'); });
      range(12).forEach(i => { body += text(...at((i + 1) * 30, R - 15), i + 1, 'small'); });
      if (it.h != null) body += line(c, c, ...at((it.h % 12) * 30 + it.m / 2, 16), 'hand');
      if (it.m != null) body += line(c, c, ...at(it.m * 6, 26), 'hand m');
      if (it.s != null) body += line(c, c, ...at(it.s * 6, 26), 'hot');
      return svg(104, 104, body + circle(c, c, 2.5, 'dark'));
    });
  }

  function scale(v) {
    const c = 80, R = 74, full = 300; // 目もりは 下を あけた 300度ぶん
    const deg = (n) => -150 + full * n / v.max;
    const at = (d, r) => [c + r * Math.sin(rad(d)), c - r * Math.cos(rad(d))];
    let body = circle(c, c, R, 'face');
    const minor = v.minor || v.step / 2;
    for (let n = 0; n <= v.max; n += minor) body += line(...at(deg(n), R), ...at(deg(n), n % v.step ? R - 6 : R - 12), 'thin');
    body += line(c, c, ...at(deg(v.at), R - 3), 'hot') + circle(c, c, 4, 'dark') + text(c, c + 32, v.unit);
    for (let n = 0; n <= v.max; n += v.step) body += text(...at(deg(n), R - 25), n, 'small halo');
    return `<div class="fg">${svg(160, 160, body)}${caption(v.label)}</div>`;
  }

  function ruler(v) {
    const W = 300, P = 12, u = (W - P * 2) / v.cm, top = (v.bars || []).length ? 42 : 6;
    let body = '';
    (v.bars || []).forEach(b => {
      body += `<rect class="fg-s ${b.kind || 'a'}" x="${f(P + b.from * u)}" y="22" width="${f((b.to - b.from) * u)}" height="14"/>`;
      body += text(P + (b.from + b.to) / 2 * u, 11, b.label);
    });
    body += `<rect class="fg-s ruler" x="2" y="${top}" width="${W - 4}" height="44"/>`;
    for (let i = 0; i <= v.cm * 10; i++) body += line(P + i * u / 10, top, P + i * u / 10, top + (i % 10 === 0 ? 22 : i % 5 === 0 ? 16 : 10), 'thin');
    range(v.cm + 1).forEach(i => { body += text(P + i * u, top + 33, i, 'small'); });
    return `<div class="fg">${svg(W, top + 48, body)}${caption(v.label)}</div>`;
  }

  function angle(v) {
    return flow([v.items], (it) => {
      const big = v.protractor, R = 120, cx = big ? 140 : 42, cy = big ? 132 : 42;
      const at = (d, r) => [cx + r * Math.cos(rad(d)), cy - r * Math.sin(rad(d))];
      let body = '', nums = '';
      if (big) {
        body += path(`M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}Z`, 'face');
        range(37).forEach(i => { body += line(...at(i * 5, R), ...at(i * 5, i % 2 ? R - 5 : R - 9), 'thin'); });
        range(7).forEach(i => { nums += text(...at(Math.min(175, Math.max(5, i * 30)), R - 21), i * 30, 'small halo') + text(...at(Math.min(171, Math.max(9, i * 30)), R - 48), 180 - i * 30, 'small pale halo'); });
      }
      const a = big ? 40 : 18;
      const full = it.deg >= 360;
      body += full ? circle(cx, cy, a, 'b')
        : path(`M${cx} ${cy}L${cx + a} ${cy}A${a} ${a} 0 ${it.deg > 180 ? 1 : 0} 0 ${at(it.deg, a).map(f).join(' ')}Z`, 'b');
      const len = big ? R + 8 : 38;
      body += line(cx, cy, cx + len, cy, 'bold') + line(cx, cy, ...at(it.deg, len), 'bold') + circle(cx, cy, 3, 'dark');
      return big ? svg(280, 142, body + nums) : svg(84, it.deg > 180 ? 84 : 50, body);
    });
  }

  function box(v) {
    const u = v.unit || Math.min(26, 150 / Math.max(v.w, v.h)), k = u * 0.45, L = v.labels || [];
    const x0 = 46, y0 = 8 + v.d * k + v.h * u;
    const p = (x, y, z) => [x0 + x * u + y * k, y0 - z * u - y * k];
    let body = poly([p(0, 0, 0), p(v.w, 0, 0), p(v.w, 0, v.h), p(0, 0, v.h)], 'a') +
      poly([p(0, 0, v.h), p(v.w, 0, v.h), p(v.w, v.d, v.h), p(0, v.d, v.h)], 'top') +
      poly([p(v.w, 0, 0), p(v.w, v.d, 0), p(v.w, v.d, v.h), p(v.w, 0, v.h)], 'side');
    if (!v.plain) {
      for (let i = 1; i < v.w; i++) body += line(...p(i, 0, 0), ...p(i, 0, v.h), 'thin') + line(...p(i, 0, v.h), ...p(i, v.d, v.h), 'thin');
      for (let i = 1; i < v.h; i++) body += line(...p(0, 0, i), ...p(v.w, 0, i), 'thin') + line(...p(v.w, 0, i), ...p(v.w, v.d, i), 'thin');
      for (let i = 1; i < v.d; i++) body += line(...p(0, i, v.h), ...p(v.w, i, v.h), 'thin') + line(...p(v.w, i, 0), ...p(v.w, i, v.h), 'thin');
    }
    const bottom = p(v.w / 2, 0, 0), right = p(v.w, v.d / 2, 0), left = p(0, 0, v.h / 2);
    if (L[0]) body += text(bottom[0], bottom[1] + 13, L[0]);
    if (L[1]) body += text(right[0] + 8, right[1] + 10, L[1], 'start');
    if (L[2]) body += text(left[0] - 5, left[1], L[2], 'end');
    return `<div class="fg">${svg(x0 + v.w * u + v.d * k + 60, y0 + 24, body)}${caption(v.label)}</div>`;
  }

  function prism(v) {
    let g = null; // glow は 柱が 1つの ときだけ
    const html = flow([v.items], (it) => {
      const rx = it.r || 30, ry = rx * 0.36, H = it.h || 62, cx = rx + 4, y1 = ry + 4, y2 = y1 + H;
      const extra = it.side || it.base ? 66 : 0;
      let body = '';
      if (!it.n) {
        body += path(`M${cx - rx} ${y1}V${y2}A${rx} ${ry} 0 0 0 ${cx + rx} ${y2}V${y1}Z`, 'a');
        body += `<path class="fg-l dash" d="M${cx - rx} ${y2}A${rx} ${ry} 0 0 1 ${cx + rx} ${y2}"/>`;
        body += `<ellipse class="fg-s b" cx="${cx}" cy="${y1}" rx="${rx}" ry="${f(ry)}"/>`;
        if (it.radius) body += line(cx, y1, cx + rx, y1, 'bold') + circle(cx, y1, 2, 'dark');
      } else {
        const start = it.n === 4 ? 25 : it.n === 3 ? 30 : 54; // 手まえに 辺か 角が くる むき
        const pt = range(it.n).map(i => start + 360 * i / it.n);
        const P = (d, y) => [cx + rx * Math.cos(rad(d)), y + ry * Math.sin(rad(d))];
        const topY = pt.map(d => P(d, y1)), botY = pt.map(d => P(d, y2));
        const xs = botY.map(p => p[0]), lo = xs.indexOf(Math.min(...xs)), hi = xs.indexOf(Math.max(...xs));
        // 手まえ（下がわ）を とおる 頂点だけが 見える
        const seen = range(it.n).filter(i => i === lo || i === hi || botY[i][1] > botY[lo][1] + (botY[hi][1] - botY[lo][1]) * (xs[i] - xs[lo]) / (xs[hi] - xs[lo]) + 0.01)
          .sort((p, q) => xs[p] - xs[q]);
        for (let k = 0; k < seen.length - 1; k++) {
          const i = seen[k], j = seen[k + 1];
          body += poly([topY[i], topY[j], botY[j], botY[i]], k % 2 ? 'side' : 'a');
        }
        range(it.n).forEach(i => {
          const j = (i + 1) % it.n, vis = (q) => seen.includes(q);
          if (!vis(i)) body += line(...topY[i], ...botY[i], 'dash');
          const near = vis(i) && vis(j) && Math.abs(seen.indexOf(i) - seen.indexOf(j)) === 1;
          if (!near) body += line(...botY[i], ...botY[j], 'dash');
        });
        body += poly(topY, 'b');
        if (v.glow) {
          const all = {
            f: [['face', topY], ['face', botY], ...range(it.n).map(i => ['face', [topY[i], topY[(i + 1) % it.n], botY[(i + 1) % it.n], botY[i]]])],
            s: [...sides(topY), ...range(it.n).map(i => ['l', ...topY[i], ...botY[i]]), ...sides(botY)],
            c: [...corners(topY), ...corners(botY)],
          };
          g = glow(v.glow, (word) => all[word]);
          body += g.body;
        }
      }
      if (it.side) body += text(cx + rx + 5, (y1 + y2) / 2, it.side, 'start');
      if (it.base) body += text(cx + rx + 5, y1, it.base, 'start');
      return svg(cx * 2 + extra, y2 + ry + 5, body);
    });
    return g ? html.replace('<div class="fg">', `<div class="fg"${g.attr}>`).replace(/<\/div>$/, `${g.names}</div>`) : html;
  }

  function strip(v) {
    const L = 8, W = 300, u = (W - L * 2) / v.max, rowH = 56;
    let body = '';
    v.rows.forEach((r, k) => {
      const y = k * rowH + 30;
      body += text(2, y - 20, r.label, 'small start') + line(L, y, W - L, y);
      range(v.max + 1).forEach(i => { body += line(L + i * u, y - 3, L + i * u, y + 3, 'thin'); });
      r.at.forEach(n => {
        const hit = (v.hit || []).includes(n);
        body += circle(L + n * u, y, hit ? 6 : 4, hit ? 'b' : 'a') + text(L + n * u, y + 14, n, hit ? 'small hot' : 'small');
      });
    });
    return `<div class="fg">${svg(W, v.rows.length * rowH + 6, body)}${caption(v.label)}</div>`;
  }

  function rooms(v) {
    return flow([v.items], (it) => {
      const c = 32, cols = it.cells / 2;
      const spot = (i, n) => { // 部屋の 中に まんべんなく ならべる
        const top = Math.ceil(n / 2), row = i < top ? 0 : 1, k = row ? i - top : i, m = row ? n - top : top;
        return [2 + cols * c * (k + 0.5) / m, 2 + c * (row + 0.5)];
      };
      return svg(cols * c + 4, c * 2 + 4, range(it.cells).map(i =>
        `<rect class="fg-s g" x="${2 + (i % cols) * c}" y="${2 + Math.floor(i / cols) * c}" width="${c}" height="${c}"/>`).join('') +
        range(it.n).map(i => circle(...spot(i, it.n), 8, 'b')).join(''));
    });
  }

  function area(v) {
    const W = 200, H = 120, cw = W / v.cols, ch = H / v.rows, x0 = 36, y0 = 24;
    let body = '';
    range(v.rows).forEach(r => range(v.cols).forEach(c => {
      const cls = r < v.r && c < v.c ? 'b' : (r < v.r || c < v.c ? 'pale' : 'x');
      body += `<rect class="fg-s ${cls}" x="${f(x0 + c * cw)}" y="${f(y0 + r * ch)}" width="${f(cw)}" height="${f(ch)}"/>`;
    }));
    body += line(x0, 18, x0 + cw * v.c, 18, 'bold') + text(x0 + cw * v.c / 2, 8, `${v.c}/${v.cols}`);
    body += line(30, y0, 30, y0 + ch * v.r, 'bold') + text(14, y0 + ch * v.r / 2, `${v.r}/${v.rows}`);
    return `<div class="fg">${svg(W + x0 + 6, H + y0 + 4, body)}${caption(v.label)}</div>`;
  }

  function tree(v) {
    const n = v.of.length, leaf = 24;
    const leaves = v.only ? 2 : 6;
    let body = '', y = 0;
    const X = [20, 100, 180];
    (v.only ? v.of.slice(0, 1) : v.of).forEach(a => {
      const mid = y + leaf;
      body += text(X[0], mid, a, 'big');
      v.of.filter(b => b !== a).forEach(b => {
        const cy = y + leaf / 2;
        body += line(X[0] + 12, mid, X[1] - 12, cy) + text(X[1], cy, b, 'big') + line(X[1] + 12, cy, X[2] - 12, cy);
        body += text(X[2], cy, v.of.find(c => c !== a && c !== b), 'big');
        y += leaf;
      });
    });
    if (n !== 3) return '';
    return `<div class="fg">${svg(200, leaves * leaf, body)}${caption(v.label)}</div>`;
  }

  // 自由な 図形。items は つぎの どれか（座標は w × h の 中）
  //   ['p', [[x,y],…], kind]  多角形      ['c', cx, cy, r, kind]  円
  //   ['l', x1, y1, x2, y2, kind]  線（kind は dash / bold / hot など）
  //   ['t', x, y, '文字', kind]  文字（まん中が x,y。kind は small / start / end / hot）
  //   ['r', x, y, むき]  直角の しるし（むきは 度。0 なら 右上に ひらく 角）
  //   ['d', 'M…', kind]  SVG の path
  function geo(v) {
    const draw = {
      p: (pts, k) => poly(pts, k || 'a'),
      c: (x, y, r, k) => circle(x, y, r, k || 'a'),
      l: line, t: text,
      r: (x, y, turn = 0) => `<path class="fg-right" transform="translate(${x} ${y}) rotate(${-turn})" d="M0 -10H10V0"/>`,
      d: (d, k) => path(d, k || 'a'),
    };
    const g = v.glow ? glow(v.glow, geoParts(v.items)) : { body: '', names: '', attr: '' };
    return `<div class="fg"${g.attr}>${svg(v.w, v.h, v.items.map(([k, ...args]) => draw[k](...args)).join('') + g.body)}${g.names}${caption(v.label)}</div>`;
  }

  return { dots, tens, tape, pie, chart, clock, scale, ruler, angle, box, prism, strip, rooms, area, tree, geo };
})();
