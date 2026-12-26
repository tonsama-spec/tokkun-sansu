// 小学3年生でならう漢字（200字）。1字につき読み（音読み・訓読み）を2パターン以上もたせてある
// （読みが実質1つしかない字は1パターンのみ）。でた問題は毎回patternsからランダムで1つえらぶ。
// sentence内の「＿＿」が穴あき部分（readingがその読み）。
// 文章は漢字の読みの練習なので、穴あき以外はひらがな／カタカナだが、
// 1・2年生でならう字が出てくる単語は、この文中での読みにあわせて漢字で表示する
// （その字の他の読みで登録されていても、すでに習った字なので漢字表示にする。3年生どうしの字はまぎらわしさを避けるためひらがなのまま）。
const KANJI_DATA_G3 = [
  { kanji: '悪', patterns: [
    { reading: 'わる', sentence: '＿＿い　天気です。' },
    { reading: 'あく', sentence: '＿＿人が　つかまりました。' },
  ] },
  { kanji: '安', patterns: [
    { reading: 'やす', sentence: 'この　シャツは　＿＿いです。' },
    { reading: 'あん', sentence: '＿＿しんして　ねむれます。' },
  ] },
  { kanji: '暗', patterns: [
    { reading: 'くら', sentence: '＿＿い　夜みちです。' },
    { reading: 'あん', sentence: '九九を　＿＿記します。' },
  ] },
  { kanji: '医', patterns: [
    { reading: 'い', sentence: '＿＿しゃに　みてもらいます。' },
  ] },
  { kanji: '委', patterns: [
    { reading: 'い', sentence: 'クラスの　＿＿いんに　なりました。' },
  ] },
  { kanji: '意', patterns: [
    { reading: 'い', sentence: '言ばの　＿＿みを　しらべます。' },
  ] },
  { kanji: '育', patterns: [
    { reading: 'いく', sentence: 'たい＿＿の　じかんです。' },
    { reading: 'そだ', sentence: '花を　＿＿てます。' },
  ] },
  { kanji: '員', patterns: [
    { reading: 'いん', sentence: '店＿＿さんに　たずねます。' },
  ] },
  { kanji: '院', patterns: [
    { reading: 'いん', sentence: 'びょう＿＿へ　いきます。' },
  ] },
  { kanji: '飲', patterns: [
    { reading: 'の', sentence: 'ジュースを　＿＿みます。' },
  ] },
  { kanji: '運', patterns: [
    { reading: 'うん', sentence: '＿＿どうかいが　あります。' },
    { reading: 'はこ', sentence: 'にもつを　＿＿びます。' },
  ] },
  { kanji: '泳', patterns: [
    { reading: 'およ', sentence: 'プールで　＿＿ぎます。' },
    { reading: 'えい', sentence: '水＿＿の　れんしゅうを　します。' },
  ] },
  { kanji: '駅', patterns: [
    { reading: 'えき', sentence: '＿＿で　電しゃに　のります。' },
  ] },
  { kanji: '央', patterns: [
    { reading: 'おう', sentence: 'ちゅう＿＿に　たちます。' },
  ] },
  { kanji: '横', patterns: [
    { reading: 'よこ', sentence: '＿＿に　ならびます。' },
    { reading: 'おう', sentence: '＿＿だんほどうを　わたります。' },
  ] },
  { kanji: '屋', patterns: [
    { reading: 'や', sentence: 'パン＿＿で　パンを　かいます。' },
    { reading: 'おく', sentence: 'ビルの　＿＿じょうに　のぼります。' },
  ] },
  { kanji: '温', patterns: [
    { reading: 'あたた', sentence: '＿＿かい　お茶です。' },
    { reading: 'おん', sentence: '＿＿どを　はかります。' },
  ] },
  { kanji: '化', patterns: [
    { reading: 'か', sentence: '＿＿せきを　みつけました。' },
    { reading: 'ば', sentence: 'よるに　お＿＿けが　でます。' },
  ] },
  { kanji: '荷', patterns: [
    { reading: 'に', sentence: 'おもい　＿＿もつを　もちます。' },
  ] },
  { kanji: '界', patterns: [
    { reading: 'かい', sentence: 'せ＿＿じゅうを　りょこうします。' },
  ] },
  { kanji: '開', patterns: [
    { reading: 'あ', sentence: 'まどを　＿＿けます。' },
    { reading: 'かい', sentence: 'おみせが　＿＿てんします。' },
  ] },
  { kanji: '階', patterns: [
    { reading: 'かい', sentence: '２＿＿に　あがります。' },
  ] },
  { kanji: '寒', patterns: [
    { reading: 'さむ', sentence: '＿＿い　ふゆです。' },
  ] },
  { kanji: '感', patterns: [
    { reading: 'かん', sentence: 'とても　＿＿どうしました。' },
  ] },
  { kanji: '漢', patterns: [
    { reading: 'かん', sentence: '＿＿字の　れんしゅうを　します。' },
  ] },
  { kanji: '館', patterns: [
    { reading: 'かん', sentence: 'びじゅつ＿＿で　えを　みます。' },
  ] },
  { kanji: '岸', patterns: [
    { reading: 'きし', sentence: '川の　＿＿を　あるきます。' },
    { reading: 'がん', sentence: '海＿＿で　あそびます。' },
  ] },
  { kanji: '起', patterns: [
    { reading: 'お', sentence: '朝、はやく　＿＿きます。' },
    { reading: 'き', sentence: '＿＿りつして　あいさつします。' },
  ] },
  { kanji: '期', patterns: [
    { reading: 'き', sentence: '一学＿＿の　せいせきです。' },
  ] },
  { kanji: '客', patterns: [
    { reading: 'きゃく', sentence: 'お＿＿さんが　きます。' },
  ] },
  { kanji: '究', patterns: [
    { reading: 'きゅう', sentence: 'けん＿＿を　します。' },
  ] },
  { kanji: '急', patterns: [
    { reading: 'いそ', sentence: '＿＿いで　学校へ　いきます。' },
    { reading: 'きゅう', sentence: '＿＿行電しゃに　のります。' },
  ] },
  { kanji: '級', patterns: [
    { reading: 'きゅう', sentence: '同＿＿生と　あそびます。' },
  ] },
  { kanji: '宮', patterns: [
    { reading: 'みや', sentence: '＿＿まいりに　いきます。' },
    { reading: 'きゅう', sentence: 'おしろのような　＿＿でんに　すんでいます。' },
  ] },
  { kanji: '球', patterns: [
    { reading: 'きゅう', sentence: 'や＿＿を　します。' },
    { reading: 'たま', sentence: 'まるい　＿＿を　なげます。' },
  ] },
  { kanji: '去', patterns: [
    { reading: 'きょ', sentence: '＿＿ねんより　せが　高くなりました。' },
    { reading: 'さ', sentence: 'とりが　とんで　＿＿っていきました。' },
  ] },
  { kanji: '橋', patterns: [
    { reading: 'はし', sentence: '＿＿を　わたります。' },
  ] },
  { kanji: '業', patterns: [
    { reading: 'ぎょう', sentence: 'じゅ＿＿が　はじまります。' },
  ] },
  { kanji: '曲', patterns: [
    { reading: 'きょく', sentence: 'すきな　＿＿を　ききます。' },
    { reading: 'ま', sentence: 'みちが　＿＿がっています。' },
  ] },
  { kanji: '局', patterns: [
    { reading: 'きょく', sentence: 'ゆうびん＿＿へ　いきます。' },
  ] },
  { kanji: '銀', patterns: [
    { reading: 'ぎん', sentence: '＿＿行に　いきます。' },
  ] },
  { kanji: '区', patterns: [
    { reading: 'く', sentence: 'この　＿＿に　すんでいます。' },
  ] },
  { kanji: '苦', patterns: [
    { reading: 'にが', sentence: 'この　くすりは　＿＿いです。' },
    { reading: 'く', sentence: 'おかあさんは　＿＿ろうしています。' },
  ] },
  { kanji: '具', patterns: [
    { reading: 'ぐ', sentence: '道＿＿を　つかいます。' },
  ] },
  { kanji: '君', patterns: [
    { reading: 'きみ', sentence: '＿＿の　なまえは　なんですか。' },
    { reading: 'くん', sentence: 'たなか＿＿と　あそびます。' },
  ] },
  { kanji: '係', patterns: [
    { reading: 'かかり', sentence: '＿＿の　人に　聞きます。' },
    { reading: 'けい', sentence: 'ともだちとの　かん＿＿を　たいせつにします。' },
  ] },
  { kanji: '軽', patterns: [
    { reading: 'かる', sentence: '＿＿い　かばんです。' },
  ] },
  { kanji: '血', patterns: [
    { reading: 'ち', sentence: 'ゆびから　＿＿が　でました。' },
    { reading: 'けつ', sentence: '＿＿えきけんさを　します。' },
  ] },
  { kanji: '決', patterns: [
    { reading: 'き', sentence: 'じゅん番を　＿＿めます。' },
    { reading: 'けっ', sentence: '＿＿ていを　みんなで　します。' },
  ] },
  { kanji: '研', patterns: [
    { reading: 'けん', sentence: '＿＿きゅうを　します。' },
  ] },
  { kanji: '県', patterns: [
    { reading: 'けん', sentence: 'この　＿＿に　すんでいます。' },
  ] },
  { kanji: '庫', patterns: [
    { reading: 'こ', sentence: 'しゃ＿＿に　車を　とめます。' },
  ] },
  { kanji: '湖', patterns: [
    { reading: 'みずうみ', sentence: '大きな　＿＿で　つりを　します。' },
  ] },
  { kanji: '向', patterns: [
    { reading: 'む', sentence: '前を　＿＿いて　あるきます。' },
    { reading: 'こう', sentence: 'ただしい　方＿＿に　すすみます。' },
  ] },
  { kanji: '幸', patterns: [
    { reading: 'しあわ', sentence: 'とても　＿＿せです。' },
    { reading: 'こう', sentence: 'みんなが　＿＿ふくに　くらします。' },
  ] },
  { kanji: '港', patterns: [
    { reading: 'みなと', sentence: '船が　＿＿に　つきます。' },
    { reading: 'こう', sentence: 'ひこうきに　のるため　空＿＿に　いきます。' },
  ] },
  { kanji: '号', patterns: [
    { reading: 'ごう', sentence: '番＿＿を　かきます。' },
  ] },
  { kanji: '根', patterns: [
    { reading: 'ね', sentence: '木の　＿＿が　のびます。' },
    { reading: 'こん', sentence: 'はたけで　大＿＿を　そだてます。' },
  ] },
  { kanji: '祭', patterns: [
    { reading: 'まつ', sentence: '夏＿＿りに　いきます。' },
    { reading: 'さい', sentence: 'ぶんか＿＿で　げきを　します。' },
  ] },
  { kanji: '皿', patterns: [
    { reading: 'さら', sentence: '＿＿に　りんごを　のせます。' },
  ] },
  { kanji: '仕', patterns: [
    { reading: 'し', sentence: '＿＿ごとを　します。' },
  ] },
  { kanji: '死', patterns: [
    { reading: 'し', sentence: '虫が　＿＿んでいました。' },
  ] },
  { kanji: '使', patterns: [
    { reading: 'つか', sentence: 'はさみを　＿＿います。' },
    { reading: 'し', sentence: 'はさみを　＿＿ようします。' },
  ] },
  { kanji: '始', patterns: [
    { reading: 'はじ', sentence: 'じゅぎょうが　＿＿まります。' },
    { reading: 'し', sentence: 'うんどうかいが　かい＿＿します。' },
  ] },
  { kanji: '指', patterns: [
    { reading: 'ゆび', sentence: '＿＿で　さします。' },
    { reading: 'し', sentence: '先生に　＿＿めいされました。' },
  ] },
  { kanji: '歯', patterns: [
    { reading: 'は', sentence: '＿＿を　みがきます。' },
    { reading: 'し', sentence: '＿＿かけんしんが　あります。' },
  ] },
  { kanji: '詩', patterns: [
    { reading: 'し', sentence: '＿＿を　よみます。' },
  ] },
  { kanji: '次', patterns: [
    { reading: 'つぎ', sentence: '＿＿の　えきで　おります。' },
    { reading: 'じ', sentence: '＿＿回も　がんばります。' },
  ] },
  { kanji: '事', patterns: [
    { reading: 'こと', sentence: '大切な　＿＿を　はなします。' },
    { reading: 'じ', sentence: 'ニュースで　＿＿けんを　しりました。' },
  ] },
  { kanji: '持', patterns: [
    { reading: 'も', sentence: 'かさを　＿＿ちます。' },
    { reading: 'じ', sentence: 'おべんとうを　＿＿さんします。' },
  ] },
  { kanji: '式', patterns: [
    { reading: 'しき', sentence: '入学＿＿が　あります。' },
  ] },
  { kanji: '実', patterns: [
    { reading: 'み', sentence: '木の　＿＿が　なります。' },
    { reading: 'じつ', sentence: '＿＿は　ひみつが　あります。' },
  ] },
  { kanji: '写', patterns: [
    { reading: 'うつ', sentence: 'しゃしんを　＿＿します。' },
    { reading: 'しゃ', sentence: '＿＿しんを　とります。' },
  ] },
  { kanji: '者', patterns: [
    { reading: 'もの', sentence: 'わるい　＿＿が　でてきます。' },
    { reading: 'しゃ', sentence: 'い＿＿さんに　みてもらいます。' },
  ] },
  { kanji: '主', patterns: [
    { reading: 'おも', sentence: '＿＿な　りゆうを　はなします。' },
    { reading: 'しゅ', sentence: 'ごはんは　日本の　＿＿食です。' },
  ] },
  { kanji: '守', patterns: [
    { reading: 'まも', sentence: 'やくそくを　＿＿ります。' },
  ] },
  { kanji: '取', patterns: [
    { reading: 'と', sentence: 'ボールを　＿＿ります。' },
  ] },
  { kanji: '酒', patterns: [
    { reading: 'さけ', sentence: 'お父さんが　お＿＿を　のみます。' },
    { reading: 'しゅ', sentence: '日本＿＿を　つくる　こうじょうです。' },
  ] },
  { kanji: '受', patterns: [
    { reading: 'う', sentence: 'テストを　＿＿けます。' },
    { reading: 'じゅ', sentence: '中学校の　＿＿けんを　します。' },
  ] },
  { kanji: '州', patterns: [
    { reading: 'しゅう', sentence: '九＿＿に　いきます。' },
  ] },
  { kanji: '拾', patterns: [
    { reading: 'ひろ', sentence: 'ゴミを　＿＿います。' },
  ] },
  { kanji: '終', patterns: [
    { reading: 'お', sentence: 'じゅぎょうが　＿＿わります。' },
    { reading: 'しゅう', sentence: '＿＿ぎょうしきが　あります。' },
  ] },
  { kanji: '習', patterns: [
    { reading: 'なら', sentence: 'かん字を　＿＿います。' },
    { reading: 'しゅう', sentence: '＿＿字の　じゅぎょうが　あります。' },
  ] },
  { kanji: '集', patterns: [
    { reading: 'あつ', sentence: 'みんなで　＿＿まります。' },
    { reading: 'しゅう', sentence: '＿＿ごう　じかんを　まもります。' },
  ] },
  { kanji: '住', patterns: [
    { reading: 'す', sentence: 'この　町に　＿＿んでいます。' },
    { reading: 'じゅう', sentence: '＿＿しょを　かみに　かきます。' },
  ] },
  { kanji: '重', patterns: [
    { reading: 'おも', sentence: 'この　にもつは　＿＿いです。' },
    { reading: 'じゅう', sentence: '体＿＿を　はかります。' },
  ] },
  { kanji: '宿', patterns: [
    { reading: 'しゅく', sentence: '＿＿だいを　します。' },
    { reading: 'やど', sentence: 'りょこうで　＿＿に　とまります。' },
  ] },
  { kanji: '所', patterns: [
    { reading: 'しょ', sentence: 'すきな　場＿＿が　あります。' },
    { reading: 'ところ', sentence: 'ここは　しずかな　＿＿です。' },
  ] },
  { kanji: '暑', patterns: [
    { reading: 'あつ', sentence: '夏は　とても　＿＿いです。' },
  ] },
  { kanji: '助', patterns: [
    { reading: 'たす', sentence: '友だちを　＿＿けます。' },
    { reading: 'じょ', sentence: 'けいさつが　きゅう＿＿しました。' },
  ] },
  { kanji: '昭', patterns: [
    { reading: 'しょう', sentence: '＿＿わの　じだいです。' },
  ] },
  { kanji: '消', patterns: [
    { reading: 'き', sentence: '火が　＿＿えました。' },
    { reading: 'しょう', sentence: '＿＿かきを　つかいます。' },
  ] },
  { kanji: '商', patterns: [
    { reading: 'しょう', sentence: '＿＿店がいで　かいものします。' },
  ] },
  { kanji: '章', patterns: [
    { reading: 'しょう', sentence: '文＿＿を　かきます。' },
  ] },
  { kanji: '勝', patterns: [
    { reading: 'か', sentence: 'しあいに　＿＿ちます。' },
    { reading: 'しょう', sentence: '＿＿ぶに　まけませんでした。' },
  ] },
  { kanji: '乗', patterns: [
    { reading: 'の', sentence: '電しゃに　＿＿ります。' },
    { reading: 'じょう', sentence: '＿＿車けんを　かいます。' },
  ] },
  { kanji: '植', patterns: [
    { reading: 'う', sentence: '木を　＿＿えます。' },
    { reading: 'しょく', sentence: '＿＿ぶつを　かんさつします。' },
  ] },
  { kanji: '申', patterns: [
    { reading: 'もう', sentence: '自ぶんの　なまえを　＿＿します。' },
  ] },
  { kanji: '身', patterns: [
    { reading: 'み', sentence: '＿＿の　まわりを　せいりします。' },
    { reading: 'しん', sentence: '自＿＿で　やってみます。' },
  ] },
  { kanji: '神', patterns: [
    { reading: 'かみ', sentence: 'じん社の　＿＿さまに　おまいりします。' },
    { reading: 'じん', sentence: '＿＿社に　おまいりします。' },
  ] },
  { kanji: '真', patterns: [
    { reading: 'ま', sentence: '＿＿っかな　りんごです。' },
    { reading: 'しん', sentence: 'しゃ＿＿を　とります。' },
  ] },
  { kanji: '深', patterns: [
    { reading: 'ふか', sentence: '＿＿い　海です。' },
    { reading: 'しん', sentence: '＿＿やに　めを　さましました。' },
  ] },
  { kanji: '進', patterns: [
    { reading: 'すす', sentence: '前に　＿＿みます。' },
    { reading: 'しん', sentence: '＿＿きゅうして　４年生に　なりました。' },
  ] },
  { kanji: '世', patterns: [
    { reading: 'せ', sentence: '＿＿かいじゅうを　まわります。' },
    { reading: 'よ', sentence: '＿＿の中が　へんかします。' },
  ] },
  { kanji: '整', patterns: [
    { reading: 'ととの', sentence: 'つくえを　＿＿えます。' },
    { reading: 'せい', sentence: 'つくえの上を　＿＿理します。' },
  ] },
  { kanji: '昔', patterns: [
    { reading: 'むかし', sentence: '＿＿、大きな　木が　ありました。' },
  ] },
  { kanji: '全', patterns: [
    { reading: 'すべ', sentence: '＿＿て　食べました。' },
    { reading: 'ぜん', sentence: 'おかしを　＿＿ぶ　たべました。' },
  ] },
  { kanji: '相', patterns: [
    { reading: 'そう', sentence: '＿＿だんに　のってもらいます。' },
    { reading: 'あい', sentence: 'しあいの　＿＿手と　あくしゅします。' },
  ] },
  { kanji: '送', patterns: [
    { reading: 'おく', sentence: '手紙を　＿＿ります。' },
    { reading: 'そう', sentence: 'きゅうしょくの　じかんに　ほう＿＿が　ながれます。' },
  ] },
  { kanji: '想', patterns: [
    { reading: 'そう', sentence: 'よ＿＿を　します。' },
  ] },
  { kanji: '息', patterns: [
    { reading: 'いき', sentence: '大きく　＿＿を　します。' },
    { reading: 'そく', sentence: 'すこし　休＿＿します。' },
  ] },
  { kanji: '速', patterns: [
    { reading: 'はや', sentence: '＿＿く　はしります。' },
    { reading: 'そく', sentence: '車の　＿＿どを　はかります。' },
  ] },
  { kanji: '族', patterns: [
    { reading: 'ぞく', sentence: '家＿＿で　でかけます。' },
  ] },
  { kanji: '他', patterns: [
    { reading: 'ほか', sentence: '＿＿の　人に　きいてみます。' },
    { reading: 'た', sentence: '＿＿人の　きもちを　かんがえます。' },
  ] },
  { kanji: '打', patterns: [
    { reading: 'う', sentence: 'ボールを　＿＿ちます。' },
    { reading: 'だ', sentence: 'つぎの　＿＿しゃが　バッターボックスに　はいります。' },
  ] },
  { kanji: '対', patterns: [
    { reading: 'たい', sentence: 'はん＿＿の　いけんです。' },
  ] },
  { kanji: '待', patterns: [
    { reading: 'ま', sentence: 'バスを　＿＿ちます。' },
    { reading: 'たい', sentence: 'き＿＿しています。' },
  ] },
  { kanji: '代', patterns: [
    { reading: 'か', sentence: '交たいで　＿＿わります。' },
    { reading: 'だい', sentence: 'むかしの　時＿＿の　おはなしです。' },
  ] },
  { kanji: '第', patterns: [
    { reading: 'だい', sentence: '＿＿一に　なりました。' },
  ] },
  { kanji: '題', patterns: [
    { reading: 'だい', sentence: 'もん＿＿を　ときます。' },
  ] },
  { kanji: '炭', patterns: [
    { reading: 'すみ', sentence: '＿＿で　やきます。' },
    { reading: 'たん', sentence: '＿＿さんジュースが　すきです。' },
  ] },
  { kanji: '短', patterns: [
    { reading: 'みじか', sentence: '＿＿い　えんぴつです。' },
    { reading: 'たん', sentence: 'じぶんの　＿＿しょを　なおします。' },
  ] },
  { kanji: '談', patterns: [
    { reading: 'だん', sentence: 'そう＿＿に　のってもらいます。' },
  ] },
  { kanji: '着', patterns: [
    { reading: 'き', sentence: 'ふくを　＿＿ます。' },
    { reading: 'ちゃく', sentence: 'でんしゃが　えきに　とう＿＿します。' },
  ] },
  { kanji: '注', patterns: [
    { reading: 'そそ', sentence: '水を　＿＿ぎます。' },
    { reading: 'ちゅう', sentence: '＿＿いして　あるきます。' },
  ] },
  { kanji: '柱', patterns: [
    { reading: 'はしら', sentence: '家の　＿＿を　たてます。' },
    { reading: 'ちゅう', sentence: '電＿＿に　ことりが　とまっています。' },
  ] },
  { kanji: '丁', patterns: [
    { reading: 'ちょう', sentence: 'いっ＿＿めに　すんでいます。' },
  ] },
  { kanji: '帳', patterns: [
    { reading: 'ちょう', sentence: '手＿＿に　かきます。' },
  ] },
  { kanji: '調', patterns: [
    { reading: 'しら', sentence: '図かんで　＿＿べます。' },
    { reading: 'ちょう', sentence: 'からだの　＿＿しが　いいです。' },
  ] },
  { kanji: '追', patterns: [
    { reading: 'お', sentence: '犬を　＿＿いかけます。' },
    { reading: 'つい', sentence: 'もんだいを　＿＿かします。' },
  ] },
  { kanji: '定', patterns: [
    { reading: 'さだ', sentence: 'じかんを　＿＿めます。' },
    { reading: 'てい', sentence: 'あしたの　よ＿＿を　かくにんします。' },
  ] },
  { kanji: '庭', patterns: [
    { reading: 'にわ', sentence: '＿＿で　あそびます。' },
    { reading: 'てい', sentence: '家＿＿で　りょうりを　てつだいます。' },
  ] },
  { kanji: '笛', patterns: [
    { reading: 'ふえ', sentence: '＿＿を　ふきます。' },
  ] },
  { kanji: '鉄', patterns: [
    { reading: 'てつ', sentence: '＿＿道が　とおります。' },
  ] },
  { kanji: '転', patterns: [
    { reading: 'ころ', sentence: 'ボールが　＿＿がります。' },
    { reading: 'てん', sentence: '父が　車を　うん＿＿します。' },
  ] },
  { kanji: '都', patterns: [
    { reading: 'と', sentence: '＿＿かいに　いきます。' },
    { reading: 'みやこ', sentence: 'むかしの　＿＿の　おはなしです。' },
  ] },
  { kanji: '度', patterns: [
    { reading: 'ど', sentence: 'もう　一＿＿　やってみます。' },
    { reading: 'たび', sentence: 'あう　＿＿に　うれしくなります。' },
  ] },
  { kanji: '投', patterns: [
    { reading: 'な', sentence: 'ボールを　＿＿げます。' },
    { reading: 'とう', sentence: '＿＿しゅが　ボールを　なげます。' },
  ] },
  { kanji: '豆', patterns: [
    { reading: 'まめ', sentence: '＿＿を　たべます。' },
    { reading: 'ず', sentence: '大＿＿から　とうふを　つくります。' },
  ] },
  { kanji: '島', patterns: [
    { reading: 'しま', sentence: '＿＿へ　いきます。' },
    { reading: 'とう', sentence: '半＿＿を　ちずで　さがします。' },
  ] },
  { kanji: '湯', patterns: [
    { reading: 'ゆ', sentence: 'あたたかい　＿＿に　はいります。' },
    { reading: 'とう', sentence: 'せん＿＿に　いきます。' },
  ] },
  { kanji: '登', patterns: [
    { reading: 'のぼ', sentence: '山に　＿＿ります。' },
    { reading: 'とう', sentence: 'あさ　＿＿こうします。' },
  ] },
  { kanji: '等', patterns: [
    { reading: 'など', sentence: 'りんご＿＿を　たべます。' },
    { reading: 'どう', sentence: 'みんな　びょう＿＿に　あつかわれます。' },
  ] },
  { kanji: '動', patterns: [
    { reading: 'うご', sentence: 'きかいが　＿＿きます。' },
    { reading: 'どう', sentence: '朝、うん＿＿を　します。' },
  ] },
  { kanji: '童', patterns: [
    { reading: 'どう', sentence: '＿＿話を　よみます。' },
  ] },
  { kanji: '農', patterns: [
    { reading: 'のう', sentence: '＿＿家で　はたらきます。' },
  ] },
  { kanji: '波', patterns: [
    { reading: 'なみ', sentence: 'うみの　＿＿が　高いです。' },
  ] },
  { kanji: '配', patterns: [
    { reading: 'くば', sentence: 'プリントを　＿＿ります。' },
    { reading: 'はい', sentence: '新聞を　＿＿たつします。' },
  ] },
  { kanji: '倍', patterns: [
    { reading: 'ばい', sentence: '二＿＿に　なりました。' },
  ] },
  { kanji: '箱', patterns: [
    { reading: 'はこ', sentence: '＿＿の　中に　いれます。' },
  ] },
  { kanji: '畑', patterns: [
    { reading: 'はたけ', sentence: '＿＿で　やさいを　つくります。' },
  ] },
  { kanji: '発', patterns: [
    { reading: 'はつ', sentence: 'えい語の　＿＿音を　れんしゅうします。' },
  ] },
  { kanji: '反', patterns: [
    { reading: 'はん', sentence: '＿＿たいの　いけんです。' },
  ] },
  { kanji: '坂', patterns: [
    { reading: 'さか', sentence: '＿＿を　のぼります。' },
  ] },
  { kanji: '板', patterns: [
    { reading: 'いた', sentence: '＿＿に　字を　かきます。' },
    { reading: 'ばん', sentence: '黒＿＿に　字を　かきます。' },
  ] },
  { kanji: '皮', patterns: [
    { reading: 'かわ', sentence: 'バナナの　＿＿を　むきます。' },
  ] },
  { kanji: '悲', patterns: [
    { reading: 'かな', sentence: 'とても　＿＿しいです。' },
    { reading: 'ひ', sentence: 'おおきな　＿＿鳴が　きこえました。' },
  ] },
  { kanji: '美', patterns: [
    { reading: 'うつく', sentence: '＿＿しい　花です。' },
    { reading: 'び', sentence: '＿＿じゅつの　じゅぎょうが　すきです。' },
  ] },
  { kanji: '鼻', patterns: [
    { reading: 'はな', sentence: 'ぞうの　＿＿は　ながいです。' },
    { reading: 'び', sentence: '耳＿＿かに　いきます。' },
  ] },
  { kanji: '筆', patterns: [
    { reading: 'ふで', sentence: '＿＿で　字を　かきます。' },
    { reading: 'ぴつ', sentence: 'えん＿＿で　字を　かきます。' },
  ] },
  { kanji: '氷', patterns: [
    { reading: 'こおり', sentence: '＿＿が　とけます。' },
    { reading: 'ひょう', sentence: 'うみに　＿＿ざんが　うかんでいます。' },
  ] },
  { kanji: '表', patterns: [
    { reading: 'ひょう', sentence: 'けっかを　＿＿に　まとめます。' },
    { reading: 'おもて', sentence: 'かみの　＿＿に　なまえを　かきます。' },
  ] },
  { kanji: '秒', patterns: [
    { reading: 'びょう', sentence: '一＿＿も　むだに　しません。' },
  ] },
  { kanji: '病', patterns: [
    { reading: 'びょう', sentence: '＿＿きに　なりました。' },
  ] },
  { kanji: '品', patterns: [
    { reading: 'しな', sentence: '＿＿ものを　えらびます。' },
    { reading: 'ひん', sentence: '作＿＿を　はっぴょうします。' },
  ] },
  { kanji: '負', patterns: [
    { reading: 'ま', sentence: 'しあいに　＿＿けました。' },
    { reading: 'ぶ', sentence: 'しょう＿＿が　つきました。' },
  ] },
  { kanji: '部', patterns: [
    { reading: 'へ', sentence: '＿＿やで　やすみます。' },
    { reading: 'ぶ', sentence: '＿＿ぶんを　せつめいします。' },
  ] },
  { kanji: '服', patterns: [
    { reading: 'ふく', sentence: '新しい　＿＿を　きます。' },
  ] },
  { kanji: '福', patterns: [
    { reading: 'ふく', sentence: '＿＿わらいを　します。' },
  ] },
  { kanji: '物', patterns: [
    { reading: 'もの', sentence: '食べ＿＿を　かいます。' },
    { reading: 'ぶつ', sentence: 'どう＿＿えんに　いきます。' },
  ] },
  { kanji: '平', patterns: [
    { reading: 'たい', sentence: '＿＿らな　みちです。' },
    { reading: 'へい', sentence: 'せかいの　＿＿わを　ねがいます。' },
  ] },
  { kanji: '返', patterns: [
    { reading: 'かえ', sentence: '本を　＿＿します。' },
    { reading: 'へん', sentence: 'げんきに　＿＿じを　します。' },
  ] },
  { kanji: '勉', patterns: [
    { reading: 'べん', sentence: '＿＿強を　します。' },
  ] },
  { kanji: '放', patterns: [
    { reading: 'はな', sentence: '鳥を　＿＿します。' },
    { reading: 'ほう', sentence: '＿＿か後に　あそびます。' },
  ] },
  { kanji: '味', patterns: [
    { reading: 'あじ', sentence: 'すっぱい　＿＿が　します。' },
    { reading: 'み', sentence: 'ことばの　い＿＿を　しらべます。' },
  ] },
  { kanji: '命', patterns: [
    { reading: 'いのち', sentence: '＿＿を　たいせつに　します。' },
    { reading: 'めい', sentence: 'たいちょうの　＿＿れいに　したがいます。' },
  ] },
  { kanji: '面', patterns: [
    { reading: 'おも', sentence: 'とても　＿＿白い　本です。' },
    { reading: 'めん', sentence: '場＿＿を　おもいだします。' },
  ] },
  { kanji: '問', patterns: [
    { reading: 'と', sentence: '先生に　＿＿います。' },
    { reading: 'もん', sentence: '先生に　しつ＿＿します。' },
  ] },
  { kanji: '役', patterns: [
    { reading: 'やく', sentence: '＿＿に　立ちます。' },
  ] },
  { kanji: '薬', patterns: [
    { reading: 'くすり', sentence: '＿＿を　のみます。' },
    { reading: 'やっ', sentence: '＿＿きょくで　くすりを　もらいます。' },
  ] },
  { kanji: '由', patterns: [
    { reading: 'ゆう', sentence: '自＿＿な　じかんです。' },
  ] },
  { kanji: '油', patterns: [
    { reading: 'あぶら', sentence: '＿＿で　やきます。' },
    { reading: 'ゆ', sentence: 'しょう＿＿を　かけます。' },
  ] },
  { kanji: '有', patterns: [
    { reading: 'ゆう', sentence: '＿＿名な　お店です。' },
  ] },
  { kanji: '遊', patterns: [
    { reading: 'あそ', sentence: '公園で　＿＿びます。' },
    { reading: 'ゆう', sentence: '＿＿園地に　いきました。' },
  ] },
  { kanji: '予', patterns: [
    { reading: 'よ', sentence: '＿＿ていを　たてます。' },
  ] },
  { kanji: '羊', patterns: [
    { reading: 'ひつじ', sentence: '＿＿が　草を　食べます。' },
    { reading: 'よう', sentence: '＿＿毛で　セーターを　つくります。' },
  ] },
  { kanji: '洋', patterns: [
    { reading: 'よう', sentence: '＿＿ふくを　きます。' },
  ] },
  { kanji: '葉', patterns: [
    { reading: 'は', sentence: '木の　＿＿が　おちます。' },
    { reading: 'よう', sentence: '秋に　こう＿＿が　きれいです。' },
  ] },
  { kanji: '陽', patterns: [
    { reading: 'よう', sentence: '太＿＿が　てっています。' },
  ] },
  { kanji: '様', patterns: [
    { reading: 'さま', sentence: 'おきゃく＿＿が　きます。' },
    { reading: 'よう', sentence: 'ふくの　も＿＿が　すてきです。' },
  ] },
  { kanji: '落', patterns: [
    { reading: 'お', sentence: 'はっぱが　＿＿ちます。' },
    { reading: 'らく', sentence: '＿＿ごを　ききに　いきました。' },
  ] },
  { kanji: '流', patterns: [
    { reading: 'なが', sentence: '川の　水が　＿＿れます。' },
    { reading: 'りゅう', sentence: 'いま　＿＿こうしている　うたです。' },
  ] },
  { kanji: '旅', patterns: [
    { reading: 'りょ', sentence: '家ぞくで　＿＿こうします。' },
    { reading: 'たび', sentence: '家ぞくで　＿＿に　でかけます。' },
  ] },
  { kanji: '両', patterns: [
    { reading: 'りょう', sentence: '＿＿ほうの　手を　あげます。' },
  ] },
  { kanji: '緑', patterns: [
    { reading: 'みどり', sentence: '＿＿色の　はっぱです。' },
  ] },
  { kanji: '礼', patterns: [
    { reading: 'れい', sentence: 'お＿＿を　いいます。' },
  ] },
  { kanji: '列', patterns: [
    { reading: 'れつ', sentence: '一＿＿に　ならびます。' },
  ] },
  { kanji: '練', patterns: [
    { reading: 'れん', sentence: '＿＿しゅうを　がんばります。' },
  ] },
  { kanji: '路', patterns: [
    { reading: 'ろ', sentence: '道＿＿を　あるきます。' },
  ] },
  { kanji: '和', patterns: [
    { reading: 'わ', sentence: 'へい＿＿な　じだいです。' },
    { reading: 'なご', sentence: 'おんがくを　きいて　心が　＿＿みます。' },
  ] },
];

// 似ている字・読みがまぎらわしい字をあつめたグループ（4択の選択肢をまぎらわしくするため）
const KANJI_CONFUSABLE_GROUPS_G3 = [
  ['住', '注', '柱'],
  ['詩', '持'],
  ['動', '重'],
  ['洋', '羊'],
  ['反', '坂', '板'],
  ['都', '者'],
  ['相', '想'],
  ['談', '炭'],
  ['由', '油'],
  ['曲', '局'],
  ['銀', '根'],
  ['登', '発'],
  ['医', '院', '病'],
  ['港', '島', '湖'],
  ['暑', '寒', '温', '氷'],
  ['悲', '苦', '幸'],
  ['起', '始'],
  ['鉄', '路'],
  ['級', '終', '緑', '練'],
  ['皮', '波'],
];
