// ============================================================
// KidiGo AI Photo-to-Lesson Helper
// Nén ảnh nhẹ mượt cho điện thoại & gọi /api/analyze-photo
// ============================================================

export const AI_LEVELS = [
  {
    id: 'easy',
    icon: '🌱',
    label: 'Dễ',
    age: '3–5t',
    desc: '4 từ đơn',
    xp: 25,
    color: '#58CC02',
    bg: '#E8FAD8',
  },
  {
    id: 'medium',
    icon: '🌿',
    label: 'Vừa',
    age: '5–7t',
    desc: '5 từ + câu',
    xp: 35,
    color: '#1CB0F6',
    bg: '#DFF6FF',
  },
  {
    id: 'hard',
    icon: '🌟',
    label: 'Khó',
    age: '7–9t',
    desc: '6 từ + câu dài',
    xp: 45,
    color: '#A560E8',
    bg: '#F2E7FF',
  },
];

export const SAMPLE_PHOTOS = [
  {
    key: 'family',
    label: 'Gia đình',
    emoji: '👨‍👩‍👧‍👦',
    hint: 'Gia đình thân yêu',
    src: '/assets/images/unit-family.jpg',
  },
  {
    key: 'animals',
    label: 'Thú cưng',
    emoji: '🐶',
    hint: 'Các bạn thú cưng',
    src: '/assets/images/unit-animals.jpg',
  },
  {
    key: 'food',
    label: 'Món ngon',
    emoji: '🍓',
    hint: 'Trái cây và bánh ngọt',
    src: '/assets/images/unit-food.jpg',
  },
];

// Resize image client-side so mobile photos upload fast & fit cleanly in localStorage
export function compressImageFile(file, maxDim = 900, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        const base64 = dataUrl.split(',')[1] || '';

        // Also create a small lightweight thumbnail for localStorage history
        const thumbScale = Math.min(1, 360 / Math.max(img.width, img.height));
        const tw = Math.max(1, Math.round(img.width * thumbScale));
        const th = Math.max(1, Math.round(img.height * thumbScale));
        const tCanvas = document.createElement('canvas');
        tCanvas.width = tw;
        tCanvas.height = th;
        tCanvas.getContext('2d').drawImage(img, 0, 0, tw, th);
        const thumbUrl = tCanvas.toDataURL('image/jpeg', 0.68);

        resolve({ dataUrl, thumbUrl, base64, mimeType: 'image/jpeg', fileName: file.name || 'photo.jpg' });
      };
      img.onerror = () => reject(new Error('Không đọc được file ảnh này.'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Lỗi tải ảnh từ thiết bị.'));
    reader.readAsDataURL(file);
  });
}

export async function loadSamplePhotoAsBase64(sample) {
  const res = await fetch(sample.src);
  const blob = await res.blob();
  const compressed = await compressImageFile(
    new File([blob], `${sample.key}.jpg`, { type: blob.type || 'image/jpeg' }),
    760,
    0.78
  );
  return {
    ...compressed,
    sampleKey: sample.key,
    dataUrl: sample.src,
    thumbUrl: sample.src,
  };
}

export async function requestAiPhotoLesson({
  imageBase64,
  mimeType,
  level,
  hint,
  fileName,
  sampleKey,
  kidName,
  apiKey,
}) {
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers['x-gemini-api-key'] = apiKey;

  const res = await fetch('/api/analyze-photo', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      imageBase64,
      mimeType,
      level,
      hint,
      fileName,
      sampleKey,
      kidName,
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Không thể phân tích ảnh lúc này.');
  }

  const levelMeta = AI_LEVELS.find((l) => l.id === level) || AI_LEVELS[0];
  const lessonId = `ai_${Date.now()}`;
  const customWords = {};
  const wordIds = [];

  (data.lesson.words || []).forEach((w, idx) => {
    const id = `${lessonId}_w${idx}`;
    wordIds.push(id);
    customWords[id] = {
      id,
      en: w.en,
      vi: w.vi,
      phonetic: w.phonetic || '',
      ipa: w.ipa || '',
      emoji: w.emoji || '✨',
      bg: w.bg || '#FFF4CC',
      tip: w.tip || 'Từ vựng thú vị từ bức ảnh của bé!',
      exampleEn: w.exampleEn || w.en,
      exampleVi: w.exampleVi || w.vi,
    };
  });

  return {
    mode: data.mode,
    model: data.model || null,
    lesson: {
      id: lessonId,
      isAiLesson: true,
      level,
      levelLabel: levelMeta.label,
      levelIcon: levelMeta.icon,
      title: data.lesson.title || 'Bài học AI từ ảnh của bé',
      sceneSummaryVi: data.lesson.sceneSummaryVi || 'Cùng học Tiếng Anh từ bức ảnh tuyệt đẹp này nhé!',
      icon: data.lesson.themeIcon || '📸',
      xp: levelMeta.xp,
      stickerId: 'st_photo_ai',
      wordIds,
      customWords,
      phrases: Array.isArray(data.lesson.phrases) ? data.lesson.phrases : [],
      createdAt: Date.now(),
    },
  };
}
