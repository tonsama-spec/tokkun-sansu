// 小学2年生でならう漢字（160字）。1字につき読み（音読み・訓読み）を2パターン以上もたせてある
// （読みが実質1つしかない字は1パターンのみ）。でた問題は毎回patternsからランダムで1つえらぶ。
// sentence内の「＿＿」が穴あき部分（readingがその読み）。
// 文章は漢字の読みの練習なので、穴あき以外はひらがな／カタカナだが、
// 1年生でならう字が出てくる単語は、その字の他の読みで登録されていても、この文での読みにあわせて漢字で表示する
// （2年生どうしの字は、まぎらわしさを避けるため今回はひらがなのまま）。
const KANJI_DATA_G2 = [
  { kanji: '引', patterns: [
    { reading: 'ひ', sentence: 'ドアを　＿＿いて　あけます。' },
    { reading: 'いん', sentence: 'ボールが　＿＿りょくで　おちます。' },
  ] },
  { kanji: '羽', patterns: [
    { reading: 'はね', sentence: 'とりの　＿＿は　きれいです。' },
  ] },
  { kanji: '雲', patterns: [
    { reading: 'くも', sentence: '空に　＿＿が　うかんでいます。' },
  ] },
  { kanji: '園', patterns: [
    { reading: 'えん', sentence: 'こう＿＿で　あそびます。' },
  ] },
  { kanji: '遠', patterns: [
    { reading: 'とお', sentence: '学校まで　＿＿いです。' },
    { reading: 'えん', sentence: 'あした　＿＿そくが　あります。' },
  ] },
  { kanji: '何', patterns: [
    { reading: 'なに', sentence: 'これは　＿＿ですか。' },
  ] },
  { kanji: '科', patterns: [
    { reading: 'か', sentence: 'り＿＿の　じゅぎょうが　すきです。' },
  ] },
  { kanji: '夏', patterns: [
    { reading: 'なつ', sentence: '＿＿休みに　うみへ　いきます。' },
  ] },
  { kanji: '家', patterns: [
    { reading: 'いえ', sentence: '＿＿に　かえります。' },
    { reading: 'か', sentence: '＿＿ぞくで　でかけます。' },
  ] },
  { kanji: '歌', patterns: [
    { reading: 'うた', sentence: 'みんなで　＿＿を　うたいます。' },
    { reading: 'か', sentence: '＿＿手に　なりたいです。' },
  ] },
  { kanji: '画', patterns: [
    { reading: 'が', sentence: 'えい＿＿を　みます。' },
    { reading: 'かく', sentence: 'けい＿＿を　たてます。' },
  ] },
  { kanji: '回', patterns: [
    { reading: 'かい', sentence: 'こうえんを　いっ＿＿　はしりました。' },
    { reading: 'まわ', sentence: 'こまが　＿＿ります。' },
  ] },
  { kanji: '会', patterns: [
    { reading: 'あ', sentence: 'こうえんで　ともだちに　＿＿います。' },
    { reading: 'かい', sentence: '＿＿しゃで　はたらきます。' },
  ] },
  { kanji: '海', patterns: [
    { reading: 'うみ', sentence: '＿＿で　およぎます。' },
    { reading: 'かい', sentence: '＿＿水よくを　します。' },
  ] },
  { kanji: '絵', patterns: [
    { reading: 'え', sentence: 'きれいな　＿＿を　かきます。' },
    { reading: 'かい', sentence: 'びじゅつかんで　＿＿がを　みます。' },
  ] },
  { kanji: '外', patterns: [
    { reading: 'そと', sentence: '＿＿で　あそびます。' },
    { reading: 'がい', sentence: '＿＿こくに　いきたいです。' },
  ] },
  { kanji: '角', patterns: [
    { reading: 'かど', sentence: 'つぎの　＿＿を　まがります。' },
    { reading: 'かく', sentence: '三＿＿けいを　かきます。' },
  ] },
  { kanji: '楽', patterns: [
    { reading: 'たの', sentence: '＿＿しい　えんそくでした。' },
    { reading: 'がく', sentence: '音＿＿が　すきです。' },
  ] },
  { kanji: '活', patterns: [
    { reading: 'かつ', sentence: '生＿＿の　じかんに　はなします。' },
  ] },
  { kanji: '間', patterns: [
    { reading: 'あいだ', sentence: 'いえと　学校の　＿＿に　こうえんが　あります。' },
    { reading: 'かん', sentence: 'じ＿＿が　ありません。' },
  ] },
  { kanji: '丸', patterns: [
    { reading: 'まる', sentence: '＿＿い　おさらです。' },
  ] },
  { kanji: '岩', patterns: [
    { reading: 'いわ', sentence: '大きな　＿＿が　あります。' },
    { reading: 'がん', sentence: '＿＿石を　しらべます。' },
  ] },
  { kanji: '顔', patterns: [
    { reading: 'かお', sentence: '＿＿を　あらいます。' },
  ] },
  { kanji: '汽', patterns: [
    { reading: 'き', sentence: '＿＿しゃに　のります。' },
  ] },
  { kanji: '記', patterns: [
    { reading: 'き', sentence: '日＿＿を　かきます。' },
  ] },
  { kanji: '帰', patterns: [
    { reading: 'かえ', sentence: 'いえに　＿＿ります。' },
    { reading: 'き', sentence: '＿＿こくします。' },
  ] },
  { kanji: '弓', patterns: [
    { reading: 'ゆみ', sentence: '＿＿で　やを　いります。' },
  ] },
  { kanji: '牛', patterns: [
    { reading: 'うし', sentence: 'ぼくじょうに　＿＿が　います。' },
    { reading: 'ぎゅう', sentence: '＿＿にゅうを　のみます。' },
  ] },
  { kanji: '魚', patterns: [
    { reading: 'さかな', sentence: '川で　＿＿を　つります。' },
    { reading: 'ぎょ', sentence: '金＿＿を　かっています。' },
  ] },
  { kanji: '京', patterns: [
    { reading: 'きょう', sentence: 'とう＿＿に　いきます。' },
  ] },
  { kanji: '強', patterns: [
    { reading: 'つよ', sentence: '＿＿い　ちからもちです。' },
    { reading: 'きょう', sentence: 'べん＿＿を　します。' },
  ] },
  { kanji: '教', patterns: [
    { reading: 'おし', sentence: '先生が　＿＿えます。' },
    { reading: 'きょう', sentence: '＿＿しつで　べんきょうします。' },
  ] },
  { kanji: '近', patterns: [
    { reading: 'ちか', sentence: '＿＿くの　こうえんで　あそびます。' },
    { reading: 'きん', sentence: '＿＿じょに　すんでいます。' },
  ] },
  { kanji: '兄', patterns: [
    { reading: 'あに', sentence: 'ぼくの　＿＿は　やさしいです。' },
    { reading: 'きょう', sentence: '＿＿だいが　３人　います。' },
  ] },
  { kanji: '形', patterns: [
    { reading: 'かたち', sentence: 'いろいろな　＿＿が　あります。' },
    { reading: 'ぎょう', sentence: '人＿＿で　あそびます。' },
  ] },
  { kanji: '計', patterns: [
    { reading: 'けい', sentence: 'と＿＿を　みます。' },
    { reading: 'はか', sentence: 'おもさを　＿＿ります。' },
  ] },
  { kanji: '元', patterns: [
    { reading: 'げん', sentence: '＿＿気に　あそびます。' },
    { reading: 'がん', sentence: '＿＿日に　おみくじを　ひきます。' },
  ] },
  { kanji: '言', patterns: [
    { reading: 'い', sentence: 'おれいを　＿＿います。' },
    { reading: 'ごん', sentence: 'でん＿＿を　つたえます。' },
  ] },
  { kanji: '原', patterns: [
    { reading: 'はら', sentence: 'の＿＿で　あそびます。' },
  ] },
  { kanji: '戸', patterns: [
    { reading: 'と', sentence: '＿＿を　あけます。' },
  ] },
  { kanji: '古', patterns: [
    { reading: 'ふる', sentence: '＿＿い　おしろです。' },
    { reading: 'こ', sentence: '＿＿だいの　きょうりゅうです。' },
  ] },
  { kanji: '午', patterns: [
    { reading: 'ご', sentence: '＿＿ごに　しゅくだいを　します。' },
  ] },
  { kanji: '後', patterns: [
    { reading: 'ご', sentence: '午＿＿に　こうえんへ　いきます。' },
    { reading: 'うし', sentence: 'いすの　＿＿ろに　います。' },
  ] },
  { kanji: '語', patterns: [
    { reading: 'ご', sentence: 'こく＿＿の　じゅぎょうです。' },
    { reading: 'かた', sentence: 'むかしばなしを　＿＿ります。' },
  ] },
  { kanji: '工', patterns: [
    { reading: 'こう', sentence: '＿＿さくの　じかんです。' },
  ] },
  { kanji: '公', patterns: [
    { reading: 'こう', sentence: '＿＿えんで　あそびます。' },
  ] },
  { kanji: '広', patterns: [
    { reading: 'ひろ', sentence: '＿＿い　こうえんです。' },
  ] },
  { kanji: '交', patterns: [
    { reading: 'こう', sentence: '＿＿ばんに　いきます。' },
    { reading: 'まじ', sentence: 'いろいろな　いろが　＿＿じります。' },
  ] },
  { kanji: '光', patterns: [
    { reading: 'ひか', sentence: 'ほしが　＿＿っています。' },
    { reading: 'こう', sentence: '日＿＿よくを　します。' },
  ] },
  { kanji: '考', patterns: [
    { reading: 'かんが', sentence: 'よく　＿＿えます。' },
  ] },
  { kanji: '行', patterns: [
    { reading: 'い', sentence: '学校に　＿＿きます。' },
    { reading: 'こう', sentence: 'りょ＿＿に　いきます。' },
    { reading: 'ぎょう', sentence: '＿＿じが　あります。' },
  ] },
  { kanji: '高', patterns: [
    { reading: 'たか', sentence: '＿＿い　山です。' },
    { reading: 'こう', sentence: '＿＿校に　いきたいです。' },
  ] },
  { kanji: '黄', patterns: [
    { reading: 'き', sentence: '＿＿いろの　花です。' },
    { reading: 'おう', sentence: '＿＿金いろの　ゆびわです。' },
  ] },
  { kanji: '合', patterns: [
    { reading: 'あ', sentence: '手を　＿＿わせます。' },
    { reading: 'ごう', sentence: 'けいさんの　＿＿けいを　だします。' },
  ] },
  { kanji: '谷', patterns: [
    { reading: 'たに', sentence: '＿＿を　みおろします。' },
  ] },
  { kanji: '国', patterns: [
    { reading: 'くに', sentence: 'いろいろな　＿＿が　あります。' },
    { reading: 'こく', sentence: '＿＿ごの　テストです。' },
  ] },
  { kanji: '黒', patterns: [
    { reading: 'くろ', sentence: '＿＿い　ねこです。' },
    { reading: 'こく', sentence: '＿＿ばんに　字を　かきます。' },
  ] },
  { kanji: '今', patterns: [
    { reading: 'いま', sentence: '＿＿、なんじですか。' },
    { reading: 'こん', sentence: '＿＿しゅう、えんそくが　あります。' },
  ] },
  { kanji: '才', patterns: [
    { reading: 'さい', sentence: 'ぼくは　７＿＿です。' },
  ] },
  { kanji: '細', patterns: [
    { reading: 'ほそ', sentence: '＿＿い　みちです。' },
  ] },
  { kanji: '作', patterns: [
    { reading: 'つく', sentence: 'おりがみを　＿＿ります。' },
    { reading: 'さく', sentence: '＿＿文を　かきます。' },
  ] },
  { kanji: '算', patterns: [
    { reading: 'さん', sentence: 'けい＿＿を　します。' },
  ] },
  { kanji: '止', patterns: [
    { reading: 'と', sentence: '車が　＿＿まります。' },
    { reading: 'し', sentence: '中＿＿に　なりました。' },
  ] },
  { kanji: '市', patterns: [
    { reading: 'し', sentence: 'この　＿＿に　すんでいます。' },
    { reading: 'いち', sentence: '＿＿ばで　やさいを　かいます。' },
  ] },
  { kanji: '矢', patterns: [
    { reading: 'や', sentence: '＿＿を　ゆみで　いります。' },
  ] },
  { kanji: '姉', patterns: [
    { reading: 'あね', sentence: 'ぼくの　＿＿は　しんせつです。' },
    { reading: 'し', sentence: '＿＿まいで　なかよしです。' },
  ] },
  { kanji: '思', patterns: [
    { reading: 'おも', sentence: 'たのしいと　＿＿います。' },
  ] },
  { kanji: '紙', patterns: [
    { reading: 'かみ', sentence: '＿＿に　えを　かきます。' },
  ] },
  { kanji: '寺', patterns: [
    { reading: 'てら', sentence: 'ふるい　＿＿が　あります。' },
  ] },
  { kanji: '自', patterns: [
    { reading: 'じ', sentence: '＿＿ぶんの　名まえを　かきます。' },
    { reading: 'みずか', sentence: '＿＿ら　てつだいます。' },
  ] },
  { kanji: '時', patterns: [
    { reading: 'じ', sentence: '３＿＿に　あいましょう。' },
    { reading: 'とき', sentence: 'たのしい　＿＿を　すごしました。' },
  ] },
  { kanji: '室', patterns: [
    { reading: 'しつ', sentence: 'きょう＿＿で　べんきょうします。' },
  ] },
  { kanji: '社', patterns: [
    { reading: 'しゃ', sentence: 'じん＿＿に　おまいりします。' },
  ] },
  { kanji: '弱', patterns: [
    { reading: 'よわ', sentence: '＿＿い　ちからです。' },
    { reading: 'じゃく', sentence: '＿＿てんを　なおします。' },
  ] },
  { kanji: '首', patterns: [
    { reading: 'くび', sentence: 'きりんの　＿＿は　ながいです。' },
  ] },
  { kanji: '秋', patterns: [
    { reading: 'あき', sentence: '＿＿に　もみじが　きれいです。' },
  ] },
  { kanji: '週', patterns: [
    { reading: 'しゅう', sentence: 'こん＿＿、えんそくが　あります。' },
  ] },
  { kanji: '春', patterns: [
    { reading: 'はる', sentence: '＿＿に　花が　さきます。' },
  ] },
  { kanji: '書', patterns: [
    { reading: 'か', sentence: '手がみを　＿＿きます。' },
    { reading: 'しょ', sentence: 'じ＿＿で　しらべます。' },
  ] },
  { kanji: '少', patterns: [
    { reading: 'すこ', sentence: '＿＿し　まってください。' },
    { reading: 'しょう', sentence: '＿＿年が　はしっています。' },
  ] },
  { kanji: '場', patterns: [
    { reading: 'じょう', sentence: 'うんどう＿＿で　はしります。' },
    { reading: 'ば', sentence: 'すきな　＿＿しょが　あります。' },
  ] },
  { kanji: '色', patterns: [
    { reading: 'いろ', sentence: 'すきな　＿＿は　青です。' },
    { reading: 'しき', sentence: 'け＿＿が　きれいです。' },
  ] },
  { kanji: '食', patterns: [
    { reading: 'た', sentence: 'ごはんを　＿＿べます。' },
    { reading: 'しょく', sentence: '＿＿じの　じかんです。' },
  ] },
  { kanji: '心', patterns: [
    { reading: 'こころ', sentence: '＿＿を　こめて　つくりました。' },
    { reading: 'しん', sentence: '中＿＿に　たちます。' },
  ] },
  { kanji: '新', patterns: [
    { reading: 'あたら', sentence: '＿＿しい　くつです。' },
    { reading: 'しん', sentence: '＿＿ぶんを　よみます。' },
  ] },
  { kanji: '親', patterns: [
    { reading: 'おや', sentence: 'ぼくの　＿＿は　やさしいです。' },
    { reading: 'しん', sentence: '＿＿ゆうと　あそびます。' },
  ] },
  { kanji: '図', patterns: [
    { reading: 'ず', sentence: 'ち＿＿を　みて　いきます。' },
    { reading: 'と', sentence: '＿＿しょかんへ　いきます。' },
  ] },
  { kanji: '数', patterns: [
    { reading: 'かず', sentence: 'りんごの　＿＿を　かぞえます。' },
    { reading: 'すう', sentence: '＿＿字を　かきます。' },
  ] },
  { kanji: '西', patterns: [
    { reading: 'にし', sentence: '＿＿の　空が　赤いです。' },
  ] },
  { kanji: '声', patterns: [
    { reading: 'こえ', sentence: '大きな　＿＿で　よみます。' },
  ] },
  { kanji: '星', patterns: [
    { reading: 'ほし', sentence: 'よ空に　＿＿が　ひかります。' },
    { reading: 'せい', sentence: '火＿＿を　見ました。' },
  ] },
  { kanji: '晴', patterns: [
    { reading: 'は', sentence: 'きょうは　＿＿れです。' },
  ] },
  { kanji: '切', patterns: [
    { reading: 'き', sentence: 'はさみで　かみを　＿＿ります。' },
    { reading: 'せつ', sentence: 'しん＿＿です。' },
  ] },
  { kanji: '雪', patterns: [
    { reading: 'ゆき', sentence: '白い　＿＿が　ふります。' },
  ] },
  { kanji: '船', patterns: [
    { reading: 'ふね', sentence: '大きな　＿＿が　出ます。' },
    { reading: 'せん', sentence: '＿＿ちょうに　なりたいです。' },
  ] },
  { kanji: '線', patterns: [
    { reading: 'せん', sentence: 'まっすぐな　＿＿を　ひきます。' },
  ] },
  { kanji: '前', patterns: [
    { reading: 'まえ', sentence: 'いえの　＿＿で　あそびます。' },
    { reading: 'ぜん', sentence: 'ご＿＿中に　おわります。' },
  ] },
  { kanji: '組', patterns: [
    { reading: 'くみ', sentence: '１年　１＿＿です。' },
  ] },
  { kanji: '走', patterns: [
    { reading: 'はし', sentence: 'こうえんを　＿＿ります。' },
    { reading: 'そう', sentence: 'きょう＿＿します。' },
  ] },
  { kanji: '多', patterns: [
    { reading: 'おお', sentence: 'ともだちが　＿＿いです。' },
  ] },
  { kanji: '太', patterns: [
    { reading: 'ふと', sentence: '＿＿い　えんぴつです。' },
    { reading: 'たい', sentence: '＿＿ようが　まぶしいです。' },
  ] },
  { kanji: '体', patterns: [
    { reading: 'からだ', sentence: '＿＿を　うごかします。' },
    { reading: 'たい', sentence: '＿＿いくの　じゅぎょうです。' },
  ] },
  { kanji: '台', patterns: [
    { reading: 'だい', sentence: '車が　いち＿＿　あります。' },
  ] },
  { kanji: '地', patterns: [
    { reading: 'ち', sentence: '＿＿ずを　みて　いきます。' },
    { reading: 'じ', sentence: '＿＿めんに　すわります。' },
  ] },
  { kanji: '池', patterns: [
    { reading: 'いけ', sentence: '＿＿で　さかなを　みます。' },
    { reading: 'ち', sentence: 'でん＿＿を　いれます。' },
  ] },
  { kanji: '知', patterns: [
    { reading: 'し', sentence: 'こたえを　＿＿っています。' },
    { reading: 'ち', sentence: '＿＿えを　しぼります。' },
  ] },
  { kanji: '茶', patterns: [
    { reading: 'ちゃ', sentence: 'お＿＿を　のみます。' },
  ] },
  { kanji: '昼', patterns: [
    { reading: 'ひる', sentence: '＿＿ごはんを　たべます。' },
    { reading: 'ちゅう', sentence: '＿＿しょくを　たべます。' },
  ] },
  { kanji: '長', patterns: [
    { reading: 'なが', sentence: '＿＿い　ひもです。' },
    { reading: 'ちょう', sentence: '校＿＿先生に　あいました。' },
  ] },
  { kanji: '鳥', patterns: [
    { reading: 'とり', sentence: '空を　＿＿が　とびます。' },
    { reading: 'ちょう', sentence: '白＿＿を　見ました。' },
  ] },
  { kanji: '朝', patterns: [
    { reading: 'あさ', sentence: '＿＿、はやく　おきます。' },
    { reading: 'ちょう', sentence: '＿＿しょくを　たべます。' },
  ] },
  { kanji: '直', patterns: [
    { reading: 'なお', sentence: 'こわれた　おもちゃを　＿＿します。' },
    { reading: 'じき', sentence: '正＿＿に　はなします。' },
  ] },
  { kanji: '通', patterns: [
    { reading: 'とお', sentence: 'この　みちを　＿＿ります。' },
    { reading: 'つう', sentence: 'こう＿＿ルールを　まもります。' },
  ] },
  { kanji: '弟', patterns: [
    { reading: 'おとうと', sentence: 'ぼくの　＿＿は　げん気です。' },
    { reading: 'だい', sentence: 'きょう＿＿が　３人　います。' },
  ] },
  { kanji: '店', patterns: [
    { reading: 'みせ', sentence: '＿＿で　パンを　かいます。' },
    { reading: 'てん', sentence: 'かい＿＿の　じかんです。' },
  ] },
  { kanji: '点', patterns: [
    { reading: 'てん', sentence: 'テストで　百＿＿を　とりました。' },
  ] },
  { kanji: '電', patterns: [
    { reading: 'でん', sentence: '＿＿気を　つけます。' },
  ] },
  { kanji: '刀', patterns: [
    { reading: 'かたな', sentence: '＿＿で　たたかいます。' },
    { reading: 'とう', sentence: '日本＿＿を　見ました。' },
  ] },
  { kanji: '冬', patterns: [
    { reading: 'ふゆ', sentence: '＿＿は　さむいです。' },
  ] },
  { kanji: '当', patterns: [
    { reading: 'あ', sentence: 'くじが　＿＿たりました。' },
    { reading: 'とう', sentence: '本＿＿に　うれしいです。' },
  ] },
  { kanji: '東', patterns: [
    { reading: 'ひがし', sentence: '＿＿の　空が　あかるいです。' },
    { reading: 'とう', sentence: '＿＿ざいを　しらべます。' },
  ] },
  { kanji: '答', patterns: [
    { reading: 'こた', sentence: 'しつもんに　＿＿えます。' },
    { reading: 'とう', sentence: 'かい＿＿します。' },
  ] },
  { kanji: '頭', patterns: [
    { reading: 'あたま', sentence: '＿＿を　ぶつけました。' },
    { reading: 'とう', sentence: '先＿＿に　たちます。' },
  ] },
  { kanji: '同', patterns: [
    { reading: 'おな', sentence: '＿＿じ　いろの　ふくです。' },
    { reading: 'どう', sentence: '＿＿じに　はしりだします。' },
  ] },
  { kanji: '道', patterns: [
    { reading: 'みち', sentence: '＿＿を　あるきます。' },
    { reading: 'どう', sentence: '＿＿ろを　あるきます。' },
  ] },
  { kanji: '読', patterns: [
    { reading: 'よ', sentence: '本を　＿＿みます。' },
    { reading: 'どく', sentence: '＿＿しょが　すきです。' },
  ] },
  { kanji: '内', patterns: [
    { reading: 'うち', sentence: 'いえの　＿＿がわに　います。' },
    { reading: 'ない', sentence: 'あん＿＿します。' },
  ] },
  { kanji: '南', patterns: [
    { reading: 'みなみ', sentence: '＿＿の　くにへ　いきます。' },
    { reading: 'なん', sentence: '＿＿きょくに　ペンギンが　います。' },
  ] },
  { kanji: '肉', patterns: [
    { reading: 'にく', sentence: '＿＿を　やきます。' },
  ] },
  { kanji: '馬', patterns: [
    { reading: 'うま', sentence: '＿＿に　のります。' },
    { reading: 'ば', sentence: '＿＿車に　のります。' },
  ] },
  { kanji: '売', patterns: [
    { reading: 'う', sentence: 'おみせで　アイスを　＿＿っています。' },
    { reading: 'ばい', sentence: '＿＿てんで　ジュースを　かいます。' },
  ] },
  { kanji: '買', patterns: [
    { reading: 'か', sentence: 'おみせで　パンを　＿＿います。' },
  ] },
  { kanji: '麦', patterns: [
    { reading: 'むぎ', sentence: '＿＿で　パンを　つくります。' },
  ] },
  { kanji: '半', patterns: [
    { reading: 'はん', sentence: '３じ＿＿に　あいましょう。' },
  ] },
  { kanji: '番', patterns: [
    { reading: 'ばん', sentence: '一＿＿を　とりました。' },
  ] },
  { kanji: '父', patterns: [
    { reading: 'ちち', sentence: 'ぼくの　＿＿は　やさしいです。' },
    { reading: 'ふ', sentence: 'そ＿＿に　あいます。' },
  ] },
  { kanji: '風', patterns: [
    { reading: 'かぜ', sentence: 'つよい　＿＿が　ふきます。' },
    { reading: 'ふう', sentence: 'たい＿＿が　きます。' },
  ] },
  { kanji: '分', patterns: [
    { reading: 'ふん', sentence: '５＿＿　まちます。' },
    { reading: 'わ', sentence: 'グループに　＿＿けます。' },
  ] },
  { kanji: '聞', patterns: [
    { reading: 'き', sentence: '音がくを　＿＿きます。' },
    { reading: 'ぶん', sentence: 'しん＿＿を　よみます。' },
  ] },
  { kanji: '米', patterns: [
    { reading: 'こめ', sentence: '＿＿を　たべます。' },
    { reading: 'べい', sentence: '＿＿こくを　りょこうします。' },
  ] },
  { kanji: '歩', patterns: [
    { reading: 'ある', sentence: 'こうえんを　＿＿きます。' },
    { reading: 'ほ', sentence: '＿＿どうを　あるきます。' },
  ] },
  { kanji: '母', patterns: [
    { reading: 'はは', sentence: 'ぼくの　＿＿は　やさしいです。' },
    { reading: 'ぼ', sentence: 'そ＿＿に　あいます。' },
  ] },
  { kanji: '方', patterns: [
    { reading: 'ほう', sentence: 'やり＿＿を　おしえます。' },
    { reading: 'かた', sentence: 'かん字の　よみ＿＿を　しらべます。' },
  ] },
  { kanji: '北', patterns: [
    { reading: 'きた', sentence: '＿＿の　かぜが　ふきます。' },
    { reading: 'ほっ', sentence: '＿＿きょくに　しろくまが　います。' },
  ] },
  { kanji: '毎', patterns: [
    { reading: 'まい', sentence: '＿＿あさ　はをみがきます。' },
  ] },
  { kanji: '妹', patterns: [
    { reading: 'いもうと', sentence: 'ぼくの　＿＿は　げん気です。' },
    { reading: 'まい', sentence: 'し＿＿で　なかよしです。' },
  ] },
  { kanji: '万', patterns: [
    { reading: 'まん', sentence: '一＿＿円さつです。' },
  ] },
  { kanji: '明', patterns: [
    { reading: 'あか', sentence: '＿＿るい　へやです。' },
    { reading: 'めい', sentence: 'せつ＿＿を　ききます。' },
  ] },
  { kanji: '鳴', patterns: [
    { reading: 'な', sentence: 'とりが　＿＿きます。' },
  ] },
  { kanji: '毛', patterns: [
    { reading: 'け', sentence: 'ねこの　＿＿は　やわらかいです。' },
    { reading: 'もう', sentence: 'あたたかい　＿＿ふを　つかいます。' },
  ] },
  { kanji: '門', patterns: [
    { reading: 'もん', sentence: '大きな　＿＿が　あります。' },
  ] },
  { kanji: '夜', patterns: [
    { reading: 'よる', sentence: '＿＿、ほしが　ひかります。' },
    { reading: 'や', sentence: 'こん＿＿は　はやく　ねます。' },
  ] },
  { kanji: '野', patterns: [
    { reading: 'の', sentence: '＿＿はらで　あそびます。' },
    { reading: 'や', sentence: '＿＿きゅうを　します。' },
  ] },
  { kanji: '友', patterns: [
    { reading: 'とも', sentence: '＿＿だちと　あそびます。' },
  ] },
  { kanji: '用', patterns: [
    { reading: 'よう', sentence: '＿＿いを　します。' },
  ] },
  { kanji: '曜', patterns: [
    { reading: 'よう', sentence: '水＿＿びに　プールが　あります。' },
  ] },
  { kanji: '来', patterns: [
    { reading: 'く', sentence: 'ともだちが　＿＿ます。' },
    { reading: 'らい', sentence: '＿＿しゅう、うんどうかいが　あります。' },
  ] },
  { kanji: '里', patterns: [
    { reading: 'さと', sentence: '＿＿に　かえります。' },
  ] },
  { kanji: '理', patterns: [
    { reading: 'り', sentence: '＿＿かの　じっけんです。' },
  ] },
  { kanji: '話', patterns: [
    { reading: 'はなし', sentence: 'たのしい　＿＿を　します。' },
    { reading: 'わ', sentence: 'でん＿＿で　はなします。' },
  ] },
];

// 似ている字・読みがまぎらわしい字をあつめたグループ（4択の選択肢をまぎらわしくするため）
const KANJI_CONFUSABLE_GROUPS_G2 = [
  ['回', '国', '園', '図'],
  ['親', '新'],
  ['今', '会', '合'],
  ['牛', '午', '半'],
  ['工', '公', '広', '交', '光', '行', '高', '考'],
  ['姉', '妹', '兄', '弟'],
  ['父', '母'],
  ['東', '西', '南', '北'],
  ['晴', '雪', '雲', '星', '風'],
  ['強', '弱'],
  ['太', '長', '多', '少'],
  ['売', '買'],
  ['前', '後'],
  ['線', '組', '紙', '絵', '細'],
  ['心', '思'],
  ['馬', '魚', '鳥'],
  ['米', '麦', '茶', '肉'],
  ['社', '寺', '店'],
  ['話', '言', '語', '聞', '読', '書'],
  ['歩', '走', '通', '帰', '来'],
];
