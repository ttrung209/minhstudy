import { matchesJapanese } from './japanese.js';

import { japaneseStudio } from './japaneseStudio.js';
import { KARAOKE_SONGS } from './phonicsData.js';
import { KARAOKE_SONGS_ZH } from './phonicsDataZh.js';
import { dialogue } from './dialogue.js';
import { tracing, tones } from './tracing.js';
import { games, openGame } from './miniGames.js';
// ============================================================
// Mình Study — Main Application Controller
// Duolingo-style English Learning PWA + AI Photo-to-Lesson
// ============================================================

import {
  AVATARS,
  STICKERS,
  WORDS,
  UNITS,
  getLessonById,
  getUnitWords,
} from './curriculum.js';
import { sound, VOICE_PERSONAS, getVoicePersona } from './audio.js';
import { recordAnswer, DAILY_MISSIONS, MISSION_BONUS, loadState, saveState, resetState, todayStr, getLangProgress, awardXp, refreshDay, dueReviewWords, updateReviews } from './storage.js';
import {
  getWordsForLang,
  getUnitsForLang,
  getAllLessonsForLang,
  getLessonByIdForLang,
  getUnitWordsForLang,
  renderTonePinyinHtml,
  getLessonTokenPinyin,
} from './curriculumZh.js';
import { TALK_TOPICS_ZH } from './talkPracticeZh.js';
import {
  shuffle,
  renderWordVisual,
  triggerLiveBurst,
  buildLessonExercises,
  matchesSpeech,
  PRAISE_MESSAGES,
  ENCOURAGE_MESSAGES,
} from './exercises.js';
import {
  AI_LEVELS,
  SAMPLE_PHOTOS,
  compressImageFile,
  loadSamplePhotoAsBase64,
  requestAiPhotoLesson,
} from './aiPhoto.js';
import { SPEAK_SPEEDS, TALK_TOPICS, sendTalkTurn } from './talkPractice.js';
import { SVG_ICONS } from './icons.js';
import { isAppleMobile as appleMobile, renderMotionClip, preloadLessonVideos, warmStartupVideos } from './videoCache.js';
import {
  PET_LV1_VIDEOS,
  getPetMeta,
  getPetEvolutionInfo,
  syncPetNeeds,
  addPetExp,
  openPetStudio,
  openScavengerHuntStudio,
  openBedtimeStoryStudio,
  openPhonicsStudio,
  openCertificateModal,
} from './wonderland.js';

const MINH_LAUGH_VIDEO = '/assets/video/minh-laugh.mp4?v=48';

// --- Global App State ---
let state = loadState();
if (!state.lang) state.lang = 'en';

function getLang() {
  return ['zh','ja'].includes(state.lang) ? state.lang : 'en';
}

function isJa() { return getLang() === 'ja'; }

function tokenReading(text) {
  return isJa() ? Object.values(getActiveWords()).find(w => w.en === text)?.ipa : getLessonTokenPinyin(text);
}

function isZh() {
  return getLang() === 'zh';
}

function getActiveWords() {
  return getWordsForLang(getLang());
}

function getActiveUnits() {
  return getUnitsForLang(getLang());
}

function getActiveProgress() {
  return getLangProgress(state);
}

function renderPronunciationHtml(word) {
  if (!word?.ipa) return '';
  return isZh() || word.lang === 'zh' ? renderTonePinyinHtml(word.ipa) : escapeHtml(word.ipa);
}

function renderLessonPinyin(pinyin) {
  if (isJa() && pinyin) return `<span class="lesson-pinyin" lang="ja-Latn">${escapeHtml(pinyin)}</span>`;
  if (!isZh() || !pinyin) return '';
  return `<span class="lesson-pinyin" lang="zh-Latn">${renderTonePinyinHtml(pinyin)}</span>`;
}

function renderBankWord(item) {
  return escapeHtml(item.text) + renderLessonPinyin(item.pinyin);
}

function renderLangSwitcherHtml(extraClass = '') {
  const zh = isZh();
  return `
    <div class="lang-switcher ${isJa() ? 'is-ja' : zh ? 'is-zh' : 'is-en'} ${extraClass}" role="group" aria-label="Chọn ngôn ngữ học">
      <button type="button" class="lang-opt ${!zh && !isJa() ? 'active' : ''}" data-set-lang="en">🇬🇧 Anh</button>
      <button type="button" class="lang-opt ${zh ? 'active' : ''}" data-set-lang="zh">🇨🇳 Trung</button>
      <button type="button" class="lang-opt ${isJa() ? 'active' : ''}" data-set-lang="ja">🇯🇵 Nhật</button>
    </div>
  `;
}

function bindLangSwitchers(root = appRoot) {
  root.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetLang = btn.dataset.setLang;
      if (!state.onboarded) state.kidName = document.getElementById('kid-name-input').value;
      if (state.lang === targetLang) return;
      stopTalkMic();
      sound.stopSpeech();
      state.lang = targetLang;
      sound.setConfig({ activeLang: targetLang });
      saveState(state);
      talkState.messages = [];
      talkState.topicId = 'free_chat';
      vocabUnitFilter = 'all';
      sound.playMatch();
      render();
    });
  });
}
let currentTab = 'learn';
let showAllUnits = false;
let profileSubTab = 'profile'; // 'profile' | 'rewards'
let vocabUnitFilter = 'all';
let deferredInstallPrompt = null;
let serverHasGeminiKey = false;

// --- Speaking Practice State ---
const talkState = {
  topicId: 'free_chat',
  messages: [], // [{ role: 'kidi' | 'kid', ... }]
  turnIndex: 0,
  loading: false,
  recording: false,
  isHolding: false,
  micHint: '',
  activeRec: null,
};

// --- AI Photo Studio UI State ---
const emptyPhotoDraft = {
  photoDataUrl: '',
  thumbUrl: '',
  base64: '',
  mimeType: 'image/jpeg',
  fileName: '',
  sampleKey: '',
  level: 'easy',
  hint: '',
  loading: false,
  error: '',
  lastResult: null, // { mode, model, lesson }
};

let aiDraft = { ...emptyPhotoDraft };
let photoSelection = 0;

// --- Active Lesson Session ---
let session = null;

// --- DOM References ---
const appRoot = document.getElementById('app-root');
appRoot.addEventListener('click', event => {
  const button = event.target.closest('[data-studio]');
  if (button) openStudio(button.dataset.studio);
});
const bottomNav = document.getElementById('bottom-nav');
const lessonOverlay = document.getElementById('lesson-overlay');
const modalOverlay = document.getElementById('modal-overlay');
const confettiCanvas = document.getElementById('confetti-canvas');

// --- Initialize Audio & Server AI Status ---
sound.setConfig(state.settings);

// Live speaking animation sync for Mình Study mascot avatars
window.addEventListener('kidigo:speaking', (e) => {
  const speaking = Boolean(e.detail?.speaking);
  document.querySelectorAll('.kidi-live-avatar').forEach((el) => {
    el.classList.toggle('is-speaking', speaking);
  });
});

// Magical tap sparkles for kids!
function spawnSparkles(x, y) {
  const shell = document.getElementById('app-shell');
  if (!shell) return;
  const rect = shell.getBoundingClientRect();
  const relX = x - rect.left;
  const relY = y - rect.top;
  const icons = ['✨', '⭐', '💛', '🌟', '💫'];
  for (let i = 0; i < 5; i++) {
    const sp = document.createElement('span');
    sp.className = 'tap-sparkle';
    sp.textContent = icons[Math.floor(Math.random() * icons.length)];
    const angle = (Math.PI * 2 * i) / 5 + (Math.random() - 0.5) * 0.5;
    const dist = 24 + Math.random() * 26;
    sp.style.left = `${relX}px`;
    sp.style.top = `${relY}px`;
    sp.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    sp.style.setProperty('--dy', `${Math.sin(angle) * dist - 14}px`);
    shell.appendChild(sp);
    setTimeout(() => sp.remove(), 680);
  }
}

document.getElementById('app-shell')?.addEventListener('click', (e) => {
  if (e.target.closest('.lesson-node, .hero-mascot-btn, .sticker-tile, .vocab-card, .btn-3d, .chest-node')) {
    spawnSparkles(e.clientX, e.clientY);
  }
});

// Build curved SVG stepping-stone trail connecting unit lesson islands
function buildUnitPathSvg(lessonCount, uIdx, offsets) {
  const totalNodes = lessonCount + 1; // +1 for treasure chest at bottom
  const rowStep = 136;
  const startY = 74;
  const width = 320;
  const cx = width / 2;
  const pts = [];
  for (let i = 0; i < lessonCount; i++) {
    const off = offsets[(uIdx * 2 + i) % offsets.length];
    pts.push({ x: cx + off, y: startY + i * rowStep });
  }
  pts.push({ x: cx, y: startY + lessonCount * rowStep - 12 });

  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const midY = (prev.y + curr.y) / 2;
    d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
  }
  const height = startY + totalNodes * rowStep;
  return `
    <svg class="path-trail-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
      <path d="${d}" class="trail-bg" />
      <path d="${d}" class="trail-dots" />
    </svg>
  `;
}

fetch('/api/ai-status')
  .then((r) => r.json())
  .then((d) => {
    serverHasGeminiKey = Boolean(d?.serverKeyConfigured);
    if (currentTab === 'ai_photo') renderAiPhotoTab();
  })
  .catch(() => {});

// --- PWA Registration & Install Event ---
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

const androidMobile = /Android/i.test(navigator.userAgent);
const appDisplay = window.matchMedia('(display-mode: standalone)');
let installedThisSession = false;
let bannerDismissed = false;
let promptingInstall = false;

function isInstalledPwa() {
  return installedThisSession || appDisplay.matches || navigator.standalone === true;
}

function installLabel() {
  return deferredInstallPrompt && !appleMobile ? 'Cài ngay' : 'Xem hướng dẫn';
}

function installBanner() {
  if (!(appleMobile || androidMobile) || bannerDismissed || isInstalledPwa()) return '';
  return `<aside class="install-card">
    <img src="/apple-touch-icon.png?v=20" width="48" height="48" alt="">
    <button id="btn-home-install" type="button">
      <strong>Cài Mình Study lên điện thoại</strong>
      <span>${installLabel()}</span>
    </button>
    <button id="dismiss-install" type="button" aria-label="Ẩn lời mời cài đặt">×</button>
  </aside>`;
}

// Update only the install controls so an arriving prompt never resets a lesson or form.
function refreshInstallControls() {
  if (isInstalledPwa()) {
    document.querySelectorAll('.install-card, #btn-home-install, #btn-onboarding-install, #install-setting')
      .forEach(el => el.remove());
    return;
  }
  const label = document.querySelector('.install-card span');
  if (label) label.textContent = installLabel();
}

async function triggerPwaInstall() {
  if (isInstalledPwa() || promptingInstall) return;
  sound.playTap();
  const prompt = deferredInstallPrompt;
  if (!prompt || appleMobile) return openPwaGuideModal();
  promptingInstall = true;
  deferredInstallPrompt = null;
  try {
    await prompt.prompt();
    const choice = await prompt.userChoice;
    if (choice?.outcome === 'accepted') installedThisSession = true;
  } catch {
    if (!isInstalledPwa()) openPwaGuideModal();
  } finally {
    promptingInstall = false;
    refreshInstallControls();
  }
}

window.addEventListener('beforeinstallprompt', event => {
  if (isInstalledPwa() || appleMobile) return;
  event.preventDefault();
  deferredInstallPrompt = event;
  refreshInstallControls();
});

appDisplay.addEventListener?.('change', refreshInstallControls);
window.addEventListener('appinstalled', () => {
  installedThisSession = true;
  deferredInstallPrompt = null;
  refreshInstallControls();
  sound.playCelebration();
  launchConfetti(2200);
});

// ============================================================
// Helpers
// ============================================================
function getAvatar(id) {
  return AVATARS.find((a) => a.id === id) || AVATARS[0];
}

function renderAvatarContent(avatar, extraClass = '') {
  if (avatar?.img) {
    return `<img src="${avatar.img}" alt="${escapeHtml(avatar.label)}" class="avatar-photo ${extraClass}" />`;
  }
  if (avatar?.emoji) {
    return `<span class="avatar-emoji-span ${extraClass}">${avatar.emoji}</span>`;
  }
  return `<img src="/assets/images/minh-laugh.jpg" alt="Mình Study" class="avatar-photo ${extraClass}" />`;
}

function getUnlockedLessonIds() {
  const flat = getAllLessonsForLang(getLang());
  const { completedLessons } = getActiveProgress();
  const unlocked = new Set();
  if (state.settings.unlockAllMode) {
    flat.forEach((l) => unlocked.add(l.id));
    return unlocked;
  }
  for (let i = 0; i < flat.length; i++) {
    const l = flat[i];
    if (i === 0) {
      unlocked.add(l.id);
    } else if (completedLessons[flat[i - 1].id]) {
      unlocked.add(l.id);
    }
    if (completedLessons[l.id]) {
      unlocked.add(l.id);
    }
  }
  return unlocked;
}

function getNextRecommendedLessonId() {
  const flat = getAllLessonsForLang(getLang());
  const { completedLessons } = getActiveProgress();
  for (const l of flat) {
    if (!completedLessons[l.id]) return l.id;
  }
  return flat[flat.length - 1]?.id;
}

function isUnitCompleted(unit) {
  const { completedLessons } = getActiveProgress();
  return unit.lessons.every((l) => Boolean(completedLessons[l.id]));
}

function getSessionWord(wordId) {
  if (session?.wordMap?.[wordId]) return session.wordMap[wordId];
  return getActiveWords()[wordId] || WORDS[wordId];
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// ============================================================
// Confetti Celebration Canvas
// ============================================================
function launchConfetti(durationMs = 2400) {
  const canvas = confettiCanvas;
  canvas.classList.remove('hidden');
  const rect = document.getElementById('app-shell').getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  const ctx = canvas.getContext('2d');
  const colors = ['#58CC02', '#FFC800', '#1CB0F6', '#FF4B82', '#FF9600', '#A560E8'];
  const pieces = Array.from({ length: 85 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 140,
    w: 7 + Math.random() * 7,
    h: 5 + Math.random() * 9,
    vx: (Math.random() - 0.5) * 4,
    vy: 2.5 + Math.random() * 4.5,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  const start = performance.now();
  function tick(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, 1 - elapsed / durationMs);
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (elapsed < durationMs) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.classList.add('hidden');
    }
  }
  requestAnimationFrame(tick);
}

// ============================================================
// Render Router
// ============================================================
document.addEventListener('visibilitychange', () => {
  if (document.hidden || !refreshDay(state)) return;
  saveState(state);
  if (state.onboarded && (currentTab === 'learn' || currentTab === 'profile')) render();
});

let cleanupJapaneseTalk;
window.addEventListener('kidigo:ja-unavailable', () => {
  if (!isJa() || document.getElementById('ja-voice-warning')) return;
  const note = document.createElement('div');
  note.id = 'ja-voice-warning';
  note.setAttribute('role','status');
  note.textContent = 'Chưa tải được giọng Nhật. Bé kiểm tra mạng rồi chạm Nghe lại nhé.';
  document.body.append(note);
  setTimeout(() => note.remove(), 5000);
});

function render() {
  cleanupJapaneseTalk?.();
  cleanupJapaneseTalk = null;
  document.body.classList.toggle('learning-ja', isJa());
  refreshDay(state);
  if (!state.onboarded) {
    bottomNav.classList.add('hidden');
    renderOnboarding();
    return;
  }

  if (currentTab === 'rewards') {
    currentTab = 'profile';
    profileSubTab = 'rewards';
  }

  if (typeof syncBackTabHistory === 'function') syncBackTabHistory();

  bottomNav.classList.remove('hidden');
  updateBottomNavUI();

  if (currentTab === 'learn') renderLearnTab();
  else if (currentTab === 'talk') renderTalkTab();
  else if (currentTab === 'vocab') renderVocabTab();
  else if (currentTab === 'ai_photo') renderAiPhotoTab();
  else if (currentTab === 'profile') renderProfileTab();
}

function updateBottomNavUI() {
  const avatar = getAvatar(state.avatarId);
  document.querySelectorAll('#bottom-nav .nav-item').forEach((btn) => {
    const tab = btn.dataset.tab;
    btn.classList.toggle('active', tab === currentTab);
    if (tab === 'profile') {
      const iconEl = btn.querySelector('.nav-icon');
      iconEl.innerHTML = avatar.img
        ? `<img src="${avatar.img}" alt="${escapeHtml(avatar.label)}" class="nav-avatar-img" />`
        : avatar.emoji;
    }
  });
}

// ============================================================
// 1. Onboarding Welcome Screen
// ============================================================
function renderOnboarding() {
  const selectedAvatar = state.avatarId || 'minh_laugh';
  appRoot.innerHTML = `
    <div class="onboarding-screen">
      <div class="onboarding-hero">
        <div class="mascot-stage">
          ${renderMotionClip(MINH_LAUGH_VIDEO, '/assets/images/minh-laugh.jpg', 'mascot-hero-img mascot-hero-video', 'Mình Study')}
        </div>
        <h1 class="onboarding-title">Chào bé! Chào mừng đến <span>Mình Study</span> ✨</h1>
      </div>

      <div class="onboarding-card">
        <div class="onboarding-lang-row">
          <span class="field-label" style="margin:0">Chọn ngoại ngữ cho bé:</span>
          ${renderLangSwitcherHtml('lang-switcher--onboarding')}
        </div>

        <label class="field-label" for="kid-name-input" style="margin-top: 12px;">Tên của bé:</label>
        <input
          id="kid-name-input"
          class="kid-input"
          type="text"
          maxlength="20"
          placeholder="Minh, Bông, Bi..."
          value="${escapeHtml(state.kidName)}"
        />

        <div class="field-label" style="margin-top: 14px;">Chọn hình đại diện:</div>
        <div class="avatar-grid">
          ${AVATARS.map(
            (av) => `
              <button
                type="button"
                class="avatar-choice ${av.id === selectedAvatar ? 'selected' : ''}"
                data-avatar="${av.id}"
                style="--av-bg:${av.bg}"
              >
                <span class="avatar-choice-media">${renderAvatarContent(av, 'avatar-choice-photo')}</span>
                <span class="avatar-choice-name">${av.label}</span>
              </button>
            `
          ).join('')}
        </div>
      </div>

      <div class="onboarding-actions">
        <button id="btn-start-kidigo" class="btn-3d btn-green btn-lg btn-block">
          BẮT ĐẦU 🚀
        </button>
        ${
          !isInstalledPwa()
            ? `<button id="btn-onboarding-install" type="button" class="btn-install-landing">
                 📲 Cài App Mình Study (Miễn phí)
               </button>`
            : ''
        }
      </div>
    </div>
  `;

  appRoot.querySelectorAll('.avatar-choice').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      state.avatarId = btn.dataset.avatar;
      appRoot.querySelectorAll('.avatar-choice').forEach((b) =>
        b.classList.toggle('selected', b.dataset.avatar === state.avatarId)
      );
    });
  });

  bindLangSwitchers(appRoot);
  document.getElementById('btn-onboarding-install')?.addEventListener('click', triggerPwaInstall);

  document.getElementById('btn-start-kidigo').addEventListener('click', () => {
    const input = document.getElementById('kid-name-input');
    const name = input.value.trim();
    state.kidName = name || 'Bé Yêu';
    state.onboarded = true;
    saveState(state);
    sound.playCelebration();
    sound.speak(isJa() ? 'こんにちは！' : isZh() ? '你好！' : 'Hello!');
    render();
  });
}

// ============================================================
// 2. Learn Tab — Winding Duolingo Learning Path
// ============================================================
function openStudio(name) {
  if (isJa() && name === 'karaoke') {
    openPhonicsStudio({state,saveState,sound,overlay:lessonOverlay,onClose:render,onOpenKana:()=>openStudio('kana')});
    return;
  }
  const titles = {
    karaoke:'Karaoke tiếng Nhật', kana: 'Hiragana', stories: 'Truyện song ngữ', dialogue: 'Hội thoại',
    tracing: 'Tập viết chữ Hán',
    tones: 'Pinyin & 4 thanh',
  };
  sound.stopSpeech();
  lessonOverlay.classList.remove('hidden');
  lessonOverlay.innerHTML = `<div class="lesson-shell">
    <div class="wl-topbar"><button id="wl-close" class="lesson-close-btn" aria-label="Đóng">✕</button>
      <strong>${titles[name]}</strong><small>${isJa() ? 'Nhật' : isZh() ? 'Trung' : 'Anh'}</small></div>
    <div class="wl-scroll study-area"></div></div>`;
  const area = lessonOverlay.querySelector('.study-area');
  const studio = { dialogue, tracing, tones }[name];
  const cleanup = isJa() ? japaneseStudio(area, state, sound, name) : studio(area, state, sound);
  lessonOverlay.querySelector('#wl-close').onclick = () => {
    cleanup?.();
    saveState(state);
    sound.stopSpeech();
    lessonOverlay.classList.add('hidden');
    lessonOverlay.innerHTML = '';
    render();
  };
}

function renderDailyMissions() {
  const { missions } = state;
  return `
    <section class="daily-missions" aria-label="Nhiệm vụ hôm nay">
      <div class="mission-heading">
        <strong>Nhiệm vụ hôm nay</strong>
        <span>${missions.rewarded ? '✓ Đã nhận' : '🎁'} +${MISSION_BONUS} xu</span>
      </div>
      <div class="mission-list">
        ${DAILY_MISSIONS.map(({ id, label, icon, goal }) => {
          const count = missions[id] || 0;
          const done = count >= goal;
          return `
            <button type="button" data-mission="${id}" ${done ? 'disabled' : ''}>
              <span aria-hidden="true">${icon}</span>
              ${label}
              <strong>${done ? '✓ Xong' : `${count}/${goal} ›`}</strong>
            </button>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function getDailyStudy(nextId, reviewIds) {
  const lang = getLang();
  const date = todayStr();
  const previous = state.dailyStudy[lang];
  if (previous?.date === date) return previous;
  const recentGame = state.lastCompletedGame[lang];
  return {
    lang,
    date,
    lessonId: nextId,
    reviewIds: reviewIds.slice(0, 3),
    game: Object.hasOwn(games, recentGame) ? recentGame : 'pop',
    stage: 'lesson',
  };
}

function renderDailyStudy(study) {
  const lesson = getLessonByIdForLang(study.lessonId, study.lang);
  const activity = study.reviewIds.length ? `Ôn ${study.reviewIds.length} từ` : (lesson?.title || 'Bài học');
  const game = games[study.game].title;
  const details = study.stage === 'lesson' ? activity + ' · ' + game
    : study.stage === 'game' ? 'Bước 2/2 · ' + game
    : `✓ Đã luyện ${study.wordCount} từ và hoàn thành 1 vòng chơi`;
  return `<button type="button" class="daily-study-button" id="btn-daily-study">
    <span class="daily-study-icon" aria-hidden="true">▶</span>
    <span><strong>${study.stage === 'done' ? 'Đã xong buổi học hôm nay' : 'Học tiếp 5 phút'}</strong>
      <small>${escapeHtml(details)}</small></span>
    <span class="daily-study-arrow" aria-hidden="true">›</span>
  </button>`;
}

function showDailyStudySummary(study) {
  showSimpleModal({
    emoji: '🌟',
    title: 'Bé đã xong buổi học!',
    body: `<p>Bé đã luyện <strong>${study.wordCount} từ</strong> và hoàn thành <strong>1 vòng chơi</strong>.</p>
      <p>Ngày mai mở lại để học tiếp nhé!</p>`,
    buttonText: 'Về trang học',
  });
}

function openDailyStudy(study) {
  const current = getDailyStudy(getNextRecommendedLessonId(), dueReviewWords(state, getActiveWords()));
  if (current.date !== study.date || current.lang !== study.lang) study = current;
  state.dailyStudy[study.lang] = study;
  saveState(state);
  sound.playTap();
  if (study.stage === 'done') {
    showDailyStudySummary(study);
  } else if (study.stage === 'game') {
    sound.stopSpeech();
    session = null;
    openGame(study.game, lessonOverlay, state, getActiveWords(), sound, exitLesson, {
      onRoundComplete() {
        study.stage = 'done';
        saveState(state);
        exitLesson();
        showDailyStudySummary(study);
      },
    });
  } else {
    const lesson = study.reviewIds.length ? {
      smartReview: true,
      title: 'Ôn từ trong 5 phút',
      wordIds: study.reviewIds,
      xp: study.reviewIds.length * 2,
    } : getLessonByIdForLang(study.lessonId, study.lang);
    if (lesson) startCustomLesson(lesson, study);
  }
}

function renderLearnTab() {
  refreshDay(state);
  const avatar = getAvatar(state.avatarId);
  const reviewIds = dueReviewWords(state, getActiveWords());
  const unlockedIds = getUnlockedLessonIds();
  const nextId = getNextRecommendedLessonId();
  if (isJa()) {
    const upcoming = getAllLessonsForLang('ja');
    const index = upcoming.findIndex(l => l.id === nextId);
    sound.prefetchJapanese(upcoming.slice(index,index+2).flatMap(l => l.wordIds).map(id => getActiveWords()[id].en));
  }
  const dailyStudy = getDailyStudy(nextId, reviewIds);
  const dailyPct = Math.min(100, Math.round((state.todayXp / state.dailyGoalXp) * 100));
  const pathOffsets = [0, -54, -22, 48, 22, -46];

  appRoot.innerHTML = `
    <header class="top-stats-bar">
      <div class="top-brand">
        <button class="top-avatar-btn" id="btn-top-avatar" style="background:${avatar.bg}" aria-label="Hồ sơ bé">
          ${renderAvatarContent(avatar)}
        </button>
        <div class="top-greeting">
          <span class="top-app-name">Mình Study</span>
          <span class="top-kid-name">${escapeHtml(state.kidName)}</span>
        </div>
      </div>
      <div class="stats-pills">
        <button type="button" class="stat-pill stat-coins" id="btn-top-coins" title="Thú cưng & Sao thưởng">
          <span>🪙</span><strong>${state.coins || 0}</strong>
        </button>
        <div class="stat-pill stat-streak" title="Chuỗi ngày học">
          <span>🔥</span><strong>${state.streak}</strong>
        </div>
        <div class="stat-pill stat-xp" title="Điểm thưởng">
          <span>⭐</span><strong>${state.xp}</strong>
        </div>
      </div>
    </header>

    <div class="page-scroll learn-page">
      <!-- Dreamy Animated Sky Clouds -->
      <div class="sky-clouds" aria-hidden="true">
        <span class="cloud cloud-1"></span>
        <span class="cloud cloud-2"></span>
      </div>

      <!-- Fabulous Mình Study Magic Island Hero -->
      <div class="hero-island ${isZh() ? 'hero-island--zh' : ''}">
        <div class="hero-island-glow" aria-hidden="true"></div>
        <div class="hero-island-top">
          <div class="hero-island-info">
            <div class="hero-chip-row">
              ${renderLangSwitcherHtml('lang-switcher--hero')}
              ${
                !appleMobile && !androidMobile && !isInstalledPwa()
                  ? `<button type="button" class="hero-install-pill" id="btn-home-install">📲 Cài App</button>`
                  : ''
              }
            </div>
            <h2 class="hero-hello">${isJa() ? 'Cùng học tiếng Nhật! 🌸' : isZh() ? 'Học Tiếng Trung cùng Mình Study! 🐼' : 'Chơi & Học cùng Mình Study!'}</h2>
            <div class="hero-xp-row">
              <div class="hero-xp-track">
                <div class="hero-xp-fill" style="width:${Math.max(8, dailyPct)}%"></div>
              </div>
              <span class="hero-xp-num">⭐ ${state.todayXp}/${state.dailyGoalXp}</span>
            </div>
          </div>
          <button class="hero-mascot-btn kidi-live-avatar" id="btn-kidi-hi" title="Chạm Mình Study nè!">
            <span class="mascot-ring"></span>
            ${renderMotionClip(MINH_LAUGH_VIDEO, '/assets/images/minh-laugh.jpg', 'hero-mascot-video', 'Mình Study')}
          </button>
        </div>

      </div>

      ${renderDailyStudy(dailyStudy)}
      ${installBanner()}
      ${renderDailyMissions()}
      <div class="studio-links">
        <button type="button" id="btn-home-ai-photo">📷 Học từ ảnh${isJa() ? ' · Anh' : ''}</button>
        <button data-studio="dialogue">💬 Hội thoại</button>
        ${isJa() ? '<button data-studio="kana">🌸 Hiragana</button>' : ''}
        ${isZh() ? '<button data-studio="tracing">✍️ Tập viết chữ Hán</button>' : ''}
        ${isZh() ? '<button data-studio="tones">🎵 Pinyin & 4 thanh</button>' : ''}
      </div>
      <section class="game-menu" aria-label="Trò chơi từ vựng">
        ${Object.entries(games).map(([mode, game]) => `
          <button data-game="${mode}"><img src="${game.icon}" alt="" decoding="async" />${game.title}</button>
        `).join('')}
      </section>

      ${reviewIds.length ? `
        <button type="button" class="btn-3d btn-yellow btn-block" id="btn-smart-review">
          🧠 Ôn tập thông minh · ${reviewIds.length} từ
        </button>
      ` : ''}

      <!-- Mình Study 3.0 Magic Playground Hub (#1 Săn đồ, #2 Thú cưng, #3 Truyện ngủ, #4 Phonics, #5 Giấy khen) -->
      ${(() => {
        if (syncPetNeeds(state.pet)) saveState(state);
        const petEvo = getPetEvolutionInfo(state.pet);
        const isHungry = (state.pet?.hunger || 0) < 55;
        return `
        <div class="wonderland-hub-grid">
          <button type="button" class="wl-hub-card wl-hub--pet" id="btn-open-pet">
            <img src="${petEvo.currentImg}" alt="${escapeHtml(petEvo.currentTitle)}" class="wl-hub-pet-img" />
            <div class="wl-hub-text">
              <strong>${escapeHtml(state.pet?.name || 'Milo')}</strong>
              <small>${isHungry ? '🍎 Hơi đói nè!' : `Lv.${state.pet?.level || 1} • ${petEvo.nextStage ? `-${petEvo.expToNextStage} EXP→Lv.${petEvo.nextStage.minLevel}` : '👑 Max'}`}</small>
            </div>
          </button>
          <button type="button" class="wl-hub-card wl-hub--hunt" id="btn-open-hunt">
            <img src="/assets/images/hub-hunt.jpg" alt="Săn đồ AI" class="wl-hub-pet-img" />
            <div class="wl-hub-text">
              <strong>Săn đồ AI${isJa() ? ' · Anh' : ''}</strong>
              <small>Chụp tìm quanh nhà</small>
            </div>
          </button>
          <button type="button" class="wl-hub-card wl-hub--story" id="btn-open-story">
            <img src="/assets/images/hub-story.jpg" alt="Truyện cổ tích" class="wl-hub-pet-img" />
            <div class="wl-hub-text">
              <strong>${isJa() ? 'Truyện song ngữ' : 'Truyện cổ tích'}</strong>
              <small>${isJa() ? '2 truyện Nhật–Việt' : isZh() ? '10 truyện Trung–Việt' : '17 truyện Anh–Việt'}</small>
            </div>
          </button>
          <button type="button" class="wl-hub-card wl-hub--phonics" id="btn-open-phonics">
            <img src="/assets/images/hub-phonics.jpg" alt="${isJa() ? '' : 'Hát Vui'}" class="wl-hub-pet-img" />
            <div class="wl-hub-text">
              <strong>${isJa() ? 'Karaoke tiếng Nhật' : isZh() ? 'Hát Vui & Pinyin' : 'Hát Vui & Phonics'}</strong>
              <small>${isJa() ? '1 bài hát · Nhật–Rōmaji–Việt' : isZh() ? KARAOKE_SONGS_ZH.length + ' bài Karaoke & 4 Thanh' : KARAOKE_SONGS.length + ' bài Karaoke & A–Z'}</small>
            </div>
          </button>
        </div>
      `;
      })()}

      ${
        state.settings.unlockAllMode
          ? `<div class="unlock-all-ribbon">🔓 Đang mở khóa tất cả bài</div>`
          : ''
      }

      <!-- Units & Winding Adventure Map (8 initial units, expandable to all 16) -->
      ${(() => {
        const activeUnits = getActiveUnits();
        const { completedLessons, openedChests } = getActiveProgress();
        const INITIAL_UNITS_COUNT = 8;
        const visibleUnits = showAllUnits ? activeUnits : activeUnits.slice(0, INITIAL_UNITS_COUNT);
        const hiddenCount = Math.max(0, activeUnits.length - INITIAL_UNITS_COUNT);
        return `
      <div class="units-list">
        ${visibleUnits.map((unit, uIdx) => {
          const unitCompletedCount = unit.lessons.filter((l) => completedLessons[l.id]).length;
          const unitDone = isUnitCompleted(unit);
          const chestOpened = openedChests.includes(unit.id);
          const canOpenChest = (unitDone || state.settings.unlockAllMode) && !chestOpened;

          return `
            <section class="unit-section" style="--u-color:${unit.color}; --u-dark:${unit.colorDark}; --u-soft:${unit.colorSoft}">
              <div class="unit-portal-card${unit.id === 'unit_1' ? ' unit-portal-card--greeting' : ''}">
                <img src="${unit.banner}" alt="${escapeHtml(unit.title)}" class="unit-portal-img" loading="lazy" />
                <div class="unit-portal-scrim"></div>
                <span class="unit-progress-chip">${unitCompletedCount}/${unit.lessons.length}</span>
                <div class="unit-portal-footer">
                  <div>
                    <span class="unit-portal-num">Chặng ${unit.number}</span>
                    <h2 class="unit-title">${escapeHtml(unit.shortTitle)}</h2>
                  </div>
                  <button class="btn-portal-guide" data-unit-guide="${unit.id}" aria-label="Từ vựng ${escapeHtml(unit.shortTitle)}">
                    📖
                  </button>
                </div>
              </div>

              <div class="lesson-path">
                ${buildUnitPathSvg(unit.lessons.length, uIdx, pathOffsets)}
                ${unit.lessons
                  .map((lesson, lIdx) => {
                    const offset = pathOffsets[(uIdx * 2 + lIdx) % pathOffsets.length];
                    const done = completedLessons[lesson.id];
                    const isCurrent = lesson.id === nextId;
                    const isUnlocked = unlockedIds.has(lesson.id);
                    const nodeClass = done
                      ? 'completed'
                      : isCurrent
                      ? 'current'
                      : isUnlocked
                      ? 'unlocked'
                      : 'locked';

                    const showMascot = isCurrent;
                    const mascotSide = offset >= 0 ? 'left' : 'right';

                    return `
                      <div class="path-row" style="--offset:${offset}px">
                        ${
                          showMascot
                            ? `<div class="path-mascot path-mascot--${mascotSide} kidi-live-avatar" data-kidi-cheer="1">
                                 <img src="/assets/images/minh-cheer.jpg" alt="Mình Study cổ vũ" />
                               </div>`
                            : ''
                        }
                        <div class="node-wrapper">
                          ${isCurrent ? `<div class="start-bubble">CHƠI NGAY! ▶</div>` : ''}
                          <button
                            class="lesson-node lesson-node--${nodeClass}"
                            data-lesson-id="${lesson.id}"
                            data-locked="${!isUnlocked}"
                            aria-label="${escapeHtml(lesson.title)}"
                          >
                            ${isCurrent ? `<span class="node-pulse-ring"></span>` : ''}
                            <span class="node-gloss"></span>
                            <span class="node-icon">${!isUnlocked ? '🔒' : (lesson.icon || '📚')}</span>
                            ${done ? `<span class="node-check">✓</span>` : ''}
                          </button>
                          <div class="node-meta">
                            <span class="node-title">${escapeHtml(lesson.title)}</span>
                            ${done ? `<div class="node-stars">${'⭐'.repeat(done.stars || 3)}</div>` : ''}
                          </div>
                        </div>
                      </div>
                    `;
                  })
                  .join('')}

                <!-- Unit Treasure Chest -->
                <div class="path-row" style="--offset:0px">
                  <button
                    class="chest-node ${chestOpened ? 'opened' : canOpenChest ? 'ready' : 'locked'}"
                    data-chest-unit="${unit.id}"
                  >
                    <span class="chest-emoji">${chestOpened ? '🎊' : '🎁'}</span>
                    <span class="chest-label">
                      ${chestOpened ? 'Đã mở!' : canOpenChest ? 'Mở rương!' : 'Kho báu'}
                    </span>
                  </button>
                </div>
              </div>
            </section>
          `;
        }).join('')}

        ${
          hiddenCount > 0
            ? !showAllUnits
              ? `
                <div class="units-expand-card" id="units-expand-card">
                  <div class="units-expand-badge">✨ CHẶNG ${INITIAL_UNITS_COUNT + 1} – ${UNITS.length}</div>
                  <h3 class="units-expand-title">Còn thêm ${hiddenCount} chặng khám phá nữa!</h3>
                  <p class="units-expand-sub">Ngôi nhà • Xe cộ • Thời tiết • Đồ chơi • Rau củ • Vận động • Đại dương • Ước mơ</p>
                  <button type="button" class="btn-3d btn-blue btn-block" id="btn-toggle-more-units">
                    🔽 MỞ RỘNG THÊM ${hiddenCount} CHẶNG (9–${UNITS.length})
                  </button>
                </div>
              `
              : `
                <div class="units-collapse-wrap">
                  <button type="button" class="btn-collapse-units" id="btn-toggle-more-units">
                    🔼 Thu gọn bớt (chỉ hiện 8 chặng đầu)
                  </button>
                </div>
              `
            : ''
        }
      </div>
        `;
      })()}
    </div>
  `;

  document.getElementById('btn-toggle-more-units')?.addEventListener('click', () => {
    sound.playTap();
    const scrollEl = appRoot.querySelector('.learn-page');
    const prevScroll = scrollEl ? scrollEl.scrollTop : 0;
    showAllUnits = !showAllUnits;
    render();
    const nextScrollEl = appRoot.querySelector('.learn-page');
    if (nextScrollEl) {
      if (showAllUnits) {
        nextScrollEl.scrollTop = prevScroll;
      } else {
        const expandCard = document.getElementById('units-expand-card');
        if (expandCard) expandCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });

  bindLangSwitchers(appRoot);
  document.getElementById('btn-top-avatar')?.addEventListener('click', () => {
    sound.playTap();
    currentTab = 'profile';
    render();
  });

  appRoot.querySelectorAll('[data-game]').forEach(button => {
    button.onclick = () => openGame(button.dataset.game, lessonOverlay, state, getActiveWords(), sound, exitLesson);
  });

  document.getElementById('btn-daily-study').onclick = () => openDailyStudy(dailyStudy);

  appRoot.querySelectorAll('[data-mission]').forEach(button => {
    button.addEventListener('click', () => {
      if (refreshDay(state)) return render();
      const mission = button.dataset.mission;
      if (mission === 'lesson' && !reviewIds.length) {
        sound.playTap();
        startLesson(nextId);
        return;
      }
      if (mission === 'talk') {
        bottomNav.querySelector('[data-tab="talk"]').click();
        return;
      }
      const targets = { lesson: 'btn-smart-review', story: 'btn-open-story' };
      document.getElementById(targets[mission]).click();
    });
  });

  document.getElementById('btn-smart-review')?.addEventListener('click', () => {
    sound.playTap();
    startCustomLesson({
      smartReview: true,
      title: 'Ôn tập thông minh',
      wordIds: reviewIds,
      xp: reviewIds.length * 2,
    });
  });

  const openPet = () => {
    sound.playTap();
    openPetStudio({ state, saveState, sound, launchConfetti, overlay: lessonOverlay, onClose: render });
  };
  document.getElementById('btn-top-coins')?.addEventListener('click', openPet);
  document.getElementById('btn-open-pet')?.addEventListener('click', openPet);

  document.getElementById('btn-open-hunt')?.addEventListener('click', () => {
    sound.playTap();
    openScavengerHuntStudio({ state, saveState, sound, launchConfetti, overlay: lessonOverlay, onClose: render });
  });

  document.getElementById('btn-open-story')?.addEventListener('click', () => {
    sound.playTap();
    if (isJa()) return openStudio('stories');
    openBedtimeStoryStudio({
      state,
      saveState,
      sound,
      launchConfetti,
      overlay: lessonOverlay,
      onClose: render,
      onStartStoryPractice: (customLesson) => startCustomLesson(customLesson),
    });
  });

  document.getElementById('btn-open-phonics')?.addEventListener('click', () => {
    sound.playTap();
    if (isJa()) return openStudio('karaoke');
    openPhonicsStudio({ state, saveState, sound, overlay: lessonOverlay, onClose: render });
  });

  document.getElementById('dismiss-install')?.addEventListener('click', event => {
    bannerDismissed = true;
    event.currentTarget.closest('.install-card').remove();
  });
  document.getElementById('btn-home-install')?.addEventListener('click', triggerPwaInstall);

  document.getElementById('btn-home-ai-photo')?.addEventListener('click', () => {
    sound.playTap();
    currentTab = 'ai_photo';
    render();
  });

  document.getElementById('btn-kidi-hi')?.addEventListener('click', () => {
    sound.playMatch();
    sound.speak(isJa() ? 'こんにちは！いっしょにべんきょうしよう！' : isZh() ? '你好！我们一起学中文吧！' : 'Hello! Let us learn English together!');
  });

  appRoot.querySelectorAll('[data-kidi-cheer]').forEach((el) => {
    el.addEventListener('click', () => {
      sound.playCorrect();
      sound.speak(isJa() ? 'よくできました！' : isZh() ? '你真棒！我们出发吧！' : 'Good job! Let us go!');
    });
  });

  appRoot.querySelectorAll('[data-unit-guide]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      openUnitGuideModal(btn.dataset.unitGuide);
    });
  });

  appRoot.querySelectorAll('.lesson-node').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lessonId = btn.dataset.lessonId;
      const isLocked = btn.dataset.locked === 'true';
      if (isLocked) {
        sound.playWrong();
        openLockedLessonModal(lessonId);
      } else {
        sound.playTap();
        startLesson(lessonId);
      }
    });
  });

  appRoot.querySelectorAll('[data-chest-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      handleChestClick(btn.dataset.chestUnit);
    });
  });
}

// ============================================================
// 2b. Talk Practice Tab — Luyện nói Tiếng Anh chậm & rõ cùng Mình Study
// ============================================================
function getTalkSpeedRate() {
  const found = SPEAK_SPEEDS.find((s) => s.id === state.settings.talkSpeedId) || SPEAK_SPEEDS[1];
  return found.rate;
}

function speakTeacherLine(text, { ultraSlow = false, viPraise = '' } = {}) {
  if (!text) return;
  const rate = ultraSlow ? 0.54 : getTalkSpeedRate();
  if (viPraise && state.settings.viVoiceEnabled !== false && !ultraSlow) {
    sound.speakBilingual(viPraise, text, { enRate: rate });
  } else {
    sound.speak(text, { rate });
  }
}

function scheduleTeacherLine(text, delay) {
  const conversation = talkState.messages;
  setTimeout(() => {
    if (currentTab === 'talk' && conversation === talkState.messages && state.settings.talkAutoSpeak !== false) {
      speakTeacherLine(text);
    }
  }, delay);
}

function initTalkTopic(topicId, { autoSpeak = true } = {}) {
  const topics = isZh() ? TALK_TOPICS_ZH : TALK_TOPICS;
  const topic = topics.find((t) => t.id === topicId) || topics[0];
  const opening = topic.opening(state.kidName || 'Bé Yêu');
  talkState.repeatTarget = '';
  talkState.topicId = topic.id;
  talkState.turnIndex = 0;
  talkState.loading = false;
  talkState.recording = false;
  talkState.micHint = '';
  talkState.messages = [
    {
      role: 'kidi',
      ...opening,
    },
  ];
  if (autoSpeak && state.settings.talkAutoSpeak !== false) {
    scheduleTeacherLine(opening.replyEn, 220);
  }
  sound.prefetchEnglish(
    [opening.replyEn, ...(opening.suggestions || []).map((s) => s.en)],
    null,
    { allowCloud: true, lang: getLang() }
  );
}

function renderTalkTab() {
  if (isJa()) {
    cleanupJapaneseTalk?.();
    appRoot.innerHTML = `<header class="sub-header sub-header--row"><h1 class="sub-header-title">Tập nói</h1>
      ${renderLangSwitcherHtml('lang-switcher--mini')}</header><div class="page-scroll study-area ja-talk"></div>`;
    bindLangSwitchers();
    cleanupJapaneseTalk = japaneseStudio(appRoot.querySelector('.ja-talk'), state, sound, 'dialogue');
    return;
  }
  const topics = isZh() ? TALK_TOPICS_ZH : TALK_TOPICS;
  if (!talkState.messages.length) {
    initTalkTopic(talkState.topicId, { autoSpeak: true });
  }

  const avatar = getAvatar(state.avatarId);
  const voicePersona = getVoicePersona(state.settings.voicePersona);
  const latestKidi = [...talkState.messages].reverse().find((m) => m.role === 'kidi');
  const suggestions = latestKidi?.suggestions || [];
  const hasSpeechRec = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  const currentSpeedId = state.settings.talkSpeedId || 'kid_clear';

  appRoot.innerHTML = `
    <header class="talk-header">
      <div class="talk-header-top">
        <div class="talk-teacher-id">
          <div class="talk-live-orb kidi-live-avatar" id="btn-talk-kidi-tap" title="Chạm Mình Study để nghe lại">
            <span class="live-wave live-wave-1"></span>
            <span class="live-wave live-wave-2"></span>
            <img src="/assets/images/minh-curious.jpg" alt="Mình Study" class="talk-teacher-avatar" />
          </div>
          <h1 class="talk-title">${isZh() ? 'Tập nói Tiếng Trung' : 'Nói cùng Mình Study'}</h1>
        </div>
        <div class="talk-header-actions">
          ${renderLangSwitcherHtml('lang-switcher--mini')}
          <button
            type="button"
            class="voice-persona-pill"
            id="btn-talk-voice-picker"
            style="background:${voicePersona.bg}; color:${voicePersona.color}"
            title="Chọn giọng đọc"
            aria-label="Chọn giọng đọc"
          >
            <span>${voicePersona.emoji}</span>
            <span>${escapeHtml(voicePersona.shortName)} ▾</span>
          </button>
          <button class="talk-reset-btn" id="btn-talk-restart" title="Đổi câu hỏi mới">🎲</button>
        </div>
      </div>

      <!-- Compact Speed & Auto-Read Row -->
      <div class="talk-controls-row">
        <div class="speed-pills" role="group" aria-label="Tốc độ giọng đọc">
          ${SPEAK_SPEEDS.map(
            (sp) => `
            <button
              type="button"
              class="speed-pill ${currentSpeedId === sp.id ? 'active' : ''}"
              data-talk-speed="${sp.id}"
            >${sp.label}</button>
          `
          ).join('')}
        </div>
        <button
          type="button"
          class="auto-speak-pill ${state.settings.talkAutoSpeak !== false ? 'on' : ''}"
          id="btn-toggle-autospeak"
          title="Tự động đọc"
        >
          ${state.settings.talkAutoSpeak !== false ? '🔊' : '🔇'}
        </button>
      </div>

      <!-- Beginner Topics Strip -->
      <div class="talk-topics-strip">
        ${topics.map(
          (tp) => `
          <button
            type="button"
            class="talk-topic-chip ${talkState.topicId === tp.id ? 'active' : ''}"
            data-talk-topic="${tp.id}"
            style="--tp-color:${tp.color}; --tp-bg:${tp.bg}"
          >
            <span>${tp.emoji}</span>
            <span>${escapeHtml(tp.title)}</span>
          </button>
        `
        ).join('')}
      </div>
    </header>

    <!-- Chat Conversation Stream -->
    <div class="talk-chat-scroll" id="talk-chat-scroll">
      ${talkState.messages
        .map((msg) => {
          if (msg.role === 'kid') {
            return `
              <div class="chat-row chat-row--kid">
                <div class="kid-bubble" data-speak-kid="${escapeHtml(msg.text)}">
                  <div class="kid-bubble-en">${escapeHtml(msg.text)}${isZh() ? renderLessonPinyin(getLessonTokenPinyin(msg.text)) : ''}</div>
                </div>
                <div class="chat-avatar chat-avatar--kid" style="background:${avatar.bg}">${renderAvatarContent(avatar)}</div>
              </div>
            `;
          }
          return `
            <div class="chat-row chat-row--kidi">
              <img src="/assets/images/minh-curious.jpg" alt="Mình Study" class="chat-avatar chat-avatar--kidi" />
              <div class="kidi-bubble">
                <div class="kidi-en">${escapeHtml(msg.replyEn)}</div>
                ${isZh() && (msg.phonetic || msg.replyEn) ? `<div class="kidi-pinyin">${renderTonePinyinHtml(msg.phonetic || getLessonTokenPinyin(msg.replyEn))}</div>` : ''}
                <div class="kidi-vi kidi-vi--clickable" data-kidi-vi="${escapeHtml(msg.replyVi)}" title="Nghe Tiếng Việt">${escapeHtml(msg.replyVi)} <span class="inline-svg-ico">${SVG_ICONS.speaker}</span></div>
                ${msg.teachTipVi ? `<p class="teacher-tip">💡 ${escapeHtml(msg.teachTipVi)}</p>` : ''}
                <div class="kidi-audio-actions">
                  <button type="button" class="kidi-audio-btn" data-kidi-speak="${escapeHtml(msg.replyEn)}">
                    ${SVG_ICONS.speaker}<span>Nghe</span>
                  </button>
                  <button type="button" class="kidi-audio-btn kidi-audio-btn--turtle" data-kidi-turtle="${escapeHtml(msg.replyEn)}">
                    ${SVG_ICONS.slow}<span>Chậm</span>
                  </button>
                </div>
              </div>
            </div>
          `;
        })
        .join('')}

      ${
        talkState.loading
          ? `
        <div class="chat-row chat-row--kidi">
          <img src="/assets/images/minh-curious.jpg" alt="Mình Study" class="chat-avatar chat-avatar--kidi" />
          <div class="kidi-bubble kidi-typing">Mình Study đang trả lời... ✨</div>
        </div>
      `
          : ''
      }
      ${
        suggestions.length > 0 && !talkState.loading
          ? `
        <div class="talk-sug-list">
          ${suggestions
            .map(
              (sg, idx) => `
            <div class="talk-sug-item">
              <button type="button" class="talk-sug-listen" data-sug-listen="${escapeHtml(sg.en)}" title="Nghe mẫu">${SVG_ICONS.speaker}</button>
              <button type="button" class="talk-sug-send" data-sug-idx="${idx}">
                <span class="sug-emoji">${sg.emoji || '💬'}</span>
                <span class="sug-texts">
                  <strong>${escapeHtml(sg.en)}</strong>
                  ${(sg.pinyin || isZh()) ? `<span class="sug-pinyin">${renderTonePinyinHtml(sg.pinyin || getLessonTokenPinyin(sg.en))}</span>` : ''}
                  <small>${escapeHtml(sg.vi)}</small>
                </span>
              </button>
            </div>
          `
            )
            .join('')}
        </div>
      `
          : ''
      }

      ${hasSpeechRec && !isZh() && suggestions.length && !talkState.loading ? `
        <button type="button" class="repeat-line" id="repeat-line">
          ${talkState.repeatTarget ? 'Dừng luyện nhắc lại' : '🎧 Luyện nhắc lại câu mẫu đầu tiên'}
        </button>` : ''}
    </div>

    <div class="talk-dock">
      <div class="talk-mic-hint ${talkState.micHint ? '' : 'hidden'}" id="talk-mic-hint">${escapeHtml(talkState.micHint)}</div>

      <button
        type="button"
        id="btn-talk-mic"
        class="talk-mic-button btn-hold-mic ${talkState.recording ? 'is-holding' : ''}"
        aria-label="Giữ để nói ${isZh() ? 'tiếng Trung' : 'tiếng Anh'}"
        ${talkState.loading ? 'disabled' : ''}
      >
        <span class="hold-mic-ico" aria-hidden="true">${SVG_ICONS.mic}</span>
        <span id="talk-mic-caption">${talkState.recording ? 'Đang nghe · Thả để gửi' : 'Giữ để nói'}</span>
      </button>
    </div>
  `;

  bindLangSwitchers(appRoot);
  const scroller = appRoot.querySelector('.talk-chat-scroll');
  const latestMessage = [...scroller.querySelectorAll('.chat-row')].at(-1);
  if (latestMessage) {
    scroller.scrollTop = latestMessage.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 12;
  }
  const strip = appRoot.querySelector('.talk-topics-strip');
  const activeTopic = strip.querySelector('.active');
  if (activeTopic) {
    const stripBounds = strip.getBoundingClientRect();
    const activeBounds = activeTopic.getBoundingClientRect();
    strip.scrollLeft = Math.max(0, activeBounds.right - stripBounds.right);
  }

  // Bind Speed Presets
  appRoot.querySelectorAll('[data-talk-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.settings.talkSpeedId = btn.dataset.talkSpeed;
      saveState(state);
      sound.playTap();
      renderTalkTab();
      if (latestKidi?.replyEn) {
        speakTeacherLine(latestKidi.replyEn);
      }
    });
  });

  document.getElementById('btn-toggle-autospeak')?.addEventListener('click', () => {
    state.settings.talkAutoSpeak = state.settings.talkAutoSpeak === false;
    saveState(state);
    sound.playTap();
    renderTalkTab();
  });

  document.getElementById('btn-talk-kidi-tap')?.addEventListener('click', () => {
    if (latestKidi?.replyEn) speakTeacherLine(latestKidi.replyEn);
  });

  document.getElementById('btn-talk-voice-picker')?.addEventListener('click', () => {
    sound.playTap();
    openVoicePickerModal();
  });

  document.getElementById('btn-talk-restart')?.addEventListener('click', () => {
    sound.playTap();
    stopTalkMic();
    initTalkTopic(talkState.topicId, { autoSpeak: true });
    renderTalkTab();
  });

  appRoot.querySelectorAll('[data-talk-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      stopTalkMic();
      initTalkTopic(btn.dataset.talkTopic, { autoSpeak: true });
      renderTalkTab();
    });
  });

  appRoot.querySelectorAll('[data-kidi-speak]').forEach((btn) => {
    btn.addEventListener('click', () => {
      speakTeacherLine(btn.dataset.kidiSpeak);
    });
  });

  appRoot.querySelectorAll('[data-kidi-turtle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      speakTeacherLine(btn.dataset.kidiTurtle, { ultraSlow: true });
    });
  });

  appRoot.querySelectorAll('[data-kidi-vi]').forEach((el) => {
    el.addEventListener('click', () => {
      sound.speakVi(el.dataset.kidiVi);
    });
  });

  appRoot.querySelectorAll('[data-speak-kid]').forEach((el) => {
    el.addEventListener('click', () => {
      speakTeacherLine(el.dataset.speakKid);
    });
  });

  appRoot.querySelectorAll('[data-sug-listen]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      speakTeacherLine(btn.dataset.sugListen);
    });
  });

  appRoot.querySelectorAll('[data-sug-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sg = suggestions[Number(btn.dataset.sugIdx)];
      if (!sg) return;
      submitKidSpeech(sg.en);
    });
  });

  document.getElementById('repeat-line')?.addEventListener('click', () => {
    stopTalkMic();
    sound.stopSpeech();
    talkState.repeatTarget = talkState.repeatTarget ? '' : suggestions[0].en;
    talkState.micHint = talkState.repeatTarget ? 'Giữ micro và đọc: ' + talkState.repeatTarget : '';
    renderTalkTab();
    if (talkState.repeatTarget) speakTeacherLine(talkState.repeatTarget, { ultraSlow: true });
  });

  const talkMicBtn = document.getElementById('btn-talk-mic');
  if (talkMicBtn) {
    talkMicBtn.addEventListener('contextmenu', (e) => e.preventDefault());
    talkMicBtn.addEventListener('pointerdown', (e) => {
      if (e.button && e.button !== 0) return;
      e.preventDefault();
      try {
        talkMicBtn.setPointerCapture(e.pointerId);
      } catch {}
      startHoldTalkMic();
    });
    const onRelease = (e) => {
      if (!talkState.isHolding) return;
      e.preventDefault();
      releaseHoldTalkMic();
    };
    talkMicBtn.addEventListener('pointerup', onRelease);
    talkMicBtn.addEventListener('pointercancel', onRelease);
    talkMicBtn.addEventListener('lostpointercapture', onRelease);
  }
}

function updateTalkMicVisual(isHolding, hintText = null) {
  const btn = document.getElementById('btn-talk-mic');
  if (btn) {
    btn.classList.toggle('is-holding', isHolding);
  }
  const caption = document.getElementById('talk-mic-caption');
  if (caption) {
    caption.textContent = isHolding ? 'Đang nghe · Thả để gửi' : 'Giữ để nói';
  }
  if (hintText !== null) {
    talkState.micHint = hintText;
    const hintEl = document.getElementById('talk-mic-hint');
    if (hintEl) {
      hintEl.textContent = hintText;
      hintEl.classList.toggle('hidden', !hintText);
    }
  }
}

function stopTalkMic() {
  talkState.isHolding = false;
  talkState.recording = false;
  if (talkState.activeRec) {
    const rec = talkState.activeRec;
    talkState.activeRec = null;
    try {
      rec.onend = null;
      rec.onerror = null;
      rec.onresult = null;
      rec.abort();
    } catch {}
  }
  updateTalkMicVisual(false);
}

function startHoldTalkMic() {
  if (talkState.loading || talkState.isHolding) return;

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    updateTalkMicVisual(false, '✨ Trình duyệt này chưa hỗ trợ Micro — bé hãy chạm vào câu gợi ý bên trên để tập nói nha!');
    return;
  }

  sound.stopSpeech();
  talkState.isHolding = true;
  talkState.recording = true;
  const holdStartedAt = Date.now();
  let accumulatedFinal = '';
  let latestInterim = '';
  let hasFatalError = false;

  updateTalkMicVisual(true, isZh() ? '🎙️ Bé giữ nút và nói tiếng Trung nhé!' : '🎙️ Bé giữ nút và nói tiếng Anh nhé!');

  const launchRec = () => {
    if (!talkState.isHolding) return;
    try {
      const rec = new SpeechRec();
      rec.lang = isZh() ? 'zh-CN' : 'en-US';
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      talkState.activeRec = rec;

      rec.onresult = (event) => {
        let sessionFinal = '';
        let sessionInterim = '';
        for (let i = 0; i < event.results.length; i++) {
          const chunk = event.results[i][0].transcript;
          if (event.results[i].isFinal) sessionFinal += ` ${chunk}`;
          else sessionInterim += ` ${chunk}`;
        }
        latestInterim = `${sessionFinal} ${sessionInterim}`.trim();
        const combined = `${accumulatedFinal} ${latestInterim}`.trim();
        if (combined) {
          updateTalkMicVisual(talkState.isHolding, `🎙️ Nghe thấy: "${combined}"`);
        }
      };

      rec.onerror = (event) => {
        const errCode = event?.error || '';
        // Ignore harmless no-speech/aborted while user is still holding
        if ((errCode === 'no-speech' || errCode === 'aborted') && talkState.isHolding) {
          return;
        }
        hasFatalError = true;
        talkState.isHolding = false;
        talkState.recording = false;
        talkState.activeRec = null;
        updateTalkMicVisual(
          false,
          errCode === 'not-allowed' || errCode === 'service-not-allowed'
            ? '✨ Bé hãy cho phép quyền Micro trên trình duyệt, hoặc chạm câu gợi ý nhé!'
            : '✨ Không mở được Micro trên thiết bị này — bé chạm vào câu gợi ý bên trên để tập nói nha!'
        );
      };

      rec.onend = () => {
        if (talkState.activeRec === rec) talkState.activeRec = null;
        if (hasFatalError) return;

        // Flush this recognition segment's captured speech
        if (latestInterim) {
          accumulatedFinal = `${accumulatedFinal} ${latestInterim}`.trim();
          latestInterim = '';
        }

        // Only stop recording when user unholds! If still holding, seamlessly keep listening
        if (talkState.isHolding) {
          setTimeout(() => {
            if (talkState.isHolding) launchRec();
          }, 60);
          return;
        }

        talkState.recording = false;
        const said = accumulatedFinal.trim();
        const heldMs = Date.now() - holdStartedAt;
        if (said) {
          if (talkState.repeatTarget) {
            const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, '');
            const matches = normalize(said) === normalize(talkState.repeatTarget);
            if (matches) sound.playCorrect();
            updateTalkMicVisual(false, matches
              ? '🌟 Bé nói đúng câu mẫu rồi!'
              : `Nghe được “${said}”. Bé thử lại: ${talkState.repeatTarget}`);
            return;
          }
          updateTalkMicVisual(false, '');
          submitKidSpeech(said);
        } else if (heldMs < 350) {
          updateTalkMicVisual(false, '🎙️ Bé hãy GIỮ CHẶT nút trong lúc nói, nói xong rồi mới thả tay nha!');
        } else {
          updateTalkMicVisual(false, '✨ Mình Study chưa nghe rõ tiếng bé — bé giữ nút và nói gần hơn nhé!');
        }
      };

      sound.setSession('auto');
      rec.start();
    } catch {
      hasFatalError = true;
      talkState.isHolding = false;
      talkState.recording = false;
      talkState.activeRec = null;
      updateTalkMicVisual(false, '✨ Bé hãy chạm câu gợi ý để trò chuyện cùng Mình Study nhé!');
    }
  };

  launchRec();
}

function releaseHoldTalkMic() {
  if (!talkState.isHolding) return;
  talkState.isHolding = false;
  updateTalkMicVisual(false);
  if (talkState.activeRec) {
    try {
      talkState.activeRec.stop();
    } catch {}
  } else {
    talkState.recording = false;
  }
}

async function submitKidSpeech(userText) {
  if (talkState.loading || !userText.trim()) return;
  stopTalkMic();
  sound.playCorrect();

  talkState.repeatTarget = '';
  const conversation = talkState.messages;
  const cleanText = userText.trim();
  talkState.messages.push({ role: 'kid', text: cleanText });
  talkState.loading = true;
  talkState.micHint = '';
  renderTalkTab();

  // Award XP & track speaking progress
  awardXp(state, 5, 'talk');
  state.talkTurnsCount = (state.talkTurnsCount || 0) + 1;

  let unlockedTalkSticker = false;
  if (state.talkTurnsCount >= 3 && !state.unlockedStickers.includes('st_talk_buddy')) {
    state.unlockedStickers.push('st_talk_buddy');
    unlockedTalkSticker = true;
  }
  saveState(state);

  try {
    const history = talkState.messages.map((m) => ({
      role: m.role,
      text: m.role === 'kid' ? m.text : m.replyEn,
    }));

    const data = await sendTalkTurn({
      topicId: talkState.topicId,
      userText: cleanText,
      turnIndex: talkState.turnIndex,
      history,
      kidName: state.kidName,
      lang: getLang(),
      apiKey: state.settings.geminiApiKey || '',
    });

    if (conversation !== talkState.messages) return;
    talkState.turnIndex += 1;
    talkState.loading = false;
    talkState.messages.push({
      role: 'kidi',
      ...data.reply,
    });

    if (currentTab !== 'talk') return;
    renderTalkTab();

    if (unlockedTalkSticker) {
      sound.playCelebration();
      launchConfetti(2200);
    }

    if (state.settings.talkAutoSpeak !== false && data.reply?.replyEn) {
      scheduleTeacherLine(data.reply.replyEn, 120);
    }
    // Prefetch suggestion replies in background so tapping speaker is 0ms instant!
    if (Array.isArray(data.reply?.suggestions)) {
      sound.prefetchEnglish(
        data.reply.suggestions.map((s) => s.en),
        null,
        { allowCloud: true }
      );
    }
  } catch (err) {
    if (conversation !== talkState.messages) return;
    talkState.loading = false;
    talkState.micHint = `⚠️ ${err.message}`;
    if (currentTab === 'talk') renderTalkTab();
  }
}

// ============================================================
// 3. AI Photo-to-Lesson Studio Tab (📸 AI Ảnh)
// ============================================================
function renderAiPhotoTab() {
  const hasRealAi = Boolean(serverHasGeminiKey || state.settings.geminiApiKey);
  const savedLessons = state.aiLessons || [];

  appRoot.innerHTML = `
    <header class="sub-header sub-header--ai sub-header--row">
      <h1 class="sub-header-title">📸 Học từ ảnh AI${isJa() ? ' · Tiếng Anh' : ''}</h1>
      <button class="ai-key-mini-btn" id="btn-open-gemini-key">
        ${hasRealAi ? '🟢 Gemini' : '🔑 Gắn Key'}
      </button>
    </header>

    <div class="page-scroll ai-photo-page">
      <button type="button" class="hunt-promo-banner" id="btn-ai-tab-hunt">
        <span class="hunt-promo-ico">🎯</span>
        <div class="hunt-promo-info">
          <strong>Đi Săn Đồ Vật Quanh Nhà (Camera AI)</strong>
          <small>Chụp tìm đồ vật thật quanh nhà để nhận +25 XP & +15 🪙</small>
        </div>
        <span class="hunt-promo-arrow">▶</span>
      </button>

      <div class="ai-studio-card polaroid-studio">
        <input type="file" id="ai-photo-file-input" accept="image/*" class="hidden" />

        ${
          aiDraft.photoDataUrl
            ? `
          <div class="polaroid-frame">
            <img src="${aiDraft.photoDataUrl}" alt="Ảnh bé chọn" class="ai-photo-preview-img" />
            <div class="ai-photo-preview-bar">
              <span>✨ Ảnh của bé</span>
              <button type="button" class="ai-change-photo-btn" id="btn-pick-photo">📷 Đổi</button>
            </div>
          </div>
        `
            : `
          <button type="button" class="ai-dropzone polaroid-dropzone" id="btn-pick-photo">
            <span class="polaroid-lens">📷</span>
            <strong>Chụp hoặc chọn ảnh</strong>
          </button>
        `
        }

        <div class="ai-samples-wrap">
          <div class="ai-samples-row">
            ${SAMPLE_PHOTOS.map(
              (sp) => `
              <button
                type="button"
                class="ai-sample-btn ${aiDraft.sampleKey === sp.key ? 'selected' : ''}"
                data-sample-key="${sp.key}"
              >
                <img src="${sp.src}" alt="${escapeHtml(sp.label)}" />
                <span>${sp.emoji} ${escapeHtml(sp.label)}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <!-- Compact 3-Column Difficulty Picker -->
        <div class="ai-level-row">
          ${AI_LEVELS.map(
            (lv) => `
            <button
              type="button"
              class="ai-level-pill-card ${aiDraft.level === lv.id ? 'selected' : ''}"
              data-ai-level="${lv.id}"
              style="--lv-color:${lv.color}; --lv-bg:${lv.bg}"
            >
              <span class="ai-lv-icon">${lv.icon}</span>
              <strong>${escapeHtml(lv.label)}</strong>
              <small>${escapeHtml(lv.age)}</small>
            </button>
          `
          ).join('')}
        </div>

        <input
          type="text"
          id="ai-hint-input"
          class="kid-input"
          style="margin-top:12px"
          maxlength="80"
          placeholder="Gợi ý ngắn (VD: Gia đình, cún con...)"
          value="${escapeHtml(aiDraft.hint)}"
        />

        ${aiDraft.error ? `<div class="ai-error-box">⚠️ ${escapeHtml(aiDraft.error)}</div>` : ''}

        <div style="margin-top:12px">
          ${
            aiDraft.loading
              ? `
            <div class="ai-loading-box">
              <img src="/assets/images/minh-think.jpg" alt="Mình Study" class="ai-loading-mascot bounce-slow" />
              <strong>Mình Study AI đang tạo bài... ✨</strong>
            </div>
          `
              : `
            <button
              type="button"
              id="btn-analyze-photo"
              class="btn-3d btn-purple btn-lg btn-block"
              ${!aiDraft.photoDataUrl ? 'disabled' : ''}
            >
              ✨ TẠO BÀI HỌC
            </button>
          `
          }
        </div>
      </div>

      ${aiDraft.lastResult ? renderGeneratedLessonResultCard(aiDraft.lastResult) : ''}

      ${
        savedLessons.length > 0
          ? `
        <div class="ai-library-section">
          <h2 class="section-heading">📚 Đã tạo (${savedLessons.length})</h2>
          <div class="ai-saved-list">
            ${savedLessons
              .map((ls) => {
                const done = state.completedLessons[ls.id];
                const lvMeta = AI_LEVELS.find((l) => l.id === ls.level) || AI_LEVELS[0];
                return `
                <div class="ai-saved-card">
                  <img src="${ls.photoUrl || '/assets/images/unit-family.jpg'}" alt="${escapeHtml(ls.title)}" class="ai-saved-thumb" />
                  <div class="ai-saved-info">
                    <div class="ai-saved-badges">
                      <span class="ai-lv-pill" style="background:${lvMeta.bg}; color:${lvMeta.color}">${lvMeta.icon} ${escapeHtml(lvMeta.label)}</span>
                      ${done ? `<span class="ai-saved-stars">${'⭐'.repeat(done.stars || 3)}</span>` : ''}
                    </div>
                    <strong>${escapeHtml(ls.title)}</strong>
                  </div>
                  <div class="ai-saved-actions">
                    <button class="ai-play-mini" data-play-ai="${ls.id}" title="Học">▶</button>
                    <button class="ai-del-mini" data-del-ai="${ls.id}" title="Xóa">🗑️</button>
                  </div>
                </div>
              `;
              })
              .join('')}
          </div>
        </div>
      `
          : ''
      }
    </div>
  `;

  // Bind AI Studio events
  document.getElementById('btn-ai-tab-hunt')?.addEventListener('click', () => {
    sound.playTap();
    openScavengerHuntStudio({ state, saveState, sound, launchConfetti, overlay: lessonOverlay, onClose: render });
  });

  document.getElementById('btn-open-gemini-key')?.addEventListener('click', () => {
    sound.playTap();
    openGeminiKeyModal();
  });

  const fileInput = document.getElementById('ai-photo-file-input');
  document.getElementById('btn-pick-photo')?.addEventListener('click', () => {
    sound.playTap();
    fileInput?.click();
  });

  fileInput?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    aiDraft.error = '';
    const selection = ++photoSelection;
    try {
      const compressed = await compressImageFile(file);
      if (selection !== photoSelection) return;
      aiDraft = { ...aiDraft, loading: false };
      aiDraft.photoDataUrl = compressed.dataUrl;
      aiDraft.thumbUrl = compressed.thumbUrl;
      aiDraft.base64 = compressed.base64;
      aiDraft.mimeType = compressed.mimeType;
      aiDraft.fileName = compressed.fileName;
      aiDraft.sampleKey = '';
      aiDraft.lastResult = null;
      sound.playMatch();
      if (currentTab === 'ai_photo') renderAiPhotoTab();
    } catch (err) {
      if (selection !== photoSelection) return;
      aiDraft.error = err.message || 'Không thể đọc ảnh đã chọn.';
      if (currentTab === 'ai_photo') renderAiPhotoTab();
    }
  });

  appRoot.querySelectorAll('[data-sample-key]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const sample = SAMPLE_PHOTOS.find((s) => s.key === btn.dataset.sampleKey);
      if (!sample) return;
      sound.playTap();
      aiDraft.error = '';
      const selection = ++photoSelection;
      try {
        const loaded = await loadSamplePhotoAsBase64(sample);
        if (selection !== photoSelection) return;
        aiDraft = { ...aiDraft, loading: false };
        aiDraft.photoDataUrl = loaded.dataUrl;
        aiDraft.thumbUrl = loaded.thumbUrl;
        aiDraft.base64 = loaded.base64;
        aiDraft.mimeType = loaded.mimeType;
        aiDraft.fileName = loaded.fileName;
        aiDraft.sampleKey = sample.key;
        aiDraft.hint = sample.hint;
        aiDraft.lastResult = null;
        if (currentTab === 'ai_photo') renderAiPhotoTab();
      } catch (err) {
        if (selection !== photoSelection) return;
        aiDraft.error = 'Không tải được ảnh mẫu.';
        if (currentTab === 'ai_photo') renderAiPhotoTab();
      }
    });
  });

  appRoot.querySelectorAll('[data-ai-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      aiDraft.level = btn.dataset.aiLevel;
      renderAiPhotoTab();
    });
  });

  document.getElementById('ai-hint-input')?.addEventListener('input', (e) => {
    aiDraft.hint = e.target.value;
  });

  document.getElementById('btn-analyze-photo')?.addEventListener('click', handleAnalyzePhotoClick);

  // Result card buttons
  document.getElementById('btn-start-generated-ai')?.addEventListener('click', () => {
    if (!aiDraft.lastResult?.lesson) return;
    sound.playTap();
    startCustomLesson(aiDraft.lastResult.lesson);
  });

  appRoot.querySelectorAll('[data-preview-speak]').forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.add('pulse-pop');
      setTimeout(() => chip.classList.remove('pulse-pop'), 260);
      sound.speak(chip.dataset.previewSpeak);
    });
  });

  // Saved lessons list buttons
  appRoot.querySelectorAll('[data-play-ai]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = (state.aiLessons || []).find((l) => l.id === btn.dataset.playAi);
      if (found) {
        sound.playTap();
        startCustomLesson(found);
      }
    });
  });

  appRoot.querySelectorAll('[data-del-ai]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      const id = btn.dataset.delAi;
      state.aiLessons = (state.aiLessons || []).filter((l) => l.id !== id);
      if (aiDraft.lastResult?.lesson?.id === id) aiDraft.lastResult = null;
      saveState(state);
      renderAiPhotoTab();
    });
  });
}

function renderGeneratedLessonResultCard(result) {
  const { lesson } = result;
  const lvMeta = AI_LEVELS.find((l) => l.id === lesson.level) || AI_LEVELS[0];
  const words = lesson.wordIds.map((id) => lesson.customWords[id]).filter(Boolean);

  return `
    <div class="ai-result-card" id="ai-result-card">
      <div class="ai-result-top">
        <h3 class="ai-result-title" style="margin:0">${lesson.icon} ${escapeHtml(lesson.title)}</h3>
        <span class="ai-lv-pill" style="background:${lvMeta.bg}; color:${lvMeta.color}">
          ${lvMeta.icon} ${escapeHtml(lvMeta.label)}
        </span>
      </div>

      <div class="ai-result-word-chips" style="margin-top:10px">
        ${words
          .map(
            (w) => `
          <button type="button" class="ai-word-chip" data-preview-speak="${escapeHtml(w.en)}" style="background:${w.bg}">
            <span>${w.emoji}</span>
            <strong>${escapeHtml(w.en)}</strong>
            <small>${escapeHtml(w.vi)}</small>
          </button>
        `
          )
          .join('')}
      </div>

      <button type="button" id="btn-start-generated-ai" class="btn-3d btn-green btn-lg btn-block" style="margin-top:12px">
        🚀 HỌC NGAY
      </button>
    </div>
  `;
}

async function handleAnalyzePhotoClick() {
  if (!aiDraft.photoDataUrl || aiDraft.loading) return;
  sound.playTap();
  aiDraft.loading = true;
  aiDraft.error = '';
  if (currentTab === 'ai_photo') renderAiPhotoTab();

  const draft = aiDraft;
  try {
    const result = await requestAiPhotoLesson({
      imageBase64: aiDraft.base64,
      mimeType: aiDraft.mimeType,
      level: aiDraft.level,
      hint: aiDraft.hint,
      fileName: aiDraft.fileName,
      sampleKey: aiDraft.sampleKey,
      kidName: state.kidName,
      apiKey: state.settings.geminiApiKey || '',
    });

    if (draft !== aiDraft) return;
    // Attach lightweight photo preview to saved lesson
    result.lesson.photoUrl = aiDraft.thumbUrl || aiDraft.photoDataUrl;

    // Save to history (keep newest 12 lessons)
    state.aiLessons = [result.lesson, ...(state.aiLessons || [])].slice(0, 12);
    saveState(state);

    aiDraft.lastResult = result;
    aiDraft.loading = false;
    if (currentTab !== 'ai_photo') return;
    sound.playCelebration();
    renderAiPhotoTab();

    // Smoothly scroll result card into view
    setTimeout(() => {
      document.getElementById('ai-result-card')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
  } catch (err) {
    if (draft !== aiDraft) return;
    aiDraft.loading = false;
    aiDraft.error = err.message || 'Có lỗi xảy ra khi phân tích ảnh.';
    if (currentTab !== 'ai_photo') return;
    sound.playWrong();
    renderAiPhotoTab();
  }
}

function openGeminiKeyModal() {
  modalOverlay.classList.remove('hidden');
  modalOverlay.innerHTML = `
    <div class="modal-sheet">
      <div class="modal-emoji">🔑</div>
      <h3 class="modal-title">Kết nối Gemini Vision AI thật</h3>
      <p class="modal-body" style="text-align:left">
        Khi gắn <strong>Gemini API Key</strong> (miễn phí tại <em>aistudio.google.com</em>), Mình Study sẽ dùng AI thị giác thật để nhìn chính xác từng người, đồ vật, màu sắc trong ảnh chụp của bé và tự soạn bài học Tiếng Anh!
      </p>
      <label class="field-label" for="gemini-key-input">Dán Gemini API Key của bạn (lưu riêng trên máy này):</label>
      <input
        id="gemini-key-input"
        class="kid-input"
        type="password"
        placeholder="AIzaSy..."
        value="${escapeHtml(state.settings.geminiApiKey || '')}"
      />
      <p class="pwa-note" style="margin:10px 0 14px">
        💡 Hoặc đặt <code>GEMINI_API_KEY=...</code> trong biến môi trường Vercel / file <code>.env</code> của Mình Study.
      </p>
      <div class="modal-actions">
        <button class="btn-3d btn-green btn-block" id="btn-save-gemini-key">LƯU API KEY ✓</button>
        ${
          state.settings.geminiApiKey
            ? `<button class="btn-3d btn-coral btn-block" id="btn-clear-gemini-key">XÓA KEY (DÙNG CHẾ ĐỘ MẪU)</button>`
            : ''
        }
        <button class="btn-3d btn-ghost btn-block" id="btn-close-gemini-key">ĐÓNG</button>
      </div>
    </div>
  `;

  document.getElementById('btn-save-gemini-key').addEventListener('click', () => {
    const val = document.getElementById('gemini-key-input').value.trim();
    state.settings.geminiApiKey = val;
    sound.setConfig(state.settings);
    saveState(state);
    sound.playCorrect();
    closeModal();
    render();
  });

  document.getElementById('btn-clear-gemini-key')?.addEventListener('click', () => {
    state.settings.geminiApiKey = '';
    sound.setConfig(state.settings);
    saveState(state);
    sound.playTap();
    closeModal();
    render();
  });

  document.getElementById('btn-close-gemini-key').addEventListener('click', closeModal);
}

// ============================================================
// Chests, Locked Lesson & Guidebook Modals
// ============================================================
function handleChestClick(unitId) {
  const unit = getActiveUnits().find((u) => u.id === unitId);
  if (!unit) return;
  const { openedChests } = getActiveProgress();
  if (openedChests.includes(unitId)) {
    sound.playTap();
    showSimpleModal({
      emoji: '🎊',
      title: 'Bé đã mở rương này rồi!',
      body: `Bé đã nhận kho báu của <strong>${escapeHtml(unit.shortTitle)}</strong>. Hãy xem bộ sưu tập sticker trong mục <strong>Thưởng</strong> nhé!`,
      buttonText: 'XEM STICKER 🏆',
      onAction: () => {
        closeModal();
        currentTab = 'rewards';
        render();
      },
    });
    return;
  }

  const unitDone = isUnitCompleted(unit);
  if (!unitDone && !state.settings.unlockAllMode) {
    sound.playWrong();
    showSimpleModal({
      emoji: '🎁',
      title: 'Rương Kho Báu bí mật!',
      body: `Bé hãy hoàn thành tất cả bài học trong <strong>${escapeHtml(unit.shortTitle)}</strong> để mở rương nhận <strong>+30 XP</strong> và <strong>Sticker đặc biệt</strong> nhé!`,
      buttonText: 'BÉ HIỂU RỒI 💪',
    });
    return;
  }

  openedChests.push(unitId);
  awardXp(state, 30);
  const sticker = STICKERS.find((s) => s.id === unit.chestStickerId);
  if (sticker && !state.unlockedStickers.includes(sticker.id)) {
    state.unlockedStickers.push(sticker.id);
  }
  saveState(state);
  sound.playChest();
  launchConfetti(2600);
  if (sticker) sound.speak(sticker.en);

  showSimpleModal({
    emoji: sticker ? sticker.emoji : '🎁',
    title: 'Mở rương thành công! 🎉',
    body: `
      <div class="chest-reward-box">
        <div class="reward-pill">+30 XP ⭐</div>
        ${
          sticker
            ? `<p style="margin-top:10px">Bé nhận được Sticker mới: <strong>${escapeHtml(sticker.name)}</strong> (${escapeHtml(sticker.en)})!</p>`
            : ''
        }
      </div>
    `,
    buttonText: 'TUYỆT VỜI! 🌟',
    onAction: () => {
      closeModal();
      render();
    },
  });
}

function openLockedLessonModal(lessonId) {
  const lesson = getLessonByIdForLang(lessonId, getLang());
  if (!lesson) return;
  modalOverlay.classList.remove('hidden');
  modalOverlay.innerHTML = `
    <div class="modal-sheet">
      <div class="modal-emoji">🔒</div>
      <h3 class="modal-title">${escapeHtml(lesson.title)}</h3>
      <p class="modal-body">
        Bài học này sẽ mở khóa khi bé hoàn thành các bài trước đó!
        <br/><br/>
        Nếu ba mẹ muốn xem thử ngay bài học này, hãy nhấn nút bên dưới nhé:
      </p>
      <div class="modal-actions">
        <button class="btn-3d btn-green btn-block" id="modal-try-now">🔓 MỞ HỌC THỬ NGAY</button>
        <button class="btn-3d btn-ghost btn-block" id="modal-close-btn">ĐÓNG LẠI</button>
      </div>
    </div>
  `;
  document.getElementById('modal-try-now').addEventListener('click', () => {
    closeModal();
    startLesson(lessonId);
  });
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
}

function openUnitGuideModal(unitId) {
  const unit = getActiveUnits().find((u) => u.id === unitId);
  if (!unit) return;
  const words = getUnitWordsForLang(unit, getLang());
  modalOverlay.classList.remove('hidden');
  modalOverlay.innerHTML = `
    <div class="modal-sheet modal-sheet--tall">
      <div class="modal-sheet-header" style="background:${unit.colorSoft}">
        <div>
          <span class="guide-badge" style="background:${unit.color}">Sổ tay từ vựng ${isJa() ? 'Tiếng Nhật' : isZh() ? 'Tiếng Trung' : 'Tiếng Anh'}</span>
          <h3 class="modal-title" style="text-align:left; margin:6px 0 2px">${escapeHtml(unit.shortTitle)}</h3>
          <p class="guide-sub">Chạm vào từ bất kỳ để nghe phát âm ${isJa() ? 'Tiếng Nhật' : isZh() ? 'Tiếng Trung' : 'Tiếng Anh'} chuẩn nhé! 🔊</p>
        </div>
        <button class="icon-close-btn" id="guide-close">✕</button>
      </div>
      <div class="guide-word-list">
        ${words
          .map(
            (w) => `
          <div class="guide-word-row" data-speak-word="${escapeHtml(w.en)}">
            ${renderWordVisual(w, 'sm')}
            <div class="guide-word-info">
              <div class="guide-word-en">${escapeHtml(w.en)} ${w.ipa ? `<span class="guide-word-ipa">${renderPronunciationHtml(w)}</span>` : ''}</div>
              <div class="guide-word-vi">${escapeHtml(w.vi)}</div>
              <div class="guide-word-ex">💬 ${escapeHtml(w.exampleEn)}${renderLessonPinyin(isJa() ? w.exampleRomaji : getLessonTokenPinyin(w.exampleEn))} — <em>${escapeHtml(w.exampleVi)}</em></div>
            </div>
            <div class="guide-audio-btns">
              <button class="mini-audio-btn" data-play="${escapeHtml(w.en)}" title="Nghe">${SVG_ICONS.speaker}</button>
              <button class="mini-audio-btn mini-audio-slow" data-play-slow="${escapeHtml(w.en)}" title="Nghe chậm">${SVG_ICONS.slow}</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  document.getElementById('guide-close').addEventListener('click', closeModal);
  modalOverlay.querySelectorAll('[data-play]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      sound.speak(b.dataset.play);
    });
  });
  modalOverlay.querySelectorAll('[data-play-slow]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      sound.speak(b.dataset.playSlow, { slow: true });
    });
  });
  modalOverlay.querySelectorAll('.guide-word-row').forEach((row) => {
    row.addEventListener('click', () => {
      row.classList.add('pulse-pop');
      setTimeout(() => row.classList.remove('pulse-pop'), 260);
      sound.speak(row.dataset.speakWord);
    });
  });
}

// ============================================================
// 4. Vocab Tab — Visual Picture Dictionary
// ============================================================
function renderVocabTab() {
  const activeUnits = getActiveUnits();
  const activeDict = getActiveWords();
  const { learnedWordIds } = getActiveProgress();
  const unitsToShow =
    vocabUnitFilter === 'all' ? activeUnits : activeUnits.filter((u) => u.id === vocabUnitFilter);

  const seen = new Set();
  const wordList = [];
  for (const unit of unitsToShow) {
    for (const w of getUnitWordsForLang(unit, getLang())) {
      if (!seen.has(w.id)) {
        seen.add(w.id);
        wordList.push({ word: w, unit });
      }
    }
  }

  appRoot.innerHTML = `
    <header class="sub-header sub-header--row">
      <h1 class="sub-header-title">📖 Từ vựng ${isJa() ? '🇯🇵' : isZh() ? '🇨🇳' : ''}</h1>
      <div class="sub-header-right">
        ${renderLangSwitcherHtml('lang-switcher--mini')}
        <span class="header-count-pill">⭐ ${learnedWordIds.length}/${Object.keys(activeDict).length}</span>
      </div>
    </header>

    <div class="page-scroll vocab-page">
      <button type="button" class="phonics-promo-banner" id="btn-vocab-phonics">
        <img src="/assets/images/hub-phonics.jpg" alt="${isJa() ? '' : 'Hát Vui'}" class="wl-hub-pet-img" />
        <div>
          <strong>${isJa() ? 'Karaoke tiếng Nhật' : 'Hát Karaoke ' + (isZh() ? `${KARAOKE_SONGS_ZH.length} Bài Tiếng Trung & 4 Thanh Điệu Pinyin` : `${KARAOKE_SONGS.length} Bài Vui & Bảng Phiên Âm A–Z`)}</strong>
          <small>${isJa() ? 'Ngôi sao dịu dàng · Lời Nhật mới' : isZh() ? 'Chạy chữ theo nhạc nền & học 4 thanh điệu Tiếng Trung cực dễ' : 'Chạy chữ theo nhạc nền để bé tự ca & luyện phát âm từng chữ cái'}</small>
        </div>
        <span>▶</span>
      </button>

      <div class="filter-chips">
        <button class="chip ${vocabUnitFilter === 'all' ? 'active' : ''}" data-filter="all">Tất cả</button>
        ${activeUnits.map(
          (u) => `
          <button class="chip ${vocabUnitFilter === u.id ? 'active' : ''}" data-filter="${u.id}">
            ${escapeHtml(u.shortTitle)}
          </button>
        `
        ).join('')}
      </div>

      <div class="vocab-grid">
        ${wordList
          .map(({ word }) => {
            const learned = learnedWordIds.includes(word.id);
            return `
            <div class="vocab-card ${learned ? 'learned' : ''}" data-vocab-en="${escapeHtml(word.en)}">
              ${learned ? `<span class="vocab-learned-badge" title="Bé đã học">⭐</span>` : ''}
              ${renderWordVisual(word, 'md')}
              <div class="vocab-en ${isZh() ? 'vocab-en--zh' : ''}">${escapeHtml(word.en)}</div>
              ${word.ipa ? `<div class="vocab-ipa">${renderPronunciationHtml(word)}</div>` : ''}
              <div class="vocab-vi">${escapeHtml(word.vi)}</div>
              <div class="vocab-card-actions">
                <button class="vocab-speak-btn" data-speak="${escapeHtml(word.en)}" aria-label="Nghe">${SVG_ICONS.speaker}<span>Nghe</span></button>
                <button class="vocab-slow-btn" data-speak-slow="${escapeHtml(word.en)}" title="Nghe chậm" aria-label="Nghe chậm">${SVG_ICONS.slow}</button>
              </div>
            </div>
          `;
          })
          .join('')}
      </div>
    </div>
  `;

  bindLangSwitchers(appRoot);

  document.getElementById('btn-vocab-phonics')?.addEventListener('click', () => {
    sound.playTap();
    if (isJa()) return openStudio('karaoke');
    openPhonicsStudio({ state, saveState, sound, overlay: lessonOverlay, onClose: render });
  });

  appRoot.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      sound.playTap();
      vocabUnitFilter = chip.dataset.filter;
      renderVocabTab();
    });
  });

  appRoot.querySelectorAll('.vocab-card').forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.add('pulse-pop');
      setTimeout(() => card.classList.remove('pulse-pop'), 260);
      triggerLiveBurst(card);
      sound.speak(card.dataset.vocabEn);
    });
  });

  appRoot.querySelectorAll('[data-speak]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerLiveBurst(btn.closest('.vocab-card'));
      sound.speak(btn.dataset.speak);
    });
  });

  appRoot.querySelectorAll('[data-speak-slow]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerLiveBurst(btn.closest('.vocab-card'));
      sound.speak(btn.dataset.speakSlow, { slow: true });
    });
  });
}

// ============================================================
// 5. Rewards Tab — Sticker Album & Achievements
// ============================================================
function renderRewardsTab() {
  const unlockedCount = state.unlockedStickers.length;
  const lessons = getAllLessonsForLang(getLang());
  const { completedLessons } = getActiveProgress();
  const totalLessons = lessons.length;
  const doneCoreLessons = lessons.filter((lesson) => completedLessons[lesson.id]).length;
  const dailyPct = Math.min(100, Math.round((state.todayXp / state.dailyGoalXp) * 100));

  appRoot.innerHTML = `
    <header class="sub-header">
      <div>
        <h1 class="sub-header-title">🏆 Bộ sưu tập của bé</h1>
        <p class="sub-header-sub">Học chăm chỉ để sưu tầm trọn bộ ${STICKERS.length} Sticker dễ thương!</p>
      </div>
    </header>

    <div class="page-scroll rewards-page">
      <div class="reward-hero-card">
        <img src="/assets/images/minh-jump.jpg" alt="Mình Study chúc mừng" class="reward-hero-img" />
        <div class="reward-hero-info">
          <div class="reward-hero-badge">⭐ ${state.xp} XP tổng cộng</div>
          <h3>Hôm nay: ${state.todayXp}/${state.dailyGoalXp} XP</h3>
          <div class="daily-bar-track" style="margin:6px 0">
            <div class="daily-bar-fill" style="width:${dailyPct}%"></div>
          </div>
          <p>Đã hoàn thành <strong>${doneCoreLessons}/${totalLessons}</strong> bài lộ trình</p>
        </div>
      </div>

      <h2 class="section-heading">✨ Album Sticker (${unlockedCount}/${STICKERS.length})</h2>
      <p class="section-sub">Chạm vào Sticker đã mở để nghe phát âm Tiếng Anh nhé!</p>

      <div class="sticker-grid">
        ${STICKERS.map((st) => {
          const unlocked = state.unlockedStickers.includes(st.id);
          return `
            <button
              class="sticker-tile ${unlocked ? 'unlocked' : 'locked'}"
              style="--st-bg:${st.color}"
              data-sticker-id="${st.id}"
            >
              <span class="sticker-emoji">${unlocked ? st.emoji : '❓'}</span>
              <span class="sticker-name">${unlocked ? escapeHtml(st.name) : st.id === 'st_photo_ai' ? 'AI Ảnh' : `Chặng ${st.unlockUnit}`}</span>
              <span class="sticker-en">${unlocked ? escapeHtml(st.en) : 'Chưa mở'}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  appRoot.querySelectorAll('.sticker-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      const st = STICKERS.find((s) => s.id === tile.dataset.stickerId);
      if (!st) return;
      if (state.unlockedStickers.includes(st.id)) {
        tile.classList.add('pulse-pop');
        setTimeout(() => tile.classList.remove('pulse-pop'), 300);
        sound.playMatch();
        sound.speak(st.en);
      } else {
        sound.playWrong();
        const isAiSt = st.id === 'st_photo_ai';
        showSimpleModal({
          emoji: '🔒',
          title: 'Sticker đang chờ bé!',
          body: isAiSt
            ? 'Bé hãy vào mục <strong>📸 AI Ảnh</strong>, chọn một bức ảnh và hoàn thành bài học AI để mở khóa Sticker đặc biệt này nhé! 🌟'
            : `Bé hãy học các bài trong <strong>Chặng ${st.unlockUnit}</strong> để mở khóa Sticker bí mật này nhé! 🌟`,
          buttonText: isAiSt ? 'TẠO BÀI TỪ ẢNH 📸' : 'ĐI HỌC NGAY 🚀',
          onAction: () => {
            closeModal();
            currentTab = isAiSt ? 'ai_photo' : 'learn';
            render();
          },
        });
      }
    });
  });
}

// ============================================================
// 6. Profile Tab — Kid Profile, Settings & PWA Guide
// ============================================================
function renderProfileTab() {
  const avatar = getAvatar(state.avatarId);
  const lessons = getAllLessonsForLang(getLang());
  const { completedLessons } = getActiveProgress();
  const totalLessons = lessons.length;
  const doneCoreLessons = lessons.filter((lesson) => completedLessons[lesson.id]).length;
  const hasRealAi = Boolean(serverHasGeminiKey || state.settings.geminiApiKey);
  const unlockedCount = state.unlockedStickers.length;
  const dailyPct = Math.min(100, Math.round((state.todayXp / state.dailyGoalXp) * 100));

  appRoot.innerHTML = `
    <header class="sub-header">
      <h1 class="sub-header-title"><img src="/assets/images/minh-laugh.jpg" alt="Mình Study" class="inline-brand-ico" /> Bé yêu</h1>
      <div class="profile-subtabs">
        <button class="subtab-btn ${profileSubTab === 'profile' ? 'active' : ''}" data-psub="profile">⚙️ Cài đặt</button>
        <button class="subtab-btn ${profileSubTab === 'rewards' ? 'active' : ''}" data-psub="rewards">🏆 Sticker (${unlockedCount}/${STICKERS.length})</button>
      </div>
    </header>

    ${
      profileSubTab === 'rewards'
        ? `
      <div class="page-scroll rewards-page">
        <div class="reward-hero-card">
          <img src="/assets/images/minh-jump.jpg" alt="Mình Study" class="reward-hero-img" />
          <div class="reward-hero-info">
            <div class="reward-hero-badge">⭐ ${state.xp} XP</div>
            <h3>${state.todayXp}/${state.dailyGoalXp} XP hôm nay</h3>
            <div class="daily-bar-track" style="margin:6px 0 0">
              <div class="daily-bar-fill" style="width:${dailyPct}%"></div>
            </div>
          </div>
        </div>

        <div class="sticker-grid">
          ${STICKERS.map((st) => {
            const unlocked = state.unlockedStickers.includes(st.id);
            const lockHint =
              st.id === 'st_photo_ai'
                ? 'AI Ảnh'
                : st.id === 'st_talk_buddy'
                ? 'Tập nói'
                : `Chặng ${st.unlockUnit}`;
            return `
              <button
                class="sticker-tile ${unlocked ? 'unlocked' : 'locked'}"
                style="--st-bg:${st.color}"
                data-sticker-id="${st.id}"
              >
                <span class="sticker-emoji">${unlocked ? st.emoji : '❓'}</span>
                <span class="sticker-name">${unlocked ? escapeHtml(st.name) : lockHint}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `
        : `
      <div class="page-scroll profile-page">
        <div class="profile-card">
          <div class="profile-avatar-big" style="background:${avatar.bg}">${renderAvatarContent(avatar)}</div>
          <div class="profile-identity">
            <div class="profile-name-row">
              <h2>${escapeHtml(state.kidName)}</h2>
              <button class="btn-edit-mini" id="btn-edit-profile">✏️ Đổi</button>
            </div>
            <p class="profile-level">🔥 ${state.streak} ngày • ⭐ ${state.xp} XP • 📚 ${doneCoreLessons}/${totalLessons}</p>
          </div>
        </div>

        <!-- Feature #5: Shareable Zalo/FB Achievement Certificate Card -->
        <button type="button" class="cert-cta-card" id="btn-open-certificate">
          <span class="cert-cta-trophy">🏆</span>
          <div class="cert-cta-info">
            <strong>Tạo Giấy Khen Bé Giỏi Tiếng ${isJa() ? 'Nhật' : isZh() ? 'Trung' : 'Anh'}</strong>
            <small>Lưu ảnh đẹp & gửi khoe Ông Bà qua Zalo / Facebook</small>
          </div>
          <span class="cert-cta-pill">Tạo ngay</span>
        </button>

        <!-- Voice Persona Picker Card (Boy / Girl / Teacher • EN & Southern VI) -->
        <div class="voice-card-section">
          <h3 class="settings-title">🎙️ Giọng đọc Miền Nam & Tiếng Anh</h3>
          <div class="voice-persona-grid">
            ${VOICE_PERSONAS.map((vp) => {
              const active = (state.settings.voicePersona || 'baby_girl') === vp.id;
              return `
                <div
                  class="voice-persona-card ${active ? 'selected' : ''}"
                  data-pick-persona="${vp.id}"
                  style="--vp-bg:${vp.bg}; --vp-color:${vp.color}"
                >
                  <div class="vp-top">
                    <span class="vp-emoji">${vp.emoji}</span>
                    <button type="button" class="vp-preview-btn" data-preview-persona="${vp.id}">🔊</button>
                  </div>
                  <strong>${escapeHtml(vp.name)}</strong>
                </div>
              `;
            }).join('')}
          </div>
          <div class="setting-row" style="margin-top:10px">
            <strong>🇻🇳 Đọc lời khen Tiếng Việt</strong>
            <label class="switch">
              <input type="checkbox" id="toggle-vi-voice" ${state.settings.viVoiceEnabled !== false ? 'checked' : ''} />
              <span class="slider"></span>
            </label>
          </div>
        </div>

        <!-- Settings Card -->
        <div class="settings-card">
          <h3 class="settings-title">⚙️ Cài đặt</h3>

          <div class="setting-row">
            <strong>🔊 Âm thanh vui nhộn</strong>
            <label class="switch">
              <input type="checkbox" id="toggle-sfx" ${state.settings.sfxEnabled ? 'checked' : ''} />
              <span class="slider"></span>
            </label>
          </div>

          <div class="setting-row">
            <strong>🐢 Đọc chậm</strong>
            <label class="switch">
              <input type="checkbox" id="toggle-slow-voice" ${state.settings.voiceRate <= 0.78 ? 'checked' : ''} />
              <span class="slider"></span>
            </label>
          </div>

          <div class="setting-row">
            <strong>🔓 Mở tất cả bài học</strong>
            <label class="switch">
              <input type="checkbox" id="toggle-unlock-all" ${state.settings.unlockAllMode ? 'checked' : ''} />
              <span class="slider"></span>
            </label>
          </div>

          <div class="setting-row">
            <strong>🔑 Gemini AI Key (${hasRealAi ? 'Đã bật' : 'Mẫu'})</strong>
            <button class="btn-edit-mini" id="btn-profile-gemini-key">Cài đặt</button>
          </div>

          ${isInstalledPwa() ? '' : `<div class="setting-row" id="install-setting">
            <strong>📱 Ghim App lên điện thoại</strong>
            <button class="btn-edit-mini" id="btn-pwa-guide">Xem</button>
          </div>`}

          <button class="btn-danger-outline" id="btn-reset-progress">
            🔄 Đặt lại từ đầu
          </button>
        </div>
      </div>
    `
    }
  `;

  appRoot.querySelectorAll('[data-psub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      profileSubTab = btn.dataset.psub;
      renderProfileTab();
    });
  });

  if (profileSubTab === 'rewards') {
    appRoot.querySelectorAll('.sticker-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const st = STICKERS.find((s) => s.id === tile.dataset.stickerId);
        if (!st) return;
        if (state.unlockedStickers.includes(st.id)) {
          tile.classList.add('pulse-pop');
          setTimeout(() => tile.classList.remove('pulse-pop'), 300);
          sound.playMatch();
          sound.speak(st.en);
        } else {
          sound.playWrong();
          const isAiSt = st.id === 'st_photo_ai';
          const isTalkSt = st.id === 'st_talk_buddy';
          showSimpleModal({
            emoji: '🔒',
            title: 'Sticker đang chờ bé!',
            body: isAiSt
              ? 'Bé hãy vào mục <strong>📸 AI Ảnh</strong>, chọn một bức ảnh và hoàn thành bài học AI để mở khóa Sticker này nhé! 🌟'
              : isTalkSt
              ? 'Bé hãy vào mục <strong>🗣️ Tập nói</strong> và trò chuyện 3 câu cùng Mình Study để nhận Sticker này nhé! 🎙️'
              : `Bé hãy học các bài trong <strong>Chặng ${st.unlockUnit}</strong> để mở khóa Sticker bí mật này nhé! 🌟`,
            buttonText: isAiSt ? 'TẠO BÀI TỪ ẢNH 📸' : isTalkSt ? 'NÓI CHUYỆN CÙNG MINHSTUDY 🗣️' : 'ĐI HỌC NGAY 🚀',
            onAction: () => {
              closeModal();
              currentTab = isAiSt ? 'ai_photo' : isTalkSt ? 'talk' : 'learn';
              render();
            },
          });
        }
      });
    });
    return;
  }

  document.getElementById('btn-edit-profile').addEventListener('click', openEditProfileModal);
  document.getElementById('btn-open-certificate')?.addEventListener('click', () => {
    sound.playTap();
    openCertificateModal({ state, avatar, sound, launchConfetti, modalOverlay, closeModal });
  });

  appRoot.querySelectorAll('[data-pick-persona]').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.pickPersona;
      state.settings.voicePersona = id;
      sound.setConfig(state.settings);
      saveState(state);
      sound.playMatch();
      sound.previewPersona(id);
      renderProfileTab();
    });
  });

  appRoot.querySelectorAll('[data-preview-persona]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      sound.previewPersona(btn.dataset.previewPersona);
    });
  });

  document.getElementById('toggle-vi-voice')?.addEventListener('change', (e) => {
    state.settings.viVoiceEnabled = e.target.checked;
    sound.setConfig(state.settings);
    saveState(state);
    if (e.target.checked) {
      sound.speakVi('Xin chào bé yêu! Mình Study sẽ đọc Tiếng Việt cùng bé nhé!');
    }
  });
  document.getElementById('btn-profile-gemini-key').addEventListener('click', () => {
    sound.playTap();
    openGeminiKeyModal();
  });

  document.getElementById('toggle-sfx').addEventListener('change', (e) => {
    state.settings.sfxEnabled = e.target.checked;
    sound.setConfig(state.settings);
    saveState(state);
    if (state.settings.sfxEnabled) sound.playCorrect();
  });

  document.getElementById('toggle-slow-voice').addEventListener('change', (e) => {
    state.settings.voiceRate = e.target.checked ? 0.72 : 0.88;
    sound.setConfig(state.settings);
    saveState(state);
    sound.speak('Hello! Welcome to MinhStudy!');
  });

  document.getElementById('toggle-unlock-all').addEventListener('change', (e) => {
    state.settings.unlockAllMode = e.target.checked;
    saveState(state);
    sound.playMatch();
  });

  document.getElementById('btn-pwa-guide')?.addEventListener('click', triggerPwaInstall);

  document.getElementById('btn-reset-progress').addEventListener('click', () => {
    sound.playTap();
    modalOverlay.classList.remove('hidden');
    modalOverlay.innerHTML = `
      <div class="modal-sheet">
        <div class="modal-emoji">🔄</div>
        <h3 class="modal-title">Đặt lại từ đầu?</h3>
        <p class="modal-body">Toàn bộ điểm XP, bài đã học và Sticker của bé sẽ trở về ban đầu. Ba mẹ có chắc chắn không?</p>
        <div class="modal-actions">
          <button class="btn-3d btn-coral btn-block" id="confirm-reset">ĐẶT LẠI NGAY</button>
          <button class="btn-3d btn-ghost btn-block" id="cancel-reset">HỦY BỎ</button>
        </div>
      </div>
    `;
    document.getElementById('confirm-reset').addEventListener('click', () => {
      pendingHints.clear();
      state = resetState();
      talkState.messages = [];
      talkState.loading = false;
      photoSelection++;
      aiDraft = { ...emptyPhotoDraft };
      sound.setConfig(state.settings);
      closeModal();
      currentTab = 'learn';
      render();
    });
    document.getElementById('cancel-reset').addEventListener('click', closeModal);
  });
}

function openVoicePickerModal() {
  const currentId = state.settings.voicePersona || 'baby_girl';
  modalOverlay.classList.remove('hidden');
  modalOverlay.innerHTML = `
    <div class="modal-sheet">
      <h3 class="modal-title">🎙️ Chọn giọng Miền Nam</h3>
      <div class="voice-persona-grid" style="margin-top:10px">
        ${VOICE_PERSONAS.map((vp) => {
          const active = currentId === vp.id;
          return `
            <div
              class="voice-persona-card ${active ? 'selected' : ''}"
              data-modal-persona="${vp.id}"
              style="--vp-bg:${vp.bg}; --vp-color:${vp.color}"
            >
              <div class="vp-top">
                <span class="vp-emoji">${vp.emoji}</span>
                <button type="button" class="vp-preview-btn" data-modal-preview="${vp.id}">🔊</button>
              </div>
              <strong>${escapeHtml(vp.name)}</strong>
            </div>
          `;
        }).join('')}
      </div>
      <div class="setting-row" style="margin:12px 0 14px">
        <strong>🇻🇳 Đọc lời khen Tiếng Việt</strong>
        <label class="switch">
          <input type="checkbox" id="modal-toggle-vi-voice" ${state.settings.viVoiceEnabled !== false ? 'checked' : ''} />
          <span class="slider"></span>
        </label>
      </div>
      <button class="btn-3d btn-green btn-block" id="btn-close-voice-modal">XONG ✓</button>
    </div>
  `;

  modalOverlay.querySelectorAll('[data-modal-persona]').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.modalPersona;
      state.settings.voicePersona = id;
      sound.setConfig(state.settings);
      saveState(state);
      sound.previewPersona(id);
      modalOverlay.querySelectorAll('[data-modal-persona]').forEach((c) =>
        c.classList.toggle('selected', c.dataset.modalPersona === id)
      );
    });
  });

  modalOverlay.querySelectorAll('[data-modal-preview]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      sound.previewPersona(btn.dataset.modalPreview);
    });
  });

  document.getElementById('modal-toggle-vi-voice')?.addEventListener('change', (e) => {
    state.settings.viVoiceEnabled = e.target.checked;
    sound.setConfig(state.settings);
    saveState(state);
  });

  document.getElementById('btn-close-voice-modal').addEventListener('click', () => {
    closeModal();
    render();
  });
}

function openEditProfileModal() {
  let tempAvatar = state.avatarId;
  modalOverlay.classList.remove('hidden');
  modalOverlay.innerHTML = `
    <div class="modal-sheet">
      <h3 class="modal-title">✏️ Chỉnh sửa hồ sơ bé</h3>
      <label class="field-label" for="edit-kid-name">Tên của bé:</label>
      <input id="edit-kid-name" class="kid-input" type="text" maxlength="20" value="${escapeHtml(state.kidName)}" />
      <div class="field-label" style="margin-top:12px;">Chọn hình đại diện:</div>
      <div class="avatar-grid">
        ${AVATARS.map(
          (av) => `
          <button type="button" class="avatar-choice ${av.id === tempAvatar ? 'selected' : ''}" data-edit-av="${av.id}" style="--av-bg:${av.bg}">
            <span class="avatar-choice-media">${renderAvatarContent(av, 'avatar-choice-photo')}</span>
            <span class="avatar-choice-name">${av.label}</span>
          </button>
        `
        ).join('')}
      </div>
      <div class="modal-actions" style="margin-top:16px">
        <button class="btn-3d btn-green btn-block" id="save-profile-btn">LƯU THAY ĐỔI ✓</button>
        <button class="btn-3d btn-ghost btn-block" id="cancel-profile-btn">ĐÓNG</button>
      </div>
    </div>
  `;
  modalOverlay.querySelectorAll('[data-edit-av]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      tempAvatar = btn.dataset.editAv;
      modalOverlay.querySelectorAll('[data-edit-av]').forEach((b) =>
        b.classList.toggle('selected', b.dataset.editAv === tempAvatar)
      );
    });
  });
  document.getElementById('save-profile-btn').addEventListener('click', () => {
    const val = document.getElementById('edit-kid-name').value.trim();
    state.kidName = val || 'Bé Yêu';
    state.avatarId = tempAvatar;
    saveState(state);
    sound.playCorrect();
    closeModal();
    render();
  });
  document.getElementById('cancel-profile-btn').addEventListener('click', closeModal);
}

function openPwaGuideModal() {
  const iosSteps = [
    ['M12 16V2m-5 5 5-5 5 5M7 10H4v12h16V10h-3', 'Mở <b>minhstudy.com</b> trong Safari. Nhấn <b>Chia sẻ</b> trên thanh công cụ hoặc trong menu …'],
    ['M3 3h18v18H3zM7 12h10M12 7v10', 'Cuộn xuống và chọn <b>Thêm vào Màn hình chính</b>.'],
    ['M4 12l5 5L20 6', 'Bật <b>Mở dưới dạng ứng dụng web</b> nếu có, rồi nhấn <b>Thêm</b>.'],
  ];
  const androidSteps = [
    ['M12 5v.5M12 12v.5M12 19v.5', 'Mở <b>minhstudy.com</b> trong Chrome, rồi nhấn menu <b>⋮</b>.'],
    ['M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4', 'Chọn <b>Thêm vào màn hình chính</b> hoặc <b>Cài đặt ứng dụng</b> nếu có, rồi xác nhận.'],
  ];
  const guide = (title, steps) => `<h4>${title}</h4><ol>${steps.map(([path, text]) =>
    `<li><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>
      <div>${text}</div></li>`).join('')}</ol>`;
  showSimpleModal({
    emoji: '📲', title: 'Cài Mình Study lên điện thoại',
    body: `<div class="install-guide">
      ${androidMobile ? '' : guide('iPhone / iPad · Safari', iosSteps)}
      ${appleMobile ? '' : guide('Android · Chrome', androidSteps)}
    </div>`,
    buttonText: 'Đã hiểu',
  });
}

function showSimpleModal({ emoji, title, body, buttonText = 'ĐÓNG', onAction = null }) {
  modalOverlay.classList.remove('hidden');
  modalOverlay.innerHTML = `
    <div class="modal-sheet">
      <div class="modal-emoji">${emoji}</div>
      <h3 class="modal-title">${escapeHtml(title)}</h3>
      <div class="modal-body">${body}</div>
      <div class="modal-actions">
        <button class="btn-3d btn-green btn-block" id="simple-modal-ok">${escapeHtml(buttonText)}</button>
      </div>
    </div>
  `;
  document.getElementById('simple-modal-ok').addEventListener('click', () => {
    if (onAction) onAction();
    else closeModal();
  });
}

function closeModal() {
  if (modalOverlay.querySelector('[data-model]')) sound.stopSpeech();
  modalOverlay.classList.add('hidden');
  modalOverlay.innerHTML = '';
}

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// ============================================================
// 7. Interactive Lesson Player (Supports Standard & AI Photo Lessons)
// ============================================================
function startLesson(lessonId) {
  const lesson = getLessonByIdForLang(lessonId, getLang());
  if (!lesson) return;
  startCustomLesson(lesson);
}

function startCustomLesson(lesson, dailyStudy = null) {
  const baseWords = getActiveWords();
  const exercises = buildLessonExercises(lesson, baseWords);
  const wordMap = { ...baseWords, ...(lesson.customWords || {}) };
  preloadLessonVideos(lesson, wordMap);

  session = {
    lesson,
    dailyStudy,
    wordMap,
    exercises,
    index: 0,
    reviewAnswers: lesson.smartReview ? new Map() : null,
    initialCount: exercises.length,
    totalGraded: 0,
    correctGraded: 0,
    selectedOption: null,
    checked: false,
    matchLeft: [],
    matchRight: [],
    selectedLeft: null,
    selectedRight: null,
    matchedIds: new Set(),
    bankPool: [],
    bankSelected: [],
    speakDone: false,
  };

  lessonOverlay.classList.remove('hidden');
  sound.prefetchEnglish(lesson.wordIds.map((id) => wordMap[id]?.en).filter(Boolean));
  renderLessonExercise();
}

function exitLesson() {
  session?.stopMic?.();
  sound.stopSpeech();
  session = null;
  lessonOverlay.classList.add('hidden');
  lessonOverlay.innerHTML = '';
  render();
}

function renderLessonExercise() {
  session?.stopMic?.();
  if (!session) return;
  if (session.index >= session.exercises.length) {
    renderLessonComplete();
    return;
  }

  const ex = session.exercises[session.index];
  session.selectedOption = null;
  session.checked = false;

  const pct = Math.round((session.index / session.exercises.length) * 100);
  const isAi = Boolean(session.lesson.isAiLesson && session.lesson.photoUrl);

  const aiPhotoBannerHtml = isAi
    ? `
      <div class="lesson-photo-ref">
        <img src="${session.lesson.photoUrl}" alt="Ảnh bài học" />
        <div>
          <span class="lpr-tag">📸 Bài học AI • ${escapeHtml(session.lesson.levelIcon || '✨')} ${escapeHtml(session.lesson.levelLabel || '')}</span>
          <strong>${escapeHtml(session.lesson.title)}</strong>
        </div>
      </div>
    `
    : '';

  let bodyHtml = '';
  let footerHtml = '';

  // --- Exercise Type 1: Intro New Word Flashcard ---
  if (ex.type === 'intro') {
    const word = getSessionWord(ex.wordId);
    bodyHtml = `
      <h2 class="ex-heading ex-heading--center ex-heading--svg">Từ mới ${SVG_ICONS.sparkle}</h2>
      <div class="intro-flashcard" id="intro-card">
        ${renderWordVisual(word, 'xl')}
        <div class="intro-word-en">${escapeHtml(word.en)}</div>
        ${word.ipa ? `<div class="intro-word-ipa">${renderPronunciationHtml(word)}</div>` : ''}
        <div class="intro-word-vi">${escapeHtml(word.vi)}</div>
        <div class="intro-audio-row">
          <button class="btn-audio-big" id="btn-play-normal">
            ${SVG_ICONS.speaker}<span>Nghe</span>
          </button>
          <button class="btn-audio-slow" id="btn-play-slow" title="Nghe chậm">
            ${SVG_ICONS.slow}<span>Chậm</span>
          </button>
        </div>
      </div>
    `;
    footerHtml = `
      <button class="btn-3d btn-green btn-lg btn-block btn-with-svg" id="btn-intro-next">
        <span>TIẾP TỤC</span> ${SVG_ICONS.arrowRight}
      </button>
    `;
  }

  // --- Exercise Type 2: Listen & Pick Picture ---
  else if (ex.type === 'listen_pic') {
    const target = getSessionWord(ex.wordId);
    bodyHtml = `
      <h2 class="ex-heading ex-heading--center ex-heading--svg">Nghe và chọn hình ${SVG_ICONS.headphones}</h2>
      <div class="listen-speaker-stage">
        <button class="big-speaker-orb" id="btn-play-normal" aria-label="Nghe">
          <span class="speaker-icon">${SVG_ICONS.speaker}</span>
          <span class="speaker-wave"></span>
        </button>
        <button class="slow-turtle-pill" id="btn-play-slow">${SVG_ICONS.slow}<span>Chậm</span></button>
      </div>
      <div class="pic-options-grid">
        ${ex.optionIds
          .map((id) => {
            const w = getSessionWord(id);
            return `
            <button class="pic-option-card ${w.photo ? 'pic-option-card--photo' : ''}" data-opt-id="${id}">
              ${renderWordVisual(w, 'md', { allowSprite: false })}
              <span class="pic-option-vi">${escapeHtml(w.vi)}</span>
            </button>
          `;
          })
          .join('')}
      </div>
    `;
    footerHtml = `
      <button class="btn-3d btn-green btn-lg btn-block btn-with-svg" id="btn-check-answer" disabled>
        <span>KIỂM TRA</span> ${SVG_ICONS.sparkle}
      </button>
    `;
    setTimeout(() => sound.speak(target.en), 220);
  }

  // --- Exercise Type 3: Picture -> Pick English Word ---
  else if (ex.type === 'pic_to_word') {
    const target = getSessionWord(ex.wordId);
    bodyHtml = `
      <h2 class="ex-heading ex-heading--center ex-heading--svg">Chọn từ đúng ${SVG_ICONS.sparkle}</h2>
      <div class="prompt-visual-box">
        ${renderWordVisual(target, 'lg')}
        <div class="prompt-vi-label">${escapeHtml(target.vi)}</div>
      </div>
      <div class="word-options-grid">
        ${ex.optionIds
          .map((id) => {
            const w = getSessionWord(id);
            return `
            <button class="word-option-btn" data-opt-id="${id}" data-speak-en="${escapeHtml(w.en)}">
              <span class="word-opt-en">${escapeHtml(w.en)}</span>
              ${renderLessonPinyin(w.pinyin)}
            </button>
          `;
          })
          .join('')}
      </div>
    `;
    footerHtml = `
      <button class="btn-3d btn-green btn-lg btn-block btn-with-svg" id="btn-check-answer" disabled>
        <span>KIỂM TRA</span> ${SVG_ICONS.sparkle}
      </button>
    `;
  }

  // --- Exercise Type 4: Word -> Pick Picture ---
  else if (ex.type === 'word_to_pic') {
    const target = getSessionWord(ex.wordId);
    bodyHtml = `
      <h2 class="ex-heading ex-heading--center ex-heading--svg">Chọn hình đúng ${SVG_ICONS.sparkle}</h2>
      <div class="word-prompt-banner" id="btn-play-normal">
        <span class="wp-speaker">${SVG_ICONS.speaker}</span>
        <div class="wp-text-wrap">
          <div class="wp-en">${escapeHtml(target.en)}</div>
          ${target.ipa ? `<div class="wp-ipa">${renderPronunciationHtml(target)}</div>` : ''}
        </div>
      </div>
      <div class="pic-options-grid">
        ${ex.optionIds
          .map((id) => {
            const w = getSessionWord(id);
            return `
            <button class="pic-option-card ${w.photo ? 'pic-option-card--photo' : ''}" data-opt-id="${id}">
              ${renderWordVisual(w, 'md', { allowSprite: false })}
              <span class="pic-option-vi">${escapeHtml(w.vi)}</span>
            </button>
          `;
          })
          .join('')}
      </div>
    `;
    footerHtml = `
      <button class="btn-3d btn-green btn-lg btn-block btn-with-svg" id="btn-check-answer" disabled>
        <span>KIỂM TRA</span> ${SVG_ICONS.sparkle}
      </button>
    `;
    setTimeout(() => sound.speak(target.en), 220);
  }

  // --- Exercise Type 5: Match Pairs ---
  else if (ex.type === 'match_pairs') {
    session.matchLeft = shuffle(ex.wordIds);
    session.matchRight = shuffle(ex.wordIds);
    session.selectedLeft = null;
    session.selectedRight = null;
    session.matchedIds = new Set();
    session.matchedPairs = [];

    bodyHtml = `
      <h2 class="ex-heading ex-heading--center ex-heading--svg">Nối cặp giống nhau ${SVG_ICONS.sparkle}</h2>
      <div class="match-columns" id="match-columns">
        <svg class="match-lines-svg" id="match-lines-svg" aria-hidden="true"></svg>
        <div class="match-col" id="match-col-left">
          ${session.matchLeft
            .map((id) => {
              const w = getSessionWord(id);
              return `
              <button class="match-tile match-tile--en" data-match-left="${id}">
                <span class="match-speaker-ico">${SVG_ICONS.speaker}</span>
                <span class="match-tile-label">
                  <strong class="match-tile-text">${escapeHtml(w.en)}</strong>
                  ${renderLessonPinyin(w.pinyin)}
                </span>
                <span class="match-anchor-dot match-anchor-dot--right" aria-hidden="true"></span>
              </button>
            `;
            })
            .join('')}
        </div>
        <div class="match-col" id="match-col-right">
          ${session.matchRight
            .map((id) => {
              const w = getSessionWord(id);
              const thumbHtml = w.photo
                ? `<img src="${w.photo}" alt="${escapeHtml(w.en)}" class="match-photo-thumb" loading="lazy" />`
                : w.swatch
                ? `<span class="mini-swatch" style="background:${w.swatch}; ${w.swatchBorder ? `border:2px solid ${w.swatchBorder}` : ''}"></span>`
                : `<span class="match-emoji">${w.emoji}</span>`;
              return `
              <button class="match-tile match-tile--vi" data-match-right="${id}">
                <span class="match-anchor-dot match-anchor-dot--left" aria-hidden="true"></span>
                ${thumbHtml}
                <span class="match-tile-text">${escapeHtml(w.vi)}</span>
              </button>
            `;
            })
            .join('')}
        </div>
      </div>
    `;
    footerHtml = `
      <div class="match-hint-bar" id="match-status-bar">Chạm 2 cột để kéo dây nối ${ex.wordIds.length} cặp nhé! ✨</div>
    `;
  }

  // --- Exercise Type 6: Word Bank Sentence Builder ---
  else if (ex.type === 'word_bank') {
    const phrase = ex.phrase;
    session.bankPool = shuffle([
      ...phrase.tokens.map((text, idx) => ({
        id: `t_${idx}`, text, pinyin: phrase.tokenPinyin?.[idx] || tokenReading(text),
      })),
      ...(phrase.distractors || []).map((text, idx) => ({
        id: `d_${idx}`, text, pinyin: tokenReading(text),
      })),
    ]);
    session.bankSelected = [];

    bodyHtml = `
      <h2 class="ex-heading ex-heading--center ex-heading--svg">Ghép câu ${SVG_ICONS.sparkle}</h2>
      <div class="phrase-prompt-card">
        <span class="phrase-emoji">${phrase.emoji || '✨'}</span>
        <div>
          <div class="phrase-vi-ask">“${escapeHtml(phrase.vi)}”</div>
          <button class="phrase-hint-audio" id="btn-play-normal">${SVG_ICONS.speaker}<span>Nghe</span></button>
        </div>
      </div>

      <div class="answer-tray" id="answer-tray">
        <span class="tray-placeholder">Chạm từ bên dưới...</span>
      </div>

      <div class="word-bank-pool" id="word-bank-pool">
        ${session.bankPool
          .map(
            (item) => `
          <button class="bank-chip" data-chip-id="${item.id}">${renderBankWord(item)}</button>
        `
          )
          .join('')}
      </div>
    `;
    footerHtml = `
      <button class="btn-3d btn-green btn-lg btn-block btn-with-svg" id="btn-check-answer" disabled>
        <span>KIỂM TRA</span> ${SVG_ICONS.sparkle}
      </button>
    `;
    setTimeout(() => sound.speak(phrase.tokens.join(isZh() || isJa() ? '' : ' ')), 240);
  }

  // --- Exercise Type 7: Speak Along Practice ---
  else if (ex.type === 'speak') {
    const word = getSessionWord(ex.wordId);
    session.speakDone = false;
    const hasSpeechRec =
      Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

    bodyHtml = `
      <h2 class="ex-heading ex-heading--center ex-heading--svg">Đọc to cùng Mình Study ${SVG_ICONS.mic}</h2>
      <div class="speak-card">
        ${renderWordVisual(word, 'lg')}
        <div class="intro-word-en">${escapeHtml(word.en)}</div>
        ${word.ipa ? `<div class="intro-word-ipa">${renderPronunciationHtml(word)}</div>` : ''}
        <div class="intro-word-vi">${escapeHtml(word.vi)}</div>
        <button class="slow-turtle-pill" id="btn-play-normal" style="margin-top:8px">${SVG_ICONS.speaker}<span>Nghe mẫu</span></button>
      </div>
      <div class="speak-mic-area">
        ${
          hasSpeechRec
            ? `<button class="mic-orb-btn btn-hold-mic" id="btn-mic-record" type="button">
                 <span class="mic-icon">${SVG_ICONS.mic}</span>
                 <span id="mic-label">Giữ để đọc</span>
               </button>`
            : ''
        }
        <button class="btn-3d btn-blue btn-block btn-with-svg" id="btn-speak-manual" style="margin-top:10px">
          ${SVG_ICONS.sparkle}<span>BÉ ĐÃ ĐỌC RỒI!</span>
        </button>
        <div class="speak-feedback-note" id="speak-status"></div>
      </div>
    `;
    footerHtml = `
      <button class="btn-3d btn-ghost btn-block" id="btn-speak-skip">Bỏ qua</button>
    `;
    setTimeout(() => sound.speak(word.en), 220);
  }

  lessonOverlay.innerHTML = `
    <div class="lesson-shell">
      <div class="lesson-topbar">
        <button class="lesson-close-btn" id="btn-lesson-exit" aria-label="Thoát bài học">✕</button>
        <div class="lesson-progress-track">
          <div class="lesson-progress-fill" style="width:${Math.max(8, pct)}%">
            <span class="progress-shine"></span>
          </div>
        </div>
        ${ex.wordId ? '<button id="ask-teacher" class="btn-edit-mini">✨ Hỏi cô</button>' : ''}
        <div class="lesson-hearts">${SVG_ICONS.heart}</div>
      </div>

      <div class="lesson-body">
        ${aiPhotoBannerHtml}
        ${bodyHtml}
      </div>

      <div class="lesson-footer" id="lesson-footer">
        ${footerHtml}
      </div>

      <div class="feedback-drawer hidden" id="feedback-drawer"></div>
    </div>
  `;

  bindExerciseEvents(ex);
}

const pendingHints = new Map();

function askTeacher(word) {
  session.stopMic?.();
  sound.stopSpeech();
  const term = word.en;
  const lang = word.lang === 'ja' ? 'ja' : /[\u4e00-\u9fff]/.test(term) ? 'zh' : 'en';
  const lesson = session.lesson;
  const record = state.learning[state.lang][word.id];
  showSimpleModal({
    emoji: '👩‍🏫', title: term + ' · ' + word.vi,
    body: `<div class="study-area">
      <button data-model>🔊 Nghe chậm</button>
      <p>${escapeHtml(word.ipa || word.phonetic || '')}</p>
      <p>${escapeHtml(word.tip || word.exampleVi || word.vi)}</p>
      <div class="study-row"><button data-help="example">Cho con ví dụ</button>
      <button data-help="memory">Cách nhớ từ</button>
      <button data-help="quiz">Đố con nhé</button></div>
      <p role="status"></p><button hidden data-replay>🔊 Nghe lại</button>
    </div>`,
    buttonText: 'VỀ BÀI HỌC',
  });
  const panel = modalOverlay.querySelector('.study-area');
  const output = panel.querySelector('[role=status]');
  const replay = panel.querySelector('[data-replay]');
  panel.querySelector('[data-model]').onclick = () => sound.speak(term, {slow:true, lang});
  let request = 0;
  panel.querySelectorAll('[data-help]').forEach(button => button.onclick = async () => {
    const ticket = ++request;
    output.textContent = 'Cô đang chuẩn bị…';
    replay.hidden = true;
    const mode = button.dataset.help;
    const example = word.exampleEn || term;
    const fallback = {
      memory: [term, word.tip || 'Bé vừa nhìn hình vừa đọc từ này ba lần nhé!'],
      example: [example, word.exampleVi || word.vi],
      quiz: [term, 'Bé có nhớ nghĩa của từ này không?'],
    }[mode];
    let [phrase, translation] = fallback;
    let source = 'Gợi ý có sẵn';
    const key = JSON.stringify([state.kidName, lang, term, word.vi, lesson.title, mode]);
    const hints = state.teacherHints ??= {};
    let hint = hints[key];
    if (lang !== 'ja' && !hint && (serverHasGeminiKey || state.settings.geminiApiKey || pendingHints.has(key))) {
      try {
        if (!pendingHints.has(key)) {
          const pending = sendTalkTurn({
            topicId: 'lesson_teacher', lang, turnIndex: 0, kidName: state.kidName,
            userText: JSON.stringify({ term, meaning: word.vi, lesson: lesson.title, task: mode,
              mistakes: record?.misses || 0, example }),
            apiKey: state.settings.geminiApiKey, history: [],
          }).then(({mode, reply}) => {
            if (mode !== 'gemini' || !reply?.replyEn?.trim() || !reply.replyVi?.trim()) return;
            const result = [reply.replyEn, reply.replyVi];
            // A profile reset while waiting must not restore the old hints.
            if (state.teacherHints === hints) {
              hints[key] = result;
              const keys = Object.keys(hints);
              if (keys.length > 500) delete hints[keys[0]];
              saveState(state);
            }
            return result;
          }).finally(() => pendingHints.delete(key));
          pendingHints.set(key, pending);
        }
        hint = await pendingHints.get(key);
      } catch {
        // Keep offline suggestions temporary so a later tap can retry.
      }
    }
    if (hint) {
      [phrase, translation] = hint;
      source = 'Gia sư AI';
    }
    if (!panel.isConnected || request !== ticket) return;
    output.replaceChildren(document.createTextNode(source + ' · ' + phrase));
    const pronunciation = document.createElement('small');
    pronunciation.className = 'lesson-pinyin';
    pronunciation.textContent = lang === 'zh' ? getLessonTokenPinyin(phrase) : lang === 'ja' ? (phrase === term ? word.ipa : word.exampleRomaji || '') : '';
    output.append(pronunciation, document.createTextNode(' — ' + translation));
    replay.hidden = false;
    replay.onclick = () => sound.speak(phrase, {lang});
    replay.click();
  });
}

function bindExerciseEvents(ex) {
  document.getElementById('ask-teacher')?.addEventListener('click', () => askTeacher(getSessionWord(ex.wordId)));
  document.getElementById('btn-lesson-exit').addEventListener('click', () => {
    sound.playTap();
    exitLesson();
  });

  const playNormal = document.getElementById('btn-play-normal');
  const playSlow = document.getElementById('btn-play-slow');
  if (playNormal) {
    playNormal.addEventListener('click', () => {
      const text = ex.wordId ? getSessionWord(ex.wordId).en : ex.phrase.tokens.join(' ');
      playNormal.classList.add('speaking');
      triggerLiveBurst(lessonOverlay);
      sound.speak(text, { onEnd: () => playNormal.classList.remove('speaking') });
    });
  }
  if (playSlow && ex.wordId) {
    playSlow.addEventListener('click', () => {
      triggerLiveBurst(lessonOverlay);
      sound.speak(getSessionWord(ex.wordId).en, { slow: true });
    });
  }

  if (ex.type === 'intro') {
    const word = getSessionWord(ex.wordId);
    setTimeout(() => {
      triggerLiveBurst(lessonOverlay);
      sound.speak(word.en);
    }, 220);
    document.getElementById('intro-card')?.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      triggerLiveBurst(lessonOverlay);
      sound.speak(word.en);
    });
    document.getElementById('btn-intro-next').addEventListener('click', () => {
      sound.playCorrect();
      session.index++;
      renderLessonExercise();
    });
  }

  if (ex.type === 'listen_pic' || ex.type === 'pic_to_word' || ex.type === 'word_to_pic') {
    const checkBtn = document.getElementById('btn-check-answer');
    lessonOverlay.querySelectorAll('[data-opt-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (session.checked) return;
        sound.playTap();
        session.selectedOption = btn.dataset.optId;
        if (btn.dataset.speakEn) {
          sound.speak(btn.dataset.speakEn);
        }
        lessonOverlay.querySelectorAll('[data-opt-id]').forEach((b) =>
          b.classList.toggle('selected', b.dataset.optId === session.selectedOption)
        );
        checkBtn.disabled = false;
      });
    });

    checkBtn.addEventListener('click', () => {
      if (!session.selectedOption || session.checked) return;
      session.checked = true;
      session.totalGraded++;
      const isCorrect = session.selectedOption === ex.wordId;
      session.reviewAnswers?.set(ex.wordId, isCorrect);
      if (getActiveWords()[ex.wordId]) {
        recordAnswer(state, ex.wordId, ex.type === 'listen_pic' ? 'listen' : 'read', isCorrect);
      }
      const target = getSessionWord(ex.wordId);

      lessonOverlay.querySelectorAll('[data-opt-id]').forEach((b) => {
        if (b.dataset.optId === ex.wordId) b.classList.add('correct');
        else if (b.dataset.optId === session.selectedOption && !isCorrect) b.classList.add('wrong');
      });

      if (isCorrect) {
        session.correctGraded++;
        sound.playCorrect();
        setTimeout(() => sound.speak(target.en), 250);
        showFeedbackDrawer({
          correct: true,
          title: PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)],
          detail: `${target.en} ${target.ipa || `(${target.phonetic})`} = ${target.vi}`,
        });
      } else {
        sound.playWrong();
        if (!session.reviewAnswers && !ex._retried) {
          session.exercises.push({ ...ex, _retried: true });
        }
        showFeedbackDrawer({
          correct: false,
          title: ENCOURAGE_MESSAGES[Math.floor(Math.random() * ENCOURAGE_MESSAGES.length)],
          detail: `Đáp án đúng là: ${target.en} (${target.vi})`,
        });
      }
    });
  }

  if (ex.type === 'match_pairs') {
    const PAIR_PALETTES = [
      { stroke: '#22C55E', bg: '#ECFDF5', ink: '#15803D' }, // Emerald Green
      { stroke: '#0EA5E9', bg: '#F0F9FF', ink: '#0369A1' }, // Sky Blue
      { stroke: '#F97316', bg: '#FFF7ED', ink: '#C2410C' }, // Warm Orange
      { stroke: '#A855F7', bg: '#FAF5FF', ink: '#7E22CE' }, // Playful Purple
    ];
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const matchBoard = document.getElementById('match-columns');
    const matchSvg = document.getElementById('match-lines-svg');
    let wrongLineTimer = null;
    let activeWrongPair = null;

    const getAnchorCoords = (btn, dotSelector) => {
      if (!matchBoard || !btn) return null;
      const boardRect = matchBoard.getBoundingClientRect();
      const dot = btn.querySelector(dotSelector);
      const rect = (dot || btn).getBoundingClientRect();
      return {
        x: rect.left - boardRect.left + rect.width / 2,
        y: rect.top - boardRect.top + rect.height / 2,
      };
    };

    const buildBezierPath = (p1, p2) => {
      const dx = Math.max(24, Math.abs(p2.x - p1.x) * 0.56);
      return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} C ${(p1.x + dx).toFixed(1)} ${p1.y.toFixed(1)}, ${(p2.x - dx).toFixed(1)} ${p2.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    };

    const renderMatchLines = (animateId = null) => {
      if (!matchBoard || !matchSvg) return;
      const w = matchBoard.clientWidth;
      const h = matchBoard.clientHeight;
      if (!w || !h) return;

      matchSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      matchSvg.innerHTML = '';

      // 1. Draw all confirmed pairs with crisp white separation halo + colorful Bezier string
      for (const pair of session.matchedPairs) {
        const leftBtn = matchBoard.querySelector(`[data-match-left="${pair.id}"]`);
        const rightBtn = matchBoard.querySelector(`[data-match-right="${pair.id}"]`);
        const p1 = getAnchorCoords(leftBtn, '.match-anchor-dot--right');
        const p2 = getAnchorCoords(rightBtn, '.match-anchor-dot--left');
        if (!p1 || !p2) continue;

        const d = buildBezierPath(p1, p2);
        const group = document.createElementNS(SVG_NS, 'g');
        group.setAttribute('class', 'match-line-group');

        const halo = document.createElementNS(SVG_NS, 'path');
        halo.setAttribute('d', d);
        halo.setAttribute('class', 'match-line-halo');

        const strokePath = document.createElementNS(SVG_NS, 'path');
        strokePath.setAttribute('d', d);
        strokePath.setAttribute('class', 'match-line-path');
        strokePath.setAttribute('stroke', pair.palette.stroke);

        const dotStart = document.createElementNS(SVG_NS, 'circle');
        dotStart.setAttribute('cx', p1.x.toFixed(1));
        dotStart.setAttribute('cy', p1.y.toFixed(1));
        dotStart.setAttribute('r', '5.5');
        dotStart.setAttribute('fill', pair.palette.stroke);
        dotStart.setAttribute('stroke', '#ffffff');
        dotStart.setAttribute('stroke-width', '2.2');

        const dotEnd = document.createElementNS(SVG_NS, 'circle');
        dotEnd.setAttribute('cx', p2.x.toFixed(1));
        dotEnd.setAttribute('cy', p2.y.toFixed(1));
        dotEnd.setAttribute('r', '5.5');
        dotEnd.setAttribute('fill', pair.palette.stroke);
        dotEnd.setAttribute('stroke', '#ffffff');
        dotEnd.setAttribute('stroke-width', '2.2');

        group.appendChild(halo);
        group.appendChild(strokePath);
        group.appendChild(dotStart);
        group.appendChild(dotEnd);
        matchSvg.appendChild(group);

        if (animateId === pair.id) {
          const len = strokePath.getTotalLength();
          halo.style.strokeDasharray = `${len}`;
          halo.style.strokeDashoffset = `${len}`;
          strokePath.style.strokeDasharray = `${len}`;
          strokePath.style.strokeDashoffset = `${len}`;
          requestAnimationFrame(() => {
            halo.style.transition = 'stroke-dashoffset 0.36s cubic-bezier(0.22, 1, 0.36, 1)';
            strokePath.style.transition = 'stroke-dashoffset 0.36s cubic-bezier(0.22, 1, 0.36, 1)';
            halo.style.strokeDashoffset = '0';
            strokePath.style.strokeDashoffset = '0';
          });
        }
      }

      // 2. Draw temporary dashed red curve when the user taps a mismatched pair
      if (activeWrongPair) {
        const leftBtn = matchBoard.querySelector(`[data-match-left="${activeWrongPair.leftId}"]`);
        const rightBtn = matchBoard.querySelector(`[data-match-right="${activeWrongPair.rightId}"]`);
        const p1 = getAnchorCoords(leftBtn, '.match-anchor-dot--right');
        const p2 = getAnchorCoords(rightBtn, '.match-anchor-dot--left');
        if (p1 && p2) {
          const d = buildBezierPath(p1, p2);
          const wrongHalo = document.createElementNS(SVG_NS, 'path');
          wrongHalo.setAttribute('d', d);
          wrongHalo.setAttribute('class', 'match-line-halo match-line-halo--wrong');

          const wrongPath = document.createElementNS(SVG_NS, 'path');
          wrongPath.setAttribute('d', d);
          wrongPath.setAttribute('class', 'match-line-wrong');

          matchSvg.appendChild(wrongHalo);
          matchSvg.appendChild(wrongPath);
        }
      }
    };

    if (matchBoard && typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => renderMatchLines());
      ro.observe(matchBoard);
      matchBoard._ro = ro;
    }

    const tryMatch = () => {
      if (!session.selectedLeft || !session.selectedRight) return;
      const leftId = session.selectedLeft;
      const rightId = session.selectedRight;
      const leftBtn = lessonOverlay.querySelector(`[data-match-left="${leftId}"]`);
      const rightBtn = lessonOverlay.querySelector(`[data-match-right="${rightId}"]`);

      if (getActiveWords()[leftId]) recordAnswer(state, leftId, 'read', leftId === rightId);
      if (leftId === rightId) {
        sound.playMatch();
        const palette = PAIR_PALETTES[session.matchedPairs.length % PAIR_PALETTES.length];
        session.matchedIds.add(leftId);
        session.matchedPairs.push({ id: leftId, palette });

        leftBtn.classList.remove('selected');
        rightBtn.classList.remove('selected');
        leftBtn.classList.add('matched');
        rightBtn.classList.add('matched');
        [leftBtn, rightBtn].forEach((el) => {
          el.style.setProperty('--pair-color', palette.stroke);
          el.style.setProperty('--pair-bg', palette.bg);
          el.style.setProperty('--pair-ink', palette.ink);
          el.disabled = true;
        });

        session.selectedLeft = null;
        session.selectedRight = null;
        activeWrongPair = null;
        clearTimeout(wrongLineTimer);
        renderMatchLines(leftId);

        const remaining = ex.wordIds.length - session.matchedIds.size;
        const bar = document.getElementById('match-status-bar');
        if (remaining > 0) {
          bar.textContent = `🎉 Giỏi quá! Còn ${remaining} cặp nữa thôi!`;
        } else {
          session.totalGraded++;
          session.correctGraded++;
          sound.playCorrect();
          setTimeout(() => {
            showFeedbackDrawer({
              correct: true,
              title: 'Bé nối đúng hết tất cả rồi! 🧩🌟',
              detail: 'Trí nhớ của bé siêu đỉnh luôn!',
            });
          }, 420);
        }
      } else {
        sound.playWrong();
        leftBtn.classList.add('wrong-shake');
        rightBtn.classList.add('wrong-shake');
        activeWrongPair = { leftId, rightId };
        renderMatchLines();

        clearTimeout(wrongLineTimer);
        wrongLineTimer = setTimeout(() => {
          leftBtn.classList.remove('wrong-shake', 'selected');
          rightBtn.classList.remove('wrong-shake', 'selected');
          activeWrongPair = null;
          renderMatchLines();
        }, 440);
        session.selectedLeft = null;
        session.selectedRight = null;
      }
    };

    lessonOverlay.querySelectorAll('[data-match-left]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.matchLeft;
        if (session.matchedIds.has(id)) return;
        sound.speak(getSessionWord(id).en);
        session.selectedLeft = session.selectedLeft === id ? null : id;
        lessonOverlay.querySelectorAll('[data-match-left]').forEach((b) =>
          b.classList.toggle('selected', b.dataset.matchLeft === session.selectedLeft)
        );
        tryMatch();
      });
    });

    lessonOverlay.querySelectorAll('[data-match-right]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.matchRight;
        if (session.matchedIds.has(id)) return;
        sound.playTap();
        session.selectedRight = session.selectedRight === id ? null : id;
        lessonOverlay.querySelectorAll('[data-match-right]').forEach((b) =>
          b.classList.toggle('selected', b.dataset.matchRight === session.selectedRight)
        );
        tryMatch();
      });
    });
  }

  if (ex.type === 'word_bank') {
    const tray = document.getElementById('answer-tray');
    const pool = document.getElementById('word-bank-pool');
    const checkBtn = document.getElementById('btn-check-answer');

    const renderTray = () => {
      if (session.bankSelected.length === 0) {
        tray.innerHTML = `<span class="tray-placeholder">Chạm vào các từ bên dưới để ghép câu...</span>`;
        checkBtn.disabled = true;
      } else {
        tray.innerHTML = session.bankSelected
          .map(
            (item) =>
              `<button class="bank-chip bank-chip--tray" data-remove-id="${item.id}">${renderBankWord(item)}</button>`
          )
          .join('');
        checkBtn.disabled = false;
        tray.querySelectorAll('[data-remove-id]').forEach((b) => {
          b.addEventListener('click', () => {
            if (session.checked) return;
            sound.playTap();
            const id = b.dataset.removeId;
            session.bankSelected = session.bankSelected.filter((i) => i.id !== id);
            pool.querySelector(`[data-chip-id="${id}"]`)?.classList.remove('used');
            renderTray();
          });
        });
      }
    };

    pool.querySelectorAll('[data-chip-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (session.checked || btn.classList.contains('used')) return;
        const item = session.bankPool.find((i) => i.id === btn.dataset.chipId);
        if (!item) return;
        sound.speak(item.text);
        btn.classList.add('used');
        session.bankSelected.push(item);
        renderTray();
      });
    });

    checkBtn.addEventListener('click', () => {
      if (session.checked || session.bankSelected.length === 0) return;
      session.checked = true;
      session.totalGraded++;
      const joiner = isZh() || isJa() ? '' : ' ';
      const built = session.bankSelected.map((i) => i.text).join(joiner);
      const target = ex.phrase.tokens.join(joiner);
      const pinyin = isZh() || isJa() ? ex.phrase.tokens.map((text, idx) =>
        ex.phrase.tokenPinyin?.[idx] || tokenReading(text)
      ).join(' ') : '';
      const isCorrect = built.toLowerCase() === target.toLowerCase();

      if (isCorrect) {
        session.correctGraded++;
        sound.playCorrect();
        setTimeout(() => sound.speak(target), 240);
        showFeedbackDrawer({
          correct: true,
          title: 'Bé ghép câu chuẩn quá đi! 🧱🎉',
          detail: `${target} — ${ex.phrase.vi}`,
          pinyin,
        });
      } else {
        sound.playWrong();
        if (!ex._retried) session.exercises.push({ ...ex, _retried: true });
        showFeedbackDrawer({
          correct: false,
          title: 'Sắp đúng rồi bé ơi! Xem câu chuẩn nhé 💪',
          detail: `Câu đúng là: ${target}`,
          pinyin,
        });
      }
    });
  }

  if (ex.type === 'speak') {
    const word = getSessionWord(ex.wordId);
    const finishSpeak = (msg, verified = false) => {
      if (!session || session.speakDone) return;
      session.speakDone = true;
      if (verified) {
        session.totalGraded++;
        session.correctGraded++;
      }
      sound.playCorrect();
      showFeedbackDrawer({
        correct: true,
        title: msg || 'Bé phát âm to và rõ lắm! 🎤🌟',
        detail: `${word.en} ${word.ipa || `(${word.phonetic})`} — ${word.vi}`,
      });
    };

    document.getElementById('btn-speak-manual')?.addEventListener('click', () => {
      finishSpeak('Hoan hô bé đã tự tin đọc to! 🌟');
    });

    document.getElementById('btn-speak-skip')?.addEventListener('click', () => {
      sound.playTap();
      session.index++;
      renderLessonExercise();
    });

    const micBtn = document.getElementById('btn-mic-record');
    if (micBtn) {
      let lessonHolding = false;
      let lessonRec = null;
      let lessonFinal = '';
      let lessonInterim = '';
      let lessonFatal = false;
      let holdStart = 0;

      const statusEl = document.getElementById('speak-status');
      const labelEl = document.getElementById('mic-label');

      session.stopMic = () => {
        lessonHolding = false;
        lessonFatal = true;
        lessonRec?.abort();
        lessonRec = null;
      };
      const launchLessonRec = () => {
        if (!lessonHolding || session?.speakDone) return;
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) {
          finishSpeak();
          return;
        }
        try {
          const rec = new SpeechRec();
          rec.lang = word.lang === 'ja' ? 'ja-JP' : /[\u4e00-\u9fff]/.test(word.en) ? 'zh-CN' : 'en-US';
          rec.continuous = true;
          rec.interimResults = true;
          rec.maxAlternatives = 1;
          lessonRec = rec;

          rec.onresult = (event) => {
            if (lessonRec !== rec) return;
            let seg = '';
            for (let i = 0; i < event.results.length; i++) {
              const alts = Array.from(event.results[i]).map((r) => r.transcript).join(' ');
              seg += ` ${alts}`;
            }
            lessonInterim = seg.trim();
            const firstBest = event.results[event.results.length - 1]?.[0]?.transcript || '';
            if (firstBest && statusEl) {
              statusEl.textContent = `🎙️ Nghe thấy: "${firstBest}"`;
            }
          };

          rec.onerror = (event) => {
            if (lessonRec !== rec) return;
            const errCode = event?.error || '';
            if ((errCode === 'no-speech' || errCode === 'aborted') && lessonHolding) return;
            lessonFatal = true;
            lessonHolding = false;
            lessonRec = null;
            micBtn.classList.remove('recording', 'is-holding');
            if (labelEl) labelEl.textContent = 'Giữ để đọc';
            if (statusEl) {
              statusEl.textContent = 'Không sao đâu! Bé hãy đọc to rồi bấm nút xanh "Bé đã đọc rồi" nhé 🌟';
            }
          };

          rec.onend = () => {
            if (lessonRec !== rec) return;
            lessonRec = null;
            if (lessonFatal || session?.speakDone) return;
            if (lessonInterim) {
              lessonFinal = `${lessonFinal} ${lessonInterim}`.trim();
              lessonInterim = '';
            }
            if (lessonHolding) {
              setTimeout(() => {
                if (lessonHolding) launchLessonRec();
              }, 60);
              return;
            }
            micBtn.classList.remove('recording', 'is-holding');
            if (labelEl) labelEl.textContent = 'Giữ để đọc';
            const said = lessonFinal.toLowerCase().trim();
            const targetClean = word.en.toLowerCase();
            if (!said) {
              if (statusEl) {
                statusEl.textContent =
                  Date.now() - holdStart < 350
                    ? `🎙️ Bé hãy GIỮ CHẶT nút và đọc "${word.en}" rồi mới thả tay nha!`
                    : `✨ Mình Study chưa nghe rõ — bé giữ nút và đọc to "${word.en}" lại nhé!`;
              }
              return;
            }
            const recognized = word.lang === 'ja' ? matchesJapanese(said, word) : matchesSpeech(said, targetClean);
            if (getActiveWords()[ex.wordId]) recordAnswer(state, ex.wordId, 'speak', recognized);
            if (recognized) {
              finishSpeak(`Xuất sắc! Mình Study nghe rõ bé đọc "${word.en}"! 🎤🎉`, true);
            } else {
              if (statusEl) {
                statusEl.textContent = `Mình Study nghe thấy "${lessonFinal.trim()}". Bé giữ nút đọc lại "${word.en}" hoặc bấm nút xanh bên dưới nhé! 🌟`;
              }
              sound.speak(word.en, { slow: true });
            }
          };

          sound.setSession('auto');
          rec.start();
        } catch {
          lessonFatal = true;
          lessonHolding = false;
          lessonRec = null;
          micBtn.classList.remove('recording', 'is-holding');
          if (statusEl) statusEl.textContent = 'Chưa mở được micro. Bé có thể tự đọc nhé!';
        }
      };

      micBtn.addEventListener('contextmenu', (e) => e.preventDefault());
      micBtn.addEventListener('pointerdown', (e) => {
        if (e.button && e.button !== 0) return;
        if (lessonHolding || lessonRec || session?.speakDone) return;
        e.preventDefault();
        try {
          micBtn.setPointerCapture(e.pointerId);
        } catch {}
        sound.stopSpeech();
        lessonHolding = true;
        lessonFatal = false;
        lessonFinal = '';
        lessonInterim = '';
        holdStart = Date.now();
        micBtn.classList.add('recording', 'is-holding');
        if (labelEl) labelEl.textContent = 'Đang nghe... Thả ra';
        if (statusEl) statusEl.textContent = `Giữ nút và đọc to: "${word.en}" nhé!`;
        launchLessonRec();
      });

      const releaseLessonMic = (e) => {
        if (!lessonHolding) return;
        e.preventDefault();
        lessonHolding = false;
        micBtn.classList.remove('recording', 'is-holding');
        if (labelEl) labelEl.textContent = 'Giữ để đọc';
        if (lessonRec) {
          try {
            lessonRec.stop();
          } catch {}
        }
      };
      micBtn.addEventListener('pointerup', releaseLessonMic);
      micBtn.addEventListener('pointercancel', releaseLessonMic);
      micBtn.addEventListener('lostpointercapture', releaseLessonMic);
    }
  }
}

function showFeedbackDrawer({ correct, title, detail, pinyin }) {
  const drawer = document.getElementById('feedback-drawer');
  const footer = document.getElementById('lesson-footer');
  if (footer) footer.classList.add('hidden');
  drawer.classList.remove('hidden');
  drawer.className = `feedback-drawer ${correct ? 'feedback-correct' : 'feedback-wrong'}`;
  drawer.innerHTML = `
    <div class="feedback-content">
      <img src="${correct ? '/assets/images/minh-laugh.jpg' : '/assets/images/minh-think.jpg'}" alt="Mình Study" class="feedback-avatar" />
      <div>
        <div class="feedback-title">${escapeHtml(title)}</div>
        <div class="feedback-detail">${escapeHtml(detail)}</div>
        ${renderLessonPinyin(pinyin)}
      </div>
    </div>
    <button class="btn-3d ${correct ? 'btn-green' : 'btn-coral'} btn-lg btn-block" id="btn-feedback-continue">
      TIẾP TỤC 👉
    </button>
  `;
  document.getElementById('btn-feedback-continue').addEventListener('click', () => {
    sound.playTap();
    session.index++;
    renderLessonExercise();
  });
}

function renderLessonComplete() {
  const { lesson, dailyStudy, totalGraded, correctGraded } = session;
  const accuracy = totalGraded > 0 ? Math.round((correctGraded / totalGraded) * 100) : 100;
  const stars = accuracy >= 85 ? 3 : accuracy >= 60 ? 2 : 1;

  const { completedLessons, learnedWordIds } = getActiveProgress();
  const activeDict = getActiveWords();
  const prev = completedLessons[lesson.id];
  const isFirstTime = !prev;
  const earnedXp = isFirstTime ? lesson.xp : Math.round(lesson.xp * 0.5);

  awardXp(state, earnedXp, 'lesson');
  state.coins = (state.coins || 0) + 15;
  if (state.pet) {
    addPetExp(state.pet, 25);
  }
  if (lesson.smartReview) {
    updateReviews(state, lesson.wordIds, session.reviewAnswers);
  } else {
    completedLessons[lesson.id] = {
      stars: Math.max(stars, prev?.stars || 0),
      bestAccuracy: Math.max(accuracy, prev?.bestAccuracy || 0),
      count: (prev?.count || 0) + 1,
    };

    for (const wId of lesson.wordIds) {
      if (activeDict[wId] && !learnedWordIds.includes(wId)) {
        learnedWordIds.push(wId);
      }
    }

    updateReviews(state, lesson.wordIds.filter(id => activeDict[id]));
  }

  let newSticker = null;
  if (lesson.stickerId && !state.unlockedStickers.includes(lesson.stickerId)) {
    state.unlockedStickers.push(lesson.stickerId);
    newSticker = STICKERS.find((s) => s.id === lesson.stickerId) || null;
  }

  if (dailyStudy) {
    dailyStudy.wordCount = lesson.wordIds.filter(id => activeDict[id]).length;
    dailyStudy.stage = 'game';
  }
  saveState(state);
  sound.playCelebration();
  launchConfetti(3000);
  const completedSession = session;
  setTimeout(() => {
    if (session === completedSession) sound.speak(isJa() ? 'よくできました！' : isZh() ? '你真棒！太厉害了！' : 'Good job! Amazing!');
  }, 450);

  // Find the very next lesson on the learning path so the kid can keep going in one tap
  let nextLesson = null;
  if (!dailyStudy && !lesson.isAiLesson && !lesson.smartReview) {
    const flat = getAllLessonsForLang(getLang());
    const curIdx = flat.findIndex((l) => l.id === lesson.id);
    if (curIdx >= 0 && curIdx < flat.length - 1) nextLesson = flat[curIdx + 1];
  }
  const nextIsNewUnit = Boolean(nextLesson && nextLesson.unitId !== flat_unitIdOf(lesson.id));
  const nextLessonNumber = nextLesson
    ? (getActiveUnits().find((u) => u.id === nextLesson.unitId)?.lessons.findIndex((l) => l.id === nextLesson.id) ?? 0) + 1
    : 0;
  const nextDone = nextLesson ? Boolean(completedLessons[nextLesson.id]) : false;

  lessonOverlay.innerHTML = `
    <div class="complete-screen">
      <div class="complete-hero">
        <img src="/assets/images/minh-jump.jpg" alt="Mình Study chúc mừng bé" class="complete-mascot bounce-slow" />
        <h1 class="complete-title">${lesson.smartReview ? 'Ôn tập xong rồi!' : 'Hoàn thành bài học!'} 🎉</h1>
        <p class="complete-sub">Bé <strong>${escapeHtml(state.kidName)}</strong> siêu giỏi luôn!</p>
        <div class="complete-stars">${'⭐'.repeat(stars)}</div>
      </div>

      <div class="complete-stats">
        <div class="c-stat c-stat--xp">
          <span>Điểm thưởng</span>
          <strong>+${earnedXp} XP ⭐</strong>
        </div>
        <div class="c-stat c-stat--acc">
          <span>Chính xác</span>
          <strong>${accuracy}% 🎯</strong>
        </div>
      </div>

      ${
        newSticker
          ? `
        <div class="new-sticker-banner" style="background:${newSticker.color}">
          <span class="ns-emoji">${newSticker.emoji}</span>
          <div>
            <div class="ns-tag">✨ STICKER MỚI ĐƯỢC MỞ KHÓA!</div>
            <strong>${escapeHtml(newSticker.name)}</strong> (${escapeHtml(newSticker.en)})
          </div>
        </div>
      `
          : ''
      }

      <div class="complete-words-summary">
        <div class="cw-title">Từ vựng bé vừa học:</div>
        <div class="cw-pills">
          ${lesson.wordIds
            .map((id) => {
              const w = getSessionWord(id);
              if (!w) return '';
              const ico = w.photo
                ? `<img src="${w.photo}" alt="${escapeHtml(w.en)}" class="cw-pill-photo" />`
                : `<span>${w.emoji}</span>`;
              return `<button class="cw-pill" data-cw-speak="${escapeHtml(w.en)}">${ico} <span>${escapeHtml(w.en)}${renderLessonPinyin(w.pinyin)}</span></button>`;
            })
            .join('')}
        </div>
      </div>

      ${
        nextLesson
          ? `
        <button type="button" class="next-lesson-card" id="btn-complete-next-card" style="--nl-color:${nextLesson.unitColor || 'var(--green)'}">
          <span class="nl-icon">${nextLesson.icon || '⭐'}</span>
          <span class="nl-text">
            <span class="nl-tag">${nextIsNewUnit ? `🎉 MỞ KHÓA CHẶNG ${nextLesson.unitNumber}!` : `BÀI TIẾP THEO • CHẶNG ${nextLesson.unitNumber}`}</span>
            <strong class="nl-title">Bài ${nextLessonNumber}: ${escapeHtml(nextLesson.title)}</strong>
            ${nextDone ? `<span class="nl-sub">✓ Bé đã học rồi — ôn lại nha!</span>` : `<span class="nl-sub">+${nextLesson.xp || 10} XP đang chờ bé nè!</span>`}
          </span>
          <span class="nl-play">▶</span>
        </button>
      `
          : ''
      }

      <div class="complete-actions">
        ${dailyStudy ? `<button type="button" class="btn-3d btn-green btn-lg btn-block" id="btn-daily-study-game">
          Chơi 1 vòng · ${escapeHtml(games[dailyStudy.game].title)}
        </button>` : ''}
        ${
          nextLesson
            ? `<button class="btn-3d btn-green btn-lg btn-block" id="btn-complete-next">HỌC TIẾP BÀI ${nextLessonNumber} ▶</button>`
            : ''
        }
        <div class="complete-actions-row">
          <button class="btn-3d ${nextLesson ? 'btn-white' : 'btn-green btn-lg'} btn-block" id="btn-complete-home">
            ${lesson.isAiLesson ? 'VỀ STUDIO ẢNH AI 📸' : nextLesson ? '🏠 LỘ TRÌNH' : 'VỀ LỘ TRÌNH HỌC 🏠'}
          </button>
          <button class="btn-3d btn-yellow btn-block" id="btn-complete-cert">
            🏆 KHOE GIẤY KHEN
          </button>
        </div>
      </div>
    </div>
  `;

  lessonOverlay.querySelectorAll('[data-cw-speak]').forEach((btn) => {
    btn.addEventListener('click', () => sound.speak(btn.dataset.cwSpeak));
  });

  document.getElementById('btn-complete-cert')?.addEventListener('click', () => {
    sound.playTap();
    openCertificateModal({
      state,
      avatar: getAvatar(state.avatarId),
      sound,
      launchConfetti,
      modalOverlay,
      closeModal,
    });
  });

  document.getElementById('btn-complete-home').addEventListener('click', () => {
    sound.playTap();
    exitLesson();
  });

  document.getElementById('btn-daily-study-game')?.addEventListener('click', () => openDailyStudy(dailyStudy));

  const goNext = () => {
    if (!nextLesson) return;
    sound.playTap();
    sound.stopSpeech();
    startLesson(nextLesson.id);
  };
  document.getElementById('btn-complete-next')?.addEventListener('click', goNext);
  document.getElementById('btn-complete-next-card')?.addEventListener('click', goNext);
}

function flat_unitIdOf(lessonId) {
  return getAllLessonsForLang(getLang()).find((l) => l.id === lessonId)?.unitId || null;
}

// ============================================================
// Android / Mobile Hardware Back Button Navigation Guard
// Prevents Android Back from exiting Mình Study immediately:
// Modal -> Lesson/Studio Overlay -> Previous/Home Tab -> Double-Back Toast to Exit
// ============================================================
const backNav = {
  handlingPop: false,
  suppressPopCount: 0,
  exitConfirmPending: false,
  exitTimer: null,
  tabStack: [],
  lastTab: currentTab,
  modalWasOpen: false,
  overlayWasOpen: false,
};

function showExitToast(msg = 'Bấm quay lại thêm lần nữa để thoát Mình Study') {
  let toast = document.getElementById('back-exit-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'back-exit-toast';
    toast.className = 'back-exit-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('visible');
}

function hideExitToast() {
  const toast = document.getElementById('back-exit-toast');
  if (toast) toast.classList.remove('visible');
}

function pushBackLayer(layer, extra = {}) {
  if (backNav.handlingPop) return;
  try {
    window.history.pushState({ msApp: true, layer, ...extra }, '', window.location.href);
  } catch {}
}

function ensureBackGuard() {
  if (backNav.exitConfirmPending) return;
  try {
    if (!window.history.state?.msApp) {
      window.history.pushState({ msApp: true, layer: 'guard' }, '', window.location.href);
    }
  } catch {}
}

function popOwnedLayer(layer) {
  if (backNav.handlingPop) return;
  try {
    if (window.history.state?.msApp && window.history.state?.layer === layer) {
      backNav.suppressPopCount += 1;
      window.history.back();
    }
  } catch {}
}

function initAndroidBackNavigation() {
  try {
    if (!window.history.state?.msRoot && !window.history.state?.msApp) {
      window.history.replaceState({ msRoot: true }, '', window.location.href);
    }
    if (!window.history.state?.msApp) {
      window.history.pushState({ msApp: true, layer: 'guard' }, '', window.location.href);
    }
  } catch {}

  // Ensure user-gesture-activated history entry so Android Chrome never skips it
  window.addEventListener(
    'pointerdown',
    () => {
      if (backNav.exitConfirmPending) {
        clearTimeout(backNav.exitTimer);
        backNav.exitConfirmPending = false;
        hideExitToast();
      }
      ensureBackGuard();
    },
    { passive: true }
  );

  // Automatically track any modal or fullscreen studio/lesson overlay opening/closing
  const watchOverlay = (el, layerName, flagKey) => {
    const obs = new MutationObserver(() => {
      const isOpen = !el.classList.contains('hidden');
      if (isOpen === backNav[flagKey]) return;
      backNav[flagKey] = isOpen;
      if (isOpen) {
        pushBackLayer(layerName);
      } else {
        popOwnedLayer(layerName);
      }
    });
    obs.observe(el, { attributes: true, attributeFilter: ['class'] });
  };
  watchOverlay(modalOverlay, 'modal', 'modalWasOpen');
  watchOverlay(lessonOverlay, 'overlay', 'overlayWasOpen');

  window.addEventListener('popstate', () => {
    if (backNav.suppressPopCount > 0) {
      backNav.suppressPopCount -= 1;
      return;
    }

    backNav.handlingPop = true;
    try {
      // 1. Close active modal (Guidebook, Chest, Certificate, Profile Edit, Voice Settings...)
      if (!modalOverlay.classList.contains('hidden')) {
        closeModal();
        backNav.modalWasOpen = false;
        ensureBackGuard();
        return;
      }

      // 2. Close active Lesson Player or Wonderland Studio (Pet, Hunt, Bedtime Story, Phonics/Karaoke)
      if (!lessonOverlay.classList.contains('hidden')) {
        if (session) {
          exitLesson();
        } else {
          const wlCloseBtn = document.getElementById('wl-close');
          if (wlCloseBtn) {
            wlCloseBtn.click();
          } else {
            sound.stopSpeech();
            lessonOverlay.classList.add('hidden');
            lessonOverlay.innerHTML = '';
            render();
          }
        }
        backNav.overlayWasOpen = false;
        ensureBackGuard();
        return;
      }

      // 3. Navigate back from sub-tabs (Tập nói, AI Ảnh, Từ vựng, Bé yêu) to previous/Home tab
      if (state.onboarded && currentTab !== 'learn') {
        stopTalkMic();
        sound.stopSpeech();
        const prevTab = backNav.tabStack.pop() || 'learn';
        currentTab = prevTab === currentTab ? 'learn' : prevTab;
        backNav.lastTab = currentTab;
        render();
        ensureBackGuard();
        return;
      }

      // 4. Already on Home tab: Double-Back-to-Exit with toast so Android never exits accidentally!
      if (!backNav.exitConfirmPending) {
        backNav.exitConfirmPending = true;
        showExitToast('👆 Bấm quay lại lần nữa để thoát Mình Study');
        clearTimeout(backNav.exitTimer);
        backNav.exitTimer = setTimeout(() => {
          backNav.exitConfirmPending = false;
          hideExitToast();
          ensureBackGuard();
        }, 2200);
      }
    } finally {
      setTimeout(() => {
        backNav.handlingPop = false;
      }, 0);
    }
  });
}

// Track tab changes inside render() so every tab switch supports Android Back cleanly
function syncBackTabHistory() {
  if (!backNav.initialized) return;
  if (state.onboarded && currentTab !== backNav.lastTab && !backNav.handlingPop) {
    if (currentTab === 'learn') {
      backNav.tabStack = [];
    } else {
      if (backNav.tabStack[backNav.tabStack.length - 1] !== backNav.lastTab) {
        backNav.tabStack.push(backNav.lastTab);
        if (backNav.tabStack.length > 6) backNav.tabStack.shift();
      }
      pushBackLayer('tab', { tab: currentTab });
    }
    backNav.lastTab = currentTab;
  }
}

// ============================================================
// Bottom Nav Events & Boot
// ============================================================
window.addEventListener('blur', () => {
  if (talkState.isHolding) releaseHoldTalkMic();
});

document.querySelectorAll('#bottom-nav .nav-item').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    if (tab === currentTab) return;
    if (isJa()) sound.stopSpeech();
    stopTalkMic();
    sound.playTap();
    currentTab = tab;
    render();
  });
});

initAndroidBackNavigation();
backNav.initialized = true;
render();
warmStartupVideos(WORDS, [
  MINH_LAUGH_VIDEO,
  PET_LV1_VIDEOS[state.pet?.species || 'puppy'],
]);
