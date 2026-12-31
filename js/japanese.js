import { WORDS, UNITS } from './curriculum.js';

const readings = {
  hello: ['こんにちは', 'konnichiwa'],
  bye: ['さようなら', 'sayōnara'],
  thank_you: ['ありがとう', 'arigatō'],
  apple: ['りんご', 'ringo'],
  ball: ['ボール', 'bōru'],
  cat: ['ねこ', 'neko'],
  dog: ['いぬ', 'inu'],
  egg: ['たまご', 'tamago'],
  fish: ['さかな', 'sakana'],
  duck: ['あひる', 'ahiru'],
  frog: ['かえる', 'kaeru'],
  red: ['あか', 'aka'],
  blue: ['あお', 'ao'],
  yellow: ['きいろ', 'kiiro'],
  green: ['みどり', 'midori'],
  orange_color: ['オレンジいろ', 'orenji-iro'],
  pink: ['ピンク', 'pinku'],
  purple: ['むらさき', 'murasaki'],
  white: ['しろ', 'shiro'],
  one: ['いち', 'ichi'],
  two: ['に', 'ni'],
  three: ['さん', 'san'],
  four: ['よん', 'yon'],
  five: ['ご', 'go'],
  bird: ['とり', 'tori'],
  pig: ['ぶた', 'buta'],
  cow: ['うし', 'ushi'],
  chicken: ['にわとり', 'niwatori'],
  lion: ['ライオン', 'raion'],
  elephant: ['ぞう', 'zō'],
  monkey: ['さる', 'saru'],
  rabbit: ['うさぎ', 'usagi'],
  mom: ['おかあさん', 'okāsan'],
  dad: ['おとうさん', 'otōsan'],
  baby: ['あかちゃん', 'akachan'],
  family: ['かぞく', 'kazoku'],
  grandma: ['おばあちゃん', 'obāchan'],
  grandpa: ['おじいちゃん', 'ojīchan'],
  brother: ['おにいさん', 'onīsan'],
  sister: ['おねえさん', 'onēsan'],
  banana: ['バナナ', 'banana'],
  orange_fruit: ['オレンジ', 'orenji'],
  grape: ['ぶどう', 'budō'],
  watermelon: ['すいか', 'suika'],
  milk: ['ぎゅうにゅう', 'gyūnyū'],
  water: ['みず', 'mizu'],
  cake: ['ケーキ', 'kēki'],
  bread: ['パン', 'pan'],
  book: ['ほん', 'hon'],
  pencil: ['えんぴつ', 'enpitsu'],
  bag: ['かばん', 'kaban'],
  star: ['ほし', 'hoshi'],
  sun: ['たいよう', 'taiyō'],
  moon: ['つき', 'tsuki'],
  tree: ['き', 'ki'],
  flower: ['おはな', 'ohana'],
  happy: ['うれしい', 'ureshii'],
  sad: ['かなしい', 'kanashii'],
  sleepy: ['ねむい', 'nemui'],
  good_job: ['じょうずだね', 'jōzu da ne'],
  eye: ['め', 'me'],
  nose: ['はな', 'hana'],
  mouth: ['くち', 'kuchi'],
  ear: ['みみ', 'mimi'],
  hand: ['て', 'te'],
  foot: ['あし', 'ashi'],
  hair: ['かみのけ', 'kaminoke'],
  tooth: ['は', 'ha'],
  hat: ['ぼうし', 'bōshi'],
  shirt: ['シャツ', 'shatsu'],
  dress: ['ワンピース', 'wanpīsu'],
  pants: ['ズボン', 'zubon'],
  shoe: ['くつ', 'kutsu'],
  sock: ['くつした', 'kutsushita'],
  glasses: ['めがね', 'megane'],
  jacket: ['ジャケット', 'jaketto'],
  bed: ['ベッド', 'beddo'],
  chair: ['いす', 'isu'],
  table: ['テーブル', 'tēburu'],
  door: ['ドア', 'doa'],
  lamp: ['ランプ', 'ranpu'],
  clock: ['とけい', 'tokei'],
  cup: ['コップ', 'koppu'],
  spoon: ['スプーン', 'supūn'],
  car: ['くるま', 'kuruma'],
  bus: ['バス', 'basu'],
  bike: ['じてんしゃ', 'jitensha'],
  train: ['でんしゃ', 'densha'],
  plane: ['ひこうき', 'hikōki'],
  boat: ['ふね', 'fune'],
  truck: ['トラック', 'torakku'],
  rocket: ['ロケット', 'roketto'],
  rain: ['あめ', 'ame'],
  cloud: ['くも', 'kumo'],
  rainbow: ['にじ', 'niji'],
  snow: ['ゆき', 'yuki'],
  wind: ['かぜ', 'kaze'],
  umbrella: ['かさ', 'kasa'],
  hot: ['あつい', 'atsui'],
  cold: ['さむい', 'samui'],
  teddy: ['くまのぬいぐるみ', 'kuma no nuigurumi'],
  doll: ['にんぎょう', 'ningyō'],
  blocks: ['つみき', 'tsumiki'],
  kite: ['たこあげ', 'takoage'],
  robot: ['ロボット', 'robotto'],
  drum: ['たいこ', 'taiko'],
  balloon: ['ふうせん', 'fūsen'],
  puzzle: ['パズル', 'pazuru'],
  carrot: ['にんじん', 'ninjin'],
  tomato: ['トマト', 'tomato'],
  corn: ['とうもろこし', 'tōmorokoshi'],
  broccoli: ['ブロッコリー', 'burokkorī'],
  rice: ['ごはん', 'gohan'],
  noodle: ['めん', 'men'],
  cheese: ['チーズ', 'chīzu'],
  ice_cream: ['アイスクリーム', 'aisukurīmu'],
  run: ['はしる', 'hashiru'],
  jump: ['とぶ', 'tobu'],
  swim: ['およぐ', 'oyogu'],
  dance: ['おどる', 'odoru'],
  read: ['よむ', 'yomu'],
  draw: ['えをかく', 'e o kaku'],
  sing: ['うたう', 'utau'],
  sleep: ['ねる', 'neru'],
  whale: ['くじら', 'kujira'],
  dolphin: ['イルカ', 'iruka'],
  turtle: ['うみがめ', 'umigame'],
  octopus: ['タコ', 'tako'],
  crab: ['かに', 'kani'],
  starfish: ['ヒトデ', 'hitode'],
  shell: ['かいがら', 'kaigara'],
  shark: ['サメ', 'same'],
  doctor: ['おいしゃさん', 'oishasan'],
  teacher: ['せんせい', 'sensei'],
  police: ['おまわりさん', 'omawarisan'],
  firefighter: ['しょうぼうし', 'shōbōshi'],
  chef: ['コックさん', 'kokku-san'],
  pilot: ['パイロット', 'pairotto'],
  farmer: ['のうか', 'nōka'],
  astronaut: ['うちゅうひこうし', 'uchūhikōshi'],
};

// Recognizers often return kanji, digits or katakana for a kana prompt.
const variants = {
  thank_you:'有難う', cat:'猫', dog:'犬', egg:'卵|玉子', fish:'魚', frog:'蛙', apple:'林檎',
  red:'赤', blue:'青', yellow:'黄色', green:'緑', orange_color:'オレンジ色', purple:'紫', white:'白',
  one:'1|一', two:'2|二', three:'3|三', four:'4|四', five:'5|五',
  bird:'鳥', pig:'豚', cow:'牛', chicken:'鶏', elephant:'象', monkey:'猿', rabbit:'兎',
  mom:'お母さん', dad:'お父さん', baby:'赤ちゃん', family:'家族', brother:'お兄さん', sister:'お姉さん',
  grandma:'お婆ちゃん', grandpa:'お爺ちゃん', grape:'葡萄', watermelon:'西瓜', milk:'牛乳', water:'水',
  book:'本', pencil:'鉛筆', bag:'鞄', star:'星', sun:'太陽', moon:'月', tree:'木', flower:'お花',
  happy:'嬉しい', sad:'悲しい', sleepy:'眠い', good_job:'上手だね', eye:'目', nose:'鼻', mouth:'口',
  ear:'耳', hand:'手', foot:'足', hair:'髪の毛', tooth:'歯', hat:'帽子', shoe:'靴', sock:'靴下',
  glasses:'眼鏡', chair:'椅子', clock:'時計', car:'車', bike:'自転車', train:'電車', plane:'飛行機', boat:'船',
  rain:'雨', cloud:'雲', rainbow:'虹', snow:'雪', wind:'風', umbrella:'傘', hot:'暑い|熱い', cold:'寒い',
  teddy:'熊のぬいぐるみ', doll:'人形', blocks:'積み木', kite:'凧揚げ', drum:'太鼓', balloon:'風船',
  carrot:'人参', rice:'ご飯', noodle:'麺', run:'走る', jump:'跳ぶ|飛ぶ', swim:'泳ぐ', dance:'踊る',
  read:'読む', draw:'絵を描く|絵を書く', sing:'歌う', sleep:'寝る', whale:'鯨', dolphin:'海豚', turtle:'海亀',
  octopus:'蛸', crab:'蟹', shell:'貝殻', shark:'鮫', doctor:'お医者さん', teacher:'先生', police:'お巡りさん',
  firefighter:'消防士', farmer:'農家', astronaut:'宇宙飛行士',
};

export function matchesJapanese(heard, word) {
  const norm = text => text.normalize('NFKC').replace(/[^\p{L}\p{N}ー]/gu, '')
    .replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 96));
  return [word.en, ...(variants[word.id]?.split('|') || [])].some(text => norm(text) === norm(heard));
}

const meanings = { brother: 'Anh trai', sister: 'Chị gái', kite: 'Thả diều', jump: 'Nhảy lên', read: 'Đọc', noodle: 'Mì', train: 'Tàu điện' };
const actions = new Set('run jump swim dance read draw sing sleep'.split(' '));
const expressions = new Set('hello bye thank_you good_job'.split(' '));
export const WORDS_JA = Object.fromEntries(Object.entries(readings).map(([id, [en, ipa]]) => {
  const { letter, ...word } = WORDS[id];
  const vi = meanings[id] || word.vi;
  const meaning = vi.toLowerCase();
  const exampleRomaji = expressions.has(id) ? ipa : actions.has(id) ? 'Issho ni ' + ipa + '?' :
    ['happy','sad','sleepy','hot','cold'].includes(id) ? ipa + ' ne.' : ipa + ' desu.';
  const [exampleEn, exampleVi] = expressions.has(id) ? [en + '！', vi]
    : actions.has(id) ? ['いっしょに' + en + '？', 'Cùng ' + meaning + ' nhé?']
    : ['happy','sad','sleepy','hot','cold'].includes(id) ? [en + 'ね。', meaning + ' quá!']
    : [en + 'です。', 'Đây là ' + meaning + '.'];
  return [id, { ...word, en, vi, ipa, phonetic: ipa, pinyin: ipa, lang: 'ja', exampleEn, exampleVi, exampleRomaji,
    tip: 'Bé nhìn hình, nghe rồi đọc theo: ' + en + ' (' + ipa + ').' }];
}));

// Each topic introduces at most four new words, then retrieves them in review.
export const vocabularyPath = [
 ['Chào hỏi đầu tiên', 'hello thank_you bye good_job', 1],
 ['Gia đình của bé', 'mom dad baby family grandma grandpa brother sister', 4],
 ['Thú cưng quen thuộc', 'cat dog fish bird rabbit turtle', 3],
 ['Ăn và uống', 'water milk rice bread egg noodle', 5],
 ['Trái cây yêu thích', 'apple banana orange_fruit grape watermelon', 5],
 ['Đếm và gọi tên màu', 'one two three four five red blue yellow green', 2],
 ['Đồ dùng học tập', 'book pencil bag chair table clock', 6],
 ['Đồ chơi của bé', 'ball teddy doll blocks kite robot drum balloon puzzle', 12],
 ['Cơ thể của bé', 'eye nose mouth ear hand foot hair tooth', 7],
 ['Quần áo mỗi ngày', 'hat shirt dress pants shoe sock glasses jacket', 8],
 ['Ngôi nhà của bé', 'bed door lamp cup spoon', 9],
 ['Cảm xúc và hoạt động', 'happy sad sleepy run jump read draw sing sleep swim dance', 14],
 ['Thiên nhiên và thời tiết', 'sun moon star tree flower rain cloud rainbow snow wind umbrella hot cold', 11],
 ['Đi lại và nghề nghiệp', 'car bus bike train plane boat truck rocket doctor teacher police firefighter chef pilot farmer astronaut', 16],
 ['Thế giới động vật', 'duck frog pig cow chicken lion elephant monkey whale dolphin octopus crab starfish shell shark', 15],
 ['Món ngon và sắc màu', 'cake cheese ice_cream carrot tomato corn broccoli orange_color pink purple white', 13],
];
export const UNITS_JA = vocabularyPath.map(([topic, vocabulary, art], index) => {
  const ids = vocabulary.split(' ');
  const base = UNITS[art-1];
  const batches = [];
  for (let i=0;i<ids.length;i+=4) batches.push(ids.slice(i,i+4));
  const lessons = batches.map((wordIds,i) => ({
    id: 'ja_v2_'+(index+1)+'_'+(i+1), title:wordIds.map(id=>WORDS_JA[id].vi).join(' · '),
    wordIds, xp:15, icon:WORDS_JA[wordIds[0]].emoji, phrases:[],
  }));
  lessons.push({
    id:'ja_v2_'+(index+1)+'_review', title:'Ôn tập · '+topic,
    wordIds:ids, xp:20, icon:'⭐', isReview:true, phrases:[],
  });
  return {...base,id:'ja_unit_'+(index+1),number:index+1,title:'Chặng '+(index+1)+': '+topic,
    shortTitle:topic,subtitle:'Nghe → nhận diện → đọc theo → ôn tập',lessons};
});

export const kana = [
  'あいうえお a i u e o','かきくけこ ka ki ku ke ko','さしすせそ sa shi su se so',
  'たちつてと ta chi tsu te to','なにぬねの na ni nu ne no','はひふへほ ha hi fu he ho',
  'まみむめも ma mi mu me mo','やゆよ ya yu yo','らりるれろ ra ri ru re ro','わをん wa o n',
];

export const conversations = [
  ['👋 Chào hỏi','おはよう！','Ohayō!','Chào buổi sáng!','おはようございます。','Ohayō gozaimasu.','Cháu chào buổi sáng ạ.'],
  ['😊 Cảm xúc','げんきですか？','Genki desu ka?','Bạn khỏe không?','はい、げんきです。','Hai, genki desu.','Mình khỏe.'],
  ['🍎 Trái cây','なにがすき？','Nani ga suki?','Bạn thích gì?','りんごがすきです。','Ringo ga suki desu.','Mình thích táo.'],
  ['🐱 Thú cưng','ねこがすき？','Neko ga suki?','Bạn thích mèo không?','うん、だいすき！','Un, daisuki!','Ừ, mình thích lắm!'],
  ['🎨 Màu sắc','なにいろですか？','Nani iro desu ka?','Màu gì đây?','あかです。','Aka desu.','Màu đỏ.'],
  ['🛒 Mua đồ','なにがほしい？','Nani ga hoshii?','Bạn muốn gì?','パンをください。','Pan o kudasai.','Cho mình bánh mì nhé.'],
  ['🎁 Cảm ơn','はい、どうぞ。','Hai, dōzo.','Của bạn đây.','ありがとう！','Arigatō!','Cảm ơn!'],
  ['🏠 Về nhà','ただいま！','Tadaima!','Con về rồi!','おかえり！','Okaeri!','Mừng con về!'],
  ['⚽ Cùng chơi','いっしょにあそぼう！','Issho ni asobō!','Chơi cùng nhau nhé!','いいよ！','Ii yo!','Được thôi!'],
  ['🌙 Tạm biệt','またあした！','Mata ashita!','Hẹn mai gặp lại!','おやすみなさい。','Oyasuminasai.','Chúc ngủ ngon.'],
];

export const stories = [
  ['🐇 Thỏ và Rùa',
    ['うさぎとかめがきょうそうします。','Usagi to kame ga kyōsō shimasu.','Thỏ và Rùa thi chạy.'],
    ['うさぎははやいです。','Usagi wa hayai desu.','Thỏ chạy rất nhanh.'],
    ['うさぎはきのしたでねます。','Usagi wa ki no shita de nemasu.','Thỏ ngủ dưới gốc cây.'],
    ['かめはゆっくりあるきます。','Kame wa yukkuri arukimasu.','Rùa chậm rãi bước đi.'],
    ['かめがさきにゴールしました！','Kame ga saki ni gōru shimashita!','Rùa đã về đích trước!']],
  ['🌱 Hạt giống nhỏ',
    ['ちいさなたねがあります。','Chiisana tane ga arimasu.','Có một hạt giống nhỏ.'],
    ['あめがふります。','Ame ga furimasu.','Mưa rơi.'],
    ['たいようがでます。','Taiyō ga demasu.','Mặt trời ló dạng.'],
    ['めがでました！','Me ga demashita!','Hạt nảy mầm rồi!'],
    ['きれいなはながさきました。','Kirei na hana ga sakimashita.','Một bông hoa xinh đẹp đã nở.']],
];
