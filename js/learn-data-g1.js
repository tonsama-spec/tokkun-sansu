// ============================================================
// まなびのもり：1ねんせいの 題材データ
// ------------------------------------------------------------
// ★ここに データを 書くだけで、まなびのもりに カードが ふえて
//   学習ページが できる。js/script.js は さわらなくてよい。
//   （画面を つくる しくみは script.js の「レッスン」のところ）
//
// ★ファイルは 学年ごとに 分けて ある（g1〜g6）。
//   読みこむ 順番は index.html に 書いて ある。
//
// ------------------------------------------------------------
// 【 題材の かたち 】
// {
//   key:    'shugo',              // 他と かぶらない ID（英数字）。かならず ユニークに する
//   name:   'しゅごと　じゅつご',  // カードの 大きい字
//   sub:    'だれが・どうする',    // カードの 小さい字
//   icon:   '📘',                  // スプライトが 無い ときに 出る 絵文字
//   sprite: 'book',                // pixel-sprites.js の 名前（無ければ icon が 出る）
//   topics: [ ...小トピック... ],  // 上の タブに ならぶ。1つでもよい
// }
//
// 【 小トピック（topic）の かたち 】
// {
//   key:  'basic',
//   main: 'しゅご',          // タブの 1行め
//   sub:  'だれが・なにが',  // タブの 2行め
//   steps: [ ...ステップ... ],
//   quiz:  [ ...たしかめ... ],  // 省いてもよい。あると さいごの ページに 出る
// }
//
// 【 ステップ（step）の かたち 】
// {
//   heading: '「だれが」に　あたる　ことば',  // 見出し
//   say:     'なげかけ',                     // タップする まえから 出る 1行。省いてもよい
//   visual:  { ...下の「ビジュアル」... },    // さいしょの 図
//   taps:    [ [ことば, なにを], ... ],       // 1タップごとの 中み。1〜3年は ぜんぶ これ
//            くわしくは lesson-figures.js の【タップで すすむ】。つぎの body・point は taps が 無い ときだけ
//   body:    'せつめいの 文。\n で 改行できる。',
//   point:   'いちばん だいじな こと',        // 💡つきで 下に 出る。省いてもよい
// }
//
// 【 たしかめ（quiz）の かたち 】
// {
//   q:       'つぎの　文の　しゅごは　どれ？',
//   visual:  { ... },          // 問題の 図。省いてもよい
//   choices: ['ねこが', 'ねている'],
//   answer:  0,                // choices の 何ばんめが 正かいか（0から かぞえる）
//   explain: 'なぜ そうなるか',  // こたえた あとに 出る。省いてもよい
//   explainVisual: { ... },     // こたえた あとに 出る 図（先に 見せると こたえが わかる とき）
// }
//
// ------------------------------------------------------------
// 【 ビジュアル（visual）の しゅるい 】
//
// ・文に 色を つける
//   { type: 'sentence', words: [
//       { text: '犬が',  kind: 'shugo' },     // 青（しゅご）
//       { text: '　' },                        // kind なし＝ふつうの字
//       { text: '走る。', kind: 'jutsugo' },   // 赤（じゅつご）
//     ] }
//   kind は shugo / jutsugo / shushoku（緑・修飾語）/ key（黄・注目）/ dim（うすい）
//
// ・大きい字
//   { type: 'text', text: '7 × 8 = 56', sub: 'したの せつめいを 見てね' }
//
// ・カードを よこに ならべる
//   { type: 'cards', items: [ { label: 'わたしが', sub: 'が', kind: 'shugo' }, ... ] }
//
// ・ひょう
//   { type: 'table', head: ['しつもん', 'こたえ'], rows: [ ['だれが', 'しゅご'], ... ] }
//
// ・数直線
//   { type: 'numberline', min: 0, max: 10, step: 1,
//     marks: [ { at: 3, label: '3', kind: 'key' } ] }
//
// ・分数
//   { type: 'fraction', n: 2, d: 3, label: '3こに わけた 2こぶん' }
//
// ・マス（かけ算・面積など）
//   { type: 'blocks', rows: 3, cols: 4, filled: 12, label: '3 × 4' }
//
// ・かさ（ますに 入った 水）。rows の 1つが よこ1れつ。文字だけ 書くと「＋」などの きごうに なる
//   { type: 'kasa', rows: [ [
//       { v: 'L', fill: 3, label: '3dL', marks: { 10: '1L' } },  // 1Lますに 3めもりぶん
//       '＋',
//       { v: 'dL', n: 2 },                                        // 1dLますを 2こ
//     ] ] }
//   v は L / dL / mL / cup（コップ）。fill は 0〜10（省くと いっぱい）。
//   pour: true で 水が ふえる うごき。size で 大きさ、ticks: true で めもりを つけられる。
//
// ・水を 入れて みる（おして いる あいだ 水が 出る 1Lの ます）
//   { type: 'pour' }            // じゆうに 入れる
//   { type: 'pour', goal: 400 } // 400mL ぴったりを ねらう
//   { type: 'pour', unit: 'dL' } // mLを 出さずに、1dLきざみに する（goalは この ときも mLで 書く）
//
// ・ドット・テープ図・円・グラフ・時計・ものさし・立体 など
//   → 部品は js/lesson-figures.js に ある（書きかたも そのファイルの あたま）
//
// ・図を いくつか たてに ならべる
//   { type: 'stack', items: [ { ...図1... }, { ...図2... } ] }
//
// ・どうしても 自由に 書きたい とき（さいごの 手だん）
//   { type: 'html', html: '<p>...</p>' }
// ============================================================
const LEARN_DATA_G1 = [
  // ============ さんすう ============
  {
    key: 'kazu1',
    name: 'かずと　すうじ',
    sub: '10までの　かず・いくつと　いくつ',
    icon: '🔢',
    sprite: 'abacus',
    topics: [
      {
        key: 'kazoeru',
        main: 'かぞえる',
        sub: '10までの　かず',
        steps: [
          {
            heading: 'いくつ　ある？',
            say: 'いっしょに　かぞえよう',
            visual: { type: 'dots', rows: [[{ n: 0, frame: 5 }]] },
            taps: [
              ['*1*', { type: 'dots', rows: [[{ n: 1, frame: 5 }]] }],
              ['*2*', { type: 'dots', rows: [[{ n: 2, frame: 5 }]] }],
              ['*3*', { type: 'dots', rows: [[{ n: 3, frame: 5 }]] }],
              ['*4*', { type: 'dots', rows: [[{ n: 4, frame: 5 }]] }],
              ['ぜんぶで　*5*', { type: 'dots', rows: [[{ n: 5, frame: 5 }]] }],
            ],
          },
          {
            heading: '10までの　かず',
            say: '5の　つぎは？',
            visual: { type: 'dots', rows: [[{ n: 5, frame: 10 }]] },
            taps: [
              ['*6*', { type: 'dots', rows: [[{ n: 6, frame: 10 }]] }],
              ['*7*', { type: 'dots', rows: [[{ n: 7, frame: 10 }]] }],
              ['*8*', { type: 'dots', rows: [[{ n: 8, frame: 10 }]] }],
              ['*9*', { type: 'dots', rows: [[{ n: 9, frame: 10 }]] }],
              ['*10*', { type: 'dots', rows: [[{ n: 10, frame: 10 }]] }],
            ],
          },
          {
            heading: 'かずの　せん',
            visual: { type: 'numberline', min: 0, max: 10, step: 1, marks: [{ at: 5, label: '5', kind: 'key' }] },
            taps: [
              ['みぎは　*おおきい*', { type: 'numberline', min: 0, max: 10, step: 1, marks: [{ at: 8, label: '8', kind: 'key' }] }],
              ['ひだりは　*ちいさい*', { type: 'numberline', min: 0, max: 10, step: 1, marks: [{ at: 2, label: '2', kind: 'key' }] }],
              ['7の　となりは　*6*と　*8*', { type: 'numberline', min: 0, max: 10, step: 1, marks: [{ at: 6, label: '6', kind: 'key' }, { at: 7, label: '7', kind: 'dim' }, { at: 8, label: '8', kind: 'key' }] }],
            ],
          },
        ],
        quiz: [
          {
            q: 'まるは　いくつ？',
            visual: { type: 'dots', rows: [[{ n: 6 }]] },
            choices: ['5', '6', '7'],
            answer: 1,
            explain: '1・2・3・4・5・6　で　6こ。',
          },
          {
            q: '8の　つぎの　かずは？',
            visual: { type: 'numberline', min: 0, max: 10, step: 1, marks: [{ at: 8, label: '8', kind: 'key' }] },
            choices: ['7', '9', '10'],
            answer: 1,
            explain: '8の　つぎは　9。',
          },
        ],
      },
      {
        key: 'ikutsu',
        main: 'いくつと　いくつ',
        sub: '10の　なかま',
        steps: [
          {
            heading: '10を　わける',
            say: 'いろいろに　わけよう',
            visual: { type: 'tape', max: 10, rows: [{ segs: [{ w: 0, label: '', kind: 'b' }, { w: 10, label: '10' }] }] },
            taps: [
              ['10は　*1*と　*9*', { type: 'tape', max: 10, rows: [{ segs: [{ w: 1, label: '1', kind: 'b' }, { w: 9, label: '9' }] }] }],
              ['10は　*2*と　*8*', { type: 'tape', max: 10, rows: [{ segs: [{ w: 2, label: '2', kind: 'b' }, { w: 8, label: '8' }] }] }],
              ['10は　*3*と　*7*', { type: 'tape', max: 10, rows: [{ segs: [{ w: 3, label: '3', kind: 'b' }, { w: 7, label: '7' }] }] }],
              ['10は　*4*と　*6*', { type: 'tape', max: 10, rows: [{ segs: [{ w: 4, label: '4', kind: 'b' }, { w: 6, label: '6' }] }] }],
              ['10は　*5*と　*5*', { type: 'tape', max: 10, rows: [{ segs: [{ w: 5, label: '5', kind: 'b' }, { w: 5, label: '5' }] }] }],
            ],
          },
          {
            heading: 'あと　いくつで　10？',
            say: '7は　あと　いくつ？',
            visual: { type: 'dots', rows: [[{ n: 7, label: '7' }, '＋', { n: 3, kind: 'b', label: '3' }]] },
            taps: [
              ['7と　*3*で　10', '1 2'],
            ],
          },
          {
            heading: '5の　かたまり',
            visual: { type: 'dots', rows: [[{ n: 5, label: '5' }, 'と', { n: 3, kind: 'b', label: '3' }]] },
            taps: [
              ['*5*の　かたまり', '0'],
              ['5と　3で　*8*', '1 2'],
            ],
          },
        ],
        quiz: [
          {
            q: '6と　いくつで　10？',
            visual: { type: 'dots', rows: [[{ n: 6, frame: 10 }]] },
            choices: ['3', '4', '5'],
            answer: 1,
            explain: '6と　4で　10。',
          },
          {
            q: '9は　5と　いくつ？',
            visual: { type: 'dots', rows: [[{ n: 9 }]] },
            choices: ['3', '4', '5'],
            answer: 1,
            explain: '5と　4で　9。',
            explainVisual: { type: 'dots', rows: [[{ n: 5, label: '5' }, 'と', { n: 4, kind: 'b', label: '4' }]] },
          },
        ],
      },
    ],
  },

  {
    key: 'kuriagari1',
    name: 'くりあがりの　たしざん',
    sub: '10の　かたまりを　つくる',
    icon: '➕',
    sprite: 'plus',
    topics: [
      {
        key: 'basic',
        main: 'さくらんぼ',
        sub: 'わけて　10に　する',
        steps: [
          {
            heading: '8 ＋ 5',
            say: '10を　つくろう',
            visual: { type: 'dots', rows: [[{ n: 8, label: '8', frame: 10 }, '＋', { n: 5, kind: 'b', label: '5' }]] },
            taps: [
              ['8は　あと　*2*で　10'],
              ['5を　*2*と　*3*に　わける', { type: 'dots', rows: [[{ n: 8, label: '8', frame: 10 }, '＋', { n: 2, kind: 'g', label: '2' }, { n: 3, kind: 'b', label: '3' }]] }],
              ['8と　2で　*10*', { type: 'dots', rows: [[{ n: 10, label: '10' }, '＋', { n: 3, kind: 'b', label: '3' }]] }],
              ['10と　3で　*13*'],
            ],
          },
          {
            heading: '9 ＋ 4',
            say: '10を　つくろう',
            visual: { type: 'dots', rows: [[{ n: 9, label: '9', frame: 10 }, '＋', { n: 4, kind: 'b', label: '4' }]] },
            taps: [
              ['9は　あと　*1*で　10'],
              ['4を　*1*と　*3*に　わける', { type: 'dots', rows: [[{ n: 9, label: '9', frame: 10 }, '＋', { n: 1, kind: 'g', label: '1' }, { n: 3, kind: 'b', label: '3' }]] }],
              ['9と　1で　*10*', { type: 'dots', rows: [[{ n: 10, label: '10' }, '＋', { n: 3, kind: 'b', label: '3' }]] }],
              ['10と　3で　*13*'],
            ],
          },
          {
            heading: '7 ＋ 6',
            say: '10を　つくろう',
            visual: { type: 'dots', rows: [[{ n: 7, label: '7', frame: 10 }, '＋', { n: 6, kind: 'b', label: '6' }]] },
            taps: [
              ['7は　あと　*3*で　10'],
              ['6を　*3*と　*3*に　わける', { type: 'dots', rows: [[{ n: 7, label: '7', frame: 10 }, '＋', { n: 3, kind: 'g', label: '3' }, { n: 3, kind: 'b', label: '3' }]] }],
              ['7と　3で　*10*', { type: 'dots', rows: [[{ n: 10, label: '10' }, '＋', { n: 3, kind: 'b', label: '3' }]] }],
              ['10と　3で　*13*'],
            ],
          },
        ],
        quiz: [
          {
            q: '8 ＋ 5 は？',
            visual: { type: 'dots', rows: [[{ n: 8, frame: 10, label: '8' }, '＋', { n: 5, kind: 'b', label: '5' }]] },
            choices: ['12', '13', '14'],
            answer: 1,
            explain: '8＋2＝10、10＋3＝13。',
            explainVisual: { type: 'dots', rows: [[{ n: 8, label: '8' }, { n: 2, kind: 'g', label: '2' }, 'と', { n: 3, kind: 'b', label: '3' }]] },
          },
          {
            q: '9 ＋ 6 は？',
            visual: { type: 'dots', rows: [[{ n: 9, frame: 10, label: '9' }, '＋', { n: 6, kind: 'b', label: '6' }]] },
            choices: ['14', '15', '16'],
            answer: 1,
            explain: '9＋1＝10、10＋5＝15。',
            explainVisual: { type: 'dots', rows: [[{ n: 9, label: '9' }, { n: 1, kind: 'g', label: '1' }, 'と', { n: 5, kind: 'b', label: '5' }]] },
          },
          {
            q: '7 ＋ 8 は？',
            visual: { type: 'dots', rows: [[{ n: 7, frame: 10, label: '7' }, '＋', { n: 8, kind: 'b', label: '8' }]] },
            choices: ['14', '15', '16'],
            answer: 1,
            explain: '7＋3＝10、10＋5＝15。',
            explainVisual: { type: 'dots', rows: [[{ n: 7, label: '7' }, { n: 3, kind: 'g', label: '3' }, 'と', { n: 5, kind: 'b', label: '5' }]] },
          },
        ],
      },
    ],
  },

  {
    key: 'kurisagari1',
    name: 'くりさがりの　ひきざん',
    sub: '10から　ひく',
    icon: '➖',
    sprite: 'minus',
    topics: [
      {
        key: 'basic',
        main: '10から　ひく',
        sub: 'へらす　じゅんばん',
        steps: [
          {
            heading: '13 − 8',
            say: '13は　10と　3',
            visual: { type: 'dots', rows: [[{ n: 10, label: '10', cross: 0 }, 'と', { n: 3, kind: 'b', label: '3' }]] },
            taps: [
              ['3から　8は　*ひけない*'],
              ['*10*から　8を　ひく', { type: 'dots', rows: [[{ n: 10, label: '10', cross: 8 }, 'と', { n: 3, kind: 'b', label: '3' }]] }],
              ['のこりは　*2*'],
              ['2と　3で　*5*', { type: 'dots', rows: [[{ n: 2, label: '2' }, 'と', { n: 3, kind: 'b', label: '3' }]] }],
            ],
          },
          {
            heading: '12 − 9',
            say: '12は　10と　2',
            visual: { type: 'dots', rows: [[{ n: 10, label: '10', cross: 0 }, 'と', { n: 2, kind: 'b', label: '2' }]] },
            taps: [
              ['2から　9は　*ひけない*'],
              ['*10*から　9を　ひく', { type: 'dots', rows: [[{ n: 10, label: '10', cross: 9 }, 'と', { n: 2, kind: 'b', label: '2' }]] }],
              ['のこりは　*1*'],
              ['1と　2で　*3*', { type: 'dots', rows: [[{ n: 1, label: '1' }, 'と', { n: 2, kind: 'b', label: '2' }]] }],
            ],
          },
          {
            heading: 'べつの　やりかた',
            say: '13 − 8',
            visual: { type: 'dots', rows: [[{ n: 10, label: '10', cross: 0 }, 'と', { n: 3, kind: 'b', label: '3', cross: 0 }]] },
            taps: [
              ['さきに　*3*を　ひく', { type: 'dots', rows: [[{ n: 10, label: '10', cross: 0 }, 'と', { n: 3, kind: 'b', label: '3', cross: 3 }]] }],
              ['つぎに　*5*を　ひく', { type: 'dots', rows: [[{ n: 10, label: '10', cross: 5 }, 'と', { n: 3, kind: 'b', label: '3', cross: 3 }]] }],
              ['のこりは　*5*'],
            ],
          },
        ],
        quiz: [
          {
            q: '13 − 8 は？',
            visual: { type: 'dots', rows: [[{ n: 10, label: '10' }, 'と', { n: 3, kind: 'b', label: '3' }]] },
            choices: ['4', '5', '6'],
            answer: 1,
            explain: '10−8＝2、2＋3＝5。',
            explainVisual: { type: 'dots', rows: [[{ n: 10, cross: 8, label: '10−8＝2' }, 'と', { n: 3, kind: 'b', label: '3' }]] },
          },
          {
            q: '15 − 7 は？',
            visual: { type: 'dots', rows: [[{ n: 10, label: '10' }, 'と', { n: 5, kind: 'b', label: '5' }]] },
            choices: ['7', '8', '9'],
            answer: 1,
            explain: '10−7＝3、3＋5＝8。',
            explainVisual: { type: 'dots', rows: [[{ n: 10, cross: 7, label: '10−7＝3' }, 'と', { n: 5, kind: 'b', label: '5' }]] },
          },
          {
            q: '12 − 9 は？',
            visual: { type: 'dots', rows: [[{ n: 10, label: '10' }, 'と', { n: 2, kind: 'b', label: '2' }]] },
            choices: ['2', '3', '4'],
            answer: 1,
            explain: '10−9＝1、1＋2＝3。',
            explainVisual: { type: 'dots', rows: [[{ n: 10, cross: 9, label: '10−9＝1' }, 'と', { n: 2, kind: 'b', label: '2' }]] },
          },
        ],
      },
    ],
  },

  {
    key: 'ookiikazu1',
    name: '100までの　かず',
    sub: '10の　まとまりで　かぞえる',
    icon: '💯',
    sprite: 'abacus',
    topics: [
      {
        key: 'basic',
        main: 'かぞえかた',
        sub: '10が　いくつ',
        steps: [
          {
            heading: '10の　まとまり',
            visual: { type: 'tens', rows: [[{ t: 1 }, { t: 1 }, { t: 1 }, { o: 4 }]] },
            taps: [
              ['*10*', '0'],
              ['*20*', '1'],
              ['*30*', '2'],
              ['30と　4で　*34*', '3'],
            ],
          },
          {
            heading: '34の　しくみ',
            visual: { type: 'stack', items: [{ type: 'tens', rows: [[{ t: 3, label: '10が　3つ' }, { o: 4, label: 'ばらが　4つ' }]] }, { type: 'text', text: '34', big: true }] },
            taps: [
              ['じゅうのくらいは　*3*', '0'],
              ['いちのくらいは　*4*', '1'],
              ['*34*', '2'],
            ],
          },
          {
            heading: '50の　しくみ',
            visual: { type: 'stack', items: [{ type: 'tens', rows: [[{ t: 5, label: '10が　5つ' }]] }, { type: 'text', text: '50', big: true }] },
            taps: [
              ['じゅうのくらいは　*5*', '0'],
              ['ばらは　ない　→　*0*', '1'],
            ],
          },
          {
            heading: '100までの　せん',
            visual: { type: 'numberline', min: 0, max: 100, step: 20, marks: [{ at: 20, label: '20', kind: 'key' }] },
            taps: [
              ['*60*', { type: 'numberline', min: 0, max: 100, step: 20, marks: [{ at: 60, label: '60', kind: 'key' }] }],
              ['みぎほど　*おおきい*', { type: 'numberline', min: 0, max: 100, step: 20, marks: [{ at: 90, label: '90', kind: 'key' }] }],
            ],
          },
        ],
        quiz: [
          {
            q: '10が　6つと　ばらが　2こ。いくつ？',
            visual: { type: 'tens', rows: [[{ t: 6, o: 2 }]] },
            choices: ['26', '62', '620'],
            answer: 1,
            explain: 'じゅうのくらいが　6、いちのくらいが　2　で　62。',
          },
          {
            q: '80は　10が　いくつ？',
            visual: { type: 'tens', rows: [[{ t: 8, label: '80' }]] },
            choices: ['8つ', '80こ', '18'],
            answer: 0,
            explain: '10が　8つで　80。',
          },
        ],
      },
    ],
  },

  {
    key: 'katachi1',
    name: 'かたち',
    sub: 'まる・さんかく・しかく',
    icon: '🔷',
    sprite: 'cube',
    topics: [
      {
        key: 'basic',
        main: 'かたちの　なかま',
        sub: 'なかまわけ',
        steps: [
          {
            heading: '3つの　かたち',
            visual: { type: 'geo', w: 300, h: 100, items: [['p', [[15, 15], [75, 15], [75, 75], [15, 75]], 'a'], ['p', [[150, 12], [185, 75], [115, 75]], 'b'], ['c', 255, 45, 32, 'g']] },
            taps: [
              ['*しかく*　かどが　4つ', 'c0', 'つ'],
              ['*さんかく*　かどが　3つ', 'c1', 'つ'],
              ['*まる*　かどは　ない', 'i2'],
            ],
          },
          {
            heading: 'つみきの　かたち',
            visual: { type: 'geo', w: 320, h: 90, items: [['p', [[6, 40], [68, 40], [68, 74], [6, 74]], 'a'], ['p', [[6, 40], [20, 26], [82, 26], [68, 40]], 'top'], ['p', [[68, 40], [82, 26], [82, 60], [68, 74]], 'side'], ['p', [[108, 34], [148, 34], [148, 74], [108, 74]], 'a'], ['p', [[108, 34], [122, 20], [162, 20], [148, 34]], 'top'], ['p', [[148, 34], [162, 20], [162, 60], [148, 74]], 'side'], ['d', 'M190 22V70A18 7 0 0 0 226 70V22Z', 'a'], ['d', 'M190 22A18 7 0 1 0 226 22A18 7 0 1 0 190 22Z', 'top'], ['c', 282, 48, 25, 'a'], ['d', 'M257 48A25 7.5 0 0 0 307 48', 'none']] },
            taps: [
              ['*はこ*　つめる', 'i0+i1+i2'],
              ['*さいころ*　ぜんぶ　おなじ　しかく', 'i3+i4+i5'],
              ['*つつ*　ころがる', 'i6'],
              ['*ボール*　どこでも　ころがる', 'i8'],
            ],
          },
          {
            heading: 'かたちを　うつす',
            visual: { type: 'geo', w: 260, h: 90, items: [['p', [[10, 34], [72, 34], [72, 78], [10, 78]], 'a'], ['p', [[10, 34], [26, 18], [88, 18], [72, 34]], 'top'], ['p', [[72, 34], [88, 18], [88, 62], [72, 78]], 'side'], ['t', 130, 54, '→', 'big']] },
            taps: [
              ['めんを　かみに　うつすと', 'i0'],
              ['*しかく*に　なる', [['p', [[180, 34], [242, 34], [242, 78], [180, 78]]]]],
            ],
          },
        ],
        quiz: [
          {
            q: 'ころがる　かたちは　どれ？',
            visual: { type: 'geo', w: 240, h: 100, items: [
              ['p', [[16, 36], [86, 36], [86, 74], [16, 74]], 'a'],
              ['p', [[16, 36], [30, 22], [100, 22], [86, 36]], 'top'],
              ['p', [[86, 36], [100, 22], [100, 60], [86, 74]], 'side'],
              ['c', 190, 50, 26, 'a'],
              ['d', 'M164 50A26 7.8 0 0 0 216 50', 'none'],
              ['t', 55, 92, 'はこ', 'small'],
              ['t', 190, 92, 'ボール', 'small'],
            ] },
            choices: ['はこの　かたち', 'ボールの　かたち'],
            answer: 1,
            explain: 'まるい　かたちは　ころがる。',
          },
          {
            q: 'さいころの　めんは　どんな　かたち？',
            visual: { type: 'geo', w: 100, h: 90, items: [
              ['p', [[14, 30], [64, 30], [64, 80], [14, 80]], 'a'],
              ['p', [[14, 30], [32, 12], [82, 12], [64, 30]], 'top'],
              ['p', [[64, 30], [82, 12], [82, 62], [64, 80]], 'side'],
            ] },
            choices: ['まる', 'さんかく', 'しかく'],
            answer: 2,
            explain: 'おなじ　おおきさの　しかくが　6つ。',
          },
        ],
      },
    ],
  },

  {
    key: 'nagasa1',
    name: 'ながさくらべ',
    sub: 'どちらが　ながい？',
    icon: '📏',
    sprite: 'ruler',
    topics: [
      {
        key: 'basic',
        main: 'くらべかた',
        sub: 'はしを　そろえる',
        steps: [
          {
            heading: 'どちらが　ながい？',
            visual: { type: 'geo', w: 290, h: 80, items: [['p', [[30, 8], [226, 8], [240, 19], [226, 30], [30, 30]], 'a'], ['p', [[30, 46], [176, 46], [190, 57], [176, 68], [30, 68]], 'b']] },
            taps: [
              ['*はし*を　そろえる', [['l', 30, 2, 30, 74]]],
              ['はみだした　ほうが　*ながい*', [['l', 190, 19, 240, 19]]],
            ],
          },
          {
            heading: 'これは　だめ',
            visual: { type: 'geo', w: 290, h: 80, items: [['p', [[20, 8], [216, 8], [230, 19], [216, 30], [20, 30]], 'a'], ['p', [[90, 46], [236, 46], [250, 57], [236, 68], [90, 68]], 'b']] },
            taps: [
              ['はしが　*ずれて　いる*', [['l', 20, 2, 20, 36], ['l', 90, 40, 90, 74]]],
              ['くらべられない！'],
            ],
          },
          {
            heading: 'いくつぶん？',
            say: 'けしゴムを　ならべよう',
            visual: { type: 'blocks', rows: 1, cols: 7, filled: 0 },
            taps: [
              ['けしゴム　*7こぶん*', { type: 'blocks', rows: 1, cols: 7, filled: 7 }],
            ],
          },
          {
            heading: 'かさくらべ',
            say: 'コップで　くらべよう',
            visual: { type: 'kasa', rows: [['あか', { v: 'cup', n: 5 }], ['あお', { v: 'cup', n: 3 }]] },
            taps: [
              ['あかは　*5はい*', '1-5'],
              ['あおは　*3ばい*', '7-9'],
              ['*あか*が　2はい　おおい'],
            ],
          },
          {
            heading: 'くらべかた',
            visual: { type: 'cards', items: [{ label: 'ながさ', sub: 'はしを　そろえる', kind: 'key' }, { label: 'かさ', sub: 'おなじ　コップ', kind: 'shugo' }, { label: 'ひろさ', sub: 'かさねる', kind: 'shushoku' }] },
            taps: [
              ['*はし*を　そろえる', '0'],
              ['おなじ　*コップ*で　はかる', '1'],
              ['*かさねて*　くらべる', '2'],
            ],
          },
        ],
        quiz: [
          {
            q: 'ながさを　くらべる　とき、だいじな　ことは？',
            visual: { type: 'geo', w: 300, h: 60, items: [
              ['p', [[20, 6], [186, 6], [200, 15], [186, 24], [20, 24]], 'a'],
              ['p', [[80, 34], [216, 34], [230, 43], [216, 52], [80, 52]], 'b'],
            ] },
            choices: ['はしを　そろえる', 'いろを　そろえる'],
            answer: 0,
            explain: 'かたほうの　はしを　そろえないと　くらべられない。',
          },
          {
            q: 'コップ　なんばいぶん　で　くらべるのは？',
            visual: { type: 'kasa', rows: [[{ v: 'cup', n: 4 }]] },
            choices: ['ながさ', 'かさ', 'おもさ'],
            answer: 1,
            explain: '水などの　かさは　おなじ　コップで　なんばいかで　くらべる。',
          },
        ],
      },
    ],
  },

  // ============ こくご ============
  {
    key: 'kana1',
    name: 'のばすおん・ちいさい　じ',
    sub: 'かきかたの　やくそく',
    icon: '✏️',
    sprite: 'pencil',
    topics: [
      {
        key: 'basic',
        main: 'ちいさい　じ',
        sub: 'っ・ゃゅょ',
        steps: [
          {
            heading: 'ちいさい「っ」',
            say: 'よんで　みよう',
            visual: { type: 'text', text: 'きて', big: true },
            taps: [
              ['「っ」が　はいると', { type: 'text', text: 'きって', big: true }],
              ['おとが　*とまる*'],
            ],
          },
          {
            heading: 'ちいさい「ゃゅょ」',
            visual: { type: 'text', text: 'きや', big: true },
            taps: [
              ['ちいさく　すると　*きゃ*', { type: 'text', text: 'きゃ', big: true }],
              ['*しゅ*', { type: 'text', text: 'しゅ', big: true }],
              ['*ちょ*　1つの　おと', { type: 'text', text: 'ちょ', big: true }],
            ],
          },
          {
            heading: 'のばす　おん',
            visual: { type: 'text', text: 'おばさん', big: true },
            taps: [
              ['「あ」で　のばす', { type: 'text', text: 'おばあさん', big: true }],
              ['「い」で　のばす', { type: 'text', text: 'おにいさん', big: true }],
              ['かたかなは　*ー*', { type: 'text', text: 'ケーキ', big: true }],
            ],
          },
          {
            heading: 'は・へ・を',
            say: 'なんと　よむ？',
            visual: { type: 'sentence', words: [{ text: 'わたし' }, { text: 'は', kind: 'key' }, { text: '　いく' }] },
            taps: [
              ['「は」は　*わ*と　よむ', '0'],
              ['「へ」は　*え*と　よむ', { type: 'sentence', words: [{ text: 'がっこう' }, { text: 'へ', kind: 'key' }, { text: '　いく' }] }],
              ['「を」は　*お*と　よむ', { type: 'sentence', words: [{ text: 'ほん' }, { text: 'を', kind: 'key' }, { text: '　よむ' }] }],
            ],
          },
        ],
        quiz: [
          {
            q: 'ただしい　かきかたは？',
            choices: ['わたしわ　がくせいです', 'わたしは　がくせいです'],
            answer: 1,
            explain: 'つなぐ　ときは「は」と　かいて「わ」と　よむ。',
          },
          {
            q: 'かたかなで　のばす　ときに　つかうのは？',
            choices: ['ー', 'あ', '〜'],
            answer: 0,
            explain: '「ケーキ」のように　ぼう（ー）を　つかう。',
          },
          {
            q: '「きって」の　ちいさい「っ」は　どこに　かく？',
            choices: ['ますめの　まんなか', 'ますめの　みぎうえ'],
            answer: 1,
            explain: 'ちいさい　じは　みぎうえに　ちいさく　かく。',
          },
        ],
      },
    ],
  },

  {
    key: 'kotobaNakama1',
    name: 'ことばの　なかま',
    sub: 'なかまわけを　する',
    icon: '📗',
    sprite: 'book',
    topics: [
      {
        key: 'basic',
        main: 'なかまわけ',
        sub: 'おなじ　なかま',
        steps: [
          {
            heading: 'なかまを　あつめる',
            visual: { type: 'cards', items: [{ label: 'いぬ', kind: 'key' }, { label: 'ねこ', kind: 'key' }, { label: 'りんご', kind: 'shugo' }, { label: 'みかん', kind: 'shugo' }, { label: 'バス', kind: 'shushoku' }, { label: 'でんしゃ', kind: 'shushoku' }] },
            taps: [
              ['*どうぶつ*', '0 1'],
              ['*くだもの*', '2 3'],
              ['*のりもの*', '4 5'],
            ],
          },
          {
            heading: 'うごきの　ことば',
            visual: { type: 'sentence', words: [{ text: 'いぬが　' }, { text: 'はしる', kind: 'jutsugo' }] },
            taps: [
              ['どう　する？　→　*はしる*', '0'],
              ['*たべる*', { type: 'sentence', words: [{ text: 'ねこが　' }, { text: 'たべる', kind: 'jutsugo' }] }],
              ['*うごき*の　ことば'],
            ],
          },
          {
            heading: 'ようすの　ことば',
            visual: { type: 'sentence', words: [{ text: 'おおきい', kind: 'shushoku' }, { text: '　いぬ' }] },
            taps: [
              ['どんな　いぬ？　→　*おおきい*', '0'],
              ['*あかい*', { type: 'sentence', words: [{ text: 'あかい', kind: 'shushoku' }, { text: '　りんご' }] }],
              ['*ようす*の　ことば'],
            ],
          },
        ],
        quiz: [
          {
            q: 'なかまはずれは　どれ？',
            choices: ['いぬ', 'ねこ', 'りんご'],
            answer: 2,
            explain: 'いぬ・ねこは　どうぶつ、りんごは　くだもの。',
          },
          {
            q: 'うごきを　あらわす　ことばは？',
            choices: ['はしる', 'あかい', 'いぬ'],
            answer: 0,
            explain: '「なにを　する」を　あらわすのは「はしる」。',
          },
        ],
      },
    ],
  },

  // ============================================================
  // とびとびの　たしざん（たしざん３・４の まえに べんきょうする）
  // ============================================================
  {
    key: 'tobitashi1',
    name: 'おなじ　かずずつ　たす',
    sub: '2ずつ・6ずつ　ふやして　いく',
    icon: '🐸',
    sprite: 'abacus',
    topics: [
      {
        key: 'chiisai',
        main: '2〜5ずつ',
        sub: 'まえの　こたえに　たす',
        steps: [
          {
            heading: '2ずつ　ふやす',
            say: 'まず　2こ',
            visual: { type: 'dots', rows: [[{ n: 2, frame: 10 }]] },
            taps: [
              ['2 ＋ 2 ＝ *4*', { type: 'dots', rows: [[{ n: 4, frame: 10 }]] }],
              ['4 ＋ 2 ＝ *6*', { type: 'dots', rows: [[{ n: 6, frame: 10 }]] }],
              ['6 ＋ 2 ＝ *8*', { type: 'dots', rows: [[{ n: 8, frame: 10 }]] }],
              ['8 ＋ 2 ＝ *10*', { type: 'dots', rows: [[{ n: 10, frame: 10 }]] }],
            ],
          },
          {
            heading: '5ずつ　ふやす',
            say: 'まず　5こ',
            visual: { type: 'dots', rows: [[{ n: 5, frame: 20 }]] },
            taps: [
              ['5 ＋ 5 ＝ *10*', { type: 'dots', rows: [[{ n: 10, frame: 20 }]] }],
              ['10 ＋ 5 ＝ *15*', { type: 'dots', rows: [[{ n: 15, frame: 20 }]] }],
              ['15 ＋ 5 ＝ *20*', { type: 'dots', rows: [[{ n: 20, frame: 20 }]] }],
            ],
          },
        ],
        quiz: [
          { q: '2、4、6、□。\n□に　はいる　かずは？', choices: ['7', '8', '10'], answer: 1, explain: '2ずつ　ふえて　いるから、6に　2を　たして　8。' },
          { q: '3、6、9、□。\n□に　はいる　かずは？', choices: ['12', '10', '13'], answer: 0, explain: '3ずつ　ふえて　いるから、9に　3を　たして　12。' },
        ],
      },
      {
        key: 'ookii',
        main: '6〜9ずつ',
        sub: '10を　つくって　たす',
        steps: [
          {
            heading: '6ずつ　ふやす',
            say: 'まず　6こ',
            visual: { type: 'dots', rows: [[{ n: 6, frame: 24, per: 6 }]] },
            taps: [
              ['6 ＋ 6 ＝ *12*', { type: 'dots', rows: [[{ n: 12, frame: 24, per: 6 }]] }],
              ['12 ＋ 6 ＝ *18*', { type: 'dots', rows: [[{ n: 18, frame: 24, per: 6 }]] }],
              ['18 ＋ 6 ＝ *24*', { type: 'dots', rows: [[{ n: 24, frame: 24, per: 6 }]] }],
            ],
          },
          {
            heading: '18 ＋ 6',
            say: 'さきに　20を　つくる',
            visual: { type: 'tape', max: 24, rows: [{ segs: [{ w: 18, label: '18' }, { w: 2, label: '2', kind: 'b' }, { w: 4, label: '4', kind: 'g' }] }, { segs: [{ w: 20, label: '20' }, { w: 4, label: '4', kind: 'g' }] }] },
            taps: [
              ['6を　*2*と　*4*に　わける', '1 2'],
              ['18と　2で　*20*', '3'],
              ['20と　4で　*24*', '4'],
            ],
          },
          {
            heading: '9 ＋ 9',
            say: '9は　10より　1　ちいさい',
            visual: { type: 'numberline', min: 9, max: 19, step: 1, marks: [{ at: 9, label: '9', kind: 'key' }] },
            taps: [
              ['*10*　たして　19', { type: 'numberline', min: 9, max: 19, step: 1, marks: [{ at: 19, label: '19', kind: 'key' }] }],
              ['1　もどって　*18*', { type: 'numberline', min: 9, max: 19, step: 1, marks: [{ at: 18, label: '18', kind: 'key' }] }],
            ],
          },
        ],
        quiz: [
          { q: '7、14、□。\n□に　はいる　かずは？', choices: ['20', '22', '21'], answer: 2, explain: '7ずつ　ふえて　いるから、14に　7を　たして　21。' },
          { q: '18に　9を　たすと？', choices: ['27', '28', '26'], answer: 0, explain: '18に　10を　たして　28。1を　ひいて　27。' },
        ],
      },
    ],
  },

  // ============================================================
  // ぶんしょうもんだい
  // ============================================================
  {
    key: 'bunsho1',
    name: 'ぶんしょうもんだいの　ときかた',
    sub: 'たすのかな？　ひくのかな？',
    icon: '📝',
    sprite: 'pencil',
    topics: [
      {
        key: 'tasu',
        main: 'ふえる　おはなし',
        sub: 'たしざん',
        steps: [
          {
            heading: 'かずを　みつける',
            say: 'かずは　どこ？',
            visual: { type: 'sentence', words: [{ text: 'あめを　' }, { text: '5こ', kind: 'key' }, { text: '　もっています。　' }, { text: '3こ', kind: 'key' }, { text: '　' }, { text: 'もらいました。', kind: 'shugo' }, { text: '　ぜんぶで　なんこ？' }] },
            taps: [
              ['*5こ*', '0'],
              ['*3こ*', '1'],
              ['もらうと　*ふえる*', '2'],
            ],
          },
          {
            heading: 'ふえる　ことば',
            visual: { type: 'cards', items: [{ label: 'もらう', kind: 'shugo' }, { label: 'ふえる', kind: 'shugo' }, { label: 'ぜんぶで', kind: 'shugo' }, { label: 'あわせて', kind: 'shugo' }] },
            taps: [
              ['この　ことばが　あったら', '0-3'],
              ['*たしざん*'],
            ],
          },
          {
            heading: 'しきに　する',
            visual: { type: 'dots', rows: [[{ n: 5, label: '5こ' }, '＋', { n: 3, kind: 'b', label: '3こ' }, '＝', { n: 8, kind: 'g', label: '8こ' }]] },
            taps: [
              ['はじめは　*5こ*', '0'],
              ['3こ　ふえた', '1 2'],
              ['5 ＋ 3 ＝ *8*', '3 4'],
            ],
          },
        ],
        quiz: [
          { q: 'りんごが　4こ。2こ　もらいました。\nぜんぶで　なんこ？', choices: ['6こ', '2こ', '8こ'], answer: 0, explain: 'もらうと　ふえる。4 ＋ 2 ＝ 6。' },
          { q: '「あわせて　なんこ？」と　きかれたら？', choices: ['ひきざん', 'たしざん'], answer: 1, explain: 'あわせると　おおく　なるから　たしざん。' },
        ],
      },
      {
        key: 'hiku',
        main: 'へる　おはなし',
        sub: 'ひきざん',
        steps: [
          {
            heading: 'かずを　みつける',
            say: 'かずは　どこ？',
            visual: { type: 'sentence', words: [{ text: 'あめを　' }, { text: '8こ', kind: 'key' }, { text: '　もっています。　' }, { text: '3こ', kind: 'key' }, { text: '　' }, { text: 'たべました。', kind: 'jutsugo' }, { text: '　のこりは　なんこ？' }] },
            taps: [
              ['*8こ*', '0'],
              ['*3こ*', '1'],
              ['たべると　*へる*', '2'],
            ],
          },
          {
            heading: 'へる　ことば',
            visual: { type: 'cards', items: [{ label: 'たべる', kind: 'jutsugo' }, { label: 'あげる', kind: 'jutsugo' }, { label: 'つかう', kind: 'jutsugo' }, { label: 'のこりは', kind: 'jutsugo' }] },
            taps: [
              ['この　ことばが　あったら', '0-3'],
              ['*ひきざん*'],
            ],
          },
          {
            heading: 'しきに　する',
            say: 'はじめは　8こ',
            visual: { type: 'dots', rows: [[{ n: 8, cross: 0 }]] },
            taps: [
              ['3こ　へった', { type: 'dots', rows: [[{ n: 8, cross: 3 }]] }],
              ['8 − 3 ＝ *5*'],
            ],
          },
        ],
        quiz: [
          { q: 'シールが　7まい。2まい　あげました。\nのこりは　なんまい？', choices: ['9まい', '4まい', '5まい'], answer: 2, explain: 'あげると　へる。7 － 2 ＝ 5。' },
          { q: '「のこりは　なんこ？」と　きかれたら？', choices: ['ひきざん', 'たしざん'], answer: 0, explain: 'へった　あとの　かずだから　ひきざん。' },
        ],
      },
    ],
  },

  // ============================================================
  // とけい（1ねんせい）
  // ============================================================
  {
    key: 'tokei1',
    name: 'とけいの　よみかた',
    sub: 'なんじ・なんじはん・なんぷん',
    icon: '🕐',
    sprite: 'wallclock',
    topics: [
      {
        key: 'nanji',
        main: 'なんじ・はん',
        sub: 'みじかい　はりを　みる',
        steps: [
          {
            heading: 'ちょうど　なんじ',
            say: 'ながい　はりは　12',
            visual: { type: 'clock', items: [{ h: 3, m: 0 }] },
            taps: [
              ['みじかい　はりが　3　→　*3じ*'],
              ['みじかい　はりが　8　→　*8じ*', { type: 'clock', items: [{ h: 8, m: 0 }] }],
            ],
          },
          {
            heading: 'なんじはん',
            say: '3じ',
            visual: { type: 'clock', items: [{ h: 3, m: 0 }] },
            taps: [
              ['ながい　はりが　*6*', { type: 'clock', items: [{ h: 3, m: 30 }] }],
              ['*3じはん*'],
            ],
          },
          {
            heading: '9じはん？　10じはん？',
            say: '9じ',
            visual: { type: 'clock', items: [{ h: 9, m: 0 }] },
            taps: [
              ['9と　10の　*あいだ*', { type: 'clock', items: [{ h: 9, m: 30 }] }],
              ['まだ　10じでは　ない'],
              ['*9じはん*'],
            ],
          },
        ],
        quiz: [
          { q: 'なんじ？', visual: { type: 'clock', items: [{ h: 7, m: 0 }] }, choices: ['12じ', '7じ', '7じはん'], answer: 1, explain: 'ながい　はりが　12、みじかい　はりが　7だから　7じ。' },
          { q: 'なんじ？', visual: { type: 'clock', items: [{ h: 4, m: 30 }] }, choices: ['5じはん', '6じ', '4じはん'], answer: 2, explain: '4と　5の　あいだだから、まだ　4じ。ながい　はりが　6で「はん」。' },
        ],
      },
      {
        key: 'nanpungo',
        main: 'なんぷんご',
        sub: 'はりを　すすめる',
        steps: [
          {
            heading: '30ぷん',
            say: '3じ',
            visual: { type: 'clock', items: [{ h: 3, m: 0, from: 0 }] },
            taps: [
              ['はんぶん　まわると　*30ぷん*', { type: 'clock', items: [{ h: 3, m: 30, from: 0 }] }],
              ['3じの　30ぷんごは　*3じはん*'],
            ],
          },
          {
            heading: '「はん」の　30ぷんご',
            say: '3じはん',
            visual: { type: 'clock', items: [{ h: 3, m: 30 }] },
            taps: [
              ['30ぷん　すすむと　*4じ*', { type: 'clock', items: [{ h: 4, m: 0 }] }],
            ],
          },
          {
            heading: '1じかん',
            say: '3じ',
            visual: { type: 'clock', items: [{ h: 3, m: 0 }] },
            taps: [
              ['ながい　はりが　*ひとまわり*', { type: 'clock', items: [{ h: 4, m: 0 }] }],
              ['これが　*1じかん*'],
              ['1じかん　＝　*60ぷん*'],
            ],
          },
          {
            heading: '1じかん30ぷんご',
            say: '3じ',
            visual: { type: 'clock', items: [{ h: 3, m: 0 }] },
            taps: [
              ['1じかんで　*4じ*', { type: 'clock', items: [{ h: 4, m: 0 }] }],
              ['30ぷんで　*4じはん*', { type: 'clock', items: [{ h: 4, m: 30 }] }],
            ],
          },
        ],
        quiz: [
          { q: '5じの　30ぷんごは？', visual: { type: 'clock', items: [{ h: 5, m: 0 }] }, choices: ['5じはん', '6じ', '4じはん'], answer: 0, explain: 'ながい　はりが　12から　6へ。5じはん。' },
          { q: '7じはんの　1じかんごは？', visual: { type: 'clock', items: [{ h: 7, m: 30 }] }, choices: ['8じ', '7じ', '8じはん'], answer: 2, explain: 'ながい　はりは　おなじ　ところ。「なんじ」が　1つ　すすむ。' },
        ],
      },
      {
        key: 'nanpun',
        main: 'なんぷん',
        sub: 'ながい　はりは　5とび',
        steps: [
          {
            heading: 'すうじ　1つで　5ふん',
            say: '2じ',
            visual: { type: 'clock', items: [{ h: 2, m: 0, from: 0 }] },
            taps: [
              ['1の　ところ　→　*5ふん*', { type: 'clock', items: [{ h: 2, m: 5, from: 0 }] }],
              ['2の　ところ　→　*10ぷん*', { type: 'clock', items: [{ h: 2, m: 10, from: 0 }] }],
              ['3の　ところ　→　*15ふん*', { type: 'clock', items: [{ h: 2, m: 15, from: 0 }] }],
            ],
          },
          {
            heading: '5とびで　かぞえる',
            say: '4の　ところは　なんぷん？',
            visual: { type: 'clock', items: [{ h: 2, m: 0, from: 0 }] },
            taps: [
              ['*5*', { type: 'clock', items: [{ h: 2, m: 5, from: 0 }] }],
              ['*10*', { type: 'clock', items: [{ h: 2, m: 10, from: 0 }] }],
              ['*15*', { type: 'clock', items: [{ h: 2, m: 15, from: 0 }] }],
              ['4の　ところは　*20ぷん*', { type: 'clock', items: [{ h: 2, m: 20, from: 0 }] }],
            ],
          },
          {
            heading: '6から　かぞえる',
            say: '6は　30ぷん',
            visual: { type: 'clock', items: [{ h: 2, m: 30, from: 0 }] },
            taps: [
              ['*35*', { type: 'clock', items: [{ h: 2, m: 35, from: 0 }] }],
              ['8の　ところは　*40ぷん*', { type: 'clock', items: [{ h: 2, m: 40, from: 0 }] }],
            ],
          },
        ],
        quiz: [
          { q: 'なんじ　なんぷん？', visual: { type: 'clock', items: [{ h: 5, m: 15 }] }, choices: ['5じ3ぷん', '5じ15ふん', '3じ25ふん'], answer: 1, explain: 'ながい　はりが　3。5、10、15で　15ふん。' },
          { q: '20ぷんの　とき、ながい　はりは　どこ？', choices: ['4', '2', '5'], answer: 0, explain: '5、10、15、20。4つめの　すうじだから　4。' },
        ],
      },
    ],
  },

  // ============================================================
  // おかね
  // ============================================================
  {
    key: 'okane1',
    name: 'おかねの　かぞえかた',
    sub: 'おおきい　おかねから　えらぶ',
    icon: '🪙',
    sprite: 'coin',
    topics: [
      {
        key: 'basic',
        main: 'おかね',
        sub: 'おおきい　じゅんに',
        steps: [
          {
            heading: 'おかねは　6しゅるい',
            visual: { type: 'money', rows: [{ coins: [1, 5] }, { coins: [10, 50] }, { coins: [100, 500] }] },
            taps: [
              ['*1円*と　*5円*', '0 1'],
              ['*10円*と　*50円*', '2 3'],
              ['*100円*と　*500円*', '4 5'],
            ],
          },
          {
            heading: '123円を　つくる',
            say: 'おおきい　おかねから',
            visual: { type: 'money', rows: [{ coins: [100] }, { coins: [10, 10] }, { coins: [1, 1, 1] }] },
            taps: [
              ['100円が　*1まい*', '0'],
              ['10円が　*2まい*', '1 2'],
              ['1円が　*3まい*', '3-5'],
            ],
          },
          {
            heading: '67円を　つくる',
            say: '5と　50を　さきに',
            visual: { type: 'money', rows: [{ coins: [50, 10] }, { coins: [5, 1, 1] }] },
            taps: [
              ['60円は　*50円*と　10円', '0 1'],
              ['7円は　*5円*と　1円2まい', '2-4'],
            ],
          },
        ],
        quiz: [
          { q: 'ぜんぶで　いくら？', visual: { type: 'cards', items: [{ label: '100円', kind: 'shugo' }, { label: '50円', kind: 'shushoku' }, { label: '10円', kind: 'shushoku' }] }, choices: ['115円', '160円', '151円'], answer: 1, explain: '100円と　50円と　10円で　160円。' },
          { q: '80円を　つくるには？', choices: ['50円と　10円が　3まい', '50円と　10円が　2まい', '10円が　5まい'], answer: 0, explain: '50円に　10円を　3まい　たすと　80円。' },
        ],
      },
    ],
  },

  // ============================================================
  // よみとり
  // ============================================================
  {
    key: 'yomitori1',
    name: 'おはなしの　よみかた',
    sub: 'こたえは　ぶんの　なかに　ある',
    icon: '📄',
    sprite: 'open_textbook',
    topics: [
      {
        key: 'sagasu',
        main: 'こたえを　さがす',
        sub: 'だれ・いつ・なに',
        steps: [
          {
            heading: 'なにを　さがす？',
            visual: { type: 'cards', items: [{ label: 'だれが', sub: 'ひと', kind: 'shugo' }, { label: 'いつ', sub: 'とき', kind: 'key' }, { label: 'どこで', sub: 'ばしょ', kind: 'shushoku' }, { label: 'なにを', sub: 'もの', kind: 'jutsugo' }] },
            taps: [
              ['だれが　→　*ひと*', '0'],
              ['いつ　→　*とき*', '1'],
              ['どこで　→　*ばしょ*', '2'],
              ['なにを　→　*もの*', '3'],
            ],
          },
          {
            heading: 'おなじ　ことばを　さがす',
            say: 'なにを　ひろいましたか？',
            visual: { type: 'sentence', words: [{ text: 'きのう、ゆいさんは　こうえんで　' }, { text: 'どんぐりを', kind: 'key' }, { text: '　' }, { text: 'ひろいました。', kind: 'jutsugo' }] },
            taps: [
              ['「ひろいました」を　さがす', '1'],
              ['すぐ　まえが　*こたえ*', '0'],
            ],
          },
          {
            heading: 'かぎ「　」を　みる',
            say: 'なんと　いいましたか？',
            visual: { type: 'sentence', words: [{ text: 'ゆいさんは　' }, { text: '「たのしいね。」', kind: 'key' }, { text: '　と　いいました。' }] },
            taps: [
              ['「　」の　*なか*が　こたえ', '0'],
            ],
          },
        ],
        quiz: [
          { q: '「あさ、けんとくんは　にわで　ねこを　みつけました。」\nけんとくんは　どこに　いましたか。', choices: ['ねこ', 'あさ', 'にわ'], answer: 2, explain: '「どこ」だから　ばしょを　さがす。「にわで」。' },
          { q: '「あさ、けんとくんは　にわで　ねこを　みつけました。」\nいつの　おはなしですか。', choices: ['あさ', 'よる', 'にわ'], answer: 0, explain: '「いつ」だから　ときを　さがす。「あさ」。' },
        ],
      },
      {
        key: 'kimochi',
        main: 'きもちと　わけ',
        sub: 'どんな　きもち・なぜ',
        steps: [
          {
            heading: 'きもちが　わかる　ことば',
            visual: { type: 'cards', items: [{ label: 'にっこり', sub: 'うれしい', kind: 'key' }, { label: 'なきそう', sub: 'かなしい', kind: 'shugo' }, { label: 'どきどき', sub: 'きんちょう', kind: 'jutsugo' }] },
            taps: [
              ['にっこり　→　*うれしい*', '0'],
              ['なきそう　→　*かなしい*', '1'],
              ['どきどき　→　*きんちょう*', '2'],
            ],
          },
          {
            heading: 'わけを　さがす',
            say: 'なぜ　わらいましたか？',
            visual: { type: 'sentence', words: [{ text: 'そらくんは　わらいました。　' }, { text: 'いちばんに　なれた', kind: 'key' }, { text: 'からです。', kind: 'jutsugo' }] },
            taps: [
              ['*から*を　さがす', '1'],
              ['その　まえが　*わけ*', '0'],
            ],
          },
          {
            heading: 'さいごの　きもち',
            say: 'さいごの　きもちは？',
            visual: { type: 'cards', items: [{ label: 'はじめ', kind: 'dim' }, { label: 'なか', kind: 'dim' }, { label: 'おわり', kind: 'key' }] },
            taps: [
              ['おわりの　ぶんを　よむ', '2'],
              ['きもちは　*おわり*で　わかる'],
            ],
          },
        ],
        quiz: [
          { q: '「みおさんは　とびあがって　よろこびました。」\nどんな　きもち？', choices: ['かなしい', 'うれしい', 'こわい'], answer: 1, explain: '「とびあがって　よろこぶ」のは　うれしい　とき。' },
          { q: '「りくくんは　かさを　さしました。あめが　ふって　きたからです。」\nかさを　さしたのは　なぜ？', choices: ['あめが　ふって　きたから', 'はれたから', 'かさが　すきだから'], answer: 0, explain: '「からです」の　まえに　わけが　ある。' },
        ],
      },
    ],
  },
];
