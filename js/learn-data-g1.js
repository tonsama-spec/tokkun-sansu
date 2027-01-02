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
//   visual:  { ...下の「ビジュアル」... },    // 図。省いてもよい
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
            heading: 'ものと　すうじを　むすぶ',
            visual: { type: 'blocks', rows: 1, cols: 5, filled: 5, label: '5こ' },
            body: 'まるが　いくつ　あるか　かぞえて　みよう。\n1・2・3・4・5。すうじで　かくと「5」だね。',
            point: 'ゆびで　さしながら　かぞえると　まちがえにくい。',
          },
          {
            heading: '10までの　すうじ',
            visual: { type: 'dots', rows: [
              [
                { n: 1, per: 2, label: '1' },
                { n: 2, per: 2, label: '2' },
                { n: 3, per: 2, label: '3' },
                { n: 4, per: 2, label: '4' },
                { n: 5, per: 2, label: '5' },
              ],
              [
                { n: 6, per: 2, label: '6' },
                { n: 7, per: 2, label: '7' },
                { n: 8, per: 2, label: '8' },
                { n: 9, per: 2, label: '9' },
                { n: 10, per: 2, label: '10' },
              ],
            ] },
            body: '1から　10まで　じゅんばんに　いえるかな。\nぎゃくに　10から　1まで　いう　れんしゅうも　してみよう。',
            point: 'じゅんばんと　ぎゃくじゅん、どちらも　いえると　つよい。',
          },
          {
            heading: 'かずの　ならびかた',
            visual: { type: 'numberline', min: 0, max: 10, step: 1,
              marks: [{ at: 7, label: '7', kind: 'key' }] },
            body: 'かずは　みぎに　いくほど　おおきく　なる。\n7の　となりは　6と　8。すぐ　いえるように　しよう。',
            point: 'となりの　かずが　すぐ　いえると　けいさんが　はやく　なる。',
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
            heading: '10を　わけて　みる',
            visual: { type: 'tape', rows: [
              { label: '10は', segs: [{ w: 1, label: 1, kind: 'b' }, { w: 9, label: 9 }] },
              { label: '10は', segs: [{ w: 2, label: 2, kind: 'b' }, { w: 8, label: 8 }] },
              { label: '10は', segs: [{ w: 3, label: 3, kind: 'b' }, { w: 7, label: 7 }] },
              { label: '10は', segs: [{ w: 4, label: 4, kind: 'b' }, { w: 6, label: 6 }] },
              { label: '10は', segs: [{ w: 5, label: 5, kind: 'b' }, { w: 5, label: 5 }] },
            ] },
            body: '10は　いろいろな　わけかたが　できる。\nこの　くみあわせを　おぼえると、たしざんも　ひきざんも　はやく　なるよ。',
            point: '10の　くみあわせは　さんすうの　たからもの。',
          },
          {
            heading: 'あわせて　10に　する',
            visual: { type: 'blocks', rows: 2, cols: 5, filled: 7, label: '7と　3で　10' },
            body: '7に　いくつ　たすと　10に　なるかな。\nこたえは　3。ぬりつぶされて　いない　ところを　かぞえると　わかるね。',
            point: '「あと　いくつで　10」を　いつも　かんがえる。',
          },
          {
            heading: '5の　かたまりで　みる',
            visual: { type: 'blocks', rows: 2, cols: 5, filled: 8, label: '5と　3で　8' },
            body: '8は「5と　3」と　みる　ことが　できる。\n5の　かたまりで　みると、かぞえなくても　ぱっと　わかるように　なる。',
            point: '5と　10の　かたまりで　みる　くせを　つける。',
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
            heading: 'まず　10を　つくる',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [[{ n: 8, frame: 10, label: '8' }, '＋', { n: 5, kind: 'b', label: '5' }]] },
              { type: 'text', text: '8 ＋ 5' },
            ] },
            body: '8は　あと　2で　10に　なる。\nだから　5を「2と　3」に　わけて　かんがえよう。',
            point: '「あと　いくつで　10」から　はじめる。',
          },
          {
            heading: 'さくらんぼに　わける',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [[{ n: 8, label: '8' }, { n: 2, kind: 'g', label: '2' }, 'と', { n: 3, kind: 'b', label: '3' }]] },
              { type: 'text', text: '8 ＋ 5\n    ↙ ↘\n    2   3\n8＋2＝10　10＋3＝13', mono: true },
            ] },
            body: 'したの　かずを　2つに　わけて　かくのが「さくらんぼけいさん」。\n8と　2で　10、のこった　3を　たして　13。',
            point: '10に　してから　のこりを　たす。',
          },
          {
            heading: 'なれたら　あたまの　中で',
            visual: { type: 'table', head: ['しき', '10の　つくりかた', 'こたえ'], rows: [
              ['9 ＋ 4', '9＋1＝10、のこり3', '13'],
              ['7 ＋ 6', '7＋3＝10、のこり3', '13'],
              ['8 ＋ 7', '8＋2＝10、のこり5', '15'],
            ] },
            body: 'なんども　れんしゅうすると、わけなくても　こたえが　でるように　なる。\nまずは　ゆっくり　たしかめながら　やろう。',
            point: 'あせらず　10を　つくる　れんしゅうから。',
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
            heading: '10の　かたまりから　ひく',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [[{ n: 10, label: '10' }, 'と', { n: 3, kind: 'b', label: '3' }]] },
              { type: 'text', text: '13 − 8' },
            ] },
            body: '13は「10と　3」。\n3から　8は　ひけないので、10の　ほうから　ひこう。',
            point: 'ひけない　ときは　10の　かたまりから。',
          },
          {
            heading: 'やりかた',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [[{ n: 10, cross: 8, label: '10−8＝2' }, 'と', { n: 3, kind: 'b', label: '3' }]] },
              { type: 'text', text: '13 − 8\n10 − 8 ＝ 2\n2 ＋ 3 ＝ 5', mono: true },
            ] },
            body: '10から　8を　ひいて　2。\nのこして　おいた　3を　たして　5。これが　こたえ。',
            point: '10から　ひいて、のこりを　たす。',
          },
          {
            heading: 'もうひとつの　やりかた',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [[{ n: 10, cross: 5, label: 'つぎに　5' }, 'と', { n: 3, kind: 'b', cross: 3, label: 'さきに　3' }]] },
              { type: 'text', text: '13 − 3 ＝ 10、10 − 5 ＝ 5' },
            ] },
            body: 'さきに　3を　ひいて　10に　してから、のこりを　ひく　やりかたも　ある。\nじぶんが　やりやすい　ほうで　いいよ。',
            point: 'やりかたは　1つでは　ない。',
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
            heading: '10の　まとまりに　する',
            visual: { type: 'blocks', rows: 4, cols: 10, filled: 34, label: '10が　3つと　4こ　→　34' },
            body: 'たくさん　ある　ものは、10ずつ　まとめると　かぞえやすい。\n10が　3つと　ばらが　4こで　34。',
            point: '10の　まとまりを　つくって　かぞえる。',
          },
          {
            heading: 'じゅうのくらいと　いちのくらい',
            visual: { type: 'stack', items: [
              { type: 'tens', rows: [[{ t: 3, o: 4, label: '34' }, { t: 5, label: '50' }, { t: 8, o: 7, label: '87' }]] },
              { type: 'table', head: ['かず', '10が', 'ばらが'], rows: [
                ['34', '3つ', '4こ'],
                ['50', '5つ', '0こ'],
                ['87', '8つ', '7こ'],
              ] },
            ] },
            body: 'ひだりの　すうじは　10が　いくつ、みぎの　すうじは　ばらが　いくつを　あらわす。\nこれを　じゅうのくらい・いちのくらい　と　いうよ。',
            point: 'くらいで　いみが　かわる。',
          },
          {
            heading: 'かずの　せん',
            visual: { type: 'numberline', min: 0, max: 100, step: 20,
              marks: [{ at: 60, label: '60', kind: 'key' }] },
            body: '100までの　かずも、かずの　せんで　ならべられる。\nみぎに　いくほど　おおきい　かずだね。',
            point: 'かずの　せんで　おおきさが　わかる。',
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
            heading: 'みの　まわりの　かたち',
            visual: { type: 'geo', glow: [['しかくの　かど', 'c0', 'つ'], ['さんかくの　かど', 'c1', 'つ'], ['まるは　かどが　ない', 'i2']], w: 300, h: 100, items: [
              ['p', [[15, 15], [75, 15], [75, 75], [15, 75]], 'a'],
              ['p', [[150, 12], [185, 75], [115, 75]], 'b'],
              ['c', 255, 45, 32, 'g'],
              ['t', 45, 92, 'しかく'],
              ['t', 150, 92, 'さんかく'],
              ['t', 255, 92, 'まる'],
            ] },
            body: 'まわりを　みると、いろいろな　かたちが　ある。\nまど・とけい・おにぎり…なかまに　わけて　みよう。',
            point: 'かたちで　なかまわけが　できる。',
          },
          {
            heading: 'つみきの　かたち',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 320, h: 100, items: [
                ['p', [[6, 40], [68, 40], [68, 74], [6, 74]], 'a'],
                ['p', [[6, 40], [20, 26], [82, 26], [68, 40]], 'top'],
                ['p', [[68, 40], [82, 26], [82, 60], [68, 74]], 'side'],
                ['p', [[108, 34], [148, 34], [148, 74], [108, 74]], 'a'],
                ['p', [[108, 34], [122, 20], [162, 20], [148, 34]], 'top'],
                ['p', [[148, 34], [162, 20], [162, 60], [148, 74]], 'side'],
                ['d', 'M190 22V70A18 7 0 0 0 226 70V22Z', 'a'],
                ['d', 'M190 22A18 7 0 1 0 226 22A18 7 0 1 0 190 22Z', 'top'],
                ['c', 282, 48, 25, 'a'],
                ['d', 'M257 48A25 7.5 0 0 0 307 48', 'none'],
                ['t', 42, 92, 'はこ', 'small'],
                ['t', 133, 92, 'さいころ', 'small'],
                ['t', 208, 92, 'つつ', 'small'],
                ['t', 282, 92, 'ボール', 'small'],
              ] },
              { type: 'table', head: ['かたち', 'とくちょう', 'れい'], rows: [
                ['はこの　かたち', 'たいらな　めんばかり', 'ティッシュばこ'],
                ['さいころの　かたち', 'ぜんぶ　おなじ　しかく', 'さいころ'],
                ['つつの　かたち', 'ころがる', 'かんジュース'],
                ['ボールの　かたち', 'どこでも　ころがる', 'ボール'],
              ] },
            ] },
            body: 'ころがる　かたち、つみあげられる　かたちが　ある。\nじっさいに　さわって　たしかめると　よく　わかるよ。',
            point: 'ころがるか、つめるかで　わけられる。',
          },
          {
            heading: 'かたちを　うつす',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 280, h: 90, items: [
                ['p', [[10, 34], [72, 34], [72, 78], [10, 78]], 'a'],
                ['p', [[10, 34], [26, 18], [88, 18], [72, 34]], 'top'],
                ['p', [[72, 34], [88, 18], [88, 62], [72, 78]], 'side'],
                ['t', 130, 50, '→', 'big'],
                ['p', [[180, 34], [242, 34], [242, 78], [180, 78]], 'b'],
              ] },
              { type: 'text', text: 'はこの　めんを　かみに　うつすと　しかくが　でてくる' },
            ] },
            body: 'つみきの　めんを　えんぴつで　なぞると、まる・さんかく・しかくが　でてくる。\nたいらな　かたちと　つみきは　つながって　いるんだね。',
            point: 'めんを　うつすと　たいらな　かたちに　なる。',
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
            heading: 'はしを　そろえて　くらべる',
            visual: { type: 'geo', w: 300, h: 150, items: [
              ['t', 12, 28, '○', 'big'],
              ['p', [[40, 8], [236, 8], [250, 17], [236, 26], [40, 26]], 'a'],
              ['p', [[40, 34], [186, 34], [200, 43], [186, 52], [40, 52]], 'b'],
              ['l', 40, 0, 40, 60, 'hot'],
              ['t', 12, 108, '×', 'big'],
              ['p', [[40, 88], [236, 88], [250, 97], [236, 106], [40, 106]], 'a'],
              ['p', [[110, 114], [256, 114], [270, 123], [256, 132], [110, 132]], 'b'],
              ['t', 150, 142, 'はしが　ずれて　いる', 'small'],
            ] },
            body: 'ながさを　くらべる　ときは、かならず　かたほうの　はしを　そろえる。\nずれて　いると　どちらが　ながいか　わからない。',
            point: 'はしを　そろえるのが　きほん。',
          },
          {
            heading: 'いくつぶんで　くらべる',
            visual: { type: 'blocks', rows: 1, cols: 7, filled: 7, label: 'けしゴム　7こぶん' },
            body: 'うごかせない　ものは、おなじ　ものが　いくつぶんかで　くらべられる。\nえんぴつ　なんぼんぶん、ますめ　いくつぶん　という　かんがえかた。',
            point: 'おなじ　ものを　つかって　くらべる。',
          },
          {
            heading: 'かさは　コップで　くらべる',
            visual: { type: 'kasa', rows: [
              ['あか', { v: 'cup', n: 5 }],
              ['あお', { v: 'cup', n: 3 }],
            ] },
            body: 'あかい　すいとうの　水は　コップ　5はいぶん。\nあおい　すいとうの　水は　コップ　3ばいぶん。\nあかの　ほうが　2はいぶん　おおいね。',
            point: 'おなじ　おおきさの　コップで　くらべる。',
          },
          {
            heading: 'かさ・ひろさも　おなじ',
            visual: { type: 'table', head: ['くらべる　もの', 'くらべかた'], rows: [
              ['ながさ', 'はしを　そろえる／いくつぶん'],
              ['かさ', 'おなじ　コップ　なんばいぶん'],
              ['ひろさ', 'かさねる／ますめ　いくつぶん'],
            ] },
            body: 'どれも「おなじ　ものが　いくつぶんか」で　くらべられる。\n2ねんせいで　ならう　cm や　L の　もとに　なる　かんがえかただよ。',
            point: '「いくつぶん」が　たんいの　もと。',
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
            visual: { type: 'cards', items: [
              { label: 'きって', sub: 'きっ・て', kind: 'key' },
              { label: 'らっぱ', sub: 'らっ・ぱ', kind: 'key' },
            ] },
            body: 'ちいさい「っ」は、おとを　いちど　とめる　しるし。\nますめの　みぎうえに　ちいさく　かくよ。',
            point: '「っ」は　ちいさく、みぎうえに　かく。',
          },
          {
            heading: 'ちいさい「ゃ・ゅ・ょ」',
            visual: { type: 'cards', items: [
              { label: 'きゃ' }, { label: 'しゅ' }, { label: 'ちょ' },
            ] },
            body: 'ちいさい「ゃ・ゅ・ょ」は、まえの　じと　あわせて　ひとつの　おとに　なる。\n「きや」では　なく「きゃ」と　よむよ。',
            point: 'まえの　じと　セットで　1つの　おと。',
          },
          {
            heading: 'のばす　おん',
            visual: { type: 'table', head: ['ひらがな', 'かたかな'], rows: [
              ['おかあさん', '—'],
              ['おにいさん', '—'],
              ['ケーキ', 'ー（ぼう）で　のばす'],
            ] },
            body: 'ひらがなでは「あ・い・う」を　たして　のばす。\nかたかなでは「ー」という　ぼうを　つかうのが　やくそく。',
            point: 'かたかなの　のばす　おんは「ー」。',
          },
          {
            heading: '「は・へ・を」の　つかいかた',
            visual: { type: 'table', head: ['かく', 'よむ', 'つかいかた'], rows: [
              ['は', 'わ', 'わたしは'],
              ['へ', 'え', 'がっこうへ'],
              ['を', 'お', 'ほんを　よむ'],
            ] },
            body: 'かきかたと　よみかたが　ちがう　じが　ある。\nことばと　ことばを　つなぐ　ときに　つかうよ。',
            point: 'つなぐ　ときは　は・へ・を。',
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
            heading: 'おなじ　なかまで　あつめる',
            visual: { type: 'table', head: ['なかま', 'ことば'], rows: [
              ['どうぶつ', 'いぬ・ねこ・うさぎ'],
              ['くだもの', 'りんご・みかん・ぶどう'],
              ['のりもの', 'でんしゃ・バス・ひこうき'],
            ] },
            body: 'ことばは　なかまに　わけられる。\nおなじ　なかまで　あつめると、あたらしい　ことばも　おぼえやすく　なるよ。',
            point: 'なかまで　おぼえると　ふえやすい。',
          },
          {
            heading: 'うごきを　あらわす　ことば',
            visual: { type: 'cards', items: [
              { label: 'はしる', kind: 'jutsugo' },
              { label: 'たべる', kind: 'jutsugo' },
              { label: 'よむ', kind: 'jutsugo' },
            ] },
            body: '「なにを　する」を　あらわす　ことばの　なかま。\n2ねんせいで　ならう「じゅつご」に　つながるよ。',
            point: 'うごきの　ことばは　ぶんの　おわりに　くる。',
          },
          {
            heading: 'ようすを　あらわす　ことば',
            visual: { type: 'cards', items: [
              { label: 'おおきい', kind: 'shushoku' },
              { label: 'あかい', kind: 'shushoku' },
              { label: 'たのしい', kind: 'shushoku' },
            ] },
            body: '「どんな」を　あらわす　ことばの　なかま。\nこれを　つかうと、ぶんが　くわしく　なる。',
            point: 'ようすの　ことばで　ぶんが　くわしく　なる。',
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
            visual: { type: 'dots', rows: [[{ n: 2, per: 2, label: '2' }, '＋', { n: 2, per: 2, kind: 'b', label: '2' }, '＝', { n: 4, per: 2, kind: 'g', label: '4' }]] },
            body: '2こに　2こ　たすと　4こ。\nこの　4が、つぎの　もんだいの　はじめの　かずに　なるよ。',
            point: 'まえの　こたえを　おぼえて　おこう。',
          },
          {
            heading: 'こたえに　また　2を　たす',
            visual: { type: 'dots', rows: [[{ n: 4, per: 2, kind: 'g', label: '4' }, '＋', { n: 2, per: 2, kind: 'b', label: '2' }, '＝', { n: 6, per: 2, label: '6' }]] },
            body: 'さっきの　こたえの　4に、また　2を　たすと　6。\n2、4、6、8、10と　ふえて　いくよ。',
            point: 'おなじ　かずだけ　ふえて　いく。',
          },
          {
            heading: '5ずつ　ふやす',
            visual: { type: 'dots', rows: [[{ n: 5, label: '5' }, { n: 10, label: '10' }, { n: 15, label: '15' }]] },
            body: '5、10、15、20。\n5ずつだと、5と　0が　かわりばんこに　でて　くるね。',
            point: 'こえに　だして　かぞえると　おぼえやすい。',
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
            visual: { type: 'dots', rows: [[{ n: 6, per: 3, label: '6' }, '＋', { n: 6, per: 3, kind: 'b', label: '6' }, '＝', { n: 12, per: 3, kind: 'g', label: '12' }]] },
            body: '6こに　6こ　たすと　12こ。\nつぎは　12に　6を　たすよ。',
            point: 'まえの　こたえに、おなじ　かずを　たす。',
          },
          {
            heading: 'きりの　よい　かずを　つくる',
            visual: { type: 'tape', rows: [
              { label: '18＋6', segs: [{ w: 18, label: '18' }, { w: 2, label: '2', kind: 'b' }, { w: 4, label: '4', kind: 'g' }] },
              { label: '20＋4', segs: [{ w: 20, label: '20' }, { w: 4, label: '4', kind: 'g' }] },
            ] },
            body: '18に　6を　たす　とき。\n6を　2と　4に　わけて、18に　2を　たすと　20。\nのこりの　4を　たして　24。',
            point: 'さきに　20や　30を　つくると　かんたん。',
          },
          {
            heading: '9ずつは　10を　つかう',
            visual: { type: 'numberline', min: 9, max: 19, step: 1, marks: [{ at: 9, label: '9', kind: 'key' }, { at: 18, label: '18', kind: 'key' }, { at: 19, label: '19' }] },
            body: '9を　たす　ときは、10を　たしてから　1を　ひいても　いいよ。\n9に　10を　たして　19。1を　ひいて　18。',
            point: '9は「10より　1　ちいさい」。',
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
            heading: 'かずに　しるしを　つける',
            visual: { type: 'sentence', words: [
              { text: 'あめを　' }, { text: '5こ', kind: 'key' }, { text: '　もっています。　' },
              { text: '3こ', kind: 'key' }, { text: '　もらいました。　ぜんぶで　なんこ？' },
            ] },
            body: 'まず、かずを　さがそう。\nこの　おはなしには　5こと　3こが　でて　くるね。',
            point: 'かずを　2つ　みつける。',
          },
          {
            heading: 'ふえる　ことばを　さがす',
            visual: { type: 'cards', items: [
              { label: 'もらいました', kind: 'shugo' }, { label: 'ふえました', kind: 'shugo' },
              { label: 'ぜんぶで', kind: 'shugo' }, { label: 'あわせて', kind: 'shugo' },
            ] },
            body: 'この　ことばが　あったら、かずは　ふえるよ。\nふえる　ときは　たしざん。',
            point: '「もらう」「あわせて」は　たしざん。',
          },
          {
            heading: 'しきに　する',
            visual: { type: 'dots', rows: [[{ n: 5, label: '5こ' }, '＋', { n: 3, kind: 'b', label: '3こ' }, '＝', { n: 8, kind: 'g', label: '8こ' }]] },
            body: '5こに　3こ　ふえたから、5 ＋ 3 ＝ 8。\nこたえは　8こ。',
            point: 'さいごに「なんこ？」に　こたえる。',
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
            heading: 'かずに　しるしを　つける',
            visual: { type: 'sentence', words: [
              { text: 'あめを　' }, { text: '8こ', kind: 'key' }, { text: '　もっています。　' },
              { text: '3こ', kind: 'key' }, { text: '　たべました。　のこりは　なんこ？' },
            ] },
            body: 'まず、かずを　さがそう。\nこの　おはなしには　8こと　3こが　でて　くるね。',
            point: 'かずを　2つ　みつける。',
          },
          {
            heading: 'へる　ことばを　さがす',
            visual: { type: 'cards', items: [
              { label: 'たべました', kind: 'jutsugo' }, { label: 'あげました', kind: 'jutsugo' },
              { label: 'つかいました', kind: 'jutsugo' }, { label: 'のこりは', kind: 'jutsugo' },
            ] },
            body: 'この　ことばが　あったら、かずは　へるよ。\nへる　ときは　ひきざん。',
            point: '「あげる」「のこりは」は　ひきざん。',
          },
          {
            heading: 'しきに　する',
            visual: { type: 'dots', rows: [[{ n: 8, cross: 3, label: '8こから　3こ　へる' }, '＝', { n: 5, kind: 'g', label: '5こ' }]] },
            body: '8こから　3こ　へったから、8 － 3 ＝ 5。\nこたえは　5こ。',
            point: 'おおい　かずから　ひく。',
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
            visual: { type: 'clock', items: [{ h: 3, m: 0, label: '3じ' }, { h: 8, m: 0, label: '8じ' }] },
            body: 'ながい　はりが　12の　とき、「ちょうど　なんじ」。\nみじかい　はりが　さす　かずを　よもう。',
            point: 'みじかい　はりが「なんじ」。',
          },
          {
            heading: 'なんじはん',
            visual: { type: 'clock', items: [{ h: 3, m: 30, label: '3じはん' }] },
            body: 'ながい　はりが　6の　とき、「はん」。\nみじかい　はりは　3と　4の　あいだに　いるね。',
            point: 'ながい　はりが　6なら「はん」。',
          },
          {
            heading: 'あいだの　ときは　すすむ　まえの　かず',
            visual: { type: 'clock', items: [{ h: 9, m: 30, label: '9じはん' }] },
            body: 'みじかい　はりが　9と　10の　あいだ。\nまだ　10じに　なって　いないから、9じはん。',
            point: 'とおりすぎた　かずを　よむ。',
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
            heading: '30ぷんは　はんぶん　まわる',
            visual: { type: 'clock', items: [{ h: 3, m: 0, label: '3じ' }, '→', { h: 3, m: 30, from: 0, label: '3じはん' }] },
            body: 'ながい　はりが　はんぶん　まわると　30ぷん。\n3じの　30ぷんごは　3じはん。',
            point: '30ぷん　たつと、12から　6へ。',
          },
          {
            heading: '「はん」の　30ぷんご',
            visual: { type: 'clock', items: [{ h: 3, m: 30, label: '3じはん' }, '→', { h: 4, m: 0, label: '4じ' }] },
            body: '3じはんから　30ぷん　たつと、ながい　はりは　12に　もどる。\nつぎの　4じに　なるよ。',
            point: '「はん」の　30ぷんごは、つぎの　「なんじ」。',
          },
          {
            heading: '1じかんは　ひとまわり',
            visual: { type: 'clock', items: [{ h: 3, m: 0, label: '3じ' }, '→', { h: 4, m: 0, label: '4じ' }] },
            body: 'ながい　はりが　ぐるっと　ひとまわりすると　1じかん。\nみじかい　はりが　1つ　すすむよ。',
            point: '1じかん ＝ 60ぷん。',
          },
          {
            heading: '1じかん30ぷんご',
            visual: { type: 'clock', items: [{ h: 3, m: 0, label: '3じ' }, '→', { h: 4, m: 0, label: '4じ' }, '→', { h: 4, m: 30, label: '4じはん' }] },
            body: 'さきに　1じかん　すすめて　4じ。\nそこから　30ぷん　すすめて　4じはん。',
            point: '1じかんと　30ぷんに　わけて　すすめる。',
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
            visual: { type: 'clock', items: [{ h: 2, m: 5, from: 0, label: '2じ5ふん' }, { h: 2, m: 10, from: 0, label: '2じ10ぷん' }] },
            body: 'ながい　はりは、すうじ　1つ　すすむと　5ふん。\n1の　ところは　5ふん、2の　ところは　10ぷん。',
            point: '5、10、15と　5とびで　かぞえる。',
          },
          {
            heading: 'かぞえて　みよう',
            visual: { type: 'clock', items: [{ h: 2, m: 20, from: 0, label: '2じ20ぷん' }] },
            body: 'ながい　はりが　4の　ところ。\n5、10、15、20。だから　20ぷん。',
            point: '12から　じゅんばんに　5とび。',
          },
          {
            heading: '6から　かぞえると　はやい',
            visual: { type: 'clock', items: [{ h: 2, m: 40, from: 30, label: '2じ40ぷん' }] },
            body: '6の　ところは　30ぷん。\nそこから　35、40。8の　ところは　40ぷん。',
            point: '3は　15ふん、6は　30ぷん、9は　45ふん。',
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
            visual: { type: 'cards', items: [
              { label: '1円' }, { label: '5円' }, { label: '10円', kind: 'shushoku' },
              { label: '50円', kind: 'shushoku' }, { label: '100円', kind: 'shugo' }, { label: '500円', kind: 'shugo' },
            ] },
            body: 'おかねの　たまは　6しゅるい。\nかいて　ある　かずが、その　おかねの　おおきさだよ。',
            point: '1、5、10、50、100、500。',
          },
          {
            heading: 'おおきい　おかねから　つかう',
            visual: { type: 'cards', items: [
              { label: '100円', kind: 'shugo' }, { label: '10円', kind: 'shushoku' }, { label: '10円', kind: 'shushoku' },
              { label: '1円' }, { label: '1円' }, { label: '1円' },
            ] },
            body: '123円を　つくる　とき。\n100円を　1まい、10円を　2まい、1円を　3まい。',
            point: 'ひゃく、じゅう、いちの　じゅんに　えらぶ。',
          },
          {
            heading: '5と　50を　つかうと　はやい',
            visual: { type: 'cards', items: [
              { label: '50円', kind: 'shushoku' }, { label: '10円', kind: 'shushoku' }, { label: '5円' }, { label: '1円' }, { label: '1円' },
            ] },
            body: '67円を　つくる　とき。\n60円は　50円と　10円。7円は　5円と　1円が　2まい。',
            point: '6から　9は、5を　さきに　つかう。',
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
            heading: 'なにを　きかれて　いるかな',
            visual: { type: 'table', head: ['きく　ことば', 'さがす　もの'], rows: [
              ['だれが', 'ひとの　なまえ'], ['いつ', 'とき・きせつ'], ['どこで', 'ばしょ'], ['なにを', 'もの・こと'],
            ] },
            body: 'さきに　もんだいを　よんで、なにを　さがすか　きめよう。',
            point: 'もんだいを　よんでから　おはなしを　よむ。',
          },
          {
            heading: 'おなじ　ことばを　さがす',
            visual: { type: 'sentence', words: [
              { text: 'きのう、' }, { text: 'ゆいさんは', kind: 'shugo' }, { text: '　こうえんで　' }, { text: 'どんぐりを', kind: 'key' }, { text: '　ひろいました。' },
            ] },
            body: '「ゆいさんは　なにを　ひろいましたか。」\n「ひろいました」の　すぐ　まえを　みると、「どんぐり」と　あるね。',
            point: 'もんだいと　おなじ　ことばの　ちかくを　よむ。',
          },
          {
            heading: 'かぎ「　」を　みる',
            visual: { type: 'sentence', words: [
              { text: 'ゆいさんは　' }, { text: '「たのしいね。」', kind: 'key' }, { text: '　と　いいました。' },
            ] },
            body: '「なんと　いいましたか」と　きかれたら、かぎの　なかを　みよう。',
            point: 'はなした　ことばは「　」の　なか。',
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
            visual: { type: 'cards', items: [
              { label: 'にっこり　わらう', sub: 'うれしい', kind: 'key' }, { label: 'なきそう', sub: 'かなしい', kind: 'shugo' }, { label: 'どきどきする', sub: 'きんちょう', kind: 'jutsugo' },
            ] },
            body: '「うれしい」と　かいて　いなくても、かおや　からだの　ようすで　わかるよ。',
            point: 'ようすを　みると　きもちが　わかる。',
          },
          {
            heading: '「から」は　わけの　しるし',
            visual: { type: 'sentence', words: [
              { text: 'そらくんは　わらいました。　' }, { text: 'いちばんに　なれた', kind: 'key' }, { text: 'からです。', kind: 'jutsugo' },
            ] },
            body: '「なぜですか」と　きかれたら、「から」や「ので」を　さがそう。\nその　まえに　わけが　かいて　あるよ。',
            point: '「なぜ」には「から」を　さがす。',
          },
          {
            heading: 'さいごの　ぶんを　よむ',
            visual: { type: 'text', text: 'はじめ → なか → おわり', sub: 'おわりで　きもちが　かわる　ことが　おおい' },
            body: '「さいごに　どんな　きもちに　なりましたか」は、おわりの　ぶんを　もう　いちど　よもう。',
            point: '「さいごに」は　おわりの　ぶん。',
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
