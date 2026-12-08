// ============================================================
// Mình Study Lesson Exercise Generator & Visual Helpers
// Hỗ trợ cả bài học chuẩn và bài học AI tạo động từ ảnh của bé!
// ============================================================

import { WORDS } from './curriculum.js';

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Smart Live Photo Motion & Ambient Particle Classifier for all 140+ words
const MOTION_GROUPS = {
  wave: new Set([
    'hello', 'bye', 'thank_you', 'good_job', 'happy',
    'mom', 'dad', 'baby', 'family', 'grandma', 'grandpa', 'sister', 'brother',
    'teacher', 'doctor', 'police', 'firefighter', 'farmer',
  ]),
  hop: new Set([
    'dog', 'cat', 'rabbit', 'frog', 'monkey', 'pig', 'cow', 'chicken', 'lion', 'elephant',
    'jump', 'run', 'dance', 'ball', 'balloon', 'teddy', 'doll',
  ]),
  swim: new Set([
    'fish', 'duck', 'whale', 'dolphin', 'turtle', 'octopus', 'crab', 'starfish', 'shell', 'shark',
    'swim', 'boat', 'water',
  ]),
  fly: new Set([
    'bird', 'plane', 'rocket', 'kite', 'car', 'bus', 'bike', 'train', 'truck',
    'pilot', 'astronaut',
  ]),
  weather_rain: new Set(['rain', 'umbrella']),
  weather_snow: new Set(['snow', 'cold']),
  weather_sun: new Set(['sun', 'rainbow', 'hot', 'cloud', 'wind', 'moon']),
  nature: new Set(['tree', 'flower']),
  music: new Set(['sing', 'drum', 'robot', 'blocks', 'puzzle', 'draw', 'read']),
  sleep: new Set(['sleep', 'sleepy', 'sad', 'bed', 'lamp']),
  yummy: new Set([
    'apple', 'banana', 'orange', 'grape', 'milk', 'cake', 'bread', 'egg',
    'carrot', 'tomato', 'corn', 'broccoli', 'rice', 'noodle', 'cheese', 'ice_cream', 'chef',
  ]),
};

export function getWordMotionProfile(word) {
  const id = String(word?.id || '').toLowerCase();
  if (MOTION_GROUPS.wave.has(id)) return { motion: 'wave', particles: ['✨', '💛', '🌟'], dir: 'up' };
  if (MOTION_GROUPS.hop.has(id)) return { motion: 'hop', particles: ['✨', '⭐', '💫'], dir: 'up' };
  if (MOTION_GROUPS.swim.has(id)) return { motion: 'swim', particles: ['🫧', '💧', '✨'], dir: 'up' };
  if (MOTION_GROUPS.fly.has(id)) return { motion: 'fly', particles: ['✨', '☁️', '⭐'], dir: 'up' };
  if (MOTION_GROUPS.weather_rain.has(id)) return { motion: 'weather', particles: ['💧', '💧', '✨'], dir: 'down' };
  if (MOTION_GROUPS.weather_snow.has(id)) return { motion: 'weather', particles: ['❄️', '❄️', '✨'], dir: 'down' };
  if (MOTION_GROUPS.weather_sun.has(id)) return { motion: 'weather', particles: ['✨', '🌟', '☀️'], dir: 'up' };
  if (MOTION_GROUPS.nature.has(id)) return { motion: 'weather', particles: ['🌸', '✨', '🍃'], dir: 'up' };
  if (MOTION_GROUPS.music.has(id)) return { motion: 'music', particles: ['🎵', '🎶', '✨'], dir: 'up' };
  if (MOTION_GROUPS.sleep.has(id)) return { motion: 'sleep', particles: ['💤', '🌙', '✨'], dir: 'up' };
  if (MOTION_GROUPS.yummy.has(id)) return { motion: 'yummy', particles: ['✨', '🌟', '💫'], dir: 'up' };
  return { motion: 'live', particles: ['✨', '⭐', '💫'], dir: 'up' };
}

export function triggerLiveBurst(rootEl) {
  if (!rootEl) return;
  const visual = rootEl.classList?.contains('word-visual')
    ? rootEl
    : rootEl.querySelector?.('.word-visual');
  if (!visual) return;
  visual.classList.remove('is-live-burst');
  // Force reflow so repeated taps re-trigger the burst smoothly
  void visual.offsetWidth;
  visual.classList.add('is-live-burst');
  clearTimeout(visual._burstTimer);
  visual._burstTimer = setTimeout(() => {
    visual.classList.remove('is-live-burst');
  }, 850);
}

export function renderWordVisual(word, size = 'md', { allowSprite = true } = {}) {
  if (!word) return '';
  const isHero = size === 'xl' || size === 'lg';
  const useSprite = allowSprite && Boolean(word.animSprite) && (isHero || size === 'md');
  const { motion, particles, dir } = getWordMotionProfile(word);
  const fxHtml = isHero
    ? `
      <span class="live-badge" aria-hidden="true"><span class="live-dot"></span>LIVE</span>
      <span class="live-sheen" aria-hidden="true"></span>
      <span class="live-fx-layer live-fx-layer--${dir}" aria-hidden="true">
        <span class="live-fx-p live-fx-p1">${particles[0]}</span>
        <span class="live-fx-p live-fx-p2">${particles[1]}</span>
        <span class="live-fx-p live-fx-p3">${particles[2]}</span>
      </span>
    `
    : useSprite
    ? `<span class="live-badge live-badge--mini" aria-hidden="true"><span class="live-dot"></span>LIVE</span>`
    : `<span class="live-sheen live-sheen--subtle" aria-hidden="true"></span>`;

  if (useSprite) {
    return `
      <div class="word-visual word-visual--${size} word-visual--photo live-photo-stage has-char-anim" style="background:${word.bg || '#FFF4CC'}">
        ${word.letter ? `<span class="letter-badge">${word.letter}</span>` : ''}
        <img src="${word.animSprite}" alt="${word.en}" class="word-anim-sprite" />
        ${fxHtml}
      </div>
    `;
  }

  if (word.photo) {
    return `
      <div class="word-visual word-visual--${size} word-visual--photo live-photo-stage live-motion--${motion}" style="background:${word.bg || '#FFF4CC'}">
        ${word.letter ? `<span class="letter-badge">${word.letter}</span>` : ''}
        <img src="${word.photo}" alt="${word.en}" class="word-real-photo" loading="lazy" />
        ${fxHtml}
      </div>
    `;
  }
  if (word.swatch) {
    const border = word.swatchBorder ? `border: 3px solid ${word.swatchBorder};` : '';
    return `
      <div class="word-visual word-visual--${size} word-visual--swatch live-photo-stage live-motion--${motion}" style="background:${word.bg}">
        <span class="color-blob" style="background:${word.swatch}; ${border}">
          <span class="color-blob-shine"></span>
        </span>
        ${isHero ? fxHtml : ''}
      </div>
    `;
  }
  if (word.count) {
    const dots = Array.from({ length: word.count })
      .map((_, i) => `<span class="count-dot" style="--dot-i:${i}">${word.countIcon}</span>`)
      .join('');
    return `
      <div class="word-visual word-visual--${size} word-visual--count live-photo-stage live-motion--${motion}" style="background:${word.bg}">
        <span class="count-big-num">${word.count}</span>
        <div class="count-dots">${dots}</div>
        ${isHero ? fxHtml : ''}
      </div>
    `;
  }
  return `
    <div class="word-visual word-visual--${size} live-photo-stage live-motion--${motion}" style="background:${word.bg || '#FFF4CC'}">
      ${word.letter ? `<span class="letter-badge">${word.letter}</span>` : ''}
      <span class="visual-emoji">${word.emoji || '✨'}</span>
      ${isHero ? fxHtml : ''}
    </div>
  `;
}

function getDistractors(targetId, poolIds, wordMap, count = 3) {
  const candidates = poolIds.filter((id) => id !== targetId && wordMap[id]);
  const allFallback = Object.keys(wordMap).filter(
    (id) => id !== targetId && !candidates.includes(id)
  );
  const picked = shuffle(candidates).slice(0, count);
  while (picked.length < count && allFallback.length > 0) {
    picked.push(allFallback.splice(Math.floor(Math.random() * allFallback.length), 1)[0]);
  }
  return picked;
}

export function buildLessonExercises(lesson) {
  const wordMap = { ...WORDS, ...(lesson.customWords || {}) };
  const wordIds = lesson.wordIds.filter((id) => wordMap[id]);
  const exercises = [];

  if (!lesson.isReview) {
    // 1. Giới thiệu 2 từ đầu tiên với Flashcard trực quan
    const firstBatch = wordIds.slice(0, 2);
    for (const wId of firstBatch) {
      exercises.push({ type: 'intro', wordId: wId });
    }

    // 2. Nghe và chọn hình cho từ 1
    if (wordIds[0]) {
      exercises.push({
        type: 'listen_pic',
        wordId: wordIds[0],
        optionIds: shuffle([wordIds[0], ...getDistractors(wordIds[0], wordIds, wordMap, 3)]),
      });
    }

    // 3. Giới thiệu các từ còn lại (2-4 từ tùy độ khó)
    const secondBatch = wordIds.slice(2, 6);
    for (const wId of secondBatch) {
      exercises.push({ type: 'intro', wordId: wId });
    }

    // 4. Nhìn hình chọn từ tiếng Anh cho từ 2
    if (wordIds[1]) {
      exercises.push({
        type: 'pic_to_word',
        wordId: wordIds[1],
        optionIds: shuffle([wordIds[1], ...getDistractors(wordIds[1], wordIds, wordMap, 3)]),
      });
    }

    // 5. Nghe và chọn hình cho từ 3
    if (wordIds[2]) {
      exercises.push({
        type: 'listen_pic',
        wordId: wordIds[2],
        optionIds: shuffle([wordIds[2], ...getDistractors(wordIds[2], wordIds, wordMap, 3)]),
      });
    }

    // 5b. Nếu bài AI cấp 3 (hard), thêm câu Word -> Picture cho thử thách thú vị hơn!
    if (lesson.level === 'hard' && wordIds[4]) {
      exercises.push({
        type: 'word_to_pic',
        wordId: wordIds[4],
        optionIds: shuffle([wordIds[4], ...getDistractors(wordIds[4], wordIds, wordMap, 3)]),
      });
    }

    // 6. Trò chơi nối cặp (Match Pairs — đặc trưng Duolingo!)
    const pairWords = shuffle(wordIds).slice(0, Math.min(4, wordIds.length));
    if (pairWords.length >= 3) {
      exercises.push({
        type: 'match_pairs',
        wordIds: pairWords,
      });
    }

    // 7. Ghép câu đơn giản (nếu bài học có mẫu câu)
    if (lesson.phrases && lesson.phrases.length > 0) {
      for (const phrase of lesson.phrases) {
        exercises.push({
          type: 'word_bank',
          phrase,
        });
      }
    } else if (wordIds[3]) {
      exercises.push({
        type: 'word_to_pic',
        wordId: wordIds[3],
        optionIds: shuffle([wordIds[3], ...getDistractors(wordIds[3], wordIds, wordMap, 3)]),
      });
    }

    // 8. Bé tập phát âm vui vẻ
    const speakTarget = wordIds[Math.floor(Math.random() * wordIds.length)];
    if (speakTarget) {
      exercises.push({ type: 'speak', wordId: speakTarget });
    }
  } else {
    // Bài Ôn Tập
    const picked = shuffle(wordIds);
    if (picked[0]) {
      exercises.push({
        type: 'listen_pic',
        wordId: picked[0],
        optionIds: shuffle([picked[0], ...getDistractors(picked[0], wordIds, wordMap, 3)]),
      });
    }
    if (picked[1]) {
      exercises.push({
        type: 'pic_to_word',
        wordId: picked[1],
        optionIds: shuffle([picked[1], ...getDistractors(picked[1], wordIds, wordMap, 3)]),
      });
    }
    if (picked[2]) {
      exercises.push({
        type: 'word_to_pic',
        wordId: picked[2],
        optionIds: shuffle([picked[2], ...getDistractors(picked[2], wordIds, wordMap, 3)]),
      });
    }
    exercises.push({
      type: 'match_pairs',
      wordIds: shuffle(wordIds).slice(0, Math.min(4, wordIds.length)),
    });
    if (lesson.phrases && lesson.phrases.length > 0) {
      for (const phrase of lesson.phrases) {
        exercises.push({ type: 'word_bank', phrase });
      }
    }
    if (picked[3]) {
      exercises.push({ type: 'speak', wordId: picked[3] });
    }
  }

  return exercises;
}

export const PRAISE_MESSAGES = [
  'Giỏi quá bé ơi! 🌟',
  'Xuất sắc luôn! 🎉',
  'Đúng rồi, bé siêu quá! ✨',
  'Tuyệt vời ông mặt trời! ☀️',
  'Mình Study khen bé nè! 💖',
  'Chính xác 100%! 🏆',
];

export const ENCOURAGE_MESSAGES = [
  'Gần đúng rồi bé ơi! Cùng xem đáp án nhé 💪',
  'Không sao đâu, bé nhớ từ này nha 💛',
  'Thử lại một chút nữa là nhớ ngay! 🌟',
];
