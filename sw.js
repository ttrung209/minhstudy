const CACHE_NAME = 'minhstudy-pwa-v99';
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/css/styles.css',
  '/css/tablet.css',
  '/js/icons.js',
  '/js/curriculum.js',
  '/js/curriculumZh.js',
  '/js/japanese.js',
  '/js/chineseReadings.js',
  '/js/japaneseStudio.js',
  '/js/japaneseKaraoke.js',
  '/js/audio.js',
  '/js/storage.js',
  '/js/exercises.js',
  '/js/videoCache.js',
  '/js/aiPhoto.js',
  '/js/talkPractice.js',
  '/js/talkPracticeZh.js',
  '/js/phonicsData.js',
  '/js/phonicsDataZh.js',
  '/js/storyLibrary.js',
  '/js/vietnamStories.js',
  '/js/miniGames.js',
  '/js/storyLibraryZh.js',
  '/js/certificate.js',
  '/js/wonderland.js',
  '/js/app.js',
  '/js/dialogue.js',
  '/js/tracing.js',
  '/assets/images/minh-laugh.jpg',
  '/assets/images/minh-curious.jpg',
  '/assets/images/minh-jump.jpg',
  '/assets/images/minh-cheer.jpg',
  '/assets/images/minh-think.jpg',
  '/assets/images/minh-icon-192.png',
  '/assets/images/minh-icon-512.png',
  '/assets/images/nav-learn.jpg',
  '/assets/images/nav-talk.jpg',
  '/assets/words/teacher-pair.jpg',
  '/assets/images/nav-ai.jpg',
  '/assets/images/nav-vocab.jpg',
  '/assets/images/hub-hunt.jpg',
  '/assets/images/hub-story.jpg',
  '/assets/images/hub-phonics.jpg',
  '/assets/images/pet-puppy.jpg',
  '/assets/images/pet-puppy-lv5.jpg',
  '/assets/images/pet-puppy-lv10.jpg',
  '/assets/images/pet-puppy-lv15.jpg',
  '/assets/images/pet-kitten.jpg',
  '/assets/images/pet-dragon.jpg',
  '/assets/images/pet-bunny.jpg',
  '/assets/images/unit-greetings.jpg',
  '/assets/images/unit-greetings-minh-friend.jpg',
  '/assets/images/unit-colors.jpg',
  '/assets/images/unit-animals.jpg',
  '/assets/images/unit-family.jpg',
  '/assets/images/unit-food.jpg',
  '/assets/images/unit-school.jpg',
  '/assets/images/unit-body.jpg',
  '/assets/images/unit-clothes.jpg',
  '/assets/images/unit-home.jpg',
  '/assets/images/unit-vehicles.jpg',
  '/assets/images/unit-weather.jpg',
  '/assets/images/unit-toys.jpg',
  '/assets/images/unit-veggies.jpg',
  '/assets/images/unit-actions.jpg',
  '/assets/images/unit-ocean.jpg',
  '/assets/images/unit-jobs.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('minhstudy-pwa-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  if (event.request.headers.has('range') || url.pathname.endsWith('.mp4')) return;

  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return res;
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request).then((r) => r || caches.match('/index.html')))
  );
});
