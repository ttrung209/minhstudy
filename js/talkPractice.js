// ============================================================
// MinhStudy Speaking Practice — Chủ đề tập nói Tiếng Anh cơ bản
// Phong cách thầy cô dạy bé Việt Nam: chậm, rõ, dễ hiểu, khích lệ!
// ============================================================

export const SPEAK_SPEEDS = [
  { id: 'very_slow', label: '🐢 Chậm', rate: 0.58 },
  { id: 'kid_clear', label: '🐥 Vừa', rate: 0.74 },
  { id: 'normal', label: '⚡ Nhanh', rate: 0.90 },
];

export const TALK_TOPICS = [
  {
    id: 'greetings',
    emoji: '👋',
    title: 'Chào hỏi',
    color: '#58CC02',
    bg: '#E8FAD8',
    opening: (kidName) => ({
      praiseVi: `Chào ${kidName} nha! 🐥`,
      replyEn: 'Hello! What is your name?',
      phonetic: 'hê-lô! goát i-z do nêm?',
      replyVi: 'Xin chào! Tên của bé là gì?',
      suggestions: [
        { en: `My name is ${kidName}.`, vi: `Tên bé là ${kidName}`, emoji: '👋' },
        { en: 'Hi MinhStudy!', vi: 'Chào MinhStudy!', emoji: '😊' },
        { en: 'I am happy!', vi: 'Bé rất vui!', emoji: '😄' },
      ],
    }),
  },
  {
    id: 'animals_colors',
    emoji: '🐶',
    title: 'Động vật',
    color: '#FF9600',
    bg: '#FFF0D6',
    opening: () => ({
      praiseVi: 'Chủ đề động vật nè! 🐾',
      replyEn: 'What animal do you like?',
      phonetic: 'goát e-nơ-mồ đu diu lai-k?',
      replyVi: 'Bé thích con vật nào?',
      suggestions: [
        { en: 'I like dogs!', vi: 'Bé thích chó', emoji: '🐶' },
        { en: 'I like cats!', vi: 'Bé thích mèo', emoji: '🐱' },
        { en: 'I like ducks!', vi: 'Bé thích vịt', emoji: '🦆' },
      ],
    }),
  },
  {
    id: 'food_fruits',
    emoji: '🍎',
    title: 'Trái cây',
    color: '#A560E8',
    bg: '#F2E7FF',
    opening: () => ({
      praiseVi: 'Chủ đề món ngon nè! 😋',
      replyEn: 'Do you like apples?',
      phonetic: 'đu diu lai-k áp-pồ-z?',
      replyVi: 'Bé có thích táo không?',
      suggestions: [
        { en: 'Yes, I like apples!', vi: 'Có, bé thích táo', emoji: '🍎' },
        { en: 'I like bananas!', vi: 'Bé thích chuối', emoji: '🍌' },
        { en: 'I like milk!', vi: 'Bé thích sữa', emoji: '🥛' },
      ],
    }),
  },
  {
    id: 'family',
    emoji: '👨‍👩‍👧‍👦',
    title: 'Gia đình',
    color: '#FF4B82',
    bg: '#FFE4EC',
    opening: () => ({
      praiseVi: 'Gia đình thương nhau nè! 💖',
      replyEn: 'Do you love Mom and Dad?',
      phonetic: 'đu diu lớp-v mom en đát?',
      replyVi: 'Bé có thương Ba Mẹ không?',
      suggestions: [
        { en: 'I love Mom and Dad!', vi: 'Con thương Ba Mẹ!', emoji: '💖' },
        { en: 'I love my family!', vi: 'Con thương cả nhà!', emoji: '👨‍👩‍👧‍👦' },
        { en: 'My family is happy!', vi: 'Nhà con rất vui!', emoji: '🏡' },
      ],
    }),
  },
  {
    id: 'daily_fun',
    emoji: '☀️',
    title: 'Hôm nay',
    color: '#1CB0F6',
    bg: '#DFF6FF',
    opening: () => ({
      praiseVi: 'Chào buổi sáng bé yêu! ☀️',
      replyEn: 'How are you today?',
      phonetic: 'hao a diu tơ-đây?',
      replyVi: 'Hôm nay bé thấy sao?',
      suggestions: [
        { en: 'I am happy!', vi: 'Bé rất vui!', emoji: '😄' },
        { en: 'I am good!', vi: 'Bé khỏe lắm!', emoji: '🌟' },
        { en: 'I am sleepy.', vi: 'Bé buồn ngủ', emoji: '😴' },
      ],
    }),
  },
];

export async function sendTalkTurn({ topicId, userText, turnIndex, history, kidName, apiKey }) {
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
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'MinhStudy đang bận xíu, bé thử lại nhé!');
  }
  return data;
}
