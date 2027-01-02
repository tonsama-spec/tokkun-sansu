// ============================================================
// 1〜3ねんせいの クエスト（js/quiz-data-g1.js 〜 g3.js）を つくる ための 道具
// ------------------------------------------------------------
// ・group(type, hint, rows) … 同じ しゅるいの もんだいを まとめて つくる
//     rows の 1つが 1もん： [もんだい文, せいかい, [まちがい, まちがい…], 図]
//     図は まなびのもりと 同じ 書きかた（learn-data-g1.js の あたま・lesson-figures.js の あたま）
// ・wrongs(せいかい, こうほ, 数) … こうほから、せいかいとも おたがいとも かぶらない ものを えらぶ
// ・pick(ならび, 数) … かたよらないように 間を あけて えらぶ
//
// 計算もんだいは 数字から 組み立てて いるので、こたえの 書きまちがいが おきない。
// 毎回 同じ もんだいが できる（ランダムでは ない）ので、にがてな もんだいの せいせきも のこせる。
// ============================================================
const QUIZ_TOOLS = (() => {
  const group = (type, hint, rows) => rows.map(([sentence, answer, others, visual]) => {
    const q = { type, sentence, choices: [answer].concat(others).map(String), answer: String(answer), hint };
    if (visual) q.visual = visual;
    return q;
  });
  const wrongs = (answer, list, count = 3) =>
    Array.from(new Set(list.map(String))).filter(v => v !== String(answer)).slice(0, count);
  const pick = (list, count) => (list.length <= count ? list
    : Array.from({ length: count }, (_, i) => list[Math.floor(i * list.length / count)]));
  const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  // ヒントを おすと 図の 中が 光る（書きかたは lesson-figures.js の あたま）
  const lit = (fig, ...steps) => Object.assign({}, fig, { glow: steps.map(what => ['', what]) });
  return { group, wrongs, pick, range, lit };
})();
