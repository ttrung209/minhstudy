// ============================================================
// Mình Study — Chương trình học Tiếng Anh từ mới bắt đầu cho bé Việt
// 16 Chặng (Units) • 50 Bài học • 141 Từ vựng & Mẫu câu cơ bản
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
  { id: 'st_duck', emoji: '⭐', name: 'Bạn Thân Mình Study', en: 'Good friend', unlockUnit: 1, color: '#FFF3C4' },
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
  { id: 'st_trophy', emoji: '🏆', name: 'Quán Quân Mình Study', en: 'Good job!', unlockUnit: 6, color: '#FFF3C4' },
  { id: 'st_photo_ai', emoji: '📸', name: 'Nhà Thám Hiểm Ảnh', en: 'Nice photo!', unlockUnit: 1, color: '#EDE7FF' },
  { id: 'st_talk_buddy', emoji: '🗣️', name: 'Bé Tự Tin Nói', en: 'Hello, MinhStudy!', unlockUnit: 1, color: '#DFFCF3' },
  // --- STICKERS CHẶNG 7 -> 16 ---
  { id: 'st_body', emoji: '👀', name: 'Đôi Mắt Tinh Anh', en: 'My eyes', unlockUnit: 7, color: '#FFE8DF' },
  { id: 'st_teeth', emoji: '🦷', name: 'Răng Trắng Xinh', en: 'Brush my teeth', unlockUnit: 7, color: '#FFF4CC' },
  { id: 'st_hat', emoji: '🧢', name: 'Bé Diện Đồ Xinh', en: 'My red hat', unlockUnit: 8, color: '#FFE4F0' },
  { id: 'st_shoes', emoji: '👟', name: 'Đôi Giày Siêu Tốc', en: 'Put on shoes', unlockUnit: 8, color: '#DFF6FF' },
  { id: 'st_home', emoji: '🏠', name: 'Ngôi Nhà Ấm Áp', en: 'My cozy bed', unlockUnit: 9, color: '#FFF3D6' },
  { id: 'st_clock', emoji: '⏰', name: 'Bé Ngoan Đúng Giờ', en: 'Tick tock clock', unlockUnit: 9, color: '#E8FAD8' },
  { id: 'st_bus', emoji: '🚌', name: 'Tài Xế Nhí', en: 'Big red bus', unlockUnit: 10, color: '#E0F5FF' },
  { id: 'st_rocket', emoji: '🚀', name: 'Tên Lửa Bay Cao', en: 'Fly a rocket', unlockUnit: 10, color: '#EDE7FF' },
  { id: 'st_umbrella', emoji: '☂️', name: 'Bé Yêu Mưa Nắng', en: 'Colorful umbrella', unlockUnit: 11, color: '#DFF6FF' },
  { id: 'st_snow', emoji: '❄️', name: 'Bông Tuyết Trắng', en: 'Look a rainbow', unlockUnit: 11, color: '#EEF8FF' },
  { id: 'st_teddy', emoji: '🧸', name: 'Gấu Bông Thân Yêu', en: 'My cute teddy', unlockUnit: 12, color: '#F2E7FF' },
  { id: 'st_kite', emoji: '🪁', name: 'Cánh Diều Mơ Ước', en: 'Fly a kite', unlockUnit: 12, color: '#FFF4CC' },
  { id: 'st_carrot', emoji: '🥕', name: 'Bé Ăn Rau Giỏi', en: 'Yummy carrot', unlockUnit: 13, color: '#E8FAD8' },
  { id: 'st_icecream', emoji: '🍦', name: 'Cây Kem Ngọt Lành', en: 'Sweet ice cream', unlockUnit: 13, color: '#FFE5F1' },
  { id: 'st_jump', emoji: '🤸', name: 'Bé Năng Động', en: 'I can jump', unlockUnit: 14, color: '#FFE4E8' },
  { id: 'st_sing', emoji: '🎤', name: 'Ca Sĩ Nhí Mình Study', en: 'I love to sing', unlockUnit: 14, color: '#FFF4CC' },
  { id: 'st_dolphin', emoji: '🐬', name: 'Bạn Cá Heo Xanh', en: 'Cute dolphin', unlockUnit: 15, color: '#DFF8FF' },
  { id: 'st_whale', emoji: '🐳', name: 'Thám Hiểm Đại Dương', en: 'Big blue whale', unlockUnit: 15, color: '#DFFCF3' },
  { id: 'st_doctor', emoji: '🩺', name: 'Bác Sĩ Tí Hon', en: 'Kind doctor', unlockUnit: 16, color: '#EDE7FF' },
  { id: 'st_astronaut', emoji: '👩‍🚀', name: 'Tốt Nghiệp Siêu Sao', en: 'Good job superstar', unlockUnit: 16, color: '#FFF3C4' },
];

export const WORDS = {
  // --- CHẶNG 1: CHÀO HỎI & CHỮ CÁI ĐẦU TIÊN ---
  hello: {
    id: 'hello', en: 'Hello', vi: 'Xin chào', phonetic: 'hê-lô', ipa: '/həˈloʊ/',
    photo: '/assets/words/hello.jpg?v=37', animVideo: '/assets/words/video/hello.mp4?v=36', emoji: '👋', bg: '#E8FAD8', tip: 'Vẫy tay chào bạn mới nhé!',
    exampleEn: 'Hello, MinhStudy!', exampleVi: 'Xin chào Mình Study!'
  },
  bye: {
    id: 'bye', en: 'Bye', vi: 'Tạm biệt', phonetic: 'bai', ipa: '/baɪ/',
    photo: '/assets/words/bye.jpg?v=37', animVideo: '/assets/words/video/bye.mp4?v=36', emoji: '🙋', bg: '#DFF6FF', tip: 'Vẫy tay tạm biệt khi ra về!',
    exampleEn: 'Bye bye!', exampleVi: 'Tạm biệt nhé!'
  },
  thank_you: {
    id: 'thank_you', en: 'Thank you', vi: 'Cảm ơn', phonetic: 'thenh-kiu', ipa: '/ˈθæŋk juː/',
    photo: '/assets/words/thank_you.jpg?v=37', animVideo: '/assets/words/video/thank_you.mp4?v=36', emoji: '🙏', bg: '#FFE4EC', tip: 'Bé ngoan luôn nói cảm ơn!',
    exampleEn: 'Thank you, Mom!', exampleVi: 'Con cảm ơn Mẹ!'
  },
  apple: {
    id: 'apple', en: 'Apple', vi: 'Quả táo', phonetic: 'áp-pồ', ipa: '/ˈæp.əl/',
    photo: '/assets/words/apple.jpg?v=37', emoji: '🍎', letter: 'A', bg: '#FFE6E6', tip: 'Chữ A — A is for Apple!',
    exampleEn: 'A red apple', exampleVi: 'Một quả táo đỏ'
  },
  ball: {
    id: 'ball', en: 'Ball', vi: 'Quả bóng', phonetic: 'bôl', ipa: '/bɔːl/',
    photo: '/assets/words/ball.jpg?v=37', emoji: '⚽', letter: 'B', bg: '#E6F4FF', tip: 'Chữ B — B is for Ball!',
    exampleEn: 'Kick the ball!', exampleVi: 'Đá quả bóng nào!'
  },
  cat: {
    id: 'cat', en: 'Cat', vi: 'Con mèo', phonetic: 'két', ipa: '/kæt/',
    photo: '/assets/words/cat.jpg?v=37', emoji: '🐱', letter: 'C', bg: '#FFF4CC', tip: 'Chữ C — Meo meo!',
    exampleEn: 'Cute little cat', exampleVi: 'Chú mèo nhỏ đáng yêu'
  },
  dog: {
    id: 'dog', en: 'Dog', vi: 'Con chó', phonetic: 'đóg', ipa: '/dɔːɡ/',
    photo: '/assets/words/dog.jpg?v=37', emoji: '🐶', letter: 'D', bg: '#FFECDC', tip: 'Chữ D — Gâu gâu!',
    exampleEn: 'Happy dog', exampleVi: 'Chú cún vui vẻ'
  },
  egg: {
    id: 'egg', en: 'Egg', vi: 'Quả trứng', phonetic: 'ég', ipa: '/eɡ/',
    photo: '/assets/words/egg.jpg?v=37', emoji: '🥚', letter: 'E', bg: '#FFF8E1', tip: 'Chữ E — E is for Egg!',
    exampleEn: 'One white egg', exampleVi: 'Một quả trứng trắng'
  },
  fish: {
    id: 'fish', en: 'Fish', vi: 'Con cá', phonetic: 'phít-s', ipa: '/fɪʃ/',
    photo: '/assets/words/fish.jpg?v=37', emoji: '🐠', letter: 'F', bg: '#DFF6FF', tip: 'Chữ F — Cá bơi dưới nước!',
    exampleEn: 'Swim like a fish', exampleVi: 'Bơi như chú cá'
  },
  duck: {
    id: 'duck', en: 'Duck', vi: 'Con vịt', phonetic: 'đắc', ipa: '/dʌk/',
    photo: '/assets/words/duck.jpg?v=37', emoji: '🦆', letter: 'D', bg: '#E8FAD8', tip: 'Quạc quạc! Giống bạn Mình Study nè!',
    exampleEn: 'Yellow duck', exampleVi: 'Chú vịt màu vàng'
  },
  frog: {
    id: 'frog', en: 'Frog', vi: 'Con ếch', phonetic: 'phờ-róg', ipa: '/frɔːɡ/',
    photo: '/assets/words/frog.jpg?v=37', emoji: '🐸', letter: 'F', bg: '#E2F9D4', tip: 'Ếch xanh nhảy cao quá!',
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
    emoji: '💛', swatch: '#FFC800', bg: '#FFF7D6', tip: 'Vàng tươi như bạn Mình Study!',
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
    photo: '/assets/words/bird.jpg?v=37', emoji: '🐦', bg: '#DFF6FF', tip: 'Chíp chíp! Chim bay trên trời!',
    exampleEn: 'Little blue bird', exampleVi: 'Chú chim nhỏ màu xanh'
  },
  pig: {
    id: 'pig', en: 'Pig', vi: 'Con heo', phonetic: 'píg', ipa: '/pɪɡ/',
    photo: '/assets/words/pig.jpg?v=37', emoji: '🐷', bg: '#FFE5F1', tip: 'Ủn ỉn! Chú heo hồng mũm mĩm!',
    exampleEn: 'Pink pig', exampleVi: 'Chú heo màu hồng'
  },
  cow: {
    id: 'cow', en: 'Cow', vi: 'Con bò', phonetic: 'cao', ipa: '/kaʊ/',
    photo: '/assets/words/cow.jpg?v=37', emoji: '🐮', bg: '#F3F6FA', tip: 'Ùm bò! Bò cho bé uống sữa!',
    exampleEn: 'Happy cow', exampleVi: 'Chú bò vui vẻ'
  },
  chicken: {
    id: 'chicken', en: 'Chicken', vi: 'Con gà', phonetic: 'chíc-kần', ipa: '/ˈtʃɪk.ɪn/',
    photo: '/assets/words/chicken.jpg?v=37', emoji: '🐔', bg: '#FFF4CC', tip: 'Cục tác cục tác!',
    exampleEn: 'Little chicken', exampleVi: 'Chú gà nhỏ'
  },
  lion: {
    id: 'lion', en: 'Lion', vi: 'Con sư tử', phonetic: 'lai-ần', ipa: '/ˈlaɪ.ən/',
    photo: '/assets/words/lion.jpg?v=37', emoji: '🦁', bg: '#FFECDC', tip: 'Gầm gừ! Vua của rừng xanh!',
    exampleEn: 'Big lion', exampleVi: 'Chú sư tử to lớn'
  },
  elephant: {
    id: 'elephant', en: 'Elephant', vi: 'Con voi', phonetic: 'é-lơ-phần', ipa: '/ˈel.ɪ.fənt/',
    photo: '/assets/words/elephant.jpg?v=37', emoji: '🐘', bg: '#E6F4FF', tip: 'Voi có chiếc vòi thật dài!',
    exampleEn: 'Cute elephant', exampleVi: 'Chú voi đáng yêu'
  },
  monkey: {
    id: 'monkey', en: 'Monkey', vi: 'Con khỉ', phonetic: 'măng-ki', ipa: '/ˈmʌŋ.ki/',
    photo: '/assets/words/monkey.jpg?v=37', emoji: '🐵', bg: '#FFF0D6', tip: 'Khỉ con thích ăn chuối lắm!',
    exampleEn: 'Funny monkey', exampleVi: 'Chú khỉ tinh nghịch'
  },
  rabbit: {
    id: 'rabbit', en: 'Rabbit', vi: 'Con thỏ', phonetic: 'rá-bịt', ipa: '/ˈræb.ɪt/',
    photo: '/assets/words/rabbit.jpg?v=37', emoji: '🐰', bg: '#FFE4EC', tip: 'Thỏ trắng có đôi tai dài!',
    exampleEn: 'White rabbit', exampleVi: 'Chú thỏ màu trắng'
  },

  // --- CHẶNG 4: GIA ĐÌNH THÂN YÊU ---
  mom: {
    id: 'mom', en: 'Mom', vi: 'Mẹ', phonetic: 'mom', ipa: '/mɑːm/',
    photo: '/assets/words/mom.jpg?v=37', emoji: '👩', bg: '#FFE4EC', tip: 'Người mẹ dịu hiền yêu bé nhất!',
    exampleEn: 'I love Mom', exampleVi: 'Con yêu Mẹ'
  },
  dad: {
    id: 'dad', en: 'Dad', vi: 'Ba', phonetic: 'đát', ipa: '/dæd/',
    photo: '/assets/words/dad.jpg?v=37', emoji: '👨', bg: '#E0F5FF', tip: 'Ba luôn chơi đùa cùng bé nè!',
    exampleEn: 'I love Dad', exampleVi: 'Con yêu Ba'
  },
  baby: {
    id: 'baby', en: 'Baby', vi: 'Em bé', phonetic: 'bây-bi', ipa: '/ˈbeɪ.bi/',
    photo: '/assets/words/baby.jpg?v=37', emoji: '👶', bg: '#FFF4CC', tip: 'Em bé nhỏ xíu dễ thương quá trời!',
    exampleEn: 'Cute baby', exampleVi: 'Em bé dễ thương'
  },
  family: {
    id: 'family', en: 'Family', vi: 'Gia đình', phonetic: 'phe-mơ-li', ipa: '/ˈfæm.əl.i/',
    photo: '/assets/words/family.jpg?v=37', emoji: '👨‍👩‍👧‍👦', bg: '#FFEAF2', tip: 'Cả nhà mình thương nhau lắm nha!',
    exampleEn: 'My happy family', exampleVi: 'Gia đình hạnh phúc của bé'
  },
  grandma: {
    id: 'grandma', en: 'Grandma', vi: 'Bà Nội / Bà Ngoại', phonetic: 'gờ-ren-ma', ipa: '/ˈɡræn.mɑː/',
    photo: '/assets/words/grandma.jpg?v=37', emoji: '👵', bg: '#F2E7FF', tip: 'Bà hay kể chuyện cổ tích cho bé nghe nè!',
    exampleEn: 'Hello, Grandma!', exampleVi: 'Con chào Bà nha!'
  },
  grandpa: {
    id: 'grandpa', en: 'Grandpa', vi: 'Ông Nội / Ông Ngoại', phonetic: 'gờ-ren-pa', ipa: '/ˈɡræn.pɑː/',
    photo: '/assets/words/grandpa.jpg?v=37', emoji: '👴', bg: '#E8FAD8', tip: 'Ông hiền hậu cười thật tươi luôn!',
    exampleEn: 'Hello, Grandpa!', exampleVi: 'Con chào Ông nha!'
  },
  brother: {
    id: 'brother', en: 'Brother', vi: 'Anh / Em trai', phonetic: 'bờ-ra-đơ', ipa: '/ˈbrʌð.ər/',
    photo: '/assets/words/brother.jpg?v=37', emoji: '👦', bg: '#DFF6FF', tip: 'Anh em trai chơi thật vui!',
    exampleEn: 'My brother', exampleVi: 'Anh trai của mình'
  },
  sister: {
    id: 'sister', en: 'Sister', vi: 'Chị / Em gái', phonetic: 'xít-xtơ', ipa: '/ˈsɪs.tər/',
    photo: '/assets/words/sister.jpg?v=37', emoji: '👧', bg: '#FFE5F1', tip: 'Chị em gái thật dịu dàng!',
    exampleEn: 'My sister', exampleVi: 'Chị gái của mình'
  },

  // --- CHẶNG 5: TRÁI CÂY & MÓN NGON ---
  banana: {
    id: 'banana', en: 'Banana', vi: 'Quả chuối', phonetic: 'bơ-na-nơ', ipa: '/bəˈnæn.ə/',
    photo: '/assets/words/banana.jpg?v=37', emoji: '🍌', bg: '#FFF7D6', tip: 'Chuối chín vàng thơm ngọt!',
    exampleEn: 'Yellow banana', exampleVi: 'Quả chuối màu vàng'
  },
  orange_fruit: {
    id: 'orange_fruit', en: 'Orange', vi: 'Quả cam', phonetic: 'ó-rình', ipa: '/ˈɔːr.ɪndʒ/',
    photo: '/assets/words/orange_fruit.jpg?v=37', emoji: '🍊', bg: '#FFF0D6', tip: 'Quả cam có nhiều vitamin C!',
    exampleEn: 'Sweet orange', exampleVi: 'Quả cam ngọt'
  },
  grape: {
    id: 'grape', en: 'Grape', vi: 'Quả nho', phonetic: 'gờ-rếp', ipa: '/ɡreɪp/',
    photo: '/assets/words/grape.jpg?v=37', emoji: '🍇', bg: '#F2E7FF', tip: 'Chùm nho tím mọng nước!',
    exampleEn: 'Purple grape', exampleVi: 'Nho màu tím'
  },
  watermelon: {
    id: 'watermelon', en: 'Watermelon', vi: 'Dưa hấu', phonetic: 'o-tơ-me-lần', ipa: '/ˈwɔː.tər.mel.ən/',
    photo: '/assets/words/watermelon.jpg?v=37', emoji: '🍉', bg: '#E8FAD8', tip: 'Dưa hấu mát lạnh ngày hè!',
    exampleEn: 'Yummy watermelon', exampleVi: 'Dưa hấu ngon tuyệt'
  },
  milk: {
    id: 'milk', en: 'Milk', vi: 'Sữa', phonetic: 'miu-k', ipa: '/mɪlk/',
    photo: '/assets/words/milk.jpg?v=37', emoji: '🥛', bg: '#F3F6FA', tip: 'Uống sữa mỗi ngày để cao lớn!',
    exampleEn: 'I like milk', exampleVi: 'Bé thích uống sữa'
  },
  water: {
    id: 'water', en: 'Water', vi: 'Nước uống', phonetic: 'o-tơ', ipa: '/ˈwɔː.tər/',
    photo: '/assets/words/water.jpg?v=37', emoji: '💧', bg: '#DFF6FF', tip: 'Uống đủ nước cho khỏe mạnh!',
    exampleEn: 'Drink water', exampleVi: 'Uống nước nào'
  },
  cake: {
    id: 'cake', en: 'Cake', vi: 'Bánh kem', phonetic: 'kếch', ipa: '/keɪk/',
    photo: '/assets/words/cake.jpg?v=37', emoji: '🎂', bg: '#FFE5F1', tip: 'Bánh sinh nhật ngon quá!',
    exampleEn: 'Birthday cake', exampleVi: 'Bánh sinh nhật'
  },
  bread: {
    id: 'bread', en: 'Bread', vi: 'Bánh mì', phonetic: 'bờ-rét', ipa: '/bred/',
    photo: '/assets/words/bread.jpg?v=37', emoji: '🍞', bg: '#FFECDC', tip: 'Bánh mì thơm lừng buổi sáng!',
    exampleEn: 'Warm bread', exampleVi: 'Bánh mì nóng hổi'
  },

  // --- CHẶNG 6: ĐỒ VẬT QUANH BÉ & CẢM XÚC ---
  book: {
    id: 'book', en: 'Book', vi: 'Quyển sách', phonetic: 'búc', ipa: '/bʊk/',
    photo: '/assets/words/book.jpg?v=37', emoji: '📖', bg: '#DFFCF3', tip: 'Mở sách ra xem nhiều tranh đẹp!',
    exampleEn: 'Read a book', exampleVi: 'Đọc một quyển sách'
  },
  pencil: {
    id: 'pencil', en: 'Pencil', vi: 'Bút chì', phonetic: 'pen-xồ', ipa: '/ˈpen.səl/',
    photo: '/assets/words/pencil.jpg?v=37', emoji: '✏️', bg: '#FFF7D6', tip: 'Bé cầm bút chì tập vẽ nhé!',
    exampleEn: 'Yellow pencil', exampleVi: 'Bút chì màu vàng'
  },
  bag: {
    id: 'bag', en: 'Bag', vi: 'Cặp sách / Ba lô', phonetic: 'bég', ipa: '/bæɡ/',
    photo: '/assets/words/bag.jpg?v=37', emoji: '🎒', bg: '#FFE6E6', tip: 'Đeo ba lô đi học thôi nào!',
    exampleEn: 'My school bag', exampleVi: 'Ba lô đi học của bé'
  },
  star: {
    id: 'star', en: 'Star', vi: 'Ngôi sao', phonetic: 'xờ-ta', ipa: '/stɑːr/',
    photo: '/assets/words/star.jpg?v=37', emoji: '⭐', bg: '#FFF4CC', tip: 'Ngôi sao lấp lánh trên trời!',
    exampleEn: 'Little star', exampleVi: 'Ngôi sao nhỏ'
  },
  sun: {
    id: 'sun', en: 'Sun', vi: 'Mặt trời', phonetic: 'xăn', ipa: '/sʌn/',
    photo: '/assets/words/sun.jpg?v=37', emoji: '☀️', bg: '#FFF4CC', tip: 'Ông mặt trời tỏa nắng ấm áp!',
    exampleEn: 'Sunny day', exampleVi: 'Ngày nắng đẹp'
  },
  moon: {
    id: 'moon', en: 'Moon', vi: 'Mặt trăng', phonetic: 'mun', ipa: '/muːn/',
    photo: '/assets/words/moon.jpg?v=37', emoji: '🌙', bg: '#EDE7FF', tip: 'Chị Hằng và ánh trăng buổi tối!',
    exampleEn: 'Good night, moon!', exampleVi: 'Chúc mặt trăng ngủ ngon!'
  },
  tree: {
    id: 'tree', en: 'Tree', vi: 'Cái cây', phonetic: 'chờ-ri', ipa: '/triː/',
    photo: '/assets/words/tree.jpg?v=37', emoji: '🌳', bg: '#E8FAD8', tip: 'Cây xanh cho bóng mát!',
    exampleEn: 'Big green tree', exampleVi: 'Cái cây xanh to lớn'
  },
  flower: {
    id: 'flower', en: 'Flower', vi: 'Bông hoa', phonetic: 'phờ-lao-ơ', ipa: '/ˈflaʊ.ər/',
    photo: '/assets/words/flower.jpg?v=37', emoji: '🌸', bg: '#FFE5F1', tip: 'Bông hoa nở thơm ngát!',
    exampleEn: 'Pretty flower', exampleVi: 'Bông hoa thật xinh'
  },
  happy: {
    id: 'happy', en: 'Happy', vi: 'Vui vẻ', phonetic: 'hép-pi', ipa: '/ˈhæp.i/',
    photo: '/assets/words/happy.jpg?v=37', emoji: '😄', bg: '#FFF7D6', tip: 'Cười thật tươi khi vui vẻ nhé!',
    exampleEn: 'I am happy!', exampleVi: 'Bé thật vui vẻ!'
  },
  sad: {
    id: 'sad', en: 'Sad', vi: 'Buồn', phonetic: 'xát', ipa: '/sæd/',
    photo: '/assets/words/sad.jpg?v=37', emoji: '😢', bg: '#E0F5FF', tip: 'Đừng buồn nhé, có Mình Study ở đây!',
    exampleEn: 'Don’t be sad', exampleVi: 'Đừng buồn nhé'
  },
  sleepy: {
    id: 'sleepy', en: 'Sleepy', vi: 'Buồn ngủ', phonetic: 'xờ-líp-pi', ipa: '/ˈsliː.pi/',
    photo: '/assets/words/sleepy.jpg?v=37', emoji: '😴', bg: '#EDE7FF', tip: 'Đến giờ đi ngủ sớm rồi!',
    exampleEn: 'I am sleepy', exampleVi: 'Bé buồn ngủ rồi'
  },
  good_job: {
    id: 'good_job', en: 'Good job', vi: 'Giỏi lắm!', phonetic: 'gút chóp', ipa: '/ɡʊd dʒɑːb/',
    photo: '/assets/words/good_job.jpg?v=37', animVideo: '/assets/words/video/good_job.mp4?v=36', emoji: '🌟', bg: '#E8FAD8', tip: 'Khen bé khi bé làm thật tốt!',
    exampleEn: 'Good job, baby!', exampleVi: 'Bé giỏi quá đi!'
  },

  // --- CHẶNG 7: CƠ THỂ CỦA BÉ ---
  eye: {
    id: 'eye', en: 'Eye', vi: 'Đôi mắt', phonetic: 'ai', ipa: '/aɪ/',
    photo: '/assets/words/eye.jpg?v=37', emoji: '👀', bg: '#FFE8DF', tip: 'Đôi mắt sáng long lanh của bé nè!',
    exampleEn: 'Open your eyes', exampleVi: 'Mở mắt ra nào'
  },
  nose: {
    id: 'nose', en: 'Nose', vi: 'Cái mũi', phonetic: 'nâu-z', ipa: '/noʊz/',
    photo: '/assets/words/nose.jpg?v=37', emoji: '👃', bg: '#FFF4CC', tip: 'Chạm nhẹ vào chiếc mũi xinh nha!',
    exampleEn: 'Touch your nose', exampleVi: 'Chạm vào mũi nè'
  },
  mouth: {
    id: 'mouth', en: 'Mouth', vi: 'Cái miệng', phonetic: 'mao-th', ipa: '/maʊθ/',
    photo: '/assets/words/mouth.jpg?v=37', emoji: '👄', bg: '#FFE4EC', tip: 'Miệng xinh cười thật tươi nào!',
    exampleEn: 'Big smiling mouth', exampleVi: 'Miệng cười thật tươi'
  },
  ear: {
    id: 'ear', en: 'Ear', vi: 'Cái tai', phonetic: 'i-ơ', ipa: '/ɪər/',
    photo: '/assets/words/ear.jpg?v=37', emoji: '👂', bg: '#DFF6FF', tip: 'Đôi tai nhỏ lắng nghe Tiếng Anh nè!',
    exampleEn: 'Listen with ears', exampleVi: 'Lắng nghe bằng đôi tai'
  },
  hand: {
    id: 'hand', en: 'Hand', vi: 'Bàn tay', phonetic: 'hen-đ', ipa: '/hænd/',
    photo: '/assets/words/hand.jpg?v=37', emoji: '✋', bg: '#E8FAD8', tip: 'Rửa bàn tay sạch sẽ trước khi ăn nha!',
    exampleEn: 'Wash my hands', exampleVi: 'Rửa đôi bàn tay của con'
  },
  foot: {
    id: 'foot', en: 'Foot', vi: 'Bàn chân', phonetic: 'phút', ipa: '/fʊt/',
    photo: '/assets/words/foot.jpg?v=37', emoji: '🦶', bg: '#FFF0D6', tip: 'Đôi chân nhỏ chạy nhảy thật nhanh!',
    exampleEn: 'My little foot', exampleVi: 'Bàn chân nhỏ của bé'
  },
  hair: {
    id: 'hair', en: 'Hair', vi: 'Mái tóc', phonetic: 'he-ơ', ipa: '/her/',
    photo: '/assets/words/hair.jpg?v=37', emoji: '💇', bg: '#F2E7FF', tip: 'Mái tóc mượt mà thật xinh!',
    exampleEn: 'Black shiny hair', exampleVi: 'Mái tóc đen mượt'
  },
  tooth: {
    id: 'tooth', en: 'Tooth', vi: 'Chiếc răng', phonetic: 'tu-th', ipa: '/tuːθ/',
    photo: '/assets/words/tooth.jpg?v=37', emoji: '🦷', bg: '#DFFCF3', tip: 'Bé nhớ đánh răng sáng và tối nha!',
    exampleEn: 'Brush my teeth', exampleVi: 'Con đánh răng sạch sẽ'
  },

  // --- CHẶNG 8: TRANG PHỤC CỦA BÉ ---
  hat: {
    id: 'hat', en: 'Hat', vi: 'Cái nón', phonetic: 'hét', ipa: '/hæt/',
    photo: '/assets/words/hat.jpg?v=37', emoji: '🧢', bg: '#FFE6E6', tip: 'Ra nắng bé nhớ đội nón nha!',
    exampleEn: 'My red hat', exampleVi: 'Cái nón đỏ của con'
  },
  shirt: {
    id: 'shirt', en: 'Shirt', vi: 'Cái áo', phonetic: 'sớt', ipa: '/ʃɜːrt/',
    photo: '/assets/words/shirt.jpg?v=37', emoji: '👕', bg: '#DFF6FF', tip: 'Chiếc áo xanh thật mát mẻ!',
    exampleEn: 'Blue cotton shirt', exampleVi: 'Chiếc áo màu xanh'
  },
  dress: {
    id: 'dress', en: 'Dress', vi: 'Cái đầm', phonetic: 'đờ-rét-x', ipa: '/dres/',
    photo: '/assets/words/dress.jpg?v=37', emoji: '👗', bg: '#FFE4F0', tip: 'Chiếc đầm hồng dịu dàng dễ thương!',
    exampleEn: 'Pretty pink dress', exampleVi: 'Cái đầm hồng thật xinh'
  },
  pants: {
    id: 'pants', en: 'Pants', vi: 'Cái quần', phonetic: 'pen-tx', ipa: '/pænts/',
    photo: '/assets/words/pants.jpg?v=37', emoji: '👖', bg: '#FFF7D6', tip: 'Tự mặc quần gọn gàng giỏi quá!',
    exampleEn: 'Blue denim pants', exampleVi: 'Cái quần màu xanh'
  },
  shoe: {
    id: 'shoe', en: 'Shoe', vi: 'Đôi giày', phonetic: 'su', ipa: '/ʃuː/',
    photo: '/assets/words/shoe.jpg?v=37', emoji: '👟', bg: '#E0F5FF', tip: 'Mang giày vào để đi chơi thôi nào!',
    exampleEn: 'Put on shoes', exampleVi: 'Mang giày vào nào'
  },
  sock: {
    id: 'sock', en: 'Sock', vi: 'Đôi vớ', phonetic: 'xóc-k', ipa: '/sɑːk/',
    photo: '/assets/words/sock.jpg?v=37', emoji: '🧦', bg: '#FFF4CC', tip: 'Mang vớ cho ấm đôi chân nha!',
    exampleEn: 'Warm yellow socks', exampleVi: 'Đôi vớ vàng ấm áp'
  },
  glasses: {
    id: 'glasses', en: 'Glasses', vi: 'Mắt kính', phonetic: 'gờ-lát-xịt', ipa: '/ˈɡlæs.ɪz/',
    photo: '/assets/words/glasses.jpg?v=37', emoji: '👓', bg: '#DFFCF3', tip: 'Mắt kính tròn trông thật thông minh!',
    exampleEn: 'Cute round glasses', exampleVi: 'Cặp mắt kính tròn xinh'
  },
  jacket: {
    id: 'jacket', en: 'Jacket', vi: 'Áo khoác', phonetic: 'chéc-kịt', ipa: '/ˈdʒæk.ɪt/',
    photo: '/assets/words/jacket.jpg?v=37', emoji: '🧥', bg: '#FFECDC', tip: 'Trời se lạnh bé nhớ mặc áo khoác nha!',
    exampleEn: 'Yellow rain jacket', exampleVi: 'Áo khoác màu vàng'
  },

  // --- CHẶNG 9: NGÔI NHÀ THÂN YÊU ---
  bed: {
    id: 'bed', en: 'Bed', vi: 'Cái giường', phonetic: 'bét-đ', ipa: '/bed/',
    photo: '/assets/words/bed.jpg?v=37', emoji: '🛏️', bg: '#FFF4CC', tip: 'Chiếc giường êm ái để bé ngủ ngon!',
    exampleEn: 'My cozy bed', exampleVi: 'Chiếc giường êm ái của con'
  },
  chair: {
    id: 'chair', en: 'Chair', vi: 'Cái ghế', phonetic: 'che-ơ', ipa: '/tʃer/',
    photo: '/assets/words/chair.jpg?v=37', emoji: '🪑', bg: '#FFECDC', tip: 'Ngồi ngay ngắn trên ghế học bài nè!',
    exampleEn: 'Sit on the chair', exampleVi: 'Ngồi lên ghế nha'
  },
  table: {
    id: 'table', en: 'Table', vi: 'Cái bàn', phonetic: 'tây-bồ', ipa: '/ˈteɪ.bəl/',
    photo: '/assets/words/table.jpg?v=37', emoji: '🪵', bg: '#E8FAD8', tip: 'Cả nhà quây quần bên bàn ăn thật vui!',
    exampleEn: 'Clean wooden table', exampleVi: 'Cái bàn gỗ sạch đẹp'
  },
  door: {
    id: 'door', en: 'Door', vi: 'Cánh cửa', phonetic: 'đo', ipa: '/dɔːr/',
    photo: '/assets/words/door.jpg?v=37', emoji: '🚪', bg: '#DFF6FF', tip: 'Gõ cửa trước khi vào phòng nha bé!',
    exampleEn: 'Open the door', exampleVi: 'Mở cánh cửa ra nào'
  },
  lamp: {
    id: 'lamp', en: 'Lamp', vi: 'Đèn ngủ', phonetic: 'lem-p', ipa: '/læmp/',
    photo: '/assets/words/lamp.jpg?v=37', emoji: '💡', bg: '#FFF7D6', tip: 'Ánh đèn ngủ vàng ấm áp buổi tối!',
    exampleEn: 'Warm bedside lamp', exampleVi: 'Đèn ngủ ánh sáng ấm'
  },
  clock: {
    id: 'clock', en: 'Clock', vi: 'Đồng hồ', phonetic: 'cờ-lóc-k', ipa: '/klɑːk/',
    photo: '/assets/words/clock.jpg?v=37', emoji: '⏰', bg: '#DFFCF3', tip: 'Tích tắc tích tắc! Đồng hồ báo giờ nè!',
    exampleEn: 'Look at the clock', exampleVi: 'Xem đồng hồ mấy giờ rồi'
  },
  cup: {
    id: 'cup', en: 'Cup', vi: 'Cái ly', phonetic: 'cắp', ipa: '/kʌp/',
    photo: '/assets/words/cup.jpg?v=37', emoji: '☕', bg: '#E0F5FF', tip: 'Cầm ly nước bằng hai tay cho chắc nha!',
    exampleEn: 'A blue cup', exampleVi: 'Một cái ly màu xanh'
  },
  spoon: {
    id: 'spoon', en: 'Spoon', vi: 'Cái muỗng', phonetic: 'xờ-pun', ipa: '/spuːn/',
    photo: '/assets/words/spoon.jpg?v=37', emoji: '🥄', bg: '#FFE8DF', tip: 'Bé tự cầm muỗng xúc ăn thật giỏi!',
    exampleEn: 'Eat with a spoon', exampleVi: 'Ăn cơm bằng cái muỗng'
  },

  // --- CHẶNG 10: PHƯƠNG TIỆN GIAO THÔNG ---
  car: {
    id: 'car', en: 'Car', vi: 'Xe hơi', phonetic: 'ca', ipa: '/kɑːr/',
    photo: '/assets/words/car.jpg?v=37', emoji: '🚗', bg: '#FFE6E6', tip: 'Bíp bíp! Xe hơi chở cả nhà đi chơi!',
    exampleEn: 'A red car', exampleVi: 'Một chiếc xe hơi đỏ'
  },
  bus: {
    id: 'bus', en: 'Bus', vi: 'Xe buýt', phonetic: 'bớt-x', ipa: '/bʌs/',
    photo: '/assets/words/bus.jpg?v=37', emoji: '🚌', bg: '#FFF4CC', tip: 'Xe buýt to chở nhiều bạn nhỏ đi học!',
    exampleEn: 'Big yellow bus', exampleVi: 'Chiếc xe buýt vàng to'
  },
  bike: {
    id: 'bike', en: 'Bike', vi: 'Xe đạp', phonetic: 'bai-k', ipa: '/baɪk/',
    photo: '/assets/words/bike.jpg?v=37', emoji: '🚲', bg: '#E8FAD8', tip: 'Kính coong! Đạp xe trong công viên thật vui!',
    exampleEn: 'Ride my bike', exampleVi: 'Đạp xe đạp của con'
  },
  train: {
    id: 'train', en: 'Train', vi: 'Tàu hỏa', phonetic: 'chờ-rên', ipa: '/treɪn/',
    photo: '/assets/words/train.jpg?v=37', emoji: '🚆', bg: '#DFF6FF', tip: 'Tu tu xình xịch! Tàu hỏa chạy thật dài!',
    exampleEn: 'Fast blue train', exampleVi: 'Đoàn tàu chạy thật nhanh'
  },
  plane: {
    id: 'plane', en: 'Plane', vi: 'Máy bay', phonetic: 'pờ-lên', ipa: '/pleɪn/',
    photo: '/assets/words/plane.jpg?v=37', emoji: '✈️', bg: '#E0F5FF', tip: 'Máy bay bay vút lên bầu trời xanh!',
    exampleEn: 'Fly a plane', exampleVi: 'Lái máy bay lên trời'
  },
  boat: {
    id: 'boat', en: 'Boat', vi: 'Chiếc thuyền', phonetic: 'bâu-t', ipa: '/boʊt/',
    photo: '/assets/words/boat.jpg?v=37', emoji: '⛵', bg: '#DFFCF3', tip: 'Thuyền buồm lướt nhẹ trên sóng biển!',
    exampleEn: 'Sail the boat', exampleVi: 'Chèo thuyền trên biển'
  },
  truck: {
    id: 'truck', en: 'Truck', vi: 'Xe tải', phonetic: 'chờ-rắc', ipa: '/trʌk/',
    photo: '/assets/words/truck.jpg?v=37', emoji: '🚚', bg: '#FFF0D6', tip: 'Xe tải khỏe chở thật nhiều đồ!',
    exampleEn: 'Big strong truck', exampleVi: 'Chiếc xe tải to khỏe'
  },
  rocket: {
    id: 'rocket', en: 'Rocket', vi: 'Tên lửa', phonetic: 'róc-kịt', ipa: '/ˈrɑː.kɪt/',
    photo: '/assets/words/rocket.jpg?v=37', emoji: '🚀', bg: '#EDE7FF', tip: '3, 2, 1... Phóng tên lửa lên vũ trụ nào!',
    exampleEn: 'Rocket to space', exampleVi: 'Tên lửa bay vào vũ trụ'
  },

  // --- CHẶNG 11: THỜI TIẾT & BỐN MÙA ---
  rain: {
    id: 'rain', en: 'Rain', vi: 'Cơn mưa', phonetic: 'rên', ipa: '/reɪn/',
    photo: '/assets/words/rain.jpg?v=37', emoji: '🌧️', bg: '#DFF6FF', tip: 'Tí tách tí tách! Mưa rơi mát lành!',
    exampleEn: 'Rain on leaves', exampleVi: 'Hạt mưa rơi trên lá'
  },
  cloud: {
    id: 'cloud', en: 'Cloud', vi: 'Đám mây', phonetic: 'cờ-lao-đ', ipa: '/klaʊd/',
    photo: '/assets/words/cloud.jpg?v=37', emoji: '☁️', bg: '#EEF8FF', tip: 'Đám mây trắng bồng bềnh như kẹo bông!',
    exampleEn: 'White fluffy cloud', exampleVi: 'Đám mây trắng bồng bềnh'
  },
  rainbow: {
    id: 'rainbow', en: 'Rainbow', vi: 'Cầu vồng', phonetic: 'rên-bâu', ipa: '/ˈreɪn.boʊ/',
    photo: '/assets/words/rainbow.jpg?v=37', emoji: '🌈', bg: '#FFE8F2', tip: 'Sau cơn mưa cầu vồng 7 sắc hiện ra!',
    exampleEn: 'Look a rainbow', exampleVi: 'Nhìn kìa cầu vồng đẹp quá'
  },
  snow: {
    id: 'snow', en: 'Snow', vi: 'Tuyết trắng', phonetic: 'xờ-nâu', ipa: '/snoʊ/',
    photo: '/assets/words/snow.jpg?v=37', emoji: '❄️', bg: '#E6F4FF', tip: 'Tuyết rơi trắng xóa vào mùa đông!',
    exampleEn: 'White cold snow', exampleVi: 'Tuyết trắng lạnh mát'
  },
  wind: {
    id: 'wind', en: 'Wind', vi: 'Gió thổi', phonetic: 'uyn-đ', ipa: '/wɪnd/',
    photo: '/assets/words/wind.jpg?v=37', emoji: '💨', bg: '#DFFCF3', tip: 'Gió thổi mát rượi làm lá cây đung đưa!',
    exampleEn: 'Cool fresh wind', exampleVi: 'Làn gió mát lành'
  },
  umbrella: {
    id: 'umbrella', en: 'Umbrella', vi: 'Cây dù', phonetic: 'ăm-bờ-re-lơ', ipa: '/ʌmˈbrel.ə/',
    photo: '/assets/words/umbrella.jpg?v=37', emoji: '☂️', bg: '#F2E7FF', tip: 'Trời mưa bé mở cây dù che nha!',
    exampleEn: 'Open my umbrella', exampleVi: 'Mở cây dù của con'
  },
  hot: {
    id: 'hot', en: 'Hot', vi: 'Nóng', phonetic: 'hót', ipa: '/hɑːt/',
    photo: '/assets/words/hot.jpg?v=37', emoji: '🥵', bg: '#FFECDC', tip: 'Trời nắng nóng bé nhớ uống nhiều nước nha!',
    exampleEn: 'It is hot', exampleVi: 'Trời hôm nay nóng quá'
  },
  cold: {
    id: 'cold', en: 'Cold', vi: 'Lạnh', phonetic: 'câu-đ', ipa: '/koʊld/',
    photo: '/assets/words/cold.jpg?v=37', emoji: '🥶', bg: '#DFF6FF', tip: 'Trời lạnh bé quàng khăn giữ ấm nha!',
    exampleEn: 'It is cold', exampleVi: 'Trời lạnh quá nè'
  },

  // --- CHẶNG 12: ĐỒ CHƠI & TRÒ CHƠI ---
  teddy: {
    id: 'teddy', en: 'Teddy', vi: 'Gấu bông', phonetic: 'tét-đi', ipa: '/ˈted.i/',
    photo: '/assets/words/teddy.jpg?v=37', emoji: '🧸', bg: '#FFF0D6', tip: 'Bạn gấu bông mềm mại ôm đi ngủ thật thích!',
    exampleEn: 'My cute teddy', exampleVi: 'Bạn gấu bông dễ thương'
  },
  doll: {
    id: 'doll', en: 'Doll', vi: 'Búp bê', phonetic: 'đôl', ipa: '/dɑːl/',
    photo: '/assets/words/doll.jpg?v=37', emoji: '🪆', bg: '#FFE5F1', tip: 'Búp bê nhỏ nhắn cười thật xinh!',
    exampleEn: 'Sweet baby doll', exampleVi: 'Búp bê dễ thương'
  },
  blocks: {
    id: 'blocks', en: 'Blocks', vi: 'Xếp hình', phonetic: 'bờ-lóc-x', ipa: '/blɑːks/',
    photo: '/assets/words/blocks.jpg?v=37', emoji: '🧱', bg: '#FFF7D6', tip: 'Bé xếp tòa tháp gỗ thật cao nào!',
    exampleEn: 'Play with blocks', exampleVi: 'Chơi xếp hình gỗ'
  },
  kite: {
    id: 'kite', en: 'Kite', vi: 'Cánh diều', phonetic: 'cai-t', ipa: '/kaɪt/',
    photo: '/assets/words/kite.jpg?v=37', emoji: '🪁', bg: '#DFF6FF', tip: 'Thả diều bay cao trên bầu trời lộng gió!',
    exampleEn: 'Fly a kite', exampleVi: 'Thả diều bay cao'
  },
  robot: {
    id: 'robot', en: 'Robot', vi: 'Rô-bốt', phonetic: 'râu-bót', ipa: '/ˈroʊ.bɑːt/',
    photo: '/assets/words/robot.jpg?v=37', emoji: '🤖', bg: '#E6F4FF', tip: 'Bíp bíp! Bạn rô-bốt thông minh quá!',
    exampleEn: 'Cool toy robot', exampleVi: 'Chú rô-bốt đồ chơi'
  },
  drum: {
    id: 'drum', en: 'Drum', vi: 'Cái trống', phonetic: 'đờ-răm', ipa: '/drʌm/',
    photo: '/assets/words/drum.jpg?v=37', emoji: '🥁', bg: '#FFE6E6', tip: 'Tùng tùng cắc! Gõ trống giữ nhịp thật vui!',
    exampleEn: 'Play the drum', exampleVi: 'Đánh trống thật vui'
  },
  balloon: {
    id: 'balloon', en: 'Balloon', vi: 'Bong bóng', phonetic: 'bơ-lun', ipa: '/bəˈluːn/',
    photo: '/assets/words/balloon.jpg?v=37', emoji: '🎈', bg: '#F2E7FF', tip: 'Bong bóng đủ màu bay lên cao thật đẹp!',
    exampleEn: 'Colorful balloons', exampleVi: 'Những quả bong bóng đủ màu'
  },
  puzzle: {
    id: 'puzzle', en: 'Puzzle', vi: 'Ghép tranh', phonetic: 'pắt-zồ', ipa: '/ˈpʌz.əl/',
    photo: '/assets/words/puzzle.jpg?v=37', emoji: '🧩', bg: '#E8FAD8', tip: 'Ghép tranh giúp bé thông minh hơn mỗi ngày!',
    exampleEn: 'Fun wood puzzle', exampleVi: 'Trò ghép tranh thật vui'
  },

  // --- CHẶNG 13: RAU CỦ & MÓN NGON THÊM ---
  carrot: {
    id: 'carrot', en: 'Carrot', vi: 'Cà rốt', phonetic: 'ke-rợt', ipa: '/ˈkær.ət/',
    photo: '/assets/words/carrot.jpg?v=37', emoji: '🥕', bg: '#FFECDC', tip: 'Ăn cà rốt giúp sáng mắt giống bạn thỏ nè!',
    exampleEn: 'Orange crunchy carrot', exampleVi: 'Củ cà rốt cam giòn'
  },
  tomato: {
    id: 'tomato', en: 'Tomato', vi: 'Cà chua', phonetic: 'tơ-mây-tâu', ipa: '/təˈmeɪ.toʊ/',
    photo: '/assets/words/tomato.jpg?v=37', emoji: '🍅', bg: '#FFE6E6', tip: 'Trái cà chua đỏ mọng giàu vitamin!',
    exampleEn: 'Fresh red tomato', exampleVi: 'Trái cà chua đỏ tươi'
  },
  corn: {
    id: 'corn', en: 'Corn', vi: 'Trái bắp', phonetic: 'con', ipa: '/kɔːrn/',
    photo: '/assets/words/corn.jpg?v=37', emoji: '🌽', bg: '#FFF7D6', tip: 'Trái bắp vàng ươm ngọt lịm luôn!',
    exampleEn: 'Sweet yellow corn', exampleVi: 'Trái bắp vàng ngọt'
  },
  broccoli: {
    id: 'broccoli', en: 'Broccoli', vi: 'Bông cải xanh', phonetic: 'bờ-róc-cơ-li', ipa: '/ˈbrɑː.kə.li/',
    photo: '/assets/words/broccoli.jpg?v=37', emoji: '🥦', bg: '#E8FAD8', tip: 'Bông cải xanh trông như cái cây nhỏ xíu!',
    exampleEn: 'Healthy green broccoli', exampleVi: 'Bông cải xanh tốt cho sức khỏe'
  },
  rice: {
    id: 'rice', en: 'Rice', vi: 'Cơm trắng', phonetic: 'rai-x', ipa: '/raɪs/',
    photo: '/assets/words/rice.jpg?v=37', emoji: '🍚', bg: '#EEF8FF', tip: 'Ăn hết chén cơm cho mau lớn nha bé!',
    exampleEn: 'I like rice', exampleVi: 'Con thích ăn cơm'
  },
  noodle: {
    id: 'noodle', en: 'Noodle', vi: 'Mì / Phở', phonetic: 'nu-đồ', ipa: '/ˈnuː.dəl/',
    photo: '/assets/words/noodle.jpg?v=37', emoji: '🍜', bg: '#FFF4CC', tip: 'Tô mì nóng hổi thơm phức luôn nè!',
    exampleEn: 'Yummy warm noodles', exampleVi: 'Tô mì nóng ngon quá'
  },
  cheese: {
    id: 'cheese', en: 'Cheese', vi: 'Phô mai', phonetic: 'chi-z', ipa: '/tʃiːz/',
    photo: '/assets/words/cheese.jpg?v=37', emoji: '🧀', bg: '#FFF7D6', tip: 'Phô mai béo ngậy giàu canxi cho bé cao lớn!',
    exampleEn: 'Yummy yellow cheese', exampleVi: 'Miếng phô mai béo ngon'
  },
  ice_cream: {
    id: 'ice_cream', en: 'Ice cream', vi: 'Cây kem', phonetic: 'ai-x cờ-rim', ipa: '/ˌaɪs ˈkriːm/',
    photo: '/assets/words/ice_cream.jpg?v=37', emoji: '🍦', bg: '#FFE5F1', tip: 'Cây kem mát lạnh ngọt ngào ngày hè!',
    exampleEn: 'Sweet ice cream', exampleVi: 'Cây kem ngọt mát'
  },

  // --- CHẶNG 14: HÀNH ĐỘNG VUI NHỘN ---
  run: {
    id: 'run', en: 'Run', vi: 'Chạy', phonetic: 'răn', ipa: '/rʌn/',
    photo: '/assets/words/run.jpg?v=37', animVideo: '/assets/words/video/run.mp4?v=49', animVideoSquare: true, emoji: '🏃', bg: '#E8FAD8', tip: 'Chạy bộ ngoài công viên thật khỏe khoắn!',
    exampleEn: 'Run very fast', exampleVi: 'Chạy thật là nhanh'
  },
  jump: {
    id: 'jump', en: 'Jump', vi: 'Nhảy lên', phonetic: 'chăm-p', ipa: '/dʒʌmp/',
    photo: '/assets/words/jump.jpg?v=37', animVideo: '/assets/words/video/jump.mp4?v=49', animVideoSquare: true, emoji: '🤸', bg: '#FFF4CC', tip: 'Bật nhảy cao lên chạm mây nào bé ơi!',
    exampleEn: 'I can jump', exampleVi: 'Con có thể nhảy cao'
  },
  swim: {
    id: 'swim', en: 'Swim', vi: 'Bơi lội', phonetic: 'xờ-uym', ipa: '/swɪm/',
    photo: '/assets/words/swim.jpg?v=37', animVideo: '/assets/words/video/swim.mp4?v=49', animVideoSquare: true, emoji: '🏊', bg: '#DFF6FF', tip: 'Bơi lội thật mát và tốt cho sức khỏe!',
    exampleEn: 'Swim in the pool', exampleVi: 'Bơi trong hồ nước mát'
  },
  dance: {
    id: 'dance', en: 'Dance', vi: 'Nhảy múa', phonetic: 'đen-x', ipa: '/dæns/',
    photo: '/assets/words/dance.jpg?v=37', animVideo: '/assets/words/video/dance.mp4?v=49', animVideoSquare: true, emoji: '💃', bg: '#FFE4EC', tip: 'Mở nhạc lên cùng nhảy múa nào!',
    exampleEn: 'Dance with music', exampleVi: 'Nhảy múa theo tiếng nhạc'
  },
  read: {
    id: 'read', en: 'Read', vi: 'Đọc sách', phonetic: 'rít-đ', ipa: '/riːd/',
    photo: '/assets/words/read.jpg?v=37', animVideo: '/assets/words/video/read.mp4?v=49', animVideoSquare: true, emoji: '📖', bg: '#DFFCF3', tip: 'Đọc sách mỗi ngày giúp bé biết thêm bao điều hay!',
    exampleEn: 'Read a storybook', exampleVi: 'Đọc quyển truyện tranh'
  },
  draw: {
    id: 'draw', en: 'Draw', vi: 'Vẽ tranh', phonetic: 'đờ-ro', ipa: '/drɔː/',
    photo: '/assets/words/draw.jpg?v=37', animVideo: '/assets/words/video/draw.mp4?v=49', animVideoSquare: true, emoji: '🖍️', bg: '#FFF0D6', tip: 'Bé dùng bút sáp vẽ bức tranh thật đẹp nha!',
    exampleEn: 'Draw a picture', exampleVi: 'Vẽ một bức tranh đẹp'
  },
  sing: {
    id: 'sing', en: 'Sing', vi: 'Ca hát', phonetic: 'xing', ipa: '/sɪŋ/',
    photo: '/assets/words/sing.jpg?v=37', animVideo: '/assets/words/video/sing.mp4?v=49', animVideoSquare: true, emoji: '🎤', bg: '#F2E7FF', tip: 'Hát vang bài ca Tiếng Anh thật vui nè!',
    exampleEn: 'I love to sing', exampleVi: 'Con rất thích ca hát'
  },
  sleep: {
    id: 'sleep', en: 'Sleep', vi: 'Đi ngủ', phonetic: 'xờ-líp', ipa: '/sliːp/',
    photo: '/assets/words/sleep.jpg?v=37', animVideo: '/assets/words/video/sleep.mp4?v=49', animVideoSquare: true, emoji: '😴', bg: '#EDE7FF', tip: 'Ngủ sớm để sáng mai dậy thật khỏe nha!',
    exampleEn: 'Sleep tight baby', exampleVi: 'Chúc bé ngủ thật ngon'
  },

  // --- CHẶNG 15: ĐẠI DƯƠNG KỲ THÚ ---
  whale: {
    id: 'whale', en: 'Whale', vi: 'Cá voi', phonetic: 'guây-ồ', ipa: '/weɪl/',
    photo: '/assets/words/whale.jpg?v=37', emoji: '🐳', bg: '#DFF6FF', tip: 'Cá voi xanh là bạn lớn nhất dưới đại dương!',
    exampleEn: 'Big blue whale', exampleVi: 'Chú cá voi xanh to lớn'
  },
  dolphin: {
    id: 'dolphin', en: 'Dolphin', vi: 'Cá heo', phonetic: 'đôl-phìn', ipa: '/ˈdɑːl.fɪn/',
    photo: '/assets/words/dolphin.jpg?v=37', emoji: '🐬', bg: '#E0F5FF', tip: 'Cá heo thông minh và rất thân thiện với bé!',
    exampleEn: 'Happy cute dolphin', exampleVi: 'Chú cá heo vui vẻ'
  },
  turtle: {
    id: 'turtle', en: 'Turtle', vi: 'Rùa biển', phonetic: 'tơ-tồ', ipa: '/ˈtɜːr.təl/',
    photo: '/assets/words/turtle.jpg?v=37', emoji: '🐢', bg: '#DFFCF3', tip: 'Rùa biển có chiếc mai cứng bơi thật dịu dàng!',
    exampleEn: 'Cute sea turtle', exampleVi: 'Chú rùa biển đáng yêu'
  },
  octopus: {
    id: 'octopus', en: 'Octopus', vi: 'Bạch tuộc', phonetic: 'óc-tơ-pợt-x', ipa: '/ˈɑːk.tə.pəs/',
    photo: '/assets/words/octopus.jpg?v=37', emoji: '🐙', bg: '#FFE8DF', tip: 'Bạn bạch tuộc có tới 8 chiếc vòi luôn đó!',
    exampleEn: 'Red sea octopus', exampleVi: 'Bạn bạch tuộc dưới biển'
  },
  crab: {
    id: 'crab', en: 'Crab', vi: 'Con cua', phonetic: 'cờ-ráp', ipa: '/kræb/',
    photo: '/assets/words/crab.jpg?v=37', emoji: '🦀', bg: '#FFE6E6', tip: 'Cua đỏ bò ngang trên bãi cát vàng thật ngộ!',
    exampleEn: 'Little red crab', exampleVi: 'Chú cua đỏ nhỏ xíu'
  },
  starfish: {
    id: 'starfish', en: 'Starfish', vi: 'Sao biển', phonetic: 'xờ-ta-phít-s', ipa: '/ˈstɑːr.fɪʃ/',
    photo: '/assets/words/starfish.jpg?v=37', emoji: '⭐', bg: '#FFF4CC', tip: 'Sao biển 5 cánh lấp lánh trên cát trắng!',
    exampleEn: 'Orange beach starfish', exampleVi: 'Sao biển màu cam trên cát'
  },
  shell: {
    id: 'shell', en: 'Shell', vi: 'Vỏ sò', phonetic: 'seo-l', ipa: '/ʃel/',
    photo: '/assets/words/shell.jpg?v=37', emoji: '🐚', bg: '#FFF0D6', tip: 'Áp vỏ sò vào tai nghe tiếng sóng biển rì rào!',
    exampleEn: 'Pretty sea shell', exampleVi: 'Chiếc vỏ sò thật đẹp'
  },
  shark: {
    id: 'shark', en: 'Shark', vi: 'Cá mập', phonetic: 'sác-k', ipa: '/ʃɑːrk/',
    photo: '/assets/words/shark.jpg?v=37', emoji: '🦈', bg: '#E6F4FF', tip: 'Baby Shark doo doo! Cá mập bơi siêu nhanh!',
    exampleEn: 'Fast baby shark', exampleVi: 'Chú cá mập con bơi nhanh'
  },

  // --- CHẶNG 16: NGHỀ NGHIỆP MƠ ƯỚC ---
  doctor: {
    id: 'doctor', en: 'Doctor', vi: 'Bác sĩ', phonetic: 'đóc-tơ', ipa: '/ˈdɑːk.tər/',
    photo: '/assets/words/doctor.jpg?v=37', emoji: '🩺', bg: '#DFFCF3', tip: 'Cô bác sĩ dịu hiền khám bệnh giúp mọi người khỏe mạnh!',
    exampleEn: 'Kind friendly doctor', exampleVi: 'Cô bác sĩ dịu hiền'
  },
  teacher: {
    id: 'teacher', en: 'Teacher', vi: 'Thầy/cô giáo', phonetic: 'ti-chơ', ipa: '/ˈtiː.tʃər/',
    photo: '/assets/words/teacher.jpg?v=37', emoji: '👩‍🏫', bg: '#FFF4CC', tip: 'Teacher là thầy giáo hoặc cô giáo. Từ này dùng cho cả hai.',
    exampleEn: 'I love my teacher', exampleVi: 'Con thương thầy/cô giáo của con'
  },
  police: {
    id: 'police', en: 'Police', vi: 'Chú công an', phonetic: 'pơ-lít-x', ipa: '/pəˈliːs/',
    photo: '/assets/words/police.jpg?v=37', emoji: '👮', bg: '#DFF6FF', tip: 'Chú công an giữ gìn trật tự an toàn cho mọi người!',
    exampleEn: 'Brave police officer', exampleVi: 'Chú công an dũng cảm'
  },
  firefighter: {
    id: 'firefighter', en: 'Firefighter', vi: 'Lính cứu hỏa', phonetic: 'phai-ơ-phai-tơ', ipa: '/ˈfaɪr.faɪ.tər/',
    photo: '/assets/words/firefighter.jpg?v=37', emoji: '🚒', bg: '#FFE6E6', tip: 'Chú lính cứu hỏa dũng cảm chữa cháy giúp mọi người!',
    exampleEn: 'Hero firefighter', exampleVi: 'Chú lính cứu hỏa anh hùng'
  },
  chef: {
    id: 'chef', en: 'Chef', vi: 'Đầu bếp', phonetic: 'sép', ipa: '/ʃef/',
    photo: '/assets/words/chef.jpg?v=37', emoji: '👨‍🍳', bg: '#FFF7D6', tip: 'Cô chú đầu bếp nấu thật nhiều món ăn ngon!',
    exampleEn: 'Happy master chef', exampleVi: 'Đầu bếp vui tính'
  },
  pilot: {
    id: 'pilot', en: 'Pilot', vi: 'Phi công', phonetic: 'pai-lợt', ipa: '/ˈpaɪ.lət/',
    photo: '/assets/words/pilot.jpg?v=37', emoji: '🧑‍✈️', bg: '#E0F5FF', tip: 'Phi công lái máy bay đưa mọi người đi du lịch!',
    exampleEn: 'Smart airline pilot', exampleVi: 'Chú phi công tài giỏi'
  },
  farmer: {
    id: 'farmer', en: 'Farmer', vi: 'Nông dân', phonetic: 'pha-mơ', ipa: '/ˈfɑːr.mər/',
    photo: '/assets/words/farmer.jpg?v=37', emoji: '🧑‍🌾', bg: '#E8FAD8', tip: 'Cô chú nông dân trồng lúa và rau củ tươi ngon!',
    exampleEn: 'Kind happy farmer', exampleVi: 'Cô chú nông dân chăm chỉ'
  },
  astronaut: {
    id: 'astronaut', en: 'Astronaut', vi: 'Phi hành gia', phonetic: 'át-xờ-trơ-nót', ipa: '/ˈæs.trə.nɑːt/',
    photo: '/assets/words/astronaut.jpg?v=37', emoji: '👩‍🚀', bg: '#EDE7FF', tip: 'Phi hành gia bay vào vũ trụ khám phá các ngôi sao!',
    exampleEn: 'Brave space astronaut', exampleVi: 'Phi hành gia khám phá vũ trụ'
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
    banner: '/assets/images/unit-greetings-minh-friend.jpg',
    chestStickerId: 'st_duck',
    lessons: [
      {
        id: 'u1_l1',
        title: 'Chào hỏi cơ bản',
        icon: '👋',
        xp: 20,
        stickerId: 'st_hello',
        wordIds: ['hello', 'bye', 'thank_you', 'good_job'],
        phrases: [
          { vi: 'Xin chào Mình Study!', tokens: ['Hello', 'Mình Study'], distractors: ['Bye', 'Cat'], emoji: '👋✨' },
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
    banner: '/assets/images/unit-colors.jpg?v=22',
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
    banner: '/assets/images/unit-animals.jpg?v=22',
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
    banner: '/assets/images/unit-family.jpg?v=22',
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
    banner: '/assets/images/unit-food.jpg?v=22',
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
    banner: '/assets/images/unit-school.jpg?v=22',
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
  {
    id: 'unit_7',
    number: 7,
    title: 'Chặng 7: Cơ thể của bé',
    shortTitle: 'Cơ thể của bé',
    subtitle: 'Nhận biết khuôn mặt xinh và đôi tay, đôi chân khỏe mạnh',
    color: '#FF7043',
    colorDark: '#D84315',
    colorSoft: '#FFE8DF',
    banner: '/assets/images/unit-body.jpg?v=22',
    chestStickerId: 'st_teeth',
    lessons: [
      {
        id: 'u7_l1',
        title: 'Khuôn mặt xinh',
        icon: '👀',
        xp: 20,
        stickerId: 'st_body',
        wordIds: ['eye', 'nose', 'mouth', 'ear'],
        phrases: [],
      },
      {
        id: 'u7_l2',
        title: 'Tay chân khỏe mạnh',
        icon: '✋',
        xp: 20,
        wordIds: ['hand', 'foot', 'hair', 'tooth'],
        phrases: [],
      },
      {
        id: 'u7_l3',
        title: 'Ôn tập Cơ thể',
        icon: '🦷',
        isReview: true,
        xp: 30,
        wordIds: ['eye', 'nose', 'hand', 'tooth', 'mouth'],
        phrases: [
          { vi: 'Rửa đôi bàn tay của con', tokens: ['Wash', 'my', 'hands'], distractors: ['Cat', 'Blue'], emoji: '✋💧' },
          { vi: 'Con đánh răng sạch sẽ', tokens: ['Brush', 'my', 'teeth'], distractors: ['Apple', 'Sun'], emoji: '🦷✨' },
        ],
      },
    ],
  },
  {
    id: 'unit_8',
    number: 8,
    title: 'Chặng 8: Trang phục của bé',
    shortTitle: 'Trang phục xinh',
    subtitle: 'Học tên áo quần, nón, giày dép và phụ kiện mỗi ngày',
    color: '#EC4899',
    colorDark: '#BE185D',
    colorSoft: '#FFE4F0',
    banner: '/assets/images/unit-clothes.jpg?v=22',
    chestStickerId: 'st_shoes',
    lessons: [
      {
        id: 'u8_l1',
        title: 'Áo quần đẹp',
        icon: '👕',
        xp: 20,
        stickerId: 'st_hat',
        wordIds: ['hat', 'shirt', 'dress', 'pants'],
        phrases: [],
      },
      {
        id: 'u8_l2',
        title: 'Giày dép & Phụ kiện',
        icon: '👟',
        xp: 20,
        wordIds: ['shoe', 'sock', 'glasses', 'jacket'],
        phrases: [],
      },
      {
        id: 'u8_l3',
        title: 'Bé tự mặc đồ giỏi',
        icon: '🧢',
        isReview: true,
        xp: 30,
        wordIds: ['hat', 'shirt', 'dress', 'shoe', 'jacket'],
        phrases: [
          { vi: 'Cái nón đỏ của con', tokens: ['My', 'red', 'hat'], distractors: ['Dog', 'Two'], emoji: '🧢❤️' },
          { vi: 'Mang giày vào nào', tokens: ['Put', 'on', 'shoes'], distractors: ['Cake', 'Moon'], emoji: '👟✨' },
        ],
      },
    ],
  },
  {
    id: 'unit_9',
    number: 9,
    title: 'Chặng 9: Ngôi nhà thân yêu',
    shortTitle: 'Ngôi nhà của bé',
    subtitle: 'Khám phá đồ dùng quen thuộc trong phòng ngủ và phòng khách',
    color: '#F59E0B',
    colorDark: '#B45309',
    colorSoft: '#FFF3D6',
    banner: '/assets/images/unit-home.jpg?v=22',
    chestStickerId: 'st_clock',
    lessons: [
      {
        id: 'u9_l1',
        title: 'Đồ đạc trong phòng',
        icon: '🛏️',
        xp: 20,
        stickerId: 'st_home',
        wordIds: ['bed', 'chair', 'table', 'door'],
        phrases: [],
      },
      {
        id: 'u9_l2',
        title: 'Đồ dùng hằng ngày',
        icon: '⏰',
        xp: 20,
        wordIds: ['lamp', 'clock', 'cup', 'spoon'],
        phrases: [],
      },
      {
        id: 'u9_l3',
        title: 'Ôn tập Ngôi nhà',
        icon: '🏠',
        isReview: true,
        xp: 30,
        wordIds: ['bed', 'chair', 'door', 'clock', 'cup'],
        phrases: [
          { vi: 'Mở cánh cửa ra nào', tokens: ['Open', 'the', 'door'], distractors: ['Fish', 'Pink'], emoji: '🚪✨' },
          { vi: 'Chiếc giường êm của con', tokens: ['My', 'cozy', 'bed'], distractors: ['Pig', 'Tree'], emoji: '🛏️💛' },
        ],
      },
    ],
  },
  {
    id: 'unit_10',
    number: 10,
    title: 'Chặng 10: Phương tiện giao thông',
    shortTitle: 'Xe cộ & Máy bay',
    subtitle: 'Gọi tên các loại xe trên đường, tàu thuyền và tên lửa',
    color: '#0EA5E9',
    colorDark: '#0369A1',
    colorSoft: '#E0F5FF',
    banner: '/assets/images/unit-vehicles.jpg?v=22',
    chestStickerId: 'st_rocket',
    lessons: [
      {
        id: 'u10_l1',
        title: 'Xe chạy trên đường',
        icon: '🚗',
        xp: 20,
        stickerId: 'st_bus',
        wordIds: ['car', 'bus', 'bike', 'train'],
        phrases: [],
      },
      {
        id: 'u10_l2',
        title: 'Bay cao & Ra khơi',
        icon: '✈️',
        xp: 25,
        wordIds: ['plane', 'boat', 'truck', 'rocket'],
        phrases: [],
      },
      {
        id: 'u10_l3',
        title: 'Chuyến đi kỳ thú',
        icon: '🚀',
        isReview: true,
        xp: 30,
        wordIds: ['car', 'bus', 'plane', 'boat', 'rocket'],
        phrases: [
          { vi: 'Chiếc xe buýt đỏ to', tokens: ['Big', 'red', 'bus'], distractors: ['Egg', 'Cat'], emoji: '🚌❤️' },
          { vi: 'Lái máy bay lên trời', tokens: ['Fly', 'a', 'plane'], distractors: ['Milk', 'Book'], emoji: '✈️☁️' },
        ],
      },
    ],
  },
  {
    id: 'unit_11',
    number: 11,
    title: 'Chặng 11: Thời tiết & Bốn mùa',
    shortTitle: 'Thời tiết quanh bé',
    subtitle: 'Nhận biết mưa nắng, cầu vồng, tuyết rơi và nóng lạnh',
    color: '#38BDF8',
    colorDark: '#0284C7',
    colorSoft: '#E6F7FF',
    banner: '/assets/images/unit-weather.jpg?v=22',
    chestStickerId: 'st_snow',
    lessons: [
      {
        id: 'u11_l1',
        title: 'Trên bầu trời cao',
        icon: '🌈',
        xp: 20,
        stickerId: 'st_umbrella',
        wordIds: ['rain', 'cloud', 'rainbow', 'snow'],
        phrases: [],
      },
      {
        id: 'u11_l2',
        title: 'Gió mát & Nóng lạnh',
        icon: '☂️',
        xp: 20,
        wordIds: ['wind', 'umbrella', 'hot', 'cold'],
        phrases: [],
      },
      {
        id: 'u11_l3',
        title: 'Dự báo thời tiết nhí',
        icon: '❄️',
        isReview: true,
        xp: 30,
        wordIds: ['rain', 'rainbow', 'snow', 'umbrella', 'cold'],
        phrases: [
          { vi: 'Nhìn kìa cầu vồng!', tokens: ['Look', 'a', 'rainbow'], distractors: ['Dog', 'Bed'], emoji: '🌈✨' },
          { vi: 'Trời lạnh quá nè', tokens: ['It', 'is', 'cold'], distractors: ['Apple', 'Car'], emoji: '❄️🧥' },
        ],
      },
    ],
  },
  {
    id: 'unit_12',
    number: 12,
    title: 'Chặng 12: Đồ chơi & Trò chơi',
    shortTitle: 'Góc đồ chơi vui',
    subtitle: 'Khám phá gấu bông, xếp hình, cánh diều và nhạc cụ vui nhộn',
    color: '#8B5CF6',
    colorDark: '#6D28D9',
    colorSoft: '#F2E7FF',
    banner: '/assets/images/unit-toys.jpg?v=22',
    chestStickerId: 'st_kite',
    lessons: [
      {
        id: 'u12_l1',
        title: 'Bạn đồ chơi thân yêu',
        icon: '🧸',
        xp: 20,
        stickerId: 'st_teddy',
        wordIds: ['teddy', 'doll', 'blocks', 'kite'],
        phrases: [],
      },
      {
        id: 'u12_l2',
        title: 'Rô-bốt & Bong bóng',
        icon: '🤖',
        xp: 25,
        wordIds: ['robot', 'drum', 'balloon', 'puzzle'],
        phrases: [],
      },
      {
        id: 'u12_l3',
        title: 'Giờ chơi thật vui',
        icon: '🎈',
        isReview: true,
        xp: 30,
        wordIds: ['teddy', 'kite', 'robot', 'balloon', 'puzzle'],
        phrases: [
          { vi: 'Bạn gấu bông dễ thương', tokens: ['My', 'cute', 'teddy'], distractors: ['Bus', 'Rain'], emoji: '🧸💖' },
          { vi: 'Thả diều bay cao', tokens: ['Fly', 'a', 'kite'], distractors: ['Bread', 'Cup'], emoji: '🪁☀️' },
        ],
      },
    ],
  },
  {
    id: 'unit_13',
    number: 13,
    title: 'Chặng 13: Rau củ & Món ngon',
    shortTitle: 'Rau củ & Bữa ngon',
    subtitle: 'Làm quen rau củ bổ dưỡng và những món ăn khoái khẩu của bé',
    color: '#22C55E',
    colorDark: '#15803D',
    colorSoft: '#E8FAD8',
    banner: '/assets/images/unit-veggies.jpg?v=22',
    chestStickerId: 'st_icecream',
    lessons: [
      {
        id: 'u13_l1',
        title: 'Rau củ tươi xanh',
        icon: '🥕',
        xp: 20,
        stickerId: 'st_carrot',
        wordIds: ['carrot', 'tomato', 'corn', 'broccoli'],
        phrases: [],
      },
      {
        id: 'u13_l2',
        title: 'Bữa ăn khoái khẩu',
        icon: '🍜',
        xp: 20,
        wordIds: ['rice', 'noodle', 'cheese', 'ice_cream'],
        phrases: [],
      },
      {
        id: 'u13_l3',
        title: 'Bé ăn ngoan mau lớn',
        icon: '🍦',
        isReview: true,
        xp: 30,
        wordIds: ['carrot', 'corn', 'rice', 'noodle', 'ice_cream'],
        phrases: [
          { vi: 'Con thích ăn cơm', tokens: ['I', 'like', 'rice'], distractors: ['Train', 'Hat'], emoji: '🍚😋' },
          { vi: 'Cây kem ngọt mát', tokens: ['Sweet', 'ice', 'cream'], distractors: ['Door', 'Dog'], emoji: '🍦💖' },
        ],
      },
    ],
  },
  {
    id: 'unit_14',
    number: 14,
    title: 'Chặng 14: Hành động vui nhộn',
    shortTitle: 'Vận động & Tài năng',
    subtitle: 'Học các động từ hằng ngày: chạy, nhảy, bơi, đọc sách và ca hát',
    color: '#F43F5E',
    colorDark: '#BE123C',
    colorSoft: '#FFE4E8',
    banner: '/assets/images/unit-actions.jpg?v=22',
    chestStickerId: 'st_sing',
    lessons: [
      {
        id: 'u14_l1',
        title: 'Vận động mỗi ngày',
        icon: '🏃',
        xp: 20,
        stickerId: 'st_jump',
        wordIds: ['run', 'jump', 'swim', 'dance'],
        phrases: [],
      },
      {
        id: 'u14_l2',
        title: 'Thói quen bé ngoan',
        icon: '🎤',
        xp: 25,
        wordIds: ['read', 'draw', 'sing', 'sleep'],
        phrases: [],
      },
      {
        id: 'u14_l3',
        title: 'Bé làm được hết!',
        icon: '🤸',
        isReview: true,
        xp: 30,
        wordIds: ['run', 'jump', 'swim', 'read', 'sing'],
        phrases: [
          { vi: 'Con có thể nhảy cao', tokens: ['I', 'can', 'jump'], distractors: ['Spoon', 'Snow'], emoji: '🤸🌟' },
          { vi: 'Con rất thích ca hát', tokens: ['I', 'love', 'to', 'sing'], distractors: ['Car', 'Hat'], emoji: '🎤🎶' },
        ],
      },
    ],
  },
  {
    id: 'unit_15',
    number: 15,
    title: 'Chặng 15: Đại dương kỳ thú',
    shortTitle: 'Khám phá Đại dương',
    subtitle: 'Lặn xuống biển xanh gặp cá voi, cá heo, rùa biển và sao biển',
    color: '#06B6D4',
    colorDark: '#0E7490',
    colorSoft: '#DFF8FF',
    banner: '/assets/images/unit-ocean.jpg?v=22',
    chestStickerId: 'st_whale',
    lessons: [
      {
        id: 'u15_l1',
        title: 'Những bạn lớn dưới biển',
        icon: '🐳',
        xp: 25,
        stickerId: 'st_dolphin',
        wordIds: ['whale', 'dolphin', 'turtle', 'octopus'],
        phrases: [],
      },
      {
        id: 'u15_l2',
        title: 'Bãi biển đầy nắng',
        icon: '🦀',
        xp: 25,
        wordIds: ['crab', 'starfish', 'shell', 'shark'],
        phrases: [],
      },
      {
        id: 'u15_l3',
        title: 'Chuyến thám hiểm biển xanh',
        icon: '🐬',
        isReview: true,
        xp: 35,
        wordIds: ['whale', 'dolphin', 'turtle', 'crab', 'starfish'],
        phrases: [
          { vi: 'Chú cá voi xanh to lớn', tokens: ['Big', 'blue', 'whale'], distractors: ['Rice', 'Bed'], emoji: '🐳🌊' },
          { vi: 'Chú rùa biển đáng yêu', tokens: ['Cute', 'sea', 'turtle'], distractors: ['Lamp', 'Bus'], emoji: '🐢💙' },
        ],
      },
    ],
  },
  {
    id: 'unit_16',
    number: 16,
    title: 'Chặng 16: Nghề nghiệp mơ ước',
    shortTitle: 'Ước mơ của bé',
    subtitle: 'Tìm hiểu bác sĩ, cô giáo, phi công và phi hành gia bay vào vũ trụ',
    color: '#6366F1',
    colorDark: '#4338CA',
    colorSoft: '#EDE7FF',
    banner: '/assets/images/unit-jobs.jpg?v=22',
    chestStickerId: 'st_astronaut',
    lessons: [
      {
        id: 'u16_l1',
        title: 'Những người giúp ích',
        icon: '🩺',
        xp: 25,
        stickerId: 'st_doctor',
        wordIds: ['doctor', 'teacher', 'police', 'firefighter'],
        phrases: [],
      },
      {
        id: 'u16_l2',
        title: 'Ước mơ bay xa',
        icon: '👩‍🚀',
        xp: 25,
        wordIds: ['chef', 'pilot', 'farmer', 'astronaut'],
        phrases: [],
      },
      {
        id: 'u16_l3',
        title: 'Tốt nghiệp Siêu sao Mình Study!',
        icon: '🎓',
        isReview: true,
        xp: 40,
        wordIds: ['doctor', 'teacher', 'chef', 'pilot', 'astronaut'],
        phrases: [
          { vi: 'Con thương thầy/cô giáo của con', tokens: ['I', 'love', 'my', 'teacher'], distractors: ['Crab', 'Rain'], emoji: '👩‍🏫💖' },
          { vi: 'Siêu sao giỏi quá đi!', tokens: ['Good', 'job', 'superstar'], distractors: ['Sock', 'Corn'], emoji: '🎓🌟' },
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
