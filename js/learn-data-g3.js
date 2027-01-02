// ============================================================
// まなびのもり：3ねんせいの 題材データ
// データの かたちは js/learn-data-g1.js の あたまの せつめいを 見ること。
// ============================================================
const LEARN_DATA_G3 = [
  // ============ こくご ============
  {
    key: 'shushokugo3',
    name: 'しゅうしょくご',
    sub: 'ことばを　くわしく　する',
    icon: '📗',
    sprite: 'book',
    topics: [
      {
        key: 'basic',
        main: 'くわしく　する',
        sub: 'どんな・どのように',
        steps: [
          {
            heading: 'もっと　くわしく',
            say: 'どんな　犬？',
            visual: { type: 'sentence', words: [{ text: '犬が　走る。' }] },
            taps: [
              ['*白い*　犬が', { type: 'sentence', words: [{ text: '白い', kind: 'shushoku' }, { text: '　犬が　走る。' }] }],
              ['*元気に*　走る', { type: 'sentence', words: [{ text: '白い', kind: 'shushoku' }, { text: '　犬が　' }, { text: '元気に', kind: 'shushoku' }, { text: '　走る。' }] }],
              ['くわしく　する　*しゅうしょくご*'],
            ],
          },
          {
            heading: 'どこに　かかる？',
            visual: { type: 'sentence', words: [{ text: '白い', kind: 'shushoku' }, { text: '　' }, { text: '犬が', kind: 'shugo' }, { text: '　' }, { text: '元気に', kind: 'shushoku' }, { text: '　' }, { text: '走る。', kind: 'jutsugo' }] },
            taps: [
              ['*白い*　→　犬', '0 1'],
              ['*元気に*　→　走る', '2 3'],
              ['すぐ　*あとの　ことば*を　見る'],
            ],
          },
          {
            heading: 'いろいろな　しゅうしょくご',
            visual: { type: 'cards', items: [{ label: 'きのう', sub: 'いつ', kind: 'shushoku' }, { label: '公園で', sub: 'どこで', kind: 'shushoku' }, { label: 'そっと', sub: 'どのように', kind: 'shushoku' }, { label: '二ひきの', sub: 'いくつ', kind: 'shushoku' }] },
            taps: [
              ['*いつ*', '0'],
              ['*どこで*', '1'],
              ['*どのように*', '2'],
              ['*いくつ*', '3'],
            ],
          },
        ],
        quiz: [
          {
            q: '「大きな　魚が　およぐ。」で、しゅうしょくごは　どれ？',
            choices: ['大きな', '魚が', 'およぐ'],
            answer: 0,
            explain: '「大きな」が「魚」を　くわしく　して　いる。「どんな　魚？」→「大きな」。',
          },
          {
            q: '「父が　ゆっくり　あるく。」の「ゆっくり」は　どの　ことばを　くわしく　して　いる？',
            visual: { type: 'text', text: '父が　ゆっくり　あるく。' },
            choices: ['父が', 'あるく'],
            answer: 1,
            explain: '「どのように　あるく？」→「ゆっくり」。だから「あるく」に　かかって　いる。',
          },
          {
            q: 'しゅうしょくごが　2つ　あるのは　どれ？',
            choices: ['鳥が　とぶ。', '赤い　鳥が　高く　とぶ。', '鳥が　とんだ。'],
            answer: 1,
            explain: '「赤い」と「高く」の　2つが　くわしく　して　いる。',
          },
        ],
      },
    ],
  },

  {
    key: 'kosoado3',
    name: 'こそあどことば',
    sub: 'これ・それ・あれ・どれ',
    icon: '📗',
    sprite: 'book',
    topics: [
      {
        key: 'basic',
        main: '4つの　なかま',
        sub: 'こ・そ・あ・ど',
        steps: [
          {
            heading: 'こ・そ・あ・ど',
            visual: { type: 'cards', items: [{ label: 'これ', sub: '自分の　近く', kind: 'key' }, { label: 'それ', sub: 'あいての　近く', kind: 'shugo' }, { label: 'あれ', sub: '遠い', kind: 'shushoku' }, { label: 'どれ', sub: 'わからない', kind: 'jutsugo' }] },
            taps: [
              ['*こ*れ　自分の　近く', '0'],
              ['*そ*れ　あいての　近く', '1'],
              ['*あ*れ　どちらからも　遠い', '2'],
              ['*ど*れ　わからない', '3'],
            ],
          },
          {
            heading: '「それ」は　なに？',
            visual: { type: 'sentence', words: [{ text: '公園で　' }, { text: 'ぼうし', kind: 'key' }, { text: 'を　ひろった。　' }, { text: 'それ', kind: 'shugo' }, { text: 'を　交番に　とどけた。' }] },
            taps: [
              ['*それ*を　見つける', '1'],
              ['前を　見ると　*ぼうし*', '0'],
              ['入れかえて　たしかめる'],
            ],
          },
        ],
        quiz: [
          {
            q: '自分が　手に　もって　いる　本を　さす　ときは？',
            choices: ['これ', 'それ', 'あれ'],
            answer: 0,
            explain: '自分の　近くに　ある　ものは「これ」。',
          },
          {
            q: '「昨日、えいがを　見た。それは　とても　おもしろかった。」の「それ」は　なに？',
            choices: ['昨日', 'えいが', 'わたし'],
            answer: 1,
            explain: '前に　出た「えいが」を　さして　いる。',
          },
          {
            q: 'しつもんの　ときに　つかう　こそあどことばは？',
            choices: ['こ', 'そ', 'あ', 'ど'],
            answer: 3,
            explain: 'どれ・どこ・どの　など、「ど」で　はじまる　ことばは　しつもん。',
          },
        ],
      },
    ],
  },

  {
    key: 'henTsukuri3',
    name: 'へんと　つくり',
    sub: '漢字の　組み立て',
    icon: '🈷',
    sprite: 'book',
    topics: [
      {
        key: 'basic',
        main: 'へん・つくり',
        sub: '左と　右',
        steps: [
          {
            heading: 'へんと　つくり',
            visual: { type: 'cards', items: [{ label: '氵', sub: 'へん', kind: 'key' }, { label: '毎', sub: 'つくり', kind: 'shugo' }, { label: '海', sub: 'うみ', kind: 'shushoku' }] },
            taps: [
              ['左が　*へん*', '0'],
              ['右が　*つくり*', '1'],
              ['あわせて　*海*', '2'],
            ],
          },
          {
            heading: 'へんは　いみの　なかま',
            visual: { type: 'cards', items: [{ label: '海', kind: 'key' }, { label: '池', kind: 'key' }, { label: '林', kind: 'shushoku' }, { label: '村', kind: 'shushoku' }, { label: '休', kind: 'shugo' }, { label: '体', kind: 'shugo' }] },
            taps: [
              ['氵は　*水*の　なかま', '0 1'],
              ['木へんは　*木*の　なかま', '2 3'],
              ['亻は　*人*の　なかま', '4 5'],
            ],
          },
          {
            heading: 'ほかの　部分',
            visual: { type: 'cards', items: [{ label: '空', sub: '上', kind: 'key' }, { label: '思', sub: '下', kind: 'shugo' }, { label: '店', sub: '上から左', kind: 'shushoku' }, { label: '道', sub: '左から下', kind: 'jutsugo' }, { label: '国', sub: 'かこむ', kind: 'key' }] },
            taps: [
              ['上は　*かんむり*', '0'],
              ['下は　*あし*', '1'],
              ['上から　左は　*たれ*', '2'],
              ['左から　下は　*にょう*', '3'],
              ['かこむと　*かまえ*', '4'],
            ],
          },
          {
            heading: '知らない　漢字',
            say: 'どんな　なかま？',
            visual: { type: 'text', text: '鉄　銅　針', big: true },
            taps: [
              ['左は　ぜんぶ　*かねへん*'],
              ['*金ぞく*の　なかま！'],
            ],
          },
        ],
        quiz: [
          {
            q: '「海」の　へんは　どれ？',
            choices: ['氵', '毎'],
            answer: 0,
            explain: '左がわの「氵（さんずい）」が　へん。右の「毎」は　つくり。',
          },
          {
            q: '「にんべん（亻）」が　つく　漢字は　なにに　かんけいが　ある？',
            choices: ['水', '人', '木'],
            answer: 1,
            explain: '「亻」は　人の　形から　できた　へん。休・体・作　など。',
          },
          {
            q: '「空」の「宀」は　どの　なかま？',
            choices: ['へん', 'かんむり', 'あし'],
            answer: 1,
            explain: '上に　つく　部分は「かんむり」。',
          },
        ],
      },
    ],
  },

  {
    key: 'romaji3',
    name: 'ローマ字',
    sub: 'アルファベットで　書く',
    icon: '🔤',
    sprite: 'book',
    topics: [
      {
        key: 'basic',
        main: 'きほん',
        sub: '子音＋母音',
        steps: [
          {
            heading: '5つの　母音',
            visual: { type: 'cards', items: [{ label: 'a', sub: 'あ', kind: 'key' }, { label: 'i', sub: 'い', kind: 'key' }, { label: 'u', sub: 'う', kind: 'key' }, { label: 'e', sub: 'え', kind: 'key' }, { label: 'o', sub: 'お', kind: 'key' }] },
            taps: [
              ['*a*', '0'],
              ['*i*', '1'],
              ['*u*', '2'],
              ['*e*', '3'],
              ['*o*', '4'],
            ],
          },
          {
            heading: 'くみあわせる',
            visual: { type: 'cards', items: [{ label: 'k', kind: 'shugo' }, { label: '＋' }, { label: 'a', kind: 'key' }, { label: '＝' }, { label: 'ka', sub: 'か', kind: 'shushoku' }] },
            taps: [
              ['*k*に　*a*を　つけると', '0-2'],
              ['*か*', '3 4'],
              ['s　＋　a　は　*さ*', { type: 'cards', items: [{ label: 's', kind: 'shugo' }, { label: '＋' }, { label: 'a', kind: 'key' }, { label: '＝' }, { label: 'sa', sub: 'さ', kind: 'shushoku' }] }],
              ['t　＋　a　は　*た*', { type: 'cards', items: [{ label: 't', kind: 'shugo' }, { label: '＋' }, { label: 'a', kind: 'key' }, { label: '＝' }, { label: 'ta', sub: 'た', kind: 'shushoku' }] }],
            ],
          },
          {
            heading: 'のばす音',
            visual: { type: 'text', text: 'okasan', big: true, sub: 'おかさん' },
            taps: [
              ['上に　*^*を　つける', { type: 'text', text: 'okâsan', big: true, sub: 'おかあさん' }],
            ],
          },
          {
            heading: 'つまる音',
            visual: { type: 'text', text: 'kite', big: true, sub: 'きて' },
            taps: [
              ['子音を　*2つ*　かさねる', { type: 'text', text: 'kitte', big: true, sub: 'きって' }],
              ['がっこうは　*gakkô*', { type: 'text', text: 'gakkô', big: true, sub: 'がっこう' }],
            ],
          },
          {
            heading: '名まえと　地名',
            visual: { type: 'text', text: 'tokyo', big: true },
            taps: [
              ['はじめを　*大文字*に', { type: 'text', text: 'Tokyo', big: true }],
              ['名まえも　*大文字*', { type: 'text', text: 'Yamada Taro', big: true }],
            ],
          },
        ],
        quiz: [
          {
            q: '「さくら」を　ローマ字で　書くと？',
            choices: ['sakura', 'sakula', 'shakura'],
            answer: 0,
            explain: 'sa + ku + ra で sakura。',
          },
          {
            q: '小さい「っ」は　どう　あらわす？',
            choices: ['母音を　かさねる', '子音を　かさねる', '^ を　つける'],
            answer: 1,
            explain: 'gakkô の　ように、つぎの　子音を　2つ　ならべる。',
          },
          {
            q: '「Nagoya」の　ように　はじめを　大文字に　するのは　どんな　とき？',
            choices: ['どんな　ことばでも', '人の　名まえや　地名', '長い　ことば'],
            answer: 1,
            explain: '人名・地名は　はじめの　文字を　大文字に　する。',
          },
        ],
      },
    ],
  },

  {
    key: 'kanyouku3',
    name: 'かんようく・ことわざ',
    sub: '二つ以上の　ことばで　べつの　いみ',
    icon: '📜',
    sprite: 'scroll',
    topics: [
      {
        key: 'kanyou',
        main: 'かんようく',
        sub: '体の　ことばが　多い',
        steps: [
          {
            heading: '手が　空く',
            say: 'どういう　いみ？',
            visual: { type: 'text', text: '手が　空く', big: true },
            taps: [
              ['手に　すきま……？　*ちがう*'],
              ['*ひまに　なる*'],
              ['これが　*かんようく*'],
            ],
          },
          {
            heading: '体の　ことば',
            visual: { type: 'cards', items: [{ label: '顔が　広い', sub: '知りあいが　多い', kind: 'shugo' }, { label: '耳が　いたい', sub: '弱点を　つかれる', kind: 'jutsugo' }, { label: '足を　あらう', sub: 'わるい　ことを　やめる', kind: 'shushoku' }] },
            taps: [
              ['*知りあいが　多い*', '0'],
              ['*弱点を　つかれて　つらい*', '1'],
              ['*わるい　ことを　やめる*', '2'],
            ],
          },
          {
            heading: '生きものの　ことば',
            visual: { type: 'cards', items: [{ label: 'ねこの　手も　かりたい', sub: 'とても　いそがしい', kind: 'shugo' }, { label: '馬が　合う', sub: '気が　合う', kind: 'jutsugo' }, { label: 'すずめの　なみだ', sub: 'とても　少ない', kind: 'shushoku' }] },
            taps: [
              ['*とても　いそがしい*', '0'],
              ['*気が　合う*', '1'],
              ['*とても　少ない*', '2'],
            ],
          },
        ],
        quiz: [
          {
            q: '「顔が　広い」の　いみは？',
            choices: ['顔が　大きい', '知りあいが　多い', 'おこって　いる'],
            answer: 1,
            explain: 'たくさんの　人を　知って　いる　ことを　いう。',
          },
          {
            q: '「ねこの　手も　かりたい」は　どんな　とき？',
            choices: ['とても　いそがしい　とき', 'ねこが　すきな　とき', 'ひまな　とき'],
            answer: 0,
            explain: 'ねこの　手でも　いいから　てつだって　ほしいほど　いそがしい、と　いう　いみ。',
          },
        ],
      },
      {
        key: 'kotowaza',
        main: 'ことわざ',
        sub: 'むかしからの　教え',
        steps: [
          {
            heading: '急がば　まわれ',
            say: 'どういう　いみ？',
            visual: { type: 'text', text: '急がば　まわれ', big: true },
            taps: [
              ['急ぐ　ときほど'],
              ['*あんぜんな　道*が　早い'],
              ['これが　*ことわざ*'],
            ],
          },
          {
            heading: 'よく　つかう　ことわざ',
            visual: { type: 'cards', items: [{ label: '石の　上にも　三年', sub: 'しんぼうが　大じ', kind: 'shugo' }, { label: '七転び　八起き', sub: '何度でも　立ち上がる', kind: 'jutsugo' }, { label: 'ちりも　つもれば　山と　なる', sub: '小さな　ことも　大きく　なる', kind: 'shushoku' }] },
            taps: [
              ['*しんぼう*が　大じ', '0'],
              ['*何度でも*　立ち上がる', '1'],
              ['*小さな　こと*も　大きく　なる', '2'],
            ],
          },
          {
            heading: 'はんたいの　ことわざ',
            visual: { type: 'cards', items: [{ label: '急がば　まわれ', sub: 'ゆっくり　たしかに', kind: 'shugo' }, { label: '善は　急げ', sub: 'よい　ことは　すぐに', kind: 'jutsugo' }] },
            taps: [
              ['*ゆっくり*', '0'],
              ['*すぐに*', '1'],
              ['ばめんで　*つかいわける*'],
            ],
          },
        ],
        quiz: [
          {
            q: '「石の　上にも　三年」の　いみは？',
            choices: ['がまんづよく　つづければ　むくわれる', '石は　つめたい', '三年で　あきらめる'],
            answer: 0,
            explain: 'つめたい　石でも　三年　すわれば　あたたまる──しんぼうの　大切さを　いう。',
          },
          {
            q: '「百聞は　一見に　しかず」は　なにを　すすめて　いる？',
            choices: ['百回　聞く　こと', 'じっさいに　見る　こと', '本を　読む　こと'],
            answer: 1,
            explain: '百回　聞くより　一回　見る　ほうが　よく　わかる、と　いう　いみ。',
          },
        ],
      },
    ],
  },

  {
    key: 'jisho3',
    name: '国語じてんの　つかいかた',
    sub: 'ことばを　じぶんで　しらべる',
    icon: '📚',
    sprite: 'bookshelf',
    topics: [
      {
        key: 'basic',
        main: 'ならびかた',
        sub: '五十音じゅん',
        steps: [
          {
            heading: 'ことばの　じゅんばん',
            say: 'どの　じゅんに　ならぶ？',
            visual: { type: 'cards', items: [{ label: 'あさ', kind: 'key' }, { label: 'あし', kind: 'key' }, { label: 'あせ', kind: 'key' }, { label: 'あそび', kind: 'key' }] },
            taps: [
              ['1文字めは　みんな　*あ*'],
              ['*2文字め*で　くらべる'],
              ['さ → し → す → *せ → そ*', '0-3'],
            ],
          },
          {
            heading: 'まぎらわしい　じゅんばん',
            visual: { type: 'cards', items: [{ label: 'はか', kind: 'key' }, { label: 'ばか', kind: 'key' }, { label: 'ぱか', kind: 'key' }] },
            taps: [
              ['*゛なし*が　先', '0'],
              ['つぎに　*゛*', '1'],
              ['さいごに　*゜*', '2'],
              ['大きい　字が　先', { type: 'cards', items: [{ label: 'やつ', kind: 'key' }, { label: '→' }, { label: 'やっつ', kind: 'key' }] }],
              ['ケーキは　*けえき*で　さがす', { type: 'cards', items: [{ label: 'ケーキ', kind: 'key' }, { label: '→' }, { label: 'けえき', kind: 'key' }] }],
            ],
          },
          {
            heading: 'もとの　形で　さがす',
            say: '「走った」は　のって　いない',
            visual: { type: 'cards', items: [{ label: '走った', kind: 'dim' }, { label: '→' }, { label: '走る', kind: 'key' }] },
            taps: [
              ['走った　→　*走る*', '1 2'],
              ['楽しかった　→　*楽しい*', { type: 'cards', items: [{ label: '楽しかった', kind: 'dim' }, { label: '→' }, { label: '楽しい', kind: 'key' }] }],
              ['*言いきりの　形*に　もどす'],
            ],
          },
          {
            heading: 'いみが　いくつも　ある',
            say: '①花　②鼻　どっち？',
            visual: { type: 'sentence', words: [{ text: '赤い　' }, { text: 'はな', kind: 'key' }, { text: 'が　さく。' }] },
            taps: [
              ['*①花*', '0'],
              ['これは　*②鼻*', { type: 'sentence', words: [{ text: 'ぞうの　' }, { text: 'はな', kind: 'key' }, { text: 'は　長い。' }] }],
              ['文に　*あてはめて*　えらぶ'],
            ],
          },
        ],
        quiz: [
          {
            q: '国語じてんで　先に　出て　くるのは　どっち？',
            choices: ['あさ', 'あし'],
            answer: 0,
            explain: '2文字めを　くらべる。「さ」は「し」より　前。',
          },
          {
            q: '「走った」を　しらべる　ときは　なにで　ひく？',
            choices: ['走った', '走る', '走り'],
            answer: 1,
            explain: '言いきりの　形「走る」で　のって　いる。',
          },
          {
            q: 'さきに　ならぶのは　どっち？',
            choices: ['はし', 'ばし'],
            answer: 0,
            explain: 'せい音（は）が　だく音（ば）より　先。',
          },
        ],
      },
    ],
  },

  // ============ さんすう ============
  {
    key: 'warizan3',
    name: 'わり算',
    sub: '同じ　数ずつ　分ける',
    icon: '➗',
    sprite: 'divide',
    topics: [
      {
        key: 'imi',
        main: 'わり算とは',
        sub: '2つの　分けかた',
        steps: [
          {
            heading: '12こを　3人で',
            say: '同じ　数ずつ　分けよう',
            visual: { type: 'dots', rows: [[{ n: 12, label: '12こ', per: 6 }]] },
            taps: [
              ['同じ　数ずつ　分ける', { type: 'dots', rows: [[{ n: 4, label: '1人ぶん', per: 2 }, { n: 4, label: '1人ぶん', per: 2 }, { n: 4, label: '1人ぶん', per: 2 }]] }],
              ['1人ぶんは　*4こ*'],
              ['12 ÷ 3 ＝ *4*'],
            ],
          },
          {
            heading: '12 ÷ 3',
            say: '3に　何を　かけると　12？',
            visual: { type: 'blocks', rows: 3, cols: 4, filled: 0 },
            taps: [
              ['3 × *4* ＝ 12', { type: 'blocks', rows: 3, cols: 4, filled: 12 }],
              ['だから　12 ÷ 3 ＝ *4*'],
              ['*九九*で　見つける'],
            ],
          },
          {
            heading: '2つの　分けかた',
            say: '3人に　分ける',
            visual: { type: 'dots', rows: [[{ n: 4, label: '1人ぶん', per: 2 }, { n: 4, label: '1人ぶん', per: 2 }, { n: 4, label: '1人ぶん', per: 2 }]] },
            taps: [
              ['1人ぶんは　*4こ*'],
              ['3こずつなら', { type: 'dots', rows: [[{ n: 3, label: '1人', per: 2 }, { n: 3, label: '1人', per: 2 }, { n: 3, label: '1人', per: 2 }, { n: 3, label: '1人', per: 2 }]] }],
              ['*4人*に　分けられる'],
              ['しきは　*同じ*　12 ÷ 3'],
            ],
          },
          {
            heading: '0と　1の　わり算',
            visual: { type: 'stack', items: [{ type: 'text', text: '5 ÷ 1 ＝ 5', big: true }, { type: 'text', text: '5 ÷ 5 ＝ 1', big: true }, { type: 'text', text: '0 ÷ 5 ＝ 0', big: true }] },
            taps: [
              ['1人で　*ぜんぶ*', '0'],
              ['5人で　*1こずつ*', '1'],
              ['分ける　ものが　*ない*', '2'],
              ['*0では　われない*'],
            ],
          },
        ],
        quiz: [
          {
            q: '18このあめを　6人で　同じ数ずつ　分けると、1人ぶんは？',
            visual: { type: 'dots', rows: [[{ n: 18, per: 6 }]] },
            choices: ['2こ', '3こ', '4こ'],
            answer: 1,
            explain: '6 × 3 = 18　だから　18 ÷ 6 = 3。',
          },
          {
            q: '24 ÷ 8 の　こたえは？',
            visual: { type: 'dots', rows: [[{ n: 24, per: 8 }]] },
            choices: ['2', '3', '4'],
            answer: 1,
            explain: '8 × 3 = 24　なので　3。',
          },
          {
            q: 'できない　計算は　どれ？',
            choices: ['0 ÷ 7', '7 ÷ 0', '7 ÷ 7'],
            answer: 1,
            explain: '0 で　わる　ことは　できない。',
          },
        ],
      },
    ],
  },

  {
    key: 'amari3',
    name: 'あまりの　ある　わり算',
    sub: 'わりきれない　とき',
    icon: '➗',
    sprite: 'divide',
    topics: [
      {
        key: 'basic',
        main: 'あまりを　出す',
        sub: 'わりきれない　とき',
        steps: [
          {
            heading: '14こを　3人で',
            say: '分けきれるかな',
            visual: { type: 'dots', rows: [[{ n: 14, label: '14こ', per: 7 }]] },
            taps: [
              ['4こずつ　分けると', { type: 'dots', rows: [[{ n: 4, label: '1人ぶん', per: 2 }, { n: 4, label: '1人ぶん', per: 2 }, { n: 4, label: '1人ぶん', per: 2 }, { n: 2, kind: 'b', label: 'のこり', per: 2 }]] }],
              ['*2こ*　のこる'],
              ['14 ÷ 3 ＝ 4　*あまり　2*'],
            ],
          },
          {
            heading: 'あまりの　きまり',
            say: '3で　わると？',
            visual: { type: 'cards', items: [{ label: '12 ÷ 3', sub: 'あまり　0' }, { label: '13 ÷ 3', sub: 'あまり　1' }, { label: '14 ÷ 3', sub: 'あまり　2' }, { label: '15 ÷ 3', sub: 'あまり　0' }] },
            taps: [
              ['あまり　*0*', '0'],
              ['あまり　*1*', '1'],
              ['あまり　*2*', '2'],
              ['また　*0*', '3'],
              ['あまりは　*3より　小さい*'],
            ],
          },
          {
            heading: 'たしかめる',
            say: '14 ÷ 3 ＝ 4　あまり　2',
            visual: { type: 'dots', rows: [[{ n: 4, per: 2 }, { n: 4, per: 2 }, { n: 4, per: 2 }, '＋', { n: 2, kind: 'b', label: 'あまり', per: 2 }]] },
            taps: [
              ['3 × 4 ＝ *12*', '0-2'],
              ['あまり　2を　たす', '3 4'],
              ['*14*に　もどれば　せいかい'],
            ],
          },
          {
            heading: '14人が　3人乗りに　乗る',
            say: '車は　何だい？',
            visual: { type: 'dots', rows: [[{ n: 3, label: '1だい', per: 3 }, { n: 3, label: '1だい', per: 3 }, { n: 3, label: '1だい', per: 3 }, { n: 3, label: '1だい', per: 3 }, { n: 2, kind: 'b', frame: 3, per: 3 }]] },
            taps: [
              ['4だいで　12人', '0-3'],
              ['*2人*　のこる', '4'],
              ['もう　1だい　いる　→　*5だい*'],
            ],
          },
        ],
        quiz: [
          {
            q: '25 ÷ 4 の　こたえは？',
            visual: { type: 'dots', rows: [[{ n: 25, per: 10 }]] },
            choices: ['6 あまり 1', '6 あまり 2', '5 あまり 5'],
            answer: 0,
            explain: '4 × 6 = 24、のこりは 1。あまりは わる数4より 小さい。',
            explainVisual: { type: 'dots', rows: [
              [
                { n: 4, per: 2, label: undefined },
                { n: 4, per: 2, label: undefined },
                { n: 4, per: 2, label: undefined },
                { n: 4, per: 2, label: undefined },
                { n: 4, per: 2, label: undefined },
                { n: 4, per: 2, label: undefined },
                { n: 1, per: 1, kind: 'b', label: 'あまり' },
              ],
            ] },
          },
          {
            q: '「□ ÷ 5」の　あまりに　ならない　数は？',
            choices: ['0', '3', '5'],
            answer: 2,
            explain: 'あまりは　わる数より　小さい。5で　わる　ときの　あまりは　0〜4。',
          },
          {
            q: '23人が　4人乗りの　車で　出かけます。車は　何だい　いる？',
            visual: { type: 'dots', rows: [[{ n: 23, per: 8, label: '23人' }]] },
            choices: ['5だい', '6だい', '7だい'],
            answer: 1,
            explain: '23 ÷ 4 = 5 あまり 3。のこりの3人にも　車が　いるので　6だい。',
            explainVisual: { type: 'dots', rows: [
              [
                { n: 4, per: 2 },
                { n: 4, per: 2 },
                { n: 4, per: 2 },
                { n: 4, per: 2 },
                { n: 4, per: 2 },
                { n: 3, frame: 4, per: 2, kind: 'b', label: '6だいめ' },
              ],
            ] },
          },
        ],
      },
    ],
  },

  {
    key: 'ookiiHissan3',
    name: '大きい数の　ひっ算',
    sub: '3けた・4けたの　たし算ひき算',
    icon: '✏️',
    sprite: 'calculator',
    topics: [
      {
        key: 'tashi',
        main: 'たし算',
        sub: 'くり上がりが　2回',
        steps: [
          {
            heading: '365 ＋ 278',
            say: 'くらいを　たてに　そろえる',
            visual: { type: 'hissan', a: 365, b: 278, op: '+', step: 0 },
            taps: [
              ['5 ＋ 8 ＝ 13　*1くり上がる*', { type: 'hissan', a: 365, b: 278, op: '+', step: 1 }],
              ['1 ＋ 6 ＋ 7 ＝ 14　*1くり上がる*', { type: 'hissan', a: 365, b: 278, op: '+', step: 2 }],
              ['1 ＋ 3 ＋ 2 ＝ 6', { type: 'hissan', a: 365, b: 278, op: '+', step: 3 }],
              ['こたえは　*643*'],
            ],
          },
          {
            heading: '958 ＋ 647',
            say: '右から　じゅんに',
            visual: { type: 'hissan', a: 958, b: 647, op: '+', step: 0 },
            taps: [
              ['8 ＋ 7 ＝ 15', { type: 'hissan', a: 958, b: 647, op: '+', step: 1 }],
              ['1 ＋ 5 ＋ 4 ＝ 10', { type: 'hissan', a: 958, b: 647, op: '+', step: 2 }],
              ['1 ＋ 9 ＋ 6 ＝ 16', { type: 'hissan', a: 958, b: 647, op: '+', step: 3 }],
              ['千のくらいに　*1*', { type: 'hissan', a: 958, b: 647, op: '+', step: 4 }],
            ],
          },
        ],
        quiz: [
          {
            q: '365 + 278 は？',
            visual: { type: 'hissan', a: 365, b: 278, op: '+', step: 0 },
            choices: ['633', '643', '533'],
            answer: 1,
            explain: '一のくらい13、十のくらい14、百のくらい6 → 643。',
          },
          {
            q: '958 + 647 は　何けたの　数に　なる？',
            visual: { type: 'hissan', a: 958, b: 647, op: '+', step: 0 },
            choices: ['3けた', '4けた'],
            answer: 1,
            explain: '1605 で　4けた。百のくらいから　くり上がる。',
            explainVisual: { type: 'hissan', a: 958, b: 647, op: '+' },
          },
          {
            q: '十のくらいを　計算する　とき、わすれやすいのは？',
            visual: { type: 'hissan', a: 365, b: 278, op: '+', step: 1 },
            choices: ['くり上がりの　1を　たす　こと', 'こたえを　2でわる　こと'],
            answer: 0,
            explain: '下から　上がって　きた　1を　わすれずに　たす。',
          },
        ],
      },
      {
        key: 'hiki',
        main: 'ひき算',
        sub: '0を　またぐ　くり下がり',
        steps: [
          {
            heading: '502 − 268',
            say: '2から　8は　ひけない',
            visual: { type: 'hissan', a: 502, b: 268, op: '-', step: 0 },
            taps: [
              ['十のくらいは　0。*百のくらい*から　もらう'],
              ['12 − 8 ＝ *4*', { type: 'hissan', a: 502, b: 268, op: '-', step: 1 }],
              ['9 − 6 ＝ *3*', { type: 'hissan', a: 502, b: 268, op: '-', step: 2 }],
              ['4 − 2 ＝ *2*', { type: 'hissan', a: 502, b: 268, op: '-', step: 3 }],
              ['こたえは　*234*'],
            ],
          },
          {
            heading: 'たし算で　たしかめる',
            say: 'こたえ　＋　ひいた　数',
            visual: { type: 'hissan', a: 234, b: 268, op: '+', step: 0 },
            taps: [
              ['4 ＋ 8 ＝ 12', { type: 'hissan', a: 234, b: 268, op: '+', step: 1 }],
              ['1 ＋ 3 ＋ 6 ＝ 10', { type: 'hissan', a: 234, b: 268, op: '+', step: 2 }],
              ['1 ＋ 2 ＋ 2 ＝ 5', { type: 'hissan', a: 234, b: 268, op: '+', step: 3 }],
              ['*502*に　もどれば　せいかい'],
            ],
          },
        ],
        quiz: [
          {
            q: '502 − 268 は？',
            visual: { type: 'hissan', a: 502, b: 268, op: '-', step: 0 },
            choices: ['234', '244', '334'],
            answer: 0,
            explain: '0を　またいで　くり下がる。234 + 268 = 502 で　たしかめられる。',
          },
          {
            q: '十のくらいが　0で　かりられない　とき、どう　する？',
            choices: ['そのまま　計算する', 'もう　ひとつ　上の　くらいから　もらう'],
            answer: 1,
            explain: '百のくらいから　もらって、十のくらいを　10に　してから　わたす。',
            explainVisual: { type: 'hissan', a: 502, b: 268, op: '-', step: 1 },
          },
          {
            q: 'ひき算の　たしかめに　つかうのは？',
            choices: ['たし算', 'かけ算', 'わり算'],
            answer: 0,
            explain: 'こたえ＋ひいた数＝もとの数　に　なれば　せいかい。',
          },
        ],
      },
    ],
  },

  {
    key: 'kakeHissan3',
    name: 'かけ算の　ひっ算',
    sub: '2けた・3けた　×　1けた',
    icon: '✖️',
    sprite: 'calculator',
    topics: [
      {
        key: 'ikke',
        main: '×　1けた',
        sub: 'くり上がりに　注意',
        steps: [
          {
            heading: '23 × 4',
            say: '4は　一のくらいの　下',
            visual: { type: 'hissan', a: 23, b: 4, op: '×', step: 0 },
            taps: [
              ['3 × 4 ＝ 12　*1くり上がる*', { type: 'hissan', a: 23, b: 4, op: '×', step: 1 }],
              ['2 × 4 ＝ 8　*＋1*で　9', { type: 'hissan', a: 23, b: 4, op: '×', step: 2 }],
              ['こたえは　*92*'],
              ['*かけてから　たす*'],
            ],
          },
          {
            heading: '214 × 3',
            say: '右から　じゅんに',
            visual: { type: 'hissan', a: 214, b: 3, op: '×', step: 0 },
            taps: [
              ['4 × 3 ＝ 12', { type: 'hissan', a: 214, b: 3, op: '×', step: 1 }],
              ['1 × 3 ＝ 3　*＋1*で　4', { type: 'hissan', a: 214, b: 3, op: '×', step: 2 }],
              ['2 × 3 ＝ 6', { type: 'hissan', a: 214, b: 3, op: '×', step: 3 }],
              ['こたえは　*642*'],
            ],
          },
          {
            heading: '305 × 4',
            say: '0も　とばさない',
            visual: { type: 'hissan', a: 305, b: 4, op: '×', step: 0 },
            taps: [
              ['5 × 4 ＝ 20　*2くり上がる*', { type: 'hissan', a: 305, b: 4, op: '×', step: 1 }],
              ['0 × 4 ＝ 0　*＋2*で　2', { type: 'hissan', a: 305, b: 4, op: '×', step: 2 }],
              ['3 × 4 ＝ 12', { type: 'hissan', a: 305, b: 4, op: '×', step: 4 }],
              ['こたえは　*1220*'],
            ],
          },
        ],
        quiz: [
          {
            q: '23 × 4 は？',
            visual: { type: 'hissan', a: 23, b: 4, op: '×', step: 0 },
            choices: ['82', '92', '96'],
            answer: 1,
            explain: '3×4=12（2を書き1くり上げ）、2×4=8、8+1=9　→　92。',
            explainVisual: { type: 'tens', rows: [
              [
                { t: 2, o: 3, label: '23' },
                { t: 2, o: 3, label: '23' },
                { t: 2, o: 3, label: '23' },
                { t: 2, o: 3, label: '23' },
              ],
            ] },
          },
          {
            q: '214 × 3 は？',
            visual: { type: 'hissan', a: 214, b: 3, op: '×', step: 0 },
            choices: ['642', '632', '742'],
            answer: 0,
            explain: '4×3=12、1×3=3に1をたして4、2×3=6　→　642。',
          },
          {
            q: 'ひっ算で　正しい　じゅんばんは？',
            choices: ['かけて　から　くり上がりを　たす', 'くり上がりを　たして　から　かける'],
            answer: 0,
            explain: '先に　たして　しまうと　こたえが　大きく　なりすぎる。',
          },
          {
            q: '5 × 4 の　くり上がりは　いくつ？',
            choices: ['1', '2', '0'],
            answer: 1,
            explain: '20に　なるので　くり上がりは　2。かけ算では　1とは　かぎらない。',
            explainVisual: { type: 'hissan', a: 305, b: 4, op: '×', step: 1 },
          },
        ],
      },
    ],
  },

  {
    key: 'shousuu3',
    name: '小数',
    sub: '1より　小さい　はしたの　数',
    icon: '🔢',
    sprite: 'abacus',
    topics: [
      {
        key: 'basic',
        main: '小数とは',
        sub: '0.1 の　いくつぶん',
        steps: [
          {
            heading: '0.1',
            say: '1L',
            visual: { type: 'kasa', rows: [[{ v: 'L', fill: 10, size: 130, marks: { 10: '1L' } }]] },
            taps: [
              ['10に　分けた　1つぶん', { type: 'kasa', rows: [[{ v: 'L', fill: 1, size: 130, marks: { 10: '1L' } }]] }],
              ['これが　*0.1L*'],
              ['「*れいてんいち*」と　読む'],
            ],
          },
          {
            heading: '0.1の　いくつぶん',
            say: '1ますが　0.1',
            visual: { type: 'tape', max: 12, rows: [{ segs: [{ w: 1, label: '', kind: 'a' }] }] },
            taps: [
              ['3つで　*0.3*', { type: 'tape', max: 12, rows: [{ segs: [{ w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }] }] }],
              ['8つで　*0.8*', { type: 'tape', max: 12, rows: [{ segs: [{ w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }] }] }],
              ['10こで　*1*', { type: 'tape', max: 12, rows: [{ segs: [{ w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }] }] }],
              ['12こで　*1.2*', { type: 'tape', max: 12, rows: [{ segs: [{ w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'b' }, { w: 1, label: '', kind: 'b' }] }] }],
            ],
          },
          {
            heading: 'どちらが　大きい？',
            say: '0.7と　1.3',
            visual: { type: 'numberline', min: 0, max: 2, step: 0.5, marks: [{ at: 0.7, label: '0.7', kind: 'dim' }, { at: 1.3, label: '1.3', kind: 'key' }] },
            taps: [
              ['*右*に　ある　ほうが　大きい'],
              ['*1.3*が　大きい'],
            ],
          },
          {
            heading: '1.4 ＋ 0.3',
            visual: { type: 'kasa', rows: [[{ v: 'L', fill: 10, size: 84, label: '1L' }, { v: 'L', fill: 4, size: 84, label: '0.4L' }]] },
            taps: [
              ['0.3Lを　たす', { type: 'kasa', rows: [[{ v: 'L', fill: 10, size: 84, label: '1L' }, { v: 'L', fill: 7, size: 84, label: '0.7L' }]] }],
              ['こたえは　*1.7*'],
              ['ひっ算は　*小数点*を　そろえる', { type: 'text', text: '  1.4\n+ 0.3\n= 1.7', mono: true }],
            ],
          },
        ],
        quiz: [
          {
            q: '0.1が　7こぶんの　数は？',
            visual: { type: 'tape', rows: [{ top: '1', d: 10, n: 7 }] },
            choices: ['0.7', '7.0', '0.07'],
            answer: 0,
            explain: '0.1 × 7 ＝ 0.7。',
          },
          {
            q: '大きいのは　どっち？',
            choices: ['0.9', '1.2'],
            answer: 1,
            explain: '1.2 は　1より　大きい。0.9 は　1より　小さい。',
            explainVisual: { type: 'numberline', min: 0, max: 2, step: 0.5, marks: [{ at: 0.9, label: '0.9' }, { at: 1.2, label: '1.2', kind: 'key' }] },
          },
          {
            q: '2.5 + 1.3 は？',
            visual: { type: 'kasa', rows: [
              [
                { v: 'L', size: 48, fill: 10, label: '　' },
                { v: 'L', size: 48, fill: 10, label: '　' },
                { v: 'L', size: 48, fill: 5, label: '2.5L' },
              ],
              ['＋', { v: 'L', size: 48, fill: 10, label: '　' }, { v: 'L', size: 48, fill: 3, label: '1.3L' }],
            ] },
            choices: ['3.8', '3.5', '38'],
            answer: 0,
            explain: '小数点を　そろえて　たす。2.5 + 1.3 = 3.8。',
          },
        ],
      },
    ],
  },

  {
    key: 'bunsuu3',
    name: '分数',
    sub: '同じ　大きさに　分けた　いくつぶん',
    icon: '🍰',
    sprite: 'cake',
    topics: [
      {
        key: 'basic',
        main: '分数とは',
        sub: '分母と　分子',
        steps: [
          {
            heading: '4分の1',
            say: '1まいの　ピザ',
            visual: { type: 'pie', items: [{ segs: [{ p: 100, kind: 'b' }] }] },
            taps: [
              ['同じ　大きさに　*4つ*に　分ける', { type: 'pie', items: [{ n: 0, d: 4 }] }],
              ['1つぶんが　*4分の1*', { type: 'stack', items: [{ type: 'pie', items: [{ n: 1, d: 4 }] }, { type: 'fraction', n: 1, d: 4 }] }],
            ],
          },
          {
            heading: '分母と　分子',
            visual: { type: 'stack', items: [{ type: 'tape', max: null, rows: [{ segs: [{ w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'x' }, { w: 1, label: '', kind: 'x' }] }] }, { type: 'fraction', n: 3, d: 5 }] },
            taps: [
              ['*5つ*に　分けた　→　下は　分母', '6'],
              ['*3つぶん*　→　上は　分子', '5'],
              ['これが　*5分の3*'],
            ],
          },
          {
            heading: '1に　なる　分数',
            say: '4分の1',
            visual: { type: 'pie', items: [{ n: 1, d: 4 }] },
            taps: [
              ['*4分の2*', { type: 'pie', items: [{ n: 2, d: 4 }] }],
              ['*4分の3*', { type: 'pie', items: [{ n: 3, d: 4 }] }],
              ['4分の4　＝　*1*', { type: 'pie', items: [{ n: 4, d: 4 }] }],
            ],
          },
          {
            heading: 'どちらが　大きい？',
            visual: { type: 'stack', items: [{ type: 'tape', max: null, rows: [{ segs: [{ w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'x' }, { w: 1, label: '', kind: 'x' }, { w: 1, label: '', kind: 'x' }] }] }, { type: 'tape', max: null, rows: [{ segs: [{ w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'a' }, { w: 1, label: '', kind: 'x' }] }] }] },
            taps: [
              ['上は　5分の*2*'],
              ['下は　5分の*4*'],
              ['分母が　同じなら　*分子*で　くらべる'],
              ['*5分の4*が　大きい'],
            ],
          },
        ],
        quiz: [
          {
            q: '「5つに　分けた　2つぶん」を　あらわす　分数は？',
            visual: { type: 'tape', rows: [{ d: 5, n: 2 }] },
            choices: ['2/5', '5/2'],
            answer: 0,
            explain: '下（分母）が　分けた　数、上（分子）が　いくつぶん。',
          },
          {
            q: '1に　なるのは　どれ？',
            choices: ['3/4', '4/4', '4/3'],
            answer: 1,
            explain: '分母と　分子が　同じ　ときは　1。',
            visual: { type: 'pie', items: [{ n: 3, d: 4, label: '3/4' }, { n: 4, d: 4, label: '4/4' }, { n: 4, d: 3, label: '4/3' }] },
          },
          {
            q: '大きいのは　どっち？',
            choices: ['3/7', '5/7'],
            answer: 1,
            explain: '分母が　同じなら　分子が　大きい　ほうが　大きい。',
            visual: { type: 'tape', rows: [{ label: '3/7', d: 7, n: 3 }, { label: '5/7', d: 7, n: 5 }] },
          },
        ],
      },
    ],
  },

  {
    key: 'omosa3',
    name: '重さ',
    sub: 'g・kg・t',
    icon: '⚖️',
    sprite: 'scale',
    topics: [
      {
        key: 'basic',
        main: 'たんい',
        sub: 'g・kg・t',
        steps: [
          {
            heading: '重さの　たんい',
            visual: { type: 'cards', items: [{ label: '1g', sub: '1円玉　1まい', kind: 'key' }, { label: '1kg', sub: '牛にゅう　1L', kind: 'shugo' }, { label: '1t', sub: '自動車　1だい', kind: 'jutsugo' }] },
            taps: [
              ['*1g*　グラム', '0'],
              ['*1kg*　キログラム', '1'],
              ['*1t*　トン', '2'],
            ],
          },
          {
            heading: '1kgは　何g？',
            visual: { type: 'tape', max: 10, rows: [{ segs: [{ w: 1, label: '100' }, { w: 1, label: '100' }, { w: 1, label: '100' }, { w: 1, label: '100' }, { w: 1, label: '100' }, { w: 1, label: '100' }, { w: 1, label: '100' }, { w: 1, label: '100' }, { w: 1, label: '100' }, { w: 1, label: '100' }] }] },
            taps: [
              ['100gが　*10こ*', '0-9'],
              ['1kg　＝　*1000g*'],
              ['1t　＝　*1000kg*'],
            ],
          },
          {
            heading: 'はかりを　読む',
            say: 'ものを　のせるよ',
            visual: { type: 'scale', max: 1000, step: 200, minor: 100, at: 0, unit: 'g' },
            taps: [
              ['大きい　目もりは　*200g*', { type: 'scale', max: 1000, step: 200, minor: 100, at: 200, unit: 'g' }],
              ['*400g*', { type: 'scale', max: 1000, step: 200, minor: 100, at: 400, unit: 'g' }],
              ['はりは　*600g*', { type: 'scale', max: 1000, step: 200, minor: 100, at: 600, unit: 'g' }],
            ],
          },
          {
            heading: '1kg200g ＋ 800g',
            say: 'たんいを　そろえる',
            visual: { type: 'tape', max: 2000, rows: [{ segs: [{ w: 1200, label: '1200g' }, { w: 800, label: '800g', kind: 'b' }] }] },
            taps: [
              ['gに　なおす　→　*1200g*', '0'],
              ['800gを　たす', '1'],
              ['2000g　＝　*2kg*'],
            ],
          },
        ],
        quiz: [
          {
            q: '1kg は　何g？',
            choices: ['100g', '1000g', '10000g'],
            answer: 1,
            explain: '1kg = 1000g。',
            explainVisual: { type: 'scale', max: 1000, step: 200, minor: 100, at: 1000, unit: 'g', label: '1kg ＝ 1000g' },
          },
          {
            q: '2kg 500g は　何g？',
            visual: { type: 'tape', rows: [{ segs: [{ w: 1000, label: '1kg' }, { w: 1000, label: '1kg' }, { w: 500, label: '500g', kind: 'b' }] }] },
            choices: ['250g', '2500g', '2050g'],
            answer: 1,
            explain: '2kg = 2000g。それに 500g を たして 2500g。',
            explainVisual: { type: 'tape', rows: [{ segs: [{ w: 1000, label: '1000g' }, { w: 1000, label: '1000g' }, { w: 500, label: '500g', kind: 'b' }] }] },
          },
          {
            q: '自動車の　重さを　あらわすのに　ちょうど　よい　たんいは？',
            choices: ['g', 'kg', 't'],
            answer: 2,
            explain: 'とても　重い　ものは　t（トン）で　あらわす。',
          },
        ],
      },
    ],
  },

  {
    key: 'enKyu3',
    name: '円と　球',
    sub: '中心・半径・直径',
    icon: '⭕',
    sprite: 'compass',
    topics: [
      {
        key: 'basic',
        main: '円',
        sub: '中心と　半径',
        steps: [
          {
            heading: '円',
            visual: { type: 'geo', w: 150, h: 140, items: [['c', 75, 70, 62, 'pale']] },
            taps: [
              ['まん中が　*中心*', [['c', 75, 70, 4]]],
              ['中心からは　*どこも　同じ　長さ*', [['l', 75, 70, 137, 70], ['l', 75, 70, 106, 124], ['l', 75, 70, 44, 124], ['l', 75, 70, 13, 70], ['l', 75, 70, 44, 16], ['l', 75, 70, 106, 16]]],
            ],
          },
          {
            heading: '半径と　直径',
            visual: { type: 'geo', w: 150, h: 140, items: [['c', 75, 70, 62, 'pale'], ['c', 75, 70, 3, 'dark']] },
            taps: [
              ['中心から　まわりまで　*半径*', [['l', 75, 70, 137, 70]]],
              ['はしから　はしまで　*直径*', [['l', 13, 70, 137, 70]]],
              ['直径は　半径の　*2つぶん*', [['l', 13, 70, 75, 70], ['l', 75, 70, 137, 70]], 'つ'],
            ],
          },
          {
            heading: 'コンパス',
            visual: { type: 'geo', w: 196, h: 150, items: [['l', 84, 14, 80, 86, 'bold'], ['l', 84, 14, 136, 86, 'bold'], ['c', 84, 14, 5, 'dark']] },
            taps: [
              ['*はり*を　中心に　さす', [['c', 80, 86, 5]]],
              ['ひらいた　長さが　*半径*', [['l', 80, 86, 136, 86]]],
              ['*まわす*と　円', [['c', 80, 86, 56]]],
            ],
          },
          {
            heading: '球',
            visual: { type: 'geo', w: 150, h: 125, items: [['c', 75, 62, 52, 'a'], ['d', 'M23 62A52 15 0 0 0 127 62', 'none']] },
            taps: [
              ['ボールの　形が　*球*', 'i0'],
              ['切り口は　*円*', [['d', 'M23 62A52 15 0 0 0 127 62A52 15 0 0 0 23 62']]],
              ['*まん中*で　切ると　いちばん　大きい'],
            ],
          },
        ],
        quiz: [
          {
            q: '半径が　4cmの　円の　直径は？',
            visual: { type: 'geo', glow: [['半径が　2つで　直径', ['i1', ['l', 15, 70, 75, 70]], '本']], w: 150, h: 140, items: [['c', 75, 70, 60, 'pale'], ['l', 75, 70, 135, 70, 'hot'], ['c', 75, 70, 3, 'dark'], ['t', 105, 56, '4cm']] },
            choices: ['2cm', '8cm', '16cm'],
            answer: 1,
            explain: '直径は　半径の　2ばい。4 × 2 = 8cm。',
          },
          {
            q: '直径が　10cmの　円の　半径は？',
            visual: { type: 'geo', glow: [['直径', 'i1'], ['半径は　直径の　半分', [['l', 75, 70, 135, 70]]]], w: 150, h: 140, items: [['c', 75, 70, 60, 'pale'], ['l', 15, 70, 135, 70, 'hot'], ['c', 75, 70, 3, 'dark'], ['t', 75, 54, '10cm']] },
            choices: ['5cm', '20cm'],
            answer: 0,
            explain: '半径は　直径の　半分。10 ÷ 2 = 5cm。',
          },
          {
            q: '球を　まん中で　切った　ときの　切り口は？',
            visual: { type: 'geo', glow: [['まん中の　切り口', [['d', 'M15 58A50 15 0 0 0 115 58A50 15 0 0 0 15 58']]]], w: 130, h: 120, items: [['c', 65, 58, 50, 'a'], ['d', 'M15 58A50 15 0 0 0 115 58', 'none'], ['l', 2, 58, 128, 58, 'hot dash']] },
            choices: ['いちばん　小さい　円', 'いちばん　大きい　円', '四角'],
            answer: 1,
            explain: 'まん中（中心を　通る）で　切った　ときが　いちばん　大きい　円に　なる。',
          },
        ],
      },
    ],
  },

  {
    key: 'shikibun3',
    name: '□を　つかった　式',
    sub: 'わからない　数を　□に　する',
    icon: '🔲',
    sprite: 'notebook',
    topics: [
      {
        key: 'basic',
        main: '□を　もとめる',
        sub: 'ぎゃくの　計算',
        steps: [
          {
            heading: '□ ＋ 5 ＝ 12',
            say: '□は　いくつ？',
            visual: { type: 'tape', max: 12, rows: [{ segs: [{ w: 7, label: '□', kind: 'x' }, { w: 5, label: '5' }] }, { segs: [{ w: 12, label: '12', kind: 'g' }] }] },
            taps: [
              ['ぜんぶで　*12*', '2'],
              ['12から　5を　ひく'],
              ['□は　*7*', { type: 'tape', max: 12, rows: [{ segs: [{ w: 7, label: '7', kind: 'b' }, { w: 5, label: '5' }] }, { segs: [{ w: 12, label: '12', kind: 'g' }] }] }],
              ['たし算の　ぎゃくは　*ひき算*'],
            ],
          },
          {
            heading: '□ × 4 ＝ 20',
            say: '□は　いくつ？',
            visual: { type: 'tape', max: 4, rows: [{ segs: [{ w: 1, label: '□', kind: 'x' }, { w: 1, label: '□', kind: 'x' }, { w: 1, label: '□', kind: 'x' }, { w: 1, label: '□', kind: 'x' }] }, { segs: [{ w: 4, label: '20', kind: 'g' }] }] },
            taps: [
              ['ぜんぶで　*20*', '4'],
              ['20 ÷ 4 ＝ 5'],
              ['□は　*5*', { type: 'tape', max: 4, rows: [{ segs: [{ w: 1, label: '5', kind: 'b' }, { w: 1, label: '5', kind: 'b' }, { w: 1, label: '5', kind: 'b' }, { w: 1, label: '5', kind: 'b' }] }, { segs: [{ w: 4, label: '20', kind: 'g' }] }] }],
              ['かけ算の　ぎゃくは　*わり算*'],
            ],
          },
          {
            heading: 'たしかめる',
            say: '□は　7？',
            visual: { type: 'text', text: '□ ＋ 5 ＝ 12', big: true },
            taps: [
              ['□に　7を　入れる', { type: 'text', text: '7 ＋ 5 ＝ 12', big: true }],
              ['*12*に　なった！　せいかい'],
            ],
          },
        ],
        quiz: [
          {
            q: '□ + 8 = 15 の　□は？',
            visual: { type: 'tape', rows: [{ top: '15', segs: [{ w: 7, label: '□', kind: 'x' }, { w: 8, label: '8' }] }] },
            choices: ['7', '23', '8'],
            answer: 0,
            explain: '15 − 8 = 7。',
          },
          {
            q: '□ × 6 = 42 の　□は？',
            visual: { type: 'tape', rows: [
              { top: '42', segs: [
                { w: 1, label: '□', kind: 'x' },
                { w: 1, label: '□', kind: 'x' },
                { w: 1, label: '□', kind: 'x' },
                { w: 1, label: '□', kind: 'x' },
                { w: 1, label: '□', kind: 'x' },
                { w: 1, label: '□', kind: 'x' },
              ] },
            ] },
            choices: ['6', '7', '8'],
            answer: 1,
            explain: '42 ÷ 6 = 7。',
          },
          {
            q: '□ ÷ 4 = 9 の　□は？',
            visual: { type: 'tape', rows: [
              { top: '□', segs: [{ w: 1, label: '9' }, { w: 1, label: '9' }, { w: 1, label: '9' }, { w: 1, label: '9' }] },
            ] },
            choices: ['36', '13', '2'],
            answer: 0,
            explain: 'わり算の　ぎゃくは　かけ算。9 × 4 = 36。',
          },
        ],
      },
    ],
  },

  {
    key: 'graph3',
    name: '表と　ぼうグラフ',
    sub: '数を　見やすく　まとめる',
    icon: '📊',
    sprite: 'chart',
    topics: [
      {
        key: 'basic',
        main: 'よみかた',
        sub: '目もりに　注意',
        steps: [
          {
            heading: '表',
            say: 'すきな　くだもの',
            visual: { type: 'table', head: ['くだもの', '人数'], rows: [['りんご', '8'], ['みかん', '5'], ['ぶどう', '3'], ['ごうけい', '16']] },
            taps: [
              ['りんごは　*8人*', '0'],
              ['みかんは　*5人*', '1'],
              ['ぶどうは　*3人*', '2'],
              ['*ごうけい*も　書く', '3'],
            ],
          },
          {
            heading: 'ぼうグラフ',
            say: '表を　グラフに　する',
            visual: { type: 'chart', kind: 'bar', labels: ['りんご', 'みかん', 'ぶどう'], values: [0, 0, 0], max: 10, step: 2, unit: '人' },
            taps: [
              ['りんごは　*8人*', { type: 'chart', kind: 'bar', labels: ['りんご', 'みかん', 'ぶどう'], values: [8, 0, 0], max: 10, step: 2, unit: '人' }],
              ['みかんは　*5人*', { type: 'chart', kind: 'bar', labels: ['りんご', 'みかん', 'ぶどう'], values: [8, 5, 0], max: 10, step: 2, unit: '人' }],
              ['ぶどうは　*3人*', { type: 'chart', kind: 'bar', labels: ['りんご', 'みかん', 'ぶどう'], values: [8, 5, 3], max: 10, step: 2, unit: '人' }],
              ['*ぼうの　長さ*で　くらべる'],
            ],
          },
          {
            heading: '1目もりは　いくつ？',
            say: 'さいしょに　見よう',
            visual: { type: 'chart', kind: 'bar', labels: ['1ぱん', '2はん', '3ぱん'], values: [0, 0, 0], max: 50, step: 10, unit: 'こ' },
            taps: [
              ['1目もりは　*10こ*'],
              ['1ぱんは　*20こ*', { type: 'chart', kind: 'bar', labels: ['1ぱん', '2はん', '3ぱん'], values: [20, 0, 0], max: 50, step: 10, unit: 'こ' }],
              ['2はんは　*30こ*', { type: 'chart', kind: 'bar', labels: ['1ぱん', '2はん', '3ぱん'], values: [20, 30, 0], max: 50, step: 10, unit: 'こ' }],
              ['3ぱんは　まん中　→　*45こ*', { type: 'chart', kind: 'bar', labels: ['1ぱん', '2はん', '3ぱん'], values: [20, 30, 45], max: 50, step: 10, unit: 'こ' }],
            ],
          },
          {
            heading: 'かく　じゅんばん',
            visual: { type: 'cards', items: [{ label: '①　表題', kind: 'key' }, { label: '②　目もり', kind: 'shugo' }, { label: '③　ぼう', kind: 'shushoku' }] },
            taps: [
              ['*表題*を　書く', '0'],
              ['たんいと　*目もり*を　きめる', '1'],
              ['*ぼう*を　かく', '2'],
            ],
          },
        ],
        quiz: [
          {
            q: '多い・少ないを　くらべるのに　いちばん　むいて　いるのは？',
            choices: ['ぼうグラフ', '文しょう', '絵'],
            answer: 0,
            explain: 'ぼうの　長さで　大きさを　くらべられる。',
            explainVisual: { type: 'chart', kind: 'bar', labels: ['りんご', 'みかん', 'ぶどう'], values: [8, 5, 3], max: 10, step: 2, unit: '人' },
          },
          {
            q: 'グラフを　読む　とき、さいしょに　たしかめる　ことは？',
            visual: { type: 'chart', kind: 'bar', labels: ['りんご', 'みかん', 'ぶどう'], values: [80, 50, 30], max: 100, step: 20, unit: 'こ' },
            choices: ['色', '1目もりの　大きさ', 'ぼうの　はば'],
            answer: 1,
            explain: '1目もりが　いくつかで　読みとる　数が　かわる。',
          },
        ],
      },
    ],
  },

  {
    key: 'byou3',
    name: '時間と　秒',
    sub: '秒・分・時間の　計算',
    icon: '⏱',
    sprite: 'hourglass',
    topics: [
      {
        key: 'basic',
        main: 'たんい',
        sub: '秒・分・時間',
        steps: [
          {
            heading: '1分　＝　60秒',
            say: 'いちばん　細い　はり',
            visual: { type: 'clock', items: [{ s: 0 }] },
            taps: [
              ['*15秒*', { type: 'clock', items: [{ s: 15 }] }],
              ['*30秒*', { type: 'clock', items: [{ s: 30 }] }],
              ['1しゅうで　*60秒*', { type: 'clock', items: [{ s: 60 }] }],
              ['60秒　＝　*1分*'],
            ],
          },
          {
            heading: '40秒 ＋ 30秒',
            visual: { type: 'tape', max: 70, rows: [{ segs: [{ w: 40, label: '40秒' }, { w: 30, label: '30秒', kind: 'b' }] }, { segs: [{ w: 60, label: '1分', kind: 'g' }, { w: 10, label: '10秒', kind: 'b' }] }] },
            taps: [
              ['あわせて　*70秒*', '0 1'],
              ['*60秒*で　1分', '2'],
              ['1分*10秒*', '3'],
              ['*60*で　くり上がる'],
            ],
          },
          {
            heading: 'かかった　時間',
            say: '9時15分に　出る',
            visual: { type: 'clock', items: [{ h: 9, m: 15, from: 15 }] },
            taps: [
              ['9時50分に　つく', { type: 'clock', items: [{ h: 9, m: 50, from: 15 }] }],
              ['かかった　時間は　*35分*'],
            ],
          },
          {
            heading: '時こくと　時間',
            visual: { type: 'clock', items: [{ h: 9, m: 15, from: 15 }] },
            taps: [
              ['はりが　さす　ときが　*時こく*'],
              ['すすんだ　長さが　*時間*', { type: 'clock', items: [{ h: 9, m: 50, from: 15 }] }],
              ['時こくは　*点*、時間は　*長さ*'],
            ],
          },
        ],
        quiz: [
          {
            q: '1分は　何秒？',
            choices: ['30秒', '60秒', '100秒'],
            answer: 1,
            explain: '1分 = 60秒。',
            explainVisual: { type: 'clock', items: [{ s: 60, label: '1しゅうで　60秒' }] },
          },
          {
            q: '90秒は　何分何秒？',
            visual: { type: 'tape', rows: [{ segs: [{ w: 90, label: '90秒' }] }] },
            choices: ['1分30秒', '9分', '1分9秒'],
            answer: 0,
            explain: '60秒で　1分。のこり　30秒。',
            explainVisual: { type: 'tape', rows: [{ segs: [{ w: 60, label: '1分（60秒）', kind: 'g' }, { w: 30, label: '30秒', kind: 'b' }] }] },
          },
          {
            q: '3時20分から　3時55分までは　何分間？',
            visual: { type: 'clock', items: [{ h: 3, m: 20, label: '3時20分' }, '→', { h: 3, m: 55, label: '3時55分' }] },
            choices: ['25分間', '35分間', '45分間'],
            answer: 1,
            explain: '55 − 20 = 35。35分間。',
            explainVisual: { type: 'clock', items: [{ h: 3, m: 55, from: 20, label: 'オレンジの　ところが　35分間' }] },
          },
        ],
      },
    ],
  },
];
