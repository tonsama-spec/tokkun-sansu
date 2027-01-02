// ============================================================
// まなびのもり：2ねんせいの 題材データ
// データの かたちは js/learn-data-g1.js の あたまの せつめいを 見ること。
// ============================================================
const LEARN_DATA_G2 = [
  {
    key: 'shugoJutsugo',
    name: 'しゅごと　じゅつご',
    sub: '「だれが」「どうする」を　見つける',
    icon: '📘',
    sprite: 'book',
    topics: [
      // ---------- しゅご ----------
      {
        key: 'shugo',
        main: 'しゅご',
        sub: 'だれが・なにが',
        steps: [
          {
            heading: 'しゅご',
            say: 'だれが　走る？',
            visual: { type: 'sentence', words: [{ text: 'ぼくが', kind: 'shugo' }, { text: '　走る。' }] },
            taps: [
              ['*ぼくが*', '0'],
              ['これが　*しゅご*'],
            ],
          },
          {
            heading: 'ものも　しゅご',
            say: 'なにが　さく？',
            visual: { type: 'sentence', words: [{ text: '花が', kind: 'shugo' }, { text: '　さく。' }] },
            taps: [
              ['*花が*', '0'],
              ['人で　なくても　*しゅご*'],
            ],
          },
          {
            heading: '「は」「も」も　しゅご',
            visual: { type: 'cards', items: [{ label: 'わたしが', kind: 'shugo' }, { label: 'わたしは', kind: 'shugo' }, { label: 'わたしも', kind: 'shugo' }] },
            taps: [
              ['わたし*が*', '0'],
              ['わたし*は*', '1'],
              ['わたし*も*', '2'],
              ['ぜんぶ　*しゅご*'],
            ],
          },
          {
            heading: 'しゅごは　どれ？',
            say: 'だれが　ころんだ？',
            visual: { type: 'sentence', words: [{ text: 'きのう', kind: 'dim' }, { text: '　' }, { text: '弟が', kind: 'shugo' }, { text: '　ころんだ。' }] },
            taps: [
              ['「きのう」は　*ちがう*', '0'],
              ['*弟が*　しゅご', '1'],
            ],
          },
        ],
        quiz: [
          {
            q: 'しゅごは　どれ？',
            visual: { type: 'text', text: 'ねこが　ねて　いる。' },
            choices: ['ねこが', 'ねて　いる'],
            answer: 0,
            explain: '「だれが　ねて　いるの？」→「ねこが」。だから　しゅごは「ねこが」。',
          },
          {
            q: 'しゅごは　どれ？',
            visual: { type: 'text', text: '赤い　風船が　とんだ。' },
            choices: ['赤い', '風船が', 'とんだ'],
            answer: 1,
            explain: '「なにが　とんだの？」→「風船が」。「赤い」は　風船の　ようすを　くわしく　して　いる　ことば。',
          },
          {
            q: 'しゅごは　どれ？',
            visual: { type: 'text', text: '兄も　プールへ　行った。' },
            choices: ['兄も', 'プールへ', '行った'],
            answer: 0,
            explain: '「が」でなく「も」が　ついて　いても、「だれが　行ったの？」に　こたえて　いるので　しゅご。',
          },
          {
            q: 'しゅごは　どれ？',
            visual: { type: 'text', text: 'きょう　姉が　わらった。' },
            choices: ['きょう', '姉が', 'わらった'],
            answer: 1,
            explain: '「きょう」は　いつかを　あらわす　ことば。「だれが　わらったの？」→「姉が」。',
          },
        ],
      },

      // ---------- じゅつご ----------
      {
        key: 'jutsugo',
        main: 'じゅつご',
        sub: 'どうする・どんなだ',
        steps: [
          {
            heading: 'じゅつご',
            say: '犬が　どうする？',
            visual: { type: 'sentence', words: [{ text: '犬が　' }, { text: '走る。', kind: 'jutsugo' }] },
            taps: [
              ['*走る*', '0'],
              ['これが　*じゅつご*'],
            ],
          },
          {
            heading: '「どんなだ」も　じゅつご',
            say: '空が　どんなだ？',
            visual: { type: 'sentence', words: [{ text: '空が　' }, { text: '青い。', kind: 'jutsugo' }] },
            taps: [
              ['*青い*　じゅつご', '0'],
            ],
          },
          {
            heading: '「なんだ」も　じゅつご',
            say: '父は　なんだ？',
            visual: { type: 'sentence', words: [{ text: '父は　' }, { text: '先生だ。', kind: 'jutsugo' }] },
            taps: [
              ['*先生だ*　じゅつご', '0'],
            ],
          },
          {
            heading: 'じゅつごは　3しゅるい',
            visual: { type: 'cards', items: [{ label: '走る。', sub: 'どうする', kind: 'jutsugo' }, { label: '青い。', sub: 'どんなだ', kind: 'jutsugo' }, { label: '先生だ。', sub: 'なんだ', kind: 'jutsugo' }] },
            taps: [
              ['*どうする*', '0'],
              ['*どんなだ*', '1'],
              ['*なんだ*', '2'],
              ['文の　*おわり*に　ある'],
            ],
          },
        ],
        quiz: [
          {
            q: 'じゅつごは　どれ？',
            visual: { type: 'text', text: '花が　さく。' },
            choices: ['花が', 'さく'],
            answer: 1,
            explain: '「花が　どうする？」→「さく」。',
          },
          {
            q: 'じゅつごは　どれ？',
            visual: { type: 'text', text: '教室が　しずかだ。' },
            choices: ['教室が', 'しずかだ'],
            answer: 1,
            explain: '「教室が　どんなだ？」→「しずかだ」。ようすを　あらわす　ことばも　じゅつご。',
          },
          {
            q: 'じゅつごは　どれ？',
            visual: { type: 'text', text: 'あれは　わたしの　かさだ。' },
            choices: ['あれは', 'わたしの', 'かさだ'],
            answer: 2,
            explain: '「あれは　なんだ？」→「かさだ」。',
          },
          {
            q: 'じゅつごは　ふつう　文の　どこに　ある？',
            choices: ['はじめ', 'まんなか', 'おわり'],
            answer: 2,
            explain: '日本語の　文は　じゅつごが　さいごに　くる　ことが　多い。',
          },
        ],
      },

      // ---------- ペアで さがす ----------
      {
        key: 'pair',
        main: 'ペアで　さがす',
        sub: '2つは　セット',
        steps: [
          {
            heading: 'さがす　じゅんばん',
            say: 'さいごから　見よう',
            visual: { type: 'sentence', words: [{ text: '公園で　' }, { text: '男の子が', kind: 'shugo' }, { text: '　' }, { text: 'あそぶ。', kind: 'jutsugo' }] },
            taps: [
              ['①　文の　おわり　→　*じゅつご*', '1'],
              ['②　だれが　あそぶ？　→　*しゅご*', '0'],
            ],
          },
          {
            heading: 'はなれて　いても　ペア',
            visual: { type: 'sentence', words: [{ text: '妹が', kind: 'shugo' }, { text: '　大きな　こえで　' }, { text: 'わらった。', kind: 'jutsugo' }] },
            taps: [
              ['じゅつごは　*わらった*', '1'],
              ['しゅごは　*妹が*', '0'],
            ],
          },
          {
            heading: 'しゅごが　ない　文',
            visual: { type: 'sentence', words: [{ text: '「ありがとう。」と　' }, { text: '言った。', kind: 'jutsugo' }] },
            taps: [
              ['じゅつごは　*言った*', '0'],
              ['しゅごは　*かくれて　いる*'],
              ['だれかを　考えよう'],
            ],
          },
          {
            heading: 'まとめ',
            visual: { type: 'cards', items: [{ label: 'だれが・なにが', sub: 'しゅご', kind: 'shugo' }, { label: 'どうする・どんなだ・なんだ', sub: 'じゅつご', kind: 'jutsugo' }] },
            taps: [
              ['だれが・なにが　→　*しゅご*', '0'],
              ['どうする　→　*じゅつご*', '1'],
            ],
          },
        ],
        quiz: [
          {
            q: 'しゅごは　どれ？',
            visual: { type: 'text', text: '白い　犬が　元気に　走る。' },
            choices: ['白い', '犬が', '元気に', '走る'],
            answer: 1,
            explain: '「なにが　走るの？」→「犬が」。',
          },
          {
            q: 'じゅつごは　どれ？',
            visual: { type: 'text', text: '白い　犬が　元気に　走る。' },
            choices: ['白い', '犬が', '元気に', '走る'],
            answer: 3,
            explain: '「犬が　どうする？」→「走る」。文の　さいごに　あるね。',
          },
          {
            q: 'しゅごは　どれ？',
            visual: { type: 'text', text: 'きのう　父が　車を　あらった。' },
            choices: ['きのう', '父が', '車を', 'あらった'],
            answer: 1,
            explain: '「だれが　あらったの？」→「父が」。「きのう」は　いつか、「車を」は　なにを　あらわす　ことば。',
          },
          {
            q: 'しゅごと　じゅつごは　いつも　となり同士？',
            choices: ['いつも　となり', 'はなれる　ことも　ある'],
            answer: 1,
            explain: 'あいだに　ほかの　ことばが　入る　ことが　あるので、となりとは　かぎらない。',
          },
        ],
      },
    ],
  },

  // ============ さんすう ============
  {
    key: 'tanni2',
    name: 'ながさと　かさ',
    sub: 'cm・mm・L・dL・mL',
    icon: '📏',
    sprite: 'ruler',
    topics: [
      {
        key: 'nagasa',
        main: 'ながさ',
        sub: 'cm と mm',
        steps: [
          {
            heading: 'cm（センチメートル）',
            say: '長さを　はかる　たんい',
            visual: { type: 'ruler', cm: 10, bars: [{ from: 0, to: 0, label: '' }] },
            taps: [
              ['ここまでが　*1cm*', { type: 'ruler', cm: 10, bars: [{ from: 0, to: 1, label: '1cm' }] }],
              ['*4cm*', { type: 'ruler', cm: 10, bars: [{ from: 0, to: 4, label: '4cm' }] }],
            ],
          },
          {
            heading: 'mm（ミリメートル）',
            visual: { type: 'ruler', cm: 1, bars: [{ from: 0, to: 0, label: '' }] },
            taps: [
              ['小さい　目もりが　*1mm*', { type: 'ruler', cm: 1, bars: [{ from: 0, to: 0.1, label: '1mm', kind: 'b' }] }],
              ['10こで　*1cm*', { type: 'ruler', cm: 1, bars: [{ from: 0, to: 1, label: '10mm', kind: 'b' }] }],
              ['1cm　＝　*10mm*'],
            ],
          },
          {
            heading: 'mmに　なおす',
            visual: { type: 'ruler', cm: 6, bars: [{ from: 0, to: 0, label: '' }] },
            taps: [
              ['5cm　＝　*50mm*', { type: 'ruler', cm: 6, bars: [{ from: 0, to: 5, label: '5cm' }] }],
              ['あと　2mmで　*52mm*', { type: 'ruler', cm: 6, bars: [{ from: 0, to: 5.2, label: '5cm 2mm' }] }],
            ],
          },
          {
            heading: '長さの　たし算',
            say: '4cm 5mm ＋ 3cm',
            visual: { type: 'ruler', cm: 8, bars: [{ from: 0, to: 4.5, label: '4cm 5mm' }, { from: 4.5, to: 4.5, label: '', kind: 'b' }] },
            taps: [
              ['3cmを　たす', { type: 'ruler', cm: 8, bars: [{ from: 0, to: 4.5, label: '4cm 5mm' }, { from: 4.5, to: 7.5, label: '3cm', kind: 'b' }] }],
              ['*7cm* 5mm'],
              ['cmは　cmと　たす'],
            ],
          },
        ],
        quiz: [
          {
            q: '1cmは　何mm？',
            visual: { type: 'ruler', cm: 1 },
            choices: ['5mm', '10mm', '100mm'],
            answer: 1,
            explain: '1cm ＝ 10mm。',
          },
          {
            q: '7cmは　何mm？',
            visual: { type: 'ruler', cm: 8, bars: [{ from: 0, to: 7, label: '7cm' }] },
            choices: ['17mm', '70mm', '700mm'],
            answer: 1,
            explain: '7 × 10 ＝ 70mm。',
          },
        ],
      },
      {
        key: 'kasa',
        main: 'かさ',
        sub: 'L と dL',
        steps: [
          {
            heading: 'LとdL',
            say: '水の　かさの　たんい',
            visual: { type: 'kasa', rows: [[{ v: 'L', label: '1L' }, { v: 'dL', label: '1dL' }]] },
            taps: [
              ['*1L*　リットル', '0'],
              ['*1dL*　デシリットル', '1'],
              ['*L*の　ほうが　大きい'],
            ],
          },
          {
            heading: '水を　入れて　みよう',
            say: 'ボタンを　おして　みよう',
            visual: { type: 'pour', unit: 'dL' },
            taps: [
              ['1めもりで　*1dL*'],
            ],
          },
          {
            heading: '1L　＝　10dL',
            say: '1dLずつ　入れるよ',
            visual: { type: 'kasa', rows: [[{ v: 'L', fill: 0, size: 130, marks: { 10: '1L' } }]] },
            taps: [
              ['1dLで　*1めもり*', { type: 'kasa', rows: [[{ v: 'L', fill: 1, size: 130, marks: { 10: '1L' } }]] }],
              ['*5dL*', { type: 'kasa', rows: [[{ v: 'L', fill: 5, size: 130, marks: { 10: '1L' } }]] }],
              ['10dLで　*1L*', { type: 'kasa', rows: [[{ v: 'L', fill: 10, size: 130, marks: { 10: '1L' } }]] }],
            ],
          },
          {
            heading: 'めもりを　よむ',
            say: 'どこまで　入るかな',
            visual: { type: 'kasa', rows: [[{ v: 'L', fill: 0, size: 130, marks: { 5: '5dL', 10: '1L' } }]] },
            taps: [
              ['下から　*3つめ*', { type: 'kasa', rows: [[{ v: 'L', fill: 3, size: 130, marks: { 5: '5dL', 10: '1L' } }]] }],
              ['*3dL*'],
            ],
          },
          {
            heading: '4dL　ぴったりに　できる？',
            say: 'ボタンを　おして　みよう',
            visual: { type: 'pour', goal: 400, unit: 'dL' },
            taps: [
              ['*4めもり*の　ところ'],
            ],
          },
          {
            heading: '1L 5dL ＋ 3dL',
            say: 'dLは　dLと　たす',
            visual: { type: 'kasa', rows: [[{ v: 'L', fill: 10, size: 84, label: '1L' }, { v: 'L', fill: 5, size: 84, label: '5dL' }]] },
            taps: [
              ['3dLを　入れると　*8dL*', { type: 'kasa', rows: [[{ v: 'L', fill: 10, size: 84, label: '1L' }, { v: 'L', fill: 8, size: 84, label: '8dL' }]] }],
              ['こたえは　*1L 8dL*'],
            ],
          },
          {
            heading: '7dL ＋ 5dL',
            say: '5dLを　入れるよ',
            visual: { type: 'kasa', rows: [[{ v: 'L', fill: 7, size: 84, label: '7dL' }, { v: 'L', fill: 0, size: 84, label: '0dL' }]] },
            taps: [
              ['3dLで　*いっぱい*', { type: 'kasa', rows: [[{ v: 'L', fill: 10, size: 84, label: '1L' }, { v: 'L', fill: 0, size: 84, label: '0dL' }]] }],
              ['のこりは　*2dL*', { type: 'kasa', rows: [[{ v: 'L', fill: 10, size: 84, label: '1L' }, { v: 'L', fill: 2, size: 84, label: '2dL' }]] }],
              ['こたえは　*1L 2dL*'],
            ],
          },
        ],
        quiz: [
          {
            q: '1Lの　ますに　水が　入って　いるよ。何dL？',
            visual: { type: 'kasa', rows: [[{ v: 'L', fill: 6, size: 120, marks: { 10: '1L' } }]] },
            choices: ['5dL', '6dL', '7dL'],
            answer: 1,
            explain: '下から　6めもりぶん　入って　いるので　6dL。',
          },
          {
            q: 'ぜんぶで　どれだけ？',
            visual: { type: 'kasa', rows: [[{ v: 'L', size: 80 }, { v: 'L', size: 80, fill: 4 }]] },
            choices: ['4dL', '5dL', '1L 4dL'],
            answer: 2,
            explain: 'いっぱいの　ますが　1Lと、4めもりぶんで　4dL。',
          },
          {
            q: '1Lは　何dL？',
            choices: ['10dL', '100dL', '1000dL'],
            answer: 0,
            explain: '1L ＝ 10dL。',
          },
        ],
      },
      {
        key: 'kasaMl',
        main: 'かさ（mL）',
        sub: '小さい　かさ',
        steps: [
          {
            heading: 'もっと　小さい　mL',
            visual: { type: 'kasa', rows: [[{ v: 'L', label: '1L' }, { v: 'dL', label: '1dL' }, { v: 'mL', label: '1mL' }]] },
            taps: [
              ['*1L*', '0'],
              ['*1dL*', '1'],
              ['*1mL*　ミリリットル', '2'],
            ],
          },
          {
            heading: '1dL　＝　100mL',
            visual: { type: 'kasa', rows: [[{ v: 'dL', fill: 0, size: 130, ticks: true, marks: { 10: '1dL' } }]] },
            taps: [
              ['1めもりは　*10mL*', { type: 'kasa', rows: [[{ v: 'dL', fill: 1, size: 130, ticks: true, marks: { 10: '1dL' } }]] }],
              ['10めもりで　*100mL*', { type: 'kasa', rows: [[{ v: 'dL', fill: 10, size: 130, ticks: true, marks: { 10: '1dL' } }]] }],
            ],
          },
          {
            heading: '1L　＝　1000mL',
            visual: { type: 'kasa', rows: [[{ v: 'L', fill: 0, size: 130, ticks: true, marks: { 10: '1L' } }]] },
            taps: [
              ['1めもりは　*100mL*', { type: 'kasa', rows: [[{ v: 'L', fill: 1, size: 130, ticks: true, marks: { 10: '1L' } }]] }],
              ['10めもりで　*1000mL*', { type: 'kasa', rows: [[{ v: 'L', fill: 10, size: 130, ticks: true, marks: { 10: '1L' } }]] }],
            ],
          },
          {
            heading: '300mL　ぴったりに　できる？',
            say: 'ボタンを　おして　みよう',
            visual: { type: 'pour', goal: 300 },
            taps: [
              ['300mLは　*3めもり*'],
            ],
          },
        ],
        quiz: [
          {
            q: '1dLは　何mL？',
            choices: ['10mL', '100mL', '1000mL'],
            answer: 1,
            explain: '1dL ＝ 100mL。',
          },
          {
            q: '1Lは　何mL？',
            choices: ['100mL', '1000mL', '10mL'],
            answer: 1,
            explain: '1L ＝ 1000mL。',
          },
          {
            q: '1Lの　ますに　水が　入って　いるよ。何mL？',
            visual: { type: 'kasa', rows: [[{ v: 'L', fill: 6, size: 120, marks: { 10: '1000mL' } }]] },
            choices: ['6mL', '60mL', '600mL'],
            answer: 2,
            explain: '1めもりは　100mL。6めもりぶんで　600mL。',
          },
        ],
      },
    ],
  },

  {
    key: 'sankakuShikaku2',
    name: '三角形と　四角形',
    sub: 'ちょう点・へん・直角',
    icon: '📐',
    sprite: 'triangle_ruler',
    topics: [
      {
        key: 'basic',
        main: 'かたちの　きまり',
        sub: 'へんと　ちょう点',
        // taps … 図だけを 出して、1タップで 1つずつ 光らせる（書きかたは lesson-figures.js の【タップで すすむ】）
        steps: [
          {
            heading: '三角形',
            visual: { type: 'geo', w: 200, h: 150, items: [['p', [[100, 18], [182, 132], [18, 132]], 'a']] },
            taps: [
              [['これは　*へん*', 'へんが　2本', '三角形の　へんは　*3本*'], 's0', '本'],
              [['これは　*ちょう点*', 'ちょう点が　2つ', '三角形の　ちょう点は　*3つ*'], 'c0', 'つ'],
            ],
          },
          {
            heading: '四角形',
            visual: { type: 'geo', w: 200, h: 150, items: [['p', [[38, 26], [158, 16], [184, 132], [18, 122]], 'g']] },
            taps: [
              ['四角形の　へんは　*4本*', 's0', '本'],
              ['四角形の　ちょう点は　*4つ*', 'c0', 'つ'],
            ],
          },
          {
            heading: '三角形は　どれ？',
            visual: { type: 'geo', w: 320, h: 110, items: [
              ['p', [[55, 20], [96, 88], [14, 88]], 'a'],
              ['l', 160, 20, 122, 88, 'bold'],
              ['l', 122, 88, 198, 88, 'bold'],
              ['l', 198, 88, 173, 43, 'bold'],
              ['d', 'M262 20Q318 50 304 88H222Z', 'none'],
            ] },
            taps: [
              ['とじて　いる　→　*三角形*', 's0'],
              ['*すきま*が　ある　→　ちがう', [['l', 160, 20, 173, 43]]],
              ['*まるい　線*が　ある　→　ちがう', [['d', 'M262 20Q318 50 304 88']]],
            ],
          },
          {
            heading: '直角',
            visual: { type: 'geo', w: 200, h: 140, items: [['p', [[40, 120], [40, 20], [175, 120]], 'b']] },
            taps: [
              ['この　かどが　*直角*', [['r', 40, 120, 0]]],
              ['*きっちり*　かくばった　かど', 's0.0+s0.2'],
            ],
          },
          {
            heading: '長方形',
            visual: { type: 'geo', w: 200, h: 130, items: [['p', [[20, 22], [180, 22], [180, 108], [20, 108]], 'a']] },
            taps: [
              ['かどが　ぜんぶ　*直角*', [['r', 20, 108, 0], ['r', 180, 108, 90], ['r', 180, 22, 180], ['r', 20, 22, 270]], 'つ'],
              ['むかいあう　へんは　*おなじ　長さ*', 's0.0+s0.2 s0.1+s0.3'],
            ],
          },
          {
            heading: '正方形',
            visual: { type: 'geo', w: 200, h: 140, items: [['p', [[48, 18], [152, 18], [152, 122], [48, 122]], 'g']] },
            taps: [
              ['かどが　ぜんぶ　*直角*', [['r', 48, 122, 0], ['r', 152, 122, 90], ['r', 152, 18, 180], ['r', 48, 18, 270]], 'つ'],
              ['へんも　ぜんぶ　*おなじ　長さ*', 's0', '本'],
            ],
          },
          {
            heading: '直角三角形',
            visual: { type: 'geo', w: 200, h: 140, items: [['p', [[40, 20], [40, 120], [175, 120]], 'b']] },
            taps: [['*直角*が　1つ　ある　三角形', [['r', 40, 120, 0]]]],
          },
        ],
        quiz: [
          {
            q: '四角形の　へんは　何本？',
            visual: { type: 'geo', glow: [['へん', 's0', '本'], ['ちょう点', 'c0', 'つ']], w: 140, h: 90, items: [['p', [[25, 15], [105, 8], [125, 78], [12, 72]], 'g']] },
            choices: ['3本', '4本', '5本'],
            answer: 1,
            explain: '四角形は　へんが　4本、ちょう点が　4つ。',
          },
          {
            q: 'かどが　ぜんぶ　直角で、へんも　ぜんぶ　おなじ　長さの　かたちは？',
            visual: { type: 'geo', glow: [['直角', 'i1 i2 i3 i4', 'つ'], ['おなじ　長さの　へん', 's0', '本']], w: 120, h: 90, items: [
              ['p', [[30, 12], [94, 12], [94, 76], [30, 76]], 'g'],
              ['r', 30, 76, 0],
              ['r', 94, 76, 90],
              ['r', 94, 12, 180],
              ['r', 30, 12, 270],
            ] },
            choices: ['長方形', '正方形'],
            answer: 1,
            explain: 'へんの　長さも　ぜんぶ　おなじなら　正方形。',
          },
          {
            q: '三角形と　いえないのは　どれ？',
            visual: { type: 'geo', glow: [['ここが　あいて　いる', [['l', 190, 10, 205, 28]]]], w: 260, h: 100, items: [
              ['p', [[60, 10], [104, 72], [14, 72]], 'a'],
              ['l', 190, 10, 150, 72, 'bold'],
              ['l', 150, 72, 235, 72, 'bold'],
              ['l', 235, 72, 205, 28, 'bold'],
            ] },
            choices: ['へんが　3本で　とじて　いる', 'すきまが　あいて　いる'],
            answer: 1,
            explain: 'とじて　いないと　三角形には　ならない。',
          },
        ],
      },
    ],
  },

  {
    key: 'ookiikazu2',
    name: '1000までの　かず',
    sub: '百のくらい',
    icon: '🔢',
    sprite: 'abacus',
    topics: [
      {
        key: 'basic',
        main: 'くらい',
        sub: '百・十・一',
        steps: [
          {
            heading: '100',
            say: '10が　10こで',
            visual: { type: 'tens', rows: [[{ t: 10 }]] },
            taps: [
              ['*100*が　1まい', { type: 'tens', rows: [[{ h: 1 }]] }],
            ],
          },
          {
            heading: '234の　しくみ',
            visual: { type: 'stack', items: [{ type: 'tens', rows: [[{ h: 2, label: '200' }, { t: 3, label: '30' }, { o: 4, label: '4' }]] }, { type: 'text', text: '234', big: true }] },
            taps: [
              ['100が　*2つ*', '0'],
              ['10が　*3つ*', '1'],
              ['ばらが　*4つ*', '2'],
              ['*234*', '3'],
            ],
          },
          {
            heading: '0を　わすれない',
            visual: { type: 'stack', items: [{ type: 'tens', rows: [[{ h: 5, label: '500' }, { o: 6, label: '6' }]] }, { type: 'text', text: '506', big: true }] },
            taps: [
              ['100が　*5つ*', '0'],
              ['10は　ない　→　*0*'],
              ['ばらが　*6つ*', '1'],
              ['56では　なく　*506*', '2'],
            ],
          },
          {
            heading: 'どちらが　大きい？',
            visual: { type: 'tens', rows: [[{ h: 2, t: 9, o: 8, label: '298' }], [{ h: 3, t: 1, o: 2, label: '312' }]] },
            taps: [
              ['*百のくらい*を　くらべる'],
              ['3の　ほうが　大きい'],
              ['*312*が　大きい'],
            ],
          },
        ],
        quiz: [
          {
            q: '100が　3つと　10が　5つと　ばらが　2こ。いくつ？',
            visual: { type: 'tens', rows: [[{ h: 3, t: 5, o: 2 }]] },
            choices: ['352', '325', '3052'],
            answer: 0,
            explain: '百のくらい3、十のくらい5、一のくらい2　で　352。',
          },
          {
            q: '大きいのは　どっち？',
            choices: ['489', '512'],
            answer: 1,
            explain: '百のくらいを　くらべると　5　＞　4。',
            explainVisual: { type: 'tens', rows: [[{ h: 4, t: 8, o: 9, label: '489' }], [{ h: 5, t: 1, o: 2, label: '512　←　大きい' }]] },
          },
        ],
      },
    ],
  },

  {
    key: 'bunsuuHajime2',
    name: '分数の　はじめ',
    sub: '2分の1・4分の1',
    icon: '🍰',
    sprite: 'cake',
    topics: [
      {
        key: 'basic',
        main: 'おなじ　大きさに',
        sub: 'はんぶんこ',
        steps: [
          {
            heading: 'はんぶん',
            say: '1まいの　ピザ',
            visual: { type: 'pie', items: [{ segs: [{ p: 100, kind: 'b' }] }] },
            taps: [
              ['同じ　大きさに　*2つ*に　わける', { type: 'pie', items: [{ n: 0, d: 2 }] }],
              ['1つぶんは　*2分の1*', { type: 'stack', items: [{ type: 'pie', items: [{ n: 1, d: 2 }] }, { type: 'fraction', n: 1, d: 2 }] }],
            ],
          },
          {
            heading: '4つに　わける',
            say: 'はんぶんを　また　はんぶん',
            visual: { type: 'pie', items: [{ n: 0, d: 2 }] },
            taps: [
              ['もう　いちど　わける', { type: 'pie', items: [{ n: 0, d: 4 }] }],
              ['1つぶんは　*4分の1*', { type: 'stack', items: [{ type: 'pie', items: [{ n: 1, d: 4 }] }, { type: 'fraction', n: 1, d: 4 }] }],
            ],
          },
          {
            heading: 'これは　2分の1？',
            visual: { type: 'pie', items: [{ segs: [{ p: 50, kind: 'a' }, { p: 50, kind: 'dim' }] }] },
            taps: [
              ['同じ　大きさ　→　*2分の1*'],
              ['大きさが　ちがう　→　*ちがう*', { type: 'pie', items: [{ segs: [{ p: 28, kind: 'a' }, { p: 72, kind: 'dim' }] }] }],
            ],
          },
        ],
        quiz: [
          {
            q: 'おなじ　大きさに　4つに　わけた　1つぶんは？',
            visual: { type: 'pie', items: [{ n: 1, d: 4 }] },
            choices: ['2分の1', '4分の1'],
            answer: 1,
            explain: '4つに　わけた　1つぶんなので　4分の1。',
          },
          {
            q: '大きいのは　どっち？',
            choices: ['2分の1', '4分の1'],
            answer: 0,
            explain: 'わける　数が　少ない　ほうが　1つぶんは　大きい。',
            visual: { type: 'pie', items: [{ n: 1, d: 2, label: '2分の1' }, { n: 1, d: 4, label: '4分の1' }] },
          },
        ],
      },
    ],
  },

  // ============ こくご ============
  {
    key: 'nakamaKotoba2',
    name: 'なかまの　ことば',
    sub: 'はんたいの　ことば・まとめる　ことば',
    icon: '📗',
    sprite: 'book',
    topics: [
      {
        key: 'hantai',
        main: 'はんたいの　ことば',
        sub: 'たいに　なる　ことば',
        steps: [
          {
            heading: 'はんたいの　ことば',
            say: 'はんたいは　なに？',
            visual: { type: 'cards', items: [{ label: '大きい', kind: 'shugo' }, { label: '小さい', kind: 'jutsugo' }, { label: '明るい', kind: 'shugo' }, { label: '暗い', kind: 'jutsugo' }, { label: 'はじまる', kind: 'shugo' }, { label: 'おわる', kind: 'jutsugo' }] },
            taps: [
              ['大きい　↔　*小さい*', '1'],
              ['明るい　↔　*暗い*', '3'],
              ['はじまる　↔　*おわる*', '5'],
            ],
          },
          {
            heading: '「高い」の　はんたい',
            visual: { type: 'sentence', words: [{ text: '山が　' }, { text: '高い', kind: 'shugo' }] },
            taps: [
              ['高さなら　*低い*', { type: 'sentence', words: [{ text: '山が　' }, { text: '低い', kind: 'jutsugo' }] }],
              ['ねだんなら', { type: 'sentence', words: [{ text: 'ねだんが　' }, { text: '高い', kind: 'shugo' }] }],
              ['*安い*', { type: 'sentence', words: [{ text: 'ねだんが　' }, { text: '安い', kind: 'jutsugo' }] }],
            ],
          },
        ],
        quiz: [
          {
            q: '「明るい」の　はんたいは？',
            choices: ['暗い', '白い'],
            answer: 0,
            explain: 'あかるい　↔　くらい。',
          },
          {
            q: 'ねだんの「高い」の　はんたいは？',
            choices: ['低い', '安い'],
            answer: 1,
            explain: 'ねだんの　話なら「安い」。',
          },
        ],
      },
      {
        key: 'matome',
        main: 'まとめる　ことば',
        sub: '上の　なかま・下の　なかま',
        steps: [
          {
            heading: 'まとめる　ことば',
            visual: { type: 'cards', items: [{ label: 'りんご', kind: 'key' }, { label: 'みかん', kind: 'key' }, { label: 'ぶどう', kind: 'key' }, { label: 'バス', kind: 'shushoku' }, { label: 'ふね', kind: 'shushoku' }, { label: 'でんしゃ', kind: 'shushoku' }] },
            taps: [
              ['りんご・みかん・ぶどう', '0-2'],
              ['まとめて　*くだもの*'],
              ['バス・ふね・でんしゃ', '3-5'],
              ['まとめて　*のりもの*'],
            ],
          },
          {
            heading: '文で　つかう',
            visual: { type: 'sentence', words: [{ text: 'りんごと　みかんと　ぶどう', kind: 'key' }, { text: 'を　買った。' }] },
            taps: [
              ['ながい！', '0'],
              ['*くだもの*で　すっきり', { type: 'sentence', words: [{ text: 'くだもの', kind: 'key' }, { text: 'を　買った。' }] }],
            ],
          },
        ],
        quiz: [
          {
            q: 'バス・でんしゃ・ふねを　まとめて　よぶと？',
            choices: ['のりもの', 'たてもの'],
            answer: 0,
            explain: 'どれも　人を　はこぶ　のりもの。',
          },
          {
            q: '「文ぼうぐ」の　なかまは？',
            choices: ['えんぴつ', 'りんご'],
            answer: 0,
            explain: 'えんぴつ・ノートなどが　文ぼうぐ。',
          },
        ],
      },
    ],
  },

  // ============================================================
  // 読みとり
  // ============================================================
  {
    key: 'yomitori2',
    name: '文しょうの　読みかた',
    sub: 'わけ・「それ」・いちばん　言いたい　こと',
    icon: '📄',
    sprite: 'open_textbook',
    topics: [
      {
        key: 'wake',
        main: 'わけを　さがす',
        sub: 'なぜ・「それ」',
        steps: [
          {
            heading: 'わけを　さがす',
            say: 'なぜ　丸く　なる？',
            visual: { type: 'sentence', words: [{ text: '丸く　なるのは、' }, { text: 'おなかを　かくす', kind: 'key' }, { text: 'ため', kind: 'jutsugo' }, { text: 'です。' }] },
            taps: [
              ['*ため*を　さがす', '1'],
              ['その　前が　*わけ*', '0'],
              ['「から」「ので」も　同じ'],
            ],
          },
          {
            heading: '「そこで」の　前',
            say: 'なぜ　かさを　さした？',
            visual: { type: 'sentence', words: [{ text: '雨が　ふって　きました。', kind: 'key' }, { text: '　' }, { text: 'そこで', kind: 'jutsugo' }, { text: '、かさを　さしました。' }] },
            taps: [
              ['*そこで*を　さがす', '1'],
              ['その　前が　*わけ*', '0'],
            ],
          },
          {
            heading: '「それ」は　なに？',
            visual: { type: 'sentence', words: [{ text: 'つくえに　' }, { text: '赤い　本', kind: 'key' }, { text: 'が　ありました。　わたしは　' }, { text: 'それ', kind: 'shugo' }, { text: 'を　読みました。' }] },
            taps: [
              ['*それ*を　見つける', '1'],
              ['前を　見ると　*赤い　本*', '0'],
              ['入れかえて　たしかめる'],
            ],
          },
        ],
        quiz: [
          { q: '「朝から　ねつが　ありました。そのため、学校を　休みました。」\n休んだのは　なぜ？', choices: ['学校が　とおいから', 'ねつが　あったから', '雨だったから'], answer: 1, explain: '「そのため」の　前に　わけが　ある。' },
          { q: '「公園で　青い　ボールを　見つけました。それを　友だちに　わたしました。」\n「それ」は　何？', choices: ['青い　ボール', '公園', '友だち'], answer: 0, explain: '「青い　ボールを　友だちに　わたしました。」と　入れかえて　読める。' },
        ],
      },
      {
        key: 'matome',
        main: '言いたい　こと',
        sub: 'じゅんばん・まとめ',
        steps: [
          {
            heading: 'じゅんばんの　ことば',
            visual: { type: 'cards', items: [{ label: 'まず', kind: 'shugo' }, { label: 'つぎに', kind: 'shushoku' }, { label: 'そのあと', kind: 'shushoku' }, { label: 'さいごに', kind: 'jutsugo' }] },
            taps: [
              ['*まず*', '0'],
              ['*つぎに*', '1'],
              ['*そのあと*', '2'],
              ['*さいごに*', '3'],
            ],
          },
          {
            heading: '言いたい　こと',
            say: 'どこに　書いて　ある？',
            visual: { type: 'cards', items: [{ label: 'はじめ', kind: 'dim' }, { label: 'なか', kind: 'dim' }, { label: 'おわり', sub: 'つまり…', kind: 'key' }] },
            taps: [
              ['*さいごの　文*を　読む', '2'],
              ['「つまり」が　目じるし'],
            ],
          },
          {
            heading: '気もちの　かわりかた',
            visual: { type: 'cards', items: [{ label: 'こまる', kind: 'jutsugo' }, { label: 'やって　みる', kind: 'key' }, { label: 'うれしい', kind: 'shugo' }] },
            taps: [
              ['はじめは　*こまる*', '0'],
              ['きっかけが　あって', '1'],
              ['*うれしい*に　かわる', '2'],
            ],
          },
        ],
        quiz: [
          { q: 'せつめいの　文しょうで、いちばん　言いたい　ことが　書いて　ある　ことが　多いのは？', choices: ['まん中の　文', 'だい名の　よこ', 'さいごの　文'], answer: 2, explain: '「つまり」「この　ように」の　後ろを　読もう。' },
          { q: '「まず　手を　あらいます。つぎに　やさいを　切ります。」\nはじめに　するのは？', choices: ['手を　あらう', 'やさいを　切る'], answer: 0, explain: '「まず」が　はじめの　しるし。' },
        ],
      },
    ],
  },

  // ============================================================
  // おかね２（おさつ）
  // ============================================================
  {
    key: 'okane2',
    name: 'おさつの　かぞえかた',
    sub: '大きい　おさつから　えらぶ',
    icon: '💴',
    sprite: 'coinpurse',
    topics: [
      {
        key: 'basic',
        main: 'おさつ',
        sub: '1000円から　10000円',
        steps: [
          {
            heading: 'おさつは　3しゅるい',
            visual: { type: 'money', rows: [{ coins: [1000] }, { coins: [5000] }, { coins: [10000] }] },
            taps: [
              ['0が　3つ　→　*千円*', '0'],
              ['*五千円*', '1'],
              ['0が　4つ　→　*一万円*', '2'],
            ],
          },
          {
            heading: '何まいで　同じ？',
            visual: { type: 'money', rows: [{ coins: [1000, 1000, 1000, 1000, 1000] }, { coins: [5000, 5000] }] },
            taps: [
              ['1000円が　5まいで　*5000円*', '0-4'],
              ['5000円が　2まいで　*10000円*', '5 6'],
            ],
          },
          {
            heading: '23000円を　作る',
            say: '大きい　おさつから',
            visual: { type: 'money', rows: [{ coins: [10000, 10000] }, { coins: [1000, 1000, 1000] }] },
            taps: [
              ['10000円が　*2まい*', '0 1'],
              ['1000円が　*3まい*', '2-4'],
            ],
          },
          {
            heading: '8000円を　作る',
            say: '5000円を　先に',
            visual: { type: 'money', rows: [{ coins: [5000] }, { coins: [1000, 1000, 1000] }] },
            taps: [
              ['5000円が　*1まい*', '0'],
              ['のこりは　1000円が　*3まい*', '1-3'],
            ],
          },
          {
            heading: '16350円を　作る',
            say: 'おさつから　作ろう',
            visual: { type: 'money', rows: [{ coins: [10000, 5000, 1000] }, { coins: [100, 100, 100, 50] }] },
            taps: [
              ['おさつで　*16000円*', '0-2'],
              ['こうかで　*350円*', '3-6'],
            ],
          },
        ],
        quiz: [
          { q: 'ぜんぶで　いくら？', visual: { type: 'money', rows: [{ coins: [10000, 1000, 1000] }] }, choices: ['3000円', '12000円', '21000円'], answer: 1, explain: '10000円と　1000円が　2まいで　12000円。' },
          { q: '7000円を　作るには？', choices: ['5000円さつと　1000円さつが　2まい', '5000円さつが　2まい', '1000円さつが　5まい'], answer: 0, explain: '5000円に　1000円さつを　2まい　たすと　7000円。' },
          { q: 'ぜんぶで　いくら？', visual: { type: 'money', rows: [{ coins: [5000, 1000, 500, 100] }] }, choices: ['5600円', '6060円', '6600円'], answer: 2, explain: 'おさつで　6000円、こうかで　600円。' },
        ],
      },
    ],
  },
];
