// 小学4年生でならう漢字（202字）。かたちは js/kanji-data-g3.js と 同じ。
//   1字につき 読み（音読み・訓読み）を できるだけ 2パターン もたせて ある
//   （読みが 実しつ 1つの 字は 1パターン）。出た 問題は patterns から ランダムで 1つ えらぶ。
//   sentence の「＿＿」が 穴あき部分（reading が その 読み）。
//   文しょうは 読みの れんしゅうなので、穴あき いがいは ひらがな／カタカナだが、
//   3年生までに ならう 字は この 文での 読みに あわせて 漢字で 出す。
//   4年生どうしの 字は まぎらわしさを さけて ひらがなの ままに して ある。
const KANJI_DATA_G4 = [
  { kanji: '愛', patterns: [
    { reading: 'あい', sentence: '＿＿じょうを　もって　犬を　そだてる。' },
  ] },
  { kanji: '案', patterns: [
    { reading: 'あん', sentence: 'よい　＿＿を　思いつく。' },
  ] },
  { kanji: '以', patterns: [
    { reading: 'い', sentence: '十才　＿＿上の　人が　あつまる。' },
  ] },
  { kanji: '衣', patterns: [
    { reading: 'い', sentence: '＿＿服を　たたむ。' },
    { reading: 'ころも', sentence: '＿＿がえの　きせつに　なる。' },
  ] },
  { kanji: '位', patterns: [
    { reading: 'くらい', sentence: '一の　＿＿から　計算する。' },
    { reading: 'い', sentence: '一＿＿に　なって　よろこぶ。' },
  ] },
  { kanji: '茨', patterns: [
    { reading: 'いばら', sentence: '＿＿きけんは　なっとうが　有名だ。' },
  ] },
  { kanji: '印', patterns: [
    { reading: 'いん', sentence: 'ノートに　＿＿さつされた　もじ。' },
    { reading: 'しるし', sentence: '大切な　ところに　＿＿を　つける。' },
  ] },
  { kanji: '英', patterns: [
    { reading: 'えい', sentence: '＿＿語で　あいさつする。' },
  ] },
  { kanji: '栄', patterns: [
    { reading: 'えい', sentence: '＿＿ようの　ある　ものを　食べる。' },
    { reading: 'さか', sentence: 'まちが　＿＿える。' },
  ] },
  { kanji: '媛', patterns: [
    { reading: 'えひめ', sentence: '＿＿けんは　四国に　ある。' },
  ] },
  { kanji: '塩', patterns: [
    { reading: 'しお', sentence: 'スープに　＿＿を　入れる。' },
    { reading: 'えん', sentence: '海水から　＿＿分を　とる。' },
  ] },
  { kanji: '岡', patterns: [
    { reading: 'おか', sentence: 'しず＿＿けんは　ふじ山が　有名だ。' },
  ] },
  { kanji: '億', patterns: [
    { reading: 'おく', sentence: '一＿＿は　一万の　一万ばいだ。' },
  ] },
  { kanji: '加', patterns: [
    { reading: 'くわ', sentence: 'さとうを　＿＿える。' },
    { reading: 'か', sentence: 'リレーに　さん＿＿する。' },
  ] },
  { kanji: '果', patterns: [
    { reading: 'くだ', sentence: '＿＿ものを　買いに　いく。' },
    { reading: 'か', sentence: 'テストの　けっ＿＿が　出る。' },
  ] },
  { kanji: '貨', patterns: [
    { reading: 'か', sentence: '＿＿物れっしゃが　通る。' },
  ] },
  { kanji: '課', patterns: [
    { reading: 'か', sentence: '毎日の　日＿＿を　かかさない。' },
  ] },
  { kanji: '芽', patterns: [
    { reading: 'め', sentence: 'たねから　＿＿が　出る。' },
    { reading: 'が', sentence: '発＿＿した　まめを　そだてる。' },
  ] },
  { kanji: '賀', patterns: [
    { reading: 'が', sentence: 'し＿＿けんには　びわこが　ある。' },
  ] },
  { kanji: '改', patterns: [
    { reading: 'あらた', sentence: 'まちがいを　＿＿める。' },
    { reading: 'かい', sentence: 'ルールを　＿＿正する。' },
  ] },
  { kanji: '械', patterns: [
    { reading: 'かい', sentence: '工場の　き＿＿を　うごかす。' },
  ] },
  { kanji: '害', patterns: [
    { reading: 'がい', sentence: '台風の　ひ＿＿を　しらべる。' },
  ] },
  { kanji: '街', patterns: [
    { reading: 'まち', sentence: 'にぎやかな　＿＿を　あるく。' },
    { reading: 'がい', sentence: '商店＿＿で　買いものを　する。' },
  ] },
  { kanji: '各', patterns: [
    { reading: 'かく', sentence: '＿＿地から　人が　あつまる。' },
  ] },
  { kanji: '覚', patterns: [
    { reading: 'おぼ', sentence: '九九を　＿＿える。' },
    { reading: 'さ', sentence: '朝　早く　目が　＿＿める。' },
  ] },
  { kanji: '潟', patterns: [
    { reading: 'がた', sentence: '新＿＿けんは　こめが　有名だ。' },
  ] },
  { kanji: '完', patterns: [
    { reading: 'かん', sentence: 'こうさくが　＿＿せいした。' },
  ] },
  { kanji: '官', patterns: [
    { reading: 'かん', sentence: 'けいさつ＿＿に　道を　聞く。' },
  ] },
  { kanji: '管', patterns: [
    { reading: 'くだ', sentence: '水の　通る　＿＿を　つなぐ。' },
    { reading: 'かん', sentence: 'お金を　＿＿理する。' },
  ] },
  { kanji: '関', patterns: [
    { reading: 'せき', sentence: 'はこねの　＿＿所を　見学する。' },
    { reading: 'かん', sentence: 'りかに　＿＿心が　ある。' },
  ] },
  { kanji: '観', patterns: [
    { reading: 'かん', sentence: '野球を　＿＿せんする。' },
  ] },
  { kanji: '願', patterns: [
    { reading: 'ねが', sentence: '星に　＿＿いごとを　する。' },
    { reading: 'がん', sentence: '中学校に　＿＿しょを　出す。' },
  ] },
  { kanji: '岐', patterns: [
    { reading: 'ぎ', sentence: '＿＿ふけんは　中部地方だ。' },
  ] },
  { kanji: '希', patterns: [
    { reading: 'き', sentence: '明るい　＿＿ぼうを　もつ。' },
  ] },
  { kanji: '季', patterns: [
    { reading: 'き', sentence: '日本には　四＿＿が　ある。' },
  ] },
  { kanji: '旗', patterns: [
    { reading: 'はた', sentence: '白い　＿＿を　ふる。' },
    { reading: 'き', sentence: '国＿＿を　かかげる。' },
  ] },
  { kanji: '器', patterns: [
    { reading: 'うつわ', sentence: '大きな　＿＿に　もりつける。' },
    { reading: 'き', sentence: '楽＿＿を　えんそうする。' },
  ] },
  { kanji: '機', patterns: [
    { reading: 'き', sentence: 'ひこう＿＿に　のる。' },
  ] },
  { kanji: '議', patterns: [
    { reading: 'ぎ', sentence: 'クラスで　会＿＿を　ひらく。' },
  ] },
  { kanji: '求', patterns: [
    { reading: 'もと', sentence: 'こたえを　＿＿める。' },
    { reading: 'きゅう', sentence: 'よう＿＿に　こたえる。' },
  ] },
  { kanji: '泣', patterns: [
    { reading: 'な', sentence: 'ころんで　＿＿いて　しまう。' },
  ] },
  { kanji: '給', patterns: [
    { reading: 'きゅう', sentence: '＿＿食の　じかんが　たのしみだ。' },
  ] },
  { kanji: '挙', patterns: [
    { reading: 'あ', sentence: '手を　＿＿げて　こたえる。' },
    { reading: 'きょ', sentence: 'せん＿＿で　いいんを　きめる。' },
  ] },
  { kanji: '漁', patterns: [
    { reading: 'りょう', sentence: '＿＿しが　ふねを　出す。' },
    { reading: 'ぎょ', sentence: '＿＿ぎょうが　さかんな　まち。' },
  ] },
  { kanji: '共', patterns: [
    { reading: 'とも', sentence: 'みんなで　＿＿に　あそぶ。' },
    { reading: 'きょう', sentence: '＿＿同で　しらべる。' },
  ] },
  { kanji: '協', patterns: [
    { reading: 'きょう', sentence: '＿＿力して　そうじを　する。' },
  ] },
  { kanji: '鏡', patterns: [
    { reading: 'かがみ', sentence: '＿＿で　顔を　見る。' },
    { reading: 'きょう', sentence: 'ぼうえん＿＿で　星を　見る。' },
  ] },
  { kanji: '競', patterns: [
    { reading: 'きそ', sentence: 'はやさを　＿＿う。' },
    { reading: 'きょう', sentence: '＿＿そうで　一ばんに　なる。' },
  ] },
  { kanji: '極', patterns: [
    { reading: 'きょく', sentence: '北＿＿には　こおりが　ある。' },
    { reading: 'きわ', sentence: '道を　＿＿める。' },
  ] },
  { kanji: '熊', patterns: [
    { reading: 'くま', sentence: '＿＿本けんは　九州に　ある。' },
  ] },
  { kanji: '訓', patterns: [
    { reading: 'くん', sentence: '漢字の　＿＿読みを　おぼえる。' },
  ] },
  { kanji: '軍', patterns: [
    { reading: 'ぐん', sentence: 'むかしの　＿＿たいの　話を　読む。' },
  ] },
  { kanji: '郡', patterns: [
    { reading: 'ぐん', sentence: 'けんの　中の　＿＿を　しらべる。' },
  ] },
  { kanji: '群', patterns: [
    { reading: 'む', sentence: '小鳥が　＿＿れを　つくる。' },
    { reading: 'ぐん', sentence: '＿＿馬けんの　おんせんに　入る。' },
  ] },
  { kanji: '径', patterns: [
    { reading: 'けい', sentence: '円の　直＿＿を　はかる。' },
  ] },
  { kanji: '景', patterns: [
    { reading: 'けい', sentence: '山の　風＿＿が　うつくしい。' },
  ] },
  { kanji: '芸', patterns: [
    { reading: 'げい', sentence: '手＿＿品を　見せる。' },
  ] },
  { kanji: '欠', patterns: [
    { reading: 'か', sentence: 'お皿が　＿＿けて　しまう。' },
    { reading: 'けっ', sentence: '学校を　＿＿せきする。' },
  ] },
  { kanji: '結', patterns: [
    { reading: 'むす', sentence: 'くつひもを　＿＿ぶ。' },
    { reading: 'けつ', sentence: '＿＿ろんを　まとめる。' },
  ] },
  { kanji: '建', patterns: [
    { reading: 'た', sentence: '新しい　家を　＿＿てる。' },
    { reading: 'けん', sentence: '＿＿ちくの　しごとを　する。' },
  ] },
  { kanji: '健', patterns: [
    { reading: 'けん', sentence: '＿＿こうに　気を　つける。' },
  ] },
  { kanji: '験', patterns: [
    { reading: 'けん', sentence: 'りかの　じっ＿＿を　する。' },
  ] },
  { kanji: '固', patterns: [
    { reading: 'かた', sentence: '雪を　＿＿めて　まるくする。' },
    { reading: 'こ', sentence: '＿＿有の　名まえを　しらべる。' },
  ] },
  { kanji: '功', patterns: [
    { reading: 'こう', sentence: 'じっけんが　せい＿＿した。' },
  ] },
  { kanji: '好', patterns: [
    { reading: 'す', sentence: '牛にゅうが　＿＿きだ。' },
    { reading: 'こう', sentence: '友＿＿てきに　話す。' },
  ] },
  { kanji: '香', patterns: [
    { reading: 'かお', sentence: '花の　よい　＿＿りが　する。' },
    { reading: 'か', sentence: '＿＿川けんは　四国に　ある。' },
  ] },
  { kanji: '候', patterns: [
    { reading: 'こう', sentence: '気＿＿が　あたたかく　なる。' },
  ] },
  { kanji: '康', patterns: [
    { reading: 'こう', sentence: 'けん＿＿しんだんを　うける。' },
  ] },
  { kanji: '佐', patterns: [
    { reading: 'さ', sentence: '＿＿がけんは　九州に　ある。' },
  ] },
  { kanji: '差', patterns: [
    { reading: 'さ', sentence: '二つの　数の　＿＿を　もとめる。' },
    { reading: 'さ', sentence: 'かさを　＿＿して　あるく。' },
  ] },
  { kanji: '菜', patterns: [
    { reading: 'な', sentence: '＿＿の花が　さいて　いる。' },
    { reading: 'さい', sentence: '野＿＿を　たくさん　食べる。' },
  ] },
  { kanji: '最', patterns: [
    { reading: 'もっと', sentence: '＿＿も　はやく　走る。' },
    { reading: 'さい', sentence: '＿＿後まで　やりとげる。' },
  ] },
  { kanji: '埼', patterns: [
    { reading: 'さい', sentence: '＿＿玉けんは　東京の　となりだ。' },
  ] },
  { kanji: '材', patterns: [
    { reading: 'ざい', sentence: '木＿＿で　いすを　作る。' },
  ] },
  { kanji: '崎', patterns: [
    { reading: 'さき', sentence: '長＿＿けんは　九州に　ある。' },
  ] },
  { kanji: '昨', patterns: [
    { reading: 'さく', sentence: '＿＿日の　ことを　思い出す。' },
  ] },
  { kanji: '札', patterns: [
    { reading: 'ふだ', sentence: '名＿＿を　むねに　つける。' },
    { reading: 'さつ', sentence: '千円＿＿を　出す。' },
  ] },
  { kanji: '刷', patterns: [
    { reading: 'す', sentence: 'プリントを　＿＿る。' },
    { reading: 'さつ', sentence: 'いん＿＿された　本を　読む。' },
  ] },
  { kanji: '察', patterns: [
    { reading: 'さつ', sentence: 'ありを　かん＿＿する。' },
  ] },
  { kanji: '参', patterns: [
    { reading: 'さん', sentence: '行事に　＿＿かする。' },
    { reading: 'まい', sentence: 'おはかに　お＿＿りする。' },
  ] },
  { kanji: '産', patterns: [
    { reading: 'さん', sentence: 'この　地方の　名＿＿を　買う。' },
    { reading: 'う', sentence: 'にわとりが　たまごを　＿＿む。' },
  ] },
  { kanji: '散', patterns: [
    { reading: 'ち', sentence: '花びらが　＿＿る。' },
    { reading: 'さん', sentence: '犬の　＿＿ぽに　出かける。' },
  ] },
  { kanji: '残', patterns: [
    { reading: 'のこ', sentence: 'ごはんを　＿＿さず　食べる。' },
    { reading: 'ざん', sentence: '＿＿ねんな　けっかに　なる。' },
  ] },
  { kanji: '氏', patterns: [
    { reading: 'し', sentence: '＿＿名を　書きこむ。' },
  ] },
  { kanji: '司', patterns: [
    { reading: 'し', sentence: '会を　＿＿会する。' },
  ] },
  { kanji: '試', patterns: [
    { reading: 'ため', sentence: '新しい　やりかたを　＿＿す。' },
    { reading: 'し', sentence: '＿＿合に　かつ。' },
  ] },
  { kanji: '児', patterns: [
    { reading: 'じ', sentence: '＿＿童が　校ていに　あつまる。' },
  ] },
  { kanji: '治', patterns: [
    { reading: 'なお', sentence: 'かぜが　＿＿る。' },
    { reading: 'じ', sentence: 'せい＿＿の　しくみを　学ぶ。' },
  ] },
  { kanji: '滋', patterns: [
    { reading: 'し', sentence: '＿＿がけんには　びわこが　ある。' },
  ] },
  { kanji: '辞', patterns: [
    { reading: 'じ', sentence: '国語＿＿てんで　しらべる。' },
  ] },
  { kanji: '鹿', patterns: [
    { reading: 'しか', sentence: '＿＿が　森に　すんで　いる。' },
    { reading: 'か', sentence: '＿＿ごしまけんは　九州に　ある。' },
  ] },
  { kanji: '失', patterns: [
    { reading: 'うしな', sentence: 'じしんを　＿＿う。' },
    { reading: 'しっ', sentence: '＿＿ぱいしても　あきらめない。' },
  ] },
  { kanji: '借', patterns: [
    { reading: 'か', sentence: '図書館で　本を　＿＿りる。' },
  ] },
  { kanji: '種', patterns: [
    { reading: 'たね', sentence: 'あさがおの　＿＿を　まく。' },
    { reading: 'しゅ', sentence: '三＿＿るいの　やさいを　買う。' },
  ] },
  { kanji: '周', patterns: [
    { reading: 'まわ', sentence: '池の　＿＿りを　あるく。' },
    { reading: 'しゅう', sentence: '校ていを　一＿＿する。' },
  ] },
  { kanji: '祝', patterns: [
    { reading: 'いわ', sentence: 'たんじょう日を　＿＿う。' },
    { reading: 'しゅく', sentence: '国の　＿＿日に　やすむ。' },
  ] },
  { kanji: '順', patterns: [
    { reading: 'じゅん', sentence: 'あいうえお　＿＿に　ならべる。' },
  ] },
  { kanji: '初', patterns: [
    { reading: 'はじ', sentence: '＿＿めて　海に　行く。' },
    { reading: 'しょ', sentence: '＿＿級の　コースを　えらぶ。' },
  ] },
  { kanji: '松', patterns: [
    { reading: 'まつ', sentence: '海べに　＿＿の木が　ならぶ。' },
  ] },
  { kanji: '笑', patterns: [
    { reading: 'わら', sentence: '大きな　こえで　＿＿う。' },
    { reading: 'え', sentence: 'あかるい　＿＿がおを　見せる。' },
  ] },
  { kanji: '唱', patterns: [
    { reading: 'しょう', sentence: 'みんなで　合＿＿する。' },
  ] },
  { kanji: '焼', patterns: [
    { reading: 'や', sentence: 'パンを　こんがり　＿＿く。' },
    { reading: 'しょう', sentence: '火事で　家が　＿＿しつする。' },
  ] },
  { kanji: '照', patterns: [
    { reading: 'て', sentence: '日が　明るく　＿＿る。' },
    { reading: 'しょう', sentence: '答えと　＿＿合する。' },
  ] },
  { kanji: '城', patterns: [
    { reading: 'しろ', sentence: '古い　＿＿を　見学する。' },
    { reading: 'ぎ', sentence: '宮＿＿けんは　東北に　ある。' },
  ] },
  { kanji: '縄', patterns: [
    { reading: 'なわ', sentence: '＿＿とびを　れんしゅうする。' },
    { reading: 'なわ', sentence: 'おき＿＿けんは　あたたかい。' },
  ] },
  { kanji: '臣', patterns: [
    { reading: 'しん', sentence: 'との様に　＿＿下が　つかえる。' },
  ] },
  { kanji: '信', patterns: [
    { reading: 'しん', sentence: '友だちを　＿＿じる。' },
  ] },
  { kanji: '井', patterns: [
    { reading: 'い', sentence: 'むかしの　＿＿戸を　見る。' },
    { reading: 'い', sentence: '福＿＿けんは　中部地方だ。' },
  ] },
  { kanji: '成', patterns: [
    { reading: 'な', sentence: 'りっぱに　＿＿しとげる。' },
    { reading: 'せい', sentence: 'さく品が　かん＿＿する。' },
  ] },
  { kanji: '省', patterns: [
    { reading: 'せい', sentence: 'じぶんの　行いを　はん＿＿する。' },
    { reading: 'はぶ', sentence: 'むだを　＿＿く。' },
  ] },
  { kanji: '清', patterns: [
    { reading: 'きよ', sentence: '川の　水が　＿＿い。' },
    { reading: 'せい', sentence: '教室を　＿＿そうする。' },
  ] },
  { kanji: '静', patterns: [
    { reading: 'しず', sentence: '夜は　とても　＿＿かだ。' },
    { reading: 'せい', sentence: '車が　＿＿止する。' },
  ] },
  { kanji: '席', patterns: [
    { reading: 'せき', sentence: 'じぶんの　＿＿に　すわる。' },
  ] },
  { kanji: '積', patterns: [
    { reading: 'つ', sentence: 'にもつを　たかく　＿＿む。' },
    { reading: 'せき', sentence: '長方形の　面＿＿を　もとめる。' },
  ] },
  { kanji: '折', patterns: [
    { reading: 'お', sentence: '紙を　半分に　＿＿る。' },
    { reading: 'せつ', sentence: 'つぎの　かどを　右＿＿する。' },
  ] },
  { kanji: '節', patterns: [
    { reading: 'ふし', sentence: '竹の　＿＿を　かぞえる。' },
    { reading: 'せつ', sentence: '電気を　＿＿やくする。' },
  ] },
  { kanji: '説', patterns: [
    { reading: 'せつ', sentence: 'つかいかたを　＿＿明する。' },
    { reading: 'と', sentence: '大切さを　＿＿く。' },
  ] },
  { kanji: '浅', patterns: [
    { reading: 'あさ', sentence: 'この　川は　＿＿い。' },
  ] },
  { kanji: '戦', patterns: [
    { reading: 'たたか', sentence: 'さいごまで　＿＿う。' },
    { reading: 'せん', sentence: 'サッカーの　作＿＿を　立てる。' },
  ] },
  { kanji: '選', patterns: [
    { reading: 'えら', sentence: 'すきな　本を　＿＿ぶ。' },
    { reading: 'せん', sentence: '＿＿手が　入場する。' },
  ] },
  { kanji: '然', patterns: [
    { reading: 'ぜん', sentence: 'し＿＿の　中で　あそぶ。' },
  ] },
  { kanji: '争', patterns: [
    { reading: 'あらそ', sentence: 'おもちゃの　とりあいで　＿＿う。' },
    { reading: 'そう', sentence: 'きょう＿＿あいてに　かつ。' },
  ] },
  { kanji: '倉', patterns: [
    { reading: 'くら', sentence: 'こめを　＿＿に　しまう。' },
    { reading: 'そう', sentence: '＿＿こに　にもつを　入れる。' },
  ] },
  { kanji: '巣', patterns: [
    { reading: 'す', sentence: '鳥の　＿＿を　見つける。' },
  ] },
  { kanji: '束', patterns: [
    { reading: 'たば', sentence: '花を　一＿＿　買う。' },
    { reading: 'そく', sentence: '友だちとの　やく＿＿を　まもる。' },
  ] },
  { kanji: '側', patterns: [
    { reading: 'がわ', sentence: '右＿＿を　あるく。' },
  ] },
  { kanji: '続', patterns: [
    { reading: 'つづ', sentence: 'まい日　れんしゅうを　＿＿ける。' },
    { reading: 'ぞく', sentence: '休みが　れん＿＿する。' },
  ] },
  { kanji: '卒', patterns: [
    { reading: 'そつ', sentence: '六年生が　＿＿ぎょうする。' },
  ] },
  { kanji: '孫', patterns: [
    { reading: 'まご', sentence: 'おじいさんの　＿＿に　あたる。' },
  ] },
  { kanji: '帯', patterns: [
    { reading: 'おび', sentence: 'きものの　＿＿を　むすぶ。' },
    { reading: 'たい', sentence: '寒い　地＿＿に　すむ。' },
  ] },
  { kanji: '隊', patterns: [
    { reading: 'たい', sentence: 'しょうぼう＿＿が　かけつける。' },
  ] },
  { kanji: '達', patterns: [
    { reading: 'たつ', sentence: '水泳が　上＿＿する。' },
  ] },
  { kanji: '単', patterns: [
    { reading: 'たん', sentence: '＿＿いを　そろえて　計算する。' },
  ] },
  { kanji: '置', patterns: [
    { reading: 'お', sentence: 'つくえに　本を　＿＿く。' },
    { reading: 'ち', sentence: 'い＿＿を　たしかめる。' },
  ] },
  { kanji: '仲', patterns: [
    { reading: 'なか', sentence: '友だちと　＿＿よく　する。' },
  ] },
  { kanji: '沖', patterns: [
    { reading: 'おき', sentence: '＿＿なわけんは　南に　ある。' },
  ] },
  { kanji: '兆', patterns: [
    { reading: 'ちょう', sentence: '一＿＿は　一おくの　一万ばいだ。' },
    { reading: 'きざ', sentence: '春の　＿＿しを　かんじる。' },
  ] },
  { kanji: '低', patterns: [
    { reading: 'ひく', sentence: 'せが　＿＿い　ほうが　前に　ならぶ。' },
    { reading: 'てい', sentence: '＿＿学年の　子と　あそぶ。' },
  ] },
  { kanji: '底', patterns: [
    { reading: 'そこ', sentence: 'コップの　＿＿を　あらう。' },
    { reading: 'てい', sentence: '三角形の　＿＿へんを　はかる。' },
  ] },
  { kanji: '的', patterns: [
    { reading: 'まと', sentence: '矢が　＿＿に　あたる。' },
    { reading: 'てき', sentence: '目＿＿を　はっきり　させる。' },
  ] },
  { kanji: '典', patterns: [
    { reading: 'てん', sentence: '漢字じ＿＿を　ひく。' },
  ] },
  { kanji: '伝', patterns: [
    { reading: 'つた', sentence: '気もちを　＿＿える。' },
    { reading: 'でん', sentence: 'むかしの　＿＿せつを　読む。' },
  ] },
  { kanji: '徒', patterns: [
    { reading: 'と', sentence: '生＿＿が　校もんを　通る。' },
  ] },
  { kanji: '努', patterns: [
    { reading: 'つと', sentence: 'まい日　れんしゅうに　＿＿める。' },
    { reading: 'ど', sentence: '＿＿力が　みのる。' },
  ] },
  { kanji: '灯', patterns: [
    { reading: 'ひ', sentence: '町の　＿＿が　ともる。' },
    { reading: 'とう', sentence: '＿＿だいが　海を　てらす。' },
  ] },
  { kanji: '働', patterns: [
    { reading: 'はたら', sentence: '父が　まちで　＿＿く。' },
    { reading: 'どう', sentence: 'ろう＿＿の　たいせつさを　学ぶ。' },
  ] },
  { kanji: '特', patterns: [
    { reading: 'とく', sentence: '＿＿べつな　日を　むかえる。' },
  ] },
  { kanji: '徳', patterns: [
    { reading: 'とく', sentence: '＿＿島けんは　四国に　ある。' },
  ] },
  { kanji: '栃', patterns: [
    { reading: 'とち', sentence: '＿＿木けんは　いちごが　有名だ。' },
  ] },
  { kanji: '奈', patterns: [
    { reading: 'な', sentence: '＿＿らけんには　大ぶつが　ある。' },
  ] },
  { kanji: '梨', patterns: [
    { reading: 'なし', sentence: 'あまい　＿＿を　食べる。' },
    { reading: 'なし', sentence: '山＿＿けんは　ぶどうが　有名だ。' },
  ] },
  { kanji: '熱', patterns: [
    { reading: 'あつ', sentence: '＿＿い　おちゃを　のむ。' },
    { reading: 'ねつ', sentence: 'かぜで　＿＿が　出る。' },
  ] },
  { kanji: '念', patterns: [
    { reading: 'ねん', sentence: '＿＿のため　もう一ど　たしかめる。' },
  ] },
  { kanji: '敗', patterns: [
    { reading: 'やぶ', sentence: 'し合に　＿＿れる。' },
    { reading: 'はい', sentence: 'し合の　＿＿いんを　考える。' },
  ] },
  { kanji: '梅', patterns: [
    { reading: 'うめ', sentence: '＿＿の花が　さく。' },
    { reading: 'ばい', sentence: '＿＿雨の　きせつに　なる。' },
  ] },
  { kanji: '博', patterns: [
    { reading: 'はく', sentence: '＿＿物館を　見学する。' },
  ] },
  { kanji: '阪', patterns: [
    { reading: 'さか', sentence: '大＿＿ふは　西日本に　ある。' },
  ] },
  { kanji: '飯', patterns: [
    { reading: 'めし', sentence: 'にぎり＿＿を　食べる。' },
    { reading: 'はん', sentence: 'ご＿＿を　のこさず　食べる。' },
  ] },
  { kanji: '飛', patterns: [
    { reading: 'と', sentence: '鳥が　空を　＿＿ぶ。' },
    { reading: 'ひ', sentence: '＿＿行きに　のる。' },
  ] },
  { kanji: '必', patterns: [
    { reading: 'かなら', sentence: '＿＿ず　やくそくを　まもる。' },
    { reading: 'ひつ', sentence: '＿＿ような　ものを　そろえる。' },
  ] },
  { kanji: '票', patterns: [
    { reading: 'ひょう', sentence: 'せんきょで　＿＿を　入れる。' },
  ] },
  { kanji: '標', patterns: [
    { reading: 'ひょう', sentence: '道路の　＿＿しきを　見る。' },
  ] },
  { kanji: '不', patterns: [
    { reading: 'ふ', sentence: '＿＿思ぎな　できごとが　おきる。' },
  ] },
  { kanji: '夫', patterns: [
    { reading: 'ふう', sentence: '＿＿ふで　買いものに　行く。' },
    { reading: 'おっと', sentence: '＿＿と　つまが　話し合う。' },
  ] },
  { kanji: '付', patterns: [
    { reading: 'つ', sentence: 'シールを　＿＿ける。' },
    { reading: 'ふ', sentence: '＿＿近の　地図を　見る。' },
  ] },
  { kanji: '府', patterns: [
    { reading: 'ふ', sentence: '京都＿＿は　西日本に　ある。' },
  ] },
  { kanji: '阜', patterns: [
    { reading: 'ふ', sentence: 'ぎ＿＿けんは　中部地方だ。' },
  ] },
  { kanji: '富', patterns: [
    { reading: 'と', sentence: '＿＿山けんは　日本海がわだ。' },
    { reading: 'と', sentence: 'しぜんに　＿＿んだ　土地。' },
  ] },
  { kanji: '副', patterns: [
    { reading: 'ふく', sentence: '＿＿会長を　つとめる。' },
  ] },
  { kanji: '兵', patterns: [
    { reading: 'ひょう', sentence: '＿＿ごけんは　西日本に　ある。' },
  ] },
  { kanji: '別', patterns: [
    { reading: 'わか', sentence: '友だちとの　＿＿れを　おしむ。' },
    { reading: 'べつ', sentence: '＿＿の　やりかたを　ためす。' },
  ] },
  { kanji: '辺', patterns: [
    { reading: 'へん', sentence: '三角形の　てい＿＿を　はかる。' },
    { reading: 'あた', sentence: 'この　＿＿りは　しずかだ。' },
  ] },
  { kanji: '変', patterns: [
    { reading: 'か', sentence: '水が　こおりに　＿＿わる。' },
    { reading: 'へん', sentence: '＿＿かの　ようすを　しらべる。' },
  ] },
  { kanji: '便', patterns: [
    { reading: 'べん', sentence: '＿＿りな　どうぐを　つかう。' },
    { reading: 'びん', sentence: 'ゆう＿＿で　手紙を　おくる。' },
  ] },
  { kanji: '包', patterns: [
    { reading: 'つつ', sentence: 'プレゼントを　紙で　＿＿む。' },
    { reading: 'ほう', sentence: '＿＿そう紙で　くるむ。' },
  ] },
  { kanji: '法', patterns: [
    { reading: 'ほう', sentence: 'よい　方＿＿を　考える。' },
  ] },
  { kanji: '望', patterns: [
    { reading: 'のぞ', sentence: 'みんなの　しあわせを　＿＿む。' },
    { reading: 'ぼう', sentence: 'き＿＿を　もって　すすむ。' },
  ] },
  { kanji: '牧', patterns: [
    { reading: 'まき', sentence: '＿＿ばで　牛を　見る。' },
    { reading: 'ぼく', sentence: '＿＿じょうを　見学する。' },
  ] },
  { kanji: '末', patterns: [
    { reading: 'すえ', sentence: '今月の　＿＿に　出かける。' },
    { reading: 'まつ', sentence: '学年＿＿の　テストを　うける。' },
  ] },
  { kanji: '満', patterns: [
    { reading: 'み', sentence: 'バケツに　水が　＿＿ちる。' },
    { reading: 'まん', sentence: '＿＿点を　とって　よろこぶ。' },
  ] },
  { kanji: '未', patterns: [
    { reading: 'み', sentence: 'まだ　＿＿かんせいの　さく品だ。' },
  ] },
  { kanji: '民', patterns: [
    { reading: 'みん', sentence: '＿＿わを　読んで　もらう。' },
  ] },
  { kanji: '無', patterns: [
    { reading: 'む', sentence: '＿＿理を　しないで　休む。' },
    { reading: 'な', sentence: 'さいふが　＿＿く　なる。' },
  ] },
  { kanji: '約', patterns: [
    { reading: 'やく', sentence: '＿＿そくの　じかんに　まに合う。' },
  ] },
  { kanji: '勇', patterns: [
    { reading: 'いさ', sentence: '＿＿ましく　前へ　すすむ。' },
    { reading: 'ゆう', sentence: '＿＿気を　出して　手を　あげる。' },
  ] },
  { kanji: '要', patterns: [
    { reading: 'よう', sentence: 'ひつ＿＿な　どうぐを　そろえる。' },
    { reading: 'い', sentence: 'かさは　＿＿らない。' },
  ] },
  { kanji: '養', patterns: [
    { reading: 'やしな', sentence: '力を　＿＿う。' },
    { reading: 'よう', sentence: '＿＿分の　ある　食べものを　とる。' },
  ] },
  { kanji: '浴', patterns: [
    { reading: 'あ', sentence: 'シャワーを　＿＿びる。' },
    { reading: 'よく', sentence: 'かい水＿＿に　出かける。' },
  ] },
  { kanji: '利', patterns: [
    { reading: 'り', sentence: '＿＿用する　人が　ふえる。' },
    { reading: 'き', sentence: '右手が　よく　＿＿く。' },
  ] },
  { kanji: '陸', patterns: [
    { reading: 'りく', sentence: 'ふねが　＿＿に　つく。' },
  ] },
  { kanji: '良', patterns: [
    { reading: 'よ', sentence: 'てんきが　＿＿い　日。' },
    { reading: 'りょう', sentence: '＿＿こうな　せいせきを　とる。' },
  ] },
  { kanji: '料', patterns: [
    { reading: 'りょう', sentence: '＿＿理を　手つだう。' },
  ] },
  { kanji: '量', patterns: [
    { reading: 'はか', sentence: '重さを　＿＿る。' },
    { reading: 'りょう', sentence: '水の　＿＿を　しらべる。' },
  ] },
  { kanji: '輪', patterns: [
    { reading: 'わ', sentence: '花の　＿＿を　作る。' },
    { reading: 'りん', sentence: '車＿＿が　まわる。' },
  ] },
  { kanji: '類', patterns: [
    { reading: 'るい', sentence: '同じ　しゅ＿＿に　分ける。' },
  ] },
  { kanji: '令', patterns: [
    { reading: 'れい', sentence: 'めい＿＿に　したがう。' },
  ] },
  { kanji: '冷', patterns: [
    { reading: 'つめ', sentence: '＿＿たい　水を　のむ。' },
    { reading: 'れい', sentence: '＿＿ぞうこに　入れる。' },
  ] },
  { kanji: '例', patterns: [
    { reading: 'れい', sentence: '＿＿を　あげて　せつ明する。' },
    { reading: 'たと', sentence: '＿＿えば　こういう　ことだ。' },
  ] },
  { kanji: '連', patterns: [
    { reading: 'つら', sentence: '山が　＿＿なって　見える。' },
    { reading: 'れん', sentence: '＿＿らくを　とり合う。' },
  ] },
  { kanji: '老', patterns: [
    { reading: 'ろう', sentence: '＿＿人ホームを　たずねる。' },
    { reading: 'お', sentence: 'としを　とって　＿＿いる。' },
  ] },
  { kanji: '労', patterns: [
    { reading: 'ろう', sentence: 'く＿＿して　やりとげる。' },
  ] },
  { kanji: '録', patterns: [
    { reading: 'ろく', sentence: 'きょうの　できごとを　記＿＿する。' },
  ] },
];

// にて いる 字の グループ（まちがいの せんたくしに つかう）
const KANJI_CONFUSABLE_GROUPS_G4 = [
  ['群', '郡'],
  ['末', '未'],
  ['低', '底'],
  ['官', '管'],
  ['競', '鏡'],
  ['機', '械'],
  ['成', '城'],
  ['清', '静'],
  ['建', '健'],
  ['票', '標'],
  ['徳', '徒'],
  ['付', '府'],
  ['残', '浅'],
  ['散', '参'],
  ['熱', '然'],
  ['刷', '札'],
  ['栄', '労'],
  ['選', '達', '連'],
  ['億', '働', '信'],
  ['梅', '梨', '松'],
  ['席', '帯'],
];
