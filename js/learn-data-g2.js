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
            heading: '「だれが」に　あたる　ことば',
            visual: { type: 'sentence', words: [
              { text: 'ぼくが', kind: 'shugo' }, { text: '　' }, { text: '走る。', kind: 'jutsugo' },
            ] },
            body: '「だれが　走るの？」と　きかれたら、「ぼくが」と　こたえるね。\nこの「だれが」に　あたる　ことばを　しゅご（主語）と　いうよ。',
            point: 'しゅごは「だれが」に　こたえる　ことば。',
          },
          {
            heading: '「なにが」も　しゅご',
            visual: { type: 'sentence', words: [
              { text: '花が', kind: 'shugo' }, { text: '　' }, { text: 'さく。', kind: 'jutsugo' },
            ] },
            body: '人だけでは　ないよ。花・犬・電車の　ような　ものや　生きものも　しゅごに　なる。\n「なにが　さくの？」→「花が」。',
            point: '人でなくても　しゅごに　なる。',
          },
          {
            heading: '「は」や「も」が　つく　ことも　ある',
            visual: { type: 'cards', items: [
              { label: 'わたしが', sub: 'が', kind: 'shugo' },
              { label: 'わたしは', sub: 'は', kind: 'shugo' },
              { label: 'わたしも', sub: 'も', kind: 'shugo' },
            ] },
            body: 'しゅごには「が」が　つく　ことが　多いけれど、「は」や「も」が　つく　ことも　ある。\nどれも「だれが」に　こたえて　いるから　しゅごだよ。',
            point: '「が」「は」「も」── ことばの　あとを　見てみよう。',
          },
          {
            heading: '文の　はじめとは　かぎらない',
            visual: { type: 'sentence', words: [
              { text: 'きのう', kind: 'dim' }, { text: '　' },
              { text: '弟が', kind: 'shugo' }, { text: '　' },
              { text: 'ころんだ。', kind: 'jutsugo' },
            ] },
            body: 'しゅごは　文の　いちばん　はじめに　ある　とは　かぎらない。\n「きのう」は　いつかを　あらわす　ことばで、しゅごでは　ないよ。',
            point: 'まよったら「だれが？」と　きいて　たしかめる。',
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
            heading: '「どうする」を　あらわす　ことば',
            visual: { type: 'sentence', words: [
              { text: '犬が', kind: 'shugo' }, { text: '　' }, { text: '走る。', kind: 'jutsugo' },
            ] },
            body: '「犬が　どうする？」→「走る」。\nこの　ことばを　じゅつご（述語）と　いうよ。',
            point: 'じゅつごは「どうする」に　こたえる　ことば。',
          },
          {
            heading: '「どんなだ」も　じゅつご',
            visual: { type: 'sentence', words: [
              { text: '空が', kind: 'shugo' }, { text: '　' }, { text: '青い。', kind: 'jutsugo' },
            ] },
            body: 'うごきだけでは　ないよ。「空が　どんなだ？」→「青い」。\nようすを　あらわす　ことばも　じゅつごに　なる。',
            point: '青い・大きい・たのしい　なども　じゅつご。',
          },
          {
            heading: '「なんだ」も　じゅつご',
            visual: { type: 'sentence', words: [
              { text: '父は', kind: 'shugo' }, { text: '　' }, { text: '先生だ。', kind: 'jutsugo' },
            ] },
            body: '「父は　なんだ？」→「先生だ」。\n「なんだ」に　あたる　ことばも　じゅつごだよ。',
            point: 'じゅつごは　3しゅるい。どうする／どんなだ／なんだ。',
          },
          {
            heading: 'じゅつごは　文の　おわりに　ある',
            visual: { type: 'cards', items: [
              { label: '走る。', sub: 'どうする', kind: 'jutsugo' },
              { label: '青い。', sub: 'どんなだ', kind: 'jutsugo' },
              { label: '先生だ。', sub: 'なんだ', kind: 'jutsugo' },
            ] },
            body: '日本語の　文は、ふつう　じゅつごが　いちばん　おしまいに　くる。\nだから　さがす　ときは　文の　さいごを　見ると　早いよ。',
            point: 'まよったら　文の　さいごを　見る。',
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
            heading: 'まず　じゅつごを　さがす',
            visual: { type: 'sentence', words: [
              { text: '公園で', kind: 'dim' }, { text: '　' },
              { text: '男の子が' }, { text: '　' },
              { text: 'あそぶ。', kind: 'jutsugo' },
            ] },
            body: '文の　さいごを　見て、じゅつごを　先に　見つけよう。\nここでは「あそぶ」が　じゅつご。',
            point: '① じゅつご　→　② しゅご　の　じゅんが　さがしやすい。',
          },
          {
            heading: '「だれが？」と　きく',
            visual: { type: 'sentence', words: [
              { text: '公園で', kind: 'dim' }, { text: '　' },
              { text: '男の子が', kind: 'shugo' }, { text: '　' },
              { text: 'あそぶ。', kind: 'jutsugo' },
            ] },
            body: 'じゅつごに　むかって「だれが　あそぶ？」と　きいて　みよう。\n「男の子が」と　こたえられる。これが　しゅご。\n「公園で」は　ばしょを　あらわす　ことばなので　しゅごでは　ない。',
            point: 'じゅつごに「だれが？」と　きくと　しゅごが　見つかる。',
          },
          {
            heading: 'はなれて　いる　ことも　ある',
            visual: { type: 'sentence', words: [
              { text: '妹が', kind: 'shugo' }, { text: '　' },
              { text: '大きな　こえで', kind: 'dim' }, { text: '　' },
              { text: 'わらった。', kind: 'jutsugo' },
            ] },
            body: 'しゅごと　じゅつごの　あいだに、ほかの　ことばが　入る　ことも　ある。\nはなれて　いても　2つは　ペアだよ。',
            point: 'となり同士とは　かぎらない。',
          },
          {
            heading: 'しゅごが　かくれる　ことも　ある',
            visual: { type: 'sentence', words: [
              { text: '「ありがとう。」と', kind: 'dim' }, { text: '　' },
              { text: '言った。', kind: 'jutsugo' },
            ] },
            body: '話の　ながれで　わかる　ときは、しゅごを　書かない　ことも　ある。\n「だれが　言ったのか」を　考えて、あたまの　中で　おぎなって　みよう。',
            point: '日本語では　しゅごを　はぶく　ことが　よく　ある。',
          },
          {
            heading: 'まとめ',
            visual: { type: 'table', head: ['きいて　みる', 'こたえ'], rows: [
              ['だれが・なにが', 'しゅご'],
              ['どうする・どんなだ・なんだ', 'じゅつご'],
            ] },
            body: 'この　2つが　文の　ほねぐみ。\nながい　文でも、まず　この　2つを　見つけると　いみが　つかみやすく　なるよ。',
            point: 'ながい　文ほど　この　2つを　先に　さがす。',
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
            heading: 'ものさしの　目もり',
            visual: { type: 'numberline', min: 0, max: 10, step: 1,
              marks: [{ at: 4, label: '4cm', kind: 'key' }] },
            body: '1ねんせいでは「いくつぶん」で　くらべた。\n2ねんせいからは　cm（センチメートル）と　いう　たんいを　つかうよ。',
            point: 'たんいが　あると　だれにでも　つたわる。',
          },
          {
            heading: '1cm ＝ 10mm',
            visual: { type: 'stack', items: [
              { type: 'ruler', cm: 1, bars: [{ from: 0, to: 0.1, kind: 'b', label: '1mm' }] },
              { type: 'text', text: '1cm ＝ 10mm' },
            ] },
            body: '1cmを　10こに　わけた　1つぶんが　1mm（ミリメートル）。\ncmより　みじかい　ものを　はかる　ときに　つかう。',
            point: '1cmの　中に　mmが　10こ。',
          },
          {
            heading: 'たんいを　なおす',
            visual: { type: 'stack', items: [
              { type: 'ruler', cm: 6, bars: [{ from: 0, to: 5.2, label: '5cm　2mm ＝ 52mm' }] },
              { type: 'table', head: ['ながさ', 'mmで　いうと'], rows: [
                ['3cm', '30mm'],
                ['5cm 2mm', '52mm'],
                ['10cm', '100mm'],
              ] },
            ] },
            body: 'cmを　mmに　するには　10を　かける。\nmmを　cmに　するには　10で　わるよ。',
            point: '10ばい・10分の1で　いきき　する。',
          },
          {
            heading: 'たんいを　そろえて　けいさん',
            visual: { type: 'stack', items: [
              { type: 'ruler', cm: 8, bars: [{ from: 0, to: 4.5, label: '4cm　5mm' }, { from: 4.5, to: 7.5, kind: 'b', label: '3cm' }] },
              { type: 'text', text: '4cm 5mm ＋ 3cm ＝ 7cm 5mm' },
            ] },
            body: 'おなじ　たんいどうしを　たす。\ncmは　cmと、mmは　mmと　たすのが　きまり。',
            point: 'おなじ　たんいどうしで　けいさんする。',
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
            heading: 'かさの　たんい',
            visual: { type: 'kasa', rows: [[
              { v: 'L', label: '1L', sub: 'リットル\nぎゅうにゅう\nパック　1本' },
              { v: 'dL', label: '1dL', sub: 'デシリットル\nコップ\nはんぶんくらい' },
            ]] },
            body: '水や　ジュースの　かさを　あらわす　たんい。\nますの　大きさを　くらべて　みよう。Lの　ほうが　ずっと　大きいね。',
            point: 'L　＞　dL。',
          },
          {
            heading: '水を　入れて　みよう',
            visual: { type: 'pour', unit: 'dL' },
            body: '「水を　出す」を　おして　いる　あいだ、水が　入るよ。\nいま　どれだけ　入ったか、数と　めもりを　見くらべて　みよう。',
            point: '1めもり　ふえると　1dL　ふえる。',
          },
          {
            heading: '1L ＝ 10dL',
            visual: { type: 'kasa', rows: [
              [{ v: 'dL', n: 5, size: 28 }],
              [{ v: 'dL', n: 5, size: 28 }],
              ['▼'],
              [{ v: 'L', pour: true, label: '1L ＝ 10dL', marks: { 10: '10dL', 5: '5dL', 1: '1dL' } }],
            ] },
            body: '1dLの　ますで　10ぱい　入れると、1Lの　ますが　ちょうど　いっぱいに　なる。\nだから　1Lの　ますの　1めもりは　1dLだよ。',
            point: '1Lの　中に　1dLが　10ぱい。',
          },
          {
            heading: 'めもりを　よむ',
            visual: { type: 'kasa', rows: [[
              { v: 'L', fill: 3, pour: true, size: 130, label: '3dL', marks: { 10: '1L', 5: '5dL' } },
            ]] },
            body: '下から　めもりを　かぞえて　みよう。\n1、2、3。3めもりぶん　入って　いるから　3dL。',
            point: '水の　上の　ところの　めもりを　よむ。',
          },
          {
            heading: '4dL　ぴったりに　できる？',
            visual: { type: 'pour', goal: 400, unit: 'dL' },
            body: '4めもりの　ところまで　水を　入れて　みよう。\n行きすぎたら「からにする」で　やりなおせるよ。',
            point: '4めもりぶんで　4dL。',
          },
          {
            heading: 'かさの　たし算',
            visual: { type: 'kasa', rows: [
              [{ v: 'L', size: 64, label: '1L' }, { v: 'L', size: 64, fill: 5, label: '5dL' }, '＋', { v: 'L', size: 64, fill: 3, label: '3dL' }],
              ['＝', { v: 'L', size: 64, label: '1L' }, { v: 'L', size: 64, fill: 8, pour: true, label: '8dL' }],
            ] },
            body: '1L 5dL ＋ 3dL ＝ 1L 8dL。\nながさと　おなじで、おなじ　たんいどうしを　たすよ。',
            point: 'Lは　Lどうし、dLは　dLどうし。',
          },
          {
            heading: '10dLで　くりあがる',
            visual: { type: 'kasa', rows: [
              [{ v: 'L', size: 64, fill: 7, label: '7dL' }, '＋', { v: 'L', size: 64, fill: 5, label: '5dL' }],
              ['＝', { v: 'L', size: 64, pour: true, label: '1L' }, { v: 'L', size: 64, fill: 2, pour: true, label: '2dL' }],
            ] },
            body: '7dL ＋ 5dL ＝ 12dL。\n10dLで　1Lの　ますが　いっぱいに　なって、2dL　あふれるね。\nだから　12dL ＝ 1L 2dL。',
            point: '10dLで　1Lに　くりあがる。',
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
            heading: 'もっと　小さい　たんい　mL',
            visual: { type: 'kasa', rows: [[
              { v: 'L', label: '1L', sub: 'リットル' },
              { v: 'dL', label: '1dL', sub: 'デシリットル' },
              { v: 'mL', label: '1mL', sub: 'ミリリットル' },
            ]] },
            body: '1dLより　小さい　かさは、mL（ミリリットル）で　あらわす。\n目ぐすりや　かんジュースに　書いて　あるよ。',
            point: 'L　＞　dL　＞　mL。',
          },
          {
            heading: '1dL ＝ 100mL',
            visual: { type: 'kasa', rows: [[
              { v: 'dL', size: 130, ticks: true, pour: true, label: '1dL ＝ 100mL', marks: { 10: '100mL', 5: '50mL', 1: '10mL' } },
            ]] },
            body: '1dLの　ますを　大きく　して　見た　ところ。\n1めもりは　10mL。10めもりで　100mLに　なる。',
            point: '1dL ＝ 100mL。',
          },
          {
            heading: '1L ＝ 1000mL',
            visual: { type: 'kasa', rows: [[
              { v: 'L', size: 130, pour: true, label: '1L ＝ 1000mL', marks: { 10: '1000mL', 5: '500mL', 1: '100mL' } },
            ]] },
            body: '1Lの　ますの　1めもりは　1dL、つまり　100mL。\n10めもりで　1000mLに　なるよ。',
            point: '1L ＝ 10dL ＝ 1000mL。',
          },
          {
            heading: '300mL　ぴったりに　できる？',
            visual: { type: 'pour', goal: 300 },
            body: '「水を　出す」を　おして　いる　あいだ、水が　入るよ。\n行きすぎたら「からにする」で　やりなおせるよ。',
            point: '300mL ＝ 3dL。3めもりぶんだね。',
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
        steps: [
          {
            heading: '三角形と　四角形',
            visual: { type: 'stack', items: [
              { type: 'geo', glow: [['三角形の　へん', 's0', '本'], ['三角形の　ちょう点', 'c0', 'つ'], ['四角形の　へん', 's1', '本'], ['四角形の　ちょう点', 'c1', 'つ']], w: 280, h: 110, items: [
                ['p', [[55, 14], [100, 80], [12, 80]], 'a'],
                ['p', [[170, 20], [245, 12], [262, 80], [158, 74]], 'g'],
                ['c', 55, 14, 4, 'b'],
                ['c', 100, 80, 4, 'b'],
                ['c', 12, 80, 4, 'b'],
                ['c', 170, 20, 4, 'b'],
                ['c', 245, 12, 4, 'b'],
                ['c', 262, 80, 4, 'b'],
                ['c', 158, 74, 4, 'b'],
                ['t', 56, 100, '三角形'],
                ['t', 210, 100, '四角形'],
              ] },
              { type: 'table', head: ['かたち', 'へん', 'ちょう点'], rows: [
                ['三角形', '3本', '3つ'],
                ['四角形', '4本', '4つ'],
              ] },
            ] },
            body: 'まっすぐな　線（へん）で　かこまれた　かたち。\nへんが　3本なら　三角形、4本なら　四角形と　いう。',
            point: 'まっすぐな　線で　かこまれて　いる　ことが　じょうけん。',
          },
          {
            heading: 'かこまれて　いないと　だめ',
            visual: { type: 'stack', items: [
              { type: 'geo', glow: [['ぜんぶ　とじて　いる', 's0'], ['ここが　あいて　いる', [['l', 160, 12, 172, 34]]], ['ここが　まるい', [['d', 'M265 12Q318 40 306 76']]]], w: 320, h: 110, items: [
                ['p', [[55, 12], [96, 76], [14, 76]], 'a'],
                ['t', 55, 98, '○', 'big'],
                ['l', 160, 12, 125, 76, 'bold'],
                ['l', 125, 76, 195, 76, 'bold'],
                ['l', 195, 76, 172, 34, 'bold'],
                ['t', 160, 98, '× すきま'],
                ['d', 'M265 12Q318 40 306 76H226Z', 'none'],
                ['t', 265, 98, '× まるい線'],
              ] },
              { type: 'text', text: 'すきまが　あいて　いたら　三角形では　ない' },
            ] },
            body: 'へんが　3本　あっても、すきまが　あいて　いたら　三角形では　ない。\nまるい　線が　まざって　いても　だめ。',
            point: 'とじて　いる　ことが　大じ。',
          },
          {
            heading: '直角（ちょっかく）',
            visual: { type: 'geo', glow: [['ここが　直角', 'i1'], ['直角を　つくる　2本の　へん', 's0.0+s0.2']], w: 200, h: 110, items: [
              ['p', [[40, 95], [40, 12], [165, 95]], 'b'],
              ['r', 40, 95, 0],
              ['t', 150, 34, '三角じょうぎ', 'small'],
              ['t', 72, 78, '直角', 'hot'],
            ] },
            body: '三角じょうぎの　かどの　かたちを　直角と　いう。\nかみを　2回　おると　つくれるよ。',
            point: '直角は　きっちり　かくばった　かど。',
          },
          {
            heading: '長方形と　正方形',
            visual: { type: 'stack', items: [
              { type: 'geo', glow: [['長方形の　直角', 'i1 i2 i3 i4', 'つ'], ['長方形は　むかいあう　へんが　おなじ', 's0.0+s0.2 s0.1+s0.3'], ['正方形の　直角', 'i6 i7 i8 i9', 'つ'], ['正方形は　へんが　ぜんぶ　おなじ', 's5'], ['直角三角形の　直角', 'i11', 'つ']], w: 320, h: 100, items: [
                ['p', [[8, 18], [112, 18], [112, 74], [8, 74]], 'a'],
                ['r', 8, 74, 0],
                ['r', 112, 74, 90],
                ['r', 112, 18, 180],
                ['r', 8, 18, 270],
                ['p', [[144, 18], [200, 18], [200, 74], [144, 74]], 'g'],
                ['r', 144, 74, 0],
                ['r', 200, 74, 90],
                ['r', 200, 18, 180],
                ['r', 144, 18, 270],
                ['p', [[232, 18], [232, 74], [308, 74]], 'b'],
                ['r', 232, 74, 0],
                ['t', 60, 90, '長方形', 'small'],
                ['t', 172, 90, '正方形', 'small'],
                ['t', 270, 90, '直角三角形', 'small'],
              ] },
              { type: 'table', head: ['かたち', 'とくちょう'], rows: [
                ['長方形', 'かどが　ぜんぶ　直角'],
                ['正方形', 'かどが　ぜんぶ　直角で　へんも　ぜんぶ　おなじ　長さ'],
                ['直角三角形', '直角の　かどが　1つ　ある　三角形'],
              ] },
            ] },
            body: '直角が　あるかどうかで　よび名が　かわる。\n正方形は　長方形の　なかまでも　あるよ。',
            point: '直角が　かたちの　名まえを　きめる。',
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
            heading: '100の　まとまり',
            visual: { type: 'stack', items: [
              { type: 'tens', rows: [[{ h: 2, t: 3, o: 4, label: '234' }]] },
              { type: 'table', head: ['かず', '100が', '10が', 'ばらが'], rows: [
                ['234', '2つ', '3つ', '4こ'],
                ['506', '5つ', '0', '6こ'],
              ] },
            ] },
            body: '10が　10こ　あつまると　100。\n100が　いくつ、10が　いくつ、ばらが　いくつで　かずを　あらわすよ。',
            point: '10が10こで100、100が10こで1000。',
          },
          {
            heading: '0の　あつかい',
            visual: { type: 'stack', items: [
              { type: 'tens', rows: [[{ h: 5, o: 6, label: '506' }]] },
              { type: 'text', text: '506　←　十のくらいは　0' },
            ] },
            body: '何も　ない　くらいには　0を　書く。\n0を　書かないと　56に　なって　しまうので　とても　大じ。',
            point: '0は「ない」ことを　しめす　しるし。',
          },
          {
            heading: 'かずの　大小',
            visual: { type: 'stack', items: [
              { type: 'tens', rows: [[{ h: 2, t: 9, o: 8, label: '298' }], [{ h: 3, t: 1, o: 2, label: '312　←　大きい' }]] },
              { type: 'text', text: '上の　くらいから　くらべる' },
            ] },
            body: 'けた数が　おなじ　ときは、いちばん　上の　くらいから　じゅんに　くらべる。\n百のくらいが　大きい　ほうが　大きい　かず。',
            point: '上の　くらいから　くらべる。',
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
            heading: 'はんぶんこ　＝　2分の1',
            visual: { type: 'stack', items: [
              { type: 'pie', items: [{ n: 1, d: 2 }] },
              { type: 'fraction', n: 1, d: 2, label: 'はんぶん' },
            ] },
            body: '1まいの　ピザを　おなじ　大きさに　2つに　わけた　1つぶんを\n2分の1（1/2）と　いう。',
            point: '「おなじ　大きさに」わけるのが　やくそく。',
          },
          {
            heading: '4つに　わけると　4分の1',
            visual: { type: 'stack', items: [
              { type: 'pie', items: [{ n: 1, d: 4 }] },
              { type: 'fraction', n: 1, d: 4, label: '4つに　わけた　1つぶん' },
            ] },
            body: 'もう　いちど　はんぶんに　すると　4つに　なる。\nその　1つぶんが　4分の1（1/4）。',
            point: 'わける　数が　ふえると　1つぶんは　小さく　なる。',
          },
          {
            heading: 'ちがう　大きさに　わけたら　分数では　ない',
            visual: { type: 'stack', items: [
              { type: 'pie', items: [
                { segs: [{ p: 50, kind: 'a' }, { p: 50, kind: 'dim' }], label: '○　おなじ' },
                { segs: [{ p: 28, kind: 'a' }, { p: 72, kind: 'dim' }], label: '×　ちがう' },
              ] },
              { type: 'text', text: '大きさが　ちがう　→　2分の1とは　いえない' },
            ] },
            body: 'ただ　2つに　わけただけでは　2分の1に　ならない。\nかならず　おなじ　大きさに　わける　ことが　ひつよう。',
            point: 'おなじ　大きさかを　たしかめる。',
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
            heading: 'いみが　はんたいの　ことば',
            visual: { type: 'table', head: ['ことば', 'はんたい'], rows: [
              ['大きい', '小さい'],
              ['高い', '低い（やすい）'],
              ['明るい', '暗い'],
              ['はじまる', 'おわる'],
            ] },
            body: 'ついに　なって　いる　ことばを　おぼえると、ことばの　かずが　2ばいに　ふえる。',
            point: 'ついで　おぼえると　おぼえやすい。',
          },
          {
            heading: 'いみが　2つ　ある　ことも',
            visual: { type: 'cards', items: [
              { label: '高い', sub: '↔ 低い（たかさ）', kind: 'shugo' },
              { label: '高い', sub: '↔ 安い（ねだん）', kind: 'jutsugo' },
            ] },
            body: '「高い」の　はんたいは、たかさの　話なら「低い」、\nねだんの　話なら「安い」。どちらの　いみかを　見る　ひつようが　ある。',
            point: 'どんな　ばめんかで　はんたいの　ことばが　かわる。',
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
            heading: 'いくつかを　まとめて　よぶ　ことば',
            visual: { type: 'table', head: ['まとめる　ことば', 'なかま'], rows: [
              ['くだもの', 'りんご・みかん・ぶどう'],
              ['のりもの', 'バス・でんしゃ・ふね'],
              ['文ぼうぐ', 'えんぴつ・ノート・ものさし'],
            ] },
            body: 'いくつかの　ことばを　ひとまとめに　して　よぶ　ことばが　ある。\nこれを　つかうと　みじかく　せつめいできる。',
            point: 'まとめる　ことばで　話が　みじかく　なる。',
          },
          {
            heading: '作文で　つかって　みる',
            visual: { type: 'text', text: 'りんごと　みかんと　ぶどうを　買った。\n→　くだものを　買った。' },
            body: 'ぜんぶ　ならべなくても、まとめる　ことばで　言いかえられる。\n文が　すっきりするね。',
            point: '言いかえると　読みやすく　なる。',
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
            heading: '「なぜ」には「から」「ため」',
            visual: { type: 'sentence', words: [
              { text: '丸く　なるのは、' }, { text: 'おなかを　かくす', kind: 'key' }, { text: 'ためです。', kind: 'jutsugo' },
            ] },
            body: '「なぜですか」と　聞かれたら、「から」「ので」「ため」を　さがそう。\nその　すぐ　前に　わけが　書いて　あるよ。',
            point: '「から」「ので」「ため」が　わけの　しるし。',
          },
          {
            heading: '「そこで」「そのため」の　前を　読む',
            visual: { type: 'sentence', words: [
              { text: '雨が　ふって　きました。', kind: 'key' }, { text: '　' }, { text: 'そこで', kind: 'jutsugo' }, { text: '、かさを　さしました。' },
            ] },
            body: '「そこで」の　前の　文が　わけ、後ろの　文が　した　こと。',
            point: 'つなぐ　ことばの　前が　わけ。',
          },
          {
            heading: '「それ」は　すぐ　前を　見る',
            visual: { type: 'sentence', words: [
              { text: 'つくえの　上に　' }, { text: '赤い　本', kind: 'key' }, { text: 'が　ありました。　わたしは　' }, { text: 'それ', kind: 'shugo' }, { text: 'を　読みました。' },
            ] },
            body: '「それ」は、前に　出て　きた　ものを　さすよ。\n「それ」の　ところに「赤い　本」を　入れて　読むと、ぴったり　つながるね。',
            point: '入れかえて　読んで　たしかめる。',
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
            visual: { type: 'cards', items: [
              { label: 'まず', kind: 'shugo' }, { label: 'つぎに', kind: 'shushoku' }, { label: 'そのあと', kind: 'shushoku' }, { label: 'さいごに', kind: 'jutsugo' },
            ] },
            body: 'じゅんばんを　聞かれたら、この　ことばに　しるしを　つけながら　読もう。',
            point: '「まず」「つぎに」「さいごに」を　さがす。',
          },
          {
            heading: 'まとめは　さいごに　ある',
            visual: { type: 'cards', items: [
              { label: 'つまり', kind: 'key' }, { label: 'この　ように', kind: 'key' }, { label: '〜なのです', kind: 'key' },
            ] },
            body: 'せつめいの　文しょうでは、いちばん　言いたい　ことは　さいごに　書いて　ある　ことが　多いよ。',
            point: 'さいごの　文を　もう　一ど　読む。',
          },
          {
            heading: '気もちの　かわりかた',
            visual: { type: 'text', text: 'こまる → やって　みる → うれしい', sub: '何が　あって　かわったかな' },
            body: 'お話では、気もちが　とちゅうで　かわるよ。\n「すると」「でも」の　後ろを　よく　読もう。',
            point: 'かわった　きっかけが、つたえたい　こと。',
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
            heading: 'おさつを　おぼえよう',
            visual: { type: 'money', rows: [
              { label: '千円', coins: [1000] }, { label: '五千円', coins: [5000] }, { label: '一万円', coins: [10000] },
            ] },
            body: 'もんだいで　つかう　おさつは、この　3しゅるい。\n0の　数を　よく　見よう。0が　3つなら　千、4つなら　万だよ。',
            point: '1000、5000、10000。',
          },
          {
            heading: '何まいで　同じに　なるかな',
            visual: { type: 'money', rows: [
              { label: '5000円', coins: [1000, 1000, 1000, 1000, 1000] },
              { label: '10000円', coins: [5000, 5000] },
            ] },
            body: '1000円さつが　5まいで　5000円。\n5000円さつが　2まいで　10000円。',
            point: '1000円さつ　10まいでも　10000円。',
          },
          {
            heading: '大きい　おさつから　えらぶ',
            visual: { type: 'money', rows: [
              { label: '20000円', coins: [10000, 10000] },
              { label: '3000円', coins: [1000, 1000, 1000] },
            ] },
            body: '23000円を　作る　とき。\n10000円さつを　2まい、1000円さつを　3まい。',
            point: 'さいしょに、10000円さつが　何まいか　考える。',
          },
          {
            heading: '5000円さつを　つかうと　はやい',
            visual: { type: 'money', rows: [
              { label: '8000円', coins: [5000, 1000, 1000, 1000] },
            ] },
            body: '8000円を　作る　とき。\n5000円さつを　1まいと、1000円さつを　3まい。',
            point: '6000から　9000は、5000円さつを　先に　つかう。',
          },
          {
            heading: 'おさつの　あとに　こうか',
            visual: { type: 'money', rows: [
              { label: '16000円', coins: [10000, 5000, 1000] },
              { label: '350円', coins: [100, 100, 100, 50] },
            ] },
            body: '16350円を　作る　とき。\nおさつで　16000円を　作ってから、こうかで　350円を　たすよ。',
            point: '左の　数字から　じゅんに　作る。',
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
