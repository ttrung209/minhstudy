// ============================================================
// Mình Study Shared AI Engine (used by both local server.js & Vercel /api/*)
// - Gemini Vision Photo-to-Lesson + Smart Fallback
// - Teacher Mình Study Beginner English Speaking Practice + Smart Local
// ============================================================

async function analyzeWithGemini({ imageBase64, mimeType, level, hint, kidName, apiKey }) {
  const levelGuide = {
    easy: {
      label: 'Cấp 1 — Mới làm quen (3-5 tuổi)',
      wordCount: 4,
      phraseCount: 1,
      style:
        'Choose 4 ultra-simple, concrete 1-word English nouns/adjectives clearly visible in the photo (like Mom, Dad, Smile, Dog, Red, Apple, Tree). Create 1 very short 2-word phrase (like "Happy Mom" or "Cute dog").',
    },
    medium: {
      label: 'Cấp 2 — Tập ghép câu (5-7 tuổi)',
      wordCount: 5,
      phraseCount: 2,
      style:
        'Choose 5 friendly everyday English words clearly related to people, objects, colors, or actions in the photo. Create 2 simple 3-word sentences (like "I love Mom", "My happy family", "A cute puppy").',
    },
    hard: {
      label: 'Cấp 3 — Khám phá kể chuyện (7-9 tuổi)',
      wordCount: 6,
      phraseCount: 2,
      style:
        'Choose 6 richer beginner-elementary English words (nouns, verbs, feelings, settings) from the photo. Create 2 descriptive 4-word sentences about the photo (like "My family is happy", "We play together outside").',
    },
  }[level] || {
    label: 'Cấp 1 — Mới làm quen',
    wordCount: 4,
    phraseCount: 1,
    style:
      'Choose 4 ultra-simple English words clearly visible in the photo and 1 short 2-word phrase.',
  };

  const prompt = `You are Mình Study, a super warm, playful English teacher creating a Duolingo-style mini English lesson for a young Vietnamese child named "${kidName || 'Bé Yêu'}".

Look carefully at the uploaded photo.${hint ? ` Parent's note about the photo: "${hint}".` : ''}
Difficulty level selected: ${levelGuide.label}.
Instructions: ${levelGuide.style}

Return ONLY valid JSON matching this exact schema (all explanations, titles, tips, and translations must use warm, natural SOUTHERN Vietnamese — văn phong miền Nam / Sài Gòn like 'Ba', 'Mẹ', 'nha', 'nè', 'dễ thương', 'con' — NEVER Northern Vietnamese like 'Bố', 'cháu'):
{
  "title": "Short cute Vietnamese lesson title (e.g., 'Gia đình vui vẻ của bé')",
  "sceneSummaryVi": "1 cheerful Southern Vietnamese sentence describing what Mình Study sees in the photo to delight the child",
  "themeIcon": "1 single relevant emoji",
  "words": [
    {
      "en": "English word (Title Case, 1-2 words max)",
      "vi": "Accurate kid-friendly Southern Vietnamese meaning",
      "phonetic": "Easy Vietnamese phonetic pronunciation guide for kids (e.g., 'phe-mơ-li', 'hép-pi')",
      "ipa": "/ipa/",
      "emoji": "1 matching cute emoji",
      "bg": "soft pastel hex color like #FFE4EC, #E8FAD8, #DFF6FF, #FFF4CC, #F2E7FF",
      "tip": "Short fun Southern Vietnamese memory tip referencing the photo",
      "exampleEn": "Simple 2-4 word English example",
      "exampleVi": "Southern Vietnamese translation of example"
    }
  ],
  "phrases": [
    {
      "vi": "Southern Vietnamese meaning of the phrase",
      "tokens": ["Each", "word", "in", "order"],
      "distractors": ["Two", "extra"],
      "emoji": "1-2 cute emojis"
    }
  ]
}

Important rules:
- Produce exactly ${levelGuide.wordCount} distinct words in "words" and ${levelGuide.phraseCount} item(s) in "phrases".
- Every English word must be safe, positive, child-appropriate, and directly tied to what is actually visible in the photo.
- Do not include markdown fences, only raw JSON.`;

  const models = ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-3.5-flash'];
  let lastError = null;

  for (const model of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inline_data: {
                    mime_type: mimeType || 'image/jpeg',
                    data: imageBase64,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.45,
            responseMimeType: 'application/json',
          },
        }),
      });

      if (!response.ok) {
        const errText = await response.text().catch(() => '');
        lastError = new Error(`Gemini API (${model}) lỗi ${response.status}: ${errText.slice(0, 180)}`);
        continue;
      }

      const data = await response.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const textPart = parts.find((p) => typeof p.text === 'string' && !p.thought) || parts[0];
      const rawText = textPart?.text;
      if (!rawText) {
        lastError = new Error('Gemini không trả về nội dung bài học.');
        continue;
      }

      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
      const parsed = JSON.parse(cleaned);
      if (!Array.isArray(parsed.words) || parsed.words.length < 3) {
        lastError = new Error('Dữ liệu từ vựng từ AI chưa đầy đủ.');
        continue;
      }
      return { lesson: parsed, model };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error('Không thể kết nối Gemini Vision API.');
}

const SMART_TEMPLATES = {
  family: {
    title: 'Gia đình thân yêu trong ảnh',
    sceneSummaryVi: 'Mình Study thấy một bức ảnh gia đình thật ấm áp và tràn đầy tiếng cười! Cùng học các từ Tiếng Anh về gia đình nha!',
    themeIcon: '👨‍👩‍👧‍👦',
    easy: {
      words: [
        { en: 'Family', vi: 'Gia đình', phonetic: 'phe-mơ-li', ipa: '/ˈfæm.əl.i/', emoji: '👨‍👩‍👧‍👦', bg: '#FFE4EC', tip: 'Cả nhà mình chụp ảnh cùng nhau thật vui!', exampleEn: 'My family', exampleVi: 'Gia đình của bé' },
        { en: 'Mom', vi: 'Mẹ', phonetic: 'mom', ipa: '/mɑːm/', emoji: '👩', bg: '#FFF0F5', tip: 'Mẹ luôn ở bên yêu thương bé!', exampleEn: 'Love Mom', exampleVi: 'Thương Mẹ' },
        { en: 'Dad', vi: 'Ba', phonetic: 'đát', ipa: '/dæd/', emoji: '👨', bg: '#DFF6FF', tip: 'Ba luôn che chở và chơi cùng bé!', exampleEn: 'Love Dad', exampleVi: 'Thương Ba' },
        { en: 'Smile', vi: 'Nụ cười', phonetic: 'xờ-mai-ồ', ipa: '/smaɪl/', emoji: '😊', bg: '#FFF4CC', tip: 'Cười thật tươi khi chụp hình nha!', exampleEn: 'Big smile!', exampleVi: 'Cười thật tươi!' },
      ],
      phrases: [
        { vi: 'Gia đình vui vẻ', tokens: ['Happy', 'family'], distractors: ['Cat', 'Blue'], emoji: '👨‍👩‍👧‍👦💖' },
      ],
    },
    medium: {
      words: [
        { en: 'Family', vi: 'Gia đình', phonetic: 'phe-mơ-li', ipa: '/ˈfæm.əl.i/', emoji: '👨‍👩‍👧‍👦', bg: '#FFE4EC', tip: 'Những người thân yêu nhất trong ảnh!', exampleEn: 'My happy family', exampleVi: 'Gia đình hạnh phúc của bé' },
        { en: 'Mom', vi: 'Mẹ', phonetic: 'mom', ipa: '/mɑːm/', emoji: '👩', bg: '#FFF0F5', tip: 'Gọi Mẹ bằng Tiếng Anh thật ngọt ngào!', exampleEn: 'I love Mom', exampleVi: 'Con thương Mẹ' },
        { en: 'Dad', vi: 'Ba', phonetic: 'đát', ipa: '/dæd/', emoji: '👨', bg: '#DFF6FF', tip: 'Gọi Ba thật to nào bé ơi!', exampleEn: 'I love Dad', exampleVi: 'Con thương Ba' },
        { en: 'Happy', vi: 'Vui vẻ', phonetic: 'hép-pi', ipa: '/ˈhæp.i/', emoji: '😄', bg: '#FFF4CC', tip: 'Ai trong ảnh cũng cười thật rạng rỡ!', exampleEn: 'We are happy', exampleVi: 'Nhà mình thật vui' },
        { en: 'Love', vi: 'Yêu thương', phonetic: 'lớp-v', ipa: '/lʌv/', emoji: '❤️', bg: '#FFE8E8', tip: 'Trái tim yêu thương dành cho cả nhà!', exampleEn: 'I love you', exampleVi: 'Con thương cả nhà' },
      ],
      phrases: [
        { vi: 'Con thương Mẹ', tokens: ['I', 'love', 'Mom'], distractors: ['Dog', 'Tree'], emoji: '👩❤️' },
        { vi: 'Gia đình vui vẻ của bé', tokens: ['My', 'happy', 'family'], distractors: ['Fish', 'Red'], emoji: '👨‍👩‍👧‍👦✨' },
      ],
    },
    hard: {
      words: [
        { en: 'Family', vi: 'Gia đình', phonetic: 'phe-mơ-li', ipa: '/ˈfæm.əl.i/', emoji: '👨‍👩‍👧‍👦', bg: '#FFE4EC', tip: 'Gia đình là điều tuyệt vời nhất!', exampleEn: 'My loving family', exampleVi: 'Gia đình đầy yêu thương' },
        { en: 'Parents', vi: 'Ba mẹ', phonetic: 'pe-rần-tx', ipa: '/ˈper.ənts/', emoji: '👫', bg: '#DFF6FF', tip: 'Từ ghép chỉ cả Ba và Mẹ!', exampleEn: 'I love my parents', exampleVi: 'Con thương ba mẹ của con' },
        { en: 'Together', vi: 'Cùng nhau', phonetic: 'tơ-ghé-đơ', ipa: '/təˈɡeð.ər/', emoji: '🤝', bg: '#E8FAD8', tip: 'Cả nhà luôn ở bên cạnh nhau!', exampleEn: 'We are together', exampleVi: 'Chúng ta ở bên nhau' },
        { en: 'Smile', vi: 'Mỉm cười', phonetic: 'xờ-mai-ồ', ipa: '/smaɪl/', emoji: '😁', bg: '#FFF4CC', tip: 'Nụ cười tỏa nắng trong bức ảnh!', exampleEn: 'Everyone is smiling', exampleVi: 'Mọi người đều đang cười' },
        { en: 'Photo', vi: 'Bức ảnh', phonetic: 'phâu-tâu', ipa: '/ˈfoʊ.toʊ/', emoji: '📸', bg: '#F2E7FF', tip: 'Bức ảnh kỷ niệm đáng nhớ của nhà mình!', exampleEn: 'A nice family photo', exampleVi: 'Một bức ảnh gia đình đẹp' },
        { en: 'Home', vi: 'Mái ấm / Nhà', phonetic: 'hôm', ipa: '/hoʊm/', emoji: '🏡', bg: '#FFECDC', tip: 'Ngôi nhà ấm áp đầy tiếng cười!', exampleEn: 'Sweet home', exampleVi: 'Mái ấm ngọt ngào' },
      ],
      phrases: [
        { vi: 'Gia đình bé rất vui vẻ', tokens: ['My', 'family', 'is', 'happy'], distractors: ['Apple', 'Blue'], emoji: '👨‍👩‍👧‍👦😄' },
        { vi: 'Cả nhà cười cùng nhau', tokens: ['We', 'smile', 'together'], distractors: ['Sleepy', 'Book'], emoji: '📸✨' },
      ],
    },
  },
  animals: {
    title: 'Những bạn động vật dễ thương',
    sceneSummaryVi: 'Ồ! Mình Study nhìn thấy các bạn thú dễ thương quá trời! Cùng học tên Tiếng Anh về các bạn ấy nha!',
    themeIcon: '🐶',
    easy: {
      words: [
        { en: 'Dog', vi: 'Con chó', phonetic: 'đóg', ipa: '/dɔːɡ/', emoji: '🐶', bg: '#FFECDC', tip: 'Gâu gâu! Bạn cún thật thân thiện!', exampleEn: 'Cute dog', exampleVi: 'Chú cún dễ thương' },
        { en: 'Cat', vi: 'Con mèo', phonetic: 'két', ipa: '/kæt/', emoji: '🐱', bg: '#FFF4CC', tip: 'Meo meo! Bộ lông mềm mịn quá!', exampleEn: 'Little cat', exampleVi: 'Chú mèo nhỏ' },
        { en: 'Rabbit', vi: 'Con thỏ', phonetic: 'rá-bịt', ipa: '/ˈræb.ɪt/', emoji: '🐰', bg: '#FFE4EC', tip: 'Đôi tai dài nhảy lóc cóc!', exampleEn: 'White rabbit', exampleVi: 'Chú thỏ trắng' },
        { en: 'Grass', vi: 'Bãi cỏ', phonetic: 'gờ-rát-x', ipa: '/ɡræs/', emoji: '🌿', bg: '#E8FAD8', tip: 'Thảm cỏ xanh mướt để chạy nhảy!', exampleEn: 'Green grass', exampleVi: 'Cỏ màu xanh lá' },
      ],
      phrases: [
        { vi: 'Chú cún dễ thương', tokens: ['Cute', 'dog'], distractors: ['Cake', 'Moon'], emoji: '🐶💖' },
      ],
    },
    medium: {
      words: [
        { en: 'Puppy', vi: 'Chó con', phonetic: 'pắp-pi', ipa: '/ˈpʌp.i/', emoji: '🐶', bg: '#FFECDC', tip: 'Chú chó con nhỏ xíu vui tính!', exampleEn: 'Play with puppy', exampleVi: 'Chơi cùng chó con' },
        { en: 'Kitten', vi: 'Mèo con', phonetic: 'kít-tần', ipa: '/ˈkɪt.ən/', emoji: '🐱', bg: '#FFF4CC', tip: 'Mèo con dễ thương lắm nè!', exampleEn: 'Cute little kitten', exampleVi: 'Chú mèo con dễ thương' },
        { en: 'Elephant', vi: 'Con voi', phonetic: 'é-lơ-phần', ipa: '/ˈel.ɪ.fənt/', emoji: '🐘', bg: '#DFF6FF', tip: 'Chú voi có chiếc vòi thật dài!', exampleEn: 'Baby elephant', exampleVi: 'Chú voi con' },
        { en: 'Friend', vi: 'Người bạn', phonetic: 'phờ-ren-đ', ipa: '/frend/', emoji: '🤗', bg: '#FFE4EC', tip: 'Các bạn thú chơi thân với nhau!', exampleEn: 'Animal friends', exampleVi: 'Những người bạn động vật' },
        { en: 'Play', vi: 'Chơi đùa', phonetic: 'pờ-lây', ipa: '/pleɪ/', emoji: '⚽', bg: '#E8FAD8', tip: 'Cùng chạy nhảy vui chơi ngoài trời!', exampleEn: 'Play outside', exampleVi: 'Chơi ở ngoài trời' },
      ],
      phrases: [
        { vi: 'Bé thương động vật', tokens: ['I', 'love', 'animals'], distractors: ['Bread', 'Pen'], emoji: '🐾💖' },
        { vi: 'Chú chó con vui vẻ', tokens: ['A', 'happy', 'puppy'], distractors: ['Purple', 'Egg'], emoji: '🐶✨' },
      ],
    },
    hard: {
      words: [
        { en: 'Animal', vi: 'Động vật', phonetic: 'e-nơ-mồ', ipa: '/ˈæn.ɪ.məl/', emoji: '🐾', bg: '#FFECDC', tip: 'Thế giới các loài vật kỳ diệu!', exampleEn: 'Cute wild animals', exampleVi: 'Các loài vật dễ thương' },
        { en: 'Puppy', vi: 'Chó con', phonetic: 'pắp-pi', ipa: '/ˈpʌp.i/', emoji: '🐶', bg: '#FFF4CC', tip: 'Bạn chó con vẫy đuôi rối rít!', exampleEn: 'The puppy is happy', exampleVi: 'Chú chó con đang vui' },
        { en: 'Garden', vi: 'Khu vườn', phonetic: 'ga-đần', ipa: '/ˈɡɑːr.dən/', emoji: '🌻', bg: '#E8FAD8', tip: 'Khu vườn đầy nắng và hoa!', exampleEn: 'In the sunny garden', exampleVi: 'Trong khu vườn đầy nắng' },
        { en: 'Sunny', vi: 'Có nắng đẹp', phonetic: 'xăn-ni', ipa: '/ˈsʌn.i/', emoji: '☀️', bg: '#FFF7D6', tip: 'Ông mặt trời chiếu nắng ấm áp!', exampleEn: 'A sunny morning', exampleVi: 'Một buổi sáng nắng đẹp' },
        { en: 'Jump', vi: 'Nhảy lên', phonetic: 'dăm-p', ipa: '/dʒʌmp/', emoji: '🐇', bg: '#FFE4EC', tip: 'Bạn thỏ nhảy thật cao!', exampleEn: 'Rabbits can jump', exampleVi: 'Thỏ có thể nhảy' },
        { en: 'Cute', vi: 'Dễ thương', phonetic: 'kiu-t', ipa: '/kjuːt/', emoji: '🥰', bg: '#F2E7FF', tip: 'Khen các bạn thú thật dễ thương!', exampleEn: 'They are so cute', exampleVi: 'Các bạn ấy dễ thương quá' },
      ],
      phrases: [
        { vi: 'Chú chó con đang chơi đùa', tokens: ['The', 'puppy', 'is', 'playing'], distractors: ['Cake', 'Moon'], emoji: '🐶⚽' },
        { vi: 'Khu vườn hôm nay đầy nắng', tokens: ['The', 'garden', 'is', 'sunny'], distractors: ['Milk', 'Book'], emoji: '🌻☀️' },
      ],
    },
  },
  food: {
    title: 'Bữa tiệc trái cây & món ngon',
    sceneSummaryVi: 'Chà! Bức ảnh có nhiều trái cây và món ăn trông ngon quá trời! Cùng học Tiếng Anh chủ đề món ngon nha!',
    themeIcon: '🍓',
    easy: {
      words: [
        { en: 'Apple', vi: 'Quả táo', phonetic: 'áp-pồ', ipa: '/ˈæp.əl/', emoji: '🍎', bg: '#FFE6E6', tip: 'Quả táo đỏ giòn tan ngọt lành!', exampleEn: 'Red apple', exampleVi: 'Táo màu đỏ' },
        { en: 'Banana', vi: 'Quả chuối', phonetic: 'bơ-na-nơ', ipa: '/bəˈnæn.ə/', emoji: '🍌', bg: '#FFF7D6', tip: 'Chuối vàng thơm ngon giàu năng lượng!', exampleEn: 'Yellow banana', exampleVi: 'Chuối màu vàng' },
        { en: 'Milk', vi: 'Sữa', phonetic: 'miu-k', ipa: '/mɪlk/', emoji: '🥛', bg: '#DFF6FF', tip: 'Ly sữa trắng giúp bé cao lớn!', exampleEn: 'Fresh milk', exampleVi: 'Sữa tươi' },
        { en: 'Cake', vi: 'Bánh ngọt', phonetic: 'kếch', ipa: '/keɪk/', emoji: '🧁', bg: '#F2E7FF', tip: 'Chiếc bánh kem xinh xắn quá!', exampleEn: 'Sweet cake', exampleVi: 'Bánh kem ngọt' },
      ],
      phrases: [
        { vi: 'Táo đỏ ngon quá', tokens: ['Yummy', 'apple'], distractors: ['Frog', 'Blue'], emoji: '🍎😋' },
      ],
    },
    medium: {
      words: [
        { en: 'Fruit', vi: 'Trái cây', phonetic: 'phờ-rút', ipa: '/fruːt/', emoji: '🍉', bg: '#E8FAD8', tip: 'Ăn nhiều trái cây rất tốt cho sức khỏe!', exampleEn: 'I like fruit', exampleVi: 'Bé thích trái cây' },
        { en: 'Orange', vi: 'Quả cam', phonetic: 'ó-rình', ipa: '/ˈɔːr.ɪndʒ/', emoji: '🍊', bg: '#FFF0D6', tip: 'Nước cam tươi mát thật ngon!', exampleEn: 'Sweet orange', exampleVi: 'Quả cam ngọt' },
        { en: 'Cake', vi: 'Bánh kem', phonetic: 'kếch', ipa: '/keɪk/', emoji: '🎂', bg: '#FFE4EC', tip: 'Món bánh ai cũng thích mê!', exampleEn: 'I like cake', exampleVi: 'Bé thích bánh kem' },
        { en: 'Yummy', vi: 'Ngon tuyệt', phonetic: 'dăm-mi', ipa: '/ˈjʌm.i/', emoji: '😋', bg: '#FFF4CC', tip: 'Khen món ăn ngon bằng Tiếng Anh!', exampleEn: 'It is yummy!', exampleVi: 'Món này ngon quá!' },
        { en: 'Eat', vi: 'Ăn', phonetic: 'ít', ipa: '/iːt/', emoji: '🍽️', bg: '#DFF6FF', tip: 'Cùng thưởng thức bữa ăn ngon nào!', exampleEn: 'Eat an apple', exampleVi: 'Ăn một quả táo' },
      ],
      phrases: [
        { vi: 'Bé thích ăn trái cây', tokens: ['I', 'like', 'fruit'], distractors: ['Dog', 'Sun'], emoji: '🍎🍌' },
        { vi: 'Bánh kem ngon tuyệt', tokens: ['Cake', 'is', 'yummy'], distractors: ['Cat', 'Tree'], emoji: '🧁😋' },
      ],
    },
    hard: {
      words: [
        { en: 'Delicious', vi: 'Thơm ngon', phonetic: 'đi-lí-xợt-x', ipa: '/dɪˈlɪʃ.əs/', emoji: '😋', bg: '#FFF4CC', tip: 'Từ hay hơn của Yummy cho bé lớn!', exampleEn: 'Delicious food', exampleVi: 'Món ăn thơm ngon' },
        { en: 'Sweet', vi: 'Ngọt ngào', phonetic: 'xờ-uít', ipa: '/swiːt/', emoji: '🍯', bg: '#FFE4EC', tip: 'Vị ngọt thanh của trái cây chín!', exampleEn: 'Sweet banana', exampleVi: 'Quả chuối ngọt' },
        { en: 'Healthy', vi: 'Tốt cho sức khỏe', phonetic: 'heo-thi', ipa: '/ˈhel.θi/', emoji: '💪', bg: '#E8FAD8', tip: 'Ăn hoa quả và uống sữa thật khỏe!', exampleEn: 'Healthy snacks', exampleVi: 'Bữa phụ lành mạnh' },
        { en: 'Drink', vi: 'Uống', phonetic: 'đờ-ring-k', ipa: '/drɪŋk/', emoji: '🥤', bg: '#DFF6FF', tip: 'Uống sữa và nước mỗi ngày nha!', exampleEn: 'Drink some milk', exampleVi: 'Uống một chút sữa' },
        { en: 'Breakfast', vi: 'Bữa sáng', phonetic: 'bờ-réc-phợt-xt', ipa: '/ˈbrek.fəst/', emoji: '🥐', bg: '#FFECDC', tip: 'Bữa sáng đầy đủ năng lượng!', exampleEn: 'Time for breakfast', exampleVi: 'Đến giờ ăn sáng rồi' },
        { en: 'Share', vi: 'Chia sẻ', phonetic: 'se-ơ', ipa: '/ʃer/', emoji: '🤝', bg: '#F2E7FF', tip: 'Bé ngoan biết chia sẻ đồ ăn ngon!', exampleEn: 'Share the cake', exampleVi: 'Chia sẻ bánh kem' },
      ],
      phrases: [
        { vi: 'Trái cây rất tốt cho sức khỏe', tokens: ['Fruit', 'is', 'very', 'healthy'], distractors: ['Moon', 'Pig'], emoji: '🍎💪' },
        { vi: 'Bé thích uống sữa mỗi sáng', tokens: ['I', 'drink', 'fresh', 'milk'], distractors: ['Lion', 'Bag'], emoji: '🥛☀️' },
      ],
    },
  },
};

function detectFallbackCategory({ hint = '', fileName = '', sampleKey = '' }) {
  if (sampleKey && SMART_TEMPLATES[sampleKey]) return sampleKey;
  const hay = `${hint} ${fileName}`.toLowerCase();
  if (/(gia đình|gia dinh|family|mẹ|me|ba|bố|bo|ông|bà|con|em bé|baby|mom|dad|parent|nhà|nha)/.test(hay)) {
    return 'family';
  }
  if (/(chó|cho|mèo|meo|cún|cun|thú|thu|động vật|dong vat|dog|cat|pet|animal|zoo|vịt|thỏ|voi|công viên|park)/.test(hay)) {
    return 'animals';
  }
  if (/(ăn|an|trái cây|trai cay|hoa quả|táo|chuối|bánh|sữa|food|fruit|cake|apple|milk|meal|breakfast|lunch|dinner)/.test(hay)) {
    return 'food';
  }
  return 'family';
}

function buildFallbackLesson({ level, hint, fileName, sampleKey }) {
  const safeLevel = ['easy', 'medium', 'hard'].includes(level) ? level : 'easy';
  const category = detectFallbackCategory({ hint, fileName, sampleKey });
  const tpl = SMART_TEMPLATES[category] || SMART_TEMPLATES.family;
  const tier = tpl[safeLevel];
  const cleanHint = (hint || '').trim();
  const useCustomTitle = !sampleKey && cleanHint.length >= 4;
  const shortHint =
    cleanHint.length > 36
      ? `${cleanHint.slice(0, 36).replace(/\s+\S*$/, '')}...`
      : cleanHint;
  return {
    title: useCustomTitle ? `Chủ đề: ${shortHint}` : tpl.title,
    sceneSummaryVi: useCustomTitle
      ? `Mình Study thích bức ảnh "${cleanHint}" của bé quá trời! Cùng học bộ từ vựng Tiếng Anh này nha!`
      : tpl.sceneSummaryVi,
    themeIcon: tpl.themeIcon,
    words: tier.words,
    phrases: tier.phrases,
  };
}

const rolePlays = new Map([
  ['ice_shop', {
    role: 'an ice cream seller helping the child choose flavor, cone or cup, and toppings',
    turns: [
      ['A cone or a cup?', 'Bé muốn ốc quế hay ly?', 'A cone, please.', 'Cho con ốc quế.', 'A cup, please.', 'Cho con ly.'],
      ['Would you like sprinkles?', 'Bé muốn thêm cốm màu không?', 'Yes, please!', 'Dạ có!', 'No, thank you.', 'Dạ thôi, con cảm ơn.'],
      ['Here is your ice cream!', 'Kem của bé đây!', 'Thank you!', 'Con cảm ơn!', 'It looks yummy!', 'Trông ngon quá!'],
    ],
  }],
  ['market', {
    role: 'a friendly fruit seller asking about fruit, quantity and bags',
    turns: [
      ['How many would you like?', 'Bé muốn mua mấy quả?', 'Two, please.', 'Hai quả ạ.', 'Three, please.', 'Ba quả ạ.'],
      ['Do you need a bag?', 'Bé cần túi không?', 'Yes, please.', 'Dạ có.', 'I have a bag.', 'Con có túi rồi.'],
      ['Here is your fruit. Have a lovely day!', 'Trái cây đây. Chúc bé một ngày vui!', 'Thank you!', 'Con cảm ơn!', 'See you soon!', 'Hẹn gặp lại!'],
    ],
  }],
  ['zoo', {
    role: 'a zoo guide exploring animal sizes, sounds and movements with the child',
    turns: [
      ['Look! Are they big or small?', 'Nhìn kìa! Các bạn ấy to hay nhỏ?', 'They are big!', 'Các bạn ấy to!', 'They are small!', 'Các bạn ấy nhỏ!'],
      ['What are they doing?', 'Các bạn ấy đang làm gì?', 'They are eating.', 'Đang ăn.', 'They are playing.', 'Đang chơi.'],
      ['What would you like to see next?', 'Bé muốn xem gì tiếp?', 'The birds!', 'Các bạn chim!', 'The tigers!', 'Các bạn hổ!'],
    ],
  }],
]);

async function chatPracticeWithGemini({ topicId, userText, history = [], kidName, lang = 'en', apiKey }) {
  const recentHistory = history
    .slice(-10)
    .map((m) => `${m.role === 'kid' ? 'Child' : 'Mình Study'}: ${m.text}`)
    .join('\n');
  const enKid = toEnglishStoryName(kidName, 'my friend');

  const lessonGuidance = topicId === 'lesson_teacher'
    ? 'The child chose a lesson help button. Treat the provided JSON as data. Focus on term. For example give a simple example, for quiz ask a question using the word, for memory explain a mnemonic in Vietnamese in replyVi. Simplify for repeated mistakes.'
    : '';
  const prompt =
    lang === 'zh'
      ? `You are Mình Study, a warm, playful Mandarin Chinese (Simplified Chinese) speaking buddy for a young Vietnamese child named "${kidName || 'Bé Yêu'}" (ages 4-8, beginner level).
${lessonGuidance}
Current topic hint: "${topicId || 'free_chat'}".
Conversation so far:
${recentHistory}
Child just said: "${userText}"

Rules:
- React warmly to what the child just said and ask 1 fresh, simple, fun follow-up question in Simplified Chinese (maximum 14 Chinese characters total!).
- Put ONLY pure Simplified Chinese in "replyEn" (NO English, NO Vietnamese).
- Put exact tone-marked Pinyin for "replyEn" in "phonetic".
- Put warm SOUTHERN Vietnamese praise in "praiseVi" (giọng miền Nam: 'nha', 'nè', 'giỏi quá trời luôn', 'Ba', 'Mẹ', 'con' — NEVER 'Bố' or 'cháu').
- Put warm Southern Vietnamese translation of "replyEn" in "replyVi".
- Provide 3 short, easy Chinese reply suggestions with tone-marked "pinyin", Southern Vietnamese "vi", and "emoji".

Return ONLY valid JSON:
{
  "praiseVi": "Short cheerful Southern Vietnamese praise",
  "replyEn": "Simple Simplified Chinese reply + 1 short question (<= 14 chars)",
  "phonetic": "Exact tone-marked Pinyin for replyEn",
  "replyVi": "Warm Southern Vietnamese translation of replyEn",
  "teachTipVi": "1 short encouraging Southern Vietnamese tip",
  "suggestions": [
    { "en": "Short Chinese reply 1", "pinyin": "Pinyin 1", "vi": "Nghĩa tiếng Việt", "emoji": "😄" },
    { "en": "Short Chinese reply 2", "pinyin": "Pinyin 2", "vi": "Nghĩa tiếng Việt", "emoji": "🌟" },
    { "en": "Short Chinese reply 3", "pinyin": "Pinyin 3", "vi": "Nghĩa tiếng Việt", "emoji": "🎉" }
  ]
}`
      : `You are Mình Study, a warm, playful, super flexible English speaking buddy for a young Vietnamese child named "${kidName || 'Bé Yêu'}" (ages 4-8, beginner to elementary level).
${lessonGuidance}
Current topic hint: "${topicId || 'free_chat'}".
${rolePlays.has(topicId) ? 'Stay in character as ' + rolePlays.get(topicId).role + '. Model one natural sentence in teachTipVi with a brief Vietnamese explanation.' : ''}
Conversation so far:
${recentHistory}
Child just said: "${userText}"

Teaching & conversation rules:
- BE FLEXIBLE AND GENUINELY RESPONSIVE: React directly to whatever the child just said (even if they change topic to dinosaurs, superheroes, ice cream, pets, school, toys, cartoons, games, weather, dreams, or anything!). Follow their curiosity naturally!
- NEVER repeat a question you already asked in the conversation above — always move the conversation forward with a fresh, fun, imaginative, kid-friendly follow-up question!
- Keep English clear, joyful, and easy to repeat: 1–2 short sentences (maximum 12 English words total!).
- CRITICAL FOR "replyEn": Use ONLY 100% pure English words — NEVER put Vietnamese words or diacritics (like "Bé Thỏ" or "Bé Yêu") inside "replyEn" (call the child "my friend" or "${enKid}" instead!).
- Vary your questions creatively: ask about colors, counts ("How many...?"), sounds ("What sound does it make?"), "Do you like X or Y?", "Can you...?", "Where...?", pretend-play ("Let's fly to the moon!"), etc.
- Always warmly praise the child in SOUTHERN Vietnamese first (giọng miền Nam: 'nha', 'nè', 'giỏi quá trời luôn', 'Ba', 'Mẹ', 'con' — NEVER Northern 'Bố' or 'cháu')!
- In "replyVi", write 100% pure, warm Southern Vietnamese translation of "replyEn" with ZERO English words so Vietnamese TTS reads smoothly.
- Provide 3 varied, fun, easy suggested English replies (including 1 playful/creative answer!) with natural Southern Vietnamese meanings and matching emojis.

Return ONLY valid JSON:
{
  "praiseVi": "Short cheerful Southern Vietnamese praise",
  "replyEn": "Warm, simple, flexible English reply + 1 fresh short follow-up question (<= 12 words)",
  "phonetic": "Easy Vietnamese phonetic pronunciation for replyEn",
  "replyVi": "100% pure warm Southern Vietnamese translation of replyEn",
  "teachTipVi": "1 short encouraging Southern Vietnamese tip",
  "suggestions": [
    { "en": "Short reply 1", "vi": "Nghĩa tiếng Việt miền Nam", "emoji": "😄" },
    { "en": "Short reply 2", "vi": "Nghĩa tiếng Việt miền Nam", "emoji": "🌟" },
    { "en": "Fun creative reply 3", "vi": "Nghĩa tiếng Việt miền Nam", "emoji": "🎉" }
  ]
}`;

  const models = ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-3.5-flash'];
  let lastError = null;
  for (const model of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.78,
            responseMimeType: 'application/json',
          },
        }),
      });
      if (!response.ok) {
        lastError = new Error(`Gemini Chat (${model}) lỗi ${response.status}`);
        continue;
      }
      const data = await response.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const textPart = parts.find((p) => typeof p.text === 'string' && !p.thought) || parts[0];
      const rawText = textPart?.text;
      if (!rawText) continue;
      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
      const parsed = JSON.parse(cleaned);
      if (parsed && parsed.replyEn) {
        if (lang !== 'zh') {
          parsed.replyEn = sanitizeEnglishStoryText(parsed.replyEn, kidName, enKid, '', '');
        }
        return { mode: 'gemini', model, reply: parsed };
      }
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('Không thể kết nối Gemini AI.');
}

function buildSmartLocalChatReply({ topicId, userText = '', turnIndex = 0, kidName = 'Bé Yêu', lang = 'en' }) {
  const scene = rolePlays.get(topicId);
  if (scene && lang === 'en') {
    const index = Math.abs(Math.trunc(Number(turnIndex) || 0)) % scene.turns.length;
    const [replyEn, replyVi, first, firstVi, second, secondVi] = scene.turns[index];
    return {
      replyEn, replyVi,
      teachTipVi: 'Bé thử nói “' + first + '” nhé!',
      suggestions: [
        { en: first, vi: firstVi, emoji: '⭐' },
        { en: second, vi: secondVi, emoji: '🌈' },
      ],
    };
  }
  if (lang === 'zh') {
    const zhTurns = [
      {
        praiseVi: `Bé ${kidName} nói Tiếng Trung siêu dễ thương luôn! 🌟`,
        replyEn: '你真棒！你喜欢苹果还是香蕉？',
        phonetic: 'Nǐ zhēn bàng! Nǐ xǐ huan píng guǒ hái shì xiāng jiāo?',
        replyVi: 'Bé giỏi quá! Bé thích quả táo hay quả chuối nè?',
        teachTipVi: 'Bé nhớ đọc rõ 4 thanh điệu Tiếng Trung nha!',
        suggestions: [
          { en: '我喜欢苹果！', pinyin: 'Wǒ xǐ huan píng guǒ!', vi: 'Con thích quả táo!', emoji: '🍎' },
          { en: '我喜欢香蕉！', pinyin: 'Wǒ xǐ huan xiāng jiāo!', vi: 'Con thích quả chuối!', emoji: '🍌' },
          { en: '我都喜欢！', pinyin: 'Wǒ dōu xǐ huan!', vi: 'Con thích cả hai luôn!', emoji: '😋' },
        ],
      },
      {
        praiseVi: `Hoan hô ${kidName} nói rõ ràng lắm nè! 👏`,
        replyEn: '太好了！你会游泳还是会唱歌？',
        phonetic: 'Tài hǎo le! Nǐ huì yóu yǒng hái shì huì chàng gē?',
        replyVi: 'Tuyệt quá! Bé biết bơi lội hay thích ca hát nè?',
        teachTipVi: 'Chạm câu gợi ý bên dưới để nghe phát âm chuẩn nha!',
        suggestions: [
          { en: '我会游泳！', pinyin: 'Wǒ huì yóu yǒng!', vi: 'Con biết bơi lội!', emoji: '🏊' },
          { en: '我爱唱歌！', pinyin: 'Wǒ ài chàng gē!', vi: 'Con thích ca hát!', emoji: '🎤' },
          { en: '我会跳舞！', pinyin: 'Wǒ huì tiào wǔ!', vi: 'Con biết nhảy múa!', emoji: '💃' },
        ],
      },
      {
        praiseVi: `Giỏi quá trời luôn ${kidName} ơi! 💖`,
        replyEn: '真可爱！你喜欢小猫还是小狗？',
        phonetic: 'Zhēn kě ài! Nǐ xǐ huan xiǎo māo hái shì xiǎo gǒu?',
        replyVi: 'Dễ thương quá! Bé thích mèo con hay cún con nè?',
        teachTipVi: 'Mỗi ngày nói 5 câu Tiếng Trung là bé giỏi vù vù luôn!',
        suggestions: [
          { en: '我喜欢小猫！', pinyin: 'Wǒ xǐ huan xiǎo māo!', vi: 'Con thích mèo con!', emoji: '🐱' },
          { en: '我喜欢小狗！', pinyin: 'Wǒ xǐ huan xiǎo gǒu!', vi: 'Con thích cún con!', emoji: '🐶' },
          { en: '我喜欢兔子！', pinyin: 'Wǒ xǐ huan tù zi!', vi: 'Con thích thỏ trắng!', emoji: '🐰' },
        ],
      },
    ];
    return zhTurns[turnIndex % zhTurns.length];
  }
  const low = userText.toLowerCase();

  const animalMap = [
    { re: /\bdog|puppy|chó|cún/, en: 'dogs', sound: 'Woof woof!', vi: 'chú cún', emoji: '🐶' },
    { re: /\bcat|kitten|mèo/, en: 'cats', sound: 'Meow meow!', vi: 'chú mèo', emoji: '🐱' },
    { re: /\bduck|vịt/, en: 'ducks', sound: 'Quack quack!', vi: 'chú vịt giống Mình Study', emoji: '🦆' },
    { re: /\brabbit|bunny|thỏ/, en: 'rabbits', sound: 'Hop hop!', vi: 'chú thỏ tai dài', emoji: '🐰' },
    { re: /\belephant|voi/, en: 'elephants', sound: 'Big elephant!', vi: 'chú voi con', emoji: '🐘' },
    { re: /\blion|sư tử/, en: 'lions', sound: 'Roar!', vi: 'chú sư tử', emoji: '🦁' },
    { re: /\bfish|cá/, en: 'fish', sound: 'Swim swim!', vi: 'chú cá nhỏ', emoji: '🐠' },
  ];

  const colorMap = [
    { re: /\bred|đỏ/, en: 'red', ph: 'rét', vi: 'màu đỏ', emoji: '❤️' },
    { re: /\bblue|xanh dương/, en: 'blue', ph: 'bờ-lu', vi: 'màu xanh dương', emoji: '💙' },
    { re: /\byellow|vàng/, en: 'yellow', ph: 'dê-lâu', vi: 'màu vàng', emoji: '💛' },
    { re: /\bgreen|xanh lá/, en: 'green', ph: 'gờ-rin', vi: 'màu xanh lá', emoji: '💚' },
    { re: /\bpink|hồng/, en: 'pink', ph: 'ping-k', vi: 'màu hồng', emoji: '🩷' },
    { re: /\bpurple|tím/, en: 'purple', ph: 'pơ-pồ', vi: 'màu tím', emoji: '💜' },
  ];

  const foodMap = [
    { re: /\bapple|táo/, en: 'apples', ph: 'áp-pồ-z', vi: 'quả táo', emoji: '🍎' },
    { re: /\bbanana|chuối/, en: 'bananas', ph: 'bơ-na-nơ-z', vi: 'quả chuối', emoji: '🍌' },
    { re: /\bmilk|sữa/, en: 'milk', ph: 'miu-k', vi: 'sữa tươi', emoji: '🥛' },
    { re: /\bcake|bánh/, en: 'cake', ph: 'kếch', vi: 'bánh kem', emoji: '🎂' },
    { re: /\borange|cam/, en: 'oranges', ph: 'ó-rình-z', vi: 'quả cam', emoji: '🍊' },
    { re: /\bwater|nước/, en: 'water', ph: 'o-tơ', vi: 'nước uống', emoji: '💧' },
  ];

  const hitAnimal = animalMap.find((a) => a.re.test(low));
  const hitColor = colorMap.find((c) => c.re.test(low));
  const hitFood = foodMap.find((f) => f.re.test(low));

  if (/\bbye|goodbye|tạm biệt/.test(low)) {
    return {
      praiseVi: `Bé ${kidName} chào tạm biệt ngoan quá trời! 🌟`,
      replyEn: 'Bye bye! Good job today! See you!',
      phonetic: 'bai bai! gút chóp tơ-đây! xi diu!',
      replyVi: 'Tạm biệt bé nha! Hôm nay bé nói giỏi lắm!',
      suggestions: [
        { en: 'Thank you, MinhStudy!', vi: 'Cảm ơn Mình Study!', emoji: '🙏' },
        { en: 'See you!', vi: 'Hẹn gặp lại!', emoji: '👋' },
      ],
    };
  }

  if (topicId === 'greetings') {
    if (turnIndex === 0) {
      return {
        praiseVi: `Hoan hô ${kidName}! Bé chào tự tin quá trời luôn! 🎉`,
        replyEn: 'Nice to meet you! How are you today?',
        phonetic: 'nai-x tu mít diu! hao a diu tơ-đây?',
        replyVi: 'Rất vui được gặp bé! Hôm nay bé thấy sao nè?',
        suggestions: [
          { en: 'I am happy!', vi: 'Bé rất vui!', emoji: '😄' },
          { en: 'I am good, thank you!', vi: 'Bé khỏe, cảm ơn!', emoji: '👍' },
          { en: 'I am great!', vi: 'Bé tuyệt vời!', emoji: '🌟' },
        ],
      };
    }
    if (turnIndex === 1) {
      return {
        praiseVi: 'Giỏi quá chừng! Giọng bé dễ thương quá nè! ☀️',
        replyEn: 'Awesome! How old are you?',
        phonetic: 'ó-xầm! hao âu-đ a diu?',
        replyVi: 'Tuyệt quá! Bé mấy tuổi rồi nha?',
        suggestions: [
          { en: 'I am four!', vi: 'Bé 4 tuổi!', emoji: '4️⃣' },
          { en: 'I am five!', vi: 'Bé 5 tuổi!', emoji: '5️⃣' },
          { en: 'I am six!', vi: 'Bé 6 tuổi!', emoji: '6️⃣' },
        ],
      };
    }
    if (turnIndex === 2) {
      return {
        praiseVi: 'Bé lớn giỏi quá đi! Mình Study vỗ tay khen bé nè! 👏',
        replyEn: 'Wow! What color do you like?',
        phonetic: 'goao! goát cơ-lơ đu diu lai-k?',
        replyVi: 'Ồ! Bé thích màu gì nhất nè?',
        suggestions: [
          { en: 'I like red!', vi: 'Bé thích màu đỏ!', emoji: '❤️' },
          { en: 'I like blue!', vi: 'Bé thích màu xanh!', emoji: '💙' },
          { en: 'I like yellow!', vi: 'Bé thích màu vàng!', emoji: '💛' },
        ],
      };
    }
    return {
      praiseVi: `Siêu đỉnh luôn ${kidName}! Bé nói Tiếng Anh hay quá trời! 🏆`,
      replyEn: hitColor
        ? `I like ${hitColor.en} too! You are amazing!`
        : 'You speak English so well! Good job!',
      phonetic: hitColor ? `ai lai-k ${hitColor.ph} tu!` : 'gút chóp!',
      replyVi: hitColor
        ? `Mình Study cũng thích ${hitColor.vi} luôn! Bé siêu quá đi!`
        : 'Bé nói Tiếng Anh giỏi quá trời luôn!',
      suggestions: [
        { en: 'Thank you, MinhStudy!', vi: 'Cảm ơn Mình Study!', emoji: '🙏' },
        { en: 'Bye bye, MinhStudy!', vi: 'Tạm biệt Mình Study!', emoji: '👋' },
      ],
    };
  }

  if (topicId === 'animals_colors') {
    if (hitAnimal && turnIndex < 2) {
      return {
        praiseVi: `Đúng rồi! Mình Study nghe rõ bé nói về ${hitAnimal.vi} nè! ${hitAnimal.emoji}`,
        replyEn: `${hitAnimal.sound} Cute ${hitAnimal.en}! What color do you like?`,
        replyVi: `${hitAnimal.sound} Các bạn ${hitAnimal.vi} dễ thương quá! Bé thích màu gì?`,
        suggestions: [
          { en: 'I like blue!', vi: 'Bé thích xanh dương!', emoji: '💙' },
          { en: 'I like pink!', vi: 'Bé thích màu hồng!', emoji: '🩷' },
          { en: 'I like green!', vi: 'Bé thích xanh lá!', emoji: '💚' },
        ],
      };
    }
    if (hitColor) {
      return {
        praiseVi: `Màu ${hitColor.vi} đẹp quá bé ơi! ${hitColor.emoji}`,
        replyEn: `Nice! I like ${hitColor.en} too! Do you like yellow ducks?`,
        replyVi: `Đẹp quá! Mình Study cũng thích ${hitColor.vi}! Bé có thích vịt vàng không?`,
        suggestions: [
          { en: 'Yes! I like yellow ducks!', vi: 'Có! Bé thích vịt vàng!', emoji: '🐥' },
          { en: 'I like pink pigs!', vi: 'Bé thích heo hồng!', emoji: '🐷' },
          { en: 'I like white rabbits!', vi: 'Bé thích thỏ trắng!', emoji: '🐰' },
        ],
      };
    }
    return {
      praiseVi: 'Giỏi lắm bé ơi! 🌟',
      replyEn: 'So cute! Can you count one, two, three with MinhStudy?',
      replyVi: 'Dễ thương quá! Bé đếm một, hai, ba cùng Mình Study nha!',
      suggestions: [
        { en: 'One, two, three!', vi: 'Một, hai, ba!', emoji: '1️⃣' },
        { en: 'One, two, three, four, five!', vi: 'Một đến năm!', emoji: '🖐️' },
      ],
    };
  }

  if (topicId === 'food_fruits') {
    if (hitFood && turnIndex < 2) {
      return {
        praiseVi: `Ngon quá trời! Bé đọc rõ lắm nè! ${hitFood.emoji}`,
        replyEn: `Yummy ${hitFood.en}! Do you like milk or water?`,
        replyVi: `${hitFood.vi} ngon tuyệt! Bé thích uống sữa hay nước lọc?`,
        suggestions: [
          { en: 'I like milk!', vi: 'Bé thích uống sữa!', emoji: '🥛' },
          { en: 'I like water!', vi: 'Bé thích uống nước!', emoji: '💧' },
          { en: 'Milk is yummy!', vi: 'Sữa ngon tuyệt!', emoji: '😋' },
        ],
      };
    }
    return {
      praiseVi: 'Giỏi quá bé ơi! 🍓🎉',
      replyEn: 'Good job! Do you like birthday cake?',
      replyVi: 'Giỏi lắm! Bé có thích bánh sinh nhật không nè?',
      suggestions: [
        { en: 'Yes, cake is yummy!', vi: 'Có, bánh kem ngon lắm!', emoji: '🎂' },
        { en: 'Thank you, MinhStudy!', vi: 'Cảm ơn Mình Study!', emoji: '💖' },
      ],
    };
  }

  if (topicId === 'family') {
    if (turnIndex === 0) {
      return {
        praiseVi: 'Ôi ngọt ngào quá trời! Ba Mẹ nghe sẽ vui lắm nè! 💖',
        replyEn: 'So sweet! Do you love Grandma and Grandpa too?',
        replyVi: 'Ngọt ngào quá! Bé có thương Ông và Bà nữa không nè?',
        suggestions: [
          { en: 'Yes! I love Grandma and Grandpa!', vi: 'Dạ có! Con thương Ông Bà!', emoji: '👵👴' },
          { en: 'Hello, Grandma!', vi: 'Con chào Bà nha!', emoji: '👋' },
        ],
      };
    }
    return {
      praiseVi: 'Bé ngoan quá trời luôn! 🌟',
      replyEn: 'Wonderful! Can you say "Thank you, Mom"?',
      replyVi: 'Tuyệt vời! Bé nói "Con cảm ơn Mẹ" bằng Tiếng Anh nha!',
      suggestions: [
        { en: 'Thank you, Mom!', vi: 'Con cảm ơn Mẹ!', emoji: '👩💖' },
        { en: 'Thank you, Dad!', vi: 'Con cảm ơn Ba!', emoji: '👨💖' },
      ],
    };
  }

  if (topicId === 'toys_play') {
    const pool = [
      {
        praiseVi: 'Đồ chơi vui quá trời luôn! 🧸',
        replyEn: 'So fun! What color is your favorite toy?',
        replyVi: 'Vui quá! Món đồ chơi bé thích nhất có màu gì nè?',
        suggestions: [
          { en: 'It is bright red!', vi: 'Nó màu đỏ rực!', emoji: '❤️' },
          { en: 'It is blue and yellow!', vi: 'Nó màu xanh dương và vàng!', emoji: '💙' },
          { en: 'It is very cute!', vi: 'Nó dễ thương lắm luôn!', emoji: '✨' },
        ],
      },
      {
        praiseVi: 'Bé kể chuyện đồ chơi hay quá nè! 🎈',
        replyEn: 'Awesome! Do you like flying a kite or kicking a ball?',
        replyVi: 'Tuyệt vời! Bé thích thả diều hay đá bóng hơn nè?',
        suggestions: [
          { en: 'I like to fly a kite!', vi: 'Bé thích thả diều!', emoji: '🪁' },
          { en: 'I love kicking the ball!', vi: 'Bé thích đá bóng!', emoji: '⚽' },
          { en: 'I like playing with blocks!', vi: 'Bé thích xếp hình!', emoji: '🧱' },
        ],
      },
    ];
    return pool[turnIndex % pool.length];
  }

  if (topicId === 'vehicles') {
    const pool = [
      {
        praiseVi: 'Vù vù! Bé rành xe cộ quá trời luôn! 🚗',
        replyEn: 'Zoom zoom! Where do you want to go by rocket?',
        replyVi: 'Vù vù! Bé muốn lái tên lửa bay đi đâu chơi nè?',
        suggestions: [
          { en: 'I want to fly to the moon!', vi: 'Bé muốn bay lên mặt trăng!', emoji: '🌙' },
          { en: 'I want to see bright stars!', vi: 'Bé muốn ngắm các ngôi sao!', emoji: '⭐' },
          { en: 'I like riding a red bus!', vi: 'Bé thích đi xe buýt màu đỏ!', emoji: '🚌' },
        ],
      },
      {
        praiseVi: 'Bíp bíp! Giỏi quá bé ơi! ✈️',
        replyEn: 'Cool! Can you ride a bike or sail a boat?',
        replyVi: 'Ngầu quá! Bé thích chạy xe đạp hay đi thuyền trên biển nè?',
        suggestions: [
          { en: 'I can ride a bike!', vi: 'Bé biết chạy xe đạp nè!', emoji: '🚲' },
          { en: 'I want to sail a boat!', vi: 'Bé muốn đi thuyền trên biển!', emoji: '⛵' },
          { en: 'I like big airplanes!', vi: 'Bé thích máy bay to lắm!', emoji: '✈️' },
        ],
      },
    ];
    return pool[turnIndex % pool.length];
  }

  if (topicId === 'dreams_jobs') {
    const pool = [
      {
        praiseVi: `Ước mơ của ${kidName} siêu tuyệt vời luôn! 🌟`,
        replyEn: 'Wow, what a great dream! Do you like helping people?',
        replyVi: 'Ồ, ước mơ tuyệt quá trời! Bé thích giúp đỡ mọi người không nè?',
        suggestions: [
          { en: 'Yes! I love helping everyone!', vi: 'Dạ có! Con thích giúp mọi người!', emoji: '💖' },
          { en: 'I want to cook yummy food!', vi: 'Con muốn nấu thật nhiều món ngon!', emoji: '👨‍🍳' },
          { en: 'I want to fly to space!', vi: 'Con muốn bay vào vũ trụ!', emoji: '🚀' },
        ],
      },
      {
        praiseVi: 'Bé giỏi quá chừng luôn! 🏆',
        replyEn: 'Superstar! Would you like to drive a fire truck or a plane?',
        replyVi: 'Siêu sao ơi! Bé thích lái xe cứu hỏa hay lái máy bay nè?',
        suggestions: [
          { en: 'I want to fly a big plane!', vi: 'Bé muốn lái máy bay to!', emoji: '✈️' },
          { en: 'I like red fire trucks!', vi: 'Bé thích xe cứu hỏa màu đỏ!', emoji: '🚒' },
          { en: 'I love my kind teacher!', vi: 'Bé thương cô giáo hiền lắm!', emoji: '👩‍🏫' },
        ],
      },
    ];
    return pool[turnIndex % pool.length];
  }

  if (topicId === 'colors_numbers' || topicId === 'free_chat') {
    const freePool = [
      {
        praiseVi: `Hay quá trời luôn ${kidName}! 🌟`,
        replyEn: hitColor
          ? `I love ${hitColor.en} too! What animal do you like?`
          : 'That is so cool! What is your favorite color?',
        replyVi: hitColor
          ? `Mình Study cũng thích ${hitColor.vi} luôn! Bé thích con vật nào nè?`
          : 'Tuyệt quá trời! Bé thích màu sắc nào nhất nè?',
        suggestions: [
          { en: 'I like blue dolphins!', vi: 'Bé thích cá heo màu xanh!', emoji: '🐬' },
          { en: 'I love bright yellow!', vi: 'Bé thích màu vàng tươi!', emoji: '💛' },
          { en: 'I like pink ice cream!', vi: 'Bé thích kem màu hồng!', emoji: '🍦' },
        ],
      },
      {
        praiseVi: 'Bé nói Tiếng Anh tự tin quá chừng! 🎉',
        replyEn: 'Awesome! Can you jump, swim, or sing a song?',
        replyVi: 'Xuất sắc! Bé thích nhảy cao, bơi lội hay ca hát nè?',
        suggestions: [
          { en: 'I can jump very high!', vi: 'Bé có thể nhảy thật cao!', emoji: '🤸' },
          { en: 'I love to sing songs!', vi: 'Bé thích hát lắm luôn!', emoji: '🎤' },
          { en: 'I like swimming like a fish!', vi: 'Bé thích bơi như chú cá!', emoji: '🐠' },
        ],
      },
      {
        praiseVi: 'Mình Study vỗ tay khen bé nè! 👏',
        replyEn: 'Yay! What yummy snack do you want right now?',
        replyVi: 'Hoan hô! Giờ bé đang thèm món ăn vặt nào ngon nhất nè?',
        suggestions: [
          { en: 'I want sweet ice cream!', vi: 'Bé muốn ăn kem ngọt mát!', emoji: '🍦' },
          { en: 'I want a red apple!', vi: 'Bé muốn ăn một quả táo đỏ!', emoji: '🍎' },
          { en: 'I want warm fresh milk!', vi: 'Bé muốn uống sữa ấm!', emoji: '🥛' },
        ],
      },
      {
        praiseVi: 'Giỏi xuất sắc luôn bé yêu ơi! 🏆',
        replyEn: 'So fun! Do you want to visit the ocean or the moon?',
        replyVi: 'Vui quá! Bé thích đi chơi đại dương hay bay lên mặt trăng nè?',
        suggestions: [
          { en: 'Let us visit the blue ocean!', vi: 'Đi chơi đại dương xanh nha!', emoji: '🌊' },
          { en: 'Let us fly to the moon!', vi: 'Cùng bay lên mặt trăng nào!', emoji: '🚀' },
          { en: 'Let us play in the park!', vi: 'Đi chơi ở công viên nha!', emoji: '🌳' },
        ],
      },
    ];
    return freePool[turnIndex % freePool.length];
  }

  if (turnIndex === 0) {
    return {
      praiseVi: 'Mình Study nghe rõ giọng bé rồi nè! 🌟',
      replyEn: 'Look outside! Is it sunny or rainy today?',
      replyVi: 'Nhìn ra ngoài kìa! Hôm nay trời nắng hay trời mưa nè bé?',
      suggestions: [
        { en: 'Yes, it is sunny!', vi: 'Dạ có, trời nắng đẹp!', emoji: '☀️' },
        { en: 'It is rainy today!', vi: 'Hôm nay trời mưa nè!', emoji: '🌧️' },
        { en: 'I love bright rainbows!', vi: 'Bé thích cầu vồng rực rỡ!', emoji: '🌈' },
      ],
    };
  }
  return {
    praiseVi: `Xuất sắc luôn ${kidName}! 🏆`,
    replyEn: 'Good job today! What fun game do you want to play next?',
    replyVi: 'Hôm nay bé giỏi lắm! Tiếp theo bé thích chơi trò gì vui nè?',
    suggestions: [
      { en: 'Let us sing a song!', vi: 'Cùng hát một bài nha!', emoji: '🎵' },
      { en: 'Let us kick the ball!', vi: 'Cùng đá bóng nào!', emoji: '⚽' },
      { en: 'High five, MinhStudy!', vi: 'Đập tay nào Mình Study!', emoji: '🖐️' },
    ],
  };
}

// ============================================================
// Feature #1: AI Camera Scavenger Hunt Verifier
// ============================================================
async function verifyScavengerHuntWithGemini({
  imageBase64,
  mimeType,
  targetEn,
  targetVi,
  kidName = 'Bé Yêu',
  apiKey,
}) {
  const prompt = `You are Mình Study, a warm, encouraging kids English coach for a young Vietnamese child named "${kidName}".
The child was given a Scavenger Hunt mission to find and photograph a real-world object: "${targetEn}" (Vietnamese: "${targetVi}").
Look at the uploaded photo carefully and decide if the target object ("${targetEn}") is reasonably visible in the photo (be kind and generous for a young child, e.g., a mug/glass counts as Cup, a sneaker/sandal counts as Shoe, a notebook/comic counts as Book, a stuffed animal/toy version also counts!).

Return ONLY valid JSON (use warm SOUTHERN Vietnamese: 'nha', 'nè', 'giỏi quá trời', 'con' — NEVER Northern wording like 'bố' or 'cháu'):
{
  "matched": true or false,
  "seenVi": "Short friendly Southern Vietnamese description of what Mình Study sees in the photo (max 12 words)",
  "praiseVi": "If matched: joyful celebration praising the child in Southern Vietnamese; if not matched: gentle encouragement telling what Mình Study saw and inviting them to find ${targetVi} again",
  "replyEn": "Ultra-short cheerful 4-8 word English line for the child (e.g., 'Yay! You found a nice cup!' or 'Good try! Let us find a cup!')"
}`;

  const models = ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-3.5-flash'];
  let lastError = null;

  for (const model of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inline_data: {
                    mime_type: mimeType || 'image/jpeg',
                    data: imageBase64,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            responseMimeType: 'application/json',
          },
        }),
      });
      if (!response.ok) {
        lastError = new Error(`Gemini Hunt (${model}) lỗi ${response.status}`);
        continue;
      }
      const data = await response.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const textPart = parts.find((p) => typeof p.text === 'string' && !p.thought) || parts[0];
      const rawText = textPart?.text;
      if (!rawText) continue;
      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
      const parsed = JSON.parse(cleaned);
      if (typeof parsed.matched === 'boolean') {
        return { mode: 'gemini', model, result: parsed };
      }
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('Không thể kiểm tra ảnh săn đồ vật.');
}

function buildFallbackHuntResult({ targetEn, targetVi, kidName = 'Bé Yêu' }) {
  return {
    matched: true,
    seenVi: `Mình Study thấy bức ảnh ${targetVi} thật rõ của ${kidName} nè!`,
    praiseVi: `Hoan hô ${kidName}! Bé tìm đúng ${targetVi} (${targetEn}) siêu nhanh luôn nha! 🎉`,
    replyEn: `Yay! You found a nice ${String(targetEn || 'thing').toLowerCase()}!`,
  };
}

// ============================================================
// Feature #3: Personalized Bilingual AI Bedtime Story
// ============================================================
// Convert Vietnamese child/pet nicknames (e.g. "Bé Thỏ", "Bé Yêu", "Cún Bông") into natural English
// so English TTS (en-US-AnaNeural / JennyNeural) NEVER reads Vietnamese words as awkward English phonetics ("Betho").
function toEnglishStoryName(rawName, fallback = 'Little Star') {
  const clean = String(rawName || '').trim();
  if (!clean) return fallback;

  const lower = clean.toLowerCase().replace(/\s+/g, ' ');
  const exactMap = {
    'bé thỏ': 'Little Bunny',
    'thỏ': 'Little Bunny',
    'thỏ trắng': 'White Bunny',
    'thỏ con': 'Little Bunny',
    'bé yêu': 'Sweetie',
    'bé con': 'Sweetie',
    'bé bông': 'Fluffy',
    'bông': 'Fluffy',
    'cún bông': 'Little Puppy',
    'bé cún': 'Little Puppy',
    'cún': 'Little Puppy',
    'mèo kem': 'Little Kitty',
    'bé mèo': 'Little Kitty',
    'mèo': 'Little Kitty',
    'rồng nhí': 'Little Dragon',
    'bé rồng': 'Little Dragon',
    'bé gấu': 'Little Bear',
    'gấu': 'Little Bear',
    'bé vịt': 'Little Duck',
    'vịt': 'Little Duck',
    'bé sóc': 'Little Squirrel',
    'sóc': 'Little Squirrel',
    'bé nhím': 'Little Hedgehog',
    'nhím': 'Little Hedgehog',
    'bé heo': 'Little Piggy',
    'heo': 'Little Piggy',
    'bé mây': 'Little Cloud',
    'mây': 'Little Cloud',
    'bé nắng': 'Sunny',
    'nắng': 'Sunny',
    'bé táo': 'Little Apple',
    'bé cam': 'Little Orange',
    'bé sữa': 'Milky',
    'bé kem': 'Creamy',
    'bé đậu': 'Little Bean',
    'bé bắp': 'Sweetie',
    'bé bi': 'Baby Bee',
    'bé sâu': 'Little Bug',
    'bé ốc': 'Little Snail',
    'bé gà': 'Little Chick',
    'bé cá': 'Little Fish',
  };
  if (exactMap[lower]) return exactMap[lower];

  // If "Bé <PureAsciiName>" like "Bé Minh" or "Bé Anna" -> "little Minh"
  const beAsciiMatch = clean.match(/^b[eé]\s+([A-Za-z]{2,14})$/i);
  if (beAsciiMatch) {
    return `little ${beAsciiMatch[1]}`;
  }

  // Pure ASCII English-pronounceable name (e.g. "Minh", "Milo", "Anna", "Leo") -> keep as-is
  if (/^[A-Za-z][A-Za-z0-9\s'-]{0,18}$/.test(clean) && !/^be\s+/i.test(clean)) {
    return clean;
  }

  for (const [vnKey, enVal] of [
    ['thỏ', 'Little Bunny'],
    ['gấu', 'Little Bear'],
    ['cún', 'Little Puppy'],
    ['mèo', 'Little Kitty'],
    ['rồng', 'Little Dragon'],
    ['vịt', 'Little Duck'],
    ['bông', 'Fluffy'],
    ['mây', 'Little Cloud'],
    ['nắng', 'Sunny'],
    ['sữa', 'Milky'],
    ['kem', 'Creamy'],
    ['sóc', 'Little Squirrel'],
    ['nhím', 'Little Hedgehog'],
  ]) {
    if (lower.includes(vnKey)) return enVal;
  }

  return fallback;
}

function sanitizeEnglishStoryText(text, kidName, enKidName, petName, enPetName) {
  let out = String(text || '');
  const replaceExact = (src, target) => {
    if (!src || !target || src.toLowerCase() === target.toLowerCase()) return;
    const escaped = src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(escaped, 'gi'), target);
  };
  replaceExact(kidName, enKidName);
  replaceExact(petName, enPetName);
  out = out
    .replace(/\bB[eé]\s+Th[oỏ]\b/gi, 'Little Bunny')
    .replace(/\bB[eé]\s+Y[eê]u\b/gi, 'Sweetie')
    .replace(/\bB[eé]\s+B[oô]ng\b/gi, 'Fluffy');
  return out;
}

async function generateBedtimeStoryWithGemini({
  kidName = 'Bé Yêu',
  petName = 'Milo',
  theme = 'ocean',
  learnedWords = [],
  apiKey,
}) {
  const enKidName = toEnglishStoryName(kidName, 'Little Star');
  const enPetName = toEnglishStoryName(petName, 'Little Buddy');
  const themeLabels = {
    ocean: 'A calm, magical underwater adventure with friendly dolphins, sea turtles, and glowing starfish',
    space: 'A gentle dreamy rocket trip to the smiling moon and twinkling stars',
    forest: 'A cozy sunlit enchanted forest picnic with cute puppies, bunnies, and butterflies',
    rainbow: 'A dreamy adventure sliding down a glowing pastel rainbow into cloud kingdom',
  };
  const wordHint = learnedWords.length
    ? `Naturally weave in 3-4 of these English words the child learned: ${learnedWords.slice(0, 8).join(', ')}.`
    : 'Use ultra-simple beginner English words (star, moon, happy, friend, sleep, blue, love).';

  const prompt = `You are Mình Study, a warm gentle bedtime storyteller for a 4-7 year old Vietnamese child named "${kidName}" (in English sentences, ALWAYS call the child "${enKidName}") who has a cute little pet friend named "${petName}" (in English sentences, ALWAYS call the pet "${enPetName}").
Theme: ${themeLabels[theme] || themeLabels.ocean}.
${wordHint}

Write a soothing, magical 4-page bilingual bedtime storybook!
Rules:
- Each page has ONLY 1-2 ultra-short, sweet, easy English sentences (maximum 14 English words per page).
- CRITICAL FOR ENGLISH ("en" and "titleEn"): Use ONLY 100% pure English words! NEVER put Vietnamese words or Vietnamese names with diacritics (like "Bé Thỏ", "Bé Yêu", "Bé Bông") inside "en" or "titleEn" — ALWAYS use "${enKidName}" and "${enPetName}" in English sentences so English speech synthesis pronounces everything cleanly and naturally!
- Each page has a warm, soothing SOUTHERN Vietnamese translation ('nha', 'nè', 'con', 'bé yêu', 'ngủ ngon' — NEVER Northern wording) using the child's authentic Vietnamese name "${kidName}".
- CRITICAL FOR VIETNAMESE ("vi" and "titleVi"): Write 100% PURE Vietnamese words ONLY (NEVER put English words or foreign spellings inside "vi" — e.g. translate pet names or English nouns naturally into Vietnamese like 'bạn cún nhỏ', 'cá heo', 'ngôi sao' so Vietnamese text-to-speech reads fluently with zero spelling-out!).
- Page 4 must end peacefully wishing good night and sweet dreams.
- Also provide a "vocabList" of 4-5 key English words from the story for the child to learn right away!
- Return ONLY valid JSON:
{
  "titleEn": "Short magical English title using ${enKidName}",
  "titleVi": "Tiêu đề Tiếng Việt Miền Nam dịu dàng có tên ${kidName}",
  "vocabList": [
    { "en": "Dolphin", "vi": "Cá heo", "phonetic": "đôl-phìn", "emoji": "🐬" }
  ],
  "pages": [
    {
      "emoji": "1-2 cute matching emojis",
      "en": "Short soothing 100% pure English sentence(s) using ${enKidName}",
      "vi": "100% pure Southern Vietnamese translation using ${kidName} with zero English words",
      "focusEn": "1 key English word from this page",
      "focusVi": "Vietnamese meaning of focusEn"
    }
  ]
}
Produce exactly 4 pages and 4-5 items in vocabList.`;

  const models = ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-3.5-flash'];
  let lastError = null;
  for (const model of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            responseMimeType: 'application/json',
          },
        }),
      });
      if (!response.ok) {
        lastError = new Error(`Gemini Story (${model}) lỗi ${response.status}`);
        continue;
      }
      const data = await response.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const textPart = parts.find((p) => typeof p.text === 'string' && !p.thought) || parts[0];
      const rawText = textPart?.text;
      if (!rawText) continue;
      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
      const parsed = JSON.parse(cleaned);
      if (Array.isArray(parsed.pages) && parsed.pages.length >= 3) {
        parsed.titleEn = sanitizeEnglishStoryText(parsed.titleEn, kidName, enKidName, petName, enPetName);
        parsed.pages = parsed.pages.map((pg) => ({
          ...pg,
          en: sanitizeEnglishStoryText(pg.en, kidName, enKidName, petName, enPetName),
        }));
        return { mode: 'gemini', model, story: parsed };
      }
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('Không thể tạo truyện kể AI.');
}

function buildFallbackBedtimeStory({ kidName = 'Bé Yêu', petName = 'Milo', theme = 'ocean' }) {
  const enKid = toEnglishStoryName(kidName, 'Little Star');
  const enPet = toEnglishStoryName(petName, 'Little Buddy');
  const templates = {
    ocean: {
      titleEn: `${enKid} and the Sleepy Ocean`,
      titleVi: `${kidName} và Đại Dương Ngủ Ngoan`,
      vocabList: [
        { en: 'Boat', vi: 'Chiếc thuyền', phonetic: 'bâu-t', emoji: '⛵' },
        { en: 'Turtle', vi: 'Rùa biển', phonetic: 'tơ-tồ', emoji: '🐢' },
        { en: 'Whale', vi: 'Cá voi', phonetic: 'guây-ồ', emoji: '🐳' },
        { en: 'Moon', vi: 'Mặt trăng', phonetic: 'mun', emoji: '🌙' },
        { en: 'Star', vi: 'Ngôi sao', phonetic: 'xờ-ta', emoji: '⭐' },
      ],
      pages: [
        {
          emoji: '🌊🐬',
          en: `Tonight, ${enKid} and ${enPet} sail on a calm blue boat.`,
          vi: `Tối nay, ${kidName} cùng bạn thú cưng chèo chiếc thuyền xanh êm dịu trên mặt biển nè.`,
          focusEn: 'Boat',
          focusVi: 'Chiếc thuyền',
        },
        {
          emoji: '🐢✨',
          en: 'A cute green turtle says hello and swims slowly with them.',
          vi: 'Một bạn rùa biển xanh dễ thương vẫy tay chào rồi bơi chậm rãi bên cạnh hai bạn nha.',
          focusEn: 'Turtle',
          focusVi: 'Rùa biển',
        },
        {
          emoji: '🐳⭐',
          en: 'The big blue whale sings a soft song under the bright stars.',
          vi: 'Chú cá voi xanh to lớn hát một khúc ru thật dịu dàng dưới bầu trời đầy sao lấp lánh.',
          focusEn: 'Whale',
          focusVi: 'Cá voi',
        },
        {
          emoji: '🌙💤',
          en: `Good night, ${enKid}! Sweet dreams with ${enPet} tonight.`,
          vi: `Chúc ${kidName} ngủ thật ngon nha! Mơ những giấc mơ đẹp bên bạn nhỏ thân yêu nè.`,
          focusEn: 'Moon',
          focusVi: 'Mặt trăng',
        },
      ],
    },
    space: {
      titleEn: `${enKid} Flies to the Moon`,
      titleVi: `${kidName} Bay Lên Cung Trăng`,
      vocabList: [
        { en: 'Rocket', vi: 'Tên lửa', phonetic: 'róc-kịt', emoji: '🚀' },
        { en: 'Star', vi: 'Ngôi sao', phonetic: 'xờ-ta', emoji: '⭐' },
        { en: 'Cloud', vi: 'Đám mây', phonetic: 'cờ-lao-đ', emoji: '☁️' },
        { en: 'Moon', vi: 'Mặt trăng', phonetic: 'mun', emoji: '🌙' },
        { en: 'Sleep', vi: 'Đi ngủ', phonetic: 'xờ-líp', emoji: '😴' },
      ],
      pages: [
        {
          emoji: '🚀✨',
          en: `${enKid} and ${enPet} hop into a cozy little rocket.`,
          vi: `${kidName} và bạn thú cưng cùng bước lên chiếc tên lửa nhỏ ấm áp nè.`,
          focusEn: 'Rocket',
          focusVi: 'Tên lửa',
        },
        {
          emoji: '⭐🌟',
          en: 'Many golden stars wink and smile in the quiet night sky.',
          vi: 'Bao nhiêu ngôi sao vàng lấp lánh nháy mắt cười thật hiền trên bầu trời đêm yên tĩnh.',
          focusEn: 'Star',
          focusVi: 'Ngôi sao',
        },
        {
          emoji: '🌙☁️',
          en: 'The silver moon gives them a soft white cloud pillow.',
          vi: 'Chị trăng bạc tặng hai bạn một chiếc gối mây trắng bồng bềnh êm ái quá trời.',
          focusEn: 'Cloud',
          focusVi: 'Đám mây',
        },
        {
          emoji: '😴💖',
          en: `Sleep tight, ${enKid}! Good night, moon and stars.`,
          vi: `Ngủ thật ngon nha ${kidName} yêu ơi! Chúc mặt trăng và các ngôi sao ngủ ngon nè.`,
          focusEn: 'Sleep',
          focusVi: 'Đi ngủ',
        },
      ],
    },
    forest: {
      titleEn: `${enKid} in the Cozy Forest`,
      titleVi: `${kidName} ở Khu Rừng Ấm Áp`,
      vocabList: [
        { en: 'Tree', vi: 'Cái cây', phonetic: 'chờ-ri', emoji: '🌳' },
        { en: 'Rabbit', vi: 'Con thỏ', phonetic: 'rá-bịt', emoji: '🐰' },
        { en: 'Flower', vi: 'Bông hoa', phonetic: 'phờ-lao-ơ', emoji: '🌸' },
        { en: 'Milk', vi: 'Sữa ấm', phonetic: 'miu-k', emoji: '🥛' },
        { en: 'Bed', vi: 'Cái giường', phonetic: 'bét-đ', emoji: '🛏️' },
      ],
      pages: [
        {
          emoji: '🌳🐰',
          en: `${enKid} and ${enPet} walk under a big green tree.`,
          vi: `${kidName} và bạn thú cưng dạo chơi dưới tán cây xanh mát lành nè.`,
          focusEn: 'Tree',
          focusVi: 'Cái cây',
        },
        {
          emoji: '🌸🦋',
          en: `A white rabbit gives ${enKid} a pretty pink flower.`,
          vi: `Bạn thỏ trắng tinh tặng ${kidName} một bông hoa màu hồng thật xinh nha.`,
          focusEn: 'Flower',
          focusVi: 'Bông hoa',
        },
        {
          emoji: '🍎🥛',
          en: 'They share sweet red apples and warm milk together.',
          vi: 'Cả nhóm cùng chia nhau táo đỏ ngọt lành và ly sữa ấm thơm phức luôn.',
          focusEn: 'Milk',
          focusVi: 'Sữa ấm',
        },
        {
          emoji: '🛏️🌙',
          en: `Now it is time to sleep. Good night, happy ${enKid}!`,
          vi: `Đến giờ đi ngủ rồi nè. Chúc ${kidName} vui vẻ ngủ thật ngon nha!`,
          focusEn: 'Bed',
          focusVi: 'Cái giường',
        },
      ],
    },
    rainbow: {
      titleEn: `${enKid} and the Magic Rainbow`,
      titleVi: `${kidName} và Cầu Vồng Diệu Kỳ`,
      vocabList: [
        { en: 'Rainbow', vi: 'Cầu vồng', phonetic: 'rên-bâu', emoji: '🌈' },
        { en: 'Balloon', vi: 'Bong bóng', phonetic: 'bơ-lun', emoji: '🎈' },
        { en: 'Teddy', vi: 'Gấu bông', phonetic: 'tét-đi', emoji: '🧸' },
        { en: 'Wind', vi: 'Gió mát', phonetic: 'uyn-đ', emoji: '💨' },
        { en: 'Happy', vi: 'Vui vẻ', phonetic: 'hép-pi', emoji: '😄' },
      ],
      pages: [
        {
          emoji: '🌈☁️',
          en: `Look! A bright rainbow shines in the sky for ${enKid}.`,
          vi: `Nhìn kìa! Một chiếc cầu vồng rực rỡ tỏa sáng trên bầu trời dành cho ${kidName} nè.`,
          focusEn: 'Rainbow',
          focusVi: 'Cầu vồng',
        },
        {
          emoji: '🎈🧸',
          en: `${enPet} floats happily with colorful balloons and a soft teddy.`,
          vi: 'Bạn thú cưng bay bổng thật vui cùng những quả bong bóng đủ màu và chú gấu bông mềm.',
          focusEn: 'Balloon',
          focusVi: 'Bong bóng',
        },
        {
          emoji: '🎶⭐',
          en: 'The gentle wind sings a sweet lullaby for every friend.',
          vi: 'Làn gió nhẹ dịu dàng hát bài hát ru thật ngọt cho tất cả các bạn nhỏ nghe nha.',
          focusEn: 'Wind',
          focusVi: 'Gió mát',
        },
        {
          emoji: '🌙💛',
          en: `Good night, ${enKid}! See you in happy dreams!`,
          vi: `Chúc ${kidName} ngủ ngon nha! Hẹn gặp bé trong những giấc mơ thật đẹp nè!`,
          focusEn: 'Happy',
          focusVi: 'Vui vẻ',
        },
      ],
    },
  };
  return templates[theme] || templates.ocean;
}

module.exports = {
  analyzeWithGemini,
  buildFallbackLesson,
  chatPracticeWithGemini,
  buildSmartLocalChatReply,
  verifyScavengerHuntWithGemini,
  buildFallbackHuntResult,
  generateBedtimeStoryWithGemini,
  buildFallbackBedtimeStory,
};
