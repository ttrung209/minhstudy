// ============================================================
// Mình Study Feature #5: Shareable Zalo / Facebook Certificate Generator
// Renders a crisp 1080x1350 PNG "Giấy Khen Bé Giỏi" on HTML5 Canvas
// ============================================================

function loadImageSafe(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function languageName(lang) {
  return lang === 'ja' ? 'Tiếng Nhật' : lang === 'zh' ? 'Tiếng Trung' : 'Tiếng Anh';
}

function getRankTitle(xp, completedCount, lang) {
  if (completedCount >= 25 || xp >= 800) return `👑 Đại Sứ ${languageName(lang)} Nhí Mình Study`;
  if (completedCount >= 12 || xp >= 350) return `🌟 Ngôi Sao ${languageName(lang)} Xuất Sắc`;
  if (completedCount >= 4 || xp >= 100) return `🚀 Nhà Thám Hiểm ${languageName(lang)} Siêu Giỏi`;
  return `🐣 Bé Yêu Chăm Học ${languageName(lang)}`;
}

export async function renderCertificateDataUrl({
  lang = 'en',
  kidName = 'Bé Yêu',
  avatarImg = '/assets/images/minh-laugh.jpg',
  xp = 0,
  streak = 1,
  learnedCount = 0,
  completedLessons = 0,
  stickersCount = 1,
  petName = 'Milo',
}) {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 1. Warm Cream & Pastel Sunburst Background
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#FFFDF2');
  bgGrad.addColorStop(0.5, '#FFF8E3');
  bgGrad.addColorStop(1, '#EFF9FF');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative pastel circles
  ctx.save();
  ctx.fillStyle = 'rgba(255, 200, 0, 0.14)';
  ctx.beginPath();
  ctx.arc(140, 150, 170, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(28, 176, 246, 0.11)';
  ctx.beginPath();
  ctx.arc(950, 180, 190, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(88, 204, 2, 0.10)';
  ctx.beginPath();
  ctx.arc(910, 1180, 210, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 75, 130, 0.09)';
  ctx.beginPath();
  ctx.arc(150, 1170, 180, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Royal Golden Outer & Inner Frames
  drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 48);
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(180, 130, 20, 0.15)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  ctx.fill();
  ctx.shadowColor = 'transparent';

  const borderGrad = ctx.createLinearGradient(0, 44, W, H - 44);
  borderGrad.addColorStop(0, '#FFC800');
  borderGrad.addColorStop(0.5, '#FF9600');
  borderGrad.addColorStop(1, '#58CC02');
  ctx.lineWidth = 12;
  ctx.strokeStyle = borderGrad;
  ctx.stroke();

  drawRoundedRect(ctx, 68, 68, W - 136, H - 136, 36);
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 10]);
  ctx.strokeStyle = '#FFD966';
  ctx.stroke();
  ctx.setLineDash([]);

  // 3. Top Brand Ribbon
  drawRoundedRect(ctx, W / 2 - 220, 104, 440, 62, 31);
  const pillGrad = ctx.createLinearGradient(W / 2 - 220, 0, W / 2 + 220, 0);
  pillGrad.addColorStop(0, '#58CC02');
  pillGrad.addColorStop(1, '#1CB0F6');
  ctx.fillStyle = pillGrad;
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 30px "Baloo 2", "Nunito", -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✨ MÌNH STUDY ✨', W / 2, 136);

  // 4. Certificate Heading
  ctx.fillStyle = '#D97706';
  ctx.font = '900 54px "Baloo 2", "Nunito", -apple-system, sans-serif';
  ctx.fillText('GIẤY KHEN BÉ GIỎI', W / 2, 232);

  ctx.fillStyle = '#64748B';
  ctx.font = '700 24px "Nunito", -apple-system, sans-serif';
  ctx.fillText(lang === 'ja' ? 'CERTIFICATE OF JAPANESE ACHIEVEMENT' : lang === 'zh' ? 'CERTIFICATE OF CHINESE ACHIEVEMENT' : 'CERTIFICATE OF ENGLISH ACHIEVEMENT', W / 2, 278);

  // 5. Golden Medallion with Kid's Real Pixar Avatar
  const avImg = await loadImageSafe(avatarImg || '/assets/images/minh-laugh.jpg');
  const cx = W / 2;
  const cy = 445;
  const r = 112;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r + 14, 0, Math.PI * 2);
  const ringGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  ringGrad.addColorStop(0, '#FFE066');
  ringGrad.addColorStop(0.5, '#FF9600');
  ringGrad.addColorStop(1, '#FFC800');
  ctx.fillStyle = ringGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  if (avImg) {
    const scale = Math.max((r * 2) / avImg.width, (r * 2) / avImg.height);
    const dw = avImg.width * scale;
    const dh = avImg.height * scale;
    ctx.drawImage(avImg, cx - dw / 2, cy - dh / 2, dw, dh);
  } else {
    ctx.fillStyle = '#FFF4CC';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  ctx.restore();

  // Crown & Stars beside medallion
  ctx.font = '56px -apple-system, sans-serif';
  ctx.fillText('🏆', cx - 195, cy + 8);
  ctx.fillText('🌟', cx + 195, cy + 8);

  // 6. Kid Name & Rank Banner
  ctx.fillStyle = '#475569';
  ctx.font = '700 28px "Nunito", -apple-system, sans-serif';
  ctx.fillText('Chúc mừng bạn nhỏ siêu giỏi:', W / 2, 610);

  ctx.fillStyle = '#1E293B';
  ctx.font = '900 72px "Baloo 2", "Nunito", -apple-system, sans-serif';
  ctx.fillText(String(kidName || 'Bé Yêu').slice(0, 22), W / 2, 690);

  // Rank Pill
  const rankTitle = getRankTitle(xp, completedLessons, lang);
  drawRoundedRect(ctx, W / 2 - 330, 745, 660, 62, 31);
  ctx.fillStyle = '#FEF3C7';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FCD34D';
  ctx.stroke();

  ctx.fillStyle = '#B45309';
  ctx.font = '800 30px "Nunito", -apple-system, sans-serif';
  ctx.fillText(rankTitle, W / 2, 777);

  // 7. 4 Live Achievement Stat Boxes (2x2)
  const stats = [
    { icon: '📚', val: `${learnedCount} từ`, label: 'Từ vựng đã học', bg: '#E8FAD8', fg: '#3F9900' },
    { icon: '🎯', val: `${completedLessons} bài`, label: 'Bài đã hoàn thành', bg: '#E0F5FF', fg: '#0369A1' },
    { icon: '⭐', val: `${xp} XP`, label: 'Điểm thưởng tích lũy', bg: '#FFF4CC', fg: '#B45309' },
    { icon: '🔥', val: `${streak} ngày`, label: 'Chuỗi học chăm chỉ', bg: '#FFE4EC', fg: '#BE185D' },
  ];

  const boxW = 415;
  const boxH = 148;
  const gap = 30;
  const startX = (W - (boxW * 2 + gap)) / 2;
  const startY = 846;

  stats.forEach((st, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = startX + col * (boxW + gap);
    const by = startY + row * (boxH + gap);

    drawRoundedRect(ctx, bx, by, boxW, boxH, 28);
    ctx.fillStyle = st.bg;
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.font = '54px -apple-system, sans-serif';
    ctx.fillText(st.icon, bx + 28, by + 76);

    ctx.fillStyle = st.fg;
    ctx.font = '900 44px "Baloo 2", "Nunito", -apple-system, sans-serif';
    ctx.fillText(st.val, bx + 114, by + 58);

    ctx.fillStyle = '#475569';
    ctx.font = '700 24px "Nunito", -apple-system, sans-serif';
    ctx.fillText(st.label, bx + 114, by + 105);
  });

  // 8. Footer Note & Date
  ctx.textAlign = 'center';
  const today = new Date();
  const dateStr = `Ngày ${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;
  ctx.fillStyle = '#64748B';
  ctx.font = '700 24px "Nunito", -apple-system, sans-serif';
  ctx.fillText(
    `🏅 Bộ sưu tập: ${stickersCount} Sticker • Bạn thú cưng: ${petName} • ${dateStr}`,
    W / 2,
    1204
  );

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 26px "Nunito", -apple-system, sans-serif';
  ctx.fillText(`Học ${languageName(lang)} mỗi ngày miễn phí tại https://minhstudy.com`, W / 2, 1252);

  return canvas.toDataURL('image/png');
}

export async function shareOrDownloadCertificate(dataUrl, kidName = 'BeYeu', lang = 'en') {
  const safeName = String(kidName || 'Mình Study')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_');
  const fileName = `GiayKhen_MinhStudy_${safeName}.png`;

  try {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    const file = new File([blob], fileName, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: `Giấy Khen ${languageName(lang)} của ${kidName} — Mình Study`,
        text: `🎉 Khoe Giấy Khen học ${languageName(lang)} siêu giỏi của ${kidName} trên Mình Study (https://minhstudy.com)!`,
        files: [file],
      });
      return 'shared';
    }
  } catch (err) {
    if (err?.name === 'AbortError') return 'cancelled';
  }

  // Fallback instant PNG download (works everywhere!)
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  return 'downloaded';
}
