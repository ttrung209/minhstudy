// ============================================================
// Mình Study — Tập Nói Tiếng Trung Cùng Bé (Chữ Hán + Pinyin + Tiếng Việt)
// ============================================================

export const TALK_TOPICS_ZH = [
  {
    id: 'free_chat',
    emoji: '✨',
    title: 'Tự do AI',
    color: '#E11D48',
    bg: '#FFE4E6',
    opening: (kidName) => ({
      praiseVi: `Nói chuyện Tiếng Trung cùng ${kidName} nè! ✨`,
      replyEn: '你好！你今天想聊什么呢？',
      phonetic: 'Nǐ hǎo! Nǐ jīn tiān xiǎng liáo shén me ne?',
      replyVi: 'Xin chào! Hôm nay bé muốn nói chuyện về gì nè?',
      suggestions: [
        { en: '我喜欢小狗！', pinyin: 'Wǒ xǐ huan xiǎo gǒu!', vi: 'Con thích cún con!', emoji: '🐶' },
        { en: '我爱吃苹果！', pinyin: 'Wǒ ài chī píng guǒ!', vi: 'Con thích ăn táo!', emoji: '🍎' },
        { en: '我很开心！', pinyin: 'Wǒ hěn kāi xīn!', vi: 'Con rất vui vẻ!', emoji: '😄' },
      ],
    }),
  },
  {
    id: 'greetings',
    emoji: '👋',
    title: 'Chào hỏi',
    color: '#58CC02',
    bg: '#E8FAD8',
    opening: (kidName) => ({
      praiseVi: `Chào ${kidName} nha! Nǐ hǎo! 🌟`,
      replyEn: '你好！你今天开心吗？',
      phonetic: 'Nǐ hǎo! Nǐ jīn tiān kāi xīn ma?',
      replyVi: 'Xin chào! Hôm nay bé có vui không nè?',
      suggestions: [
        { en: '你好！我很开心！', pinyin: 'Nǐ hǎo! Wǒ hěn kāi xīn!', vi: 'Xin chào! Con rất vui!', emoji: '😄' },
        { en: '谢谢你！', pinyin: 'Xiè xie nǐ!', vi: 'Cảm ơn bạn nha!', emoji: '🙏' },
        { en: '再见！', pinyin: 'Zài jiàn!', vi: 'Tạm biệt nha!', emoji: '👋' },
      ],
    }),
  },
  {
    id: 'animals',
    emoji: '🐼',
    title: 'Động vật',
    color: '#F59E0B',
    bg: '#FFF4CC',
    opening: () => ({
      praiseVi: 'Bé thích bạn động vật nào nhất nè? 🐾',
      replyEn: '你最喜欢什么小动物？',
      phonetic: 'Nǐ zuì xǐ huan shén me xiǎo dòng wù?',
      replyVi: 'Bé thích bạn động vật nhỏ nào nhất nè?',
      suggestions: [
        { en: '我喜欢小猫！', pinyin: 'Wǒ xǐ huan xiǎo māo!', vi: 'Con thích mèo con!', emoji: '🐱' },
        { en: '我喜欢小兔子！', pinyin: 'Wǒ xǐ huan xiǎo tù zi!', vi: 'Con thích thỏ con!', emoji: '🐰' },
        { en: '大象真大！', pinyin: 'Dà xiàng zhēn dà!', vi: 'Chú voi to quá!', emoji: '🐘' },
      ],
    }),
  },
  {
    id: 'food',
    emoji: '🍎',
    title: 'Món ngon',
    color: '#EC4899',
    bg: '#FFE5F1',
    opening: () => ({
      praiseVi: 'Hôm nay bé muốn ăn món gì ngon nè? 😋',
      replyEn: '你喜欢吃什么水果？',
      phonetic: 'Nǐ xǐ huan chī shén me shuǐ guǒ?',
      replyVi: 'Bé thích ăn trái cây gì nè?',
      suggestions: [
        { en: '我爱吃西瓜！', pinyin: 'Wǒ ài chī xī guā!', vi: 'Con thích ăn dưa hấu!', emoji: '🍉' },
        { en: '我想喝牛奶！', pinyin: 'Wǒ xiǎng hē niú nǎi!', vi: 'Con muốn uống sữa!', emoji: '🥛' },
        { en: '冰淇淋真甜！', pinyin: 'Bīng qí lín zhēn tián!', vi: 'Cây kem ngọt quá!', emoji: '🍦' },
      ],
    }),
  },
  {
    id: 'family',
    emoji: '💖',
    title: 'Gia đình',
    color: '#8B5CF6',
    bg: '#F2E7FF',
    opening: () => ({
      praiseVi: 'Gia đình yêu thương của bé nè! 💖',
      replyEn: '你爱爸爸和妈妈吗？',
      phonetic: 'Nǐ ài bà ba hé mā ma ma?',
      replyVi: 'Bé có thương Ba và Mẹ không nè?',
      suggestions: [
        { en: '我爱妈妈！', pinyin: 'Wǒ ài mā ma!', vi: 'Con yêu Mẹ!', emoji: '👩' },
        { en: '我爱爸爸！', pinyin: 'Wǒ ài bà ba!', vi: 'Con yêu Ba!', emoji: '👨' },
        { en: '我爱我的家人！', pinyin: 'Wǒ ài wǒ de jiā rén!', vi: 'Con yêu cả nhà mình!', emoji: '👨‍👩‍👧' },
      ],
    }),
  },
  {
    id: 'colors',
    emoji: '🌈',
    title: 'Màu sắc',
    color: '#0EA5E9',
    bg: '#DFF6FF',
    opening: () => ({
      praiseVi: 'Cầu vồng thật nhiều màu đẹp quá! 🌈',
      replyEn: '你最喜欢什么颜色？',
      phonetic: 'Nǐ zuì xǐ huan shén me yán sè?',
      replyVi: 'Bé thích màu sắc nào nhất nè?',
      suggestions: [
        { en: '我喜欢红色！', pinyin: 'Wǒ xǐ huan hóng sè!', vi: 'Con thích màu đỏ!', emoji: '❤️' },
        { en: '我喜欢蓝色！', pinyin: 'Wǒ xǐ huan lán sè!', vi: 'Con thích màu xanh dương!', emoji: '💙' },
        { en: '我喜欢黄色！', pinyin: 'Wǒ xǐ huan huáng sè!', vi: 'Con thích màu vàng!', emoji: '💛' },
      ],
    }),
  },
];
