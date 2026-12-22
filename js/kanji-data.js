// 小学1年生でならう漢字（80字）。1字につき読み（音読み・訓読み）を2パターン以上もたせてある
// （読みが実質1つしかない字（王・気など）は1パターンのみ）。でた問題は毎回patternsからランダムで1つえらぶ。
// sentence内の「＿＿」が穴あき部分（readingがその読み）。
// 文章は漢字の読みの練習なので、穴あき以外はひらがな／カタカナだが、
// 他の1年生の漢字にあたる単語はできるだけ漢字で表示する（まだ習っていない漢字・同じ字自体の答えはひらがなのまま）。
const KANJI_DATA = [
  { kanji: '一', patterns: [
    { reading: 'いち', sentence: 'すう字の　＿＿は　さいしょの　かずです。' },
    { reading: 'ひと', sentence: 'りんごが　＿＿つ　あります。' },
  ] },
  { kanji: '右', patterns: [
    { reading: 'みぎ', sentence: 'つぎの　かどを　＿＿に　まがります。' },
    { reading: 'う', sentence: 'つぎの　かどを　＿＿せつします。' },
  ] },
  { kanji: '雨', patterns: [
    { reading: 'あめ', sentence: '空から　＿＿が　ふってきました。' },
    { reading: 'う', sentence: '＿＿てんの　日は　ちゅうしです。' },
  ] },
  { kanji: '円', patterns: [
    { reading: 'えん', sentence: 'これは　100＿＿の　おかしです。' },
  ] },
  { kanji: '王', patterns: [
    { reading: 'おう', sentence: 'おしろに　＿＿さまが　すんでいます。' },
  ] },
  { kanji: '音', patterns: [
    { reading: 'おと', sentence: 'たいこの　＿＿が　きこえます。' },
    { reading: 'おん', sentence: '＿＿がくの　じゅぎょうが　すきです。' },
  ] },
  { kanji: '下', patterns: [
    { reading: 'した', sentence: 'つくえの　＿＿に　ねこが　います。' },
    { reading: 'げ', sentence: '３じに　＿＿校します。' },
  ] },
  { kanji: '火', patterns: [
    { reading: 'ひ', sentence: 'ろうそくの　＿＿が　ゆれています。' },
    { reading: 'か', sentence: '＿＿ようびに　プールが　あります。' },
  ] },
  { kanji: '花', patterns: [
    { reading: 'はな', sentence: 'にわに　きれいな　＿＿が　さきました。' },
    { reading: 'か', sentence: '＿＿だんに　水を　あげます。' },
  ] },
  { kanji: '貝', patterns: [
    { reading: 'かい', sentence: 'うみべで　＿＿がらを　ひろいました。' },
  ] },
  { kanji: '学', patterns: [
    { reading: 'がっ', sentence: 'きょうは　＿＿こうに　いきます。' },
    { reading: 'まな', sentence: 'たくさん　＿＿びます。' },
  ] },
  { kanji: '気', patterns: [
    { reading: 'き', sentence: 'きょうは　てんきが　いいので　＿＿もちが　いいです。' },
  ] },
  { kanji: '九', patterns: [
    { reading: 'きゅう', sentence: 'すう字の　＿＿は　八の　つぎです。' },
    { reading: 'ここの', sentence: 'おかしが　＿＿つ　あります。' },
  ] },
  { kanji: '休', patterns: [
    { reading: 'やす', sentence: 'にちようびは　学校が　＿＿みです。' },
    { reading: 'きゅう', sentence: '＿＿じつは　どこへ　いきますか。' },
  ] },
  { kanji: '玉', patterns: [
    { reading: 'たま', sentence: 'まるい　＿＿を　ころがします。' },
  ] },
  { kanji: '金', patterns: [
    { reading: 'きん', sentence: 'たからばこに　＿＿いろの　コインが　入っています。' },
    { reading: 'かね', sentence: 'お＿＿を　たくさん　もっています。' },
  ] },
  { kanji: '空', patterns: [
    { reading: 'そら', sentence: '青い　＿＿に　くもが　うかんでいます。' },
    { reading: 'くう', sentence: '＿＿気が　きれいです。' },
  ] },
  { kanji: '月', patterns: [
    { reading: 'つき', sentence: 'よるの　空に　＿＿が　出ています。' },
    { reading: 'げつ', sentence: '＿＿ようびは　学校に　いきます。' },
  ] },
  { kanji: '犬', patterns: [
    { reading: 'いぬ', sentence: 'こうえんで　＿＿と　あそびました。' },
  ] },
  { kanji: '見', patterns: [
    { reading: 'み', sentence: 'とおくの　山を　＿＿てみます。' },
    { reading: 'けん', sentence: 'こうじょうを　＿＿がくします。' },
  ] },
  { kanji: '五', patterns: [
    { reading: 'ご', sentence: 'すう字の　＿＿は　四の　つぎです。' },
    { reading: 'いつ', sentence: 'あめが　＿＿つ　あります。' },
  ] },
  { kanji: '口', patterns: [
    { reading: 'くち', sentence: 'ごはんを　＿＿に　いれます。' },
    { reading: 'こう', sentence: 'この　まちの　人＿＿を　しらべます。' },
  ] },
  { kanji: '校', patterns: [
    { reading: 'こう', sentence: 'まいにち　がっ＿＿に　かよいます。' },
  ] },
  { kanji: '左', patterns: [
    { reading: 'ひだり', sentence: 'つぎの　かどを　＿＿に　まがります。' },
    { reading: 'さ', sentence: '＿＿右を　よく　たしかめます。' },
  ] },
  { kanji: '三', patterns: [
    { reading: 'さん', sentence: 'すう字の　＿＿は　二の　つぎです。' },
    { reading: 'みっ', sentence: 'みかんが　＿＿つ　あります。' },
  ] },
  { kanji: '山', patterns: [
    { reading: 'やま', sentence: 'たかい　＿＿に　のぼりました。' },
    { reading: 'さん', sentence: 'ふじ＿＿に　のぼりました。' },
  ] },
  { kanji: '子', patterns: [
    { reading: 'こ', sentence: 'こうえんで　男の　＿＿が　あそんでいます。' },
    { reading: 'じ', sentence: '王＿＿が　うまれました。' },
  ] },
  { kanji: '四', patterns: [
    { reading: 'よん', sentence: 'すう字の　＿＿は　三の　つぎです。' },
    { reading: 'し', sentence: '＿＿かくい　はこです。' },
  ] },
  { kanji: '糸', patterns: [
    { reading: 'いと', sentence: 'はりに　＿＿を　とおします。' },
  ] },
  { kanji: '字', patterns: [
    { reading: 'じ', sentence: 'ノートに　＿＿を　かきます。' },
  ] },
  { kanji: '耳', patterns: [
    { reading: 'みみ', sentence: 'うさぎの　＿＿は　ながいです。' },
  ] },
  { kanji: '七', patterns: [
    { reading: 'なな', sentence: 'すう字の　＿＿は　六の　つぎです。' },
    { reading: 'しち', sentence: '＿＿五三の　おいわいです。' },
  ] },
  { kanji: '車', patterns: [
    { reading: 'くるま', sentence: 'どうろを　＿＿が　はしっています。' },
    { reading: 'しゃ', sentence: 'でん＿＿に　のります。' },
  ] },
  { kanji: '手', patterns: [
    { reading: 'て', sentence: '＿＿を　あらいます。' },
    { reading: 'しゅ', sentence: 'か＿＿に　なりたいです。' },
  ] },
  { kanji: '十', patterns: [
    { reading: 'じゅう', sentence: 'すう字の　＿＿は　九の　つぎです。' },
    { reading: 'とお', sentence: 'らい月　＿＿かに　えんそくが　あります。' },
  ] },
  { kanji: '出', patterns: [
    { reading: 'で', sentence: 'いえから　＿＿かけます。' },
    { reading: 'しゅっ', sentence: '＿＿せきを　かくにんします。' },
  ] },
  { kanji: '女', patterns: [
    { reading: 'おんな', sentence: 'こうえんに　＿＿のこが　います。' },
    { reading: 'じょ', sentence: '＿＿せいが　はしっています。' },
  ] },
  { kanji: '小', patterns: [
    { reading: 'ちい', sentence: '＿＿さい　ありを　みつけました。' },
    { reading: 'しょう', sentence: '＿＿学生に　なりました。' },
  ] },
  { kanji: '上', patterns: [
    { reading: 'うえ', sentence: 'つくえの　＿＿に　本が　あります。' },
    { reading: 'じょう', sentence: 'えが　＿＿手です。' },
  ] },
  { kanji: '森', patterns: [
    { reading: 'もり', sentence: 'くらい　＿＿の　中を　あるきます。' },
    { reading: 'しん', sentence: '＿＿林を　たんけんします。' },
  ] },
  { kanji: '人', patterns: [
    { reading: 'ひと', sentence: 'こうえんに　たくさんの　＿＿が　います。' },
    { reading: 'じん', sentence: 'わたしは　日本＿＿です。' },
  ] },
  { kanji: '水', patterns: [
    { reading: 'みず', sentence: 'コップに　＿＿を　いれます。' },
    { reading: 'すい', sentence: '＿＿ようびに　プールが　あります。' },
  ] },
  { kanji: '正', patterns: [
    { reading: 'ただ', sentence: '＿＿しい　こたえを　えらびます。' },
    { reading: 'しょう', sentence: 'お＿＿月に　たこあげを　します。' },
  ] },
  { kanji: '生', patterns: [
    { reading: 'せい', sentence: '一年＿＿に　なりました。' },
    { reading: 'う', sentence: '赤ちゃんが　＿＿まれました。' },
  ] },
  { kanji: '青', patterns: [
    { reading: 'あお', sentence: '＿＿い　空が　きれいです。' },
  ] },
  { kanji: '夕', patterns: [
    { reading: 'ゆう', sentence: '＿＿がたに　いえに　かえります。' },
  ] },
  { kanji: '石', patterns: [
    { reading: 'いし', sentence: '川で　＿＿を　ひろいました。' },
    { reading: 'せき', sentence: 'ほう＿＿を　みつけました。' },
  ] },
  { kanji: '赤', patterns: [
    { reading: 'あか', sentence: '＿＿い　りんごを　たべます。' },
  ] },
  { kanji: '千', patterns: [
    { reading: 'せん', sentence: '＿＿円さつを　もらいました。' },
    { reading: 'ち', sentence: '＿＿どりが　とんでいます。' },
  ] },
  { kanji: '川', patterns: [
    { reading: 'かわ', sentence: '＿＿で　さかなを　つかまえます。' },
  ] },
  { kanji: '先', patterns: [
    { reading: 'せん', sentence: '＿＿生に　しつもんしました。' },
    { reading: 'さき', sentence: '＿＿に　いえに　かえりました。' },
  ] },
  { kanji: '早', patterns: [
    { reading: 'はや', sentence: 'あさ　＿＿く　おきました。' },
    { reading: 'そう', sentence: 'ねつが　でたので　＿＿たいします。' },
  ] },
  { kanji: '草', patterns: [
    { reading: 'くさ', sentence: 'にわの　＿＿を　かります。' },
    { reading: 'そう', sentence: '＿＿げんで　うまが　はしっています。' },
  ] },
  { kanji: '足', patterns: [
    { reading: 'あし', sentence: '＿＿で　ボールを　けります。' },
    { reading: 'ぞく', sentence: 'おなかが　いっぱいで　まん＿＿です。' },
  ] },
  { kanji: '村', patterns: [
    { reading: 'むら', sentence: '小さな　＿＿に　すんでいます。' },
  ] },
  { kanji: '大', patterns: [
    { reading: 'おお', sentence: '＿＿きな　ぞうを　見ました。' },
    { reading: 'だい', sentence: '＿＿すきな　たべものです。' },
  ] },
  { kanji: '男', patterns: [
    { reading: 'おとこ', sentence: '＿＿のこと　あそびます。' },
    { reading: 'だん', sentence: '＿＿しが　サッカーを　します。' },
  ] },
  { kanji: '竹', patterns: [
    { reading: 'たけ', sentence: '＿＿やぶで　たけの子を　みつけました。' },
  ] },
  { kanji: '中', patterns: [
    { reading: 'なか', sentence: 'はこの　＿＿に　おもちゃが　あります。' },
    { reading: 'ちゅう', sentence: 'あには　＿＿学生に　なりました。' },
  ] },
  { kanji: '虫', patterns: [
    { reading: 'むし', sentence: 'はっぱに　＿＿が　とまっています。' },
    { reading: 'ちゅう', sentence: 'こん＿＿を　つかまえました。' },
  ] },
  { kanji: '町', patterns: [
    { reading: 'まち', sentence: 'この　＿＿には　大きな　こうえんが　あります。' },
  ] },
  { kanji: '天', patterns: [
    { reading: 'てん', sentence: '＿＿気が　いいので　おでかけします。' },
  ] },
  { kanji: '田', patterns: [
    { reading: 'た', sentence: '＿＿んぼで　いねを　そだてます。' },
    { reading: 'でん', sentence: '水＿＿で　いねを　そだてます。' },
  ] },
  { kanji: '土', patterns: [
    { reading: 'つち', sentence: 'にわの　＿＿を　ほります。' },
    { reading: 'ど', sentence: '＿＿ようびは　やすみです。' },
  ] },
  { kanji: '二', patterns: [
    { reading: 'に', sentence: 'すう字の　＿＿は　一の　つぎです。' },
    { reading: 'ふた', sentence: 'クッキーが　＿＿つ　あります。' },
  ] },
  { kanji: '日', patterns: [
    { reading: 'ひ', sentence: 'きょうは　あつい　＿＿です。' },
    { reading: 'にち', sentence: '＿＿ようびは　やすみです。' },
  ] },
  { kanji: '入', patterns: [
    { reading: 'はい', sentence: 'おふろに　＿＿ります。' },
    { reading: 'にゅう', sentence: '＿＿学しきが　ありました。' },
  ] },
  { kanji: '年', patterns: [
    { reading: 'ねん', sentence: 'らい＿＿も　げん気に　すごします。' },
    { reading: 'とし', sentence: 'お＿＿玉を　もらいました。' },
  ] },
  { kanji: '白', patterns: [
    { reading: 'しろ', sentence: '＿＿い　ゆきが　ふっています。' },
    { reading: 'はく', sentence: 'みずうみに　＿＿ちょうが　います。' },
  ] },
  { kanji: '八', patterns: [
    { reading: 'はち', sentence: 'すう字の　＿＿は　七の　つぎです。' },
    { reading: 'やっ', sentence: 'いちごが　＿＿つ　あります。' },
  ] },
  { kanji: '百', patterns: [
    { reading: 'ひゃく', sentence: '＿＿円玉を　ひろいました。' },
  ] },
  { kanji: '文', patterns: [
    { reading: 'ぶん', sentence: 'みじかい　＿＿しょうを　よみます。' },
  ] },
  { kanji: '木', patterns: [
    { reading: 'き', sentence: '大きな　＿＿に　のぼります。' },
    { reading: 'もく', sentence: '＿＿ようびに　としょかんへ　いきます。' },
  ] },
  { kanji: '本', patterns: [
    { reading: 'ほん', sentence: 'としょかんで　＿＿を　かります。' },
  ] },
  { kanji: '名', patterns: [
    { reading: 'な', sentence: 'じぶんの　＿＿まえを　かきます。' },
    { reading: 'めい', sentence: 'ゆう＿＿人に　なりたいです。' },
  ] },
  { kanji: '目', patterns: [
    { reading: 'め', sentence: '＿＿を　とじて　ねむります。' },
  ] },
  { kanji: '立', patterns: [
    { reading: 'た', sentence: 'いすから　＿＿ちあがります。' },
    { reading: 'りっ', sentence: '＿＿ぱな　たてものです。' },
  ] },
  { kanji: '力', patterns: [
    { reading: 'ちから', sentence: 'おもい　にもつを　＿＿いっぱい　もちます。' },
    { reading: 'りき', sentence: '＿＿しが　すもうを　とります。' },
  ] },
  { kanji: '林', patterns: [
    { reading: 'はやし', sentence: '小さな　＿＿の　中を　さんぽします。' },
    { reading: 'りん', sentence: '山＿＿を　たんけんします。' },
  ] },
  { kanji: '六', patterns: [
    { reading: 'ろく', sentence: 'すう字の　＿＿は　五の　つぎです。' },
    { reading: 'むっ', sentence: 'えんぴつが　＿＿つ　あります。' },
  ] },
];

// 似ている字をあつめたグループ（4択の選択肢をまぎらわしくするため）
const KANJI_CONFUSABLE_GROUPS = [
  ['人', '入', '八'],
  ['一', '二', '三', '十', '土'],
  ['大', '犬', '天'],
  ['王', '玉'],
  ['日', '白', '目', '百'],
  ['右', '石', '左'],
  ['木', '本', '村', '校', '林', '森', '休', '竹'],
  ['耳', '貝', '見'],
  ['出', '山'],
  ['子', '字', '学', '女'],
  ['円', '月'],
  ['九', '力', '七'],
  ['早', '草', '花'],
  ['田', '町', '男'],
  ['夕', '名'],
  ['立', '音'],
  ['先', '生', '年'],
];
