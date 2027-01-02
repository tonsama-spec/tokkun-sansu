// ============================================================
// まなびのもり：5ねんせいの 題材データ
// データの かたちは js/learn-data-g1.js の あたまの せつめいを 見ること。
// ============================================================
const LEARN_DATA_G5 = [
  // ============ こくご ============
  {
    key: 'keigo5',
    name: '敬語',
    sub: '尊敬語・けんじょう語・ていねい語',
    icon: '🙇',
    sprite: 'book',
    topics: [
      {
        key: 'three',
        main: '3つの　種類',
        sub: 'だれを　高めるか',
        steps: [
          {
            heading: '敬語は　3つに　分かれる',
            visual: { type: 'table', head: ['種類', 'はたらき'], rows: [
              ['尊敬語', '相手の　動作を　高める'],
              ['けんじょう語', '自分の　動作を　ひくくして　相手を　高める'],
              ['ていねい語', '話しかたを　ていねいに　する'],
            ] },
            body: '「だれの　動作か」で　つかう　敬語が　かわる。\nここを　まちがえると　おかしな　言いかたに　なって　しまう。',
            point: '相手の　動作か、自分の　動作かを　見る。',
          },
          {
            heading: '尊敬語（相手を　高める）',
            visual: { type: 'table', head: ['ふつう', '尊敬語'], rows: [
              ['行く・来る', 'いらっしゃる・おいでになる'],
              ['言う', 'おっしゃる'],
              ['見る', 'ご覧に　なる'],
              ['食べる', 'めしあがる'],
              ['する', 'なさる'],
            ] },
            body: '先生や　お客さんの　動作に　つかう。\n「お〜に　なる」「〜れる・られる」の　形でも　あらわせるよ。',
            point: '相手の　動作　＝　尊敬語。',
          },
          {
            heading: 'けんじょう語（自分を　ひかえめに）',
            visual: { type: 'table', head: ['ふつう', 'けんじょう語'], rows: [
              ['行く・来る', 'うかがう・まいる'],
              ['言う', '申す・申し上げる'],
              ['見る', '拝見する'],
              ['食べる', 'いただく'],
              ['する', 'いたす'],
            ] },
            body: '自分や　身内の　動作に　つかって、相手を　立てる。\n「お〜する」の　形も　けんじょう語。',
            point: '自分の　動作　＝　けんじょう語。',
          },
          {
            heading: 'よく　ある　まちがい',
            visual: { type: 'table', head: ['×', '○'], rows: [
              ['先生が　申しました', '先生が　おっしゃいました'],
              ['わたしが　いらっしゃいます', 'わたしが　まいります'],
              ['お客様が　いただきます', 'お客様が　めしあがります'],
            ] },
            body: '自分に　尊敬語、相手に　けんじょう語を　つかって　しまう　まちがいが　多い。\n「だれの　動作か」を　かならず　たしかめよう。',
            point: '自分に　尊敬語は　つかわない。',
          },
        ],
        quiz: [
          {
            q: '先生が　話す　ことを　敬語で　言うと？',
            choices: ['申します', 'おっしゃいます'],
            answer: 1,
            explain: '相手の　動作なので　尊敬語「おっしゃる」。',
          },
          {
            q: '自分が　先生の　家へ　行く　ことを　言うと？',
            choices: ['いらっしゃいます', 'うかがいます'],
            answer: 1,
            explain: '自分の　動作なので　けんじょう語「うかがう」。',
          },
          {
            q: '「拝見する」は　どの　敬語？',
            choices: ['尊敬語', 'けんじょう語', 'ていねい語'],
            answer: 1,
            explain: '自分が　見る　ことを　ひかえめに　言う　けんじょう語。',
          },
          {
            q: 'お客様に　たいして　正しいのは？',
            choices: ['どうぞ　いただいて　ください', 'どうぞ　めしあがって　ください'],
            answer: 1,
            explain: 'お客様の　動作なので　尊敬語「めしあがる」。',
          },
        ],
      },
    ],
  },

  {
    key: 'wagokango5',
    name: '和語・漢語・外来語',
    sub: 'ことばの　出どころ',
    icon: '🌏',
    sprite: 'book',
    topics: [
      {
        key: 'basic',
        main: '3つの　なかま',
        sub: '読みかたで　見わける',
        steps: [
          {
            heading: 'ことばには　3つの　出どころが　ある',
            visual: { type: 'table', head: ['なかま', '出どころ', 'れい'], rows: [
              ['和語', 'むかしからの　日本の　ことば', 'やま・はな・たべる'],
              ['漢語', '中国から　来た　ことば', '山（さん）・花（か）・食事'],
              ['外来語', '外国から　来た　ことば', 'パン・テレビ・ノート'],
            ] },
            body: '同じ　ものを　さす　ことばでも、出どころが　ちがう　ことが　ある。\n「やま」は　和語、「さんちょう（山頂）」は　漢語だね。',
            point: '和語・漢語・外来語の　3つ。',
          },
          {
            heading: '読みかたで　見わける',
            visual: { type: 'table', head: ['なかま', '読みかた'], rows: [
              ['和語', '訓読み（やま・かわ）'],
              ['漢語', '音読み（さん・せん）'],
              ['外来語', 'カタカナで　書く'],
            ] },
            body: '漢字を　訓で　読めば　和語、音で　読めば　漢語に　なる　ことが　多い。\nカタカナで　書く　ことばは　たいてい　外来語。',
            point: '訓読み＝和語、音読み＝漢語。',
          },
          {
            heading: 'かんじの　ちがい',
            visual: { type: 'table', head: ['和語', '漢語', '外来語'], rows: [
              ['やどや', '旅館', 'ホテル'],
              ['たべもの', '食品', 'フード'],
              ['きまり', '規則', 'ルール'],
            ] },
            body: '和語は　やわらかく　やさしい　かんじ、漢語は　かたく　きちんと　した　かんじ、\n外来語は　新しい　かんじが　する。',
            point: '相手や　ばめんに　合わせて　えらぶ。',
          },
          {
            heading: '合わさった　ことばも　ある',
            visual: { type: 'cards', items: [
              { label: '消しゴム', sub: '和語＋外来語', kind: 'key' },
              { label: '輪ゴム', sub: '和語＋外来語' },
              { label: 'カラオケ', sub: '外来語＋和語' },
            ] },
            body: 'ちがう　なかまの　ことばが　くっついて　できた　ことばも　ある。\n「消しゴム」は　和語の「消し」と　外来語の「ゴム」。',
            point: 'まざった　ことばも　多い。',
          },
        ],
        quiz: [
          {
            q: '「旅館」は　どの　なかま？',
            choices: ['和語', '漢語', '外来語'],
            answer: 1,
            explain: '音読みする　漢字の　ことばなので　漢語。',
          },
          {
            q: '「ホテル」は　どの　なかま？',
            choices: ['和語', '漢語', '外来語'],
            answer: 2,
            explain: 'カタカナで　書く　外国から　来た　ことば。',
          },
          {
            q: '和語の　目じるしは？',
            choices: ['音読み', '訓読み', 'カタカナ'],
            answer: 1,
            explain: '訓読みで　読む　ことばは　和語の　ことが　多い。',
          },
        ],
      },
    ],
  },

  {
    key: 'fukugougo5',
    name: '複合語',
    sub: '2つの　ことばが　合わさる',
    icon: '🔗',
    sprite: 'book',
    topics: [
      {
        key: 'basic',
        main: 'なりたち',
        sub: '音が　かわる　ことも',
        steps: [
          {
            heading: '2つの　ことばが　1つに　なる',
            visual: { type: 'cards', items: [
              { label: '話す', kind: 'shugo' },
              { label: '＋' },
              { label: '合う', kind: 'jutsugo' },
              { label: '＝' },
              { label: '話し合う', kind: 'key' },
            ] },
            body: '2つ　以上の　ことばが　合わさって　できた　ことばを　複合語と　いう。\nもとの　ことばが　見えると　いみも　わかりやすい。',
            point: '複合語＝ことば　＋　ことば。',
          },
          {
            heading: '音が　かわる　ことが　ある',
            visual: { type: 'table', head: ['もとの　形', '複合語', 'かわりかた'], rows: [
              ['あま　＋　かさ', 'あまがさ', 'か　→　が（にごる）'],
              ['ふね　＋　たび', 'ふなたび', 'ふね　→　ふな'],
              ['て　＋　かみ', 'てがみ', 'か　→　が'],
            ] },
            body: 'くっつく　ときに　音が　にごったり、形が　かわったり　する。\nこれが　複合語の　おもしろい　ところ。',
            point: 'くっつくと　音が　かわる　ことが　多い。',
          },
          {
            heading: 'いろいろな　組み合わせ',
            visual: { type: 'table', head: ['組み合わせ', 'れい'], rows: [
              ['名詞＋名詞', '山道・花火'],
              ['動詞＋動詞', '飛び出す・読み書き'],
              ['形容詞＋名詞', '長ぐつ・近道'],
              ['外来語を　ふくむ', '消しゴム・ガラス戸'],
            ] },
            body: 'どんな　しゅるいの　ことばでも　複合語に　なれる。\nくっついた　あとは　1つの　ことばとして　あつかうよ。',
            point: '組み合わせは　いろいろ。',
          },
        ],
        quiz: [
          {
            q: '「あまがさ」は　どんな　ことばが　合わさった？',
            choices: ['あま　＋　かさ', 'あめ　＋　がさ'],
            answer: 0,
            explain: '「あま（雨）」と「かさ」。くっつく　ときに「か」が「が」に　にごった。',
          },
          {
            q: '複合語では　なにが　よく　おこる？',
            choices: ['音が　かわる', 'いみが　なくなる'],
            answer: 0,
            explain: 'にごったり　形が　かわったり　する。',
          },
        ],
      },
    ],
  },

  {
    key: 'bunKumitate5',
    name: '文の　組み立て',
    sub: 'くわしく　する　かんけいを　見る',
    icon: '📗',
    sprite: 'book',
    topics: [
      {
        key: 'basic',
        main: 'かかりうけ',
        sub: 'どこに　かかるか',
        steps: [
          {
            heading: 'ことばは　どこかに　かかって　いる',
            visual: { type: 'sentence', words: [
              { text: '大きな', kind: 'shushoku' }, { text: '　' },
              { text: '犬が', kind: 'shugo' }, { text: '　' },
              { text: 'はげしく', kind: 'shushoku' }, { text: '　' },
              { text: 'ほえた。', kind: 'jutsugo' },
            ] },
            body: '「大きな」は「犬が」に、「はげしく」は「ほえた」に　かかって　いる。\nこの　つながりを　かかりうけと　いうよ。',
            point: 'どの　ことばに　かかるかを　たしかめる。',
          },
          {
            heading: 'かかる　先を　まちがえると　いみが　かわる',
            visual: { type: 'table', head: ['文', 'いみ'], rows: [
              ['白い　ねこの　えさ', 'ねこが　白い　のか、えさが　白い　のか　あいまい'],
              ['ねこの　白い　えさ', 'えさが　白い'],
            ] },
            body: 'ことばの　じゅんばんを　かえると、かかる　先が　はっきり　する。\n作文では　あいまいな　書きかたを　さけよう。',
            point: 'ならべかたで　いみが　かわる。',
          },
          {
            heading: '主語と　述語が　2組　ある　文',
            visual: { type: 'sentence', words: [
              { text: '弟が', kind: 'shugo' }, { text: 'かいた　', kind: 'dim' },
              { text: '絵が', kind: 'shugo' }, { text: '　' },
              { text: 'かざられた。', kind: 'jutsugo' },
            ] },
            body: '「弟が　かいた」が「絵」を　くわしく　して　いる。\n1つの　文の　中に　主語と　述語の　組が　2つ　入る　ことも　ある。',
            point: '長い　文は　主語と　述語の　組を　さがす。',
          },
          {
            heading: '長い　文を　読み解く　コツ',
            visual: { type: 'table', head: ['じゅん', 'すること'], rows: [
              ['①', '文の　さいごの　述語を　見つける'],
              ['②', 'その　主語を　さがす'],
              ['③', 'のこりが　どこに　かかるかを　見る'],
            ] },
            body: 'どんなに　長い　文でも、この　じゅんばんで　ほねぐみが　つかめる。\n読解の　とき　役に　立つよ。',
            point: '述語　→　主語　→　しゅうしょく　の　じゅんに　見る。',
          },
        ],
        quiz: [
          {
            q: '「新しい　くつを　買った。」の「新しい」は　どこに　かかる？',
            choices: ['くつを', '買った'],
            answer: 0,
            explain: '「どんな　くつ？」→「新しい」。',
          },
          {
            q: '「ゆっくり　歩いた。」の「ゆっくり」は　どこに　かかる？',
            choices: ['（主語）', '歩いた'],
            answer: 1,
            explain: '「どのように　歩いた？」→「ゆっくり」。',
          },
          {
            q: '長い　文を　読み解く　とき、さいしょに　さがすと　よいのは？',
            choices: ['しゅうしょく語', '述語', 'つなぎことば'],
            answer: 1,
            explain: '文の　さいごの　述語を　見つけると　ほねぐみが　つかめる。',
          },
        ],
      },
    ],
  },

  // ============ さんすう ============
  {
    key: 'baisuuyakusuu5',
    name: '倍数と　約数',
    sub: '偶数・奇数／公倍数・公約数',
    icon: '🔢',
    sprite: 'abacus',
    topics: [
      {
        key: 'guukisuu',
        main: '偶数と　奇数',
        sub: '2で　わりきれるか',
        steps: [
          {
            heading: '2で　わりきれる　数',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [[{ n: 6, per: 3, label: '6　→　ぜんぶ　ペア' }]] },
              { type: 'cards', items: [
                { label: '2', kind: 'shugo' }, { label: '4', kind: 'shugo' },
                { label: '6', kind: 'shugo' }, { label: '8', kind: 'shugo' },
                { label: '10', kind: 'shugo' },
              ] },
            ] },
            body: '2で　わりきれる　整数を　偶数（ぐうすう）と　いう。\n0も　偶数に　入るよ。',
            point: '偶数＝2で　わりきれる　数。',
          },
          {
            heading: '2で　わりきれない　数',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [[{ n: 6, per: 3 }, { n: 1, kind: 'b', per: 1, label: '1つ　あまる' }]] },
              { type: 'cards', items: [
                { label: '1', kind: 'jutsugo' }, { label: '3', kind: 'jutsugo' },
                { label: '5', kind: 'jutsugo' }, { label: '7', kind: 'jutsugo' },
                { label: '9', kind: 'jutsugo' },
              ] },
            ] },
            body: '2で　わると　1あまる　整数を　奇数（きすう）と　いう。\n一の位が　1・3・5・7・9　なら　奇数だね。',
            point: '一の位を　見れば　すぐ　わかる。',
          },
        ],
        quiz: [
          {
            q: '偶数は　どれ？',
            choices: ['37', '48', '55'],
            answer: 1,
            explain: '一の位が　8　なので　2で　わりきれる。',
          },
          {
            q: '0 は　偶数？　奇数？',
            choices: ['偶数', '奇数'],
            answer: 0,
            explain: '0 ÷ 2 = 0　で　わりきれるので　偶数。',
          },
        ],
      },
      {
        key: 'baisuu',
        main: '倍数',
        sub: '公倍数・最小公倍数',
        steps: [
          {
            heading: '倍数とは',
            visual: { type: 'numberline', min: 0, max: 20, step: 4,
              marks: [{ at: 4, label: '4' }, { at: 8, label: '8' }, { at: 12, label: '12', kind: 'key' }] },
            body: 'ある　数を　1ばい・2ばい・3ばい…した　数を　その　数の　倍数と　いう。\n4の　倍数は　4, 8, 12, 16, 20…',
            point: '倍数は　かぎりなく　つづく。',
          },
          {
            heading: '公倍数と　最小公倍数',
            visual: { type: 'stack', items: [
              { type: 'strip', max: 24, rows: [{ label: '4の倍数', at: [4, 8, 12, 16, 20, 24] }, { label: '6の倍数', at: [6, 12, 18, 24] }], hit: [12, 24] },
              { type: 'table', head: ['数', '倍数'], rows: [
                ['4の倍数', '4, 8, 12, 16, 20, 24…'],
                ['6の倍数', '6, 12, 18, 24…'],
                ['公倍数', '12, 24…'],
                ['最小公倍数', '12'],
              ] },
            ] },
            body: 'どちらの　倍数にも　なって　いる　数が　公倍数。\nその　うち　いちばん　小さい　ものが　最小公倍数。',
            point: '公倍数は　最小公倍数の　倍数に　なって　いる。',
          },
          {
            heading: 'どんな　ときに　つかう？',
            visual: { type: 'stack', items: [
              { type: 'strip', max: 24, rows: [{ label: '4日ごと', at: [4, 8, 12, 16, 20, 24] }, { label: '6日ごと', at: [6, 12, 18, 24] }], hit: [12, 24] },
              { type: 'text', text: '4日ごとと　6日ごとの　予定が　重なるのは　12日ごと' },
            ] },
            body: 'くりかえしが　重なる　日を　もとめる　ときに　つかう。\n分数の　通分でも　この　考えを　つかうよ。',
            point: '「同時に　なる　とき」は　公倍数。',
          },
        ],
        quiz: [
          {
            q: '6と　8の　最小公倍数は？',
            choices: ['14', '24', '48'],
            answer: 1,
            explain: '6の倍数 6,12,18,24… 8の倍数 8,16,24… 共通で　いちばん　小さいのは　24。',
            explainVisual: { type: 'strip', max: 24, rows: [{ label: '6の倍数', at: [6, 12, 18, 24] }, { label: '8の倍数', at: [8, 16, 24] }], hit: [24] },
          },
          {
            q: '3と　5の　最小公倍数は？',
            choices: ['8', '15', '30'],
            answer: 1,
            explain: '3 × 5 = 15。共通の　約数が　ない　ときは　かけ算で　出る。',
            explainVisual: { type: 'strip', max: 15, rows: [{ label: '3の倍数', at: [3, 6, 9, 12, 15] }, { label: '5の倍数', at: [5, 10, 15] }], hit: [15] },
          },
        ],
      },
      {
        key: 'yakusuu',
        main: '約数',
        sub: '公約数・最大公約数',
        steps: [
          {
            heading: '約数とは',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [
                [{ n: 12, per: 12, label: '1 × 12' }],
                [{ n: 12, per: 6, label: '2 × 6' }, { n: 12, per: 4, label: '3 × 4' }],
              ] },
              { type: 'text', text: '12 の　約数：1, 2, 3, 4, 6, 12' },
            ] },
            body: 'ある　数を　わりきる　ことが　できる　整数を　その　数の　約数と　いう。\n1と　その　数じしんは　かならず　約数に　なる。',
            point: '約数は　かならず　かぎりが　ある。',
          },
          {
            heading: '見つけかたの　コツ',
            visual: { type: 'stack', items: [
              { type: 'dots', rows: [
                [{ n: 12, per: 12, label: '1 × 12' }],
                [{ n: 12, per: 6, label: '2 × 6' }, { n: 12, per: 4, label: '3 × 4' }],
              ] },
              { type: 'table', head: ['かけ算', '約数'], rows: [
                ['1 × 12', '1 と 12'],
                ['2 × 6', '2 と 6'],
                ['3 × 4', '3 と 4'],
              ] },
            ] },
            body: 'かけ算で　ペアに　して　さがすと　もれにくい。\n小さい　ほうから　じゅんに　ためして　いこう。',
            point: 'ペアで　さがすと　もれない。',
          },
          {
            heading: '公約数と　最大公約数',
            visual: { type: 'stack', items: [
              { type: 'strip', max: 18, rows: [{ label: '12の約数', at: [1, 2, 3, 4, 6, 12] }, { label: '18の約数', at: [1, 2, 3, 6, 9, 18] }], hit: [1, 2, 3, 6] },
              { type: 'table', head: ['数', '約数'], rows: [
                ['12', '1, 2, 3, 4, 6, 12'],
                ['18', '1, 2, 3, 6, 9, 18'],
                ['公約数', '1, 2, 3, 6'],
                ['最大公約数', '6'],
              ] },
            ] },
            body: 'どちらの　約数にも　なって　いる　数が　公約数。\nその　うち　いちばん　大きい　ものが　最大公約数。',
            point: '約分では　最大公約数で　わると　一気に　やくせる。',
          },
        ],
        quiz: [
          {
            q: '18の　約数で　ないのは？',
            choices: ['6', '9', '12'],
            answer: 2,
            explain: '18 ÷ 12 は　わりきれない。',
            explainVisual: { type: 'strip', max: 18, rows: [{ label: '18の約数', at: [1, 2, 3, 6, 9, 18] }], hit: [] },
          },
          {
            q: '12と　18の　最大公約数は？',
            choices: ['3', '6', '36'],
            answer: 1,
            explain: '共通の　約数　1, 2, 3, 6　の　うち　いちばん　大きいのは　6。',
            explainVisual: { type: 'strip', max: 18, rows: [{ label: '12の約数', at: [1, 2, 3, 4, 6, 12] }, { label: '18の約数', at: [1, 2, 3, 6, 9, 18] }], hit: [6] },
          },
        ],
      },
    ],
  },

  {
    key: 'shousuu5',
    name: '小数の　かけ算・わり算',
    sub: '小数　×　小数',
    icon: '🔢',
    sprite: 'calculator',
    topics: [
      {
        key: 'kake',
        main: 'かけ算',
        sub: '小数点の　けた数を　たす',
        steps: [
          {
            heading: '整数と　同じに　計算してから　小数点を　うつ',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 250, h: 120, items: [
                ['p', [[60, 10], [228, 10], [228, 94], [60, 94]], 'a'],
                ['t', 144, 52, '3.12m²'],
                ['t', 144, 108, '2.4m'],
                ['t', 52, 52, '1.3m', 'end'],
              ] },
              { type: 'text', text: '2.4 × 1.3\n= 24 × 13 = 312\n→ 3.12', mono: true },
            ] },
            body: 'まず　小数点を　とって　整数で　計算する。\nそのあと、かけられる数と　かける数の　小数のけた数を　たして、こたえに　小数点を　うつ。',
            point: '小数のけた数を　たした　ぶんだけ　左へ　うつす。',
          },
          {
            heading: 'けた数の　かぞえかた',
            visual: { type: 'table', head: ['式', '小数のけた数', 'こたえ'], rows: [
              ['2.4 × 1.3', '1 + 1 = 2けた', '3.12'],
              ['0.5 × 0.6', '1 + 1 = 2けた', '0.30 → 0.3'],
              ['1.25 × 4', '2 + 0 = 2けた', '5.00 → 5'],
            ] },
            body: 'こたえの　小数点より　右の　けた数は、2つの　数の　けた数の　合計に　なる。\n0は　さいごに　けして　よい。',
            point: 'けた数の　合計　＝　こたえの　小数のけた数。',
          },
          {
            heading: '1より　小さい　数を　かけると　小さく　なる',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { label: 'もと', segs: [{ w: 6, label: '6', kind: 'dim' }] },
                { label: '× 1.2', segs: [{ w: 7.2, label: '7.2' }] },
                { label: '× 0.8', segs: [{ w: 4.8, label: '4.8', kind: 'b' }] },
              ] },
              { type: 'table', head: ['式', 'こたえ', 'もとの数と　くらべて'], rows: [
                ['6 × 1.2', '7.2', '大きい'],
                ['6 × 0.8', '4.8', '小さい'],
              ] },
            ] },
            body: 'かける数が　1より　小さい　とき、こたえは　もとの　数より　小さく　なる。\n「かけたら　大きく　なる」とは　かぎらないよ。',
            point: 'かける数が　1より　小さい　→　こたえも　小さい。',
          },
        ],
        quiz: [
          {
            q: '2.4 × 1.3 は？',
            visual: { type: 'geo', w: 250, h: 120, items: [
              ['p', [[60, 10], [228, 10], [228, 94], [60, 94]], 'a'],
              ['t', 144, 52, '？'],
              ['t', 144, 108, '2.4m'],
              ['t', 52, 52, '1.3m', 'end'],
            ] },
            choices: ['3.12', '31.2', '0.312'],
            answer: 0,
            explain: '24 × 13 = 312、小数は　合わせて　2けたなので　3.12。',
          },
          {
            q: '8 × 0.9 の　こたえは　8より？',
            choices: ['大きい', '小さい'],
            answer: 1,
            explain: '1より　小さい　数を　かけるので　8より　小さく　なる（7.2）。',
            explainVisual: { type: 'tape', rows: [
              { label: 'もと', segs: [{ w: 8, label: '8', kind: 'dim' }] },
              { label: '× 0.9', segs: [{ w: 7.2, label: '7.2', kind: 'b' }] },
            ] },
          },
        ],
      },
      {
        key: 'wari',
        main: 'わり算',
        sub: '小数点を　うつす',
        steps: [
          {
            heading: 'わる数を　整数に　する',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ top: '7.5', segs: [{ w: 1, label: '2.5' }, { w: 1, label: '2.5' }, { w: 1, label: '2.5' }] }] },
              { type: 'text', text: '7.5 ÷ 2.5\n→ 75 ÷ 25 = 3', mono: true },
            ] },
            body: 'わる数と　わられる数を　同じだけ　10ばい・100ばいして、\nわる数を　整数に　してから　計算する。こたえは　かわらない。',
            point: '両方　同じだけ　うつせば　こたえは　同じ。',
          },
          {
            heading: 'なぜ　こたえが　かわらないのか',
            visual: { type: 'table', head: ['式', 'こたえ'], rows: [
              ['7.5 ÷ 2.5', '3'],
              ['75 ÷ 25', '3'],
              ['750 ÷ 250', '3'],
            ] },
            body: 'わり算は「何ばいか」を　もとめる　計算。\n両方を　同じだけ　大きく　しても、ばいりつは　かわらないんだ。',
            point: 'わり算は　両方　同じだけ　かけても　こたえが　同じ。',
          },
          {
            heading: '1より　小さい　数で　わると　大きく　なる',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { label: '6 ÷ 2', segs: [{ w: 2, label: '2' }, { w: 2, label: '2' }, { w: 2, label: '2' }] },
                { label: '6 ÷ 0.5', segs: [
                  { w: 0.5, label: '' },
                  { w: 0.5, label: '' },
                  { w: 0.5, label: '' },
                  { w: 0.5, label: '' },
                  { w: 0.5, label: '' },
                  { w: 0.5, label: '' },
                  { w: 0.5, label: '' },
                  { w: 0.5, label: '' },
                  { w: 0.5, label: '' },
                  { w: 0.5, label: '' },
                  { w: 0.5, label: '' },
                  { w: 0.5, label: '' },
                ] },
              ] },
              { type: 'table', head: ['式', 'こたえ'], rows: [
                ['6 ÷ 2', '3'],
                ['6 ÷ 0.5', '12'],
              ] },
            ] },
            body: '0.5で　わる　ことは「0.5が　いくつぶん　あるか」を　きく　こと。\nだから　こたえは　もとの　数より　大きく　なる。',
            point: 'わる数が　1より　小さい　→　こたえは　大きい。',
          },
          {
            heading: 'あまりの　小数点',
            visual: { type: 'text', text: 'あまりの　小数点は　もとの　いちに　合わせる' },
            body: 'うつしたのは　計算の　ためだけ。\nあまりを　書く　ときは　もとの　小数点の　いちに　もどすよ。',
            point: 'あまりは　もとの　小数点の　いち。',
          },
        ],
        quiz: [
          {
            q: '7.5 ÷ 2.5 は？',
            visual: { type: 'tape', rows: [
              { label: 'ぜんぶ', segs: [{ w: 7.5, label: '7.5' }] },
              { label: '1つぶん', segs: [{ w: 2.5, label: '2.5', kind: 'b' }] },
            ] },
            choices: ['3', '0.3', '30'],
            answer: 0,
            explain: '両方　10ばいして　75 ÷ 25 = 3。',
          },
          {
            q: '6 ÷ 0.5 の　こたえは　6より？',
            choices: ['大きい', '小さい'],
            answer: 0,
            explain: '1より　小さい　数で　わるので　大きく　なる（12）。',
            explainVisual: { type: 'tape', rows: [
              { top: '6', label: '0.5が　12こ', segs: [
                { w: 1, label: '' },
                { w: 1, label: '' },
                { w: 1, label: '' },
                { w: 1, label: '' },
                { w: 1, label: '' },
                { w: 1, label: '' },
                { w: 1, label: '' },
                { w: 1, label: '' },
                { w: 1, label: '' },
                { w: 1, label: '' },
                { w: 1, label: '' },
                { w: 1, label: '' },
              ] },
            ] },
          },
        ],
      },
    ],
  },

  {
    key: 'bunsuu5',
    name: '約分・通分と　分数の　計算',
    sub: '分母が　ちがう　分数',
    icon: '🍰',
    sprite: 'cake',
    topics: [
      {
        key: 'yakubun',
        main: '約分',
        sub: '小さく　する',
        steps: [
          {
            heading: '同じ　大きさの　分数',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ label: '1/2', d: 2, n: 1 }, { label: '2/4', d: 4, n: 2 }, { label: '3/6', d: 6, n: 3 }] },
              { type: 'table', head: ['分数', '大きさ'], rows: [
                ['1/2', '0.5'],
                ['2/4', '0.5'],
                ['3/6', '0.5'],
              ] },
            ] },
            body: '分母と　分子に　同じ　数を　かけても、同じ　数で　わっても、\n分数の　大きさは　かわらない。',
            point: '分母と　分子に　同じ　ことを　すれば　大きさは　同じ。',
          },
          {
            heading: '約分の　しかた',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ label: '12/18', d: 18, n: 12 }, { label: '2/3', d: 3, n: 2 }] },
              { type: 'text', text: '12/18　→（6で わる）→　2/3' },
            ] },
            body: '分母と　分子を　同じ　数で　わって、できるだけ　小さい　分数に　するのが　約分。\n最大公約数で　わると　一発で　できる。',
            point: '約分は　最大公約数で　わる。',
          },
        ],
        quiz: [
          {
            q: '12/18 を　約分すると？',
            visual: { type: 'tape', rows: [{ label: '12/18', d: 18, n: 12 }] },
            choices: ['2/3', '6/9', '4/6'],
            answer: 0,
            explain: '最大公約数　6　で　わって　2/3。',
            explainVisual: { type: 'tape', rows: [{ label: '12/18', d: 18, n: 12 }, { label: '2/3', d: 3, n: 2 }] },
          },
          {
            q: '約分で　つかうのは？',
            visual: { type: 'tape', rows: [{ label: '12/18', d: 18, n: 12 }, { label: '2/3', d: 3, n: 2 }] },
            choices: ['最大公約数', '最小公倍数'],
            answer: 0,
            explain: '分母と　分子の　共通の　約数で　わる。',
          },
        ],
      },
      {
        key: 'tsuubun',
        main: '通分',
        sub: '分母を　そろえる',
        steps: [
          {
            heading: '分母が　ちがうと　たせない',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ label: '1/2', d: 2, n: 1 }, { label: '1/3', d: 3, n: 1, kind: 'b' }] },
              { type: 'text', text: '1/2 + 1/3 = ?', sub: '大きさが　ちがう　ものは　たせない' },
            ] },
            body: '1/2と　1/3は　1つぶんの　大きさが　ちがう。\nそのままでは　たし算が　できないんだ。',
            point: 'まず　大きさを　そろえる　ひつようが　ある。',
          },
          {
            heading: '通分で　分母を　そろえる',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { label: '3/6', d: 6, n: 3 },
                { label: '2/6', d: 6, n: 2, kind: 'b' },
                { label: '5/6', segs: [
                  { w: 0.16666666666666666 },
                  { w: 0.16666666666666666 },
                  { w: 0.16666666666666666 },
                  { w: 0.16666666666666666, kind: 'b' },
                  { w: 0.16666666666666666, kind: 'b' },
                  { w: 0.16666666666666666, kind: 'x' },
                ] },
              ] },
              { type: 'text', text: '1/2 = 3/6　　1/3 = 2/6\n3/6 + 2/6 = 5/6' },
            ] },
            body: '分母を　最小公倍数に　そろえる　ことを　通分と　いう。\n2と　3の　最小公倍数は　6　だから、どちらも　6分の○　に　なおす。',
            point: '通分は　最小公倍数に　そろえる。',
          },
          {
            heading: 'たし算・ひき算の　じゅんばん',
            visual: { type: 'table', head: ['じゅん', 'すること'], rows: [
              ['①', '通分して　分母を　そろえる'],
              ['②', '分子だけ　たす・ひく'],
              ['③', 'できれば　約分する'],
              ['④', '仮分数は　帯分数に　なおす（指示が　あれば）'],
            ] },
            body: 'この　4ステップを　いつも　同じ　じゅんばんで　やれば　まちがえにくい。\nさいごの　約分わすれに　気を　つけよう。',
            point: '通分　→　計算　→　約分。',
          },
        ],
        quiz: [
          {
            q: '1/2 + 1/3 は？',
            visual: { type: 'tape', rows: [{ label: '1/2', d: 2, n: 1 }, { label: '1/3', d: 3, n: 1, kind: 'b' }] },
            choices: ['2/5', '5/6', '1/6'],
            answer: 1,
            explain: '通分して　3/6 + 2/6 = 5/6。分母どうしを　たしては　いけない。',
            explainVisual: { type: 'tape', rows: [
              { label: '3/6', d: 6, n: 3 },
              { label: '2/6', d: 6, n: 2, kind: 'b' },
              { label: '5/6', segs: [
                { w: 0.16666666666666666 },
                { w: 0.16666666666666666 },
                { w: 0.16666666666666666 },
                { w: 0.16666666666666666, kind: 'b' },
                { w: 0.16666666666666666, kind: 'b' },
                { w: 0.16666666666666666, kind: 'x' },
              ] },
            ] },
          },
          {
            q: '3/4 − 1/2 は？',
            visual: { type: 'tape', rows: [{ label: '3/4', d: 4, n: 3 }, { label: '1/2', d: 2, n: 1, kind: 'b' }] },
            choices: ['1/4', '2/2', '1/2'],
            answer: 0,
            explain: '1/2 を　2/4 に　して　3/4 − 2/4 = 1/4。',
            explainVisual: { type: 'tape', rows: [{ label: '3/4', d: 4, n: 3 }, { label: '2/4', d: 4, n: 2, kind: 'b' }] },
          },
          {
            q: '通分で　つかうのは？',
            visual: { type: 'tape', rows: [{ label: '1/2', d: 6, n: 3 }, { label: '1/3', d: 6, n: 2, kind: 'b' }] },
            choices: ['最大公約数', '最小公倍数'],
            answer: 1,
            explain: '分母の　最小公倍数に　そろえる。',
          },
        ],
      },
    ],
  },

  {
    key: 'heikin5',
    name: '平均',
    sub: 'ならして　考える',
    icon: '📊',
    sprite: 'chart',
    topics: [
      {
        key: 'basic',
        main: 'もとめかた',
        sub: '合計　÷　個数',
        steps: [
          {
            heading: 'でこぼこを　ならす',
            visual: { type: 'stack', items: [
              { type: 'chart', kind: 'bar', labels: ['A', 'B', 'C'], values: [3, 5, 7], max: 8, step: 2, unit: 'こ', show: true, avg: 5, label: 'でこぼこ' },
              { type: 'chart', kind: 'bar', labels: ['A', 'B', 'C'], values: [5, 5, 5], max: 8, step: 2, unit: 'こ', show: true, avg: 5, label: 'ならすと　みんな　5こ' },
            ] },
            body: '多い　ところから　少ない　ところへ　うつして、ぜんぶ　同じに　した　ときの　大きさが　平均。\n「ならした　大きさ」と　考えると　わかりやすい。',
            point: '平均＝ならした　大きさ。',
          },
          {
            heading: '公式',
            visual: { type: 'stack', items: [
              { type: 'chart', kind: 'bar', labels: ['A', 'B', 'C'], values: [3, 5, 7], max: 8, step: 2, unit: 'こ', show: true, avg: 5 },
              { type: 'text', text: '平均　＝　合計　÷　個数' },
            ] },
            body: 'ぜんぶ　たして、いくつ　あるかで　わる。\nたとえば　3, 5, 7　の　平均は　(3+5+7) ÷ 3 = 5。',
            point: '合計を　個数で　わる。',
          },
          {
            heading: '合計を　もとめる　ことも　できる',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { top: '合計　300点', segs: [
                  { w: 1, label: '60' },
                  { w: 1, label: '60' },
                  { w: 1, label: '60' },
                  { w: 1, label: '60' },
                  { w: 1, label: '60' },
                ] },
              ] },
              { type: 'text', text: '合計　＝　平均　×　個数' },
            ] },
            body: '平均が　わかって　いれば、ぎゃくに　合計を　もとめられる。\n「平均60点が　5教科」なら　合計は　300点。',
            point: '平均　×　個数　＝　合計。',
          },
          {
            heading: '0も　数に　入れる',
            visual: { type: 'stack', items: [
              { type: 'chart', kind: 'bar', labels: ['月', '火', '水'], values: [20, 0, 10], max: 25, step: 5, unit: 'ページ', show: true, avg: 10 },
              { type: 'table', head: ['日', '読んだ　ページ'], rows: [
                ['月', '20'], ['火', '0'], ['水', '10'], ['ごうけい', '30'],
              ] },
            ] },
            body: '0の　日も　個数に　入れて　わる。\n3日間なら　30 ÷ 3 = 10ページが　平均だね。',
            point: '0の　日も　数える。',
          },
        ],
        quiz: [
          {
            q: '4, 6, 8, 10 の　平均は？',
            visual: { type: 'chart', kind: 'bar', labels: ['A', 'B', 'C', 'D'], values: [4, 6, 8, 10], max: 10, step: 2, unit: 'こ', show: true },
            choices: ['6', '7', '8'],
            answer: 1,
            explain: '合計28 ÷ 4 = 7。',
            explainVisual: { type: 'chart', kind: 'bar', labels: ['A', 'B', 'C', 'D'], values: [4, 6, 8, 10], max: 10, step: 2, unit: 'こ', show: true, avg: 7 },
          },
          {
            q: '平均が　12で　個数が　5の　とき、合計は？',
            visual: { type: 'tape', rows: [
              { top: '合計　？', segs: [
                { w: 1, label: '12' },
                { w: 1, label: '12' },
                { w: 1, label: '12' },
                { w: 1, label: '12' },
                { w: 1, label: '12' },
              ] },
            ] },
            choices: ['17', '60', '2.4'],
            answer: 1,
            explain: '平均 × 個数 ＝ 12 × 5 ＝ 60。',
          },
          {
            q: '3日間で　0ページの　日が　あった　とき、平均を　出すには？',
            visual: { type: 'chart', kind: 'bar', labels: ['1日め', '2日め', '3日め'], values: [20, 0, 10], max: 25, step: 5, unit: 'ページ', show: true },
            choices: ['0の　日は　のぞいて　わる', '0の　日も　入れて　3で　わる'],
            answer: 1,
            explain: '0も　ひとつの　記ろくなので　個数に　入れる。',
          },
        ],
      },
    ],
  },

  {
    key: 'tanniryou5',
    name: '単位量あたりの　大きさ',
    sub: '1つぶんで　くらべる',
    icon: '⚖️',
    sprite: 'scale',
    topics: [
      {
        key: 'basic',
        main: 'くらべかた',
        sub: '1つあたりに　そろえる',
        steps: [
          {
            heading: 'そのままでは　くらべられない',
            visual: { type: 'stack', items: [
              { type: 'rooms', items: [{ cells: 6, n: 4, label: 'A　6まいに　4人' }, { cells: 8, n: 5, label: 'B　8まいに　5人' }] },
              { type: 'table', head: ['部屋', 'たたみ', '人数'], rows: [
                ['A', '6まい', '4人'],
                ['B', '8まい', '5人'],
              ] },
            ] },
            body: 'どちらが　こんで　いるか、たたみの　数だけでも　人数だけでも　わからない。\n2つの　ことが　どちらも　ちがう　ときは　くらべられないんだ。',
            point: '2つとも　ちがう　ときは　そろえてから　くらべる。',
          },
          {
            heading: '1つあたりに　そろえる',
            visual: { type: 'stack', items: [
              { type: 'rooms', items: [{ cells: 6, n: 4, label: 'A　6まいに　4人' }, { cells: 8, n: 5, label: 'B　8まいに　5人' }] },
              { type: 'table', head: ['部屋', '1まいあたりの　人数'], rows: [
                ['A', '4 ÷ 6 = 約0.67人'],
                ['B', '5 ÷ 8 = 約0.63人'],
              ] },
            ] },
            body: 'たたみ1まいあたりの　人数を　出せば　くらべられる。\n数が　大きい　ほうが　こんで　いる。',
            point: '「1つあたり」に　なおすのが　コツ。',
          },
          {
            heading: 'どちらで　わるかを　決める',
            visual: { type: 'table', head: ['もとめたい　もの', '計算'], rows: [
              ['1まいあたりの　人数', '人数　÷　まい数'],
              ['1人あたりの　まい数', 'まい数　÷　人数'],
            ] },
            body: '「○あたり」の　○が　わる数に　なる。\nどちらを　1に　そろえるのかを　先に　きめよう。',
            point: '「〜あたり」の　ことばで　わる数が　きまる。',
          },
          {
            heading: 'くらしの　中の　単位量',
            visual: { type: 'table', head: ['よび名', 'いみ'], rows: [
              ['人口密度', '1km²あたりの　人数'],
              ['ねだん', '1kgあたりの　円'],
              ['ねんぴ', '1Lあたりの　km'],
            ] },
            body: 'ニュースや　買いものでも　単位量あたりの　考えが　つかわれて　いる。\nお得かどうかを　くらべる　ときにも　べんりだよ。',
            point: '身の　まわりに　たくさん　ある　考えかた。',
          },
        ],
        quiz: [
          {
            q: '6まいに　4人と　8まいに　5人、こんで　いるのは？',
            visual: { type: 'rooms', items: [{ cells: 6, n: 4, label: '6まいに　4人' }, { cells: 8, n: 5, label: '8まいに　5人' }] },
            choices: ['6まいに　4人', '8まいに　5人'],
            answer: 0,
            explain: '1まいあたり　0.67人　と　0.63人。前の　ほうが　多い。',
          },
          {
            q: '「1km²あたりの　人数」を　なんと　いう？',
            choices: ['人口密度', '平均', '割合'],
            answer: 0,
            explain: '人口密度と　いう。',
          },
          {
            q: '300gで　600円の　肉。1gあたりの　ねだんは？',
            visual: { type: 'tape', rows: [
              { label: '重さ', segs: [{ w: 1, label: '300g' }] },
              { label: 'ねだん', segs: [{ w: 1, label: '600円', kind: 'b' }] },
            ] },
            choices: ['2円', '20円', '0.5円'],
            answer: 0,
            explain: '600 ÷ 300 = 2円。',
          },
        ],
      },
    ],
  },

  {
    key: 'hayasa5',
    name: '速さ',
    sub: '道のり・時間・速さ',
    icon: '🏃',
    sprite: 'runner',
    topics: [
      {
        key: 'basic',
        main: '3つの　公式',
        sub: 'みはじ',
        steps: [
          {
            heading: '速さは　単位量あたりの　仲間',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { top: '3時間で　120km', segs: [
                  { w: 1, label: '40km', under: '1時間' },
                  { w: 1, label: '40km', under: '1時間' },
                  { w: 1, label: '40km', under: '1時間' },
                ] },
              ] },
              { type: 'text', text: '速さ　＝　道のり　÷　時間' },
            ] },
            body: '速さは「1時間あたり（1分あたり）に　どれだけ　進むか」。\nこれも　単位量あたりの　大きさの　ひとつだよ。',
            point: '速さ＝1時間（1分・1秒）あたりの　道のり。',
          },
          {
            heading: '3つの　公式',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 150, h: 140, items: [
                ['c', 75, 70, 64, 'pale'],
                ['l', 11, 70, 139, 70],
                ['l', 75, 70, 75, 134],
                ['t', 75, 40, '道のり'],
                ['t', 44, 92, '速さ'],
                ['t', 106, 92, '時間'],
              ] },
              { type: 'table', head: ['もとめる　もの', '公式'], rows: [
                ['速さ', '道のり　÷　時間'],
                ['道のり', '速さ　×　時間'],
                ['時間', '道のり　÷　速さ'],
              ] },
            ] },
            body: '3つの　うち　2つが　わかれば、のこり　1つが　もとめられる。\n「みちのり・はやさ・じかん」で「みはじ」と　おぼえる　人も　多い。',
            point: '道のり　＝　速さ　×　時間　が　もとの　形。',
          },
          {
            heading: '速さの　たんい',
            visual: { type: 'table', head: ['たんい', 'いみ'], rows: [
              ['時速 40km', '1時間に　40km　進む'],
              ['分速 80m', '1分間に　80m　進む'],
              ['秒速 5m', '1秒間に　5m　進む'],
            ] },
            body: 'どの　時間を　1と　するかで　よび名が　かわる。\n時速・分速・秒速の　3つを　つかいわけるよ。',
            point: '「時速」は　1時間あたり。',
          },
          {
            heading: 'たんいを　そろえてから　計算する',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { top: '60分で　60km', segs: [
                  { w: 1, label: '10km', under: '10分' },
                  { w: 1, label: '10km', under: '10分' },
                  { w: 1, label: '10km', under: '10分' },
                  { w: 1, label: '10km', under: '10分' },
                  { w: 1, label: '10km', under: '10分' },
                  { w: 1, label: '10km', under: '10分' },
                ] },
                { top: '10分を　大きく　した　ところ', segs: [
                  { w: 0.6, label: '1km', kind: 'b', under: '1分' },
                  { w: 0.6, label: '1km', kind: 'b', under: '1分' },
                  { w: 0.6, label: '1km', kind: 'b', under: '1分' },
                  { w: 0.6, label: '1km', kind: 'b', under: '1分' },
                  { w: 0.6, label: '1km', kind: 'b', under: '1分' },
                  { w: 0.6, label: '1km', kind: 'b', under: '1分' },
                  { w: 0.6, label: '1km', kind: 'b', under: '1分' },
                  { w: 0.6, label: '1km', kind: 'b', under: '1分' },
                  { w: 0.6, label: '1km', kind: 'b', under: '1分' },
                  { w: 0.6, label: '1km', kind: 'b', under: '1分' },
                ] },
              ] },
              { type: 'text', text: '時速 60km　→　分速 1km　→　秒速 約16.7m' },
            ] },
            body: '時速を　分速に　するには　60で　わる。分速を　秒速に　するにも　60で　わる。\n計算の　前に　たんいを　そろえるのが　いちばん　大じ。',
            point: '時間の　たんいが　ちがう　まま　計算しない。',
          },
        ],
        quiz: [
          {
            q: '120kmを　2時間で　進む　ときの　速さは？',
            visual: { type: 'tape', rows: [{ top: '120km', segs: [{ w: 1, label: '？km', under: '1時間' }, { w: 1, label: '？km', under: '1時間' }] }] },
            choices: ['時速 60km', '時速 240km', '時速 2km'],
            answer: 0,
            explain: '道のり ÷ 時間 ＝ 120 ÷ 2 ＝ 時速60km。',
          },
          {
            q: '時速40kmで　3時間　進むと　道のりは？',
            visual: { type: 'tape', rows: [
              { top: '？km', segs: [
                { w: 1, label: '40km', under: '1時間' },
                { w: 1, label: '40km', under: '1時間' },
                { w: 1, label: '40km', under: '1時間' },
              ] },
            ] },
            choices: ['120km', '43km', '13km'],
            answer: 0,
            explain: '速さ × 時間 ＝ 40 × 3 ＝ 120km。',
          },
          {
            q: '時速60kmは　分速　何km？',
            visual: { type: 'tape', rows: [
              { top: '60分で　60km', segs: [
                { w: 1, label: '10分' },
                { w: 1, label: '10分' },
                { w: 1, label: '10分' },
                { w: 1, label: '10分' },
                { w: 1, label: '10分' },
                { w: 1, label: '10分' },
              ] },
            ] },
            choices: ['分速 1km', '分速 60km', '分速 3600km'],
            answer: 0,
            explain: '60 ÷ 60 ＝ 分速1km。',
          },
        ],
      },
    ],
  },

  {
    key: 'wariai5',
    name: '割合と　百分率',
    sub: 'くらべる量・もとにする量',
    icon: '💯',
    sprite: 'chart',
    topics: [
      {
        key: 'basic',
        main: '割合',
        sub: '何倍に　あたるか',
        steps: [
          {
            heading: 'もとに　する　量を　見つける',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { label: 'もと', segs: [{ w: 20, label: '20人（1）', kind: 'dim' }] },
                { label: 'くらべる', segs: [{ w: 5, label: '5人', kind: 'b' }] },
              ] },
              { type: 'text', text: '割合　＝　くらべる量　÷　もとに　する量' },
            ] },
            body: 'わり算で「何倍に　あたるか」を　出したものが　割合。\nいちばん　大じなのは「もとに　する量」が　どれかを　見ぬく　こと。',
            point: '「〜の」の　前が　もとに　する量に　なる　ことが　多い。',
          },
          {
            heading: '百分率（％）',
            visual: { type: 'stack', items: [
              { type: 'blocks', rows: 10, cols: 10, filled: 25, label: '100この　うち　25こ ＝ 25%' },
              { type: 'table', head: ['割合', '百分率', '歩合'], rows: [
                ['1', '100%', '10割'],
                ['0.5', '50%', '5割'],
                ['0.1', '10%', '1割'],
                ['0.01', '1%', '1分'],
              ] },
            ] },
            body: '割合を　100ばいして「％」を　つけたものが　百分率。\n0.25　なら　25％だね。',
            point: '％に　するには　100を　かける。',
          },
          {
            heading: '3つの　もとめかた',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { label: 'もと', segs: [{ w: 1, label: 'もとに　する量（1）', kind: 'dim' }] },
                { label: 'くらべる', segs: [{ w: 0.4, label: '0.4', kind: 'b' }] },
              ] },
              { type: 'table', head: ['もとめる　もの', '公式'], rows: [
                ['割合', 'くらべる量　÷　もとに　する量'],
                ['くらべる量', 'もとに　する量　×　割合'],
                ['もとに　する量', 'くらべる量　÷　割合'],
              ] },
            ] },
            body: '速さと　同じで、3つの　うち　2つが　わかれば　のこりが　出る。\n図（線分図）を　かくと　どれを　もとめるのかが　はっきり　するよ。',
            point: 'まず　図を　かいて　考える。',
          },
          {
            heading: '○割引き・○％増し',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ top: 'もとの　ねだん（1）', segs: [{ w: 8, label: 'はらう　0.8' }, { w: 2, label: '2割引き', kind: 'x' }] }] },
              { type: 'table', head: ['言いかた', '計算'], rows: [
                ['2割引き', '× 0.8（1 − 0.2）'],
                ['20%引き', '× 0.8'],
                ['10%増し', '× 1.1'],
              ] },
            ] },
            body: '「引き」は　1から　ひいた　数を　かける。\n「増し」は　1に　たした　数を　かける。買いものでも　つかえるね。',
            point: '1を　もとに　して　たす・ひく。',
          },
        ],
        quiz: [
          {
            q: '20人の　うち　5人の　割合は？',
            visual: { type: 'blocks', rows: 2, cols: 10, filled: 5 },
            choices: ['0.25', '4', '0.4'],
            answer: 0,
            explain: '5 ÷ 20 = 0.25（25%）。',
          },
          {
            q: '0.3 を　百分率に　すると？',
            visual: { type: 'blocks', rows: 10, cols: 10, filled: 30 },
            choices: ['3%', '30%', '300%'],
            answer: 1,
            explain: '100を　かけて　30%。',
          },
          {
            q: '1000円の　品物が　2割引き。いくら？',
            visual: { type: 'tape', rows: [{ top: '1000円', segs: [{ w: 8, label: '？円' }, { w: 2, label: '2割引き', kind: 'x' }] }] },
            choices: ['800円', '980円', '200円'],
            answer: 0,
            explain: '1000 × 0.8 = 800円。',
          },
          {
            q: '「クラスの　人数の　40%」の　もとに　する量は？',
            visual: { type: 'tape', rows: [{ top: 'クラスの　人数', segs: [{ w: 4, label: '40%', kind: 'b' }, { w: 6, label: '', kind: 'x' }] }] },
            choices: ['クラスの　人数', '40%', 'わからない'],
            answer: 0,
            explain: '「〜の」の　前に　ある　ものが　もとに　する量。',
          },
        ],
      },
    ],
  },

  {
    key: 'obigraph5',
    name: '帯グラフと　円グラフ',
    sub: '割合を　図に　する',
    icon: '🥧',
    sprite: 'chart',
    topics: [
      {
        key: 'basic',
        main: 'よみかた',
        sub: '全体を　100%と　見る',
        steps: [
          {
            heading: '割合を　あらわす　グラフ',
            visual: { type: 'stack', items: [
              { type: 'stack', items: [
                { type: 'tape', rows: [
                  { segs: [
                    { w: 40, label: 'サッカー', kind: 'a', under: '40%' },
                    { w: 30, label: '野球', kind: 'b', under: '30%' },
                    { w: 20, label: '水泳', kind: 'g', under: '20%' },
                    { w: 10, label: '他', kind: 'dim', under: '10%' },
                  ] },
                ] },
                { type: 'pie', items: [
                  { r: 62, segs: [{ p: 40, label: 'サッカー' }, { p: 30, label: '野球' }, { p: 20, label: '水泳' }, { p: 10, label: '他' }] },
                ] },
              ] },
              { type: 'table', head: ['グラフ', 'むいて　いる　こと'], rows: [
                ['ぼうグラフ', '大きさを　くらべる'],
                ['折れ線グラフ', 'かわりかたを　見る'],
                ['帯・円グラフ', '全体に　しめる　割合を　見る'],
              ] },
            ] },
            body: '全体を　100%（1つの　帯や　円）と　して、\nその　中の　わりふりを　あらわすのが　帯グラフ・円グラフ。',
            point: '割合を　見るなら　帯グラフ・円グラフ。',
          },
          {
            heading: 'かきかたの　きまり',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [
                { segs: [
                  { w: 40, label: 'サッカー', kind: 'a', under: '40%' },
                  { w: 30, label: '野球', kind: 'b', under: '30%' },
                  { w: 20, label: '水泳', kind: 'g', under: '20%' },
                  { w: 10, label: '他', kind: 'dim', under: '10%' },
                ] },
              ] },
              { type: 'table', head: ['じゅん', 'すること'], rows: [
                ['①', '百分率を　計算する（合計が　100%に　なるように）'],
                ['②', '大きい　じゅんに　ならべる'],
                ['③', '「その他」は　さいごに　まとめる'],
              ] },
            ] },
            body: '大きい　じゅんに　ならべると　くらべやすい。\n「その他」だけは　大きさに　かかわらず　さいごに　置くのが　きまり。',
            point: '大きい　じゅん、ただし「その他」は　さいご。',
          },
          {
            heading: '合計が　100%に　ならない　とき',
            visual: { type: 'text', text: '四捨五入の　せいで　99%や　101%に　なる　ことが　ある' },
            body: '百分率を　四捨五入すると、合計が　ちょうど　100%に　ならない　ことが　ある。\nその　ときは　いちばん　大きい　ものか「その他」で　調せいする。',
            point: '四捨五入の　ずれは　よく　おこる。',
          },
          {
            heading: '人数に　もどす',
            visual: { type: 'stack', items: [
              { type: 'tape', rows: [{ top: '全体　200人', segs: [{ w: 35, label: '35%', kind: 'b' }, { w: 65, label: '', kind: 'x' }] }] },
              { type: 'text', text: '全体 200人 × 35% = 70人' },
            ] },
            body: 'グラフから　じっさいの　数を　もとめる　ときは、\n全体の　数　×　割合　で　計算する。',
            point: '全体　×　割合　＝　その　部分の　数。',
          },
        ],
        quiz: [
          {
            q: '全体に　しめる　割合を　見るのに　むいて　いるのは？',
            choices: ['折れ線グラフ', '円グラフ'],
            answer: 1,
            explain: '円グラフ・帯グラフは　割合を　あらわす。',
            explainVisual: { type: 'pie', items: [
              { r: 62, segs: [{ p: 40, label: 'サッカー' }, { p: 30, label: '野球' }, { p: 20, label: '水泳' }, { p: 10, label: '他' }] },
            ] },
          },
          {
            q: '帯グラフで「その他」は　どこに　置く？',
            choices: ['大きさの　じゅんどおり', 'いちばん　さいご'],
            answer: 1,
            explain: '「その他」は　大きさに　関係なく　さいごに　まとめる。',
            explainVisual: { type: 'tape', rows: [
              { segs: [
                { w: 40, label: 'サッカー', kind: 'a', under: '40%' },
                { w: 30, label: '野球', kind: 'b', under: '30%' },
                { w: 20, label: '水泳', kind: 'g', under: '20%' },
                { w: 10, label: '他', kind: 'dim', under: '10%' },
              ] },
            ] },
          },
          {
            q: '全体400人の　25%は　何人？',
            visual: { type: 'tape', rows: [{ top: '全体　400人', segs: [{ w: 25, label: '25%', kind: 'b' }, { w: 75, label: '', kind: 'x' }] }] },
            choices: ['100人', '25人', '160人'],
            answer: 0,
            explain: '400 × 0.25 = 100人。',
          },
        ],
      },
    ],
  },

  {
    key: 'menseki5',
    name: '図形の　面積',
    sub: '三角形・平行四辺形・台形',
    icon: '📐',
    sprite: 'triangle_ruler',
    topics: [
      {
        key: 'sankaku',
        main: '三角形',
        sub: '底辺　×　高さ　÷　2',
        steps: [
          {
            heading: '長方形の　半分',
            visual: { type: 'geo', w: 200, h: 120, items: [
              ['p', [[20, 10], [180, 10], [180, 100], [20, 100]], 'x'],
              ['p', [[70, 10], [180, 100], [20, 100]], 'a'],
              ['l', 70, 10, 70, 100, 'dash'],
            ] },
            body: '三角形を　2つ　合わせると　長方形（平行四辺形）に　なる。\nだから　面積は　長方形の　半分に　なるんだ。',
            point: '三角形　＝　長方形の　半分。',
          },
          {
            heading: '公式',
            visual: { type: 'stack', items: [
              { type: 'geo', glow: [['底辺', 's0.1'], ['高さ', 'i1'], ['底辺と　高さは　垂直', 'i2']], w: 220, h: 130, items: [
                ['p', [[80, 12], [200, 100], [20, 100]], 'a'],
                ['l', 80, 12, 80, 100, 'hot dash'],
                ['r', 80, 100, 0],
                ['t', 110, 116, '底辺'],
                ['t', 98, 62, '高さ', 'start hot'],
              ] },
              { type: 'text', text: '三角形の　面積　＝　底辺　×　高さ　÷　2' },
            ] },
            body: 'どの　辺を　底辺に　しても　よいが、高さは　その　底辺に　垂直な　長さ。\nななめの　辺の　長さでは　ないので　注意。',
            point: '高さは　かならず　底辺に　垂直。',
          },
          {
            heading: '高さが　外に　ある　とき',
            visual: { type: 'stack', items: [
              { type: 'geo', glow: [['底辺', 's0.1'], ['高さ', 'i2'], ['のばした　線と　垂直', 'i1+i3']], w: 220, h: 130, items: [
                ['p', [[190, 12], [110, 100], [20, 100]], 'a'],
                ['l', 110, 100, 195, 100, 'dash'],
                ['l', 190, 12, 190, 100, 'hot dash'],
                ['r', 190, 100, 90],
                ['t', 65, 116, '底辺'],
                ['t', 183, 60, '高さ', 'end hot'],
              ] },
              { type: 'text', text: 'にぶい　三角形　→　高さは　図の　外に　とる' },
            ] },
            body: 'つぶれた　形の　三角形では、高さの　線が　図形の　外に　出る　ことも　ある。\nそれでも　公式は　同じ。',
            point: '高さが　外でも　公式は　かわらない。',
          },
        ],
        quiz: [
          {
            q: '底辺8cm、高さ5cmの　三角形の　面積は？',
            visual: { type: 'geo', w: 220, h: 130, items: [
              ['p', [[80, 12], [200, 100], [20, 100]], 'a'],
              ['l', 80, 12, 80, 100, 'hot dash'],
              ['r', 80, 100, 0],
              ['t', 110, 116, '8cm'],
              ['t', 98, 62, '5cm', 'start hot'],
            ] },
            choices: ['40cm²', '20cm²', '13cm²'],
            answer: 1,
            explain: '8 × 5 ÷ 2 ＝ 20cm²。',
          },
          {
            q: '三角形の　高さは　どんな　長さ？',
            visual: { type: 'geo', glow: [['高さ', 'i2']], w: 220, h: 120, items: [
              ['p', [[80, 12], [200, 100], [20, 100]], 'a'],
              ['t', 40, 50, 'ア'],
              ['l', 80, 12, 80, 100, 'dash'],
              ['t', 92, 66, 'イ'],
            ] },
            choices: ['ななめの　辺の　長さ', '底辺に　垂直な　長さ'],
            answer: 1,
            explain: '底辺に　垂直に　とった　長さが　高さ。',
          },
        ],
      },
      {
        key: 'heikou',
        main: '平行四辺形・台形',
        sub: '公式を　おぼえる',
        steps: [
          {
            heading: '平行四辺形は　長方形に　なおせる',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 300, h: 110, items: [
                ['p', [[40, 12], [125, 12], [100, 75], [15, 75]], 'a'],
                ['p', [[40, 12], [40, 75], [15, 75]], 'b'],
                ['t', 150, 44, '→', 'big'],
                ['p', [[195, 12], [280, 12], [255, 75], [195, 75]], 'a'],
                ['p', [[280, 12], [280, 75], [255, 75]], 'b'],
                ['t', 232, 94, '長方形に　なる', 'small'],
              ] },
              { type: 'text', text: '平行四辺形の　面積　＝　底辺　×　高さ' },
            ] },
            body: 'はしの　三角形を　切って　反対がわに　くっつけると　長方形に　なる。\nだから　たて×よこ　と　同じ　考えかたで　もとめられる。',
            point: '平行四辺形　＝　底辺　×　高さ（÷2 は　しない）。',
          },
          {
            heading: '台形の　公式',
            visual: { type: 'stack', items: [
              { type: 'geo', glow: [['上底', 's0.0'], ['下底', 's0.2'], ['上底　＋　下底', [['l', 50, 15, 110, 15], ['l', 110, 15, 240, 15]]]], w: 300, h: 120, items: [
                ['p', [[50, 15], [110, 15], [150, 85], [20, 85]], 'a'],
                ['p', [[110, 15], [240, 15], [210, 85], [150, 85]], 'b'],
                ['t', 80, 8, '上底', 'small'],
                ['t', 85, 100, '下底', 'small'],
                ['t', 175, 8, '下底', 'small'],
                ['t', 180, 100, '上底', 'small'],
              ] },
              { type: 'text', text: '台形の　面積　＝（上底　＋　下底）×　高さ　÷　2' },
            ] },
            body: '同じ　台形を　2つ　さかさに　くっつけると　平行四辺形に　なる。\nその　半分だから　÷2　が　つくんだ。',
            point: '上底と　下底を　たしてから　かける。',
          },
          {
            heading: 'ひし形の　公式',
            visual: { type: 'stack', items: [
              { type: 'geo', glow: [['対角線', 'i2 i3', '本'], ['長方形の　半分', 'i0']], w: 220, h: 150, items: [
                ['p', [[20, 12], [200, 12], [200, 118], [20, 118]], 'x'],
                ['p', [[110, 12], [200, 65], [110, 118], [20, 65]], 'a'],
                ['l', 20, 65, 200, 65, 'hot'],
                ['l', 110, 12, 110, 118, 'hot'],
                ['t', 152, 54, '対角線'],
                ['t', 104, 92, '対角線', 'end'],
              ] },
              { type: 'text', text: 'ひし形の　面積　＝　対角線　×　対角線　÷　2' },
            ] },
            body: 'ひし形は　2本の　対角線で　できる　長方形の　半分。\n辺の　長さでは　なく　対角線を　つかう　ところが　とくちょう。',
            point: 'ひし形は　対角線で　もとめる。',
          },
          {
            heading: 'まとめ',
            visual: { type: 'table', head: ['形', '公式'], rows: [
              ['長方形', 'たて　×　よこ'],
              ['三角形', '底辺　×　高さ　÷　2'],
              ['平行四辺形', '底辺　×　高さ'],
              ['台形', '（上底＋下底）×　高さ　÷　2'],
              ['ひし形', '対角線　×　対角線　÷　2'],
            ] },
            body: 'どの　公式も「長方形に　なおすと　どうなるか」から　できて　いる。\nまるおぼえより　なりたちを　知る　ほうが　わすれにくいよ。',
            point: 'すべて　長方形が　もと。',
          },
        ],
        quiz: [
          {
            q: '底辺6cm、高さ4cmの　平行四辺形の　面積は？',
            visual: { type: 'geo', w: 230, h: 130, items: [
              ['p', [[60, 12], [215, 12], [170, 100], [15, 100]], 'a'],
              ['l', 60, 12, 60, 100, 'hot dash'],
              ['r', 60, 100, 0],
              ['t', 92, 116, '6cm'],
              ['t', 72, 58, '4cm', 'start hot'],
            ] },
            choices: ['12cm²', '24cm²', '10cm²'],
            answer: 1,
            explain: '底辺 × 高さ ＝ 6 × 4 ＝ 24cm²。÷2　は　しない。',
          },
          {
            q: '上底3cm、下底5cm、高さ4cmの　台形の　面積は？',
            visual: { type: 'geo', w: 230, h: 140, items: [
              ['p', [[70, 25], [150, 25], [205, 105], [30, 105]], 'a'],
              ['l', 70, 25, 70, 105, 'hot dash'],
              ['r', 70, 105, 0],
              ['t', 110, 12, '3cm'],
              ['t', 118, 122, '5cm'],
              ['t', 82, 66, '4cm', 'start hot'],
            ] },
            choices: ['16cm²', '32cm²', '12cm²'],
            answer: 0,
            explain: '(3 + 5) × 4 ÷ 2 ＝ 16cm²。',
          },
          {
            q: '対角線が　6cmと　8cmの　ひし形の　面積は？',
            visual: { type: 'geo', w: 220, h: 150, items: [
              ['p', [[110, 12], [200, 65], [110, 118], [20, 65]], 'a'],
              ['l', 20, 65, 200, 65, 'hot'],
              ['l', 110, 12, 110, 118, 'hot'],
              ['t', 152, 54, '8cm'],
              ['t', 104, 92, '6cm', 'end'],
            ] },
            choices: ['48cm²', '24cm²', '14cm²'],
            answer: 1,
            explain: '6 × 8 ÷ 2 ＝ 24cm²。',
          },
        ],
      },
    ],
  },

  {
    key: 'taiseki5',
    name: '体積',
    sub: 'かさを　数で　あらわす',
    icon: '🧊',
    sprite: 'cube',
    topics: [
      {
        key: 'basic',
        main: '公式と　たんい',
        sub: 'たて×よこ×高さ',
        steps: [
          {
            heading: '1辺1cmの　立方体　いくつぶん',
            visual: { type: 'stack', items: [
              { type: 'box', w: 1, d: 1, h: 1, labels: ['1cm', '1cm', '1cm'], unit: 50 },
              { type: 'text', text: '1cm³　＝　1辺が　1cmの　立方体　1こ' },
            ] },
            body: '体積は、1辺1cmの　立方体が　いくつぶん　あるかで　あらわす。\nこれを　1立方センチメートル（1cm³）と　いう。',
            point: '体積＝1cm³　いくつぶん。',
          },
          {
            heading: '公式',
            visual: { type: 'stack', items: [
              { type: 'box', w: 4, d: 3, h: 2, labels: ['よこ', 'たて', '高さ'] },
              { type: 'table', head: ['形', '公式'], rows: [
                ['直方体', 'たて　×　よこ　×　高さ'],
                ['立方体', '1辺　×　1辺　×　1辺'],
              ] },
            ] },
            body: '面積は　2つ、体積は　3つの　長さを　かける。\n「かける　数が　1つ　ふえる」と　おぼえよう。',
            point: '体積は　3つの　長さを　かける。',
          },
          {
            heading: 'かさの　たんいとの　かんけい',
            visual: { type: 'stack', items: [
              { type: 'box', w: 1, d: 1, h: 1, labels: ['10cm', '10cm', '10cm'], unit: 80, label: '1L ＝ 1000cm³' },
              { type: 'table', head: ['たんい', 'おなじ　大きさ'], rows: [
                ['1cm³', '1mL'],
                ['1000cm³', '1L'],
                ['1m³', '1000L'],
              ] },
            ] },
            body: '理科や　くらしで　つかう　mL・L とも　つながって　いる。\n1Lは　1辺10cmの　立方体の　体積だよ。',
            point: '1L ＝ 1000cm³。',
          },
          {
            heading: '分けて　もとめる',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 220, h: 140, items: [
                ['p', [[20, 20], [70, 20], [70, 70], [70, 120], [20, 120]], 'a'],
                ['p', [[70, 70], [160, 70], [160, 120], [70, 120]], 'b'],
                ['p', [[20, 20], [45, 4], [95, 4], [70, 20]], 'top'],
                ['p', [[70, 20], [95, 4], [95, 54], [70, 70]], 'side'],
                ['p', [[70, 70], [95, 54], [185, 54], [160, 70]], 'top'],
                ['p', [[160, 70], [185, 54], [185, 104], [160, 120]], 'side'],
                ['t', 45, 70, '①'],
                ['t', 115, 96, '②'],
              ] },
              { type: 'text', text: 'でこぼこの　形　→　直方体　2つに　分ける' },
            ] },
            body: '面積の　ときと　同じで、ふくざつな　形は　直方体に　分けて　たす。\n大きな　直方体から　ひく　やりかたも　つかえる。',
            point: '分ける　か　ひく　かで　もとめる。',
          },
        ],
        quiz: [
          {
            q: 'たて2cm、よこ3cm、高さ4cmの　直方体の　体積は？',
            visual: { type: 'box', w: 3, d: 2, h: 4, labels: ['よこ3cm', 'たて2cm', '4cm'] },
            choices: ['9cm³', '24cm³', '12cm³'],
            answer: 1,
            explain: '2 × 3 × 4 ＝ 24cm³。',
          },
          {
            q: '1辺が　5cmの　立方体の　体積は？',
            visual: { type: 'box', w: 5, d: 5, h: 5, labels: ['5cm', '5cm', '5cm'] },
            choices: ['15cm³', '25cm³', '125cm³'],
            answer: 2,
            explain: '5 × 5 × 5 ＝ 125cm³。',
          },
          {
            q: '1L は　何cm³？',
            visual: { type: 'box', w: 1, d: 1, h: 1, labels: ['10cm', '10cm', '10cm'], unit: 80, label: '1L' },
            choices: ['100cm³', '1000cm³', '10000cm³'],
            answer: 1,
            explain: '1L ＝ 1000cm³（1辺10cmの　立方体）。',
            explainVisual: { type: 'box', w: 10, d: 10, h: 10, unit: 12, label: '10 × 10 × 10 ＝ 1000こ' },
          },
        ],
      },
    ],
  },

  {
    key: 'enshuu5',
    name: '円周',
    sub: '円の　まわりの　長さ',
    icon: '⭕',
    sprite: 'compass',
    topics: [
      {
        key: 'basic',
        main: '円周率',
        sub: '3.14',
        steps: [
          {
            heading: '直径の　約3.14ばい',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 320, h: 110, items: [
                ['c', 47, 46, 40, 'pale'],
                ['l', 7, 46, 87, 46, 'hot'],
                ['t', 47, 34, '直径', 'small'],
                ['l', 47, 86, 298, 86, 'bold'],
                ['l', 47, 80, 47, 92, 'hot'],
                ['l', 127, 80, 127, 92, 'hot'],
                ['l', 207, 80, 207, 92, 'hot'],
                ['l', 287, 80, 287, 92, 'hot'],
                ['t', 87, 102, '直径', 'small'],
                ['t', 167, 102, '直径', 'small'],
                ['t', 247, 102, '直径', 'small'],
                ['t', 210, 68, '円周（直径の　約3.14こぶん）', 'small'],
              ] },
              { type: 'text', text: '円周　÷　直径　＝　3.14…' },
            ] },
            body: 'どんな　大きさの　円でも、円周を　直径で　わると　いつも　同じ　数に　なる。\nこの　数を　円周率と　いい、ふつうは　3.14　を　つかう。',
            point: '円周率は　どの　円でも　同じ。',
          },
          {
            heading: '公式',
            visual: { type: 'stack', items: [
              { type: 'geo', glow: [['直径', 'i1'], ['円周', 'i0']], w: 150, h: 140, items: [['c', 75, 70, 58, 'pale'], ['l', 17, 70, 133, 70, 'hot'], ['t', 75, 54, '直径'], ['c', 75, 70, 3, 'dark']] },
              { type: 'table', head: ['もとめる　もの', '公式'], rows: [
                ['円周', '直径　×　3.14'],
                ['直径', '円周　÷　3.14'],
              ] },
            ] },
            body: '半径しか　わかって　いない　ときは、まず　直径（半径×2）に　なおしてから　かける。\nここを　とばすと　こたえが　半分に　なって　しまう。',
            point: '半径の　ときは　2ばいして　直径に　する。',
          },
          {
            heading: '円周の　一部（弧）',
            visual: { type: 'stack', items: [
              { type: 'geo', glow: [['円周の　半分', [['d', 'M20 85A65 65 0 0 1 150 85']]], ['直径', 'i1']], w: 170, h: 110, items: [
                ['d', 'M20 85A65 65 0 0 1 150 85Z', 'pale'],
                ['l', 20, 85, 150, 85, 'hot'],
                ['t', 85, 100, '直径', 'hot'],
                ['t', 85, 50, '円周 ÷ 2', 'small'],
              ] },
              { type: 'text', text: '半円の　まわり　＝　円周　÷　2　＋　直径' },
            ] },
            body: '半円の　まわりの　長さを　もとめる　ときは、\nまるい　ぶん（円周÷2）に　まっすぐな　ぶん（直径）を　たすのを　わすれずに。',
            point: '「まわりの　長さ」は　まっすぐな　ぶんも　たす。',
          },
        ],
        quiz: [
          {
            q: '直径10cmの　円の　円周は？',
            visual: { type: 'geo', w: 150, h: 140, items: [['c', 75, 70, 58, 'pale'], ['l', 17, 70, 133, 70, 'hot'], ['t', 75, 54, '10cm'], ['c', 75, 70, 3, 'dark']] },
            choices: ['31.4cm', '15.7cm', '62.8cm'],
            answer: 0,
            explain: '10 × 3.14 ＝ 31.4cm。',
          },
          {
            q: '半径5cmの　円の　円周は？',
            visual: { type: 'geo', w: 150, h: 140, items: [['c', 75, 70, 58, 'pale'], ['l', 75, 70, 133, 70, 'hot'], ['t', 104, 54, '5cm'], ['c', 75, 70, 3, 'dark']] },
            choices: ['15.7cm', '31.4cm', '78.5cm'],
            answer: 1,
            explain: '直径は　10cm。10 × 3.14 ＝ 31.4cm。',
          },
          {
            q: '円周率は　およそ　いくつ？',
            choices: ['2.14', '3.14', '4.14'],
            answer: 1,
            explain: '3.14 を　つかう。',
            explainVisual: { type: 'geo', w: 320, h: 110, items: [
              ['c', 47, 46, 40, 'pale'],
              ['l', 7, 46, 87, 46, 'hot'],
              ['t', 47, 34, '直径', 'small'],
              ['l', 47, 86, 298, 86, 'bold'],
              ['l', 47, 80, 47, 92, 'hot'],
              ['l', 127, 80, 127, 92, 'hot'],
              ['l', 207, 80, 207, 92, 'hot'],
              ['l', 287, 80, 287, 92, 'hot'],
              ['t', 87, 102, '直径', 'small'],
              ['t', 167, 102, '直径', 'small'],
              ['t', 247, 102, '直径', 'small'],
              ['t', 210, 68, '円周（直径の　約3.14こぶん）', 'small'],
            ] },
          },
        ],
      },
    ],
  },

  {
    key: 'kakuchuu5',
    name: '角柱と　円柱',
    sub: '立体の　なまえと　展開図',
    icon: '🧊',
    sprite: 'cube',
    topics: [
      {
        key: 'basic',
        main: 'なまえ',
        sub: '底面の　形で　きまる',
        steps: [
          {
            heading: '上と　下が　同じ　形の　立体',
            visual: { type: 'stack', items: [
              { type: 'prism', items: [{ n: 3, label: '三角柱' }, { n: 4, label: '四角柱' }, { n: 5, label: '五角柱' }, { n: 0, label: '円柱' }] },
              { type: 'table', head: ['底面の　形', 'なまえ'], rows: [
                ['三角形', '三角柱'],
                ['四角形', '四角柱'],
                ['五角形', '五角柱'],
                ['円', '円柱'],
              ] },
            ] },
            body: '上と　下に　同じ　形が　向かいあって　いる　立体を　角柱・円柱と　いう。\nこの　面を　底面、よこの　面を　側面と　いうよ。',
            point: 'なまえは　底面の　形で　きまる。',
          },
          {
            heading: '面・辺・頂点の　数',
            visual: { type: 'stack', items: [
              { type: 'prism', glow: [['面', 'f', 'つ'], ['辺', 's', '本'], ['頂点', 'c', 'つ']], items: [{ n: 3, r: 42, h: 80, label: '三角柱' }] },
              { type: 'table', head: ['立体', '面', '辺', '頂点'], rows: [
                ['三角柱', '5', '9', '6'],
                ['四角柱', '6', '12', '8'],
                ['五角柱', '7', '15', '10'],
              ] },
            ] },
            body: '底面の　角の　数を　□と　すると、面は　□＋2、辺は　□×3、頂点は　□×2。\nきまりが　あるので　数えなくても　わかる。',
            point: '底面の　角の　数から　計算できる。',
          },
          {
            heading: '展開図',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 300, h: 170, items: [
                ['c', 150, 28, 24, 'b'],
                ['p', [[75, 54], [225, 54], [225, 114], [75, 114]], 'a'],
                ['c', 150, 140, 24, 'b'],
                ['t', 150, 84, '側面'],
                ['t', 150, 28, '底面', 'small'],
                ['t', 150, 140, '底面', 'small'],
                ['t', 68, 84, '高さ', 'small end'],
                ['t', 216, 44, '円周と　同じ', 'small'],
              ] },
              { type: 'text', text: '側面を　ひらくと　長方形に　なる' },
            ] },
            body: '角柱・円柱の　側面を　ひらくと　長方形に　なる。\n円柱の　場合、長方形の　よこの　長さは　底面の　円周と　同じ。',
            point: '円柱の　側面の　よこ　＝　円周。',
          },
          {
            heading: '見取図の　かきかた',
            visual: { type: 'stack', items: [
              { type: 'prism', items: [{ n: 4, r: 48, h: 70 }] },
              { type: 'table', head: ['きまり', '中み'], rows: [
                ['見える　辺', '実線で　かく'],
                ['見えない　辺', '点線で　かく'],
                ['平行な　辺', '平行に　かく'],
              ] },
            ] },
            body: '立体を　紙に　かく　ときは、見えない　ところを　点線で　あらわす。\nこうすると　おくゆきが　つたわる。',
            point: '見えない　辺は　点線。',
          },
        ],
        quiz: [
          {
            q: '底面が　五角形の　角柱の　なまえは？',
            visual: { type: 'prism', items: [{ n: 5, r: 42, h: 74 }] },
            choices: ['五角すい', '五角柱'],
            answer: 1,
            explain: '上下に　同じ　五角形が　ある　立体は　五角柱。',
          },
          {
            q: '三角柱の　辺の　数は？',
            visual: { type: 'prism', glow: [['辺', 's', '本']], items: [{ n: 3, r: 42, h: 80 }] },
            choices: ['6本', '9本', '12本'],
            answer: 1,
            explain: '底面の　角3つ × 3 ＝ 9本。',
          },
          {
            q: '円柱の　側面を　ひらくと　どんな　形？',
            visual: { type: 'prism', items: [{ n: 0, r: 36, h: 70 }] },
            choices: ['円', '長方形', '三角形'],
            answer: 1,
            explain: '長方形に　なる。よこの　長さは　底面の　円周と　同じ。',
            explainVisual: { type: 'geo', w: 300, h: 170, items: [
              ['c', 150, 28, 24, 'b'],
              ['p', [[75, 54], [225, 54], [225, 114], [75, 114]], 'a'],
              ['c', 150, 140, 24, 'b'],
              ['t', 150, 84, '側面'],
              ['t', 150, 28, '底面', 'small'],
              ['t', 150, 140, '底面', 'small'],
              ['t', 68, 84, '高さ', 'small end'],
              ['t', 216, 44, '円周と　同じ', 'small'],
            ] },
          },
        ],
      },
    ],
  },

  {
    key: 'zukeiKaku5',
    name: '図形の　角',
    sub: '三角形・多角形の　角の　和',
    icon: '📐',
    sprite: 'triangle_ruler',
    topics: [
      {
        key: 'basic',
        main: '角の　和',
        sub: '180度が　もと',
        steps: [
          {
            heading: '三角形の　角の　和は　180度',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 320, h: 120, items: [
                ['p', [[82, 12], [139, 100], [10, 100]], 'pale'],
                ['d', 'M10 100L30 100A20 20 0 0 0 23 84Z', 'a'],
                ['d', 'M139 100L119 100A20 20 0 0 1 128 83Z', 'b'],
                ['d', 'M82 12L71 28.5A20 20 0 0 0 93 28.7Z', 'g'],
                ['t', 165, 60, '→', 'big'],
                ['l', 185, 85, 315, 85, 'bold'],
                ['d', 'M250 85L290 85A40 40 0 0 0 275 54Z', 'a'],
                ['d', 'M250 85L275 54A40 40 0 0 0 228 51.5Z', 'g'],
                ['d', 'M250 85L228 51.5A40 40 0 0 0 210 85Z', 'b'],
                ['t', 250, 102, '180度'],
              ] },
              { type: 'text', text: '3つの　角を　合わせると　一直線（180度）' },
            ] },
            body: '三角形の　3つの　角を　切って　ならべると、ぴったり　一直線に　なる。\nどんな　形の　三角形でも　かならず　180度。',
            point: '三角形の　内角の　和　＝　180度。',
          },
          {
            heading: '四角形は　360度',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 210, h: 120, items: [
                ['p', [[45, 15], [170, 8], [195, 100]], 'a'],
                ['p', [[45, 15], [195, 100], [15, 92]], 'b'],
                ['t', 140, 42, '180度'],
                ['t', 78, 72, '180度'],
              ] },
              { type: 'text', text: '四角形　＝　三角形　2つ分　＝　180 × 2' },
            ] },
            body: '四角形は　対角線で　三角形　2つに　分けられる。\nだから　角の　和は　180 × 2 ＝ 360度。',
            point: '四角形の　内角の　和　＝　360度。',
          },
          {
            heading: '多角形の　きまり',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 180, h: 160, items: [
                ['p', [[90, 8], [158.5, 57.7], [132.3, 138.2], [47.7, 138.3], [21.5, 57.8]], 'a'],
                ['p', [[90, 8], [158.5, 57.7], [132.3, 138.2]], 'a'],
                ['p', [[90, 8], [132.3, 138.2], [47.7, 138.3]], 'b'],
                ['p', [[90, 8], [47.7, 138.3], [21.5, 57.8]], 'g'],
              ] },
              { type: 'table', head: ['形', '三角形の　数', '角の　和'], rows: [
                ['三角形', '1', '180度'],
                ['四角形', '2', '360度'],
                ['五角形', '3', '540度'],
                ['六角形', '4', '720度'],
              ] },
            ] },
            body: '○角形は　三角形　（○−2）個に　分けられる。\nだから　角の　和は　180 × (○−2) で　もとめられる。',
            point: '内角の　和　＝　180　×（辺の数　−　2）。',
          },
          {
            heading: 'わからない　角を　もとめる',
            visual: { type: 'stack', items: [
              { type: 'geo', w: 220, h: 140, items: [
                ['p', [[127, 14], [184, 112], [45, 112]], 'a'],
                ['t', 68, 100, '50°', 'small'],
                ['t', 160, 100, '60°', 'small'],
                ['t', 126, 42, '70°', 'hot'],
              ] },
              { type: 'text', text: '180 − 50 − 60 ＝ 70' },
            ] },
            body: '2つの　角が　わかって　いれば、180から　ひいて　のこりの　角が　わかる。\n四角形なら　360から　ひく。',
            point: '和から　ひけば　のこりの　角が　出る。',
          },
        ],
        quiz: [
          {
            q: '三角形の　3つの　角の　和は？',
            visual: { type: 'geo', w: 220, h: 140, items: [
              ['p', [[127, 14], [184, 112], [45, 112]], 'a'],
              ['t', 68, 100, '', 'small'],
              ['t', 160, 100, '', 'small'],
              ['t', 126, 42, '', 'hot'],
            ] },
            choices: ['90度', '180度', '360度'],
            answer: 1,
            explain: 'どんな　三角形でも　180度。',
          },
          {
            q: '2つの　角が　50度と　60度の　三角形。のこりの　角は？',
            visual: { type: 'geo', w: 220, h: 140, items: [
              ['p', [[127, 14], [184, 112], [45, 112]], 'a'],
              ['t', 68, 100, '50°', 'small'],
              ['t', 160, 100, '60°', 'small'],
              ['t', 126, 42, '？', 'hot'],
            ] },
            choices: ['70度', '80度', '110度'],
            answer: 0,
            explain: '180 − 50 − 60 ＝ 70度。',
          },
          {
            q: '五角形の　角の　和は？',
            visual: { type: 'geo', w: 180, h: 160, items: [['p', [[90, 8], [158.5, 57.7], [132.3, 138.2], [47.7, 138.3], [21.5, 57.8]], 'a']] },
            choices: ['360度', '540度', '720度'],
            answer: 1,
            explain: '180 × (5 − 2) ＝ 540度。',
            explainVisual: { type: 'geo', w: 180, h: 160, items: [
              ['p', [[90, 8], [158.5, 57.7], [132.3, 138.2], [47.7, 138.3], [21.5, 57.8]], 'a'],
              ['p', [[90, 8], [158.5, 57.7], [132.3, 138.2]], 'a'],
              ['p', [[90, 8], [132.3, 138.2], [47.7, 138.3]], 'b'],
              ['p', [[90, 8], [47.7, 138.3], [21.5, 57.8]], 'g'],
            ], label: '180度 × 3 ＝ 540度' },
          },
        ],
      },
    ],
  },
];
