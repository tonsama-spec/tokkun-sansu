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
            heading: 'ことばを　くわしく　する　ことば',
            visual: { type: 'sentence', words: [
              { text: '犬が', kind: 'shugo' }, { text: '　' }, { text: '走る。', kind: 'jutsugo' },
            ] },
            body: 'これだけでも　文に　なるね。\nでも、どんな犬が、どのように　走るのかは　わからない。',
            point: 'しゅごと　じゅつごだけだと、ようすは　つたわらない。',
          },
          {
            heading: 'くわしく　して　みよう',
            visual: { type: 'sentence', words: [
              { text: '白い', kind: 'shushoku' }, { text: '　' },
              { text: '犬が', kind: 'shugo' }, { text: '　' },
              { text: '元気に', kind: 'shushoku' }, { text: '　' },
              { text: '走る。', kind: 'jutsugo' },
            ] },
            body: '「白い」は　犬を、「元気に」は　走るを　くわしく　して　いる。\nこのような　ことばを　しゅうしょくご（修飾語）と　いうよ。',
            point: 'しゅうしょくご＝ほかの　ことばを　くわしく　する　ことば。',
          },
          {
            heading: 'どの　ことばを　くわしく　して　いる？',
            visual: { type: 'table', head: ['しゅうしょくご', 'くわしく　する　あいて'], rows: [
              ['白い', '犬（どんな　犬？）'],
              ['元気に', '走る（どのように　走る？）'],
            ] },
            body: 'しゅうしょくごは　かならず「くわしく　する　あいて」を　もって　いる。\n「どんな？」「どのように？」と　きくと、つながりが　見つかるよ。',
            point: 'しゅうしょくごは　すぐ　あとの　ことばに　かかる　ことが　多い。',
          },
          {
            heading: 'いろいろな　しゅうしょくご',
            visual: { type: 'cards', items: [
              { label: 'きのう', sub: 'いつ', kind: 'shushoku' },
              { label: '公園で', sub: 'どこで', kind: 'shushoku' },
              { label: 'そっと', sub: 'どのように', kind: 'shushoku' },
              { label: '二ひきの', sub: 'いくつ', kind: 'shushoku' },
            ] },
            body: 'いつ・どこで・どのように・いくつ──\nこうした　ことばは　ぜんぶ　しゅうしょくご。文を　くわしく　して　いるよ。',
            point: '「いつ・どこで・どのように」は　しゅうしょくごの　合いことば。',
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
            heading: 'ものを　さす　ことば',
            visual: { type: 'cards', items: [
              { label: 'これ', sub: '近い', kind: 'key' },
              { label: 'それ', sub: 'あいての　近く' },
              { label: 'あれ', sub: 'どちらからも　遠い' },
              { label: 'どれ', sub: 'わからない' },
            ] },
            body: 'ものや　ばしょを　さししめす　ことばを「こそあどことば」と　いう。\nあたまの　音を　とって　こ・そ・あ・ど と　よぶよ。',
            point: 'こ＝近い／そ＝あいての近く／あ＝遠い／ど＝しつもん。',
          },
          {
            heading: 'きょりで　つかいわける',
            visual: { type: 'table', head: ['ばしょ', 'ことば'], rows: [
              ['自分の　近く', 'これ・ここ・この'],
              ['あいての　近く', 'それ・そこ・その'],
              ['どちらからも　遠い', 'あれ・あそこ・あの'],
              ['わからない', 'どれ・どこ・どの'],
            ] },
            body: '手に　もって　いる　ものは「これ」。\nあいてが　もって　いる　ものは「それ」。\nはなれた　ところに　あるのは「あれ」。',
            point: 'だれから　見て　近いかで　かわる。',
          },
          {
            heading: '前に　出た　ことばの　かわり',
            visual: { type: 'sentence', words: [
              { text: '公園で　ぼうしを　ひろった。', kind: 'dim' },
              { text: '　' },
              { text: 'それ', kind: 'key' },
              { text: 'を　交番に　とどけた。' },
            ] },
            body: 'こそあどことばは、前に　出て　きた　ことばの　かわりにも　なる。\n「それ」＝「ぼうし」。同じ　ことばを　くりかえさずに　すむね。',
            point: '文章の　中では「前に　出た　もの」を　さす　ことが　多い。',
          },
          {
            heading: 'なにを　さして　いるか　たしかめる',
            visual: { type: 'text', text: 'そこに　入れて　ね。', sub: '「そこ」って　どこ？' },
            body: 'こそあどことばが　出て　きたら、「なにを　さして　いる？」と　考える　くせを　つけよう。\n文章を　読む　ときの　大じな　コツだよ。',
            point: 'さして　いる　ものを　入れかえて　読んで　みると　たしかめられる。',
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
            heading: '漢字は　部分で　できて　いる',
            visual: { type: 'cards', items: [
              { label: '氵', sub: 'へん（左）', kind: 'key' },
              { label: '＋' },
              { label: '毎', sub: 'つくり（右）' },
              { label: '＝' },
              { label: '海', sub: 'うみ' },
            ] },
            body: '多くの　漢字は、いくつかの　部分が　組み合わさって　できて　いる。\n左がわの　部分を「へん」、右がわの　部分を「つくり」と　いうよ。',
            point: '左が　へん、右が　つくり。',
          },
          {
            heading: 'へんは　いみの　なかまを　あらわす',
            visual: { type: 'table', head: ['へん', 'いみ', 'れい'], rows: [
              ['氵（さんずい）', '水', '海・池・流'],
              ['木（きへん）', '木', '林・村・板'],
              ['亻（にんべん）', '人', '休・体・作'],
              ['糸（いとへん）', '糸', '紙・線・絵'],
            ] },
            body: '同じ　へんを　もつ　漢字は、いみの　なかまに　なって　いる　ことが　多い。\n「氵」が　つく　漢字は　水に　かんけいが　ある　ものばかりだね。',
            point: 'へんを　見ると、その　漢字の　だいたいの　いみが　わかる。',
          },
          {
            heading: 'ほかの　位置の　部分',
            visual: { type: 'table', head: ['名まえ', '位置', 'れい'], rows: [
              ['かんむり', '上', '空・雪・花'],
              ['あし', '下', '思・点・悲'],
              ['たれ', '上から左', '店・広・度'],
              ['にょう', '左から下', '近・遠・道'],
              ['かまえ', 'かこむ', '国・回・開'],
            ] },
            body: 'へん・つくりの　ほかにも、上・下・まわりに　つく　部分が　ある。\nそれぞれ　名まえが　ついて　いるよ。',
            point: '位置で　よび名が　かわる。',
          },
          {
            heading: '知らない　漢字を　よむ　ヒント',
            visual: { type: 'text', text: '鉄　銅　針', sub: 'ぜんぶ「金」の　なかま' },
            body: 'はじめて　見る　漢字でも、へんを　見れば　いみの　見当が　つく。\n「かねへん」なら　金ぞくに　かんけいが　ありそう、と　わかるね。',
            point: 'へんは　漢字の　道あんないに　なる。',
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
            heading: '5つの　母音（ぼいん）',
            visual: { type: 'cards', items: [
              { label: 'a', sub: 'あ', kind: 'key' },
              { label: 'i', sub: 'い', kind: 'key' },
              { label: 'u', sub: 'う', kind: 'key' },
              { label: 'e', sub: 'え', kind: 'key' },
              { label: 'o', sub: 'お', kind: 'key' },
            ] },
            body: 'ローマ字の　もとに　なるのが　この　5つ。\nあ・い・う・え・お　に　あたるよ。',
            point: 'まず　a i u e o を　おぼえる。',
          },
          {
            heading: '子音と　くみあわせる',
            visual: { type: 'table', head: ['', 'a', 'i', 'u', 'e', 'o'], rows: [
              ['k', 'ka か', 'ki き', 'ku く', 'ke け', 'ko こ'],
              ['s', 'sa さ', 'si し', 'su す', 'se せ', 'so そ'],
              ['t', 'ta た', 'ti ち', 'tu つ', 'te て', 'to と'],
            ] },
            body: '子音（k・s・t　など）の　あとに　母音を　つけると、\nかなの　音が　できあがる。',
            point: '子音　＋　母音　＝　かな　1文字。',
          },
          {
            heading: 'のばす音・つまる音',
            visual: { type: 'table', head: ['かな', 'ローマ字', 'きまり'], rows: [
              ['おかあさん', 'okâsan', '上に　^ を　つける'],
              ['がっこう', 'gakkô', '小さい「っ」は　子音を　かさねる'],
              ['きって', 'kitte', 'tt と　かさねる'],
            ] },
            body: 'のばす音は　母音の　上に「^」を　つける。\n小さい「っ」は　つぎの　子音を　2つ　かさねて　あらわすよ。',
            point: '「っ」＝　子音を　2こ　ならべる。',
          },
          {
            heading: '名まえや　地名は　大文字から',
            visual: { type: 'text', text: 'Tokyo　　Yamada　Taro', sub: 'さいしょの　文字を　大きく' },
            body: '人の　名まえや　地名を　書く　ときは、はじめの　文字を　大文字に　する。\nパソコンの　入力でも　つかうので、おぼえると　べんりだよ。',
            point: '名まえ・地名は　はじめが　大文字。',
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
            heading: 'そのままの　いみでは　ない　ことば',
            visual: { type: 'text', text: '手が　空く', sub: '手に　すきまが　できる……？' },
            body: '「手が　空く」は、手に　すきまが　できる　ことでは　ない。\n「ひまに　なる」と　いう　いみ。\nこういう　きまった　言いまわしを　かんようく（慣用句）と　いうよ。',
            point: 'ことばを　たして　も、もとの　いみとは　ちがう　いみに　なる。',
          },
          {
            heading: '体の　ことばを　つかう　もの',
            visual: { type: 'table', head: ['かんようく', 'いみ'], rows: [
              ['顔が　広い', '知りあいが　多い'],
              ['耳が　いたい', '弱点を　つかれて　つらい'],
              ['足を　あらう', 'わるい　ことを　やめる'],
              ['のどから　手が　出る', 'とても　ほしい'],
            ] },
            body: '体の　部分を　つかった　かんようくは　とても　多い。\nまるごと　おぼえて　しまうのが　早いよ。',
            point: '体の　ことば＋うごきで　きまった　いみに　なる。',
          },
          {
            heading: '生きものを　つかう　もの',
            visual: { type: 'table', head: ['かんようく', 'いみ'], rows: [
              ['ねこの　手も　かりたい', 'いそがしくて　人手が　ほしい'],
              ['馬が　合う', '気が　合う'],
              ['すずめの　なみだ', 'とても　少ない'],
            ] },
            body: '生きものの　ようすから　できた　かんようくも　ある。\nようすを　思いうかべると　おぼえやすい。',
            point: '絵を　思いうかべると　わすれにくい。',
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
            heading: 'むかしの　人の　ちえ',
            visual: { type: 'text', text: '急がば　まわれ' },
            body: 'ことわざは、むかしの　人の　けいけんから　できた　みじかい　教え。\n「急いで　いる　ときほど、あんぜんな　道を　えらんだ　ほうが　早い」と　いう　いみ。',
            point: 'ことわざ＝くらしの　中の　教えを　みじかく　したもの。',
          },
          {
            heading: 'よく　つかう　ことわざ',
            visual: { type: 'table', head: ['ことわざ', 'いみ'], rows: [
              ['石の　上にも　三年', 'しんぼうすれば　むくわれる'],
              ['七転び　八起き', '何度　しっぱいしても　立ち上がる'],
              ['ちりも　つもれば　山と　なる', '小さな　ことも　つみ重なれば　大きく　なる'],
              ['百聞は　一見に　しかず', '聞くより　見る　ほうが　たしか'],
            ] },
            body: 'どれも　みじかいけれど、大じな　ことを　いって　いる。\nいみを　知って　おくと、文章を　読む　ときに　役立つよ。',
            point: 'みじかい　ことばに　大きな　いみが　入って　いる。',
          },
          {
            heading: 'はんたいの　いみの　ことわざも　ある',
            visual: { type: 'cards', items: [
              { label: '急がば　まわれ', sub: 'ゆっくり　たしかに', kind: 'shugo' },
              { label: '善は　急げ', sub: 'よい　ことは　すぐに', kind: 'jutsugo' },
            ] },
            body: 'ことわざは　ばめんに　よって　つかいわける。\nはんたいの　ことを　いって　いる　ように　見える　ものも　あるよ。',
            point: 'どんな　ばめんで　つかうかが　大じ。',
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
            heading: 'ことばは　五十音じゅんに　ならぶ',
            visual: { type: 'cards', items: [
              { label: 'あさ', kind: 'key' },
              { label: 'あし' },
              { label: 'あせ' },
              { label: 'あそび' },
            ] },
            body: '国語じてんの　ことばは、あ・い・う・え・お……の　じゅんに　ならんで　いる。\n1文字めが　同じ　ときは、2文字めで　くらべるよ。',
            point: '1文字めが　同じなら　2文字め、それも　同じなら　3文字め。',
          },
          {
            heading: 'のばす音・小さい字の　じゅんばん',
            visual: { type: 'table', head: ['きまり', 'れい'], rows: [
              ['せい音　→　だく音　→　半だく音', 'はか　→　ばか　→　ぱか'],
              ['大きい字　→　小さい字', 'やつ　→　やっつ'],
              ['のばす音は　母音に　なおす', 'ケーキ　→　けえき　として　さがす'],
            ] },
            body: 'まぎらわしい　ところには　きまりが　ある。\nこれを　知って　いると、見つからない　ときに　たすかるよ。',
            point: 'せい音が　先、小さい字は　あと。',
          },
          {
            heading: 'かたちを　もとに　もどして　さがす',
            visual: { type: 'table', head: ['文の　中の　形', 'さがす　形'], rows: [
              ['走った', '走る'],
              ['楽しかった', '楽しい'],
              ['しずかで', 'しずかだ'],
            ] },
            body: 'うごきや　ようすを　あらわす　ことばは、かたちが　かわる。\nじてんには「言いきりの　形」で　のって　いるので、もどしてから　さがそう。',
            point: '「〜た」「〜て」は　言いきりの　形に　もどす。',
          },
          {
            heading: 'いみが　いくつも　ある　とき',
            visual: { type: 'text', text: 'はな', sub: '①花　②鼻' },
            body: '同じ　読みで　いみが　いくつも　ある　ことばは、①②③…と　分けて　書いて　ある。\n文に　当てはめて　みて、どの　いみか　えらぼう。',
            point: '文の　中で　しっくり　くる　いみを　えらぶ。',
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
            heading: '同じ　数ずつ　分ける',
            visual: { type: 'dots', rows: [
              [{ n: 12, per: 6, label: '12こ' }],
              ['▼'],
              [{ n: 4, per: 2, label: '1人ぶん' }, { n: 4, per: 2, label: '1人ぶん' }, { n: 4, per: 2, label: '1人ぶん' }],
            ] },
            body: 'クッキーが　12こ。3人で　同じ　数ずつ　分けると、1人ぶんは　何こに　なるかな。\nこれを　しきで　12 ÷ 3 と　書くよ。',
            point: 'わり算の　きごうは「÷」。',
          },
          {
            heading: 'こたえは　かけ算で　見つける',
            visual: { type: 'stack', items: [
              { type: 'blocks', rows: 3, cols: 4, filled: 12, label: '3 × 4 ＝ 12' },
              { type: 'text', text: '3 × □ = 12', sub: '□に 入るのが こたえ' },
            ] },
            body: '12 ÷ 3 の　こたえは、「3に　何を　かけると　12に　なるか」を　考えれば　わかる。\n3 × 4 = 12　だから、12 ÷ 3 = 4。',
            point: 'わり算は　九九を　さかさまに　つかう。',
          },
          {
            heading: '分けかたは　2しゅるい',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [
                ['3人に', { n: 4, per: 2, label: '4こ' }, { n: 4, per: 2, label: '4こ' }, { n: 4, per: 2, label: '4こ' }],
                [
                  '3こずつ',
                  { n: 3, per: 2, label: '1人' },
                  { n: 3, per: 2, label: '1人' },
                  { n: 3, per: 2, label: '1人' },
                  { n: 3, per: 2, label: '1人' },
                ],
              ] },
              { type: 'table', head: ['しゅるい', '聞きかた', 'れい'], rows: [
                ['等分（とうぶん）', '1人ぶんは　いくつ？', '12このあめを3人に'],
                ['包含（ほうがん）', '何人に　分けられる？', '12このあめを3こずつ'],
              ] },
            ] },
            body: '同じ　12 ÷ 3 でも、ばめんは　2つ　ある。\nどちらも　しきは　同じ。こたえの　いみだけが　ちがうよ。',
            point: 'しきは　同じでも、こたえの　たんいが　ちがう（4こ／4人）。',
          },
          {
            heading: '0 や 1 の　わり算',
            visual: { type: 'table', head: ['しき', 'こたえ', 'わけ'], rows: [
              ['5 ÷ 1', '5', '1人で　ぜんぶ'],
              ['5 ÷ 5', '1', '1人ぶんは　1こ'],
              ['0 ÷ 5', '0', '分ける　ものが　ない'],
            ] },
            body: '0 を　わると　こたえは　0。\nただし「0 で　わる」ことは　できないので　気を　つけて。',
            point: '0でわる　ことは　できない。',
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
            heading: 'ぴったり　分けられない　とき',
            visual: { type: 'dots', rows: [
              [{ n: 14, per: 7, label: '14こ' }],
              ['▼'],
              [
                { n: 4, per: 2, label: '1人ぶん' },
                { n: 4, per: 2, label: '1人ぶん' },
                { n: 4, per: 2, label: '1人ぶん' },
                { n: 2, per: 2, kind: 'b', label: 'あまり' },
              ],
            ] },
            body: '14こを　3人で　分けると、1人　4こずつで　2こ　のこる。\nこれを　14 ÷ 3 = 4 あまり 2　と　書くよ。',
            point: 'のこった　数が「あまり」。',
          },
          {
            heading: 'あまりは　わる数より　小さい',
            visual: { type: 'table', head: ['しき', 'こたえ', 'あまり'], rows: [
              ['14 ÷ 3', '4', '2'],
              ['15 ÷ 3', '5', '0'],
              ['16 ÷ 3', '5', '1'],
            ] },
            body: 'あまりが　わる数と　同じか　それより　大きく　なったら、まだ　分けられる。\n3で　わる　とき、あまりは　かならず　0・1・2　の　どれか。',
            point: 'あまり　＜　わる数。これが　たしかめの　きまり。',
          },
          {
            heading: 'たしかめの　しかた',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [
                [
                  { n: 4, per: 2, label: '4' },
                  { n: 4, per: 2, label: '4' },
                  { n: 4, per: 2, label: '4' },
                  '＋',
                  { n: 2, per: 2, kind: 'b', label: '2' },
                ],
              ] },
              { type: 'text', text: '3 × 4 + 2 = 14', sub: 'わる数 × こたえ ＋ あまり' },
            ] },
            body: '「わる数　×　こたえ　＋　あまり」が　もとの　数に　もどれば　せいかい。\nまちがいに　気づける　べんりな　方ほうだよ。',
            point: 'たしかめ算で　ミスが　へる。',
          },
          {
            heading: 'あまりを　どう　するか　考える',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [
                [
                  { n: 3, per: 3 },
                  { n: 3, per: 3 },
                  { n: 3, per: 3 },
                  { n: 3, per: 3 },
                  { n: 2, frame: 3, per: 3, kind: 'b', label: 'のこりの　2人' },
                ],
              ] },
              { type: 'table', head: ['もんだい', 'こたえ'], rows: [
                ['14人が　3人乗りの　車に　乗る', '5だい（あまりの2人にも　車がいる）'],
                ['14cmの　リボンから　3cmを　何本', '4本（あまりは　つかえない）'],
              ] },
            ] },
            body: 'おなじ「14 ÷ 3 ＝ 4 あまり 2」でも、ばめんに　よって　こたえかたが　かわる。\nあまりを　切りあげるか　すてるかを　考えよう。',
            point: '文しょうもんだいは、あまりの　あつかいに　気を　つける。',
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
            heading: 'けたを　そろえて　書く',
            visual: { type: 'hissan', a: 365, b: 278, op: '+', step: 0 },
            body: 'けたが　ふえても　やりかたは　同じ。\n一のくらいは　一のくらいの　下、十のくらいは　十のくらいの　下に　そろえて　書く。',
            point: 'まず　くらいを　たてに　そろえる。',
          },
          {
            heading: '① 一のくらい',
            visual: { type: 'hissan', a: 365, b: 278, op: '+', step: 1 },
            body: '5 ＋ 8 ＝ 13。\n一のくらいに　3を　書いて、くり上がりの　1を　十のくらいの　上に　小さく　書く。',
            point: '10を　こえたら　上の　くらいへ　1を　くり上げる。',
          },
          {
            heading: '② 十のくらい',
            visual: { type: 'hissan', a: 365, b: 278, op: '+', step: 2 },
            body: 'くり上がりの　1も　わすれずに　たす。\n1 ＋ 6 ＋ 7 ＝ 14。十のくらいに　4を　書いて、また　1を　くり上げる。',
            point: 'くり上がりの　1を　たしわすれない。',
          },
          {
            heading: '③ 百のくらい',
            visual: { type: 'hissan', a: 365, b: 278, op: '+', step: 3 },
            body: '1 ＋ 3 ＋ 2 ＝ 6。\nこたえは　643。くり上がりが　2回　つづいても　やりかたは　同じだね。',
            point: '右から　じゅんに　くりかえすだけ。',
          },
          {
            heading: 'こたえの　けたが　ふえる　とき',
            visual: { type: 'hissan', a: 958, b: 647, op: '+' },
            body: '百のくらいでも　くり上がると、こたえは　4けたに　なる。\n千のくらいに　1を　書けば　よい。',
            point: 'こたえが　1けた　ふえる　ことも　ある。',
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
            heading: 'けたを　そろえて　書く',
            visual: { type: 'hissan', a: 502, b: 268, op: '-', step: 0 },
            body: 'ひき算も　一のくらいから　じゅんに　計算する。\nでも　2から　8は　ひけないね。どう　しよう。',
            point: 'ひけない　ときは　上の　くらいから　かりる。',
          },
          {
            heading: '① 一のくらい（0を　またいで　かりる）',
            visual: { type: 'hissan', a: 502, b: 268, op: '-', step: 1 },
            body: '十のくらいは　0なので　かりられない。\nそこで　百のくらいから　かりて（5 → 4）、十のくらいを　10に　する。\nその　10から　1を　一のくらいへ　わたすので、十のくらいは　9。\n12 − 8 ＝ 4。',
            point: '0の　ところは、そのまた　上の　くらいから　かりる。',
          },
          {
            heading: '② 十のくらい',
            visual: { type: 'hissan', a: 502, b: 268, op: '-', step: 2 },
            body: '9 − 6 ＝ 3。\nもとの　0では　なく、書きかえた　9で　計算するよ。',
            point: 'ななめ線を　引いた　数は　つかわない。',
          },
          {
            heading: '③ 百のくらい',
            visual: { type: 'hissan', a: 502, b: 268, op: '-', step: 3 },
            body: '4 − 2 ＝ 2。\nこたえは　234。',
            point: '上に　書いた　新しい　数で　計算する。',
          },
          {
            heading: 'たし算で　たしかめる',
            visual: { type: 'hissan', a: 234, b: 268, op: '+' },
            body: 'ひき算の　こたえに　ひいた　数を　たすと、もとの　数に　もどる。\n234 ＋ 268 ＝ 502。ちゃんと　もどったね。',
            point: 'ひき算の　たしかめは　たし算。',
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
            choices: ['そのまま　計算する', 'もう　ひとつ　上の　くらいから　かりる'],
            answer: 1,
            explain: '百のくらいから　かりて、十のくらいを　10に　してから　わたす。',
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
            heading: 'かける数は　一のくらいの　下に',
            visual: { type: 'hissan', a: 23, b: 4, op: '×', step: 0 },
            body: 'かけ算の　ひっ算では、かける数（4）を　一のくらいの　下に　書く。\n計算は　たし算と　同じで　一のくらいから。',
            point: 'かける数は　一のくらいの　下に　そろえる。',
          },
          {
            heading: '① 一のくらい',
            visual: { type: 'hissan', a: 23, b: 4, op: '×', step: 1 },
            body: '3 × 4 ＝ 12。\n一のくらいに　2を　書いて、くり上がりの　1を　十のくらいの　上に　書く。',
            point: 'かけて　10を　こえたら　くり上げる。',
          },
          {
            heading: '② 十のくらい',
            visual: { type: 'hissan', a: 23, b: 4, op: '×', step: 2 },
            body: '2 × 4 ＝ 8。それに　くり上がりの　1を　たして　9。\nかけて　から　たす。この　じゅんばんが　大じ。',
            point: 'かけて　から　くり上がりを　たす（ぎゃくに　しない）。',
          },
          {
            heading: '3けた　×　1けた',
            visual: { type: 'hissan', a: 214, b: 3, op: '×' },
            body: 'けたが　ふえても　やりかたは　同じ。\n一・十・百　の　じゅんに　かけて　いく。',
            point: 'けたが　ふえても　右から　じゅんに。',
          },
          {
            heading: '0が　入る　とき・くり上がりが　大きい　とき',
            visual: { type: 'hissan', a: 305, b: 4, op: '×' },
            body: '5 × 4 ＝ 20　なので、くり上がりは　2。たし算と　ちがって　1とは　かぎらない。\n0の　くらいも　とばさずに　0 × 4 ＝ 0　に　くり上がりの　2を　たす。',
            point: 'かけ算の　くり上がりは　2や　3に　なる　ことも　ある。',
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
            heading: '1を　10に　分けた　1つぶん',
            visual: { type: 'stack', items: [
              { type: 'kasa', rows: [[{ v: 'L', fill: 1, label: '0.1L', marks: { "10": '1L' } }]] },
              { type: 'numberline', min: 0, max: 1, step: 0.1,
                marks: [{ at: 0.1, label: '0.1', kind: 'key' }] },
            ] },
            body: '1Lを　10に　分けた　1つぶんが　0.1L。\n「0.1」は「れいてんいち」と　読むよ。点は「小数点（しょうすうてん）」。',
            point: '0.1 ＝ 1を10こに　分けた　1こぶん。',
          },
          {
            heading: '0.1 が　いくつぶん　かで　読む',
            visual: { type: 'stack', items: [
              { type: 'tape', max: 20, rows: [
                { label: '0.3', segs: [{ w: 1 }, { w: 1 }, { w: 1 }] },
                { label: '0.8', segs: [{ w: 1 }, { w: 1 }, { w: 1 }, { w: 1 }, { w: 1 }, { w: 1 }, { w: 1 }, { w: 1 }] },
                { label: '1.2', segs: [
                  { w: 1 },
                  { w: 1 },
                  { w: 1 },
                  { w: 1 },
                  { w: 1 },
                  { w: 1 },
                  { w: 1 },
                  { w: 1 },
                  { w: 1 },
                  { w: 1 },
                  { w: 1, kind: 'b' },
                  { w: 1, kind: 'b' },
                ] },
              ] },
              { type: 'table', head: ['数', '0.1の　いくつぶん'], rows: [
                ['0.3', '3こぶん'],
                ['0.8', '8こぶん'],
                ['1.2', '12こぶん'],
              ] },
            ] },
            body: '小数は「0.1が　いくつぶん　あるか」で　考えると　わかりやすい。\n1.2 なら、1と　0.2　＝　0.1が　12こぶん。',
            point: '0.1の　いくつぶん　で　考える。',
          },
          {
            heading: '大小を　くらべる',
            visual: { type: 'numberline', min: 0, max: 2, step: 0.5,
              marks: [{ at: 0.7, label: '0.7' }, { at: 1.3, label: '1.3', kind: 'key' }] },
            body: '数直線に　のせると　どちらが　大きいか　ひとめで　わかる。\n右に　ある　ほうが　大きい　数だよ。',
            point: '数直線は　大小くらべの　味方。',
          },
          {
            heading: 'たし算・ひき算は　小数点を　そろえる',
            visual: { type: 'stack', items: [
              { type: 'kasa', rows: [
                [
                  { v: 'L', size: 64, fill: 10, label: '　' },
                  { v: 'L', size: 64, fill: 4, label: '1.4L' },
                  '＋',
                  { v: 'L', size: 64, fill: 3, label: '0.3L' },
                ],
                ['＝', { v: 'L', size: 64, fill: 10, label: '　' }, { v: 'L', size: 64, fill: 7, label: '1.7L' }],
              ] },
              { type: 'text', text: '  1.4\n+ 0.3\n=  1.7', mono: true },
            ] },
            body: 'ひっ算に　する　ときは、小数点を　たてに　そろえる。\nあとは　ふつうの　たし算・ひき算と　同じ。',
            point: '小数点を　そろえて　書くのが　いちばんの　コツ。',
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
            heading: '同じ　大きさに　分ける',
            visual: { type: 'stack', items: [
              { type: 'pie', items: [{ n: 1, d: 4 }] },
              { type: 'fraction', n: 1, d: 4, label: '4つに 分けた 1つぶん' },
            ] },
            body: '1まいの　ピザを　同じ　大きさに　4つに　分けた　1つぶんを\n4分の1（1/4）と　いうよ。',
            point: '「同じ　大きさに」が　大じ。',
          },
          {
            heading: '分母と　分子',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ label: '3/5', d: 5, n: 3 }] },
              { type: 'table', head: ['よび名', 'ばしょ', 'いみ'], rows: [
                ['分母（ぶんぼ）', '下', 'いくつに　分けたか'],
                ['分子（ぶんし）', '上', 'そのうち　いくつぶんか'],
              ] },
            ] },
            body: '下の　数が　分母、上の　数が　分子。\n3/5　なら「5つに　分けた　3つぶん」と　いう　いみ。',
            point: '下が　分母、上が　分子。',
          },
          {
            heading: '1に　なる　分数',
            visual: { type: 'stack', items: [
              { type: 'pie', items: [{ n: 4, d: 4 }] },
              { type: 'fraction', n: 4, d: 4, label: '＝ 1' },
            ] },
            body: '分母と　分子が　同じ　ときは、ぜんぶ　そろった　ということ。\nつまり　1に　なる。',
            point: '分母＝分子　なら　1。',
          },
          {
            heading: '分母が　同じ　分数の　くらべかた',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ label: '2/5', d: 5, n: 2 }, { label: '4/5', d: 5, n: 4 }] },
              { type: 'numberline', min: 0, max: 1, step: 0.2,
                marks: [{ at: 0.4, label: '2/5' }, { at: 0.8, label: '4/5', kind: 'key' }] },
            ] },
            body: '分母が　同じ　ときは、分子が　大きい　ほうが　大きい。\n2/5　と　4/5　なら　4/5　の　ほうが　大きいね。',
            point: '分母が　同じなら　分子くらべ。',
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
            visual: { type: 'table', head: ['たんい', '読み', 'めやす'], rows: [
              ['1g', 'グラム', '1円玉　1まい'],
              ['1kg', 'キログラム', '牛にゅう　1Lパック'],
              ['1t', 'トン', '自動車　1だい'],
            ] },
            body: '小さい　ものは　g、大きい　ものは　kg、とても　重い　ものは　t で　あらわす。\n身の　まわりの　ものと　くらべると　おぼえやすいよ。',
            point: 'g　<　kg　<　t　の　じゅん。',
          },
          {
            heading: 'たんいの　かんけい',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { top: '1kg ＝ 1000g', segs: [
                  { w: 1, label: '100' },
                  { w: 1, label: '100' },
                  { w: 1, label: '100' },
                  { w: 1, label: '100' },
                  { w: 1, label: '100' },
                  { w: 1, label: '100' },
                  { w: 1, label: '100' },
                  { w: 1, label: '100' },
                  { w: 1, label: '100' },
                  { w: 1, label: '100' },
                ] },
              ] },
              { type: 'text', text: '1kg = 1000g\n1t = 1000kg' },
            ] },
            body: 'どちらも　1000ばい。\nkgを　gに　なおす　ときは　1000を　かける、gを　kgに　するときは　1000で　わる。',
            point: '1000ばいで　つぎの　たんいに　なる。',
          },
          {
            heading: 'はかりの　目もりを　読む',
            visual: { type: 'scale', max: 1000, step: 200, minor: 100, at: 600, unit: 'g', label: '600g' },
            body: 'はかりは　1目もりが　何gかを　先に　たしかめる。\n大きい　目もりを　数えてから、小さい　目もりを　たすと　まちがえにくい。',
            point: 'まず　1目もりの　大きさを　見る。',
          },
          {
            heading: '重さの　計算',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ top: '2000g ＝ 2kg', segs: [{ w: 1200, label: '1200g' }, { w: 800, label: '800g', kind: 'b' }] }] },
              { type: 'text', text: '1kg 200g + 800g = 2kg' },
            ] },
            body: 'たんいを　そろえてから　計算する。\n1200g + 800g = 2000g　＝　2kg　だね。',
            point: 'たんいを　そろえてから　たす・ひく。',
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
            heading: '円は　どんな　形？',
            visual: { type: 'geo', glow: [['中心', 'i7'], ['どこも　同じ　長さ', 'i6 i1 i2 i3 i4 i5'], ['円', 'i0']], w: 150, h: 140, items: [
              ['c', 75, 70, 62, 'pale'],
              ['l', 75, 70, 137, 70, 'dash'],
              ['l', 75, 70, 106, 124, 'dash'],
              ['l', 75, 70, 44, 124, 'dash'],
              ['l', 75, 70, 13, 70, 'dash'],
              ['l', 75, 70, 44, 16, 'dash'],
              ['l', 75, 70, 106, 16, 'dash'],
              ['c', 75, 70, 3, 'dark'],
              ['t', 75, 53, '中心', 'hot halo'],
            ] },
            body: '1つの　点から　同じ　きょりに　ある　点を　ぜんぶ　つないだ　形が　円。\nまん中の　点を「中心」と　いうよ。',
            point: '中心から　どこまでも　同じ　きょり。',
          },
          {
            heading: '半径と　直径',
            visual: { type: 'stack', items: [
              { type: 'geo', glow: [['中心', 'i2+i6'], ['半径', 'i1'], ['直径', 'i5'], ['直径は　半径の　2つぶん', [['l', 136, 66, 192, 66], ['l', 192, 66, 248, 66]], '本']], w: 260, h: 140, items: [
                ['c', 66, 66, 56, 'pale'],
                ['l', 66, 66, 122, 66, 'hot'],
                ['c', 66, 66, 3, 'dark'],
                ['t', 94, 54, '半径', 'small'],
                ['c', 192, 66, 56, 'pale'],
                ['l', 136, 66, 248, 66, 'hot'],
                ['c', 192, 66, 3, 'dark'],
                ['t', 192, 52, '直径', 'small'],
                ['t', 192, 134, '半径の　2ばい', 'small'],
                ['t', 66, 134, '中心から　線まで', 'small'],
              ] },
              { type: 'table', head: ['よび名', 'いみ'], rows: [
                ['半径（はんけい）', '中心から　円の　線まで'],
                ['直径（ちょっけい）', '中心を　通って　はしから　はしまで'],
              ] },
            ] },
            body: '直径は　半径の　2ばい。\n半径が　3cmなら　直径は　6cm　だね。',
            point: '直径　＝　半径　×　2。',
          },
          {
            heading: 'コンパスで　かく',
            visual: { type: 'stack', items: [
              { type: 'geo', glow: [['針を　さす　中心', 'i4'], ['ひらきが　半径', 'i5'], ['まわすと　円', 'i0']], w: 196, h: 150, items: [
                ['c', 80, 86, 56, 'pale'],
                ['l', 84, 14, 80, 86, 'bold'],
                ['l', 84, 14, 136, 86, 'bold'],
                ['c', 84, 14, 5, 'dark'],
                ['c', 80, 86, 3, 'dark'],
                ['l', 80, 86, 136, 86, 'dash'],
                ['t', 108, 100, '半径', 'small'],
                ['t', 62, 98, '針', 'small'],
                ['t', 168, 80, 'えんぴつ', 'small'],
              ] },
              { type: 'text', text: '針を　中心に　さす　→　半径だけ　ひらく　→　まわす' },
            ] },
            body: 'コンパスは　針を　中心に　さして、えんぴつを　半径ぶん　ひらいて　まわす。\n半径を　かえると　大きさの　ちがう　円が　かけるよ。',
            point: 'コンパスの　ひらきが　半径。',
          },
          {
            heading: '球（きゅう）',
            visual: { type: 'geo', glow: [['切り口は　円', 'i4'], ['まん中の　点が　中心', 'i5']], w: 300, h: 130, items: [
              ['c', 66, 56, 48, 'a'],
              ['d', 'M18 56A48 14.399999999999999 0 0 0 114 56', 'none'],
              ['t', 66, 120, '球', 'small'],
              ['t', 150, 56, '→', 'big'],
              ['c', 228, 56, 48, 'b'],
              ['c', 228, 56, 3, 'dark'],
              ['t', 228, 120, 'まん中の　切り口', 'small'],
            ] },
            body: 'ボールの　ような　形を　球と　いう。\nどこで　切っても　切り口は　円に　なり、まん中で　切った　ときが　いちばん　大きい　円。',
            point: '球は　どこから　見ても　円に　見える。',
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
            heading: 'わからない　数を　□に　する',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ top: '12', segs: [{ w: 7, label: '□', kind: 'x' }, { w: 5, label: '5' }] }] },
              { type: 'text', text: '□ + 5 = 12' },
            ] },
            body: 'わからない　数が　あっても、□と　して　式に　書ける。\nあとから　□に　入る　数を　もとめれば　よい。',
            point: 'まず　ばめんを　式に　する。',
          },
          {
            heading: 'たし算の　□は　ひき算で',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ top: '12', segs: [{ w: 7, label: '7', kind: 'b' }, { w: 5, label: '5' }] }] },
              { type: 'text', text: '□ = 12 − 5 = 7' },
            ] },
            body: '「□ + 5 = 12」なら、12から　5を　ひけば　□が　わかる。\nたし算の　ぎゃくは　ひき算だね。',
            point: '＋の　□　→　ひき算で　もとめる。',
          },
          {
            heading: 'かけ算の　□は　わり算で',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { top: '20', segs: [
                  { w: 1, label: '□', kind: 'x' },
                  { w: 1, label: '□', kind: 'x' },
                  { w: 1, label: '□', kind: 'x' },
                  { w: 1, label: '□', kind: 'x' },
                ] },
              ] },
              { type: 'table', head: ['式', '□の　もとめかた'], rows: [
                ['□ × 4 = 20', '20 ÷ 4 = 5'],
                ['6 × □ = 42', '42 ÷ 6 = 7'],
                ['□ ÷ 3 = 8', '8 × 3 = 24'],
              ] },
            ] },
            body: 'かけ算の　ぎゃくは　わり算、わり算の　ぎゃくは　かけ算。\n「もとに　もどす」　と　おぼえよう。',
            point: 'ぎゃくの　計算で　□が　出る。',
          },
          {
            heading: 'たしかめる',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ top: '12', segs: [{ w: 7, label: '7', kind: 'b' }, { w: 5, label: '5' }] }] },
              { type: 'text', text: '7 + 5 = 12　⭕' },
            ] },
            body: 'もとめた　数を　□に　入れて　計算し、合って　いれば　せいかい。\nかならず　たしかめよう。',
            point: '□に　入れて　たしかめる　まで　が　1セット。',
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
            heading: '表に　まとめる',
            visual: { type: 'table', head: ['すきな　くだもの', '人数'], rows: [
              ['りんご', '8'],
              ['みかん', '5'],
              ['ぶどう', '3'],
              ['ごうけい', '16'],
            ] },
            body: 'しらべた　ことは　表に　すると　見やすく　なる。\nごうけいも　書いて　おくと、数えまちがいに　気づけるよ。',
            point: '表には　ごうけいも　書く。',
          },
          {
            heading: 'ぼうグラフに　する',
            visual: { type: 'chart', kind: 'bar', labels: ['りんご', 'みかん', 'ぶどう'], values: [8, 5, 3], max: 10, step: 2, unit: '人' },
            body: 'ぼうの　長さで　数の　大きさを　あらわすのが　ぼうグラフ。\nどれが　多いか　ひとめで　わかる。',
            point: '多い・少ないを　くらべるなら　ぼうグラフ。',
          },
          {
            heading: '1目もりの　大きさを　たしかめる',
            visual: { type: 'chart', kind: 'bar', labels: ['1ぱん', '2はん', '3ぱん'], values: [20, 30, 45], mark: 1, max: 50, step: 10, unit: 'こ', label: '1目もりは　10こ。2はんは　30こ' },
            body: 'グラフを　読む　ときは、まず　1目もりが　いくつかを　見る。\n1目もりが　2や　5の　ことも　あるので　気を　つけよう。',
            point: 'さいしょに　1目もりの　大きさを　見る。',
          },
          {
            heading: 'グラフを　かく　じゅんばん',
            visual: { type: 'stack', items: [
              { type: 'chart', kind: 'bar', labels: ['りんご', 'みかん', 'ぶどう'], values: [8, 5, 3], max: 10, step: 2, unit: '人', label: 'すきな　くだもの' },
              { type: 'table', head: ['じゅん', 'すること'], rows: [
                ['①', '表題（なんの　グラフか）を　書く'],
                ['②', 'たんいと　目もりを　きめる'],
                ['③', 'ぼうを　かく'],
                ['④', '多い　じゅんに　ならべると　見やすい'],
              ] },
            ] },
            body: 'グラフには　かならず　表題と　たんいを　書く。\nこれが　ないと　なんの　数か　わからなく　なるよ。',
            point: '表題と　たんいは　わすれずに。',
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
            visual: { type: 'stack', items: [
              { type: 'clock', items: [{ s: 60, label: '秒しんが　1しゅう ＝ 60秒' }] },
              { type: 'text', text: '1分 = 60秒\n1時間 = 60分' },
            ] },
            body: '分より　みじかい　時間を　あらわす　たんいが「秒」。\n時計の　いちばん　細い　はりが　秒しんだよ。',
            point: '60で　つぎの　たんいに　なる。',
          },
          {
            heading: '時間の　たし算',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { label: 'たす', segs: [{ w: 40, label: '40秒' }, { w: 30, label: '30秒', kind: 'b' }] },
                { label: 'なおす', segs: [{ w: 60, label: '1分（60秒）', kind: 'g' }, { w: 10, label: '10秒', kind: 'b' }] },
              ] },
              { type: 'table', head: ['しき', 'こたえ'], rows: [
                ['40秒 + 30秒', '70秒 ＝ 1分10秒'],
                ['45分 + 30分', '75分 ＝ 1時間15分'],
              ] },
            ] },
            body: '60を　こえたら　つぎの　たんいに　くり上げる。\nふだんの　計算と　ちがって　10ではなく　60で　くり上がるよ。',
            point: '時間の　くり上がりは　60。',
          },
          {
            heading: 'かかった　時間を　もとめる',
            visual: { type: 'stack', items: [
              { type: 'clock', items: [{ h: 9, m: 15, label: '9時15分' }, '→', { h: 9, m: 50, from: 15, label: '9時50分' }] },
              { type: 'numberline', min: 0, max: 60, step: 15,
                marks: [{ at: 15, label: '出発' }, { at: 50, label: 'とうちゃく', kind: 'key' }] },
            ] },
            body: '9時15分に　出て　9時50分に　ついた　なら、かかった　時間は　35分。\n数直線に　かくと　わかりやすい。',
            point: 'とうちゃく　−　出発　＝　かかった　時間。',
          },
          {
            heading: '時こくと　時間の　ちがい',
            visual: { type: 'stack', items: [
              { type: 'clock', items: [{ h: 9, m: 15, label: '時こく' }, { h: 9, m: 50, from: 15, label: '時間（あいだ）' }] },
              { type: 'table', head: ['ことば', 'いみ'], rows: [
                ['時こく', 'その　しゅんかん（9時15分）'],
                ['時間', 'どれだけ　つづいたか（35分間）'],
              ] },
            ] },
            body: '「時こく」は　時計が　さして　いる　その　とき。\n「時間」は　その　あいだの　長さ。ことばを　使いわけよう。',
            point: '時こく＝点、時間＝長さ。',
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
