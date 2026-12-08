// ============================================================
// MinhStudy — Chương trình học Tiếng Anh từ mới bắt đầu cho bé Việt
// 6 Chặng (Units) • 20 Bài học • 70+ Từ vựng & Mẫu câu cơ bản
// ============================================================

export const AVATARS = [
  { id: 'minh_laugh', img: '/assets/images/minh-laugh.jpg', emoji: '😄', label: 'Bé Cười', bg: '#FFE5EC' },
  { id: 'minh_curious', img: '/assets/images/minh-curious.jpg', emoji: '👀', label: 'Bé Tò Mò', bg: '#DFF6FF' },
  { id: 'minh_jump', img: '/assets/images/minh-jump.jpg', emoji: '🦸', label: 'Siêu Nhân', bg: '#FFF4CC' },
  { id: 'minh_cheer', img: '/assets/images/minh-cheer.jpg', emoji: '💪', label: 'Bé Cố Lên', bg: '#E8FAD8' },
  { id: 'minh_think', img: '/assets/images/minh-think.jpg', emoji: '🤔', label: 'Bé Suy Nghĩ', bg: '#F2E7FF' },
  { id: 'panda', emoji: '🐼', label: 'Gấu Trúc', bg: '#E8F7EE' },
];

export const STICKERS = [
  { id: 'st_hello', emoji: '👋', name: 'Bé Chào Ngoan', en: 'Hello!', unlockUnit: 1, color: '#E8FAD8' },
  { id: 'st_abc', emoji: '🔤', name: 'Ngôi Sao ABC', en: 'A B C', unlockUnit: 1, color: '#FFF4CC' },
  { id: 'st_duck', emoji: '🐥', name: 'Bạn Thân MinhStudy', en: 'Duck', unlockUnit: 1, color: '#FFF3C4' },
  { id: 'st_rainbow', emoji: '🌈', name: 'Cầu Vồng Rực Rỡ', en: 'Rainbow', unlockUnit: 2, color: '#DFF6FF' },
  { id: 'st_palette', emoji: '🎨', name: 'Họa Sĩ Nhí', en: 'Colors', unlockUnit: 2, color: '#FFE4EC' },
  { id: 'st_count', emoji: '🖐️', name: 'Siêu Đếm Số', en: '1 2 3 4 5', unlockUnit: 2, color: '#EDE7FF' },
  { id: 'st_puppy', emoji: '🐶', name: 'Cún Con Vui Vẻ', en: 'Dog', unlockUnit: 3, color: '#FFECDC' },
  { id: 'st_lion', emoji: '🦁', name: 'Sư Tử Dũng Cảm', en: 'Lion', unlockUnit: 3, color: '#FFF4CC' },
  { id: 'st_elephant', emoji: '🐘', name: 'Voi Con Đáng Yêu', en: 'Elephant', unlockUnit: 3, color: '#DFF6FF' },
  { id: 'st_heart', emoji: '💖', name: 'Trái Tim Yêu Thương', en: 'I love Mom', unlockUnit: 4, color: '#FFE4EC' },
  { id: 'st_family', emoji: '👨‍👩‍👧‍👦', name: 'Gia Đình Hạnh Phúc', en: 'My Family', unlockUnit: 4, color: '#FFF0F5' },
  { id: 'st_apple', emoji: '🍎', name: 'Táo Đỏ Ngọt Lành', en: 'Apple', unlockUnit: 5, color: '#FFE6E6' },
  { id: 'st_cake', emoji: '🧁', name: 'Bánh Kem Thơm Ngon', en: 'Yummy!', unlockUnit: 5, color: '#F4E8FF' },
  { id: 'st_book', emoji: '📚', name: 'Bé Chăm Đọc Sách', en: 'Book', unlockUnit: 6, color: '#DFFCF3' },
  { id: 'st_sun', emoji: '☀️', name: 'Mặt Trời Tỏa Nắng', en: 'Sun', unlockUnit: 6, color: '#FFF7CC' },
  { id: 'st_trophy', emoji: '🏆', name: 'Quán Quân MinhStudy', en: 'Good job!', unlockUnit: 6, color: '#FFF3C4' },
  { id: 'st_photo_ai', emoji: '📸', name: 'Nhà Thám Hiểm Ảnh', en: 'Nice photo!', unlockUnit: 1, color: '#EDE7FF' },
  { id: 'st_talk_buddy', emoji: '🗣️', name: 'Bé Tự Tin Nói', en: 'Hello, MinhStudy!', unlockUnit: 1, color: '#DFFCF3' },
];

export const WORDS = {
  // --- CHẶNG 1: CHÀO HỎI & CHỮ CÁI ĐẦU TIÊN ---
  hello: {
    id: 'hello', en: 'Hello', vi: 'Xin chào', phonetic: 'hê-lô', ipa: '/həˈloʊ/',
    photo: '/assets/words/hello.jpg', emoji: '👋', bg: '#E8FAD8', tip: 'Vẫy tay chào bạn mới nhé!',
    exampleEn: 'Hello, MinhStudy!', exampleVi: 'Xin chào MinhStudy!'
  },
  hi: {
    id: 'hi', en: 'Hi', vi: 'Chào bạn', phonetic: 'hai', ipa: '/haɪ/',
    photo: '/assets/words/hi.jpg', emoji: '😊', bg: '#FFF4CC', tip: 'Cách chào ngắn thật thân thiện!',
    exampleEn: 'Hi, friend!', exampleVi: 'Chào bạn nhé!'
  },
  bye: {
    id: 'bye', en: 'Bye', vi: 'Tạm biệt', phonetic: 'bai', ipa: '/baɪ/',
    photo: '/assets/words/bye.jpg', emoji: '🙋', bg: '#DFF6FF', tip: 'Vẫy tay tạm biệt khi ra về!',
    exampleEn: 'Bye bye!', exampleVi: 'Tạm biệt nhé!'
  },
  thank_you: {
    id: 'thank_you', en: 'Thank you', vi: 'Cảm ơn', phonetic: 'thenh-kiu', ipa: '/ˈθæŋk juː/',
    photo: '/assets/words/thank_you.jpg', emoji: '🙏', bg: '#FFE4EC', tip: 'Bé ngoan luôn nói cảm ơn!',
    exampleEn: 'Thank you, Mom!', exampleVi: 'Con cảm ơn Mẹ!'
  },
  apple: {
    id: 'apple', en: 'Apple', vi: 'Quả táo', phonetic: 'áp-pồ', ipa: '/ˈæp.əl/',
    photo: '/assets/words/apple.jpg', emoji: '🍎', letter: 'A', bg: '#FFE6E6', tip: 'Chữ A — A is for Apple!',
    exampleEn: 'A red apple', exampleVi: 'Một quả táo đỏ'
  },
  ball: {
    id: 'ball', en: 'Ball', vi: 'Quả bóng', phonetic: 'bôl', ipa: '/bɔːl/',
    photo: '/assets/words/ball.jpg', emoji: '⚽', letter: 'B', bg: '#E6F4FF', tip: 'Chữ B — B is for Ball!',
    exampleEn: 'Kick the ball!', exampleVi: 'Đá quả bóng nào!'
  },
  cat: {
    id: 'cat', en: 'Cat', vi: 'Con mèo', phonetic: 'két', ipa: '/kæt/',
    photo: '/assets/words/cat.jpg', emoji: '🐱', letter: 'C', bg: '#FFF4CC', tip: 'Chữ C — Meo meo!',
    exampleEn: 'Cute little cat', exampleVi: 'Chú mèo nhỏ đáng yêu'
  },
  dog: {
    id: 'dog', en: 'Dog', vi: 'Con chó', phonetic: 'đóg', ipa: '/dɔːɡ/',
    photo: '/assets/words/dog.jpg', emoji: '🐶', letter: 'D', bg: '#FFECDC', tip: 'Chữ D — Gâu gâu!',
    exampleEn: 'Happy dog', exampleVi: 'Chú cún vui vẻ'
  },
  egg: {
    id: 'egg', en: 'Egg', vi: 'Quả trứng', phonetic: 'ég', ipa: '/eɡ/',
    photo: '/assets/words/egg.jpg', emoji: '🥚', letter: 'E', bg: '#FFF8E1', tip: 'Chữ E — E is for Egg!',
    exampleEn: 'One white egg', exampleVi: 'Một quả trứng trắng'
  },
  fish: {
    id: 'fish', en: 'Fish', vi: 'Con cá', phonetic: 'phít-s', ipa: '/fɪʃ/',
    photo: '/assets/words/fish.jpg', emoji: '🐠', letter: 'F', bg: '#DFF6FF', tip: 'Chữ F — Cá bơi dưới nước!',
    exampleEn: 'Swim like a fish', exampleVi: 'Bơi như chú cá'
  },
  duck: {
    id: 'duck', en: 'Duck', vi: 'Con vịt', phonetic: 'đắc', ipa: '/dʌk/',
    photo: '/assets/words/duck.jpg', emoji: '🦆', letter: 'D', bg: '#E8FAD8', tip: 'Quạc quạc! Giống bạn MinhStudy nè!',
    exampleEn: 'Yellow duck', exampleVi: 'Chú vịt màu vàng'
  },
  frog: {
    id: 'frog', en: 'Frog', vi: 'Con ếch', phonetic: 'phờ-róg', ipa: '/frɔːɡ/',
    photo: '/assets/words/frog.jpg', emoji: '🐸', letter: 'F', bg: '#E2F9D4', tip: 'Ếch xanh nhảy cao quá!',
    exampleEn: 'Green frog', exampleVi: 'Chú ếch màu xanh'
  },

  // --- CHẶNG 2: MÀU SẮC & SỐ ĐẾM ---
  red: {
    id: 'red', en: 'Red', vi: 'Màu đỏ', phonetic: 'rét', ipa: '/red/',
    emoji: '❤️', swatch: '#FF4B4B', bg: '#FFE8E8', tip: 'Đỏ rực rỡ như quả táo!',
    exampleEn: 'Red apple', exampleVi: 'Táo màu đỏ'
  },
  blue: {
    id: 'blue', en: 'Blue', vi: 'Màu xanh dương', phonetic: 'bờ-lu', ipa: '/bluː/',
    emoji: '💙', swatch: '#1CB0F6', bg: '#E0F5FF', tip: 'Xanh như bầu trời cao!',
    exampleEn: 'Blue sky', exampleVi: 'Bầu trời xanh'
  },
  yellow: {
    id: 'yellow', en: 'Yellow', vi: 'Màu vàng', phonetic: 'dê-lâu', ipa: '/ˈjɛl.oʊ/',
    emoji: '💛', swatch: '#FFC800', bg: '#FFF7D6', tip: 'Vàng tươi như bạn MinhStudy!',
    exampleEn: 'Yellow sun', exampleVi: 'Mặt trời màu vàng'
  },
  green: {
    id: 'green', en: 'Green', vi: 'Màu xanh lá', phonetic: 'gờ-rin', ipa: '/ɡriːn/',
    emoji: '💚', swatch: '#58CC02', bg: '#E8FAD8', tip: 'Xanh mát như chiếc lá cây!',
    exampleEn: 'Green tree', exampleVi: 'Cây xanh lá'
  },
  orange_color: {
    id: 'orange_color', en: 'Orange', vi: 'Màu cam', phonetic: 'ó-rình', ipa: '/ˈɔːr.ɪndʒ/',
    emoji: '🧡', swatch: '#FF9600', bg: '#FFF0D6', tip: 'Màu cam tươi tắn!',
    exampleEn: 'Orange ball', exampleVi: 'Quả bóng màu cam'
  },
  pink: {
    id: 'pink', en: 'Pink', vi: 'Màu hồng', phonetic: 'ping-k', ipa: '/pɪŋk/',
    emoji: '🩷', swatch: '#FF6FAE', bg: '#FFE5F1', tip: 'Hồng ngọt ngào đáng yêu!',
    exampleEn: 'Pink flower', exampleVi: 'Bông hoa màu hồng'
  },
  purple: {
    id: 'purple', en: 'Purple', vi: 'Màu tím', phonetic: 'pơ-pồ', ipa: '/ˈpɜːr.pəl/',
    emoji: '💜', swatch: '#A560E8', bg: '#F2E7FF', tip: 'Tím mộng mơ như chùm nho!',
    exampleEn: 'Purple grape', exampleVi: 'Chùm nho màu tím'
  },
  white: {
    id: 'white', en: 'White', vi: 'Màu trắng', phonetic: 'goai-t', ipa: '/waɪt/',
    emoji: '🤍', swatch: '#FFFFFF', swatchBorder: '#CBD5E1', bg: '#F3F6FA', tip: 'Trắng tinh như đám mây!',
    exampleEn: 'White cloud', exampleVi: 'Đám mây màu trắng'
  },
  one: {
    id: 'one', en: 'One', vi: 'Số 1', phonetic: 'oăn', ipa: '/wʌn/',
    emoji: '1️⃣', count: 1, countIcon: '⭐', bg: '#FFF4CC', tip: 'Giơ 1 ngón tay lên nào!',
    exampleEn: 'One star', exampleVi: 'Một ngôi sao'
  },
  two: {
    id: 'two', en: 'Two', vi: 'Số 2', phonetic: 'tu', ipa: '/tuː/',
    emoji: '2️⃣', count: 2, countIcon: '🍎', bg: '#FFE6E6', tip: 'Đếm 1, 2 nhé bé!',
    exampleEn: 'Two apples', exampleVi: 'Hai quả táo'
  },
  three: {
    id: 'three', en: 'Three', vi: 'Số 3', phonetic: 'thờ-ri', ipa: '/θriː/',
    emoji: '3️⃣', count: 3, countIcon: '🐥', bg: '#E8FAD8', tip: 'Ba chú vịt con!',
    exampleEn: 'Three ducks', exampleVi: 'Ba chú vịt'
  },
  four: {
    id: 'four', en: 'Four', vi: 'Số 4', phonetic: 'pho', ipa: '/fɔːr/',
    emoji: '4️⃣', count: 4, countIcon: '🎈', bg: '#DFF6FF', tip: 'Bốn quả bóng bay!',
    exampleEn: 'Four balls', exampleVi: 'Bốn quả bóng'
  },
  five: {
    id: 'five', en: 'Five', vi: 'Số 5', phonetic: 'phai-v', ipa: '/faɪv/',
    emoji: '5️⃣', count: 5, countIcon: '🌟', bg: '#F2E7FF', tip: 'Đập tay High Five 🖐️!',
    exampleEn: 'High five!', exampleVi: 'Đập tay nào!'
  },

  // --- CHẶNG 3: VƯƠNG QUỐC ĐỘNG VẬT ---
  bird: {
    id: 'bird', en: 'Bird', vi: 'Con chim', phonetic: 'bớt-đ', ipa: '/bɜːrd/',
    photo: '/assets/words/bird.jpg', emoji: '🐦', bg: '#DFF6FF', tip: 'Chíp chíp! Chim bay trên trời!',
    exampleEn: 'Little blue bird', exampleVi: 'Chú chim nhỏ màu xanh'
  },
  pig: {
    id: 'pig', en: 'Pig', vi: 'Con heo', phonetic: 'píg', ipa: '/pɪɡ/',
    photo: '/assets/words/pig.jpg', emoji: '🐷', bg: '#FFE5F1', tip: 'Ủn ỉn! Chú heo hồng mũm mĩm!',
    exampleEn: 'Pink pig', exampleVi: 'Chú heo màu hồng'
  },
  cow: {
    id: 'cow', en: 'Cow', vi: 'Con bò', phonetic: 'cao', ipa: '/kaʊ/',
    photo: '/assets/words/cow.jpg', emoji: '🐮', bg: '#F3F6FA', tip: 'Ùm bò! Bò cho bé uống sữa!',
    exampleEn: 'Happy cow', exampleVi: 'Chú bò vui vẻ'
  },
  chicken: {
    id: 'chicken', en: 'Chicken', vi: 'Con gà', phonetic: 'chíc-kần', ipa: '/ˈtʃɪk.ɪn/',
    photo: '/assets/words/chicken.jpg', emoji: '🐔', bg: '#FFF4CC', tip: 'Cục tác cục tác!',
    exampleEn: 'Little chicken', exampleVi: 'Chú gà nhỏ'
  },
  lion: {
    id: 'lion', en: 'Lion', vi: 'Con sư tử', phonetic: 'lai-ần', ipa: '/ˈlaɪ.ən/',
    photo: '/assets/words/lion.jpg', emoji: '🦁', bg: '#FFECDC', tip: 'Gầm gừ! Vua của rừng xanh!',
    exampleEn: 'Big lion', exampleVi: 'Chú sư tử to lớn'
  },
  elephant: {
    id: 'elephant', en: 'Elephant', vi: 'Con voi', phonetic: 'é-lơ-phần', ipa: '/ˈel.ɪ.fənt/',
    photo: '/assets/words/elephant.jpg', emoji: '🐘', bg: '#E6F4FF', tip: 'Voi có chiếc vòi thật dài!',
    exampleEn: 'Cute elephant', exampleVi: 'Chú voi đáng yêu'
  },
  monkey: {
    id: 'monkey', en: 'Monkey', vi: 'Con khỉ', phonetic: 'măng-ki', ipa: '/ˈmʌŋ.ki/',
    photo: '/assets/words/monkey.jpg', emoji: '🐵', bg: '#FFF0D6', tip: 'Khỉ con thích ăn chuối lắm!',
    exampleEn: 'Funny monkey', exampleVi: 'Chú khỉ tinh nghịch'
  },
  rabbit: {
    id: 'rabbit', en: 'Rabbit', vi: 'Con thỏ', phonetic: 'rá-bịt', ipa: '/ˈræb.ɪt/',
    photo: '/assets/words/rabbit.jpg', emoji: '🐰', bg: '#FFE4EC', tip: 'Thỏ trắng có đôi tai dài!',
    exampleEn: 'White rabbit', exampleVi: 'Chú thỏ màu trắng'
  },

  // --- CHẶNG 4: GIA ĐÌNH THÂN YÊU ---
  mom: {
    id: 'mom', en: 'Mom', vi: 'Mẹ', phonetic: 'mom', ipa: '/mɑːm/',
    photo: '/assets/words/mom.jpg', emoji: '👩', bg: '#FFE4EC', tip: 'Người mẹ dịu hiền yêu bé nhất!',
    exampleEn: 'I love Mom', exampleVi: 'Con yêu Mẹ'
  },
  dad: {
    id: 'dad', en: 'Dad', vi: 'Ba', phonetic: 'đát', ipa: '/dæd/',
    photo: '/assets/words/dad.jpg', emoji: '👨', bg: '#E0F5FF', tip: 'Ba luôn chơi đùa cùng bé nè!',
    exampleEn: 'I love Dad', exampleVi: 'Con yêu Ba'
  },
  baby: {
    id: 'baby', en: 'Baby', vi: 'Em bé', phonetic: 'bây-bi', ipa: '/ˈbeɪ.bi/',
    photo: '/assets/words/baby.jpg', emoji: '👶', bg: '#FFF4CC', tip: 'Em bé nhỏ xíu dễ thương quá trời!',
    exampleEn: 'Cute baby', exampleVi: 'Em bé dễ thương'
  },
  family: {
    id: 'family', en: 'Family', vi: 'Gia đình', phonetic: 'phe-mơ-li', ipa: '/ˈfæm.əl.i/',
    photo: '/assets/words/family.jpg', emoji: '👨‍👩‍👧‍👦', bg: '#FFEAF2', tip: 'Cả nhà mình thương nhau lắm nha!',
    exampleEn: 'My happy family', exampleVi: 'Gia đình hạnh phúc của bé'
  },
  grandma: {
    id: 'grandma', en: 'Grandma', vi: 'Bà Nội / Bà Ngoại', phonetic: 'gờ-ren-ma', ipa: '/ˈɡræn.mɑː/',
    photo: '/assets/words/grandma.jpg', emoji: '👵', bg: '#F2E7FF', tip: 'Bà hay kể chuyện cổ tích cho bé nghe nè!',
    exampleEn: 'Hello, Grandma!', exampleVi: 'Con chào Bà nha!'
  },
  grandpa: {
    id: 'grandpa', en: 'Grandpa', vi: 'Ông Nội / Ông Ngoại', phonetic: 'gờ-ren-pa', ipa: '/ˈɡræn.pɑː/',
    photo: '/assets/words/grandpa.jpg', emoji: '👴', bg: '#E8FAD8', tip: 'Ông hiền hậu cười thật tươi luôn!',
    exampleEn: 'Hello, Grandpa!', exampleVi: 'Con chào Ông nha!'
  },
  brother: {
    id: 'brother', en: 'Brother', vi: 'Anh / Em trai', phonetic: 'bờ-ra-đơ', ipa: '/ˈbrʌð.ər/',
    photo: '/assets/words/brother.jpg', emoji: '👦', bg: '#DFF6FF', tip: 'Anh em trai chơi thật vui!',
    exampleEn: 'My brother', exampleVi: 'Anh trai của mình'
  },
  sister: {
    id: 'sister', en: 'Sister', vi: 'Chị / Em gái', phonetic: 'xít-xtơ', ipa: '/ˈsɪs.tər/',
    photo: '/assets/words/sister.jpg', emoji: '👧', bg: '#FFE5F1', tip: 'Chị em gái thật dịu dàng!',
    exampleEn: 'My sister', exampleVi: 'Chị gái của mình'
  },

  // --- CHẶNG 5: TRÁI CÂY & MÓN NGON ---
  banana: {
    id: 'banana', en: 'Banana', vi: 'Quả chuối', phonetic: 'bơ-na-nơ', ipa: '/bəˈnæn.ə/',
    photo: '/assets/words/banana.jpg', emoji: '🍌', bg: '#FFF7D6', tip: 'Chuối chín vàng thơm ngọt!',
    exampleEn: 'Yellow banana', exampleVi: 'Quả chuối màu vàng'
  },
  orange_fruit: {
    id: 'orange_fruit', en: 'Orange', vi: 'Quả cam', phonetic: 'ó-rình', ipa: '/ˈɔːr.ɪndʒ/',
    photo: '/assets/words/orange_fruit.jpg', emoji: '🍊', bg: '#FFF0D6', tip: 'Quả cam có nhiều vitamin C!',
    exampleEn: 'Sweet orange', exampleVi: 'Quả cam ngọt'
  },
  grape: {
    id: 'grape', en: 'Grape', vi: 'Quả nho', phonetic: 'gờ-rếp', ipa: '/ɡreɪp/',
    photo: '/assets/words/grape.jpg', emoji: '🍇', bg: '#F2E7FF', tip: 'Chùm nho tím mọng nước!',
    exampleEn: 'Purple grape', exampleVi: 'Nho màu tím'
  },
  watermelon: {
    id: 'watermelon', en: 'Watermelon', vi: 'Dưa hấu', phonetic: 'o-tơ-me-lần', ipa: '/ˈwɔː.tər.mel.ən/',
    photo: '/assets/words/watermelon.jpg', emoji: '🍉', bg: '#E8FAD8', tip: 'Dưa hấu mát lạnh ngày hè!',
    exampleEn: 'Yummy watermelon', exampleVi: 'Dưa hấu ngon tuyệt'
  },
  milk: {
    id: 'milk', en: 'Milk', vi: 'Sữa', phonetic: 'miu-k', ipa: '/mɪlk/',
    photo: '/assets/words/milk.jpg', emoji: '🥛', bg: '#F3F6FA', tip: 'Uống sữa mỗi ngày để cao lớn!',
    exampleEn: 'I like milk', exampleVi: 'Bé thích uống sữa'
  },
  water: {
    id: 'water', en: 'Water', vi: 'Nước uống', phonetic: 'o-tơ', ipa: '/ˈwɔː.tər/',
    photo: '/assets/words/water.jpg', emoji: '💧', bg: '#DFF6FF', tip: 'Uống đủ nước cho khỏe mạnh!',
    exampleEn: 'Drink water', exampleVi: 'Uống nước nào'
  },
  cake: {
    id: 'cake', en: 'Cake', vi: 'Bánh kem', phonetic: 'kếch', ipa: '/keɪk/',
    photo: '/assets/words/cake.jpg', emoji: '🎂', bg: '#FFE5F1', tip: 'Bánh sinh nhật ngon quá!',
    exampleEn: 'Birthday cake', exampleVi: 'Bánh sinh nhật'
  },
  bread: {
    id: 'bread', en: 'Bread', vi: 'Bánh mì', phonetic: 'bờ-rét', ipa: '/bred/',
    photo: '/assets/words/bread.jpg', emoji: '🍞', bg: '#FFECDC', tip: 'Bánh mì thơm lừng buổi sáng!',
    exampleEn: 'Warm bread', exampleVi: 'Bánh mì nóng hổi'
  },

  // --- CHẶNG 6: ĐỒ VẬT QUANH BÉ & CẢM XÚC ---
  book: {
    id: 'book', en: 'Book', vi: 'Quyển sách', phonetic: 'búc', ipa: '/bʊk/',
    photo: '/assets/words/book.jpg', emoji: '📖', bg: '#DFFCF3', tip: 'Mở sách ra xem nhiều tranh đẹp!',
    exampleEn: 'Read a book', exampleVi: 'Đọc một quyển sách'
  },
  pencil: {
    id: 'pencil', en: 'Pencil', vi: 'Bút chì', phonetic: 'pen-xồ', ipa: '/ˈpen.səl/',
    photo: '/assets/words/pencil.jpg', emoji: '✏️', bg: '#FFF7D6', tip: 'Bé cầm bút chì tập vẽ nhé!',
    exampleEn: 'Yellow pencil', exampleVi: 'Bút chì màu vàng'
  },
  bag: {
    id: 'bag', en: 'Bag', vi: 'Cặp sách / Ba lô', phonetic: 'bég', ipa: '/bæɡ/',
    photo: '/assets/words/bag.jpg', emoji: '🎒', bg: '#FFE6E6', tip: 'Đeo ba lô đi học thôi nào!',
    exampleEn: 'My school bag', exampleVi: 'Ba lô đi học của bé'
  },
  star: {
    id: 'star', en: 'Star', vi: 'Ngôi sao', phonetic: 'xờ-ta', ipa: '/stɑːr/',
    photo: '/assets/words/star.jpg', emoji: '⭐', bg: '#FFF4CC', tip: 'Ngôi sao lấp lánh trên trời!',
    exampleEn: 'Little star', exampleVi: 'Ngôi sao nhỏ'
  },
  sun: {
    id: 'sun', en: 'Sun', vi: 'Mặt trời', phonetic: 'xăn', ipa: '/sʌn/',
    photo: '/assets/words/sun.jpg', emoji: '☀️', bg: '#FFF4CC', tip: 'Ông mặt trời tỏa nắng ấm áp!',
    exampleEn: 'Sunny day', exampleVi: 'Ngày nắng đẹp'
  },
  moon: {
    id: 'moon', en: 'Moon', vi: 'Mặt trăng', phonetic: 'mun', ipa: '/muːn/',
    photo: '/assets/words/moon.jpg', emoji: '🌙', bg: '#EDE7FF', tip: 'Chị Hằng và ánh trăng buổi tối!',
    exampleEn: 'Good night, moon!', exampleVi: 'Chúc mặt trăng ngủ ngon!'
  },
  tree: {
    id: 'tree', en: 'Tree', vi: 'Cái cây', phonetic: 'chờ-ri', ipa: '/triː/',
    photo: '/assets/words/tree.jpg', emoji: '🌳', bg: '#E8FAD8', tip: 'Cây xanh cho bóng mát!',
    exampleEn: 'Big green tree', exampleVi: 'Cái cây xanh to lớn'
  },
  flower: {
    id: 'flower', en: 'Flower', vi: 'Bông hoa', phonetic: 'phờ-lao-ơ', ipa: '/ˈflaʊ.ər/',
    photo: '/assets/words/flower.jpg', emoji: '🌸', bg: '#FFE5F1', tip: 'Bông hoa nở thơm ngát!',
    exampleEn: 'Pretty flower', exampleVi: 'Bông hoa thật xinh'
  },
  happy: {
    id: 'happy', en: 'Happy', vi: 'Vui vẻ', phonetic: 'hép-pi', ipa: '/ˈhæp.i/',
    photo: '/assets/words/happy.jpg', emoji: '😄', bg: '#FFF7D6', tip: 'Cười thật tươi khi vui vẻ nhé!',
    exampleEn: 'I am happy!', exampleVi: 'Bé thật vui vẻ!'
  },
  sad: {
    id: 'sad', en: 'Sad', vi: 'Buồn', phonetic: 'xát', ipa: '/sæd/',
    photo: '/assets/words/sad.jpg', emoji: '😢', bg: '#E0F5FF', tip: 'Đừng buồn nhé, có MinhStudy ở đây!',
    exampleEn: 'Don’t be sad', exampleVi: 'Đừng buồn nhé'
  },
  sleepy: {
    id: 'sleepy', en: 'Sleepy', vi: 'Buồn ngủ', phonetic: 'xờ-líp-pi', ipa: '/ˈsliː.pi/',
    photo: '/assets/words/sleepy.jpg', emoji: '😴', bg: '#EDE7FF', tip: 'Đến giờ đi ngủ sớm rồi!',
    exampleEn: 'I am sleepy', exampleVi: 'Bé buồn ngủ rồi'
  },
  good_job: {
    id: 'good_job', en: 'Good job', vi: 'Giỏi lắm!', phonetic: 'gút chóp', ipa: '/ɡʊd dʒɑːb/',
    photo: '/assets/words/good_job.jpg', emoji: '🌟', bg: '#E8FAD8', tip: 'Khen bé khi bé làm thật tốt!',
    exampleEn: 'Good job, baby!', exampleVi: 'Bé giỏi quá đi!'
  },
};

export const UNITS = [
  {
    id: 'unit_1',
    number: 1,
    title: 'Chặng 1: Xin chào & Chữ cái ABC',
    shortTitle: 'Xin chào & ABC',
    subtitle: 'Bé học chào hỏi lịch sự và những chữ cái đầu tiên',
    color: '#58CC02',
    colorDark: '#46A302',
    colorSoft: '#E8FAD8',
    banner: '/assets/images/unit-greetings.jpg',
    chestStickerId: 'st_duck',
    lessons: [
      {
        id: 'u1_l1',
        title: 'Chào hỏi cơ bản',
        icon: '👋',
        xp: 20,
        stickerId: 'st_hello',
        wordIds: ['hello', 'hi', 'bye', 'thank_you'],
        phrases: [
          { vi: 'Xin chào MinhStudy!', tokens: ['Hello', 'MinhStudy'], distractors: ['Bye', 'Cat'], emoji: '🐥👋' },
        ],
      },
      {
        id: 'u1_l2',
        title: 'Chữ cái A - B - C - D',
        icon: '🔤',
        xp: 20,
        stickerId: 'st_abc',
        wordIds: ['apple', 'ball', 'cat', 'dog'],
        phrases: [],
      },
      {
        id: 'u1_l3',
        title: 'Khám phá E - F và bạn Vịt',
        icon: '🦆',
        xp: 25,
        wordIds: ['egg', 'fish', 'duck', 'frog'],
        phrases: [],
      },
      {
        id: 'u1_l4',
        title: 'Ôn tập Chặng 1',
        icon: '🏆',
        isReview: true,
        xp: 30,
        wordIds: ['hello', 'thank_you', 'apple', 'cat', 'duck', 'fish'],
        phrases: [
          { vi: 'Cảm ơn nhé!', tokens: ['Thank', 'you'], distractors: ['Hello', 'Egg'], emoji: '🙏✨' },
        ],
      },
    ],
  },
  {
    id: 'unit_2',
    number: 2,
    title: 'Chặng 2: Màu sắc & Số đếm',
    shortTitle: 'Màu sắc & Đếm số',
    subtitle: 'Nhận biết cầu vồng sắc màu và tập đếm từ 1 đến 5',
    color: '#1CB0F6',
    colorDark: '#1389C4',
    colorSoft: '#DFF6FF',
    banner: '/assets/images/unit-colors.jpg',
    chestStickerId: 'st_count',
    lessons: [
      {
        id: 'u2_l1',
        title: '4 Màu sắc cơ bản',
        icon: '🌈',
        xp: 20,
        stickerId: 'st_rainbow',
        wordIds: ['red', 'blue', 'yellow', 'green'],
        phrases: [],
      },
      {
        id: 'u2_l2',
        title: 'Thêm nhiều màu xinh',
        icon: '🎨',
        xp: 20,
        stickerId: 'st_palette',
        wordIds: ['orange_color', 'pink', 'purple', 'white'],
        phrases: [],
      },
      {
        id: 'u2_l3',
        title: 'Tập đếm 1 đến 5',
        icon: '🖐️',
        xp: 25,
        wordIds: ['one', 'two', 'three', 'four', 'five'],
        phrases: [],
      },
      {
        id: 'u2_l4',
        title: 'Ghép màu & số đếm',
        icon: '⭐',
        isReview: true,
        xp: 30,
        wordIds: ['red', 'blue', 'yellow', 'one', 'two', 'three'],
        phrases: [
          { vi: 'Một quả táo đỏ', tokens: ['One', 'red', 'apple'], distractors: ['Blue', 'Five'], emoji: '🍎' },
          { vi: 'Hai chú vịt vàng', tokens: ['Two', 'yellow', 'ducks'], distractors: ['Pink', 'Cat'], emoji: '🦆🦆' },
        ],
      },
    ],
  },
  {
    id: 'unit_3',
    number: 3,
    title: 'Chặng 3: Vương quốc Động vật',
    shortTitle: 'Động vật đáng yêu',
    subtitle: 'Gọi tên các bạn thú cưng, nông trại và rừng xanh',
    color: '#FF9600',
    colorDark: '#D97B00',
    colorSoft: '#FFF0D6',
    banner: '/assets/images/unit-animals.jpg',
    chestStickerId: 'st_elephant',
    lessons: [
      {
        id: 'u3_l1',
        title: 'Thú cưng gần gũi',
        icon: '🐶',
        xp: 20,
        stickerId: 'st_puppy',
        wordIds: ['dog', 'cat', 'bird', 'fish'],
        phrases: [],
      },
      {
        id: 'u3_l2',
        title: 'Nông trại vui vẻ',
        icon: '🐮',
        xp: 20,
        wordIds: ['duck', 'pig', 'cow', 'chicken'],
        phrases: [],
      },
      {
        id: 'u3_l3',
        title: 'Rừng xanh kỳ thú',
        icon: '🦁',
        xp: 25,
        stickerId: 'st_lion',
        wordIds: ['lion', 'elephant', 'monkey', 'rabbit'],
        phrases: [],
      },
    ],
  },
  {
    id: 'unit_4',
    number: 4,
    title: 'Chặng 4: Gia đình thân yêu',
    shortTitle: 'Gia đình của bé',
    subtitle: 'Nói lời yêu thương với ông bà, ba mẹ và anh chị em',
    color: '#FF4B82',
    colorDark: '#D93267',
    colorSoft: '#FFE4EC',
    banner: '/assets/images/unit-family.jpg',
    chestStickerId: 'st_family',
    lessons: [
      {
        id: 'u4_l1',
        title: 'Ba mẹ và bé',
        icon: '💖',
        xp: 20,
        stickerId: 'st_heart',
        wordIds: ['mom', 'dad', 'baby', 'family'],
        phrases: [
          { vi: 'Con yêu Mẹ', tokens: ['I', 'love', 'Mom'], distractors: ['Cat', 'Blue'], emoji: '👩💖' },
        ],
      },
      {
        id: 'u4_l2',
        title: 'Ông bà & anh chị em',
        icon: '🏡',
        xp: 20,
        wordIds: ['grandma', 'grandpa', 'brother', 'sister'],
        phrases: [],
      },
      {
        id: 'u4_l3',
        title: 'Nói lời yêu thương',
        icon: '💐',
        isReview: true,
        xp: 30,
        wordIds: ['mom', 'dad', 'grandma', 'grandpa', 'family'],
        phrases: [
          { vi: 'Con yêu Ba', tokens: ['I', 'love', 'Dad'], distractors: ['Dog', 'Red'], emoji: '👨💖' },
          { vi: 'Gia đình của bé', tokens: ['My', 'happy', 'family'], distractors: ['Fish', 'One'], emoji: '👨‍👩‍👧‍👦' },
        ],
      },
    ],
  },
  {
    id: 'unit_5',
    number: 5,
    title: 'Chặng 5: Trái cây & Món ngon',
    shortTitle: 'Trái cây & Món ăn',
    subtitle: 'Khám phá hoa quả ngọt lành và các món ngon bé thích',
    color: '#A560E8',
    colorDark: '#8542C9',
    colorSoft: '#F2E7FF',
    banner: '/assets/images/unit-food.jpg',
    chestStickerId: 'st_cake',
    lessons: [
      {
        id: 'u5_l1',
        title: 'Trái cây ngọt lành',
        icon: '🍓',
        xp: 20,
        stickerId: 'st_apple',
        wordIds: ['apple', 'banana', 'orange_fruit', 'grape', 'watermelon'],
        phrases: [],
      },
      {
        id: 'u5_l2',
        title: 'Món ngon mỗi ngày',
        icon: '🥛',
        xp: 20,
        wordIds: ['milk', 'water', 'cake', 'bread'],
        phrases: [
          { vi: 'Bé thích uống sữa', tokens: ['I', 'like', 'milk'], distractors: ['Frog', 'Sun'], emoji: '🥛😋' },
        ],
      },
      {
        id: 'u5_l3',
        title: 'Bữa tiệc hoa quả',
        icon: '🧁',
        isReview: true,
        xp: 30,
        wordIds: ['banana', 'watermelon', 'milk', 'cake', 'bread'],
        phrases: [
          { vi: 'Bé thích ăn bánh kem', tokens: ['I', 'like', 'cake'], distractors: ['Tree', 'Blue'], emoji: '🎂✨' },
        ],
      },
    ],
  },
  {
    id: 'unit_6',
    number: 6,
    title: 'Chặng 6: Đồ vật & Thiên nhiên',
    shortTitle: 'Thế giới quanh bé',
    subtitle: 'Đồ dùng học tập, thiên nhiên xinh đẹp và cảm xúc của bé',
    color: '#00CD9C',
    colorDark: '#00A37B',
    colorSoft: '#DFFCF3',
    banner: '/assets/images/unit-school.jpg',
    chestStickerId: 'st_trophy',
    lessons: [
      {
        id: 'u6_l1',
        title: 'Đồ dùng học tập',
        icon: '🎒',
        xp: 20,
        stickerId: 'st_book',
        wordIds: ['book', 'pencil', 'bag', 'star'],
        phrases: [],
      },
      {
        id: 'u6_l2',
        title: 'Thiên nhiên xinh đẹp',
        icon: '☀️',
        xp: 20,
        stickerId: 'st_sun',
        wordIds: ['sun', 'moon', 'tree', 'flower'],
        phrases: [],
      },
      {
        id: 'u6_l3',
        title: 'Cảm xúc của bé',
        icon: '😄',
        isReview: true,
        xp: 35,
        wordIds: ['happy', 'sad', 'sleepy', 'good_job'],
        phrases: [
          { vi: 'Bé thật vui vẻ!', tokens: ['I', 'am', 'happy'], distractors: ['Book', 'Pig'], emoji: '😄🎉' },
        ],
      },
    ],
  },
];

export function getAllLessonsFlat() {
  const flat = [];
  for (const unit of UNITS) {
    for (const lesson of unit.lessons) {
      flat.push({ ...lesson, unit });
    }
  }
  return flat;
}

export function getLessonById(lessonId) {
  for (const unit of UNITS) {
    const lesson = unit.lessons.find((l) => l.id === lessonId);
    if (lesson) return { ...lesson, unit };
  }
  return null;
}

export function getUnitWords(unit) {
  const seen = new Set();
  const list = [];
  for (const lesson of unit.lessons) {
    for (const wId of lesson.wordIds) {
      if (!seen.has(wId) && WORDS[wId]) {
        seen.add(wId);
        list.push(WORDS[wId]);
      }
    }
  }
  return list;
}
