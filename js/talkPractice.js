// ============================================================
// Mình Study Speaking Practice — 10 Chủ đề linh hoạt & 35+ câu mở đầu
// Phong cách thầy cô dạy bé Việt Nam: chậm, rõ, linh hoạt, khích lệ!
// ============================================================

export const SPEAK_SPEEDS = [
  { id: 'very_slow', label: '🐢 Chậm', rate: 0.58 },
  { id: 'kid_clear', label: '😊 Vừa', rate: 0.74 },
  { id: 'normal', label: '⚡ Nhanh', rate: 0.90 },
];

const _lastOpeningIdx = new Map();

function pickFreshOpening(topicId, list) {
  if (!list.length) return null;
  if (list.length === 1) return list[0];
  const prev = _lastOpeningIdx.has(topicId) ? _lastOpeningIdx.get(topicId) : -1;
  let next = Math.floor(Math.random() * list.length);
  if (next === prev) next = (next + 1) % list.length;
  _lastOpeningIdx.set(topicId, next);
  return list[next];
}

function safeEnKidName(rawName) {
  const clean = String(rawName || '').trim();
  if (/^[A-Za-z][A-Za-z0-9\s'-]{0,16}$/.test(clean) && !/^be\s+/i.test(clean)) {
    return clean;
  }
  const low = clean.toLowerCase();
  if (low.includes('thỏ')) return 'Little Bunny';
  if (low.includes('gấu')) return 'Little Bear';
  if (low.includes('bông')) return 'Fluffy';
  if (low.includes('cún')) return 'Little Puppy';
  if (low.includes('mèo')) return 'Little Kitty';
  return 'my friend';
}

function rolePlay(id, emoji, title, replyEn, replyVi, options) {
  return {
    id, emoji, title, color: '#7043BC', bg: '#F2E7FF',
    opening: () => ({
      replyEn, replyVi,
      teachTipVi: 'Chạm loa để nghe câu mẫu, rồi giữ micro để nói theo nhé!',
      suggestions: options.map(([en, vi]) => ({ en, vi, emoji })),
    }),
  };
}

export const TALK_TOPICS = [
  {
    id: 'free_chat',
    emoji: '✨',
    title: 'Tự do AI',
    color: '#8B5CF6',
    bg: '#F2E7FF',
    opening: (kidName) =>
      pickFreshOpening('free_chat', [
        {
          praiseVi: `Nói chuyện tự do cùng ${kidName} nè! ✨`,
          replyEn: 'Hi friend! What do you want to talk about today?',
          replyVi: 'Chào bạn nhỏ! Hôm nay bé muốn nói chuyện về gì nè?',
          suggestions: [
            { en: 'Let us talk about animals!', vi: 'Nói về động vật nha!', emoji: '🐶' },
            { en: 'I want to talk about toys!', vi: 'Bé muốn nói về đồ chơi!', emoji: '🧸' },
            { en: 'I like ice cream!', vi: 'Bé thích ăn kem lắm!', emoji: '🍦' },
          ],
        },
        {
          praiseVi: `Hôm nay ${kidName} vui không nè? 🌟`,
          replyEn: 'Hello! What makes you happy today?',
          replyVi: 'Xin chào! Hôm nay có chuyện gì làm bé vui nè?',
          suggestions: [
            { en: 'Playing with my toys!', vi: 'Chơi với đồ chơi của bé!', emoji: '🎮' },
            { en: 'Eating yummy fruit!', vi: 'Ăn trái cây ngon lắm!', emoji: '🍓' },
            { en: 'Learning English with you!', vi: 'Học Tiếng Anh cùng Mình Study!', emoji: '⭐' },
          ],
        },
        {
          praiseVi: `Mình Study thích nghe ${kidName} kể chuyện lắm! 🌈`,
          replyEn: 'Yay! What is your favorite thing in the world?',
          replyVi: 'Hoan hô! Thứ bé yêu thích nhất trên đời là gì nè?',
          suggestions: [
            { en: 'I love cute puppies!', vi: 'Bé thích cún con dễ thương!', emoji: '🐶' },
            { en: 'I love big rockets!', vi: 'Bé thích tên lửa to!', emoji: '🚀' },
            { en: 'I love sweet birthday cake!', vi: 'Bé thích bánh kem ngọt!', emoji: '🎂' },
          ],
        },
        {
          praiseVi: `Chơi hỏi đáp tự do nha ${kidName}! 🎈`,
          replyEn: 'Hello! Can you jump, dance, or sing?',
          replyVi: 'Xin chào! Bé có thể nhảy, múa hay ca hát không nè?',
          suggestions: [
            { en: 'I can jump very high!', vi: 'Bé có thể nhảy thật cao!', emoji: '🤸' },
            { en: 'I love to sing songs!', vi: 'Bé rất thích hát nè!', emoji: '🎤' },
            { en: 'I can run super fast!', vi: 'Bé chạy siêu nhanh luôn!', emoji: '🏃' },
          ],
        },
      ]),
  },
  rolePlay('ice_shop', '🍦', 'Mua kem', 'Welcome! What flavor would you like?', 'Chào bé! Bé muốn kem vị gì?', [
    ['Vanilla, please!', 'Cho con vị vani ạ!'], ['Chocolate, please!', 'Cho con vị sô-cô-la ạ!'],
  ]),
  rolePlay('market', '🛒', 'Siêu thị', 'Hello! What fruit would you like?', 'Chào bé! Bé muốn mua trái cây gì?', [
    ['Apples, please!', 'Cho con táo ạ!'], ['Bananas, please!', 'Cho con chuối ạ!'],
  ]),
  rolePlay('zoo', '🦒', 'Sở thú', 'Welcome to the zoo! Which animal shall we visit?', 'Chào bé đến sở thú! Mình đi xem con gì trước?', [
    ['The monkeys!', 'Mấy chú khỉ!'], ['The elephants!', 'Các bạn voi!'],
  ]),
  {
    id: 'greetings',
    emoji: '👋',
    title: 'Chào hỏi',
    color: '#58CC02',
    bg: '#E8FAD8',
    opening: (kidName) => {
      const enName = safeEnKidName(kidName);
      const nameSug =
        enName !== 'my friend'
          ? { en: `My name is ${enName}!`, vi: `Tên bé là ${kidName}!`, emoji: '👋' }
          : { en: 'Hello, MinhStudy!', vi: 'Xin chào Mình Study!', emoji: '👋' };
      return pickFreshOpening('greetings', [
        {
          praiseVi: `Chào ${kidName} nha! 🌟`,
          replyEn: 'Hello! What is your name?',
          replyVi: 'Xin chào! Tên của bé là gì nè?',
          suggestions: [
            nameSug,
            { en: 'I am happy to see you!', vi: 'Bé vui khi gặp bạn!', emoji: '😄' },
            { en: 'Good morning, MinhStudy!', vi: 'Chào buổi sáng Mình Study!', emoji: '☀️' },
          ],
        },
        {
          praiseVi: `Gặp ${kidName} vui quá trời luôn! 😊`,
          replyEn: 'Hello friend! How are you feeling today?',
          replyVi: 'Chào bạn nhỏ! Hôm nay bé cảm thấy thế nào nè?',
          suggestions: [
            { en: 'I am super happy!', vi: 'Bé siêu vui luôn!', emoji: '😄' },
            { en: 'I am good, thank you!', vi: 'Bé khỏe, cảm ơn nha!', emoji: '👍' },
            { en: 'I am a little sleepy.', vi: 'Bé hơi buồn ngủ xíu.', emoji: '😴' },
          ],
        },
        {
          praiseVi: `Hôm nay ${kidName} mấy tuổi rồi ta? 🎂`,
          replyEn: 'Nice to meet you! How old are you?',
          replyVi: 'Rất vui được gặp bé! Bé mấy tuổi rồi nha?',
          suggestions: [
            { en: 'I am four years old!', vi: 'Bé 4 tuổi rồi nè!', emoji: '4️⃣' },
            { en: 'I am five years old!', vi: 'Bé 5 tuổi rồi nè!', emoji: '5️⃣' },
            { en: 'I am six years old!', vi: 'Bé 6 tuổi rồi nè!', emoji: '6️⃣' },
          ],
        },
      ]);
    },
  },
  {
    id: 'animals_colors',
    emoji: '🐶',
    title: 'Động vật',
    color: '#FF9600',
    bg: '#FFF0D6',
    opening: () =>
      pickFreshOpening('animals_colors', [
        {
          praiseVi: 'Vương quốc động vật nè! 🐾',
          replyEn: 'What animal do you like best?',
          replyVi: 'Bé thích con vật nào nhất nè?',
          suggestions: [
            { en: 'I like cute dogs!', vi: 'Bé thích chó cún dễ thương!', emoji: '🐶' },
            { en: 'I like little cats!', vi: 'Bé thích mèo con!', emoji: '🐱' },
            { en: 'I like white rabbits!', vi: 'Bé thích thỏ trắng!', emoji: '🐰' },
          ],
        },
        {
          praiseVi: 'Cùng đoán tiếng kêu động vật nha! 🦁',
          replyEn: 'Woof woof! Do you like dogs or cats?',
          replyVi: 'Gâu gâu! Bé thích chó cún hay mèo con hơn nè?',
          suggestions: [
            { en: 'I like dogs, woof woof!', vi: 'Bé thích chó, gâu gâu!', emoji: '🐶' },
            { en: 'I like cats, meow meow!', vi: 'Bé thích mèo, meo meo!', emoji: '🐱' },
            { en: 'I like both of them!', vi: 'Bé thích cả hai bạn luôn!', emoji: '💖' },
          ],
        },
        {
          praiseVi: 'Lặn xuống đại dương gặp bạn mới nè! 🐬',
          replyEn: 'Splash! Do you like dolphins or whales?',
          replyVi: 'Ào ào! Bé thích cá heo hay cá voi xanh nè?',
          suggestions: [
            { en: 'I like cute dolphins!', vi: 'Bé thích cá heo dễ thương!', emoji: '🐬' },
            { en: 'I like big blue whales!', vi: 'Bé thích cá voi xanh to!', emoji: '🐳' },
            { en: 'I like green sea turtles!', vi: 'Bé thích rùa biển xanh!', emoji: '🐢' },
          ],
        },
        {
          praiseVi: 'Đi sở thú chơi nha bé ơi! 🐘',
          replyEn: 'Look at the zoo! Do you see a big elephant?',
          replyVi: 'Nhìn sở thú kìa! Bé có thích chú voi to không nè?',
          suggestions: [
            { en: 'Yes! Elephants are so big!', vi: 'Có! Voi to quá trời luôn!', emoji: '🐘' },
            { en: 'I like funny monkeys!', vi: 'Bé thích khỉ con tinh nghịch!', emoji: '🐵' },
            { en: 'I like brave lions!', vi: 'Bé thích sư tử dũng cảm!', emoji: '🦁' },
          ],
        },
      ]),
  },
  {
    id: 'food_fruits',
    emoji: '🍎',
    title: 'Đồ ăn ngon',
    color: '#A560E8',
    bg: '#F2E7FF',
    opening: () =>
      pickFreshOpening('food_fruits', [
        {
          praiseVi: 'Bữa tiệc món ngon nè! 😋',
          replyEn: 'Yummy! What fruit do you like to eat?',
          replyVi: 'Ngon quá! Bé thích ăn trái cây gì nhất nè?',
          suggestions: [
            { en: 'I like red apples!', vi: 'Bé thích táo đỏ!', emoji: '🍎' },
            { en: 'I like yellow bananas!', vi: 'Bé thích chuối vàng!', emoji: '🍌' },
            { en: 'I like sweet grapes!', vi: 'Bé thích nho ngọt!', emoji: '🍇' },
          ],
        },
        {
          praiseVi: 'Đến giờ ăn tráng miệng rồi nè! 🍦',
          replyEn: 'Mmm! Do you like ice cream or cake?',
          replyVi: 'Chà! Bé thích ăn kem hay bánh kem hơn nè?',
          suggestions: [
            { en: 'I love sweet ice cream!', vi: 'Bé mê kem ngọt mát!', emoji: '🍦' },
            { en: 'I like birthday cake!', vi: 'Bé thích bánh kem sinh nhật!', emoji: '🎂' },
            { en: 'I like fresh milk too!', vi: 'Bé cũng thích uống sữa tươi!', emoji: '🥛' },
          ],
        },
        {
          praiseVi: 'Hôm nay bé ăn gì cho khỏe mạnh nè? 🍚',
          replyEn: 'Are you hungry? Do you like rice or noodles?',
          replyVi: 'Bé đói bụng chưa? Bé thích ăn cơm hay mì nè?',
          suggestions: [
            { en: 'I like warm rice!', vi: 'Bé thích ăn cơm nóng!', emoji: '🍚' },
            { en: 'I like yummy noodles!', vi: 'Bé thích ăn mì ngon!', emoji: '🍜' },
            { en: 'I like crunchy carrots!', vi: 'Bé thích cà rốt giòn!', emoji: '🥕' },
          ],
        },
      ]),
  },
  {
    id: 'colors_numbers',
    emoji: '🎨',
    title: 'Màu & Số',
    color: '#EC4899',
    bg: '#FFE4F0',
    opening: () =>
      pickFreshOpening('colors_numbers', [
        {
          praiseVi: 'Cầu vồng rực rỡ quá nè! 🌈',
          replyEn: 'Look at the rainbow! What color do you love?',
          replyVi: 'Nhìn cầu vồng kìa! Bé thích màu nào nhất nè?',
          suggestions: [
            { en: 'I love bright red!', vi: 'Bé thích màu đỏ rực!', emoji: '❤️' },
            { en: 'I love sky blue!', vi: 'Bé thích màu xanh dương!', emoji: '💙' },
            { en: 'I love pretty pink!', vi: 'Bé thích màu hồng xinh!', emoji: '🩷' },
          ],
        },
        {
          praiseVi: 'Cùng đếm số siêu nhanh nha! 🖐️',
          replyEn: 'Let us count! Can you count from one to five?',
          replyVi: 'Cùng đếm nào! Bé đếm từ một tới năm nha!',
          suggestions: [
            { en: 'One, two, three, four, five!', vi: 'Một, hai, ba, bốn, năm!', emoji: '🖐️' },
            { en: 'I have two red apples!', vi: 'Bé có hai quả táo đỏ!', emoji: '🍎' },
            { en: 'I see three yellow stars!', vi: 'Bé thấy ba ngôi sao vàng!', emoji: '⭐' },
          ],
        },
        {
          praiseVi: 'Trò chơi tìm màu sắc quanh bé nè! 👀',
          replyEn: 'Look around! Can you see something green or yellow?',
          replyVi: 'Nhìn quanh phòng nha! Bé có thấy gì màu xanh lá hay vàng không?',
          suggestions: [
            { en: 'I see a green tree!', vi: 'Bé thấy cái cây màu xanh lá!', emoji: '🌳' },
            { en: 'I see a yellow sun!', vi: 'Bé thấy mặt trời màu vàng!', emoji: '☀️' },
            { en: 'I like purple grapes!', vi: 'Bé thích màu tím như nho!', emoji: '💜' },
          ],
        },
      ]),
  },
  {
    id: 'family',
    emoji: '👨‍👩‍👧‍👦',
    title: 'Gia đình',
    color: '#FF4B82',
    bg: '#FFE4EC',
    opening: () =>
      pickFreshOpening('family', [
        {
          praiseVi: 'Gia đình thương nhau nè! 💖',
          replyEn: 'Who do you love most in your family?',
          replyVi: 'Trong nhà bé thương ai nhất nè?',
          suggestions: [
            { en: 'I love Mom and Dad!', vi: 'Con thương Ba và Mẹ!', emoji: '💖' },
            { en: 'I love my whole family!', vi: 'Con thương cả gia đình!', emoji: '👨‍👩‍👧‍👦' },
            { en: 'I love Grandma and Grandpa!', vi: 'Con thương Ông và Bà!', emoji: '👵👴' },
          ],
        },
        {
          praiseVi: 'Ở nhà bé hay chơi cùng ai nè? 🏡',
          replyEn: 'Who plays games with you at home?',
          replyVi: 'Ở nhà ai hay chơi trò chơi cùng bé nè?',
          suggestions: [
            { en: 'Dad plays ball with me!', vi: 'Ba chơi đá bóng cùng con!', emoji: '⚽' },
            { en: 'Mom reads books to me!', vi: 'Mẹ đọc sách cho con nghe!', emoji: '📚' },
            { en: 'My family is so happy!', vi: 'Nhà con lúc nào cũng vui!', emoji: '😄' },
          ],
        },
        {
          praiseVi: 'Nói lời yêu thương ngọt ngào nha! 🥰',
          replyEn: 'Can you say something sweet to Mom or Dad?',
          replyVi: 'Bé thử nói một câu thật ngọt với Ba hoặc Mẹ bằng Tiếng Anh nha!',
          suggestions: [
            { en: 'Thank you, Mom! I love you!', vi: 'Con cảm ơn Mẹ! Con yêu Mẹ!', emoji: '👩💖' },
            { en: 'Thank you, Dad! You are great!', vi: 'Con cảm ơn Ba! Ba tuyệt lắm!', emoji: '👨🌟' },
            { en: 'Good night, Mom and Dad!', vi: 'Chúc Ba Mẹ ngủ ngon!', emoji: '🌙' },
          ],
        },
      ]),
  },
  {
    id: 'toys_play',
    emoji: '🧸',
    title: 'Đồ chơi',
    color: '#F59E0B',
    bg: '#FFF4CC',
    opening: () =>
      pickFreshOpening('toys_play', [
        {
          praiseVi: 'Góc đồ chơi vui nhộn nè! 🎈',
          replyEn: 'Playtime! What is your favorite toy?',
          replyVi: 'Đến giờ chơi rồi! Món đồ chơi bé thích nhất là gì nè?',
          suggestions: [
            { en: 'I love my cute teddy bear!', vi: 'Bé thích bạn gấu bông!', emoji: '🧸' },
            { en: 'I like my cool robot!', vi: 'Bé thích chú rô-bốt ngầu!', emoji: '🤖' },
            { en: 'I like colorful blocks!', vi: 'Bé thích xếp hình sắc màu!', emoji: '🧱' },
          ],
        },
        {
          praiseVi: 'Ra công viên chơi nha bé ơi! 🪁',
          replyEn: 'Let us play outside! Do you like balls or kites?',
          replyVi: 'Ra ngoài chơi nha! Bé thích đá bóng hay thả diều nè?',
          suggestions: [
            { en: 'I like to kick the ball!', vi: 'Bé thích đá quả bóng!', emoji: '⚽' },
            { en: 'I want to fly a kite!', vi: 'Bé muốn thả cánh diều bay cao!', emoji: '🪁' },
            { en: 'I love colorful balloons!', vi: 'Bé thích bong bóng nhiều màu!', emoji: '🎈' },
          ],
        },
        {
          praiseVi: 'Bé thích vẽ hay chơi nhạc cụ nè? 🎨',
          replyEn: 'Fun! Do you like to draw or play the drum?',
          replyVi: 'Vui quá! Bé thích vẽ tranh hay đánh trống tùng tùng nè?',
          suggestions: [
            { en: 'I love to draw pictures!', vi: 'Bé thích vẽ tranh lắm!', emoji: '🖍️' },
            { en: 'I can play the drum!', vi: 'Bé biết đánh trống nè!', emoji: '🥁' },
            { en: 'I like to do puzzles!', vi: 'Bé thích chơi ghép hình!', emoji: '🧩' },
          ],
        },
      ]),
  },
  {
    id: 'vehicles',
    emoji: '🚀',
    title: 'Xe cộ',
    color: '#0EA5E9',
    bg: '#E0F5FF',
    opening: () =>
      pickFreshOpening('vehicles', [
        {
          praiseVi: 'Bíp bíp! Lên đường khám phá nha! 🚗',
          replyEn: 'Beep beep! Do you like cars, buses, or trains?',
          replyVi: 'Bíp bíp! Bé thích xe hơi, xe buýt hay tàu hỏa nè?',
          suggestions: [
            { en: 'I like fast red cars!', vi: 'Bé thích xe hơi đỏ chạy nhanh!', emoji: '🚗' },
            { en: 'I like big buses!', vi: 'Bé thích xe buýt to!', emoji: '🚌' },
            { en: 'I like long trains!', vi: 'Bé thích đoàn tàu hỏa dài!', emoji: '🚂' },
          ],
        },
        {
          praiseVi: 'Bay vút lên bầu trời nào! ✈️',
          replyEn: 'Whoosh! Do you want to fly a plane or a rocket?',
          replyVi: 'Vù vù! Bé muốn lái máy bay hay tên lửa lên mặt trăng nè?',
          suggestions: [
            { en: 'I want to fly a rocket!', vi: 'Bé muốn bay tên lửa!', emoji: '🚀' },
            { en: 'I like big airplanes!', vi: 'Bé thích máy bay to!', emoji: '✈️' },
            { en: 'I like sailing on a boat!', vi: 'Bé thích đi thuyền trên biển!', emoji: '⛵' },
          ],
        },
      ]),
  },
  {
    id: 'daily_fun',
    emoji: '☀️',
    title: 'Thời tiết',
    color: '#1CB0F6',
    bg: '#DFF6FF',
    opening: () =>
      pickFreshOpening('daily_fun', [
        {
          praiseVi: 'Dự báo thời tiết nhí nè! ☀️',
          replyEn: 'Look outside! Is it sunny or rainy today?',
          replyVi: 'Nhìn ra cửa sổ kìa! Hôm nay trời nắng hay trời mưa nè?',
          suggestions: [
            { en: 'It is sunny and warm!', vi: 'Trời nắng ấm đẹp lắm!', emoji: '☀️' },
            { en: 'It is rainy! I have an umbrella!', vi: 'Trời mưa! Bé có cây dù!', emoji: '☂️' },
            { en: 'I see white clouds!', vi: 'Bé thấy mây trắng bồng bềnh!', emoji: '☁️' },
          ],
        },
        {
          praiseVi: 'Hôm nay bé mặc đồ gì xinh thế? 🧢',
          replyEn: 'What are you wearing today? A shirt or a hat?',
          replyVi: 'Hôm nay bé mặc đồ gì nè? Áo thun hay đội nón xinh?',
          suggestions: [
            { en: 'I wear a cute shirt!', vi: 'Bé mặc chiếc áo thun xinh!', emoji: '👕' },
            { en: 'I like my red hat!', vi: 'Bé thích chiếc nón đỏ!', emoji: '🧢' },
            { en: 'I put on my cool shoes!', vi: 'Bé mang đôi giày siêu đẹp!', emoji: '👟' },
          ],
        },
        {
          praiseVi: 'Trời nóng hay trời lạnh nè bé ơi? ❄️',
          replyEn: 'Brrr! Do you like hot sunny days or cold snow?',
          replyVi: 'Bé thích ngày nắng ấm hay trời có tuyết rơi lạnh nè?',
          suggestions: [
            { en: 'I like sunny days!', vi: 'Bé thích ngày nắng đẹp!', emoji: '🌞' },
            { en: 'I want to see white snow!', vi: 'Bé muốn ngắm tuyết trắng!', emoji: '❄️' },
            { en: 'I love bright rainbows!', vi: 'Bé thích cầu vồng sau mưa!', emoji: '🌈' },
          ],
        },
      ]),
  },
  {
    id: 'dreams_jobs',
    emoji: '👩‍🚀',
    title: 'Ước mơ',
    color: '#6366F1',
    bg: '#EDE7FF',
    opening: () =>
      pickFreshOpening('dreams_jobs', [
        {
          praiseVi: 'Ước mơ siêu sao của bé nè! 🌟',
          replyEn: 'When you grow up, what do you want to be?',
          replyVi: 'Lớn lên bé mơ ước làm nghề gì nè?',
          suggestions: [
            { en: 'I want to be a doctor!', vi: 'Bé muốn làm bác sĩ!', emoji: '🩺' },
            { en: 'I want to be an astronaut!', vi: 'Bé muốn làm phi hành gia!', emoji: '👩‍🚀' },
            { en: 'I want to be a teacher!', vi: 'Bé muốn làm thầy/cô giáo!', emoji: '👩‍🏫' },
          ],
        },
        {
          praiseVi: 'Bé thích làm đầu bếp hay phi công nè? 👨‍🍳',
          replyEn: 'Cool! Do you want to be a chef or a pilot?',
          replyVi: 'Ngầu quá! Bé thích làm đầu bếp nấu ăn ngon hay phi công lái máy bay?',
          suggestions: [
            { en: 'I want to be a chef!', vi: 'Bé muốn làm đầu bếp!', emoji: '👨‍🍳' },
            { en: 'I want to be a pilot!', vi: 'Bé muốn làm phi công!', emoji: '🧑‍✈️' },
            { en: 'I want to be a firefighter!', vi: 'Bé muốn làm lính cứu hỏa!', emoji: '🚒' },
          ],
        },
      ]),
  },
];

export async function sendTalkTurn({ topicId, userText, turnIndex, history, kidName, lang = 'en', apiKey }) {
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers['x-gemini-api-key'] = apiKey;

  const res = await fetch('/api/chat-practice', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      topicId,
      userText,
      turnIndex,
      history,
      kidName,
      lang,
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Mình Study đang bận xíu, bé thử lại nhé!');
  }
  return data;
}
