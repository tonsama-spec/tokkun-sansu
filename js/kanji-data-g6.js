// 小学6年生でならう漢字（191字）。かたちは js/kanji-data-g3.js と 同じ。
//   sentence の「＿＿」が 穴あき部分（reading が その 読み）。
//   文しょうは 読みの れんしゅうなので、穴あき いがいは ひらがな／カタカナだが、
//   5年生までに ならう 字は この 文での 読みに あわせて 漢字で 出す。
//   6年生どうしの 字は まぎらわしさを さけて ひらがなの ままに して ある。
const KANJI_DATA_G6 = [
  { kanji: '胃', patterns: [
    { reading: 'い', sentence: '＿＿の　ちょうしが　よく　ない。' },
  ] },
  { kanji: '異', patterns: [
    { reading: 'こと', sentence: '二つの　考えが　＿＿なる。' },
    { reading: 'い', sentence: '同音＿＿義語を　しらべる。' },
  ] },
  { kanji: '遺', patterns: [
    { reading: 'い', sentence: '世界＿＿産を　見学する。' },
  ] },
  { kanji: '域', patterns: [
    { reading: 'いき', sentence: 'この　地＿＿の　ようすを　調べる。' },
  ] },
  { kanji: '宇', patterns: [
    { reading: 'う', sentence: '＿＿ちゅうの　広さを　考える。' },
  ] },
  { kanji: '映', patterns: [
    { reading: 'うつ', sentence: '水面に　山が　＿＿る。' },
    { reading: 'えい', sentence: '＿＿画を　見に　行く。' },
  ] },
  { kanji: '延', patterns: [
    { reading: 'の', sentence: '雨で　遠足が　＿＿びる。' },
    { reading: 'えん', sentence: '出発を　＿＿期する。' },
  ] },
  { kanji: '沿', patterns: [
    { reading: 'そ', sentence: '川に　＿＿って　あるく。' },
    { reading: 'えん', sentence: '＿＿線の　まちを　しらべる。' },
  ] },
  { kanji: '恩', patterns: [
    { reading: 'おん', sentence: '先生の　ご＿＿に　感謝する。' },
  ] },
  { kanji: '我', patterns: [
    { reading: 'われ', sentence: '＿＿を　わすれて　ねっ中する。' },
    { reading: 'わ', sentence: '＿＿が家の　きまりを　まもる。' },
  ] },
  { kanji: '灰', patterns: [
    { reading: 'はい', sentence: 'もえた　あとの　＿＿が　のこる。' },
  ] },
  { kanji: '拡', patterns: [
    { reading: 'かく', sentence: '図を　＿＿大して　コピーする。' },
  ] },
  { kanji: '革', patterns: [
    { reading: 'かわ', sentence: '＿＿の　かばんを　もつ。' },
    { reading: 'かく', sentence: 'しくみを　改＿＿する。' },
  ] },
  { kanji: '閣', patterns: [
    { reading: 'かく', sentence: '内＿＿の　しくみを　学ぶ。' },
  ] },
  { kanji: '割', patterns: [
    { reading: 'わ', sentence: 'コップを　＿＿って　しまう。' },
    { reading: 'わり', sentence: '二＿＿引きで　買う。' },
  ] },
  { kanji: '株', patterns: [
    { reading: 'かぶ', sentence: '木の　切り＿＿に　すわる。' },
  ] },
  { kanji: '干', patterns: [
    { reading: 'ほ', sentence: 'せんたく物を　＿＿す。' },
    { reading: 'ひ', sentence: '海の　＿＿がたを　しらべる。' },
  ] },
  { kanji: '巻', patterns: [
    { reading: 'ま', sentence: 'ひもを　ぐるぐる　＿＿く。' },
    { reading: 'かん', sentence: '物語の　上＿＿を　読む。' },
  ] },
  { kanji: '看', patterns: [
    { reading: 'かん', sentence: '＿＿ごしさんに　お礼を　言う。' },
  ] },
  { kanji: '簡', patterns: [
    { reading: 'かん', sentence: '＿＿単な　もんだいから　とく。' },
  ] },
  { kanji: '危', patterns: [
    { reading: 'あぶ', sentence: '＿＿ない　ばしょに　近づかない。' },
    { reading: 'き', sentence: '＿＿険を　知らせる。' },
  ] },
  { kanji: '机', patterns: [
    { reading: 'つくえ', sentence: '＿＿の　上を　かたづける。' },
  ] },
  { kanji: '揮', patterns: [
    { reading: 'き', sentence: '力を　はっ＿＿する。' },
  ] },
  { kanji: '貴', patterns: [
    { reading: 'き', sentence: '＿＿重な　たいけんを　する。' },
  ] },
  { kanji: '疑', patterns: [
    { reading: 'うたが', sentence: '自分の　目を　＿＿う。' },
    { reading: 'ぎ', sentence: '＿＿問に　思った　ことを　聞く。' },
  ] },
  { kanji: '吸', patterns: [
    { reading: 'す', sentence: '大きく　いきを　＿＿う。' },
    { reading: 'きゅう', sentence: 'こ＿＿の　しくみを　学ぶ。' },
  ] },
  { kanji: '供', patterns: [
    { reading: 'そな', sentence: '花を　＿＿える。' },
    { reading: 'きょう', sentence: '水を　＿＿きゅうする。' },
  ] },
  { kanji: '胸', patterns: [
    { reading: 'むね', sentence: '＿＿が　どきどきする。' },
  ] },
  { kanji: '郷', patterns: [
    { reading: 'きょう', sentence: 'ふるさとを　故＿＿と　いう。' },
  ] },
  { kanji: '勤', patterns: [
    { reading: 'つと', sentence: '会社に　＿＿める。' },
    { reading: 'きん', sentence: '毎日　休まず　＿＿べんに　学ぶ。' },
  ] },
  { kanji: '筋', patterns: [
    { reading: 'すじ', sentence: '話の　＿＿を　つかむ。' },
    { reading: 'きん', sentence: '＿＿肉を　きたえる。' },
  ] },
  { kanji: '系', patterns: [
    { reading: 'けい', sentence: '太陽＿＿の　わく星を　しらべる。' },
  ] },
  { kanji: '敬', patterns: [
    { reading: 'うやま', sentence: '目上の　人を　＿＿う。' },
    { reading: 'けい', sentence: '＿＿語を　正しく　つかう。' },
  ] },
  { kanji: '警', patterns: [
    { reading: 'けい', sentence: '＿＿察に　とどける。' },
  ] },
  { kanji: '劇', patterns: [
    { reading: 'げき', sentence: '学芸会で　＿＿を　する。' },
  ] },
  { kanji: '激', patterns: [
    { reading: 'はげ', sentence: '雨が　＿＿しく　ふる。' },
    { reading: 'げき', sentence: '＿＿流に　気を　つける。' },
  ] },
  { kanji: '穴', patterns: [
    { reading: 'あな', sentence: '土に　＿＿を　ほる。' },
  ] },
  { kanji: '券', patterns: [
    { reading: 'けん', sentence: '入場＿＿を　見せる。' },
  ] },
  { kanji: '絹', patterns: [
    { reading: 'きぬ', sentence: '＿＿の　布は　なめらかだ。' },
  ] },
  { kanji: '権', patterns: [
    { reading: 'けん', sentence: '人＿＿を　たいせつに　する。' },
  ] },
  { kanji: '憲', patterns: [
    { reading: 'けん', sentence: '日本国＿＿法を　学ぶ。' },
  ] },
  { kanji: '源', patterns: [
    { reading: 'みなもと', sentence: '川の　＿＿を　たずねる。' },
    { reading: 'げん', sentence: '資＿＿を　大切に　つかう。' },
  ] },
  { kanji: '厳', patterns: [
    { reading: 'きび', sentence: '＿＿しく　注意される。' },
    { reading: 'げん', sentence: '＿＿重に　ほかんする。' },
  ] },
  { kanji: '己', patterns: [
    { reading: 'おのれ', sentence: '＿＿の　力を　しんじる。' },
    { reading: 'こ', sentence: '自＿＿しょうかいを　する。' },
  ] },
  { kanji: '呼', patterns: [
    { reading: 'よ', sentence: '大きな　こえで　＿＿ぶ。' },
    { reading: 'こ', sentence: '＿＿きゅうを　ととのえる。' },
  ] },
  { kanji: '誤', patterns: [
    { reading: 'あやま', sentence: '計算を　＿＿る。' },
    { reading: 'ご', sentence: '＿＿解を　とく。' },
  ] },
  { kanji: '后', patterns: [
    { reading: 'こう', sentence: 'こう＿＿さまの　お話を　聞く。' },
  ] },
  { kanji: '孝', patterns: [
    { reading: 'こう', sentence: '親＿＿行な　子だと　ほめられる。' },
  ] },
  { kanji: '皇', patterns: [
    { reading: 'こう', sentence: '＿＿居を　見学する。' },
  ] },
  { kanji: '紅', patterns: [
    { reading: 'べに', sentence: '＿＿いろの　花が　さく。' },
    { reading: 'こう', sentence: '＿＿白に　分かれて　たたかう。' },
  ] },
  { kanji: '降', patterns: [
    { reading: 'お', sentence: 'バスを　＿＿りる。' },
    { reading: 'ふ', sentence: '雪が　＿＿り出す。' },
  ] },
  { kanji: '鋼', patterns: [
    { reading: 'こう', sentence: '＿＿鉄で　できた　橋。' },
  ] },
  { kanji: '刻', patterns: [
    { reading: 'きざ', sentence: '木に　名まえを　＿＿む。' },
    { reading: 'こく', sentence: '出発の　時＿＿を　たしかめる。' },
  ] },
  { kanji: '穀', patterns: [
    { reading: 'こく', sentence: '＿＿物を　しゅうかくする。' },
  ] },
  { kanji: '骨', patterns: [
    { reading: 'ほね', sentence: '魚の　＿＿を　とりのぞく。' },
    { reading: 'こつ', sentence: '鉄＿＿の　たて物が　ならぶ。' },
  ] },
  { kanji: '困', patterns: [
    { reading: 'こま', sentence: '道に　まよって　＿＿る。' },
  ] },
  { kanji: '砂', patterns: [
    { reading: 'すな', sentence: '＿＿ばで　山を　作る。' },
    { reading: 'さ', sentence: '＿＿とうを　入れて　あまくする。' },
  ] },
  { kanji: '座', patterns: [
    { reading: 'すわ', sentence: 'いすに　＿＿る。' },
    { reading: 'ざ', sentence: '星＿＿を　見つける。' },
  ] },
  { kanji: '済', patterns: [
    { reading: 'す', sentence: 'しゅくだいを　＿＿ませる。' },
    { reading: 'さい', sentence: 'こまった　人を　救＿＿する。' },
  ] },
  { kanji: '裁', patterns: [
    { reading: 'さい', sentence: '＿＿判しょを　見学する。' },
  ] },
  { kanji: '策', patterns: [
    { reading: 'さく', sentence: 'よい　たい＿＿を　考える。' },
  ] },
  { kanji: '冊', patterns: [
    { reading: 'さつ', sentence: '本を　三＿＿　借りる。' },
  ] },
  { kanji: '蚕', patterns: [
    { reading: 'かいこ', sentence: '＿＿が　まゆを　作る。' },
  ] },
  { kanji: '至', patterns: [
    { reading: 'いた', sentence: '駅に　＿＿る　道。' },
    { reading: 'し', sentence: '＿＿急　知らせる。' },
  ] },
  { kanji: '私', patterns: [
    { reading: 'わたし', sentence: '＿＿の　考えを　のべる。' },
    { reading: 'し', sentence: '公立と　＿＿立の　ちがい。' },
  ] },
  { kanji: '姿', patterns: [
    { reading: 'すがた', sentence: '後ろ＿＿が　見える。' },
  ] },
  { kanji: '視', patterns: [
    { reading: 'し', sentence: '＿＿力けんさを　うける。' },
  ] },
  { kanji: '詞', patterns: [
    { reading: 'し', sentence: '歌の　歌＿＿を　おぼえる。' },
  ] },
  { kanji: '誌', patterns: [
    { reading: 'し', sentence: '雑＿＿を　買って　読む。' },
  ] },
  { kanji: '磁', patterns: [
    { reading: 'じ', sentence: '＿＿石が　鉄を　引きつける。' },
  ] },
  { kanji: '射', patterns: [
    { reading: 'い', sentence: '矢を　＿＿る。' },
    { reading: 'しゃ', sentence: '日が　反＿＿して　まぶしい。' },
  ] },
  { kanji: '捨', patterns: [
    { reading: 'す', sentence: 'ごみを　＿＿てる。' },
    { reading: 'しゃ', sentence: '四＿＿五入して　がい数に　する。' },
  ] },
  { kanji: '尺', patterns: [
    { reading: 'しゃく', sentence: '地図の　しゅく＿＿を　たしかめる。' },
  ] },
  { kanji: '若', patterns: [
    { reading: 'わか', sentence: '＿＿い　木を　うえる。' },
  ] },
  { kanji: '樹', patterns: [
    { reading: 'じゅ', sentence: '＿＿木を　大切に　そだてる。' },
  ] },
  { kanji: '収', patterns: [
    { reading: 'おさ', sentence: 'はこに　＿＿める。' },
    { reading: 'しゅう', sentence: 'こめを　＿＿かくする。' },
  ] },
  { kanji: '宗', patterns: [
    { reading: 'しゅう', sentence: '＿＿教の　れきしを　学ぶ。' },
  ] },
  { kanji: '就', patterns: [
    { reading: 'つ', sentence: 'しごとに　＿＿く。' },
  ] },
  { kanji: '衆', patterns: [
    { reading: 'しゅう', sentence: '＿＿議院の　やくわりを　学ぶ。' },
  ] },
  { kanji: '従', patterns: [
    { reading: 'したが', sentence: 'きまりに　＿＿う。' },
  ] },
  { kanji: '縦', patterns: [
    { reading: 'たて', sentence: '＿＿と　よこの　長さを　はかる。' },
  ] },
  { kanji: '縮', patterns: [
    { reading: 'ちぢ', sentence: 'せーたーが　＿＿む。' },
    { reading: 'しゅく', sentence: '＿＿図を　かく。' },
  ] },
  { kanji: '熟', patterns: [
    { reading: 'じゅく', sentence: '二字＿＿語を　しらべる。' },
    { reading: 'う', sentence: 'かきの　実が　＿＿れる。' },
  ] },
  { kanji: '純', patterns: [
    { reading: 'じゅん', sentence: '＿＿すいな　水を　つかう。' },
  ] },
  { kanji: '処', patterns: [
    { reading: 'しょ', sentence: '＿＿理の　しかたを　考える。' },
  ] },
  { kanji: '署', patterns: [
    { reading: 'しょ', sentence: '消防＿＿を　見学する。' },
  ] },
  { kanji: '諸', patterns: [
    { reading: 'しょ', sentence: '世界の　＿＿国を　しらべる。' },
  ] },
  { kanji: '除', patterns: [
    { reading: 'のぞ', sentence: '石を　とり＿＿く。' },
    { reading: 'じょ', sentence: '＿＿雪の　車が　走る。' },
  ] },
  { kanji: '承', patterns: [
    { reading: 'しょう', sentence: 'おねがいを　＿＿知する。' },
  ] },
  { kanji: '将', patterns: [
    { reading: 'しょう', sentence: '＿＿来の　ゆめを　語る。' },
  ] },
  { kanji: '傷', patterns: [
    { reading: 'きず', sentence: 'ひざの　＿＿を　手あてする。' },
    { reading: 'しょう', sentence: '転んで　負＿＿する。' },
  ] },
  { kanji: '障', patterns: [
    { reading: 'しょう', sentence: 'きかいに　故＿＿が　おきる。' },
  ] },
  { kanji: '蒸', patterns: [
    { reading: 'む', sentence: 'いもを　＿＿して　食べる。' },
    { reading: 'じょう', sentence: '水が　＿＿発する。' },
  ] },
  { kanji: '針', patterns: [
    { reading: 'はり', sentence: '時計の　長い　＿＿を　見る。' },
    { reading: 'しん', sentence: 'ほう＿＿を　きめる。' },
  ] },
  { kanji: '仁', patterns: [
    { reading: 'じん', sentence: '＿＿愛の　心を　もつ。' },
  ] },
  { kanji: '垂', patterns: [
    { reading: 'た', sentence: 'ひもを　下に　＿＿らす。' },
    { reading: 'すい', sentence: '＿＿直な　線を　引く。' },
  ] },
  { kanji: '推', patterns: [
    { reading: 'お', sentence: 'よい　本を　＿＿す。' },
    { reading: 'すい', sentence: '文章を　＿＿こうする。' },
  ] },
  { kanji: '寸', patterns: [
    { reading: 'すん', sentence: '＿＿法を　きちんと　はかる。' },
  ] },
  { kanji: '盛', patterns: [
    { reading: 'も', sentence: 'ごはんを　茶わんに　＿＿る。' },
    { reading: 'さか', sentence: 'まつりが　＿＿んに　なる。' },
  ] },
  { kanji: '聖', patterns: [
    { reading: 'せい', sentence: '＿＿火が　ともる。' },
  ] },
  { kanji: '誠', patterns: [
    { reading: 'まこと', sentence: '＿＿を　つくして　はたらく。' },
    { reading: 'せい', sentence: '＿＿実に　こたえる。' },
  ] },
  { kanji: '舌', patterns: [
    { reading: 'した', sentence: '＿＿を　やけどする。' },
  ] },
  { kanji: '宣', patterns: [
    { reading: 'せん', sentence: '開会を　＿＿言する。' },
  ] },
  { kanji: '専', patterns: [
    { reading: 'せん', sentence: '＿＿門の　先生に　教わる。' },
    { reading: 'もっぱ', sentence: '＿＿ら　れんしゅうに　はげむ。' },
  ] },
  { kanji: '泉', patterns: [
    { reading: 'いずみ', sentence: '森の　中の　＿＿で　水を　のむ。' },
    { reading: 'せん', sentence: '温＿＿に　入って　あたたまる。' },
  ] },
  { kanji: '洗', patterns: [
    { reading: 'あら', sentence: '手を　きれいに　＿＿う。' },
    { reading: 'せん', sentence: '＿＿面じょで　顔を　あらう。' },
  ] },
  { kanji: '染', patterns: [
    { reading: 'そ', sentence: '布を　青く　＿＿める。' },
    { reading: 'し', sentence: 'しょうゆが　服に　＿＿みる。' },
  ] },
  { kanji: '銭', patterns: [
    { reading: 'せん', sentence: '金＿＿の　やりとりを　学ぶ。' },
  ] },
  { kanji: '善', patterns: [
    { reading: 'ぜん', sentence: '＿＿は　急げと　いう。' },
    { reading: 'よ', sentence: '行いを　＿＿く　する。' },
  ] },
  { kanji: '奏', patterns: [
    { reading: 'そう', sentence: 'ピアノを　えん＿＿する。' },
  ] },
  { kanji: '窓', patterns: [
    { reading: 'まど', sentence: '＿＿を　あけて　かんきする。' },
  ] },
  { kanji: '創', patterns: [
    { reading: 'そう', sentence: '新しい　作品を　＿＿作する。' },
  ] },
  { kanji: '装', patterns: [
    { reading: 'そう', sentence: 'プレゼントを　ほう＿＿する。' },
  ] },
  { kanji: '層', patterns: [
    { reading: 'そう', sentence: '地＿＿を　かんさつする。' },
  ] },
  { kanji: '操', patterns: [
    { reading: 'そう', sentence: 'きかいを　＿＿作する。' },
    { reading: 'あやつ', sentence: '人形を　＿＿る。' },
  ] },
  { kanji: '蔵', patterns: [
    { reading: 'ぞう', sentence: '冷＿＿こに　しまう。' },
    { reading: 'くら', sentence: '古い　＿＿を　たてなおす。' },
  ] },
  { kanji: '臓', patterns: [
    { reading: 'ぞう', sentence: '心＿＿の　音を　聞く。' },
  ] },
  { kanji: '存', patterns: [
    { reading: 'そん', sentence: '記録が　＿＿在する。' },
  ] },
  { kanji: '尊', patterns: [
    { reading: 'とうと', sentence: '命を　＿＿ぶ。' },
    { reading: 'そん', sentence: '＿＿けい語を　つかう。' },
  ] },
  { kanji: '退', patterns: [
    { reading: 'しりぞ', sentence: '一歩　後ろに　＿＿く。' },
    { reading: 'たい', sentence: '試合を　＿＿場する。' },
  ] },
  { kanji: '宅', patterns: [
    { reading: 'たく', sentence: '帰＿＿の　時こくを　まもる。' },
  ] },
  { kanji: '担', patterns: [
    { reading: 'たん', sentence: 'クラスの　＿＿任の　先生。' },
    { reading: 'かつ', sentence: 'にもつを　かた手で　＿＿ぐ。' },
  ] },
  { kanji: '探', patterns: [
    { reading: 'さが', sentence: 'なくした　かぎを　＿＿す。' },
    { reading: 'たん', sentence: 'ほらあなを　＿＿検する。' },
  ] },
  { kanji: '誕', patterns: [
    { reading: 'たん', sentence: '＿＿生日を　いわう。' },
  ] },
  { kanji: '段', patterns: [
    { reading: 'だん', sentence: '手＿＿を　考えて　すすめる。' },
    { reading: 'だん', sentence: 'かい＿＿を　のぼる。' },
  ] },
  { kanji: '暖', patterns: [
    { reading: 'あたた', sentence: '春の　風が　＿＿かい。' },
    { reading: 'だん', sentence: '＿＿ぼうを　つける。' },
  ] },
  { kanji: '値', patterns: [
    { reading: 'ね', sentence: 'しな物の　＿＿だんを　しらべる。' },
    { reading: 'ち', sentence: '平均＿＿を　もとめる。' },
  ] },
  { kanji: '宙', patterns: [
    { reading: 'ちゅう', sentence: 'う＿＿飛行士に　あこがれる。' },
  ] },
  { kanji: '忠', patterns: [
    { reading: 'ちゅう', sentence: '＿＿実に　やくめを　はたす。' },
  ] },
  { kanji: '著', patterns: [
    { reading: 'ちょ', sentence: '本の　＿＿者を　しらべる。' },
    { reading: 'あらわ', sentence: '物語を　書き＿＿す。' },
  ] },
  { kanji: '庁', patterns: [
    { reading: 'ちょう', sentence: '気象＿＿の　発表を　聞く。' },
  ] },
  { kanji: '頂', patterns: [
    { reading: 'いただ', sentence: '山の　＿＿きに　立つ。' },
    { reading: 'ちょう', sentence: '＿＿点の　数を　かぞえる。' },
  ] },
  { kanji: '腸', patterns: [
    { reading: 'ちょう', sentence: '＿＿の　はたらきを　学ぶ。' },
  ] },
  { kanji: '潮', patterns: [
    { reading: 'しお', sentence: '＿＿が　引いて　いく。' },
    { reading: 'ちょう', sentence: '満＿＿の　時こくを　しらべる。' },
  ] },
  { kanji: '賃', patterns: [
    { reading: 'ちん', sentence: '電車の　運＿＿を　はらう。' },
  ] },
  { kanji: '痛', patterns: [
    { reading: 'いた', sentence: 'おなかが　＿＿い。' },
    { reading: 'つう', sentence: '頭＿＿で　休む。' },
  ] },
  { kanji: '敵', patterns: [
    { reading: 'てき', sentence: '＿＿と　みかたに　分かれる。' },
    { reading: 'かたき', sentence: '＿＿やくを　えんじる。' },
  ] },
  { kanji: '展', patterns: [
    { reading: 'てん', sentence: '絵の　＿＿らん会に　行く。' },
  ] },
  { kanji: '討', patterns: [
    { reading: 'とう', sentence: 'クラスで　＿＿ろんする。' },
  ] },
  { kanji: '党', patterns: [
    { reading: 'とう', sentence: '政＿＿の　考えを　くらべる。' },
  ] },
  { kanji: '糖', patterns: [
    { reading: 'とう', sentence: 'さ＿＿を　スプーンで　はかる。' },
  ] },
  { kanji: '届', patterns: [
    { reading: 'とど', sentence: '手紙が　＿＿く。' },
  ] },
  { kanji: '難', patterns: [
    { reading: 'むずか', sentence: 'この　もんだいは　＿＿しい。' },
    { reading: 'なん', sentence: '＿＿問に　ちょうせんする。' },
  ] },
  { kanji: '乳', patterns: [
    { reading: 'ちち', sentence: '牛の　＿＿を　しぼる。' },
    { reading: 'にゅう', sentence: '牛＿＿を　毎朝　のむ。' },
  ] },
  { kanji: '認', patterns: [
    { reading: 'みと', sentence: 'まちがいを　＿＿める。' },
    { reading: 'にん', sentence: '答えを　かく＿＿する。' },
  ] },
  { kanji: '納', patterns: [
    { reading: 'おさ', sentence: 'お金を　＿＿める。' },
    { reading: 'のう', sentence: '夏の　＿＿りょう大会に　行く。' },
  ] },
  { kanji: '脳', patterns: [
    { reading: 'のう', sentence: '＿＿の　はたらきを　学ぶ。' },
  ] },
  { kanji: '派', patterns: [
    { reading: 'は', sentence: '＿＿手な　ふくを　着る。' },
  ] },
  { kanji: '拝', patterns: [
    { reading: 'おが', sentence: '初日の出を　＿＿む。' },
    { reading: 'はい', sentence: '絵を　＿＿見する。' },
  ] },
  { kanji: '背', patterns: [
    { reading: 'せ', sentence: '＿＿を　のばして　すわる。' },
    { reading: 'はい', sentence: '＿＿後に　気を　くばる。' },
  ] },
  { kanji: '肺', patterns: [
    { reading: 'はい', sentence: '＿＿で　いきを　する。' },
  ] },
  { kanji: '俳', patterns: [
    { reading: 'はい', sentence: '＿＿句を　作って　みる。' },
  ] },
  { kanji: '班', patterns: [
    { reading: 'はん', sentence: '＿＿ごとに　分かれて　調べる。' },
  ] },
  { kanji: '晩', patterns: [
    { reading: 'ばん', sentence: '今＿＿は　早く　ねる。' },
  ] },
  { kanji: '否', patterns: [
    { reading: 'ひ', sentence: '賛成か　＿＿かを　きめる。' },
    { reading: 'いな', sentence: '＿＿と　こたえる。' },
  ] },
  { kanji: '批', patterns: [
    { reading: 'ひ', sentence: '作品を　＿＿評する。' },
  ] },
  { kanji: '秘', patterns: [
    { reading: 'ひ', sentence: '＿＿みつを　まもる。' },
  ] },
  { kanji: '俵', patterns: [
    { reading: 'たわら', sentence: '＿＿に　米を　つめる。' },
  ] },
  { kanji: '腹', patterns: [
    { reading: 'はら', sentence: '＿＿が　へって　たまらない。' },
    { reading: 'ふく', sentence: '＿＿つうで　ねこむ。' },
  ] },
  { kanji: '奮', patterns: [
    { reading: 'ふる', sentence: '勇気を　＿＿って　手を　あげる。' },
    { reading: 'ふん', sentence: '＿＿起して　れんしゅうする。' },
  ] },
  { kanji: '並', patterns: [
    { reading: 'なら', sentence: '一列に　＿＿ぶ。' },
    { reading: 'へい', sentence: '＿＿行な　線を　引く。' },
  ] },
  { kanji: '陛', patterns: [
    { reading: 'へい', sentence: '天のう＿＿下の　お話を　聞く。' },
  ] },
  { kanji: '閉', patterns: [
    { reading: 'と', sentence: 'まどを　＿＿じる。' },
    { reading: 'へい', sentence: '＿＿会の　あいさつを　する。' },
  ] },
  { kanji: '片', patterns: [
    { reading: 'かた', sentence: '＿＿手で　ボールを　もつ。' },
  ] },
  { kanji: '補', patterns: [
    { reading: 'おぎな', sentence: '足りない　ぶんを　＿＿う。' },
    { reading: 'ほ', sentence: 'こう＿＿に　えらばれる。' },
  ] },
  { kanji: '暮', patterns: [
    { reading: 'く', sentence: '日が　＿＿れて　くらく　なる。' },
    { reading: 'ぼ', sentence: 'お世話に　なった　人に　おせい＿＿を　おくる。' },
  ] },
  { kanji: '宝', patterns: [
    { reading: 'たから', sentence: '＿＿ものを　見つける。' },
    { reading: 'ほう', sentence: '国＿＿の　お寺を　見学する。' },
  ] },
  { kanji: '訪', patterns: [
    { reading: 'たず', sentence: '友だちの　家を　＿＿ねる。' },
    { reading: 'ほう', sentence: '＿＿問して　話を　聞く。' },
  ] },
  { kanji: '亡', patterns: [
    { reading: 'な', sentence: '＿＿くなった　人を　しのぶ。' },
  ] },
  { kanji: '忘', patterns: [
    { reading: 'わす', sentence: '宿題を　＿＿れない。' },
  ] },
  { kanji: '棒', patterns: [
    { reading: 'ぼう', sentence: '鉄＿＿に　ぶらさがる。' },
  ] },
  { kanji: '枚', patterns: [
    { reading: 'まい', sentence: '紙を　三＿＿　くばる。' },
  ] },
  { kanji: '幕', patterns: [
    { reading: 'まく', sentence: 'げきの　＿＿が　あがる。' },
  ] },
  { kanji: '密', patterns: [
    { reading: 'みつ', sentence: '人口＿＿度を　計算する。' },
  ] },
  { kanji: '盟', patterns: [
    { reading: 'めい', sentence: '国さい連＿＿の　はたらきを　学ぶ。' },
  ] },
  { kanji: '模', patterns: [
    { reading: 'も', sentence: '＿＿型を　組み立てる。' },
  ] },
  { kanji: '訳', patterns: [
    { reading: 'やく', sentence: '英語を　日本語に　＿＿す。' },
    { reading: 'わけ', sentence: 'おくれた　＿＿を　話す。' },
  ] },
  { kanji: '郵', patterns: [
    { reading: 'ゆう', sentence: '＿＿便きょくへ　行く。' },
  ] },
  { kanji: '優', patterns: [
    { reading: 'やさ', sentence: '＿＿しく　声を　かける。' },
    { reading: 'ゆう', sentence: '大会で　＿＿勝する。' },
  ] },
  { kanji: '預', patterns: [
    { reading: 'あず', sentence: 'にもつを　＿＿ける。' },
    { reading: 'よ', sentence: 'お金を　＿＿金する。' },
  ] },
  { kanji: '幼', patterns: [
    { reading: 'おさな', sentence: '＿＿い　ころの　写真を　見る。' },
    { reading: 'よう', sentence: '＿＿ちえんに　かよう　いもうと。' },
  ] },
  { kanji: '欲', patterns: [
    { reading: 'ほ', sentence: '新しい　本が　＿＿しい。' },
    { reading: 'よく', sentence: 'しょく＿＿が　ある。' },
  ] },
  { kanji: '翌', patterns: [
    { reading: 'よく', sentence: '＿＿日の　予定を　たしかめる。' },
  ] },
  { kanji: '乱', patterns: [
    { reading: 'みだ', sentence: 'つくえの　上が　＿＿れる。' },
    { reading: 'らん', sentence: 'じこで　道路が　こん＿＿する。' },
  ] },
  { kanji: '卵', patterns: [
    { reading: 'たまご', sentence: 'にわとりの　＿＿を　わる。' },
  ] },
  { kanji: '覧', patterns: [
    { reading: 'らん', sentence: '一＿＿表に　まとめる。' },
  ] },
  { kanji: '裏', patterns: [
    { reading: 'うら', sentence: '紙の　＿＿に　名まえを　書く。' },
  ] },
  { kanji: '律', patterns: [
    { reading: 'りつ', sentence: '法＿＿の　しくみを　学ぶ。' },
  ] },
  { kanji: '臨', patterns: [
    { reading: 'のぞ', sentence: '本番に　＿＿む。' },
    { reading: 'りん', sentence: '＿＿時に　休みに　なる。' },
  ] },
  { kanji: '朗', patterns: [
    { reading: 'ろう', sentence: '詩を　＿＿読する。' },
  ] },
  { kanji: '論', patterns: [
    { reading: 'ろん', sentence: 'けっ＿＿を　まとめる。' },
  ] },
];

// にて いる 字の グループ（まちがいの せんたくしに つかう）
const KANJI_CONFUSABLE_GROUPS_G6 = [
  ['異', '遺'],
  ['拝', '拡'],
  ['陛', '階'],
  ['暮', '幕', '墓'],
  ['誤', '語'],
  ['劇', '激'],
  ['権', '模'],
  ['縦', '縮'],
  ['蔵', '臓'],
  ['腸', '陽'],
  ['派', '波'],
  ['肺', '胸'],
  ['訪', '討'],
  ['優', '便'],
  ['退', '進'],
];
