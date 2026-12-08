// ============================================================
// KidiGo Storage — Lưu tiến trình học tập của bé trên thiết bị
// ============================================================

const STORAGE_KEY = 'kidigo_state_v1';

const DEFAULT_STATE = {
  onboarded: false,
  kidName: 'Bé Yêu',
  avatarId: 'minh_laugh',
  xp: 0,
  stars: 0,
  streak: 1,
  lastActiveDate: null,
  dailyGoalXp: 40,
  todayXp: 0,
  completedLessons: {}, // { lessonId: { stars: 3, bestAccuracy: 100, count: 1 } }
  learnedWordIds: [],
  unlockedStickers: ['st_hello'],
  openedChests: [], // [unitId]
  aiLessons: [], // Saved AI photo lessons
  talkTurnsCount: 0,
  coins: 60, // Sao thưởng dùng chăm sóc & mua đồ cho Thú Cưng
  huntFoundIds: [], // Đồ vật đã săn thành công qua Camera AI
  storiesReadCount: 0,
  readStoryIds: [], // Danh sách ID truyện cổ tích bé đã đọc xong
  sungSongIds: [], // Danh sách ID bài hát Karaoke bé đã hát xong
  phonicsMastered: [],
  pet: {
    species: 'puppy', // 'puppy' | 'kitten' | 'dragon' | 'bunny'
    name: 'Milo',
    hunger: 82,
    mood: 88,
    level: 1,
    exp: 0,
    lastCareAt: Date.now(),
    ownedItems: [],
    equippedHat: null,
    equippedAcc: null,
  },
  settings: {
    sfxEnabled: true,
    voiceRate: 0.88,
    voicePersona: 'baby_girl', // 'baby_girl' | 'baby_boy' | 'teacher_female' | 'teacher_male'
    viVoiceEnabled: true, // Đọc cả lời khen & giải thích tiếng Việt
    unlockAllMode: false, // Chế độ phụ huynh / xem thử mở toàn bộ bài học
    geminiApiKey: '',
    talkSpeedId: 'kid_clear',
    talkAutoSpeak: true,
  },
};

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const merged = {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      pet: {
        ...structuredClone(DEFAULT_STATE.pet),
        ...(parsed.pet || {}),
      },
      settings: {
        ...DEFAULT_STATE.settings,
        ...(parsed.settings || {}),
      },
    };
    if (!['baby_girl', 'teacher_female'].includes(merged.settings.voicePersona)) {
      merged.settings.voicePersona = 'baby_girl';
    }
    if (Array.isArray(merged.learnedWordIds)) {
      merged.learnedWordIds = merged.learnedWordIds.filter((id) => id !== 'hi');
    }
    // Update streak & reset daily XP if new day
    const today = todayStr();
    if (merged.lastActiveDate && merged.lastActiveDate !== today) {
      const last = new Date(merged.lastActiveDate);
      const now = new Date(today);
      const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        merged.streak = (merged.streak || 1) + 1;
      } else if (diffDays > 1) {
        merged.streak = 1;
      }
      merged.todayXp = 0;
    }
    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    state.lastActiveDate = todayStr();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
  return structuredClone(DEFAULT_STATE);
}
