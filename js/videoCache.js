// ============================================================
// Mình Study Instant 0ms Video Preloader & Persistent Cache
// Prefetches short Veo MP4 clips into Cache API + in-memory
// blob: URLs so lesson flashcards start playing in <15ms!
// ============================================================

const VIDEO_CACHE_NAME = 'minhstudy-video-v1';
const blobUrlMap = new Map();
const inFlightMap = new Map();

export const isAppleMobile = typeof navigator !== 'undefined' && (
  /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
);

const escapeAttr = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
);

export function renderMotionClip(url, poster, className, label = '') {
  if (isAppleMobile) {
    // An animated image cannot invoke the native media player in an iOS WebView.
    const image = url.replace(/\.mp4(?:\?.*)?$/, '.webp');
    return `<img src="${escapeAttr(image)}" data-motion-poster="${escapeAttr(poster)}"
      class="${escapeAttr(className)} app-motion" alt="${escapeAttr(label)}" decoding="async" />`;
  }
  return `<video src="${escapeAttr(getInstantVideoSrc(url))}" poster="${escapeAttr(poster)}"
    class="${escapeAttr(className)} app-motion" autoplay loop muted playsinline webkit-playsinline
    disablepictureinpicture disableremoteplayback preload="auto" aria-label="${escapeAttr(label)}"></video>`;
}

if (typeof document !== 'undefined') {
  document.addEventListener('error', event => {
    const image = event.target;
    if (!image?.matches?.('img[data-motion-poster]')) return;
    const poster = image.dataset.motionPoster;
    delete image.dataset.motionPoster;
    if (poster) image.src = poster;
  }, true);
}

async function fetchAndCacheBlobUrl(url) {
  if (isAppleMobile || !url) return null;
  if (blobUrlMap.has(url)) return blobUrlMap.get(url);
  if (inFlightMap.has(url)) return inFlightMap.get(url);

  const task = (async () => {
    try {
      let res = null;
      const canCache = typeof caches !== 'undefined';

      if (canCache) {
        try {
          const cache = await caches.open(VIDEO_CACHE_NAME);
          res = await cache.match(url);
          if (!res) {
            const netRes = await fetch(url, { mode: 'same-origin' });
            if (netRes.ok && netRes.status === 200) {
              cache.put(url, netRes.clone()).catch(() => {});
              res = netRes;
            }
          }
        } catch {
          // Fallback to plain fetch if Cache API unavailable in private browsing
        }
      }

      if (!res) {
        const netRes = await fetch(url, { mode: 'same-origin' });
        if (!netRes.ok) return null;
        res = netRes;
      }

      const blob = await res.blob();
      if (!blob || blob.size < 1024) return null;
      const objUrl = URL.createObjectURL(blob);
      blobUrlMap.set(url, objUrl);
      return objUrl;
    } catch {
      return null;
    } finally {
      inFlightMap.delete(url);
    }
  })();

  inFlightMap.set(url, task);
  return task;
}

/**
 * Returns an instant in-memory blob: URL if preloaded;
 * otherwise starts background caching and returns the faststart network URL.
 */
function getInstantVideoSrc(url) {
  if (!url) return '';
  const cached = blobUrlMap.get(url);
  if (cached) return cached;
  fetchAndCacheBlobUrl(url);
  return url;
}

/**
 * Preload all animated videos belonging to a lesson immediately on lesson open.
 */
export function preloadLessonVideos(lesson, wordMap) {
  if (!lesson || !wordMap) return;
  const ids = Array.isArray(lesson.wordIds) ? lesson.wordIds : [];
  for (const id of ids) {
    const v = wordMap[id]?.animVideo;
    if (v) fetchAndCacheBlobUrl(v);
  }
}

/**
 * Preload an explicit list of video URLs into Cache API + in-memory blob: URLs.
 */
export function preloadVideoUrls(urls = []) {
  if (!Array.isArray(urls) || !urls.length) return;
  for (const u of urls) {
    if (u) fetchAndCacheBlobUrl(u);
  }
}

/**
 * Gently warm up the first batch of animated videos during idle time
 * right after the first screen paints so transitions play at 0ms!
 */
export function warmStartupVideos(wordsMap, extraUrls = [], maxCount = 6) {
  if (typeof window === 'undefined') return;
  const urls = [];
  if (Array.isArray(extraUrls)) {
    for (const u of extraUrls) {
      if (u && !urls.includes(u)) urls.push(u);
    }
  }
  if (wordsMap) {
    let added = 0;
    for (const w of Object.values(wordsMap)) {
      if (w?.animVideo && !urls.includes(w.animVideo)) {
        urls.push(w.animVideo);
        added++;
        if (added >= maxCount) break;
      }
    }
  }
  if (!urls.length) return;

  const run = () => {
    Promise.allSettled(urls.map((u) => fetchAndCacheBlobUrl(u)));
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(run, { timeout: 1500 });
  } else {
    setTimeout(run, 450);
  }
}
