// ============================================================
// Mình Study 3.0 Wonderland Studios
// #1 Camera AI Scavenger Hunt
// #2 Virtual Pet Care & Dress-Up Shop
// #3 Personalized AI Bilingual Bedtime Story
// #4 Interactive Phonics A-Z & Sing-Along Karaoke
// #5 Shareable Zalo / Facebook Achievement Certificate
// ============================================================

import { awardXp, getLangProgress } from './storage.js';
import { WORDS } from './curriculum.js';
import { getAllLessonsForLang, WORDS_ZH, getWordsForLang, renderTonePinyinHtml } from './curriculumZh.js';
import { SVG_ICONS } from './icons.js';
import { compressImageFile } from './aiPhoto.js';
import { PHONICS_DECK, KARAOKE_SONGS, KARAOKE_CATEGORIES } from './phonicsData.js';
import { FOUR_TONES_DEMO, PINYIN_DECK, KARAOKE_SONGS_ZH } from './phonicsDataZh.js';
import { CLASSIC_STORIES } from './storyLibrary.js';
import { CLASSIC_STORIES_ZH } from './storyLibraryZh.js';
import { renderCertificateDataUrl, shareOrDownloadCertificate } from './certificate.js';
import { renderMotionClip, preloadVideoUrls } from './videoCache.js';

export const PET_LV1_VIDEOS = {
  puppy: '/assets/video/pet-puppy.mp4?v=48',
  kitten: '/assets/video/pet-kitten.mp4?v=48',
  dragon: '/assets/video/pet-dragon.mp4?v=48',
  bunny: '/assets/video/pet-bunny.mp4?v=48',
};

export const PET_SPECIES = [
  { id: 'puppy', name: 'Cún Bông', en: 'Puppy', img: '/assets/images/pet-puppy.jpg', bg: '#FFF4CC', line: 'Woof woof! I love learning with you!' },
  { id: 'kitten', name: 'Mèo Kem', en: 'Kitten', img: '/assets/images/pet-kitten.jpg?v=39', bg: '#FFE5F1', line: 'Meow! You are so smart!' },
  { id: 'dragon', name: 'Rồng Nhí', en: 'Dragon', img: '/assets/images/pet-dragon.jpg?v=39', bg: '#DFF6FF', line: 'Yay! Let us fly and learn English!' },
  { id: 'bunny', name: 'Thỏ Trắng', en: 'Bunny', img: '/assets/images/pet-bunny.jpg?v=39', bg: '#F2E7FF', line: 'Hop hop! Good job my friend!' },
];

// 4-Stage Pet Growth & Outfit Evolution Roadmap (Unlocks every 5 levels: Lv.1 -> Lv.5 -> Lv.10 -> Lv.15)
export const PET_EVOLUTION_STAGES = [
  {
    stage: 1,
    minLevel: 1,
    sizeLabel: 'Nhỏ xíu',
    titleBySpecies: {
      puppy: 'Cún Con Tí Hon',
      kitten: 'Mèo Con Bé Bỏng',
      dragon: 'Rồng Nhí Mới Nở',
      bunny: 'Thỏ Con Tí Hon',
    },
    outfitDesc: 'Bộ lông bông mềm đáng yêu',
    badge: '🐾',
    imgBySpecies: {
      puppy: '/assets/images/pet-puppy.jpg',
      kitten: '/assets/images/pet-kitten.jpg?v=39',
      dragon: '/assets/images/pet-dragon.jpg?v=39',
      bunny: '/assets/images/pet-bunny.jpg?v=39',
    },
    enCheer: 'Hi! Feed me and learn English so I can grow big!',
  },
  {
    stage: 2,
    minLevel: 5,
    sizeLabel: 'Cỡ vừa',
    titleBySpecies: {
      puppy: 'Cún Thiếu Nhi',
      kitten: 'Mèo Thiếu Nhi',
      dragon: 'Rồng Thiếu Nhi',
      bunny: 'Thỏ Thiếu Nhi',
    },
    outfitDesc: '🧢 Nón đỏ & Khăn quàng xanh',
    badge: '🧢',
    imgBySpecies: {
      puppy: '/assets/images/pet-puppy-lv5.jpg',
      kitten: '/assets/images/pet-kitten-lv5.jpg?v=39',
      dragon: '/assets/images/pet-dragon-lv5.jpg?v=39',
      bunny: '/assets/images/pet-bunny-lv5.jpg?v=39',
    },
    enCheer: 'Wow! I grew bigger! Look at my red cap and blue scarf!',
  },
  {
    stage: 3,
    minLevel: 10,
    sizeLabel: 'Khỏe khoắn',
    titleBySpecies: {
      puppy: 'Cún Khám Phá',
      kitten: 'Mèo Khám Phá',
      dragon: 'Rồng Khám Phá',
      bunny: 'Thỏ Khám Phá',
    },
    outfitDesc: '🧥 Áo khoác & Balo thám hiểm',
    badge: '🎒',
    imgBySpecies: {
      puppy: '/assets/images/pet-puppy-lv10.jpg',
      kitten: '/assets/images/pet-kitten-lv10.jpg?v=39',
      dragon: '/assets/images/pet-dragon-lv10.jpg?v=39',
      bunny: '/assets/images/pet-bunny-lv10.jpg?v=39',
    },
    enCheer: 'Awesome! I am a cool explorer with my red jacket!',
  },
  {
    stage: 4,
    minLevel: 15,
    sizeLabel: 'Trưởng thành',
    titleBySpecies: {
      puppy: 'Cún Siêu Anh Hùng',
      kitten: 'Mèo Siêu Anh Hùng',
      dragon: 'Rồng Siêu Anh Hùng',
      bunny: 'Thỏ Siêu Anh Hùng',
    },
    outfitDesc: '👑 Vương miện & Áo choàng siêu nhân',
    badge: '👑',
    imgBySpecies: {
      puppy: '/assets/images/pet-puppy-lv15.jpg',
      kitten: '/assets/images/pet-kitten-lv15.jpg?v=39',
      dragon: '/assets/images/pet-dragon-lv15.jpg?v=39',
      bunny: '/assets/images/pet-bunny-lv15.jpg?v=39',
    },
    enCheer: 'Hooray! I am a superstar hero with my golden crown!',
  },
];

export function expForLevel(level) {
  return Math.max(1, Number(level) || 1) * 50;
}

export function getExpNeededToReachLevel(currentLevel, currentExp, targetLevel) {
  const lvl = Math.max(1, Number(currentLevel) || 1);
  const exp = Math.max(0, Number(currentExp) || 0);
  if (lvl >= targetLevel) return 0;
  let total = 0;
  for (let l = lvl; l < targetLevel; l++) {
    total += expForLevel(l);
  }
  return Math.max(0, total - exp);
}

export function getPetStageImage(speciesId, stageObj) {
  if (stageObj?.imgBySpecies?.[speciesId]) return stageObj.imgBySpecies[speciesId];
  return getPetMeta(speciesId).img;
}

export function getPetEvolutionInfo(pet = {}) {
  const species = pet.species || 'puppy';
  const level = Math.max(1, Number(pet.level) || 1);
  const exp = Math.max(0, Number(pet.exp) || 0);

  let currentIdx = 0;
  for (let i = 0; i < PET_EVOLUTION_STAGES.length; i++) {
    if (level >= PET_EVOLUTION_STAGES[i].minLevel) currentIdx = i;
  }

  const currentStage = PET_EVOLUTION_STAGES[currentIdx];
  const nextStage = PET_EVOLUTION_STAGES[currentIdx + 1] || null;
  const currentTitle = currentStage.titleBySpecies[species] || currentStage.titleBySpecies.puppy;
  const currentImg = getPetStageImage(species, currentStage);
  const currentVideo = currentStage.stage === 1 ? (PET_LV1_VIDEOS[species] || '') : '';

  let nextTitle = '';
  let nextImg = '';
  let expToNextStage = 0;
  let levelsToNextStage = 0;
  let stagePct = 100;

  if (nextStage) {
    nextTitle = nextStage.titleBySpecies[species] || nextStage.titleBySpecies.puppy;
    nextImg = getPetStageImage(species, nextStage);
    expToNextStage = getExpNeededToReachLevel(level, exp, nextStage.minLevel);
    levelsToNextStage = Math.max(0, nextStage.minLevel - level);
    const totalSpanExp = getExpNeededToReachLevel(currentStage.minLevel, 0, nextStage.minLevel);
    const earnedInSpan = Math.max(0, totalSpanExp - expToNextStage);
    stagePct = totalSpanExp > 0 ? Math.min(100, Math.round((earnedInSpan / totalSpanExp) * 100)) : 0;
  }

  return {
    currentIdx,
    currentStage,
    currentTitle,
    currentImg,
    currentVideo,
    nextStage,
    nextTitle,
    nextImg,
    expToNextStage,
    levelsToNextStage,
    stagePct,
    stages: PET_EVOLUTION_STAGES.map((st) => ({
      ...st,
      title: st.titleBySpecies[species] || st.titleBySpecies.puppy,
      img: getPetStageImage(species, st),
      unlocked: level >= st.minLevel,
      expRemaining: getExpNeededToReachLevel(level, exp, st.minLevel),
    })),
  };
}

const PET_MIN_STAT = 25; // Never drops below 25% so toddlers never feel sad
const HUNGER_DECAY_PER_HOUR = 4; // -4% per hour
const MOOD_DECAY_PER_HOUR = 3; // -3% per hour

/**
 * Gently decays pet hunger & mood based on real elapsed time since lastCareAt.
 * Returns true if any stat changed (caller should saveState).
 */
export function syncPetNeeds(pet, now = Date.now()) {
  if (!pet) return false;
  if (!pet.lastCareAt || typeof pet.lastCareAt !== 'number' || pet.lastCareAt > now) {
    pet.lastCareAt = now;
    return true;
  }
  const elapsedMs = now - pet.lastCareAt;
  const elapsedHours = elapsedMs / 3600000;
  if (elapsedHours < 0.25) return false; // Check every 15+ minutes

  const hungerDrop = Math.floor(elapsedHours * HUNGER_DECAY_PER_HOUR);
  const moodDrop = Math.floor(elapsedHours * MOOD_DECAY_PER_HOUR);
  if (hungerDrop <= 0 && moodDrop <= 0) return false;

  const prevHunger = typeof pet.hunger === 'number' ? pet.hunger : 82;
  const prevMood = typeof pet.mood === 'number' ? pet.mood : 88;
  pet.hunger = Math.max(PET_MIN_STAT, prevHunger - hungerDrop);
  pet.mood = Math.max(PET_MIN_STAT, prevMood - moodDrop);

  // Advance timestamp by exact hours consumed (keeping fractional remainder cleanly)
  const hoursConsumed = Math.max(
    hungerDrop / HUNGER_DECAY_PER_HOUR,
    moodDrop / MOOD_DECAY_PER_HOUR
  );
  pet.lastCareAt = Math.min(now, Math.round(pet.lastCareAt + hoursConsumed * 3600000));
  return pet.hunger !== prevHunger || pet.mood !== prevMood;
}

export function isPetHappyBonus(pet) {
  if (!pet) return false;
  return (pet.hunger || 0) >= 80 && (pet.mood || 0) >= 80;
}

export function addPetExp(pet, amount) {
  if (!pet || !amount) return { actualExp: 0, bonusApplied: false, leveledUp: false, evolvedStage: null };
  syncPetNeeds(pet);
  const bonusApplied = isPetHappyBonus(pet);
  const actualExp = bonusApplied ? Math.round(amount * 1.2) : amount;
  const prevInfo = getPetEvolutionInfo(pet);
  pet.exp = (pet.exp || 0) + actualExp;
  let leveledUp = false;
  while (pet.exp >= expForLevel(pet.level)) {
    pet.exp -= expForLevel(pet.level);
    pet.level = (pet.level || 1) + 1;
    leveledUp = true;
  }
  const nextInfo = getPetEvolutionInfo(pet);
  const evolvedStage =
    nextInfo.currentIdx > prevInfo.currentIdx ? nextInfo.currentStage : null;
  return { actualExp, bonusApplied, leveledUp, evolvedStage, nextInfo };
}

export const PET_FOODS = [
  { id: 'apple', emoji: '🍎', name: 'Táo đỏ', cost: 5, hunger: 18, mood: 8, exp: 12, en: 'Yummy apple!' },
  { id: 'milk', emoji: '🥛', name: 'Sữa ấm', cost: 8, hunger: 25, mood: 12, exp: 18, en: 'Fresh milk! Thank you!' },
  { id: 'cake', emoji: '🎂', name: 'Bánh kem', cost: 12, hunger: 35, mood: 25, exp: 28, en: 'Yummy birthday cake!' },
];

export const PET_ACCESSORIES = [
  { id: 'bow', slot: 'hat', emoji: '🎀', name: 'Nơ hồng', cost: 15 },
  { id: 'cap', slot: 'hat', emoji: '🧢', name: 'Nón thể thao', cost: 20 },
  { id: 'crown', slot: 'hat', emoji: '👑', name: 'Vương miện', cost: 25 },
  { id: 'glasses', slot: 'acc', emoji: '🕶️', name: 'Kính râm ngầu', cost: 20 },
  { id: 'star', slot: 'acc', emoji: '⭐', name: 'Huy hiệu sao', cost: 25 },
  { id: 'cape', slot: 'acc', emoji: '🦸', name: 'Áo choàng siêu nhân', cost: 35 },
];

const HUNT_POOL_IDS = [
  'cup', 'shoe', 'book', 'spoon', 'hat', 'chair', 'apple', 'bed',
  'pencil', 'bag', 'shirt', 'door', 'clock', 'flower', 'glasses', 'ball',
];

const STORY_THEMES = [
  { id: 'ocean', emoji: '🌊', title: 'Đại Dương', sub: 'Cá heo & rùa biển', bg: 'linear-gradient(135deg, #0284c7, #38bdf8)' },
  { id: 'space', emoji: '🚀', title: 'Cung Trăng', sub: 'Tên lửa & ngôi sao', bg: 'linear-gradient(135deg, #4338ca, #818cf8)' },
  { id: 'forest', emoji: '🌳', title: 'Khu Rừng', sub: 'Thỏ trắng & hoa thơm', bg: 'linear-gradient(135deg, #15803d, #4ade80)' },
  { id: 'rainbow', emoji: '🌈', title: 'Cầu Vồng', sub: 'Mây trắng & bong bóng', bg: 'linear-gradient(135deg, #db2777, #f472b6)' },
];

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function getPetMeta(speciesId) {
  return PET_SPECIES.find((p) => p.id === speciesId) || PET_SPECIES[0];
}

// ============================================================
// Feature #2: Virtual Pet Care & Dress-Up Studio
// ============================================================
export function openPetStudio({ state, saveState, sound, launchConfetti, overlay, onClose }) {
  let petTab = 'care'; // 'care' | 'evo' | 'shop' | 'species'
  let floatFeedback = '';
  preloadVideoUrls(Object.values(PET_LV1_VIDEOS));

  function renderPet() {
    const pet = state.pet;
    if (syncPetNeeds(pet)) saveState(state);
    const sp = getPetMeta(pet.species);
    const evo = getPetEvolutionInfo(pet);
    const happyBonus = isPetHappyBonus(pet);
    const hatItem = PET_ACCESSORIES.find((a) => a.id === pet.equippedHat);
    const accItem = PET_ACCESSORIES.find((a) => a.id === pet.equippedAcc);
    const needExp = expForLevel(pet.level);
    const expPct = Math.min(100, Math.round(((pet.exp || 0) / needExp) * 100));

    let careBannerHtml = `<div class="pet-tap-tip">Chạm vào <strong>${escapeHtml(pet.name)}</strong> để cưng nựng &amp; nghe nói Tiếng Anh nha! 💖</div>`;
    if (pet.hunger < 55) {
      careBannerHtml = `<div class="pet-care-banner pet-care-banner--hungry">🍎 <strong>${escapeHtml(pet.name)}</strong> hơi đói bụng rồi nè — cho ăn để bạn ấy mau lớn nha!</div>`;
    } else if (pet.mood < 55) {
      careBannerHtml = `<div class="pet-care-banner pet-care-banner--lonely">💖 <strong>${escapeHtml(pet.name)}</strong> nhớ bé quá — chạm vuốt ve bạn ấy cho vui nha!</div>`;
    } else if (happyBonus) {
      careBannerHtml = `<div class="pet-care-banner pet-care-banner--happy">✨ <strong>${escapeHtml(pet.name)}</strong> đang no căng &amp; siêu vui — thưởng <strong>+20% EXP</strong>!</div>`;
    }

    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="lesson-shell wonderland-shell">
        <div class="wl-topbar">
          <button class="lesson-close-btn" id="wl-close">✕</button>
          <div class="wl-topbar-title">🐾 Thú Cưng Mình Study</div>
          <div class="wl-coin-pill">🪙 <strong>${state.coins || 0}</strong></div>
        </div>

        <div class="wl-scroll">
          <!-- Interactive 3D Pet Stage -->
          <div class="pet-stage-card" style="background: radial-gradient(circle at 50% 25%, #ffffff 0%, ${sp.bg} 100%)">
            <div class="pet-stage-top">
              <span class="pet-level-badge">${evo.currentStage.badge} Lv.${pet.level} • ${escapeHtml(evo.currentTitle)}</span>
              <button class="pet-rename-btn" id="btn-pet-rename">✏️ ${escapeHtml(pet.name)}</button>
            </div>

            <button type="button" class="pet-avatar-stage" id="btn-pet-hug" title="Chạm để cưng nựng bé thú cưng!">
              ${hatItem ? `<span class="pet-wear pet-wear--hat" data-species="${pet.species}" data-hat="${hatItem.id}">${hatItem.emoji}</span>` : ''}
              ${
                evo.currentVideo
                  ? renderMotionClip(evo.currentVideo, evo.currentImg, 'pet-main-photo pet-main-video', evo.currentTitle)
                  : `<img src="${evo.currentImg}" alt="${escapeHtml(evo.currentTitle)}" class="pet-main-photo" />`
              }
              ${accItem ? `<span class="pet-wear pet-wear--acc" data-species="${pet.species}" data-acc="${accItem.id}">${accItem.emoji}</span>` : ''}
              ${floatFeedback ? `<span class="pet-float-pop">${floatFeedback}</span>` : ''}
            </button>
            ${careBannerHtml}

            <!-- Next 5-Level Evolution Countdown Banner -->
            ${
              evo.nextStage
                ? `
              <button type="button" class="pet-evo-teaser" id="btn-pet-open-evo">
                <div class="pet-evo-thumb-wrap">
                  <img src="${evo.nextImg}" alt="${escapeHtml(evo.nextTitle)}" class="pet-evo-thumb-img" />
                  <span class="pet-evo-lock">🔒</span>
                </div>
                <div class="pet-evo-teaser-body">
                  <div class="pet-evo-teaser-top">
                    <strong>Sắp mở khóa: ${escapeHtml(evo.nextTitle)} (Lv.${evo.nextStage.minLevel})</strong>
                    <span class="pet-evo-chevron">Xem lộ trình ▶</span>
                  </div>
                  <div class="pet-evo-outfit-hint">${escapeHtml(evo.nextStage.outfitDesc)}</div>
                  <div class="pet-evo-bar-row">
                    <div class="pet-bar pet-bar--evo"><div class="pet-bar-fill pet-bar-fill--purple" style="width:${Math.max(6, evo.stagePct)}%"></div></div>
                    <span class="pet-evo-left">Còn <strong>${evo.expToNextStage} EXP</strong></span>
                  </div>
                </div>
              </button>
            `
                : `
              <div class="pet-evo-max-pill">👑 ${escapeHtml(pet.name)} đã tiến hóa tối đa — ${escapeHtml(evo.currentTitle)}!</div>
            `
            }

            <div class="pet-meters">
              <div class="pet-meter">
                <span>🍎 No bụng</span>
                <div class="pet-bar"><div class="pet-bar-fill pet-bar-fill--green" style="width:${pet.hunger}%"></div></div>
                <strong>${pet.hunger}%</strong>
              </div>
              <div class="pet-meter">
                <span>💖 Vui vẻ</span>
                <div class="pet-bar"><div class="pet-bar-fill pet-bar-fill--pink" style="width:${pet.mood}%"></div></div>
                <strong>${pet.mood}%</strong>
              </div>
              <div class="pet-meter">
                <span>⭐ Cấp ${pet.level}→${pet.level + 1}</span>
                <div class="pet-bar"><div class="pet-bar-fill pet-bar-fill--gold" style="width:${Math.max(8, expPct)}%"></div></div>
                <strong>${pet.exp}/${needExp}</strong>
              </div>
            </div>
          </div>

          <!-- Pet Sub-tabs -->
          <div class="wl-subtabs wl-subtabs--4">
            <button class="wl-subtab ${petTab === 'care' ? 'active' : ''}" data-ptab="care">🍎 Cho ăn</button>
            <button class="wl-subtab ${petTab === 'evo' ? 'active' : ''}" data-ptab="evo">🌟 Lộ trình</button>
            <button class="wl-subtab ${petTab === 'shop' ? 'active' : ''}" data-ptab="shop">👑 Phụ kiện</button>
            <button class="wl-subtab ${petTab === 'species' ? 'active' : ''}" data-ptab="species">🐾 Đổi bạn</button>
          </div>

          ${
            petTab === 'care'
              ? `
            <div class="pet-food-grid">
              ${PET_FOODS.map(
                (f) => `
                <button type="button" class="pet-food-card" data-feed-id="${f.id}">
                  <span class="pet-food-emoji">${f.emoji}</span>
                  <strong>${escapeHtml(f.name)}</strong>
                  <span class="pet-food-exp">+${f.exp} EXP</span>
                  <span class="pet-price-tag">🪙 ${f.cost}</span>
                </button>
              `
              ).join('')}
            </div>
            <div class="wl-tip-note pet-earn-guide">
              <div class="pet-earn-title">💡 Cách kiếm EXP &amp; Xu nuôi <strong>${escapeHtml(pet.name)}</strong> mau lớn:</div>
              <ul class="pet-earn-list">
                <li>
                  <span>📚 Học xong mỗi bài</span>
                  <span class="pet-earn-pills">
                    <span class="pet-earn-pill pet-earn-pill--exp">+25 EXP</span>
                    <span class="pet-earn-pill pet-earn-pill--coin">+15 🪙</span>
                  </span>
                </li>
                <li>
                  <span>🔎 Săn đồ AI</span>
                  <span class="pet-earn-pills">
                    <span class="pet-earn-pill pet-earn-pill--coin">+15 🪙</span>
                  </span>
                </li>
                <li>
                  <span>📚 Truyện cổ tích</span>
                  <span class="pet-earn-pills">
                    <span class="pet-earn-pill pet-earn-pill--coin">+10 🪙</span>
                  </span>
                </li>
              </ul>
              <div class="pet-earn-foot">
                <div>🎁 Tự mở trang phục mới ở <strong>Lv.5 • Lv.10 • Lv.15</strong> nha!</div>
                <div class="pet-earn-sub">✨ Giữ No bụng &amp; Vui vẻ <strong>≥ 80%</strong> để được thưởng <strong>+20% EXP</strong> (giảm nhẹ theo giờ thật).</div>
              </div>
            </div>
          `
              : petTab === 'evo'
              ? `
            <div class="pet-evo-roadmap">
              <div class="pet-evo-road-head">
                <strong>🌟 Lộ trình trưởng thành của ${escapeHtml(pet.name)}</strong>
                <small>Mỗi 5 cấp độ sẽ lớn hơn & mở khóa bộ trang phục 3D siêu xinh!</small>
              </div>
              <div class="pet-evo-grid">
                ${evo.stages
                  .map((st, idx) => {
                    const isCurrent = idx === evo.currentIdx;
                    const isNext = evo.nextStage && st.stage === evo.nextStage.stage;
                    return `
                      <div class="pet-evo-card ${st.unlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''} ${isNext ? 'next-up' : ''}">
                        <div class="pet-evo-card-top">
                          <span class="pet-evo-lv-pill">Lv.${st.minLevel}${st.stage === 4 ? '+' : ''}</span>
                          <span class="pet-evo-size-tag">${escapeHtml(st.sizeLabel)}</span>
                        </div>
                        <div class="pet-evo-photo-box">
                          <img src="${st.img}" alt="${escapeHtml(st.title)}" class="pet-evo-photo" />
                          ${!st.unlocked ? `<span class="pet-evo-photo-lock">🔒 Lv.${st.minLevel}</span>` : ''}
                          ${isCurrent ? `<span class="pet-evo-now-tag">⭐ Hiện tại</span>` : ''}
                        </div>
                        <strong class="pet-evo-title">${escapeHtml(st.title)}</strong>
                        <small class="pet-evo-outfit">${escapeHtml(st.outfitDesc)}</small>
                        <div class="pet-evo-status ${st.unlocked ? 'done' : 'need'}">
                          ${
                            st.unlocked
                              ? '✓ Đã mở khóa'
                              : `Còn <strong>${st.expRemaining} EXP</strong> nữa`
                          }
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
              <p class="wl-tip-note">🎯 Cách kiếm EXP nhanh nhất: Học xong 1 bài (+25 EXP) • Cho ăn Bánh kem (+28 EXP) • Cho uống Sữa ấm (+18 EXP)!</p>
            </div>
          `
              : petTab === 'shop'
              ? `
            <div class="pet-shop-grid">
              ${PET_ACCESSORIES.map((item) => {
                const owned = (pet.ownedItems || []).includes(item.id);
                const equipped = pet.equippedHat === item.id || pet.equippedAcc === item.id;
                return `
                  <button type="button" class="pet-shop-card ${equipped ? 'equipped' : ''}" data-acc-id="${item.id}">
                    <span class="pet-shop-emoji">${item.emoji}</span>
                    <strong>${escapeHtml(item.name)}</strong>
                    <span class="pet-price-tag ${owned ? 'owned' : ''}">
                      ${equipped ? '✓ Đang đeo' : owned ? 'Đeo ngay' : `🪙 ${item.cost}`}
                    </span>
                  </button>
                `;
              }).join('')}
            </div>
          `
              : `
            <div class="pet-species-grid">
              ${PET_SPECIES.map(
                (s) => `
                <button type="button" class="pet-species-card ${pet.species === s.id ? 'selected' : ''}" data-sp-id="${s.id}" style="background:${s.bg}">
                  <img src="${s.img}" alt="${escapeHtml(s.name)}" />
                  <strong>${escapeHtml(s.name)}</strong>
                  <small>${escapeHtml(s.en)}</small>
                </button>
              `
              ).join('')}
            </div>
          `
          }
        </div>
      </div>
    `;

    document.getElementById('wl-close').addEventListener('click', () => {
      sound.playTap();
      overlay.classList.add('hidden');
      overlay.innerHTML = '';
      if (onClose) onClose();
    });

    document.getElementById('btn-pet-open-evo')?.addEventListener('click', () => {
      sound.playTap();
      petTab = 'evo';
      renderPet();
    });

    document.getElementById('btn-pet-hug').addEventListener('click', () => {
      syncPetNeeds(pet);
      pet.mood = Math.min(100, (pet.mood || 70) + 5);
      pet.lastCareAt = Date.now();
      saveState(state);
      floatFeedback = '💖✨';
      sound.playMatch();
      sound.speak(evo.currentStage.stage > 1 ? evo.currentStage.enCheer : sp.line);
      renderPet();
      setTimeout(() => {
        floatFeedback = '';
      }, 900);
    });

    document.getElementById('btn-pet-rename').addEventListener('click', () => {
      const next = window.prompt('Đặt tên cho bạn thú cưng của bé:', pet.name);
      if (next && next.trim()) {
        pet.name = next.trim().slice(0, 16);
        saveState(state);
        sound.playCorrect();
        renderPet();
      }
    });

    overlay.querySelectorAll('[data-ptab]').forEach((b) => {
      b.addEventListener('click', () => {
        sound.playTap();
        petTab = b.dataset.ptab;
        renderPet();
      });
    });

    overlay.querySelectorAll('[data-feed-id]').forEach((b) => {
      b.addEventListener('click', () => {
        const food = PET_FOODS.find((x) => x.id === b.dataset.feedId);
        if (!food) return;
        if ((state.coins || 0) < food.cost) {
          sound.playWrong();
          floatFeedback = 'Thiếu 🪙!';
          renderPet();
          return;
        }
        state.coins -= food.cost;
        syncPetNeeds(pet);
        pet.hunger = Math.min(100, (pet.hunger || 50) + food.hunger);
        pet.mood = Math.min(100, (pet.mood || 50) + food.mood);
        pet.lastCareAt = Date.now();
        const { actualExp, bonusApplied, leveledUp, evolvedStage, nextInfo } = addPetExp(pet, food.exp);
        if (evolvedStage) {
          floatFeedback = `🌟 TIẾN HÓA ${nextInfo.currentTitle}!`;
          sound.playCelebration();
          launchConfetti(3200);
          sound.speak(evolvedStage.enCheer);
        } else if (leveledUp) {
          floatFeedback = `🎉 Lên Lv.${pet.level}!`;
          sound.playCelebration();
          launchConfetti(2200);
          sound.speak(food.en);
        } else {
          floatFeedback = `${food.emoji} +${actualExp} EXP${bonusApplied ? ' ✨' : '!'}`;
          sound.playCorrect();
          sound.speak(food.en);
        }
        saveState(state);
        renderPet();
      });
    });

    overlay.querySelectorAll('[data-acc-id]').forEach((b) => {
      b.addEventListener('click', () => {
        const item = PET_ACCESSORIES.find((x) => x.id === b.dataset.accId);
        if (!item) return;
        pet.ownedItems = pet.ownedItems || [];
        const owned = pet.ownedItems.includes(item.id);
        if (!owned) {
          if ((state.coins || 0) < item.cost) {
            sound.playWrong();
            floatFeedback = 'Cần thêm 🪙!';
            renderPet();
            return;
          }
          state.coins -= item.cost;
          pet.ownedItems.push(item.id);
          sound.playCelebration();
          launchConfetti(1600);
        } else {
          sound.playMatch();
        }
        if (item.slot === 'hat') {
          pet.equippedHat = pet.equippedHat === item.id && owned ? null : item.id;
        } else {
          pet.equippedAcc = pet.equippedAcc === item.id && owned ? null : item.id;
        }
        floatFeedback = `${item.emoji} Xinh quá!`;
        saveState(state);
        renderPet();
      });
    });

    overlay.querySelectorAll('[data-sp-id]').forEach((b) => {
      b.addEventListener('click', () => {
        pet.species = b.dataset.spId;
        const nextSp = getPetMeta(pet.species);
        sound.playMatch();
        sound.speak(nextSp.line);
        floatFeedback = 'Xin chào! ✨';
        saveState(state);
        renderPet();
      });
    });
  }

  renderPet();
}

// ============================================================
// Feature #1: Camera AI Scavenger Hunt ("Đi Săn Đồ Vật Quanh Nhà")
// ============================================================
export function openScavengerHuntStudio({ state, saveState, sound, launchConfetti, overlay, onClose }) {
  const validPool = HUNT_POOL_IDS.filter((id) => WORDS[id]);
  let targetIdx = Math.floor(Math.random() * validPool.length);
  let capturedUrl = '';
  let loading = false;
  let result = null;
  let errorMsg = '';

  function pickNextTarget() {
    targetIdx = (targetIdx + 1) % validPool.length;
    capturedUrl = '';
    result = null;
    errorMsg = '';
    const w = WORDS[validPool[targetIdx]];
    if (w) sound.speak(w.en);
    renderHunt();
  }

  function renderHunt() {
    const word = WORDS[validPool[targetIdx]];
    const foundCount = (state.huntFoundIds || []).length;

    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="lesson-shell wonderland-shell">
        <div class="wl-topbar">
          <button class="lesson-close-btn" id="wl-close">✕</button>
          <div class="wl-topbar-title">🎯 Săn Đồ Vật AI</div>
          <div class="wl-coin-pill">🏅 <strong>${foundCount}/${validPool.length}</strong></div>
        </div>

        <div class="wl-scroll">
          <div class="hunt-mission-card">
            <div class="hunt-badge-row">
              <span class="hunt-mission-tag">✨ NHIỆM VỤ THỰC TẾ</span>
              <button type="button" class="hunt-shuffle-btn" id="btn-hunt-next">🔄 Đổi món</button>
            </div>

            <div class="hunt-target-row">
              <img src="${word.photo}" alt="${escapeHtml(word.en)}" class="hunt-target-photo" />
              <div class="hunt-target-info">
                <div class="hunt-ask">Bé hãy tìm & chụp:</div>
                <div class="hunt-word-en">${escapeHtml(word.en)}</div>
                <div class="hunt-word-vi">${escapeHtml(word.vi)}</div>
                <button type="button" class="hunt-listen-btn" id="btn-hunt-speak">
                  ${SVG_ICONS.speaker}<span>Nghe từ</span>
                </button>
              </div>
            </div>

            <input type="file" id="hunt-camera-input" accept="image/*" capture="environment" class="hidden" />

            ${
              loading
                ? `
              <div class="ai-loading-box" style="margin-top:14px">
                <img src="/assets/images/minh-think.jpg" alt="Mình Study AI" class="ai-loading-mascot bounce-slow" />
                <strong>Mình Study AI đang soi ảnh của bé... 🔍✨</strong>
              </div>
            `
                : `
              <button type="button" class="btn-3d btn-green btn-lg btn-block" id="btn-hunt-camera" style="margin-top:14px">
                📷 CHỤP ẢNH TÌM "${escapeHtml(word.en.toUpperCase())}"
              </button>
            `
            }
          </div>

          ${errorMsg ? `<div class="ai-error-box">⚠️ ${escapeHtml(errorMsg)}</div>` : ''}

          ${
            result
              ? `
            <div class="hunt-result-card ${result.matched ? 'matched' : 'retry'}">
              ${capturedUrl ? `<img src="${capturedUrl}" alt="Ảnh bé chụp" class="hunt-captured-img" />` : ''}
              <div class="hunt-result-body">
                <div class="hunt-verdict-badge">
                  ${result.matched ? '🎉 CHÍNH XÁC! +25 XP • +15 🪙' : '💪 THỬ LẠI NHA BÉ ƠI!'}
                </div>
                <div class="hunt-seen">👀 ${escapeHtml(result.seenVi || '')}</div>
                <p class="hunt-praise">${escapeHtml(result.praiseVi || '')}</p>
                <div class="hunt-en-line">💬 <strong>${escapeHtml(result.replyEn || '')}</strong></div>
                ${
                  result.matched
                    ? `<button type="button" class="btn-3d btn-blue btn-block" id="btn-hunt-another" style="margin-top:10px">🚀 SĂN MÓN TIẾP THEO</button>`
                    : ''
                }
              </div>
            </div>
          `
              : ''
          }

          <div class="hunt-collection-box">
            <div class="hunt-col-title">🎒 Đồ vật bé đã săn được (${foundCount}/${validPool.length}):</div>
            <div class="hunt-col-chips">
              ${validPool
                .map((id) => {
                  const w = WORDS[id];
                  const got = (state.huntFoundIds || []).includes(id);
                  return `<button type="button" class="hunt-chip ${got ? 'got' : ''}" data-hunt-pick="${id}">${w.emoji} ${escapeHtml(w.en)} ${got ? '✓' : ''}</button>`;
                })
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('wl-close').addEventListener('click', () => {
      sound.playTap();
      overlay.classList.add('hidden');
      overlay.innerHTML = '';
      if (onClose) onClose();
    });

    document.getElementById('btn-hunt-next')?.addEventListener('click', () => {
      sound.playTap();
      pickNextTarget();
    });

    document.getElementById('btn-hunt-another')?.addEventListener('click', () => {
      sound.playTap();
      pickNextTarget();
    });

    document.getElementById('btn-hunt-speak')?.addEventListener('click', () => {
      sound.speak(word.en);
    });

    overlay.querySelectorAll('[data-hunt-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = validPool.indexOf(btn.dataset.huntPick);
        if (idx >= 0) {
          targetIdx = idx;
          capturedUrl = '';
          result = null;
          errorMsg = '';
          sound.speak(WORDS[validPool[idx]].en);
          renderHunt();
        }
      });
    });

    const input = document.getElementById('hunt-camera-input');
    document.getElementById('btn-hunt-camera')?.addEventListener('click', () => {
      sound.playTap();
      input?.click();
    });

    input?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      loading = true;
      errorMsg = '';
      result = null;
      renderHunt();

      try {
        const comp = await compressImageFile(file);
        capturedUrl = comp.dataUrl;
        const headers = { 'Content-Type': 'application/json' };
        if (state.settings.geminiApiKey) headers['x-gemini-api-key'] = state.settings.geminiApiKey;

        const res = await fetch('/api/verify-hunt', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            imageBase64: comp.base64,
            mimeType: comp.mimeType,
            targetEn: word.en,
            targetVi: word.vi,
            kidName: state.kidName || 'Bé Yêu',
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Không kiểm tra được ảnh.');

        loading = false;
        result = data.result;
        if (result?.matched) {
          awardXp(state, 25);
          state.coins = (state.coins || 0) + 15;
          state.huntFoundIds = state.huntFoundIds || [];
          if (!state.huntFoundIds.includes(word.id)) {
            state.huntFoundIds.push(word.id);
          }
          saveState(state);
          sound.playCelebration();
          launchConfetti(2600);
        } else {
          sound.playWrong();
        }
        if (result?.replyEn) {
          setTimeout(() => sound.speak(result.replyEn), 280);
        }
        renderHunt();
      } catch (err) {
        loading = false;
        errorMsg = err.message || 'Không đọc được ảnh chụp.';
        sound.playWrong();
        renderHunt();
      }
    });
  }

  sound.speak(WORDS[validPool[targetIdx]].en);
  renderHunt();
}

// ============================================================
// Feature #3: Bilingual Fairy Tale Library (10 Ready-Made Stories)
// ============================================================
export function openBedtimeStoryStudio({
  state,
  saveState,
  sound,
  launchConfetti,
  overlay,
  onClose,
  onStartStoryPractice,
}) {
  const isZh = state?.lang === 'zh';
  const activeWordDict = getWordsForLang(state?.lang || 'en');
  const storyCatalog = isZh ? CLASSIC_STORIES_ZH : CLASSIC_STORIES;
  let story = null;
  let pageIdx = 0;
  let loading = false;
  let rewarded = false;
  let showCustomDrawer = false;
  let activeAudioBtn = null; // 'en' | 'vi' | 'both' | null
  let audioPressToken = 0;

  if (!Array.isArray(state.readStoryIds)) state.readStoryIds = [];
  if (!Array.isArray(state.readStoryIdsZh)) state.readStoryIdsZh = [];

  function updateStoryAudioButtons(which) {
    activeAudioBtn = which;
    const enBtn = document.getElementById('btn-story-en');
    const viBtn = document.getElementById('btn-story-vi');
    const bothBtn = document.getElementById('btn-story-both');
    const targetLangLabel = isZh ? 'Trung' : 'Anh';
    if (enBtn) {
      enBtn.classList.toggle('is-playing', which === 'en');
      enBtn.setAttribute('aria-pressed', which === 'en' ? 'true' : 'false');
      const sp = enBtn.querySelector('span');
      if (sp) sp.textContent = which === 'en' ? `Đang đọc ${targetLangLabel}...` : `Đọc Tiếng ${targetLangLabel}`;
    }
    if (viBtn) {
      viBtn.classList.toggle('is-playing', which === 'vi');
      viBtn.setAttribute('aria-pressed', which === 'vi' ? 'true' : 'false');
      const sp = viBtn.querySelector('span');
      if (sp) sp.textContent = which === 'vi' ? 'Đang đọc Việt...' : 'Đọc Tiếng Việt';
    }
    if (bothBtn) {
      bothBtn.classList.toggle('is-playing', which === 'both');
      bothBtn.textContent = which === 'both' ? '⏹️ Đang đọc song ngữ... (Bấm dừng)' : `🎧 Nghe cả ${targetLangLabel} → Việt trang này`;
    }
  }

  function stopStoryAudio() {
    audioPressToken += 1;
    sound.stopSpeech();
    updateStoryAudioButtons(null);
  }

  function playStoryEn(text) {
    audioPressToken += 1;
    const myTok = audioPressToken;
    updateStoryAudioButtons('en');
    sound.speak(text, {
      rate: 0.78,
      onEnd: () => {
        if (myTok === audioPressToken) updateStoryAudioButtons(null);
      },
    });
  }

  function playStoryVi(text) {
    audioPressToken += 1;
    const myTok = audioPressToken;
    updateStoryAudioButtons('vi');
    sound.speakVi(text, {
      onEnd: () => {
        if (myTok === audioPressToken) updateStoryAudioButtons(null);
      },
    });
  }

  function playStoryBoth(pg) {
    if (activeAudioBtn === 'both') {
      stopStoryAudio();
      return;
    }
    audioPressToken += 1;
    const myTok = audioPressToken;
    updateStoryAudioButtons('both');
    sound.speak(pg.en, {
      rate: 0.78,
      onEnd: () => {
        if (myTok !== audioPressToken) return;
        setTimeout(() => {
          if (myTok !== audioPressToken) return;
          sound.speakVi(pg.vi, {
            onEnd: () => {
              if (myTok === audioPressToken) updateStoryAudioButtons(null);
            },
          });
        }, 260);
      },
    });
  }

  function buildStoryVocab(st) {
    const raw = [];
    const seen = new Set();
    const pushItem = (en, vi, phonetic = '', emoji = '✨', ipa = '') => {
      const cleanEn = String(en || '').trim();
      if (!cleanEn) return;
      const key = cleanEn.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      const match = Object.values(activeWordDict).find((w) => w.en.toLowerCase() === key);
      raw.push({
        id: match?.id || `sv_${key.replace(/[^a-z0-9\u4e00-\u9fff]+/g, '_')}`,
        en: match?.en || cleanEn,
        vi: vi || match?.vi || '',
        ipa: ipa || match?.ipa || '',
        phonetic: phonetic || match?.phonetic || '',
        emoji: match?.emoji || emoji || '✨',
        photo: match?.photo || '',
        bg: match?.bg || '#EDE7FF',
      });
    };

    for (const pg of st?.pages || []) {
      pushItem(pg.focusEn, pg.focusVi, '', pg.emoji, pg.focusPinyin || pg.focusIpa || '');
    }
    if (Array.isArray(st?.vocabList)) {
      for (const v of st.vocabList) pushItem(v.en, v.vi, v.phonetic, v.emoji, v.ipa || v.pinyin || '');
    }
    return raw.slice(0, 24);
  }

  function openClassicStory(storyId) {
    const picked = storyCatalog.find((s) => s.id === storyId);
    if (!picked) return;
    stopStoryAudio();
    story = picked;
    pageIdx = 0;
    rewarded = false;
    loading = false;
    renderStory();
    const vocab = buildStoryVocab(story);
    sound.prefetchEnglish(
      [...story.pages.map((p) => p.en), ...vocab.slice(0, 10).map((v) => v.en)],
      null,
      { allowCloud: true, lang: isZh ? 'zh' : 'en' }
    );
    sound.prefetchVietnamese(story.pages.map((p) => p.vi));
  }

  async function createCustomStory(themeId) {
    stopStoryAudio();
    loading = true;
    story = null;
    pageIdx = 0;
    rewarded = false;
    renderStory();

    const learnedWords = (state.learnedWordIds || [])
      .slice(-8)
      .map((id) => WORDS[id]?.en)
      .filter(Boolean);

    try {
      const headers = { 'Content-Type': 'application/json' };
      if (state.settings.geminiApiKey) headers['x-gemini-api-key'] = state.settings.geminiApiKey;

      const res = await fetch('/api/bedtime-story', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          kidName: state.kidName || 'Bé Yêu',
          petName: state.pet?.name || 'Milo',
          theme: themeId,
          learnedWords,
        }),
      });
      const data = await res.json();
      story = data.story;
      loading = false;
      renderStory();
      if (story?.pages?.[0]?.en) {
        const vocab = buildStoryVocab(story);
        sound.prefetchEnglish(
          [...story.pages.map((p) => p.en), ...vocab.slice(0, 10).map((v) => v.en)],
          null,
          { allowCloud: true }
        );
        sound.prefetchVietnamese(story.pages.map((p) => p.vi));
      }
    } catch {
      loading = false;
      renderStory();
    }
  }

  function findFocusPhoto(pg) {
    if (pg?.photo) return pg.photo;
    const focusEn = pg?.focusEn;
    if (!focusEn) return '';
    const key = String(focusEn).toLowerCase().trim();
    const match = Object.values(activeWordDict).find((w) => w.en.toLowerCase() === key && w.photo);
    return match ? match.photo : '';
  }

  function renderStory() {
    const readArr = isZh ? (state.readStoryIdsZh || []) : (state.readStoryIds || []);
    const readSet = new Set(readArr);
    const readCount = storyCatalog.filter((s) => readSet.has(s.id)).length;
    const isReading = Boolean(story && !loading);
    const targetLangLabel = isZh ? 'Trung' : 'Anh';

    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="lesson-shell storybook-shell">
        <div class="wl-topbar storybook-topbar">
          ${
            isReading
              ? `<button class="lesson-close-btn storybook-back-btn" id="btn-story-shelf" aria-label="Về kệ sách">←</button>`
              : `<button class="lesson-close-btn" id="wl-close" aria-label="Đóng">✕</button>`
          }
          <div class="wl-topbar-title storybook-topbar-title">📚 Truyện Cổ Tích ${isZh ? '🇨🇳' : ''}</div>
          <div class="wl-coin-pill storybook-count-pill">⭐ ${readCount}/${storyCatalog.length}</div>
        </div>

        <div class="wl-scroll storybook-scroll">
          ${
            !story && !loading
              ? `
            <div class="storybook-banner">
              <img src="/assets/images/hub-story.jpg" alt="Truyện cổ tích" class="storybook-banner-ico" />
              <div class="storybook-banner-text">
                <h2>Kệ Truyện Cổ Tích của ${escapeHtml(state.kidName)} ✨</h2>
                <p>${storyCatalog.length} câu chuyện ngụ ngôn &amp; cổ tích song ngữ ${targetLangLabel}–Việt cực dễ thương. Chọn 1 quyển để đọc &amp; nghe ngay nha!</p>
              </div>
            </div>

            <div class="story-shelf-grid">
              ${storyCatalog.map((s) => {
                const isDone = readSet.has(s.id);
                const coverSrc = s.cover || s.coverPhoto;
                const coverBg = s.bg || s.accentBg || '#f5f3ff';
                return `
                  <button type="button" class="story-book-card ${isDone ? 'is-read' : ''}" data-story-id="${s.id}">
                    <div class="story-book-cover-wrap" style="background:${coverBg}">
                      <img src="${coverSrc}" alt="${escapeHtml(s.titleVi)}" class="story-book-cover" loading="lazy" />
                      <span class="story-book-tag">${escapeHtml(s.tag)}</span>
                      ${isDone ? `<span class="story-book-done">✓ Đã đọc</span>` : ''}
                    </div>
                    <div class="story-book-meta">
                      <strong>${escapeHtml(s.titleVi)}</strong>
                      <small>${escapeHtml(s.titleEn)}${s.titlePinyin ? ` · ${escapeHtml(s.titlePinyin)}` : ''}</small>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            ${
              !isZh
                ? `
            <!-- Optional collapsible custom story composer at the very bottom -->
            <div class="story-custom-box">
              <button type="button" class="story-custom-toggle" id="btn-toggle-custom-story">
                <span>✨ Sáng tác thêm truyện riêng theo tên ${escapeHtml(state.kidName)}</span>
                <span>${showCustomDrawer ? '▲' : '▼'}</span>
              </button>
              ${
                showCustomDrawer
                  ? `
                <div class="story-theme-grid story-theme-grid--compact">
                  ${STORY_THEMES.map(
                    (t) => `
                    <button type="button" class="story-theme-card story-theme-card--light" data-story-theme="${t.id}" style="background:${t.bg}">
                      <span class="story-theme-emoji">${t.emoji}</span>
                      <strong>${escapeHtml(t.title)}</strong>
                      <small>${escapeHtml(t.sub)}</small>
                    </button>
                  `
                  ).join('')}
                </div>
              `
                  : ''
              }
            </div>`
                : ''
            }
          `
              : loading
              ? `
            <div class="story-loading-card story-loading-card--light">
              <div class="story-moon-spin">📖✨</div>
              <h3>Đang viết truyện mới cho ${escapeHtml(state.kidName)}...</h3>
              <p>Chờ Mình Study một xíu nha bé yêu!</p>
            </div>
          `
              : (() => {
                  const pg = story.pages[pageIdx];
                  const total = story.pages.length;
                  const focusPhoto = findFocusPhoto(pg);
                  const isLast = pageIdx === total - 1;
                  const storyVocab = buildStoryVocab(story);
                  return `
                    <div class="story-reader-head">
                      <div class="story-reader-titles">
                        <h2>${escapeHtml(story.titleVi || story.titleEn)}</h2>
                        ${story.titleEn && story.titleVi ? `<small>${escapeHtml(story.titleEn)}${story.titlePinyin ? ` (${escapeHtml(story.titlePinyin)})` : ''}</small>` : ''}
                      </div>
                      <div class="story-page-dots" role="tablist" aria-label="Chọn trang">
                        ${story.pages
                          .map(
                            (_, idx) => `
                          <button type="button" class="story-dot ${idx === pageIdx ? 'active' : ''}" data-story-page="${idx}" aria-label="Trang ${idx + 1}"></button>
                        `
                          )
                          .join('')}
                      </div>
                    </div>

                    <div class="story-page-card story-page-card--light">
                      <div class="story-art-stage">
                        ${
                          focusPhoto
                            ? `<img src="${focusPhoto}" alt="${escapeHtml(pg.focusEn)}" class="story-focus-photo story-focus-photo--light" />`
                            : `<div class="story-big-emoji">${pg.emoji || '📖✨'}</div>`
                        }
                        ${
                          pg.focusEn
                            ? `<button type="button" class="story-vocab-pill story-vocab-pill--light" id="btn-story-focus">
                                 ${SVG_ICONS.speaker} <strong>${escapeHtml(pg.focusEn)}</strong>${pg.focusPinyin ? ` <span class="story-pill-py">${renderTonePinyinHtml(pg.focusPinyin)}</span>` : ''} · ${escapeHtml(pg.focusVi || '')}
                               </button>`
                            : ''
                        }
                      </div>

                      <div class="story-text-en story-text-en--light">${escapeHtml(pg.en)}</div>
                      ${pg.pinyin ? `<div class="story-text-pinyin">${renderTonePinyinHtml(pg.pinyin)}</div>` : ''}
                      <div class="story-text-vi story-text-vi--light">${escapeHtml(pg.vi)}</div>

                      <div class="story-audio-bar">
                        <button type="button" class="story-audio-btn story-audio-btn--en ${activeAudioBtn === 'en' ? 'is-playing' : ''}" id="btn-story-en" aria-pressed="${activeAudioBtn === 'en' ? 'true' : 'false'}">
                          ${SVG_ICONS.speaker}<span>${activeAudioBtn === 'en' ? `Đang đọc ${targetLangLabel}...` : `Đọc Tiếng ${targetLangLabel}`}</span>
                        </button>
                        <button type="button" class="story-audio-btn story-audio-btn--vi-light ${activeAudioBtn === 'vi' ? 'is-playing' : ''}" id="btn-story-vi" aria-pressed="${activeAudioBtn === 'vi' ? 'true' : 'false'}">
                          🇻🇳 <span>${activeAudioBtn === 'vi' ? 'Đang đọc Việt...' : 'Đọc Tiếng Việt'}</span>
                        </button>
                      </div>
                      <button type="button" class="story-both-btn ${activeAudioBtn === 'both' ? 'is-playing' : ''}" id="btn-story-both">
                        ${activeAudioBtn === 'both' ? '⏹️ Đang đọc song ngữ... (Bấm dừng)' : `🎧 Nghe cả ${targetLangLabel} → Việt trang này`}
                      </button>

                      ${
                        isLast && story.moral
                          ? `<div class="story-moral-box">💛 <strong>Bài học hay:</strong> ${escapeHtml(story.moral)}</div>`
                          : ''
                      }
                    </div>

                    <div class="story-nav-row">
                      <button type="button" class="btn-3d btn-ghost" id="btn-story-prev" ${pageIdx === 0 ? 'disabled' : ''}>◀ Trang trước</button>
                      ${
                        isLast
                          ? `<button type="button" class="btn-3d btn-green" id="btn-story-finish">🎉 XONG TRUYỆN! (+10 🪙)</button>`
                          : `<button type="button" class="btn-3d btn-blue" id="btn-story-next">Trang tiếp ▶</button>`
                      }
                    </div>

                    ${
                      storyVocab.length > 0
                        ? `
                      <div class="story-vocab-section story-vocab-section--light">
                        <div class="story-vocab-head story-vocab-head--light">
                          <span>📖 Từ vựng trong truyện (${storyVocab.length} từ)</span>
                          <small>Chạm để nghe phát âm</small>
                        </div>
                        <div class="story-vocab-grid">
                          ${storyVocab
                            .map(
                              (v) => `
                            <button type="button" class="story-vocab-card story-vocab-card--light" data-sv-speak="${escapeHtml(v.en)}">
                              ${
                                v.photo
                                  ? `<img src="${v.photo}" alt="${escapeHtml(v.en)}" class="sv-photo" />`
                                  : `<span class="sv-emoji">${v.emoji}</span>`
                              }
                              <div class="sv-info">
                                <strong>${escapeHtml(v.en)}</strong>
                                ${v.ipa ? `<span class="sv-ipa">${isZh ? renderTonePinyinHtml(v.ipa) : escapeHtml(v.ipa)}</span>` : ''}
                                <small>${escapeHtml(v.vi)}</small>
                              </div>
                              <span class="sv-ico">${SVG_ICONS.speaker}</span>
                            </button>
                          `
                            )
                            .join('')}
                        </div>
                        ${
                          storyVocab.length >= 3 && onStartStoryPractice
                            ? `<button type="button" class="btn-3d btn-yellow btn-block" id="btn-story-practice" style="margin-top:10px">
                                 🎮 LUYỆN NHANH ${storyVocab.length} TỪ TRONG TRUYỆN!
                               </button>`
                            : ''
                        }
                      </div>
                    `
                        : ''
                    }
                  `;
                })()
          }
        </div>
      </div>
    `;

    document.getElementById('wl-close')?.addEventListener('click', () => {
      stopStoryAudio();
      sound.playTap();
      overlay.classList.add('hidden');
      overlay.innerHTML = '';
      if (onClose) onClose();
    });

    document.getElementById('btn-story-shelf')?.addEventListener('click', () => {
      stopStoryAudio();
      sound.playTap();
      story = null;
      pageIdx = 0;
      renderStory();
    });

    document.getElementById('btn-toggle-custom-story')?.addEventListener('click', () => {
      sound.playTap();
      showCustomDrawer = !showCustomDrawer;
      renderStory();
    });

    overlay.querySelectorAll('[data-story-id]').forEach((b) => {
      b.addEventListener('click', () => {
        sound.playTap();
        openClassicStory(b.dataset.storyId);
      });
    });

    overlay.querySelectorAll('[data-story-theme]').forEach((b) => {
      b.addEventListener('click', () => {
        sound.playTap();
        createCustomStory(b.dataset.storyTheme);
      });
    });

    if (story && !loading) {
      const pg = story.pages[pageIdx];
      const storyVocab = buildStoryVocab(story);

      document.getElementById('btn-story-en')?.addEventListener('click', () => {
        playStoryEn(pg.en);
      });
      document.getElementById('btn-story-vi')?.addEventListener('click', () => {
        playStoryVi(pg.vi);
      });
      document.getElementById('btn-story-both')?.addEventListener('click', () => {
        playStoryBoth(pg);
      });
      document.getElementById('btn-story-focus')?.addEventListener('click', () => {
        audioPressToken += 1;
        updateStoryAudioButtons(null);
        sound.speak(pg.focusEn);
      });
      overlay.querySelectorAll('[data-story-page]').forEach((dot) => {
        dot.addEventListener('click', () => {
          const idx = Number(dot.dataset.storyPage);
          if (!Number.isNaN(idx) && idx !== pageIdx && idx >= 0 && idx < story.pages.length) {
            stopStoryAudio();
            pageIdx = idx;
            sound.playTap();
            renderStory();
          }
        });
      });
      overlay.querySelectorAll('[data-sv-speak]').forEach((btn) => {
        btn.addEventListener('click', () => {
          audioPressToken += 1;
          updateStoryAudioButtons(null);
          btn.classList.add('pulse-pop');
          setTimeout(() => btn.classList.remove('pulse-pop'), 260);
          sound.speak(btn.dataset.svSpeak);
        });
      });
      document.getElementById('btn-story-practice')?.addEventListener('click', () => {
        stopStoryAudio();
        sound.playTap();
        const customWords = {};
        const wordIds = [];
        for (const v of storyVocab) {
          wordIds.push(v.id);
          if (!WORDS[v.id]) {
            customWords[v.id] = {
              id: v.id,
              en: v.en,
              vi: v.vi || v.en,
              ipa: v.ipa || '',
              phonetic: v.phonetic || '',
              emoji: v.emoji || '✨',
              photo: v.photo || '',
              bg: v.bg || '#EDE7FF',
              tip: `Từ vựng trong truyện "${story.titleVi || story.titleEn}"`,
            };
          }
        }
        onStartStoryPractice({
          id: `story_${Date.now()}`,
          title: story.titleVi || story.titleEn || 'Từ vựng truyện cổ tích',
          icon: '📚',
          xp: 25,
          wordIds,
          customWords,
          phrases: [],
        });
      });
      document.getElementById('btn-story-prev')?.addEventListener('click', () => {
        if (pageIdx > 0) {
          stopStoryAudio();
          pageIdx--;
          sound.playTap();
          renderStory();
        }
      });
      document.getElementById('btn-story-next')?.addEventListener('click', () => {
        if (pageIdx < story.pages.length - 1) {
          stopStoryAudio();
          pageIdx++;
          sound.playTap();
          renderStory();
        }
      });
      document.getElementById('btn-story-finish')?.addEventListener('click', () => {
        stopStoryAudio();
        if (!rewarded) {
          rewarded = true;
          awardXp(state, 20, 'story');
          state.coins = (state.coins || 0) + 10;
          state.storiesReadCount = (state.storiesReadCount || 0) + 1;
          const readArrRef = isZh ? (state.readStoryIdsZh = state.readStoryIdsZh || []) : (state.readStoryIds = state.readStoryIds || []);
          if (story.id && !readArrRef.includes(story.id)) {
            readArrRef.push(story.id);
          }
          saveState(state);
          sound.playCelebration();
          launchConfetti(2200);
        }
        story = null;
        pageIdx = 0;
        renderStory();
      });
    }
  }

  renderStory();
}

// ============================================================
// Feature #4: Sing-Along Karaoke (Default) & Phonics A-Z Studio
// ============================================================
export function openPhonicsStudio({ state, saveState, sound, overlay, onClose }) {
  const isZh = state?.lang === 'zh';
  const songsList = isZh ? KARAOKE_SONGS_ZH : KARAOKE_SONGS;
  const deckList = isZh ? PINYIN_DECK : PHONICS_DECK;
  let subTab = 'karaoke'; // 'karaoke' (default) | 'phonics'
  let activeIdx = 0;
  let activeSongId = songsList[0].id;
  let activeCategory = 'all';
  let playingMode = null; // null | 'vocal' | 'bgm'
  let karaokeBanner = '';
  let activeLineIdx = -1;
  let karaokeRunId = 0;
  let activeOscs = [];
  let waitTimer = null;
  let wordTimers = [];
  state.sungSongIds = state.sungSongIds || [];
  state.sungSongIdsZh = state.sungSongIdsZh || [];
  state.phonicsMastered = state.phonicsMastered || [];
  state.pinyinMastered = state.pinyinMastered || [];

  function clearWordHighlights() {
    for (const t of wordTimers) clearTimeout(t);
    wordTimers = [];
    overlay.querySelectorAll('.kl-word').forEach((w) => {
      w.classList.remove('is-now', 'is-sung');
    });
    overlay.querySelectorAll('.kl-progress-fill').forEach((bar) => {
      bar.style.transition = 'none';
      bar.style.width = '0%';
    });
  }

  function getLineWordTokens(line) {
    if (Array.isArray(line.cues) && line.cues.length > 0) return line.cues;
    const words = String(line.en || '').split(/\s+/).filter(Boolean);
    return words.map((text) => ({ text, n: 1 }));
  }

  function scheduleWordHighlights(lineIdx, line, { instrumental = false, myRun }) {
    clearWordHighlights();
    const lineEl = overlay.querySelector(`.karaoke-line[data-kline="${lineIdx}"]`);
    if (!lineEl) return;

    const tempoScale = instrumental ? 1.18 : 1.0;
    const wordEls = [...lineEl.querySelectorAll('.kl-word')];
    const cues = getLineWordTokens(line);
    const notes = line.notes || [];

    // Compute exact millisecond start & duration of each word cue from note schedule
    let noteCursor = 0;
    let timeMs = 60; // matches initial 0.06s WebAudio offset
    const totalNotesDurMs = notes.reduce((s, [, d]) => s + d * tempoScale * 1000, 0);

    // Animate smooth golden progress sweep along the bottom of the active line
    const progBar = lineEl.querySelector('.kl-progress-fill');
    if (progBar && totalNotesDurMs > 0) {
      progBar.style.transition = 'none';
      progBar.style.width = '0%';
      void progBar.offsetWidth;
      progBar.style.transition = `width ${Math.round(totalNotesDurMs)}ms linear`;
      progBar.style.width = '100%';
    }

    cues.forEach((cue, wIdx) => {
      const startMs = Math.round(timeMs);
      let cueDurMs = 0;
      const take = Math.max(1, cue.n || 1);
      for (let k = 0; k < take && noteCursor < notes.length; k++) {
        cueDurMs += notes[noteCursor][1] * tempoScale * 1000;
        noteCursor++;
      }
      if (cueDurMs <= 0) {
        cueDurMs = Math.max(220, totalNotesDurMs / Math.max(1, cues.length));
      }
      timeMs += cueDurMs;

      const t = setTimeout(() => {
        if (myRun !== karaokeRunId) return;
        wordEls.forEach((el, idx) => {
          el.classList.toggle('is-sung', idx < wIdx);
          el.classList.toggle('is-now', idx === wIdx);
        });
      }, startMs);
      wordTimers.push(t);
    });

    // Mark all words cleanly as sung when the final note finishes
    const finishT = setTimeout(() => {
      if (myRun !== karaokeRunId) return;
      wordEls.forEach((el) => {
        el.classList.remove('is-now');
        el.classList.add('is-sung');
      });
    }, Math.round(timeMs));
    wordTimers.push(finishT);
  }

  function stopKaraoke() {
    karaokeRunId += 1;
    playingMode = null;
    karaokeBanner = '';
    activeLineIdx = -1;
    clearWordHighlights();
    if (waitTimer) {
      clearTimeout(waitTimer);
      waitTimer = null;
    }
    for (const osc of activeOscs) {
      try {
        osc.stop();
      } catch {}
    }
    activeOscs = [];
    sound.stopSpeech();
  }

  function interruptibleWait(ms, myRun) {
    return new Promise((resolve) => {
      if (myRun !== karaokeRunId) {
        resolve();
        return;
      }
      waitTimer = setTimeout(() => {
        waitTimer = null;
        resolve();
      }, ms);
    });
  }

  function scheduleTone(ctx, { freq, start, dur, type = 'triangle', gainPeak = 0.09 }) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0008, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.022);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + Math.max(0.06, dur * 0.94));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
    activeOscs.push(osc);
    osc.onended = () => {
      activeOscs = activeOscs.filter((o) => o !== osc);
    };
  }

  // Play cheerful musical backing track; returns exact total duration in ms
  function playLineMelody(notes, { instrumental = false, vocal = null } = {}) {
    const tempoScale = instrumental ? 1.18 : 1.0;
    let totalSec = 0.06;
    try {
      const ctx = sound._ensureCtx({ ignoreSfxMute: true });
      if (!ctx) {
        return Math.round(notes.reduce((sum, [, d]) => sum + d * tempoScale, 0.06) * 1000);
      }
      const origin = ctx.currentTime;
      if (vocal) {
        const source = ctx.createBufferSource();
        source.buffer = vocal;
        source.connect(ctx.destination);
        source.start(origin + 0.06);
        activeOscs.push(source);
        source.onended = () => {
          activeOscs = activeOscs.filter(node => node !== source);
        };
      }
      let offset = 0.06;
      notes.forEach(([freq, rawDur], i) => {
        const dur = rawDur * tempoScale;
        const start = origin + offset;
        // Keep the backing below the vocal to avoid beating against the sung pitch.
        scheduleTone(ctx, {
          freq: vocal ? freq / 2 : freq,
          start,
          dur,
          type: vocal ? 'sine' : 'triangle',
          gainPeak: vocal ? 0.042 : instrumental ? 0.145 : 0.075,
        });
        if (instrumental) {
          // Sparkle bell overtone (+1 octave) for crisp sing-along pitch cue
          scheduleTone(ctx, {
            freq: freq * 2,
            start,
            dur: dur * 0.6,
            type: 'sine',
            gainPeak: 0.032,
          });
          // Soft warm bass accompaniment every 2 beats
          if (i % 2 === 0) {
            scheduleTone(ctx, {
              freq: freq / 2,
              start,
              dur: Math.min(dur * 1.75, 0.95),
              type: 'sine',
              gainPeak: 0.055,
            });
          }
        }
        offset += dur;
      });
      totalSec = offset;
    } catch {
      totalSec = notes.reduce((sum, [, d]) => sum + d * tempoScale, 0.06);
    }
    return Math.round(totalSec * 1000);
  }

  async function playCountIn(myRun) {
    const statusEl = document.getElementById('karaoke-status-banner');
    const cues = [
      { freq: 523.25, label: '🎹 Chuẩn bị hát nha... 1' },
      { freq: 523.25, label: '🎹 Chuẩn bị hát nha... 1 - 2' },
      { freq: 587.33, label: '🎹 Chuẩn bị hát nha... 1 - 2 - 3' },
      { freq: 659.25, label: '🎹 Bắt đầu ca nào! 🎵' },
    ];
    for (const cue of cues) {
      if (myRun !== karaokeRunId) return;
      karaokeBanner = cue.label;
      if (statusEl) statusEl.textContent = cue.label;
      try {
        const ctx = sound._ensureCtx({ ignoreSfxMute: true });
        if (ctx) {
          scheduleTone(ctx, { freq: cue.freq, start: ctx.currentTime + 0.01, dur: 0.18, type: 'sine', gainPeak: 0.09 });
        }
      } catch {}
      await interruptibleWait(420, myRun);
    }
  }

  async function readyToPlay(myRun) {
    const ctx = await sound.resumeAudio();
    if (myRun !== karaokeRunId) return false;
    if (ctx) return true;
    stopKaraoke();
    renderPhonics();
    const hint = overlay.querySelector('.karaoke-tap-hint');
    if (hint) hint.textContent = 'Chưa bật được âm thanh. Bé chạm lại nút phát nhé!';
    return false;
  }

  async function playSungLine(song, idx, myRun) {
    const line = song.lines[idx];
    const vocal = await sound.karaokeVoice(song.id, idx);
    if (myRun !== karaokeRunId) return;
    if (!await readyToPlay(myRun)) return;
    const banner = overlay.querySelector('#karaoke-status-banner') || overlay.querySelector('.karaoke-tap-hint');
    if (banner && (!vocal || playingMode)) banner.textContent = vocal
      ? '🎤 Cùng hát theo giai điệu nhé!'
      : 'Chưa tải được giọng hát. Bé hát theo nhạc nền nhé!';
    const duration = playLineMelody(line.notes, { vocal });
    scheduleWordHighlights(idx, line, { myRun });
    await interruptibleWait(duration + 180, myRun);
  }

  async function startKaraokeSong(song, mode = 'vocal') {
    stopKaraoke();
    const myRun = karaokeRunId;
    playingMode = mode;
    activeLineIdx = mode === 'bgm' ? -1 : 0;
    karaokeBanner =
      mode === 'bgm'
        ? '🎹 Chuẩn bị hát theo nhạc nền nha...'
        : '🎤 Đang chuẩn bị giọng hát…';
    renderPhonics();

    if (mode === 'vocal') {
      // Pre-warm audio lines in background so transitions are instant
      song.lines.forEach((_, idx) => sound.karaokeVoice(song.id, idx));
    } else {
      if (!await readyToPlay(myRun)) return;
      await playCountIn(myRun);
      if (myRun !== karaokeRunId) return;
      karaokeBanner = '🎹 Đang phát nhạc nền — Bé tự ca theo dòng chữ sáng nha! 🎶';
      const statusEl = document.getElementById('karaoke-status-banner');
      if (statusEl) statusEl.textContent = karaokeBanner;
    }

    for (let idx = 0; idx < song.lines.length; idx++) {
      if (myRun !== karaokeRunId) return;
      const line = song.lines[idx];
      activeLineIdx = idx;
      overlay.querySelectorAll('.karaoke-line').forEach((el, i) => {
        el.classList.toggle('active', i === idx);
      });

      if (mode === 'bgm') {
        // Pure instrumental backing track only — synced note-by-note to every word!
        if (!await readyToPlay(myRun)) return;
        const durMs = playLineMelody(line.notes, { instrumental: true });
        scheduleWordHighlights(idx, line, { instrumental: true, myRun });
        await interruptibleWait(durMs + 420, myRun);
      } else {
        await playSungLine(song, idx, myRun);
      }
    }

    if (myRun !== karaokeRunId) return;
    playingMode = null;
    karaokeBanner = '';
    activeLineIdx = -1;
    awardXp(state, 15);
    state.coins = (state.coins || 0) + 10;
    const sungArr = isZh
      ? (state.sungSongIdsZh = state.sungSongIdsZh || [])
      : (state.sungSongIds = state.sungSongIds || []);
    if (song.id && !sungArr.includes(song.id)) {
      sungArr.push(song.id);
    }
    saveState(state);
    sound.playCelebration();
    renderPhonics();
  }

  function renderPhonics({ scrollTop = false } = {}) {
    const item = deckList[activeIdx] || deckList[0];
    const songIdx = Math.max(0, songsList.findIndex((s) => s.id === activeSongId));
    const song = songsList[songIdx] || songsList[0];
    const sungIds = isZh ? (state.sungSongIdsZh || []) : (state.sungSongIds || []);
    const masteredLetters = isZh ? (state.pinyinMastered || []) : (state.phonicsMastered || []);
    const filteredSongs =
      activeCategory === 'all'
        ? songsList
        : songsList.filter((s) => s.category === activeCategory);

    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="lesson-shell wonderland-shell wonderland-shell--music">
        <div class="wl-topbar">
          <button class="lesson-close-btn" id="wl-close">✕</button>
          <div class="wl-topbar-title">🎵 ${isZh ? 'Hát Vui & Pinyin 🇨🇳' : 'Hát Vui & Phonics'}</div>
          <div class="wl-coin-pill">
            ${
              subTab === 'karaoke'
                ? `🎤 <strong>${sungIds.length}/${songsList.length}</strong>`
                : `⭐ <strong>${masteredLetters.length}/${deckList.length}</strong>`
            }
          </div>
        </div>

        <div class="wl-scroll" id="phonics-scroll">
          <div class="wl-subtabs wl-subtabs--music">
            <button class="wl-subtab ${subTab === 'karaoke' ? 'active' : ''}" data-phtab="karaoke">
              🎤 Hát Karaoke <span class="subtab-count">${songsList.length}</span>
            </button>
            <button class="wl-subtab ${subTab === 'phonics' ? 'active' : ''}" data-phtab="phonics">
              ${isZh ? '🀄 4 Thanh & Pinyin' : '🔤 Bảng Phiên Âm A–Z'}
            </button>
          </div>

          ${
            subTab === 'karaoke'
              ? `
            <div class="karaoke-stage" style="background:${song.bg}">
              <div class="karaoke-stage-head">
                <div class="karaoke-cover-wrap">
                  ${
                    song.photo
                      ? `<img src="${song.photo}" alt="${escapeHtml(song.viTitle)}" class="karaoke-stage-cover" />`
                      : `<span class="karaoke-big-ico">${song.emoji}</span>`
                  }
                  <span class="karaoke-cover-emoji">${song.emoji}</span>
                </div>
                <div class="karaoke-stage-meta">
                  <div class="karaoke-meta-pills">
                    <span class="karaoke-meta-pill">Bài ${songIdx + 1}/${songsList.length}</span>
                    ${song.tag ? `<span class="karaoke-meta-pill">${escapeHtml(song.tag)}</span>` : ''}
                    ${sungIds.includes(song.id) ? `<span class="karaoke-meta-pill is-sung">✓ Đã hát</span>` : ''}
                  </div>
                  <h3>${escapeHtml(song.title)}</h3>
                  <small>${escapeHtml(song.viTitle)}</small>
                </div>
                <div class="karaoke-step-nav">
                  <button type="button" class="karaoke-nav-btn" id="btn-karaoke-prev" aria-label="Bài trước">◀</button>
                  <button type="button" class="karaoke-nav-btn" id="btn-karaoke-next" aria-label="Bài tiếp">▶</button>
                </div>
              </div>

              <div class="karaoke-lyrics">
                ${song.lines
                  .map((ln, i) => {
                    const tokens = getLineWordTokens(ln);
                    return `
                  <button type="button" class="karaoke-line ${activeLineIdx === i ? 'active' : ''}" data-kline="${i}">
                    <div class="kl-en ${isZh ? 'kl-en--zh' : ''}">
                      ${tokens
                        .map((tok, wIdx) => `<span class="kl-word" data-kword="${wIdx}">${escapeHtml(tok.text)}</span>`)
                        .join(isZh ? '' : ' ')}
                    </div>
                    ${ln.pinyin ? `<div class="kl-pinyin">${escapeHtml(ln.pinyin)}</div>` : ''}
                    <div class="kl-vi">${escapeHtml(ln.vi)}</div>
                    <div class="kl-progress-track" aria-hidden="true"><div class="kl-progress-fill"></div></div>
                  </button>
                `;
                  })
                  .join('')}
              </div>

              <div class="karaoke-controls">
                ${
                  playingMode
                    ? `
                  <div class="karaoke-status-banner" id="karaoke-status-banner">${escapeHtml(karaokeBanner)}</div>
                  <button type="button" class="btn-3d btn-coral btn-block" id="btn-karaoke-stop">⏹️ DỪNG NHẠC</button>
                `
                    : `
                  <div class="karaoke-btn-row">
                    <button type="button" class="btn-3d btn-yellow karaoke-act-btn" id="btn-karaoke-bgm">
                      <span class="kab-main">🎹 Chỉ nhạc nền</span>
                      <span class="kab-sub">Chạy chữ tự ca</span>
                    </button>
                    <button type="button" class="btn-3d btn-green karaoke-act-btn" id="btn-karaoke-play">
                      <span class="kab-main">🎤 Giọng hát mẫu</span>
                      <span class="kab-sub">Giọng tổng hợp · +15 XP</span>
                    </button>
                  </div>
                  <div class="karaoke-tap-hint">👆 Chạm từng câu để nghe riêng, hoặc bấm nút trên để hát cả bài nha!</div>
                `
                }
              </div>
            </div>

            <div class="karaoke-playlist-section">
              <div class="karaoke-playlist-head">
                <h4>🎶 Danh sách ${songsList.length} bài hát ${isZh ? 'Tiếng Trung' : 'cho bé'}</h4>
                <span>Chạm để đổi bài</span>
              </div>

              <div class="karaoke-cat-bar">
                ${KARAOKE_CATEGORIES.map((cat) => {
                  const count =
                    cat.id === 'all'
                      ? songsList.length
                      : songsList.filter((s) => s.category === cat.id).length;
                  return `
                    <button type="button" class="karaoke-cat-pill ${activeCategory === cat.id ? 'active' : ''}" data-kcat="${cat.id}">
                      <span>${cat.emoji}</span>
                      <span>${escapeHtml(cat.label)}</span>
                      <small>${count}</small>
                    </button>
                  `;
                }).join('')}
              </div>

              <div class="karaoke-song-grid">
                ${filteredSongs
                  .map((s) => {
                    const isCurrent = s.id === song.id;
                    const isSung = sungIds.includes(s.id);
                    return `
                      <button type="button" class="karaoke-song-card ${isCurrent ? 'active' : ''} ${isSung ? 'is-sung' : ''}" data-song-id="${s.id}">
                        <div class="ksc-thumb-wrap" style="background:${s.bg}">
                          ${
                            s.photo
                              ? `<img src="${s.photo}" alt="${escapeHtml(s.viTitle)}" class="ksc-thumb" loading="lazy" />`
                              : `<span class="ksc-emoji">${s.emoji}</span>`
                          }
                          ${
                            isCurrent
                              ? `<span class="ksc-badge ksc-badge--now">🎵</span>`
                              : isSung
                                ? `<span class="ksc-badge ksc-badge--done">✓</span>`
                                : ''
                          }
                        </div>
                        <div class="ksc-info">
                          <div class="ksc-vi">${escapeHtml(s.viTitle)}</div>
                          <div class="ksc-en">${escapeHtml(s.title)}</div>
                        </div>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          `
              : `
            ${
              isZh
                ? `
              <div class="tones-demo-card">
                <div class="tones-demo-head">
                  <strong>🎵 4 Thanh Điệu Tiếng Trung</strong>
                  <small>Chạm từng thanh để nghe sự khác nhau nha!</small>
                </div>
                <div class="tones-demo-grid">
                  ${FOUR_TONES_DEMO.map(
                    (t) => `
                    <button type="button" class="tone-tile" data-tone-speak="${escapeHtml(t.speak)}" style="background:${t.bg}; border-color:${t.color}33">
                      <span class="tone-num" style="color:${t.color}">Thanh ${t.tone} (${t.mark})</span>
                      <strong class="tone-syl" style="color:${t.color}">${escapeHtml(t.syl)}</strong>
                      <span class="tone-hz">${escapeHtml(t.hanzi)}</span>
                      <small class="tone-vi">${escapeHtml(t.vi)}</small>
                    </button>
                  `
                  ).join('')}
                </div>
              </div>
            `
                : ''
            }
            <div class="phonics-progress-head">
              <div>
                <h4>${isZh ? '🀄 Bảng Ghép Âm Pinyin cơ bản' : '🌈 Bảng Phiên Âm Phonics A–Z'}</h4>
                <small>${isZh ? 'Chạm từng âm Pinyin để nghe giọng chuẩn Bắc Kinh' : 'Chạm từng chữ cái để nghe ghép vần chuẩn giọng bản xứ'}</small>
              </div>
              <div class="phonics-step-nav">
                <button type="button" class="phonics-nav-btn" id="btn-ph-prev" aria-label="Âm trước">◀</button>
                <button type="button" class="phonics-nav-btn" id="btn-ph-next" aria-label="Âm tiếp">▶</button>
              </div>
            </div>

            <div class="phonics-hero-card" style="background:${item.bg}">
              <div class="phonics-hero-top">
                <div class="phonics-big-letter">
                  <span>${item.letter}</span>${isZh ? '' : `<small>${item.letter.toLowerCase()}</small>`}
                </div>
                <div class="phonics-sound-meta">
                  <span class="phonics-ipa-badge">${escapeHtml(item.sound)}</span>
                  <div class="phonics-vi-cue">Đọc âm: <strong>“${escapeHtml(item.viCue)}”</strong></div>
                  <div class="phonics-word-line"><strong>${escapeHtml(item.word)}</strong>${item.pinyin ? ` <span class="ph-zh-py">${renderTonePinyinHtml(item.pinyin)}</span>` : ''} — ${escapeHtml(item.vi)}</div>
                </div>
                ${
                  item.photo
                    ? `<img src="${item.photo}" alt="${escapeHtml(item.word)}" class="phonics-hero-photo" />`
                    : `<div class="phonics-hero-emoji">${item.emoji}</div>`
                }
              </div>

              <div class="phonics-hero-actions">
                <button type="button" class="btn-3d btn-blue" id="btn-ph-chant">
                  ${SVG_ICONS.speaker} <span>Ghép vần: ${escapeHtml(item.chant)}</span>
                </button>
                <button type="button" class="btn-3d btn-green" id="btn-ph-word">
                  <span>${escapeHtml(item.word)}</span>
                </button>
              </div>
            </div>

            <div class="phonics-az-grid">
              ${deckList.map((p, idx) => {
                const learned = masteredLetters.includes(p.letter);
                return `
                  <button type="button" class="az-tile ${idx === activeIdx ? 'active' : ''} ${learned ? 'learned' : ''}" data-az-idx="${idx}">
                    <strong>${p.letter}</strong>
                    ${isZh ? '' : `<small>${p.letter.toLowerCase()}</small>`}
                  </button>
                `;
              }).join('')}
            </div>
          `
          }
        </div>
      </div>
    `;

    if (scrollTop) {
      const scroller = document.getElementById('phonics-scroll');
      if (scroller) scroller.scrollTo({ top: 0, behavior: 'smooth' });
    }

    document.getElementById('wl-close').addEventListener('click', () => {
      stopKaraoke();
      sound.playTap();
      overlay.classList.add('hidden');
      overlay.innerHTML = '';
      if (onClose) onClose();
    });

    overlay.querySelectorAll('[data-phtab]').forEach((b) => {
      b.addEventListener('click', () => {
        if (subTab === b.dataset.phtab) return;
        stopKaraoke();
        sound.playTap();
        subTab = b.dataset.phtab;
        renderPhonics({ scrollTop: true });
      });
    });

    if (subTab === 'phonics') {
      overlay.querySelectorAll('[data-tone-speak]').forEach((b) => {
        b.addEventListener('click', () => {
          sound.playTap();
          sound.speak(b.dataset.toneSpeak, { rate: 0.72, lang: 'zh' });
        });
      });
      document.getElementById('btn-ph-prev')?.addEventListener('click', () => {
        activeIdx = (activeIdx - 1 + deckList.length) % deckList.length;
        sound.playTap();
        sound.speak(deckList[activeIdx].chant, { rate: 0.76, lang: isZh ? 'zh' : 'en' });
        renderPhonics();
      });
      document.getElementById('btn-ph-next')?.addEventListener('click', () => {
        activeIdx = (activeIdx + 1) % deckList.length;
        sound.playTap();
        sound.speak(deckList[activeIdx].chant, { rate: 0.76, lang: isZh ? 'zh' : 'en' });
        renderPhonics();
      });
      document.getElementById('btn-ph-chant')?.addEventListener('click', () => {
        sound.speak(item.chant, { rate: 0.74, lang: isZh ? 'zh' : 'en' });
      });
      document.getElementById('btn-ph-word')?.addEventListener('click', () => {
        sound.speak(item.word, { lang: isZh ? 'zh' : 'en' });
      });
      overlay.querySelectorAll('[data-az-idx]').forEach((b) => {
        b.addEventListener('click', () => {
          activeIdx = Number(b.dataset.azIdx);
          const picked = deckList[activeIdx];
          const masterRef = isZh
            ? (state.pinyinMastered = state.pinyinMastered || [])
            : (state.phonicsMastered = state.phonicsMastered || []);
          if (!masterRef.includes(picked.letter)) {
            masterRef.push(picked.letter);
            awardXp(state, 3);
            saveState(state);
          }
          sound.playTap();
          sound.speak(picked.chant, { rate: 0.76, lang: isZh ? 'zh' : 'en' });
          renderPhonics();
        });
      });
    } else {
      document.getElementById('btn-karaoke-prev')?.addEventListener('click', () => {
        stopKaraoke();
        const prevIdx = (songIdx - 1 + songsList.length) % songsList.length;
        activeSongId = songsList[prevIdx].id;
        sound.playTap();
        renderPhonics();
      });
      document.getElementById('btn-karaoke-next')?.addEventListener('click', () => {
        stopKaraoke();
        const nextIdx = (songIdx + 1) % songsList.length;
        activeSongId = songsList[nextIdx].id;
        sound.playTap();
        renderPhonics();
      });
      overlay.querySelectorAll('[data-kcat]').forEach((b) => {
        b.addEventListener('click', () => {
          activeCategory = b.dataset.kcat;
          sound.playTap();
          renderPhonics();
        });
      });
      overlay.querySelectorAll('[data-song-id]').forEach((b) => {
        b.addEventListener('click', () => {
          stopKaraoke();
          activeSongId = b.dataset.songId;
          sound.playTap();
          renderPhonics({ scrollTop: true });
        });
      });
      overlay.querySelectorAll('[data-kline]').forEach((b) => {
        b.addEventListener('click', () => {
          sound.unlockAudio?.();
          const lineIdx = Number(b.dataset.kline);
          const ln = song.lines[lineIdx];
          if (!ln) return;
          stopKaraoke();
          const myRun = karaokeRunId;
          activeLineIdx = lineIdx;
          overlay.querySelectorAll('.karaoke-line').forEach((el, i) => {
            el.classList.toggle('active', i === lineIdx);
          });
          if (overlay.querySelector('#btn-karaoke-stop')) renderPhonics();
          playSungLine(song, lineIdx, myRun);
        });
      });
      document.getElementById('btn-karaoke-play')?.addEventListener('click', () => {
        sound.unlockAudio?.();
        startKaraokeSong(song, 'vocal');
      });
      document.getElementById('btn-karaoke-bgm')?.addEventListener('click', () => {
        sound.unlockAudio?.();
        startKaraokeSong(song, 'bgm');
      });
      document.getElementById('btn-karaoke-stop')?.addEventListener('click', () => {
        stopKaraoke();
        renderPhonics();
      });
    }
  }

  renderPhonics();
}

// ============================================================
// Feature #5: Shareable Zalo / Facebook Certificate Modal
// ============================================================
export async function openCertificateModal({ state, avatar, sound, launchConfetti, modalOverlay, closeModal }) {
  modalOverlay.classList.remove('hidden');
  modalOverlay.innerHTML = `
    <div class="modal-sheet modal-sheet--tall cert-modal-sheet">
      <div class="cert-modal-head">
        <h3>🏆 Giấy Khen Bé Giỏi Tiếng ${state.lang === 'zh' ? 'Trung' : 'Anh'}</h3>
        <button class="icon-close-btn" id="cert-close">✕</button>
      </div>
      <div class="cert-preview-wrap" id="cert-preview-wrap">
        <div class="cert-loading">Đang vẽ Giấy Khen đẹp cho ${escapeHtml(state.kidName)}... ✨</div>
      </div>
      <div class="cert-actions">
        <button type="button" class="btn-3d btn-green btn-lg btn-block" id="btn-cert-share" disabled>
          📤 GỬI ZALO / FACEBOOK NGAY
        </button>
        <button type="button" class="btn-3d btn-blue btn-block" id="btn-cert-download" disabled>
          💾 Tải ảnh Giấy Khen (.PNG)
        </button>
      </div>
      <p class="cert-share-note" id="cert-status-note">💡 Gửi khoe Ông Bà và cả nhà để khích lệ bé chăm học mỗi ngày nha!</p>
    </div>
  `;

  document.getElementById('cert-close').addEventListener('click', closeModal);

  const { learnedWordIds, completedLessons } = getLangProgress(state);
  const doneCore = getAllLessonsForLang(state.lang).filter((l) => completedLessons[l.id]).length;
  const dataUrl = await renderCertificateDataUrl({
    kidName: state.kidName || 'Bé Yêu',
    avatarImg: avatar?.img || '/assets/images/minh-laugh.jpg',
    xp: state.xp || 0,
    streak: state.streak || 1,
    lang: state.lang,
    learnedCount: learnedWordIds.length,
    completedLessons: doneCore,
    stickersCount: (state.unlockedStickers || []).length,
    petName: state.pet?.name || 'Milo',
  });

  const wrap = document.getElementById('cert-preview-wrap');
  if (wrap) {
    wrap.innerHTML = `<img src="${dataUrl}" alt="Giấy Khen Mình Study" class="cert-preview-img" />`;
  }
  const shareBtn = document.getElementById('btn-cert-share');
  const dlBtn = document.getElementById('btn-cert-download');
  const noteEl = document.getElementById('cert-status-note');
  if (shareBtn) shareBtn.disabled = false;
  if (dlBtn) dlBtn.disabled = false;

  shareBtn?.addEventListener('click', async () => {
    sound.playCelebration();
    const outcome = await shareOrDownloadCertificate(dataUrl, state.kidName, state.lang);
    if (outcome === 'shared') {
      launchConfetti(1800);
      if (noteEl) noteEl.textContent = '🎉 Đã mở bảng chia sẻ Zalo / Facebook thành công!';
    } else if (outcome === 'downloaded') {
      launchConfetti(1800);
      if (noteEl) noteEl.textContent = '✅ Đã tải ảnh Giấy Khen về máy — ba mẹ gửi ngay vào Zalo gia đình nha!';
    }
  });

  dlBtn?.addEventListener('click', () => {
    sound.playCorrect();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `GiayKhen_MinhStudy_${(state.kidName || 'BeYeu').replace(/\s+/g, '_')}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    launchConfetti(1600);
    if (noteEl) noteEl.textContent = '✅ Đã lưu ảnh Giấy Khen (.PNG) vào máy!';
  });
}
