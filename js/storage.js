// ============================================================
// KidiGo Storage — Lưu tiến trình học tập của bé trên thiết bị
// ============================================================

const STORAGE_KEY = 'kidigo_state_v1';

const DEFAULT_STATE = {
  onboarded: false,
  lang: 'en', // 'en' (Tiếng Anh) | 'zh' (Tiếng Trung)
  kidName: 'Bé Yêu',
  avatarId: 'minh_laugh',
  xp: 0,
  stars: 0,
  streak: 1,
  lastActiveDate: null,
  dailyGoalXp: 40,
  todayXp: 0,
  missions: {},
  learning: { en: {}, zh: {} },
  daily: {},
  traced: [],
  completedLessons: {}, // English { lessonId: { stars: 3, bestAccuracy: 100, count: 1 } }
  completedLessonsZh: {}, // Chinese { lessonId: { stars: 3, bestAccuracy: 100, count: 1 } }
  learnedWordIds: [], // English learned word IDs
  learnedWordIdsZh: [], // Chinese learned word IDs
  unlockedStickers: ['st_hello'],
  openedChests: [], // English [unitId]
  openedChestsZh: [], // Chinese [unitId]
  reviews: { en: {}, zh: {} },
  aiLessons: [], // Saved AI photo lessons
  talkTurnsCount: 0,
  coins: 60, // Sao thưởng dùng chăm sóc & mua đồ cho Thú Cưng
  huntFoundIds: [], // Đồ vật đã săn thành công qua Camera AI
  storiesReadCount: 0,
  readStoryIds: [], // English fairy tales read
  readStoryIdsZh: [], // Chinese fairy tales read
  sungSongIds: [], // English karaoke songs sung
  sungSongIdsZh: [], // Chinese karaoke songs sung
  phonicsMastered: [], // English Phonics A-Z mastered
  pinyinMastered: [], // Chinese Pinyin mastered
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

export function todayStr(d = new Date()) {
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
    refreshDay(merged);
    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function refreshDay(state) {
  const today = todayStr();
  if (state.lastActiveDate === today) return false;
  if (state.lastActiveDate) {
    const days = (Date.parse(today) - Date.parse(state.lastActiveDate)) / 86400000;
    state.streak = days === 1 ? (state.streak || 1) + 1 : 1;
    state.todayXp = 0;
  }
  state.missions = {};
  state.lastActiveDate = today;
  return true;
}

export const DAILY_MISSIONS = [
  { id: 'lesson', label: 'Học hoặc ôn tập', icon: '📚', goal: 1 },
  { id: 'talk', label: 'Trò chuyện', icon: '💬', goal: 3 },
  { id: 'story', label: 'Đọc hết truyện', icon: '📖', goal: 1 },
];
export const MISSION_BONUS = 20;

export function awardXp(state, amount, activity) {
  refreshDay(state);
  state.xp += amount;
  state.todayXp += amount;
  const day = activityDay(state);
  day.xp += amount;
  if (activity) day[activity] = (day[activity] || 0) + 1;

  const mission = DAILY_MISSIONS.find(item => item.id === activity);
  const progress = state.missions;
  if (!mission || progress.rewarded) return;
  progress[activity] = Math.min(mission.goal, (progress[activity] || 0) + 1);
  if (DAILY_MISSIONS.every(item => progress[item.id] >= item.goal)) {
    state.coins += MISSION_BONUS;
    progress.rewarded = true;
  }
}

export function saveState(state) {
  try {
    refreshDay(state);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getLangProgress(state) {
  const isZh = state?.lang === 'zh';
  if (isZh) {
    state.completedLessonsZh = state.completedLessonsZh || {};
    state.learnedWordIdsZh = state.learnedWordIdsZh || [];
    state.openedChestsZh = state.openedChestsZh || [];
    state.readStoryIdsZh = state.readStoryIdsZh || [];
    state.sungSongIdsZh = state.sungSongIdsZh || [];
    state.pinyinMastered = state.pinyinMastered || [];
    return {
      completedLessons: state.completedLessonsZh,
      learnedWordIds: state.learnedWordIdsZh,
      openedChests: state.openedChestsZh,
      readStoryIds: state.readStoryIdsZh,
      sungSongIds: state.sungSongIdsZh,
      phonicsMastered: state.pinyinMastered,
    };
  }
  state.completedLessons = state.completedLessons || {};
  state.learnedWordIds = state.learnedWordIds || [];
  state.openedChests = state.openedChests || [];
  state.readStoryIds = state.readStoryIds || [];
  state.sungSongIds = state.sungSongIds || [];
  state.phonicsMastered = state.phonicsMastered || [];
  return {
    completedLessons: state.completedLessons,
    learnedWordIds: state.learnedWordIds,
    openedChests: state.openedChests,
    readStoryIds: state.readStoryIds,
    sungSongIds: state.sungSongIds,
    phonicsMastered: state.phonicsMastered,
  };
}

export function resetState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
  return structuredClone(DEFAULT_STATE);
}

const REVIEW_INTERVALS = [1, 3, 7, 14, 30];

function reviewDay() {
  // Use local calendar dates so daylight saving changes don't shift a review.
  return Date.parse(todayStr()) / 86400000;
}

export function dueReviewWords(state, words) {
  const today = reviewDay();
  const records = state.reviews[state.lang];
  const reviewed = Object.values(records).filter(record => record.last === today).length;
  return getLangProgress(state).learnedWordIds
    .filter(id => words[id] && (records[id]?.due ?? 0) <= today)
    .sort((a, b) => {
      const log = state.learning[state.lang];
      return Number(Boolean(log[b]?.weak)) - Number(Boolean(log[a]?.weak))
        || (records[a]?.due ?? today) - (records[b]?.due ?? today);
    })
    .slice(0, Math.max(0, 5 - reviewed));
}

export function updateReviews(state, wordIds, answers) {
  const today = reviewDay();
  const records = state.reviews[state.lang];
  for (const id of wordIds) {
    if (!answers) {
      records[id] ??= { stage: 0, due: today + 1 };
      continue;
    }
    const stage = answers.get(id)
      ? Math.min((records[id]?.stage ?? 0) + 1, REVIEW_INTERVALS.length - 1)
      : 0;
    records[id] = { stage, last: today, due: today + REVIEW_INTERVALS[stage] };
  }
}

function activityDay(state) {
  const date = todayStr();
  if (!state.daily[date]) {
    state.daily[date] = { xp: 0, answers: 0, correct: 0 };
    for (const old of Object.keys(state.daily).sort().slice(0, -30)) delete state.daily[old];
  }
  return state.daily[date];
}

export function recordStudyTime(state, seconds) {
  const day = activityDay(state);
  day.seconds = (day.seconds || 0) + seconds;
}

export function recordAnswer(state, id, skill, correct) {
  const day = activityDay(state);
  day.answers++;
  if (correct) day.correct++;
  const words = state.learning[state.lang];
  const word = words[id] ??= { skills: {}, misses: 0, streak: 0 };
  const score = word.skills[skill] ??= { correct: 0, tries: 0 };
  score.tries++;
  word.last = todayStr();
  if (correct) {
    score.correct++;
    word.streak++;
    if (score.needsPractice) {
      score.recovered++;
      if (score.recovered >= 2) score.needsPractice = false;
    }
  } else {
    word.misses++;
    word.streak = 0;
    score.needsPractice = true;
    score.recovered = 0;
  }
  word.weak = Object.keys(word.skills).find(key => word.skills[key].needsPractice) || null;
  saveState(state);
}
