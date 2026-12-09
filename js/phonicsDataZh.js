// ============================================================
// Mình Study — 4 Thanh Điệu Pinyin & 10 Bài Hát Karaoke Tiếng Trung
// Đồng bộ chạy chữ từng âm tiết Hán tự + Pinyin theo nốt nhạc!
// ============================================================

export const FOUR_TONES_DEMO = [
  { tone: 1, mark: 'ˉ', syl: 'mā', hanzi: '妈', vi: 'Mẹ (cao đều, ngang bằng)', color: '#E11D48', bg: '#FFE4E6', speak: '妈，妈妈' },
  { tone: 2, mark: 'ˊ', syl: 'má', hanzi: '麻', vi: 'Cây gai (đi lên như dấu sắc)', color: '#16A34A', bg: '#DCFCE7', speak: '麻，芝麻' },
  { tone: 3, mark: 'ˇ', syl: 'mǎ', hanzi: '马', vi: 'Con ngựa (xuống rồi vòng lên)', color: '#2563EB', bg: '#DBEAFE', speak: '马，小马' },
  { tone: 4, mark: 'ˋ', syl: 'mà', hanzi: '骂', vi: 'Mắng (rơi nhanh, dứt khoát)', color: '#9333EA', bg: '#F3E8FF', speak: '大，大象' },
];

export const PINYIN_DECK = [
  { letter: 'a', sound: 'a (vận mẫu)', viCue: 'a — mở rộng miệng', word: '阿姨', pinyin: 'ā yí', vi: 'Cô / Dì', photo: '/assets/words/mom.jpg?v=37', emoji: '👩', bg: '#FFE6E6', chant: '啊，阿姨' },
  { letter: 'o', sound: 'o (vận mẫu)', viCue: 'ô tròn môi', word: '公鸡喔喔', pinyin: 'ō ō', vi: 'Tiếng gà gáy', photo: '/assets/words/chicken.jpg?v=37', emoji: '🐓', bg: '#FFF4CC', chant: '喔，公鸡喔喔叫' },
  { letter: 'e', sound: 'e (vận mẫu)', viCue: 'ơ — miệng thả lỏng', word: '白鹅', pinyin: 'bái é', vi: 'Chú ngỗng trắng', photo: '/assets/words/duck.jpg?v=37', emoji: '🦢', bg: '#E0F5FF', chant: '鹅，小白鹅' },
  { letter: 'i', sound: 'i (vận mẫu)', viCue: 'i — cười nhẹ', word: '衣服', pinyin: 'yī fu', vi: 'Quần áo xinh', photo: '/assets/words/shirt.jpg?v=37', emoji: '👕', bg: '#E8FAD8', chant: '衣，漂亮衣服' },
  { letter: 'u', sound: 'u (vận mẫu)', viCue: 'u — chu môi tròn', word: '乌龟', pinyin: 'wū guī', vi: 'Chú rùa nhỏ', photo: '/assets/words/turtle.jpg?v=37', emoji: '🐢', bg: '#DFF6FF', chant: '乌，小乌龟' },
  { letter: 'ü', sound: 'ü (vận mẫu)', viCue: 'uy — chu môi đọc i', word: '小鱼', pinyin: 'xiǎo yú', vi: 'Chú cá nhỏ', photo: '/assets/words/fish.jpg?v=37', emoji: '🐠', bg: '#E0F5FF', chant: '鱼，小鱼游泳' },
  { letter: 'b', sound: 'b (thanh mẫu)', viCue: 'p — không bật hơi', word: '爸爸', pinyin: 'bà ba', vi: 'Ba của con', photo: '/assets/words/dad.jpg?v=37', emoji: '👨', bg: '#FFECDC', chant: '爸，我爱爸爸' },
  { letter: 'p', sound: 'p (thanh mẫu)', viCue: 'ph — bật hơi mạnh', word: '苹果', pinyin: 'píng guǒ', vi: 'Quả táo đỏ', photo: '/assets/words/apple.jpg?v=37', emoji: '🍎', bg: '#FFE6E6', chant: '苹，红苹果' },
  { letter: 'm', sound: 'm (thanh mẫu)', viCue: 'mờ — khép hai môi', word: '妈妈', pinyin: 'mā ma', vi: 'Mẹ yêu thương', photo: '/assets/words/mom.jpg?v=37', emoji: '💖', bg: '#FFE5F1', chant: '妈，我爱妈妈' },
  { letter: 'f', sound: 'f (thanh mẫu)', viCue: 'phờ — răng chạm môi', word: '飞机', pinyin: 'fēi jī', vi: 'Máy bay bay cao', photo: '/assets/words/plane.jpg?v=37', emoji: '✈️', bg: '#DFF6FF', chant: '飞，大飞机' },
  { letter: 'd', sound: 'd (thanh mẫu)', viCue: 'tờ — không bật hơi', word: '大象', pinyin: 'dà xiàng', vi: 'Chú voi to', photo: '/assets/words/elephant.jpg?v=37', emoji: '🐘', bg: '#EEF8FF', chant: '大，大象' },
  { letter: 't', sound: 't (thanh mẫu)', viCue: 'thờ — bật hơi nhẹ', word: '兔子', pinyin: 'tù zi', vi: 'Chú thỏ trắng', photo: '/assets/words/rabbit.jpg?v=37', emoji: '🐰', bg: '#F2E7FF', chant: '兔，小白兔' },
  { letter: 'n', sound: 'n (thanh mẫu)', viCue: 'nờ — giống chữ n Việt', word: '牛奶', pinyin: 'niú nǎi', vi: 'Sữa bò tươi', photo: '/assets/words/milk.jpg?v=37', emoji: '🥛', bg: '#EEF8FF', chant: '牛，喝牛奶' },
  { letter: 'l', sound: 'l (thanh mẫu)', viCue: 'lờ — giống chữ l Việt', word: '老师', pinyin: 'lǎo shī', vi: 'Cô giáo hiền', photo: '/assets/words/teacher.jpg?v=37', emoji: '👩‍🏫', bg: '#FFF4CC', chant: '老，老师好' },
  { letter: 'g', sound: 'g (thanh mẫu)', viCue: 'cờ — không bật hơi', word: '小狗', pinyin: 'xiǎo gǒu', vi: 'Chú cún con', photo: '/assets/words/dog.jpg?v=37', emoji: '🐶', bg: '#FFECDC', chant: '狗，可爱小狗' },
  { letter: 'k', sound: 'k (thanh mẫu)', viCue: 'khờ — bật hơi mạnh', word: '开心', pinyin: 'kāi xīn', vi: 'Vui vẻ cười tươi', photo: '/assets/words/happy.jpg?v=37', emoji: '😄', bg: '#FFF7D6', chant: '开，我很开心' },
  { letter: 'h', sound: 'h (thanh mẫu)', viCue: 'hờ — nhẹ từ cổ họng', word: '猴子', pinyin: 'hóu zi', vi: 'Chú khỉ tinh nghịch', photo: '/assets/words/monkey.jpg?v=37', emoji: '🐵', bg: '#FFF0D6', chant: '猴，小猴子' },
  { letter: 'j', sound: 'j (thanh mẫu)', viCue: 'ch — đầu lưỡi nhẹ', word: '鸡蛋', pinyin: 'jī dàn', vi: 'Quả trứng gà', photo: '/assets/words/egg.jpg?v=37', emoji: '🥚', bg: '#FFF8E1', chant: '鸡，大鸡蛋' },
  { letter: 'q', sound: 'q (thanh mẫu)', viCue: 'ch — bật hơi rõ', word: '气球', pinyin: 'qì qiú', vi: 'Bong bóng bay', photo: '/assets/words/balloon.jpg?v=37', emoji: '🎈', bg: '#FFE4EC', chant: '气，彩色气球' },
  { letter: 'x', sound: 'x (thanh mẫu)', viCue: 'xờ — nhẹ như “xi”', word: '西瓜', pinyin: 'xī guā', vi: 'Dưa hấu ngọt', photo: '/assets/words/watermelon.jpg?v=37', emoji: '🍉', bg: '#E8FAD8', chant: '西，甜西瓜' },
  { letter: 'zh', sound: 'zh (uốn lưỡi)', viCue: 'tr — uốn đầu lưỡi', word: '小猪', pinyin: 'xiǎo zhū', vi: 'Chú heo hồng', photo: '/assets/words/pig.jpg?v=37', emoji: '🐷', bg: '#FFE5F1', chant: '猪，粉色小猪' },
  { letter: 'sh', sound: 'sh (uốn lưỡi)', viCue: 's — uốn đầu lưỡi', word: '狮子', pinyin: 'shī zi', vi: 'Chú sư tử', photo: '/assets/words/lion.jpg?v=37', emoji: '🦁', bg: '#FFF4CC', chant: '狮，大狮子' },
  { letter: 's', sound: 's (thanh mẫu)', viCue: 'xờ — thẳng lưỡi', word: '雨伞', pinyin: 'yǔ sǎn', vi: 'Cây dù xinh', photo: '/assets/words/umbrella.jpg?v=37', emoji: '☂️', bg: '#F2E7FF', chant: '伞，彩色雨伞' },
];

const N = {
  G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
};

export const KARAOKE_SONGS_ZH = [
  {
    id: 'zh_two_tigers',
    title: '两只老虎 (Liǎng Zhī Lǎo Hǔ)',
    viTitle: 'Hai Chú Hổ Nhỏ',
    emoji: '🐯',
    photo: '/assets/words/lion.jpg?v=37',
    category: 'animal',
    tag: 'Động vật',
    color: '#EA580C',
    bg: 'linear-gradient(135deg, #c2410c, #fb923c)',
    lines: [
      {
        en: '两只老虎，两只老虎，',
        pinyin: 'Liǎng zhī lǎo hǔ, liǎng zhī lǎo hǔ,',
        vi: 'Hai chú hổ nhỏ, hai chú hổ nhỏ,',
        notes: [[N.C4,0.38],[N.D4,0.38],[N.E4,0.38],[N.C4,0.42],[N.C4,0.38],[N.D4,0.38],[N.E4,0.38],[N.C4,0.46]],
        cues: [
          { text: '两', n: 1 }, { text: '只', n: 1 }, { text: '老', n: 1 }, { text: '虎，', n: 1 },
          { text: '两', n: 1 }, { text: '只', n: 1 }, { text: '老', n: 1 }, { text: '虎，', n: 1 },
        ],
      },
      {
        en: '跑得快，跑得快！',
        pinyin: 'Pǎo de kuài, pǎo de kuài!',
        vi: 'Chạy thật nhanh, chạy thật nhanh!',
        notes: [[N.E4,0.38],[N.F4,0.38],[N.G4,0.72],[N.E4,0.38],[N.F4,0.38],[N.G4,0.76]],
        cues: [
          { text: '跑', n: 1 }, { text: '得', n: 1 }, { text: '快，', n: 1 },
          { text: '跑', n: 1 }, { text: '得', n: 1 }, { text: '快！', n: 1 },
        ],
      },
      {
        en: '一只没有耳朵，一只没有尾巴，',
        pinyin: 'Yī zhī méi yǒu ěr duo, yī zhī méi yǒu wěi ba,',
        vi: 'Một bạn không có tai, một bạn không có đuôi,',
        notes: [[N.G4,0.24],[N.A4,0.24],[N.G4,0.24],[N.F4,0.24],[N.E4,0.38],[N.C4,0.44],[N.G4,0.24],[N.A4,0.24],[N.G4,0.24],[N.F4,0.24],[N.E4,0.38],[N.C4,0.48]],
        cues: [
          { text: '一', n: 1 }, { text: '只', n: 1 }, { text: '没', n: 1 }, { text: '有', n: 1 }, { text: '耳', n: 1 }, { text: '朵，', n: 1 },
          { text: '一', n: 1 }, { text: '只', n: 1 }, { text: '没', n: 1 }, { text: '有', n: 1 }, { text: '尾', n: 1 }, { text: '巴，', n: 1 },
        ],
      },
      {
        en: '真奇怪！真奇怪！',
        pinyin: 'Zhēn qí guài! Zhēn qí guài!',
        vi: 'Thật kỳ lạ! Thật ngộ nghĩnh quá!',
        notes: [[N.C4,0.4],[N.G3,0.4],[N.C4,0.75],[N.C4,0.4],[N.G3,0.4],[N.C4,0.8]],
        cues: [
          { text: '真', n: 1 }, { text: '奇', n: 1 }, { text: '怪！', n: 1 },
          { text: '真', n: 1 }, { text: '奇', n: 1 }, { text: '怪！', n: 1 },
        ],
      },
    ],
  },
  {
    id: 'zh_twinkle',
    title: '小星星 (Xiǎo Xīng Xing)',
    viTitle: 'Ngôi Sao Nhỏ Lấp Lánh',
    emoji: '⭐',
    photo: '/assets/words/star.jpg?v=37',
    category: 'classic',
    tag: 'Kinh điển',
    color: '#6366F1',
    bg: 'linear-gradient(135deg, #312e81, #4f46e5)',
    lines: [
      {
        en: '一闪一闪亮晶晶，',
        pinyin: 'Yī shǎn yī shǎn liàng jīng jīng,',
        vi: 'Nhấp nháy nhấp nháy sáng lung linh,',
        notes: [[N.C4,0.4],[N.C4,0.4],[N.G4,0.4],[N.G4,0.4],[N.A4,0.4],[N.A4,0.4],[N.G4,0.75]],
        cues: [
          { text: '一', n: 1 }, { text: '闪', n: 1 }, { text: '一', n: 1 }, { text: '闪', n: 1 },
          { text: '亮', n: 1 }, { text: '晶', n: 1 }, { text: '晶，', n: 1 },
        ],
      },
      {
        en: '满天都是小星星！',
        pinyin: 'Mǎn tiān dōu shì xiǎo xīng xing!',
        vi: 'Khắp bầu trời đầy những ngôi sao nhỏ!',
        notes: [[N.F4,0.4],[N.F4,0.4],[N.E4,0.4],[N.E4,0.4],[N.D4,0.4],[N.D4,0.4],[N.C4,0.75]],
        cues: [
          { text: '满', n: 1 }, { text: '天', n: 1 }, { text: '都', n: 1 }, { text: '是', n: 1 },
          { text: '小', n: 1 }, { text: '星', n: 1 }, { text: '星！', n: 1 },
        ],
      },
      {
        en: '挂在天空放光明，',
        pinyin: 'Guà zài tiān kōng fàng guāng míng,',
        vi: 'Treo trên bầu trời tỏa ánh sáng lung linh,',
        notes: [[N.G4,0.4],[N.G4,0.4],[N.F4,0.4],[N.F4,0.4],[N.E4,0.4],[N.E4,0.4],[N.D4,0.75]],
        cues: [
          { text: '挂', n: 1 }, { text: '在', n: 1 }, { text: '天', n: 1 }, { text: '空', n: 1 },
          { text: '放', n: 1 }, { text: '光', n: 1 }, { text: '明，', n: 1 },
        ],
      },
      {
        en: '好像许多小眼睛！',
        pinyin: 'Hǎo xiàng xǔ duō xiǎo yǎn jing!',
        vi: 'Giống như thật nhiều đôi mắt nhỏ xinh!',
        notes: [[N.G4,0.4],[N.G4,0.4],[N.F4,0.4],[N.F4,0.4],[N.E4,0.4],[N.E4,0.4],[N.D4,0.75]],
        cues: [
          { text: '好', n: 1 }, { text: '像', n: 1 }, { text: '许', n: 1 }, { text: '多', n: 1 },
          { text: '小', n: 1 }, { text: '眼', n: 1 }, { text: '睛！', n: 1 },
        ],
      },
    ],
  },
  {
    id: 'zh_birthday',
    title: '祝你生日快乐 (Shēng Rì Kuài Lè)',
    viTitle: 'Chúc Mừng Sinh Nhật Bé',
    emoji: '🎂',
    photo: '/assets/words/cake.jpg?v=37',
    category: 'classic',
    tag: 'Sinh nhật',
    color: '#E11D48',
    bg: 'linear-gradient(135deg, #be123c, #fb7185)',
    lines: [
      {
        en: '祝你生日快乐！',
        pinyin: 'Zhù nǐ shēng rì kuài lè!',
        vi: 'Chúc mừng sinh nhật của bé!',
        notes: [[N.G4,0.32],[N.G4,0.22],[N.A4,0.45],[N.G4,0.45],[N.C5,0.45],[N.B4,0.85]],
        cues: [
          { text: '祝', n: 1 }, { text: '你', n: 1 }, { text: '生', n: 1 }, { text: '日', n: 1 }, { text: '快', n: 1 }, { text: '乐！', n: 1 },
        ],
      },
      {
        en: '祝你生日快乐！',
        pinyin: 'Zhù nǐ shēng rì kuài lè!',
        vi: 'Chúc bé tuổi mới thật vui!',
        notes: [[N.G4,0.32],[N.G4,0.22],[N.A4,0.45],[N.G4,0.45],[N.D5,0.45],[N.C5,0.85]],
        cues: [
          { text: '祝', n: 1 }, { text: '你', n: 1 }, { text: '生', n: 1 }, { text: '日', n: 1 }, { text: '快', n: 1 }, { text: '乐！', n: 1 },
        ],
      },
      {
        en: '祝你生日快乐宝宝！',
        pinyin: 'Zhù nǐ shēng rì kuài lè bǎo bao!',
        vi: 'Chúc mừng sinh nhật bé cưng nha!',
        notes: [[N.G4,0.3],[N.G4,0.2],[N.G5,0.42],[N.E5,0.42],[N.C5,0.36],[N.B4,0.36],[N.A4,0.36],[N.A4,0.68]],
        cues: [
          { text: '祝', n: 1 }, { text: '你', n: 1 }, { text: '生', n: 1 }, { text: '日', n: 1 },
          { text: '快', n: 1 }, { text: '乐', n: 1 }, { text: '宝', n: 1 }, { text: '宝！', n: 1 },
        ],
      },
      {
        en: '祝你生日快乐！',
        pinyin: 'Zhù nǐ shēng rì kuài lè!',
        vi: 'Thổi nến ước điều hay nha!',
        notes: [[N.F5,0.32],[N.F5,0.22],[N.E5,0.45],[N.C5,0.45],[N.D5,0.45],[N.C5,0.9]],
        cues: [
          { text: '祝', n: 1 }, { text: '你', n: 1 }, { text: '生', n: 1 }, { text: '日', n: 1 }, { text: '快', n: 1 }, { text: '乐！', n: 1 },
        ],
      },
    ],
  },
  {
    id: 'zh_happy_clap',
    title: '幸福拍手歌 (Xìng Fú Pāi Shǒu Gē)',
    viTitle: 'Nếu Bé Vui Hãy Vỗ Tay',
    emoji: '👏',
    photo: '/assets/words/happy.jpg?v=37',
    category: 'action',
    tag: 'Vận động',
    color: '#D97706',
    bg: 'linear-gradient(135deg, #b45309, #f59e0b)',
    lines: [
      {
        en: '如果感到幸福你就拍拍手！',
        pinyin: 'Rú guǒ gǎn dào xìng fú nǐ jiù pāi pāi shǒu!',
        vi: 'Nếu cảm thấy vui vẻ bé hãy vỗ tay nào!',
        notes: [[N.C4,0.28],[N.C4,0.28],[N.F4,0.3],[N.F4,0.3],[N.F4,0.28],[N.F4,0.28],[N.F4,0.3],[N.F4,0.28],[N.E4,0.32],[N.F4,0.32],[N.G4,0.68]],
        cues: [
          { text: '如', n: 1 }, { text: '果', n: 1 }, { text: '感', n: 1 }, { text: '到', n: 1 }, { text: '幸', n: 1 }, { text: '福', n: 1 },
          { text: '你', n: 1 }, { text: '就', n: 1 }, { text: '拍', n: 1 }, { text: '拍', n: 1 }, { text: '手！', n: 1 },
        ],
      },
      {
        en: '如果感到幸福你就跺跺脚！',
        pinyin: 'Rú guǒ gǎn dào xìng fú nǐ jiù duò duò jiǎo!',
        vi: 'Nếu cảm thấy vui vẻ bé hãy giậm chân nè!',
        notes: [[N.C4,0.28],[N.C4,0.28],[N.G4,0.3],[N.G4,0.3],[N.G4,0.28],[N.G4,0.28],[N.G4,0.3],[N.G4,0.28],[N.F4,0.32],[N.G4,0.32],[N.A4,0.68]],
        cues: [
          { text: '如', n: 1 }, { text: '果', n: 1 }, { text: '感', n: 1 }, { text: '到', n: 1 }, { text: '幸', n: 1 }, { text: '福', n: 1 },
          { text: '你', n: 1 }, { text: '就', n: 1 }, { text: '跺', n: 1 }, { text: '跺', n: 1 }, { text: '脚！', n: 1 },
        ],
      },
      {
        en: '如果感到幸福你就眨眨眼！',
        pinyin: 'Rú guǒ gǎn dào xìng fú nǐ jiù zhǎ zhǎ yǎn!',
        vi: 'Nếu cảm thấy vui vẻ bé hãy nháy mắt xinh!',
        notes: [[N.A4,0.28],[N.A4,0.28],[N.B4,0.3],[N.B4,0.3],[N.B4,0.28],[N.B4,0.28],[N.A4,0.3],[N.G4,0.28],[N.G4,0.32],[N.F4,0.32],[N.E4,0.68]],
        cues: [
          { text: '如', n: 1 }, { text: '果', n: 1 }, { text: '感', n: 1 }, { text: '到', n: 1 }, { text: '幸', n: 1 }, { text: '福', n: 1 },
          { text: '你', n: 1 }, { text: '就', n: 1 }, { text: '眨', n: 1 }, { text: '眨', n: 1 }, { text: '眼！', n: 1 },
        ],
      },
      {
        en: '大家一起开开心心笑哈哈！',
        pinyin: 'Dà jiā yī qǐ kāi kāi xīn xīn xiào hā hā!',
        vi: 'Cả nhà cùng vui vẻ cười ha ha thật giòn!',
        notes: [[N.F4,0.3],[N.G4,0.3],[N.A4,0.3],[N.A4,0.3],[N.C5,0.32],[N.A4,0.3],[N.G4,0.3],[N.F4,0.3],[N.E4,0.32],[N.D4,0.32],[N.C4,0.75]],
        cues: [
          { text: '大', n: 1 }, { text: '家', n: 1 }, { text: '一', n: 1 }, { text: '起', n: 1 },
          { text: '开', n: 1 }, { text: '开', n: 1 }, { text: '心', n: 1 }, { text: '心', n: 1 },
          { text: '笑', n: 1 }, { text: '哈', n: 1 }, { text: '哈！', n: 1 },
        ],
      },
    ],
  },
  {
    id: 'zh_ducks',
    title: '数鸭子 (Shǔ Yā Zi)',
    viTitle: 'Đếm Chú Vịt Con',
    emoji: '🦆',
    photo: '/assets/words/duck.jpg?v=37',
    category: 'animal',
    tag: 'Động vật',
    color: '#0D9488',
    bg: 'linear-gradient(135deg, #0f766e, #2dd4bf)',
    lines: [
      {
        en: '门前大桥下，游过一群鸭，',
        pinyin: 'Mén qián dà qiáo xià, yóu guò yī qún yā,',
        vi: 'Dưới cây cầu trước cửa, có đàn vịt bơi qua,',
        notes: [[N.E4,0.32],[N.E4,0.32],[N.G4,0.34],[N.G4,0.34],[N.A4,0.52],[N.G4,0.32],[N.E4,0.32],[N.D4,0.32],[N.E4,0.32],[N.C4,0.64]],
        cues: [
          { text: '门', n: 1 }, { text: '前', n: 1 }, { text: '大', n: 1 }, { text: '桥', n: 1 }, { text: '下，', n: 1 },
          { text: '游', n: 1 }, { text: '过', n: 1 }, { text: '一', n: 1 }, { text: '群', n: 1 }, { text: '鸭，', n: 1 },
        ],
      },
      {
        en: '快来快来数一数，二四六七八！',
        pinyin: 'Kuài lái kuài lái shǔ yī shǔ, èr sì liù qī bā!',
        vi: 'Mau lại đây cùng đếm nào: hai, bốn, sáu, bảy, tám!',
        notes: [[N.G4,0.28],[N.G4,0.28],[N.A4,0.28],[N.G4,0.28],[N.E4,0.28],[N.D4,0.28],[N.E4,0.48],[N.G4,0.3],[N.A4,0.3],[N.G4,0.3],[N.E4,0.3],[N.D4,0.68]],
        cues: [
          { text: '快', n: 1 }, { text: '来', n: 1 }, { text: '快', n: 1 }, { text: '来', n: 1 },
          { text: '数', n: 1 }, { text: '一', n: 1 }, { text: '数，', n: 1 },
          { text: '二', n: 1 }, { text: '四', n: 1 }, { text: '六', n: 1 }, { text: '七', n: 1 }, { text: '八！', n: 1 },
        ],
      },
      {
        en: '嘎嘎嘎嘎，真呀真多呀！',
        pinyin: 'Gā gā gā gā, zhēn ya zhēn duō ya!',
        vi: 'Cạp cạp cạp cạp, thật nhiều vịt con quá!',
        notes: [[N.C5,0.32],[N.C5,0.32],[N.A4,0.32],[N.G4,0.48],[N.E4,0.32],[N.G4,0.32],[N.A4,0.32],[N.G4,0.32],[N.E4,0.64]],
        cues: [
          { text: '嘎', n: 1 }, { text: '嘎', n: 1 }, { text: '嘎', n: 1 }, { text: '嘎，', n: 1 },
          { text: '真', n: 1 }, { text: '呀', n: 1 }, { text: '真', n: 1 }, { text: '多', n: 1 }, { text: '呀！', n: 1 },
        ],
      },
      {
        en: '小小鸭子快乐游回家！',
        pinyin: 'Xiǎo xiǎo yā zi kuài lè yóu huí jiā!',
        vi: 'Các chú vịt con vui vẻ bơi về nhà!',
        notes: [[N.E4,0.32],[N.D4,0.32],[N.C4,0.32],[N.D4,0.32],[N.E4,0.34],[N.G4,0.34],[N.A4,0.34],[N.G4,0.34],[N.C5,0.75]],
        cues: [
          { text: '小', n: 1 }, { text: '小', n: 1 }, { text: '鸭', n: 1 }, { text: '子', n: 1 },
          { text: '快', n: 1 }, { text: '乐', n: 1 }, { text: '游', n: 1 }, { text: '回', n: 1 }, { text: '家！', n: 1 },
        ],
      },
    ],
  },
  {
    id: 'zh_baby_shark',
    title: '鲨鱼宝宝 (Shā Yú Bǎo Bao)',
    viTitle: 'Cá Mập Con Vui Nhộn',
    emoji: '🦈',
    photo: '/assets/words/shark.jpg?v=37',
    category: 'animal',
    tag: 'Động vật',
    color: '#0284C7',
    bg: 'linear-gradient(135deg, #0369a1, #0ea5e9)',
    lines: [
      {
        en: '鲨鱼宝宝，嘟嘟嘟嘟嘟！',
        pinyin: 'Shā yú bǎo bao, dū dū dū dū dū!',
        vi: 'Cá mập con nè, đu đu đu đu đu!',
        notes: [[N.D4,0.38],[N.E4,0.38],[N.G4,0.32],[N.G4,0.32],[N.G4,0.22],[N.G4,0.22],[N.G4,0.22],[N.G4,0.22],[N.G4,0.52]],
        cues: [
          { text: '鲨', n: 1 }, { text: '鱼', n: 1 }, { text: '宝', n: 1 }, { text: '宝，', n: 1 },
          { text: '嘟', n: 1 }, { text: '嘟', n: 1 }, { text: '嘟', n: 1 }, { text: '嘟', n: 1 }, { text: '嘟！', n: 1 },
        ],
      },
      {
        en: '鲨鱼妈妈，嘟嘟嘟嘟嘟！',
        pinyin: 'Shā yú mā ma, dū dū dū dū dū!',
        vi: 'Cá mập mẹ nè, đu đu đu đu đu!',
        notes: [[N.D4,0.38],[N.E4,0.38],[N.G4,0.32],[N.G4,0.32],[N.G4,0.22],[N.G4,0.22],[N.G4,0.22],[N.G4,0.22],[N.G4,0.52]],
        cues: [
          { text: '鲨', n: 1 }, { text: '鱼', n: 1 }, { text: '妈', n: 1 }, { text: '妈，', n: 1 },
          { text: '嘟', n: 1 }, { text: '嘟', n: 1 }, { text: '嘟', n: 1 }, { text: '嘟', n: 1 }, { text: '嘟！', n: 1 },
        ],
      },
      {
        en: '鲨鱼爸爸，嘟嘟嘟嘟嘟！',
        pinyin: 'Shā yú bà ba, dū dū dū dū dū!',
        vi: 'Cá mập ba nè, đu đu đu đu đu!',
        notes: [[N.D4,0.38],[N.E4,0.38],[N.G4,0.32],[N.G4,0.32],[N.G4,0.22],[N.G4,0.22],[N.G4,0.22],[N.G4,0.22],[N.G4,0.52]],
        cues: [
          { text: '鲨', n: 1 }, { text: '鱼', n: 1 }, { text: '爸', n: 1 }, { text: '爸，', n: 1 },
          { text: '嘟', n: 1 }, { text: '嘟', n: 1 }, { text: '嘟', n: 1 }, { text: '嘟', n: 1 }, { text: '嘟！', n: 1 },
        ],
      },
      {
        en: '一起游泳，开心回大海！',
        pinyin: 'Yī qǐ yóu yǒng, kāi xīn huí dà hǎi!',
        vi: 'Cùng nhau bơi lội, vui vẻ về đại dương!',
        notes: [[N.D4,0.34],[N.E4,0.34],[N.G4,0.36],[N.G4,0.36],[N.G4,0.3],[N.G4,0.3],[N.G4,0.3],[N.G4,0.3],[N.Fs4,0.72]],
        cues: [
          { text: '一', n: 1 }, { text: '起', n: 1 }, { text: '游', n: 1 }, { text: '泳，', n: 1 },
          { text: '开', n: 1 }, { text: '心', n: 1 }, { text: '回', n: 1 }, { text: '大', n: 1 }, { text: '海！', n: 1 },
        ],
      },
    ],
  },
  {
    id: 'zh_rainbow',
    title: '彩虹歌 (Cǎi Hóng Gē)',
    viTitle: 'Bài Hát Cầu Vồng Sắc Màu',
    emoji: '🌈',
    photo: '/assets/words/rainbow.jpg?v=37',
    category: 'classic',
    tag: 'Sắc màu',
    color: '#EC4899',
    bg: 'linear-gradient(135deg, #db2777, #f472b6)',
    lines: [
      {
        en: '红色黄色粉色绿色！',
        pinyin: 'Hóng sè huáng sè fěn sè lǜ sè!',
        vi: 'Màu đỏ, màu vàng, màu hồng, xanh lá!',
        notes: [[N.C4,0.36],[N.D4,0.32],[N.E4,0.36],[N.E4,0.32],[N.F4,0.36],[N.G4,0.36],[N.A4,0.36],[N.G4,0.68]],
        cues: [
          { text: '红', n: 1 }, { text: '色', n: 1 }, { text: '黄', n: 1 }, { text: '色', n: 1 },
          { text: '粉', n: 1 }, { text: '色', n: 1 }, { text: '绿', n: 1 }, { text: '色！', n: 1 },
        ],
      },
      {
        en: '紫色橙色还有蓝色！',
        pinyin: 'Zǐ sè chéng sè hái yǒu lán sè!',
        vi: 'Màu tím, màu cam và màu xanh dương!',
        notes: [[N.A4,0.34],[N.A4,0.32],[N.G4,0.34],[N.F4,0.32],[N.F4,0.34],[N.E4,0.34],[N.D4,0.38],[N.C4,0.7]],
        cues: [
          { text: '紫', n: 1 }, { text: '色', n: 1 }, { text: '橙', n: 1 }, { text: '色', n: 1 },
          { text: '还', n: 1 }, { text: '有', n: 1 }, { text: '蓝', n: 1 }, { text: '色！', n: 1 },
        ],
      },
      {
        en: '天上挂着美丽彩虹！',
        pinyin: 'Tiān shàng guà zhe měi lì cǎi hóng!',
        vi: 'Trên bầu trời treo chiếc cầu vồng xinh đẹp!',
        notes: [[N.E4,0.34],[N.F4,0.32],[N.G4,0.36],[N.A4,0.34],[N.C5,0.4],[N.A4,0.36],[N.G4,0.36],[N.E4,0.66]],
        cues: [
          { text: '天', n: 1 }, { text: '上', n: 1 }, { text: '挂', n: 1 }, { text: '着', n: 1 },
          { text: '美', n: 1 }, { text: '丽', n: 1 }, { text: '彩', n: 1 }, { text: '虹！', n: 1 },
        ],
      },
      {
        en: '宝宝一起唱彩虹歌！',
        pinyin: 'Bǎo bao yī qǐ chàng cǎi hóng gē!',
        vi: 'Bé cùng hát bài ca cầu vồng nha!',
        notes: [[N.F4,0.34],[N.E4,0.32],[N.D4,0.34],[N.G4,0.36],[N.G4,0.36],[N.A4,0.36],[N.B4,0.36],[N.C5,0.8]],
        cues: [
          { text: '宝', n: 1 }, { text: '宝', n: 1 }, { text: '一', n: 1 }, { text: '起', n: 1 },
          { text: '唱', n: 1 }, { text: '彩', n: 1 }, { text: '虹', n: 1 }, { text: '歌！', n: 1 },
        ],
      },
    ],
  },
  {
    id: 'zh_row_boat',
    title: '划小船 (Huá Xiǎo Chuán)',
    viTitle: 'Chèo Thuyền Nhẹ Nhàng',
    emoji: '⛵',
    photo: '/assets/words/boat.jpg?v=37',
    category: 'classic',
    tag: 'Kinh điển',
    color: '#2563EB',
    bg: 'linear-gradient(135deg, #1d4ed8, #60a5fa)',
    lines: [
      {
        en: '划呀划呀划小船，',
        pinyin: 'Huá ya huá ya huá xiǎo chuán,',
        vi: 'Chèo nào chèo nào chèo thuyền nhỏ,',
        notes: [[N.C4,0.42],[N.C4,0.34],[N.C4,0.42],[N.C4,0.34],[N.C4,0.36],[N.D4,0.28],[N.E4,0.68]],
        cues: [
          { text: '划', n: 1 }, { text: '呀', n: 1 }, { text: '划', n: 1 }, { text: '呀', n: 1 },
          { text: '划', n: 1 }, { text: '小', n: 1 }, { text: '船，', n: 1 },
        ],
      },
      {
        en: '轻轻漂在水面上。',
        pinyin: 'Qīng qīng piāo zài shuǐ miàn shàng.',
        vi: 'Trôi nhẹ nhàng trên mặt nước trong.',
        notes: [[N.E4,0.36],[N.D4,0.28],[N.E4,0.36],[N.F4,0.28],[N.G4,0.36],[N.G4,0.36],[N.G4,0.72]],
        cues: [
          { text: '轻', n: 1 }, { text: '轻', n: 1 }, { text: '漂', n: 1 }, { text: '在', n: 1 },
          { text: '水', n: 1 }, { text: '面', n: 1 }, { text: '上。', n: 1 },
        ],
      },
      {
        en: '开开心心笑眯眯，',
        pinyin: 'Kāi kāi xīn xīn xiào mī mī,',
        vi: 'Thật vui vẻ miệng cười tít mắt,',
        notes: [[N.C5,0.32],[N.C5,0.32],[N.G4,0.32],[N.G4,0.32],[N.E4,0.32],[N.E4,0.32],[N.C4,0.68]],
        cues: [
          { text: '开', n: 1 }, { text: '开', n: 1 }, { text: '心', n: 1 }, { text: '心', n: 1 },
          { text: '笑', n: 1 }, { text: '眯', n: 1 }, { text: '眯，', n: 1 },
        ],
      },
      {
        en: '像在美丽的梦里！',
        pinyin: 'Xiàng zài měi lì de mèng lǐ!',
        vi: 'Tựa như đang ở trong giấc mơ xinh!',
        notes: [[N.G4,0.36],[N.F4,0.28],[N.E4,0.36],[N.D4,0.28],[N.D4,0.3],[N.C4,0.36],[N.C4,0.8]],
        cues: [
          { text: '像', n: 1 }, { text: '在', n: 1 }, { text: '美', n: 1 }, { text: '丽', n: 1 },
          { text: '的', n: 1 }, { text: '梦', n: 1 }, { text: '里！', n: 1 },
        ],
      },
    ],
  },
  {
    id: 'zh_farm',
    title: '快乐小农场 (Kuài Lè Nóng Chǎng)',
    viTitle: 'Nông Trại Vui Vẻ',
    emoji: '🐮',
    photo: '/assets/words/cow.jpg?v=37',
    category: 'animal',
    tag: 'Động vật',
    color: '#16A34A',
    bg: 'linear-gradient(135deg, #15803d, #4ade80)',
    lines: [
      {
        en: '快乐农场真好玩，咿呀咿呀哟！',
        pinyin: 'Kuài lè nóng chǎng zhēn hǎo wán, yī yā yī yā yō!',
        vi: 'Nông trại vui vẻ thích quá đi, i-a i-a ô!',
        notes: [[N.C5,0.32],[N.C5,0.3],[N.C5,0.3],[N.G4,0.32],[N.A4,0.3],[N.A4,0.3],[N.G4,0.5],[N.E5,0.32],[N.E5,0.32],[N.D5,0.32],[N.D5,0.32],[N.C5,0.7]],
        cues: [
          { text: '快', n: 1 }, { text: '乐', n: 1 }, { text: '农', n: 1 }, { text: '场', n: 1 },
          { text: '真', n: 1 }, { text: '好', n: 1 }, { text: '玩，', n: 1 },
          { text: '咿', n: 1 }, { text: '呀', n: 1 }, { text: '咿', n: 1 }, { text: '呀', n: 1 }, { text: '哟！', n: 1 },
        ],
      },
      {
        en: '农场里面有奶牛，咿呀咿呀哟！',
        pinyin: 'Nóng chǎng lǐ miàn yǒu nǎi niú, yī yā yī yā yō!',
        vi: 'Trong nông trại có bạn bò sữa, i-a i-a ô!',
        notes: [[N.C5,0.32],[N.C5,0.3],[N.C5,0.3],[N.G4,0.32],[N.A4,0.3],[N.A4,0.3],[N.G4,0.5],[N.E5,0.32],[N.E5,0.32],[N.D5,0.32],[N.D5,0.32],[N.C5,0.7]],
        cues: [
          { text: '农', n: 1 }, { text: '场', n: 1 }, { text: '里', n: 1 }, { text: '面', n: 1 },
          { text: '有', n: 1 }, { text: '奶', n: 1 }, { text: '牛，', n: 1 },
          { text: '咿', n: 1 }, { text: '呀', n: 1 }, { text: '咿', n: 1 }, { text: '呀', n: 1 }, { text: '哟！', n: 1 },
        ],
      },
      {
        en: '这里哞哞叫，那里哞哞叫！',
        pinyin: 'Zhè lǐ mōu mōu jiào, nà lǐ mōu mōu jiào!',
        vi: 'Ở đây kêu ùm bò, ở kia kêu ùm bò!',
        notes: [[N.G4,0.26],[N.G4,0.26],[N.C5,0.32],[N.C5,0.32],[N.C5,0.5],[N.G4,0.26],[N.G4,0.26],[N.C5,0.32],[N.C5,0.32],[N.C5,0.6]],
        cues: [
          { text: '这', n: 1 }, { text: '里', n: 1 }, { text: '哞', n: 1 }, { text: '哞', n: 1 }, { text: '叫，', n: 1 },
          { text: '那', n: 1 }, { text: '里', n: 1 }, { text: '哞', n: 1 }, { text: '哞', n: 1 }, { text: '叫！', n: 1 },
        ],
      },
      {
        en: '小猫小狗一起玩，咿呀咿呀哟！',
        pinyin: 'Xiǎo māo xiǎo gǒu yī qǐ wán, yī yā yī yā yō!',
        vi: 'Mèo con cún con cùng chơi vui, i-a i-a ô!',
        notes: [[N.C5,0.32],[N.C5,0.3],[N.C5,0.3],[N.G4,0.32],[N.A4,0.3],[N.A4,0.3],[N.G4,0.5],[N.E5,0.32],[N.E5,0.32],[N.D5,0.32],[N.D5,0.32],[N.C5,0.75]],
        cues: [
          { text: '小', n: 1 }, { text: '猫', n: 1 }, { text: '小', n: 1 }, { text: '狗', n: 1 },
          { text: '一', n: 1 }, { text: '起', n: 1 }, { text: '玩，', n: 1 },
          { text: '咿', n: 1 }, { text: '呀', n: 1 }, { text: '咿', n: 1 }, { text: '呀', n: 1 }, { text: '哟！', n: 1 },
        ],
      },
    ],
  },
  {
    id: 'zh_rain',
    title: '小雨沙沙 (Xiǎo Yǔ Shā Shā)',
    viTitle: 'Mưa Nhỏ Rơi Rí Rách',
    emoji: '🌧️',
    photo: '/assets/words/rain.jpg?v=37',
    category: 'classic',
    tag: 'Thời tiết',
    color: '#0891B2',
    bg: 'linear-gradient(135deg, #0e7490, #38bdf8)',
    lines: [
      {
        en: '小雨小雨沙沙沙，',
        pinyin: 'Xiǎo yǔ xiǎo yǔ shā shā shā,',
        vi: 'Mưa nhỏ mưa nhỏ rơi rí rách,',
        notes: [[N.G4,0.38],[N.E4,0.38],[N.G4,0.38],[N.E4,0.38],[N.G4,0.34],[N.A4,0.34],[N.G4,0.68]],
        cues: [
          { text: '小', n: 1 }, { text: '雨', n: 1 }, { text: '小', n: 1 }, { text: '雨', n: 1 },
          { text: '沙', n: 1 }, { text: '沙', n: 1 }, { text: '沙，', n: 1 },
        ],
      },
      {
        en: '落在花园里滴答答！',
        pinyin: 'Luò zài huā yuán lǐ dī dā dā!',
        vi: 'Rơi trong vườn hoa tí tách vui tai!',
        notes: [[N.A4,0.34],[N.G4,0.32],[N.E4,0.34],[N.D4,0.34],[N.E4,0.34],[N.G4,0.32],[N.E4,0.32],[N.D4,0.68]],
        cues: [
          { text: '落', n: 1 }, { text: '在', n: 1 }, { text: '花', n: 1 }, { text: '园', n: 1 },
          { text: '里', n: 1 }, { text: '滴', n: 1 }, { text: '答', n: 1 }, { text: '答！', n: 1 },
        ],
      },
      {
        en: '花儿乐得张嘴巴，',
        pinyin: 'Huā ér lè de zhāng zuǐ ba,',
        vi: 'Bông hoa vui vẻ hé miệng cười,',
        notes: [[N.F4,0.34],[N.F4,0.34],[N.D4,0.34],[N.D4,0.34],[N.F4,0.36],[N.E4,0.34],[N.D4,0.68]],
        cues: [
          { text: '花', n: 1 }, { text: '儿', n: 1 }, { text: '乐', n: 1 }, { text: '得', n: 1 },
          { text: '张', n: 1 }, { text: '嘴', n: 1 }, { text: '巴，', n: 1 },
        ],
      },
      {
        en: '快快长大笑哈哈！',
        pinyin: 'Kuài kuài zhǎng dà xiào hā hā!',
        vi: 'Mau mau lớn lên cười ha ha nha!',
        notes: [[N.G4,0.38],[N.E4,0.36],[N.G4,0.36],[N.A4,0.36],[N.G4,0.34],[N.E4,0.34],[N.C4,0.8]],
        cues: [
          { text: '快', n: 1 }, { text: '快', n: 1 }, { text: '长', n: 1 }, { text: '大', n: 1 },
          { text: '笑', n: 1 }, { text: '哈', n: 1 }, { text: '哈！', n: 1 },
        ],
      },
    ],
  },
  {
    id: 'zh_find_friend',
    title: '找朋友 (Zhǎo Péng You)',
    viTitle: 'Tìm Bạn Thân Chơi Cùng',
    emoji: '🕺',
    photo: '/assets/words/dance.jpg?v=37',
    category: 'action',
    tag: 'Vận động',
    color: '#7C3AED',
    bg: 'linear-gradient(135deg, #6d28d9, #a78bfa)',
    lines: [
      {
        en: '找呀找呀找朋友，',
        pinyin: 'Zhǎo ya zhǎo ya zhǎo péng you,',
        vi: 'Tìm nào tìm nào tìm bạn thân,',
        notes: [[N.G4,0.34],[N.A4,0.32],[N.G4,0.34],[N.A4,0.32],[N.G4,0.36],[N.E4,0.36],[N.G4,0.68]],
        cues: [
          { text: '找', n: 1 }, { text: '呀', n: 1 }, { text: '找', n: 1 }, { text: '呀', n: 1 },
          { text: '找', n: 1 }, { text: '朋', n: 1 }, { text: '友，', n: 1 },
        ],
      },
      {
        en: '找到一个好朋友！',
        pinyin: 'Zhǎo dào yī gè hǎo péng you!',
        vi: 'Tìm thấy một người bạn thật tốt!',
        notes: [[N.C5,0.36],[N.A4,0.34],[N.G4,0.34],[N.E4,0.34],[N.D4,0.36],[N.E4,0.36],[N.G4,0.68]],
        cues: [
          { text: '找', n: 1 }, { text: '到', n: 1 }, { text: '一', n: 1 }, { text: '个', n: 1 },
          { text: '好', n: 1 }, { text: '朋', n: 1 }, { text: '友！', n: 1 },
        ],
      },
      {
        en: '敬个礼呀握握手，',
        pinyin: 'Jìng gè lǐ ya wò wò shǒu,',
        vi: 'Cúi chào lễ phép rồi bắt tay nhau,',
        notes: [[N.G4,0.34],[N.E4,0.32],[N.D4,0.34],[N.C4,0.34],[N.D4,0.36],[N.E4,0.36],[N.G4,0.68]],
        cues: [
          { text: '敬', n: 1 }, { text: '个', n: 1 }, { text: '礼', n: 1 }, { text: '呀', n: 1 },
          { text: '握', n: 1 }, { text: '握', n: 1 }, { text: '手，', n: 1 },
        ],
      },
      {
        en: '你是我的好朋友！',
        pinyin: 'Nǐ shì wǒ de hǎo péng you!',
        vi: 'Bạn là người bạn thân của con nè!',
        notes: [[N.A4,0.34],[N.G4,0.34],[N.E4,0.34],[N.D4,0.34],[N.E4,0.36],[N.D4,0.36],[N.C4,0.8]],
        cues: [
          { text: '你', n: 1 }, { text: '是', n: 1 }, { text: '我', n: 1 }, { text: '的', n: 1 },
          { text: '好', n: 1 }, { text: '朋', n: 1 }, { text: '友！', n: 1 },
        ],
      },
    ],
  },
];
