// ============================================================
// Mình Study 60fps Smooth Cross-Dissolve Sprite Player
// Renders 3x3 (9-frame) character animation sheets with silky
// smoothstep cross-blending, zero flicker, and auto-pause offscreen.
// ============================================================

const spriteImageCache = new Map();
const activePlayers = new Map();
let rafId = null;
let io = null;
let initialized = false;

const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function loadSpriteImage(src) {
  if (!src) return Promise.reject(new Error('Missing sprite src'));
  if (spriteImageCache.has(src)) return spriteImageCache.get(src);
  const p = new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = (err) => {
      spriteImageCache.delete(src);
      reject(err);
    };
    img.src = src;
  });
  spriteImageCache.set(src, p);
  return p;
}

function buildSequence(totalFrames, mode) {
  const seq = [];
  for (let i = 0; i < totalFrames; i++) seq.push(i);
  if (mode === 'pingpong' && totalFrames > 2) {
    for (let i = totalFrames - 2; i >= 1; i--) seq.push(i);
  }
  return seq;
}

function drawCell(ctx, img, frameIdx, cols, rows, cw, ch, alpha) {
  const cellW = img.naturalWidth / cols;
  const cellH = img.naturalHeight / rows;
  const col = frameIdx % cols;
  const row = Math.floor(frameIdx / cols);

  // Trim 1.6% inset on each cell edge so adjacent grid tiles never bleed
  const padX = cellW * 0.016;
  const padY = cellH * 0.016;
  const sx = col * cellW + padX;
  const sy = row * cellH + padY;
  const sw = cellW - padX * 2;
  const sh = cellH - padY * 2;

  ctx.globalAlpha = alpha;
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
}

function ensureLoop() {
  if (rafId != null || activePlayers.size === 0) return;
  let lastTs = performance.now();

  const tick = (now) => {
    const dt = Math.min(0.08, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;

    if (document.hidden || REDUCED_MOTION) {
      rafId = requestAnimationFrame(tick);
      return;
    }

    let anyAlive = false;
    for (const [canvas, state] of activePlayers.entries()) {
      if (!canvas.isConnected) {
        activePlayers.delete(canvas);
        if (io) io.unobserve(canvas);
        continue;
      }
      anyAlive = true;
      if (!state.visible || !state.img) continue;

      const stage = canvas.parentElement;
      const isBurst = stage && stage.classList.contains('is-live-burst');
      const speedMult = isBurst ? 1.38 : 1;

      // Sync backing resolution cleanly to rendered CSS size (capped at 2x DPR)
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 4 && rect.height > 4) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.round(rect.width * dpr);
        const targetH = Math.round(rect.height * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
      }
      const cw = canvas.width;
      const ch = canvas.height;
      if (!cw || !ch) continue;

      state.phase = (state.phase + dt * state.fps * speedMult) % state.seq.length;
      const idxA = Math.floor(state.phase);
      const idxB = (idxA + 1) % state.seq.length;
      const frac = state.phase - idxA;
      // Smoothstep curve produces silky frame-to-frame optical blending with zero snap
      const blend = frac * frac * (3 - 2 * frac);

      const ctx = state.ctx;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      drawCell(ctx, state.img, state.seq[idxA], state.cols, state.rows, cw, ch, 1);
      if (blend > 0.005) {
        drawCell(ctx, state.img, state.seq[idxB], state.cols, state.rows, cw, ch, blend);
      }
      ctx.restore();
    }

    if (anyAlive) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  rafId = requestAnimationFrame(tick);
}

function attachCanvas(canvas) {
  if (!canvas || activePlayers.has(canvas) || REDUCED_MOTION) return;
  const src = canvas.dataset.spriteSrc;
  if (!src) return;

  const cols = Math.max(1, parseInt(canvas.dataset.spriteCols || '3', 10));
  const rows = Math.max(1, parseInt(canvas.dataset.spriteRows || '3', 10));
  const total = Math.max(1, parseInt(canvas.dataset.spriteFrames || String(cols * rows), 10));
  const fps = parseFloat(canvas.dataset.spriteFps || '5.2') || 5.2;
  const mode = canvas.dataset.spriteMode || 'loop';
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  // Small phase stagger on grid cards so 4 cards don't move identically in lockstep
  const inVocabGrid = Boolean(canvas.closest('.vocab-card'));
  const stagger = inVocabGrid ? Math.random() * total : 0;

  const state = {
    ctx,
    img: null,
    cols,
    rows,
    fps: inVocabGrid ? fps * 0.85 : fps,
    seq: buildSequence(total, mode),
    phase: stagger,
    visible: true,
  };
  activePlayers.set(canvas, state);
  if (io) io.observe(canvas);

  loadSpriteImage(src)
    .then((img) => {
      if (!activePlayers.has(canvas) || !canvas.isConnected) return;
      state.img = img;
      canvas.classList.add('is-ready');
      ensureLoop();
    })
    .catch(() => {
      activePlayers.delete(canvas);
    });
}

export function scanSpriteCanvases(root = document) {
  if (!root || REDUCED_MOTION) return;
  const list = root.querySelectorAll ? root.querySelectorAll('canvas.word-anim-canvas') : [];
  list.forEach((c) => attachCanvas(c));
}

export function initSpritePlayer() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const st = activePlayers.get(entry.target);
          if (st) st.visible = entry.isIntersecting;
        }
      },
      { rootMargin: '80px' }
    );
  }

  scanSpriteCanvases(document);

  if (typeof MutationObserver !== 'undefined') {
    const mo = new MutationObserver((mutations) => {
      let foundNew = false;
      for (const m of mutations) {
        if (m.addedNodes && m.addedNodes.length > 0) {
          for (const node of m.addedNodes) {
            if (node.nodeType !== 1) continue;
            if (node.matches?.('canvas.word-anim-canvas')) {
              attachCanvas(node);
              foundNew = true;
            } else if (node.querySelector?.('canvas.word-anim-canvas')) {
              scanSpriteCanvases(node);
              foundNew = true;
            }
          }
        }
      }
      if (foundNew) ensureLoop();
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }
}
