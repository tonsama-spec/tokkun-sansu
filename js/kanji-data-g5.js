// 小学5年生でならう漢字（193字）。かたちは js/kanji-data-g3.js と 同じ。
//   sentence の「＿＿」が 穴あき部分（reading が その 読み）。
//   文しょうは 読みの れんしゅうなので、穴あき いがいは ひらがな／カタカナだが、
//   4年生までに ならう 字は この 文での 読みに あわせて 漢字で 出す。
//   5年生どうしの 字は まぎらわしさを さけて ひらがなの ままに して ある。
const KANJI_DATA_G5 = [
  { kanji: '圧', patterns: [
    { reading: 'あつ', sentence: '水の　＿＿力を　しらべる。' },
  ] },
  { kanji: '囲', patterns: [
    { reading: 'かこ', sentence: 'まわりを　さくで　＿＿む。' },
    { reading: 'い', sentence: 'しらべる　はん＿＿を　きめる。' },
  ] },
  { kanji: '移', patterns: [
    { reading: 'うつ', sentence: 'つくえを　となりに　＿＿す。' },
    { reading: 'い', sentence: '＿＿動きょうしつに　行く。' },
  ] },
  { kanji: '因', patterns: [
    { reading: 'いん', sentence: 'しっぱいの　げん＿＿を　考える。' },
  ] },
  { kanji: '永', patterns: [
    { reading: 'なが', sentence: '＿＿い　年月が　すぎる。' },
    { reading: 'えい', sentence: '＿＿えんに　のこる　記録。' },
  ] },
  { kanji: '営', patterns: [
    { reading: 'いとな', sentence: '店を　＿＿む。' },
    { reading: 'えい', sentence: 'たのしい　＿＿ぎょうを　する。' },
  ] },
  { kanji: '衛', patterns: [
    { reading: 'えい', sentence: '人工＿＿星が　まわる。' },
  ] },
  { kanji: '易', patterns: [
    { reading: 'やさ', sentence: 'とても　＿＿しい　もんだい。' },
    { reading: 'えき', sentence: '外国と　ぼう＿＿を　する。' },
  ] },
  { kanji: '益', patterns: [
    { reading: 'えき', sentence: '生活に　有＿＿な　どうぐ。' },
  ] },
  { kanji: '液', patterns: [
    { reading: 'えき', sentence: '＿＿体を　ビーカーに　入れる。' },
  ] },
  { kanji: '演', patterns: [
    { reading: 'えん', sentence: 'げきの　主役を　＿＿じる。' },
  ] },
  { kanji: '応', patterns: [
    { reading: 'おう', sentence: '手を　あげて　＿＿えんする。' },
    { reading: 'こた', sentence: 'よびかけに　＿＿える。' },
  ] },
  { kanji: '往', patterns: [
    { reading: 'おう', sentence: '＿＿ふくの　きっぷを　買う。' },
  ] },
  { kanji: '桜', patterns: [
    { reading: 'さくら', sentence: '＿＿の花が　まんかいだ。' },
  ] },
  { kanji: '可', patterns: [
    { reading: 'か', sentence: '＿＿のうせいを　考える。' },
  ] },
  { kanji: '仮', patterns: [
    { reading: 'かり', sentence: '＿＿の　名まえを　つける。' },
    { reading: 'か', sentence: '＿＿面を　かぶって　おどる。' },
  ] },
  { kanji: '価', patterns: [
    { reading: 'か', sentence: 'しな物の　＿＿かくを　しらべる。' },
  ] },
  { kanji: '河', patterns: [
    { reading: 'かわ', sentence: '大きな　＿＿を　わたる。' },
    { reading: 'か', sentence: '＿＿口に　ふねが　ならぶ。' },
  ] },
  { kanji: '過', patterns: [
    { reading: 'す', sentence: '休みが　たのしく　＿＿ぎる。' },
    { reading: 'か', sentence: '＿＿去の　記録を　見なおす。' },
  ] },
  { kanji: '快', patterns: [
    { reading: 'こころよ', sentence: '＿＿い　風が　ふく。' },
    { reading: 'かい', sentence: '＿＿そくで　走る　電車。' },
  ] },
  { kanji: '解', patterns: [
    { reading: 'と', sentence: 'なぞを　＿＿く。' },
    { reading: 'かい', sentence: 'もんだいの　＿＿答を　たしかめる。' },
  ] },
  { kanji: '格', patterns: [
    { reading: 'かく', sentence: '合＿＿の　しらせが　とどく。' },
  ] },
  { kanji: '確', patterns: [
    { reading: 'たし', sentence: '答えを　＿＿かめる。' },
    { reading: 'かく', sentence: '＿＿実に　できる　やりかた。' },
  ] },
  { kanji: '額', patterns: [
    { reading: 'ひたい', sentence: '＿＿に　あせを　かく。' },
    { reading: 'がく', sentence: '金＿＿を　計算する。' },
  ] },
  { kanji: '刊', patterns: [
    { reading: 'かん', sentence: '朝＿＿を　読む。' },
  ] },
  { kanji: '幹', patterns: [
    { reading: 'みき', sentence: '木の　＿＿が　ふとい。' },
    { reading: 'かん', sentence: '新＿＿線に　のる。' },
  ] },
  { kanji: '慣', patterns: [
    { reading: 'な', sentence: '新しい　学校に　＿＿れる。' },
    { reading: 'かん', sentence: '早おきの　しゅう＿＿を　つける。' },
  ] },
  { kanji: '眼', patterns: [
    { reading: 'まなこ', sentence: 'ねぼけ＿＿で　おきて　くる。' },
    { reading: 'がん', sentence: '＿＿かで　目を　みてもらう。' },
  ] },
  { kanji: '紀', patterns: [
    { reading: 'き', sentence: '二十一世＿＿に　なる。' },
  ] },
  { kanji: '基', patterns: [
    { reading: 'もと', sentence: '計算の　＿＿に　なる　考え。' },
    { reading: 'き', sentence: '＿＿本を　しっかり　学ぶ。' },
  ] },
  { kanji: '寄', patterns: [
    { reading: 'よ', sentence: '本やに　＿＿って　帰る。' },
    { reading: 'き', sentence: '本を　＿＿ふする。' },
  ] },
  { kanji: '規', patterns: [
    { reading: 'き', sentence: 'クラスの　＿＿そくを　まもる。' },
  ] },
  { kanji: '喜', patterns: [
    { reading: 'よろこ', sentence: '合かくを　＿＿ぶ。' },
    { reading: 'き', sentence: '＿＿げきを　見て　わらう。' },
  ] },
  { kanji: '技', patterns: [
    { reading: 'わざ', sentence: 'あたらしい　＿＿を　おぼえる。' },
    { reading: 'ぎ', sentence: '＿＿じゅつを　みがく。' },
  ] },
  { kanji: '義', patterns: [
    { reading: 'ぎ', sentence: 'ことばの　意＿＿を　考える。' },
  ] },
  { kanji: '逆', patterns: [
    { reading: 'ぎゃく', sentence: '＿＿の　むきに　すすむ。' },
    { reading: 'さか', sentence: '＿＿立ちの　れんしゅうを　する。' },
  ] },
  { kanji: '久', patterns: [
    { reading: 'ひさ', sentence: '＿＿しぶりに　会う。' },
    { reading: 'きゅう', sentence: 'えい＿＿に　のこる　きろく。' },
  ] },
  { kanji: '旧', patterns: [
    { reading: 'きゅう', sentence: '＿＿校しゃを　見学する。' },
  ] },
  { kanji: '救', patterns: [
    { reading: 'すく', sentence: 'おぼれた　人を　＿＿う。' },
    { reading: 'きゅう', sentence: '＿＿急車が　走って　くる。' },
  ] },
  { kanji: '居', patterns: [
    { reading: 'い', sentence: '＿＿間で　テレビを　見る。' },
    { reading: 'きょ', sentence: '新しい　じゅう＿＿に　うつる。' },
  ] },
  { kanji: '許', patterns: [
    { reading: 'ゆる', sentence: 'まちがいを　＿＿す。' },
    { reading: 'きょ', sentence: 'めん＿＿しょうを　見せる。' },
  ] },
  { kanji: '境', patterns: [
    { reading: 'さかい', sentence: 'けんの　＿＿を　こえる。' },
    { reading: 'きょう', sentence: '＿＿かい線を　地図で　たしかめる。' },
  ] },
  { kanji: '均', patterns: [
    { reading: 'きん', sentence: '平＿＿の　点数を　出す。' },
  ] },
  { kanji: '禁', patterns: [
    { reading: 'きん', sentence: 'ここは　立ち入り　＿＿止だ。' },
  ] },
  { kanji: '句', patterns: [
    { reading: 'く', sentence: 'はい＿＿を　作って　みる。' },
  ] },
  { kanji: '型', patterns: [
    { reading: 'かた', sentence: '新しい　＿＿の　車を　見る。' },
    { reading: 'けい', sentence: 'も＿＿ひこうきを　とばす。' },
  ] },
  { kanji: '経', patterns: [
    { reading: 'けい', sentence: '＿＿験を　生かして　すすめる。' },
    { reading: 'た', sentence: '三年の　月日が　＿＿つ。' },
  ] },
  { kanji: '潔', patterns: [
    { reading: 'けつ', sentence: '清＿＿に　手を　あらう。' },
  ] },
  { kanji: '件', patterns: [
    { reading: 'けん', sentence: 'その　＿＿に　ついて　話し合う。' },
  ] },
  { kanji: '険', patterns: [
    { reading: 'けわ', sentence: '＿＿しい　山道を　のぼる。' },
    { reading: 'けん', sentence: 'き＿＿な　ばしょに　近づかない。' },
  ] },
  { kanji: '検', patterns: [
    { reading: 'けん', sentence: 'きかいを　＿＿さする。' },
  ] },
  { kanji: '限', patterns: [
    { reading: 'かぎ', sentence: '人数を　十人に　＿＿る。' },
    { reading: 'げん', sentence: 'せい＿＿じかんを　まもる。' },
  ] },
  { kanji: '現', patterns: [
    { reading: 'あらわ', sentence: '雲間から　太陽が　すがたを　＿＿す。' },
    { reading: 'げん', sentence: '＿＿ざいの　時こくを　たしかめる。' },
  ] },
  { kanji: '減', patterns: [
    { reading: 'へ', sentence: '水の　りょうが　＿＿る。' },
    { reading: 'げん', sentence: 'ひき算は　＿＿ぽうとも　いう。' },
  ] },
  { kanji: '故', patterns: [
    { reading: 'こ', sentence: '＿＿事成語を　しらべる。' },
    { reading: 'ゆえ', sentence: 'それ＿＿に　気を　つける。' },
  ] },
  { kanji: '個', patterns: [
    { reading: 'こ', sentence: '＿＿人の　考えを　たいせつに　する。' },
  ] },
  { kanji: '護', patterns: [
    { reading: 'ご', sentence: 'しぜんを　ほ＿＿する。' },
  ] },
  { kanji: '効', patterns: [
    { reading: 'き', sentence: 'くすりが　よく　＿＿く。' },
    { reading: 'こう', sentence: '＿＿かが　はっきり　出る。' },
  ] },
  { kanji: '厚', patterns: [
    { reading: 'あつ', sentence: '＿＿い　本を　読みおえる。' },
  ] },
  { kanji: '耕', patterns: [
    { reading: 'たがや', sentence: '畑を　＿＿す。' },
    { reading: 'こう', sentence: '＿＿作ちを　ひろげる。' },
  ] },
  { kanji: '航', patterns: [
    { reading: 'こう', sentence: '＿＿海に　出る　ふね。' },
  ] },
  { kanji: '鉱', patterns: [
    { reading: 'こう', sentence: '＿＿物を　ルーペで　見る。' },
  ] },
  { kanji: '構', patterns: [
    { reading: 'かま', sentence: '門の　＿＿えが　りっぱだ。' },
    { reading: 'こう', sentence: '文の　＿＿成を　考える。' },
  ] },
  { kanji: '興', patterns: [
    { reading: 'きょう', sentence: '＿＿味の　ある　話を　聞く。' },
  ] },
  { kanji: '講', patterns: [
    { reading: 'こう', sentence: '＿＿どうに　あつまる。' },
  ] },
  { kanji: '告', patterns: [
    { reading: 'つ', sentence: '春の　おとずれを　＿＿げる。' },
    { reading: 'こく', sentence: 'けっかを　ほう＿＿する。' },
  ] },
  { kanji: '混', patterns: [
    { reading: 'ま', sentence: '赤と　青を　＿＿ぜる。' },
    { reading: 'こん', sentence: '電車が　＿＿ざつする。' },
  ] },
  { kanji: '査', patterns: [
    { reading: 'さ', sentence: '町の　ようすを　調＿＿する。' },
  ] },
  { kanji: '再', patterns: [
    { reading: 'ふたた', sentence: '＿＿び　ちょうせんする。' },
    { reading: 'さい', sentence: '＿＿会を　やくそくする。' },
  ] },
  { kanji: '災', patterns: [
    { reading: 'さい', sentence: '＿＿害に　そなえる。' },
    { reading: 'わざわ', sentence: '思わぬ　＿＿いに　あう。' },
  ] },
  { kanji: '妻', patterns: [
    { reading: 'つま', sentence: '夫と　＿＿で　話し合う。' },
  ] },
  { kanji: '採', patterns: [
    { reading: 'と', sentence: '虫を　＿＿って　かんさつする。' },
    { reading: 'さい', sentence: '＿＿集した　葉を　ならべる。' },
  ] },
  { kanji: '際', patterns: [
    { reading: 'さい', sentence: '国＿＿てきな　行事に　さんかする。' },
    { reading: 'きわ', sentence: 'がけの　＿＿に　近づかない。' },
  ] },
  { kanji: '在', patterns: [
    { reading: 'ざい', sentence: 'げん＿＿の　時こくを　しらべる。' },
  ] },
  { kanji: '財', patterns: [
    { reading: 'ざい', sentence: '文化＿＿を　見学する。' },
  ] },
  { kanji: '罪', patterns: [
    { reading: 'つみ', sentence: '＿＿を　みとめて　あやまる。' },
  ] },
  { kanji: '殺', patterns: [
    { reading: 'さっ', sentence: '＿＿虫ざいで　虫を　たいじする。' },
  ] },
  { kanji: '雑', patterns: [
    { reading: 'ざつ', sentence: 'テレビに　＿＿音が　入る。' },
    { reading: 'ざっ', sentence: '＿＿しを　読む。' },
  ] },
  { kanji: '酸', patterns: [
    { reading: 'さん', sentence: '二＿＿化たんそを　しらべる。' },
    { reading: 'す', sentence: '＿＿っぱい　みかんを　食べる。' },
  ] },
  { kanji: '賛', patterns: [
    { reading: 'さん', sentence: 'その　考えに　＿＿成する。' },
  ] },
  { kanji: '士', patterns: [
    { reading: 'し', sentence: 'ひこう＿＿に　なりたい。' },
  ] },
  { kanji: '支', patterns: [
    { reading: 'ささ', sentence: 'ぼうで　＿＿える。' },
    { reading: 'し', sentence: 'お金を　＿＿はらう。' },
  ] },
  { kanji: '史', patterns: [
    { reading: 'し', sentence: 'れき＿＿を　学ぶ。' },
  ] },
  { kanji: '志', patterns: [
    { reading: 'こころざし', sentence: '高い　＿＿を　もつ。' },
    { reading: 'し', sentence: '＿＿ぼうこうを　きめる。' },
  ] },
  { kanji: '枝', patterns: [
    { reading: 'えだ', sentence: '木の　＿＿に　鳥が　とまる。' },
  ] },
  { kanji: '師', patterns: [
    { reading: 'し', sentence: '教＿＿の　話を　聞く。' },
  ] },
  { kanji: '資', patterns: [
    { reading: 'し', sentence: '＿＿りょうを　あつめる。' },
  ] },
  { kanji: '飼', patterns: [
    { reading: 'か', sentence: 'うさぎを　＿＿って　いる。' },
    { reading: 'し', sentence: '＿＿育がかりに　なる。' },
  ] },
  { kanji: '示', patterns: [
    { reading: 'しめ', sentence: 'やりかたを　手本で　＿＿す。' },
    { reading: 'じ', sentence: 'てん＿＿会に　出かける。' },
  ] },
  { kanji: '似', patterns: [
    { reading: 'に', sentence: '兄と　顔が　＿＿て　いる。' },
  ] },
  { kanji: '識', patterns: [
    { reading: 'しき', sentence: '知＿＿を　ふやす。' },
  ] },
  { kanji: '質', patterns: [
    { reading: 'しつ', sentence: '先生に　＿＿問する。' },
  ] },
  { kanji: '舎', patterns: [
    { reading: 'しゃ', sentence: '校＿＿の　まどを　ふく。' },
  ] },
  { kanji: '謝', patterns: [
    { reading: 'しゃ', sentence: '手つだいに　感＿＿する。' },
    { reading: 'あやま', sentence: '友だちに　＿＿る。' },
  ] },
  { kanji: '授', patterns: [
    { reading: 'じゅ', sentence: '＿＿ぎょうが　はじまる。' },
  ] },
  { kanji: '修', patterns: [
    { reading: 'しゅう', sentence: '＿＿学旅行に　出かける。' },
    { reading: 'おさ', sentence: '学問を　＿＿める。' },
  ] },
  { kanji: '述', patterns: [
    { reading: 'の', sentence: 'じぶんの　考えを　＿＿べる。' },
    { reading: 'じゅつ', sentence: '文の　＿＿語を　さがす。' },
  ] },
  { kanji: '術', patterns: [
    { reading: 'じゅつ', sentence: '美＿＿館で　絵を　見る。' },
  ] },
  { kanji: '準', patterns: [
    { reading: 'じゅん', sentence: '遠足の　＿＿びを　する。' },
  ] },
  { kanji: '序', patterns: [
    { reading: 'じょ', sentence: 'ならべる　順＿＿を　きめる。' },
  ] },
  { kanji: '招', patterns: [
    { reading: 'まね', sentence: '友だちを　家に　＿＿く。' },
    { reading: 'しょう', sentence: '＿＿待じょうを　書く。' },
  ] },
  { kanji: '証', patterns: [
    { reading: 'しょう', sentence: '学生＿＿を　見せる。' },
  ] },
  { kanji: '象', patterns: [
    { reading: 'ぞう', sentence: '動物園で　＿＿を　見る。' },
    { reading: 'しょう', sentence: 'つよい　いん＿＿が　のこる。' },
  ] },
  { kanji: '賞', patterns: [
    { reading: 'しょう', sentence: 'かけっこで　＿＿を　もらう。' },
  ] },
  { kanji: '条', patterns: [
    { reading: 'じょう', sentence: 'やくそくの　＿＿けんを　たしかめる。' },
  ] },
  { kanji: '状', patterns: [
    { reading: 'じょう', sentence: 'ねんが＿＿を　書いて　おくる。' },
  ] },
  { kanji: '常', patterns: [
    { reading: 'つね', sentence: '＿＿に　明るく　している。' },
    { reading: 'じょう', sentence: '日＿＿生活を　ふりかえる。' },
  ] },
  { kanji: '情', patterns: [
    { reading: 'じょう', sentence: '友＿＿を　大切に　する。' },
    { reading: 'なさ', sentence: '人の　＿＿けを　わすれない。' },
  ] },
  { kanji: '織', patterns: [
    { reading: 'お', sentence: 'はたで　ぬのを　＿＿る。' },
    { reading: 'しき', sentence: 'クラスの　組＿＿を　考える。' },
  ] },
  { kanji: '職', patterns: [
    { reading: 'しょく', sentence: '＿＿員室へ　行く。' },
  ] },
  { kanji: '制', patterns: [
    { reading: 'せい', sentence: '＿＿服を　着て　登校する。' },
  ] },
  { kanji: '性', patterns: [
    { reading: 'せい', sentence: '水の　＿＿しつを　しらべる。' },
  ] },
  { kanji: '政', patterns: [
    { reading: 'せい', sentence: '＿＿治の　しくみを　学ぶ。' },
  ] },
  { kanji: '勢', patterns: [
    { reading: 'いきお', sentence: '＿＿いよく　走り出す。' },
    { reading: 'ぜい', sentence: '大＿＿の　人が　あつまる。' },
  ] },
  { kanji: '精', patterns: [
    { reading: 'せい', sentence: '＿＿いっぱい　がんばる。' },
  ] },
  { kanji: '製', patterns: [
    { reading: 'せい', sentence: '紙を　＿＿作する　工場。' },
  ] },
  { kanji: '税', patterns: [
    { reading: 'ぜい', sentence: 'しょうひ＿＿を　計算する。' },
  ] },
  { kanji: '責', patterns: [
    { reading: 'せき', sentence: '＿＿にんを　もって　やりとげる。' },
    { reading: 'せ', sentence: 'じぶんを　＿＿めすぎない。' },
  ] },
  { kanji: '績', patterns: [
    { reading: 'せき', sentence: 'テストの　成＿＿が　出る。' },
  ] },
  { kanji: '接', patterns: [
    { reading: 'せつ', sentence: '面＿＿を　うける。' },
    { reading: 'つ', sentence: '金ぞくを　＿＿ぎ合わせる。' },
  ] },
  { kanji: '設', patterns: [
    { reading: 'せつ', sentence: '新しい　し＿＿が　できる。' },
    { reading: 'もう', sentence: '新しい　きまりを　＿＿ける。' },
  ] },
  { kanji: '絶', patterns: [
    { reading: 'た', sentence: '水を　のむのを　＿＿やさない。' },
    { reading: 'ぜつ', sentence: '＿＿めつした　どうぶつを　しらべる。' },
  ] },
  { kanji: '祖', patterns: [
    { reading: 'そ', sentence: '＿＿父と　公園へ　行く。' },
  ] },
  { kanji: '素', patterns: [
    { reading: 'そ', sentence: '木の　＿＿ざいを　生かす。' },
  ] },
  { kanji: '総', patterns: [
    { reading: 'そう', sentence: '＿＿合の　じかんに　しらべる。' },
  ] },
  { kanji: '造', patterns: [
    { reading: 'つく', sentence: 'ふねを　＿＿る。' },
    { reading: 'ぞう', sentence: '木＿＿の　家に　すむ。' },
  ] },
  { kanji: '像', patterns: [
    { reading: 'ぞう', sentence: '公園の　どう＿＿を　見る。' },
  ] },
  { kanji: '増', patterns: [
    { reading: 'ふ', sentence: '人数が　＿＿える。' },
    { reading: 'ぞう', sentence: '水の　りょうが　＿＿加する。' },
  ] },
  { kanji: '則', patterns: [
    { reading: 'そく', sentence: 'ゲームの　きまりを　き＿＿と　いう。' },
  ] },
  { kanji: '測', patterns: [
    { reading: 'はか', sentence: 'ひもの　長さを　＿＿る。' },
    { reading: 'そく', sentence: '気おんを　かん＿＿する。' },
  ] },
  { kanji: '属', patterns: [
    { reading: 'ぞく', sentence: '金＿＿は　電気を　通す。' },
  ] },
  { kanji: '率', patterns: [
    { reading: 'りつ', sentence: '勝＿＿を　計算する。' },
    { reading: 'ひき', sentence: 'チームを　＿＿いて　すすむ。' },
  ] },
  { kanji: '損', patterns: [
    { reading: 'そん', sentence: '計算を　まちがえて　＿＿を　する。' },
  ] },
  { kanji: '貸', patterns: [
    { reading: 'か', sentence: '友だちに　えんぴつを　＿＿す。' },
  ] },
  { kanji: '態', patterns: [
    { reading: 'たい', sentence: '水の　じょう＿＿が　かわる。' },
  ] },
  { kanji: '団', patterns: [
    { reading: 'だん', sentence: '＿＿体で　見学する。' },
  ] },
  { kanji: '断', patterns: [
    { reading: 'ことわ', sentence: 'さそいを　＿＿る。' },
    { reading: 'だん', sentence: 'じぶんで　＿＿定する。' },
  ] },
  { kanji: '築', patterns: [
    { reading: 'きず', sentence: '新しい　かんけいを　＿＿く。' },
    { reading: 'ちく', sentence: '建＿＿かの　しごとを　知る。' },
  ] },
  { kanji: '貯', patterns: [
    { reading: 'ちょ', sentence: 'お金を　＿＿金する。' },
  ] },
  { kanji: '張', patterns: [
    { reading: 'は', sentence: 'テントを　＿＿る。' },
    { reading: 'ちょう', sentence: 'じぶんの　考えを　主＿＿する。' },
  ] },
  { kanji: '停', patterns: [
    { reading: 'てい', sentence: 'バス＿＿で　まつ。' },
  ] },
  { kanji: '提', patterns: [
    { reading: 'てい', sentence: '新しい　考えを　＿＿案する。' },
    { reading: 'さ', sentence: 'かばんを　手に　＿＿げる。' },
  ] },
  { kanji: '程', patterns: [
    { reading: 'てい', sentence: '一年の　日＿＿を　たしかめる。' },
    { reading: 'ほど', sentence: '三分　＿＿で　もどる。' },
  ] },
  { kanji: '適', patterns: [
    { reading: 'てき', sentence: 'ちょうど　よい　＿＿当な　長さ。' },
  ] },
  { kanji: '統', patterns: [
    { reading: 'とう', sentence: '日本の　でん＿＿を　まもる。' },
  ] },
  { kanji: '堂', patterns: [
    { reading: 'どう', sentence: '食＿＿で　ひるごはんを　食べる。' },
  ] },
  { kanji: '銅', patterns: [
    { reading: 'どう', sentence: '＿＿は　電気を　よく　通す。' },
  ] },
  { kanji: '導', patterns: [
    { reading: 'みちび', sentence: '後はいを　＿＿く。' },
    { reading: 'どう', sentence: '先生の　し＿＿を　うける。' },
  ] },
  { kanji: '得', patterns: [
    { reading: 'え', sentence: '新しい　知しきを　＿＿る。' },
    { reading: 'とく', sentence: '＿＿意な　きょうかは　算数だ。' },
  ] },
  { kanji: '毒', patterns: [
    { reading: 'どく', sentence: 'きのこの　＿＿に　気を　つける。' },
  ] },
  { kanji: '独', patterns: [
    { reading: 'どく', sentence: '親から　＿＿立して　くらす。' },
    { reading: 'ひと', sentence: '＿＿りごとを　言う。' },
  ] },
  { kanji: '任', patterns: [
    { reading: 'まか', sentence: 'そうじを　＿＿せる。' },
    { reading: 'にん', sentence: 'せき＿＿を　はたす。' },
  ] },
  { kanji: '燃', patterns: [
    { reading: 'も', sentence: 'たきぎが　よく　＿＿える。' },
    { reading: 'ねん', sentence: '＿＿りょうを　入れる。' },
  ] },
  { kanji: '能', patterns: [
    { reading: 'のう', sentence: 'か＿＿せいを　考える。' },
  ] },
  { kanji: '破', patterns: [
    { reading: 'やぶ', sentence: '紙が　＿＿れて　しまう。' },
    { reading: 'は', sentence: 'ガラスの　＿＿へんを　ひろう。' },
  ] },
  { kanji: '犯', patterns: [
    { reading: 'はん', sentence: '＿＿人を　さがす。' },
  ] },
  { kanji: '判', patterns: [
    { reading: 'はん', sentence: 'しんぱんの　＿＿定を　聞く。' },
    { reading: 'ばん', sentence: 'さい＿＿で　みとめられる。' },
  ] },
  { kanji: '版', patterns: [
    { reading: 'はん', sentence: '＿＿画を　ほって　刷る。' },
  ] },
  { kanji: '比', patterns: [
    { reading: 'くら', sentence: '二つの　長さを　＿＿べる。' },
    { reading: 'ひ', sentence: '二つの　数の　＿＿を　もとめる。' },
  ] },
  { kanji: '肥', patterns: [
    { reading: 'こ', sentence: '土に　＿＿やしを　まぜる。' },
    { reading: 'ひ', sentence: '＿＿りょうを　畑に　まく。' },
  ] },
  { kanji: '非', patterns: [
    { reading: 'ひ', sentence: '＿＿じょう口を　たしかめる。' },
  ] },
  { kanji: '費', patterns: [
    { reading: 'ひ', sentence: '食＿＿を　計算する。' },
    { reading: 'つい', sentence: 'じかんを　＿＿やす。' },
  ] },
  { kanji: '備', patterns: [
    { reading: 'そな', sentence: '地しんに　＿＿える。' },
    { reading: 'び', sentence: 'じゅん＿＿たいそうを　する。' },
  ] },
  { kanji: '評', patterns: [
    { reading: 'ひょう', sentence: 'さく品を　＿＿かする。' },
  ] },
  { kanji: '貧', patterns: [
    { reading: 'まず', sentence: 'むかしは　＿＿しい　くらしだった。' },
    { reading: 'びん', sentence: '＿＿ぼうな　村の　話を　読む。' },
  ] },
  { kanji: '布', patterns: [
    { reading: 'ぬの', sentence: '＿＿を　はさみで　切る。' },
    { reading: 'ふ', sentence: 'プリントを　配＿＿する。' },
  ] },
  { kanji: '婦', patterns: [
    { reading: 'ふ', sentence: '夫＿＿で　旅行に　出かける。' },
  ] },
  { kanji: '武', patterns: [
    { reading: 'ぶ', sentence: 'むかしの　＿＿しの　話。' },
  ] },
  { kanji: '復', patterns: [
    { reading: 'ふく', sentence: '帰りは　おう＿＿の　きっぷだ。' },
  ] },
  { kanji: '複', patterns: [
    { reading: 'ふく', sentence: '＿＿ざつな　形を　しらべる。' },
  ] },
  { kanji: '仏', patterns: [
    { reading: 'ほとけ', sentence: '＿＿さまに　手を　合わせる。' },
    { reading: 'ぶつ', sentence: '大＿＿を　見学する。' },
  ] },
  { kanji: '粉', patterns: [
    { reading: 'こな', sentence: 'つめたい　＿＿雪が　まう。' },
    { reading: 'ふん', sentence: '＿＿まつを　水に　とかす。' },
  ] },
  { kanji: '編', patterns: [
    { reading: 'あ', sentence: 'まふらーを　＿＿む。' },
    { reading: 'へん', sentence: '＿＿集して　新聞を　作る。' },
  ] },
  { kanji: '弁', patterns: [
    { reading: 'べん', sentence: 'お＿＿当を　もって　行く。' },
  ] },
  { kanji: '保', patterns: [
    { reading: 'たも', sentence: 'きれいな　水を　＿＿つ。' },
    { reading: 'ほ', sentence: '＿＿けんしつで　休む。' },
  ] },
  { kanji: '墓', patterns: [
    { reading: 'はか', sentence: 'お＿＿まいりに　行く。' },
  ] },
  { kanji: '報', patterns: [
    { reading: 'ほう', sentence: '天気よ＿＿を　たしかめる。' },
    { reading: 'むく', sentence: 'どりょくが　＿＿われる。' },
  ] },
  { kanji: '豊', patterns: [
    { reading: 'ゆた', sentence: 'しぜんが　＿＿かな　土地。' },
    { reading: 'ほう', sentence: '水が　＿＿ふに　ある。' },
  ] },
  { kanji: '防', patterns: [
    { reading: 'ふせ', sentence: 'かぜを　＿＿ぐ。' },
    { reading: 'ぼう', sentence: '＿＿さいくんれんに　さんかする。' },
  ] },
  { kanji: '貿', patterns: [
    { reading: 'ぼう', sentence: '外国と　＿＿えきを　する。' },
  ] },
  { kanji: '暴', patterns: [
    { reading: 'ぼう', sentence: '＿＿風雨に　気を　つける。' },
    { reading: 'あば', sentence: '馬が　＿＿れる。' },
  ] },
  { kanji: '脈', patterns: [
    { reading: 'みゃく', sentence: '山＿＿が　つらなる。' },
  ] },
  { kanji: '務', patterns: [
    { reading: 'む', sentence: 'クラスの　仕事を　ぎ＿＿として　やる。' },
    { reading: 'つと', sentence: '役目を　＿＿める。' },
  ] },
  { kanji: '夢', patterns: [
    { reading: 'ゆめ', sentence: 'しょうらいの　＿＿を　語る。' },
    { reading: 'む', sentence: '＿＿中に　なって　読む。' },
  ] },
  { kanji: '迷', patterns: [
    { reading: 'まよ', sentence: '道に　＿＿って　しまう。' },
    { reading: 'めい', sentence: '＿＿ろを　といて　あそぶ。' },
  ] },
  { kanji: '綿', patterns: [
    { reading: 'わた', sentence: 'ふとんの　＿＿を　ほす。' },
    { reading: 'めん', sentence: '＿＿花を　そだてる。' },
  ] },
  { kanji: '輸', patterns: [
    { reading: 'ゆ', sentence: '外国から　＿＿入する。' },
  ] },
  { kanji: '余', patterns: [
    { reading: 'あま', sentence: 'わり算で　二　＿＿る。' },
    { reading: 'よ', sentence: 'じかんに　＿＿ゆうが　ある。' },
  ] },
  { kanji: '容', patterns: [
    { reading: 'よう', sentence: '手紙の　内＿＿を　たしかめる。' },
  ] },
  { kanji: '略', patterns: [
    { reading: 'りゃく', sentence: '長い　名まえを　＿＿して　よぶ。' },
  ] },
  { kanji: '留', patterns: [
    { reading: 'と', sentence: '目に　＿＿まる　作品。' },
    { reading: 'りゅう', sentence: '外国から　＿＿学生が　来る。' },
  ] },
  { kanji: '領', patterns: [
    { reading: 'りょう', sentence: '国の　＿＿土を　地図で　見る。' },
  ] },
  { kanji: '歴', patterns: [
    { reading: 'れき', sentence: '＿＿しの　本を　読む。' },
  ] },
];

// にて いる 字の グループ（まちがいの せんたくしに つかう）
const KANJI_CONFUSABLE_GROUPS_G5 = [
  ['績', '積'],
  ['適', '過'],
  ['測', '側'],
  ['復', '複'],
  ['績', '織', '職'],
  ['現', '限'],
  ['険', '検', '験'],
  ['構', '講'],
  ['効', '故'],
  ['情', '清'],
  ['制', '製'],
  ['貸', '貧'],
  ['破', '波'],
  ['肥', '犯'],
  ['綿', '線'],
  ['輸', '輪'],
  ['夢', '夕'],
  ['墓', '基'],
];
