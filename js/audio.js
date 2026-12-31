// ============================================================
// MinhStudy Ultra-Fast Audio Engine (4-Layer Speed Optimization)
// Layer 0: Static Pre-generated M4A Baby Packs (/assets/audio/en_girl & en_boy) -> ~10ms, 0 API quota, Offline!
// Layer 1: RAM Decoded AudioBuffer Cache -> 0ms instant replay!
// Layer 2: Persistent Browser Cache API (minhstudy-audio-v1) -> <10ms across reloads!
// Layer 3: Vercel Edge CDN-cached GET /api/tts-en & /api/tts-vi (s-maxage=1yr)
// Layer 4: Fast 1.8s timeout fallback -> browser SpeechSynthesis (never hangs!)
// ============================================================

import { VOCAL_FRAMES } from './phonicsData.js';

export const VOICE_PERSONAS = [
  {
    id: 'baby_girl',
    emoji: '👧',
    name: 'Bé Gái Cute',
    shortName: 'Bé Gái',
    desc: 'Bé gái dễ thương (Ana Neural & Miền Nam)',
    bg: '#FFE5F1',
    color: '#E11D74',
    staticPack: 'en_girl',
    staticExt: 'mp3',
    viStaticPack: 'vi_girl',
    enServerVoice: 'Ana',
    enBaseWpm: 136,
    enPlaybackRate: 1.0,
    enPitch: 1.52,
    enRateFactor: 0.94,
    viRateWpm: 126,
    viPlaybackRate: 1.24,
    viFallbackPitch: 1.08,
    enPreferred: ['Samantha', 'Superstar', 'Karen', 'Google US English'],
    gender: 'female',
  },
  {
    id: 'teacher_female',
    emoji: '👩‍🏫',
    name: 'Cô Giáo',
    shortName: 'Cô Giáo',
    desc: 'Cô giáo Mỹ & Miền Nam dịu dàng',
    bg: '#E8FAD8',
    color: '#46A302',
    staticPack: 'en_teacher',
    staticExt: 'mp3',
    viStaticPack: 'vi_nam',
    enServerVoice: 'Jenny',
    enBaseWpm: 144,
    enPlaybackRate: 1.0,
    enPitch: 1.04,
    enRateFactor: 1.0,
    viRateWpm: 162,
    viPlaybackRate: 1.0,
    viFallbackPitch: 1.02,
    enPreferred: ['Samantha', 'Google US English', 'Karen', 'Moira'],
    gender: 'female',
  },
];

export function getVoicePersona(id) {
  return VOICE_PERSONAS.find((p) => p.id === id) || VOICE_PERSONAS[0];
}

const AUDIO_CACHE_NAME = 'minhstudy-audio-v4';
const NORTHERN_VI_BLOCKLIST = ['google tiếng việt', 'hoaimy', 'namminh', 'microsoft'];

function slugifyEn(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

function slugifyVi(s) {
  return String(s || '')
    .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, ' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 72);
}

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.voices = [];
    this.sfxEnabled = true;
    this.voiceRate = 0.88;
    this.voicePersona = 'baby_girl';
    this.viVoiceEnabled = true;
    this.activeLang = 'en';
    this.geminiApiKey = '';
    this._seqTimer = null;
    this._activeSource = null;
    this._activeAbort = null;
    this._speechToken = 0;
    this._decodedCache = new Map();
    this._inFlight = new Map();
    this._staticSlugs = new Set();
    this._staticViSlugs = new Set();
    this._staticIndexLoaded = this._loadStaticAudioIndex();
    this._initVoices();
    this.appleMobile = typeof navigator !== 'undefined' &&
      (/iPhone|iPad|iPod/.test(navigator.userAgent) ||
       (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
    if (this.appleMobile) {
      const unlock = () => this.unlockAudio();
      document.addEventListener('touchend', unlock, { capture: true, passive: true });
      document.addEventListener('click', unlock, true);
      document.addEventListener('visibilitychange', () => {
        this.primed = false;
        this.resuming = null;
        if (!document.hidden && this.ctx) this.resumeAudio();
      });
    }
  }

  async _loadStaticAudioIndex() {
    try {
      const [enRes, viRes] = await Promise.all([
        fetch('/assets/audio/index.json').catch(() => null),
        fetch('/assets/audio/vi_index.json').catch(() => null),
      ]);
      if (enRes?.ok) {
        const list = await enRes.json();
        if (Array.isArray(list)) list.forEach((s) => this._staticSlugs.add(s));
      }
      if (viRes?.ok) {
        const viList = await viRes.json();
        if (Array.isArray(viList)) viList.forEach((s) => this._staticViSlugs.add(s));
      }
    } catch {}
  }

  _initVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const load = () => {
      this.voices = window.speechSynthesis.getVoices() || [];
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
  }

  _ensureCtx({ ignoreSfxMute = false } = {}) {
    if (!ignoreSfxMute && !this.sfxEnabled) return null;
    try {
      if (!this.ctx || this.ctx.state === 'closed') {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.resuming = null;
        this.primed = false;
      }
      if (this.ctx.state !== 'running' && !this.resuming) {
        const ctx = this.ctx;
        let timer;
        const pending = Promise.race([
          ctx.resume(),
          new Promise(resolve => { timer = setTimeout(resolve, 1200); }),
        ]).catch(() => {}).finally(() => {
          clearTimeout(timer);
          if (this.resuming === pending) this.resuming = null;
        });
        this.resuming = pending;
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  setSession(type) {
    if (!this.appleMobile) return;
    if (type === 'auto') this.primed = false;
    try {
      const session = navigator.audioSession;
      if (session && session.type !== type) session.type = type;
    } catch {} // Older WebKit versions only support the default session.
  }

  // Start a silent sample inside the gesture, before any fetch or decode.
  unlockAudio() {
    if (this.primed && this.ctx?.state === 'running') return this.ctx;
    this.setSession('playback');
    // A resume requested during background prefetch may still be blocked.
    if (this.ctx?.state !== 'running') this.resuming = null;
    const ctx = this._ensureCtx({ ignoreSfxMute: true });
    if (!ctx) return null;
    try {
      const prime = ctx.createBufferSource();
      prime.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
      prime.connect(ctx.destination);
      prime.start();
      this.primed = true;
    } catch {}
    return ctx;
  }

  async resumeAudio() {
    this.setSession('playback');
    const ctx = this._ensureCtx({ ignoreSfxMute: true });
    if (ctx && ctx.state !== 'running') await this.resuming;
    return ctx?.state === 'running' ? ctx : null;
  }

  setConfig({ sfxEnabled, voiceRate, voicePersona, viVoiceEnabled, activeLang, geminiApiKey } = {}) {
    if (typeof sfxEnabled === 'boolean') this.sfxEnabled = sfxEnabled;
    if (typeof voiceRate === 'number') this.voiceRate = voiceRate;
    if (typeof voicePersona === 'string') this.voicePersona = voicePersona;
    if (typeof viVoiceEnabled === 'boolean') this.viVoiceEnabled = viVoiceEnabled;
    if (['en','zh','ja'].includes(activeLang)) this.activeLang = activeLang;
    if (typeof geminiApiKey === 'string') this.geminiApiKey = geminiApiKey;
  }

  _refreshVoices() {
    if (!this.voices.length && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.voices = window.speechSynthesis.getVoices() || [];
    }
    return this.voices;
  }

  _pickEnglishVoice(persona) {
    const voices = this._refreshVoices();
    const enVoices = voices.filter((v) => (v.lang || '').toLowerCase().startsWith('en'));
    for (const name of persona.enPreferred) {
      const hit = enVoices.find((v) => v.name.toLowerCase().includes(name.toLowerCase()));
      if (hit) return hit;
    }
    return enVoices.find((v) => v.lang === 'en-US') || enVoices[0] || null;
  }

  _pickChineseVoice(persona) {
    const voices = this._refreshVoices();
    const zhVoices = voices.filter((v) => {
      const lg = (v.lang || '').toLowerCase();
      return lg.startsWith('zh-cn') || lg.startsWith('zh_cn') || lg === 'zh' || lg.startsWith('cmn');
    });
    const preferred = persona.id === 'baby_girl'
      ? ['Tingting', 'Meijia', 'Google 普通话', 'Xiaoyi', 'Sinji']
      : ['Tingting', 'Google 普通话', 'Xiaoxiao', 'Meijia'];
    for (const name of preferred) {
      const hit = zhVoices.find((v) => v.name.toLowerCase().includes(name.toLowerCase()));
      if (hit) return hit;
    }
    return zhVoices[0] || voices.find((v) => (v.lang || '').toLowerCase().startsWith('zh')) || null;
  }

  _pickSouthernViBrowserVoice() {
    const voices = this._refreshVoices();
    const viVoices = voices.filter((v) => (v.lang || '').toLowerCase().startsWith('vi'));
    const linh = viVoices.find((v) => v.name.toLowerCase().includes('linh'));
    if (linh) return linh;
    return (
      viVoices.find(
        (v) => !NORTHERN_VI_BLOCKLIST.some((bad) => v.name.toLowerCase().includes(bad))
      ) ||
      viVoices[0] ||
      null
    );
  }

  _emitSpeaking(isSpeaking) {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('kidigo:speaking', { detail: { speaking: isSpeaking } }));
    }
  }

  stopSpeech() {
    this._speechToken += 1;
    if (this._seqTimer) {
      clearTimeout(this._seqTimer);
      this._seqTimer = null;
    }
    if (this._activeAbort) {
      try {
        this._activeAbort.abort();
      } catch {}
      this._activeAbort = null;
    }
    if (this._activeSource) {
      try {
        this._activeSource.onended = null;
        this._activeSource.stop();
      } catch {}
      this._activeSource = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this._emitSpeaking(false);
  }

  _resolveEnglishAudioUrl(cleanEn, persona) {
    const slug = slugifyEn(cleanEn);
    if (persona.staticPack && this._staticSlugs.has(slug)) {
      const ext = persona.staticExt || 'mp3';
      return `/assets/audio/${persona.staticPack}/${slug}.${ext}`;
    }
    const qs = new URLSearchParams({
      voice: persona.enServerVoice,
      text: cleanEn,
      rateWpm: String(persona.enBaseWpm),
    });
    return `/api/tts-en?${qs.toString()}`;
  }

  _resolveChineseAudioUrl(cleanZh, persona) {
    const zhVoice = persona.id === 'baby_girl' ? 'Xiaoyi' : 'Xiaoxiao';
    const qs = new URLSearchParams({
      voice: zhVoice,
      text: cleanZh,
      rateWpm: String(persona.id === 'baby_girl' ? 132 : 140),
    });
    return `/api/tts-zh?${qs.toString()}`;
  }

  _resolveViAudioUrl(cleanVi, persona) {
    const qs = new URLSearchParams({
      text: cleanVi,
      rateWpm: String(persona.viRateWpm),
    });
    return `/api/tts-vi?${qs.toString()}`;
  }

  // Fetch & decode audio with RAM cache + Persistent Browser Cache API + deduplication
  async _loadAudioBuffer(url, { timeoutMs = 2000, silent = false } = {}) {
    if (this._decodedCache.has(url)) {
      return this._decodedCache.get(url);
    }

    const ctx = this._ensureCtx({ ignoreSfxMute: true });
    if (!ctx) return null;

    if (this._inFlight.has(url)) {
      return this._inFlight.get(url);
    }

    const loadPromise = (async () => {
      try {
        let response = null;

        // 1. Check persistent Browser Cache API first (< 5ms offline!)
        if ('caches' in window) {
          try {
            const cache = await caches.open(AUDIO_CACHE_NAME);
            response = await cache.match(url);
          } catch {}
        }

        // 2. Fetch from Vercel Edge CDN / static asset if not cached
        if (!response) {
          const controller = new AbortController();
          if (!silent) this._activeAbort = controller;
          const timer = setTimeout(() => controller.abort(), timeoutMs);
          try {
            const headers = {};
            if (url.startsWith('/api/') && this.geminiApiKey) {
              headers['x-gemini-api-key'] = this.geminiApiKey;
            }
            const fetched = await fetch(url, { headers, signal: controller.signal });
            clearTimeout(timer);
            if (!fetched.ok) return null;
            response = fetched;
            // Persist in Browser Cache API for instant future loads
            if ('caches' in window) {
              const copy = fetched.clone();
              caches
                .open(AUDIO_CACHE_NAME)
                .then((c) => c.put(url, copy))
                .catch(() => {});
            }
          } finally {
            clearTimeout(timer);
            if (!silent && this._activeAbort === controller) this._activeAbort = null;
          }
        }

        const arrBuf = await response.arrayBuffer();
        const audioBuffer = await ctx.decodeAudioData(arrBuf);
        if (this._decodedCache.size > 120) {
          const first = this._decodedCache.keys().next().value;
          this._decodedCache.delete(first);
        }
        this._decodedCache.set(url, audioBuffer);
        return audioBuffer;
      } catch {
        return null;
      } finally {
        this._inFlight.delete(url);
      }
    })();

    this._inFlight.set(url, loadPromise);
    return loadPromise;
  }

  _playDecodedBuffer(audioBuffer, playbackRate = 1.0, onEnd = null) {
    const ctx = this._ensureCtx({ ignoreSfxMute: true });
    if (!ctx || !audioBuffer) return false;
    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.playbackRate.value = playbackRate;
    source.connect(ctx.destination);
    this._activeSource = source;
    this._emitSpeaking(true);
    source.onended = () => {
      if (this._activeSource === source) this._activeSource = null;
      this._emitSpeaking(false);
      if (onEnd) onEnd();
    };
    source.start(0);
    return true;
  }

  async karaokeVoice(songId, lineIndex) {
    if (songId === 'ja_star') {
      const full = await this._loadAudioBuffer('/assets/audio/karaoke/ja/star-v97.wav', {timeoutMs:14000,silent:true});
      if (!full || lineIndex < 0 || lineIndex > 5) return null;
      const from = Math.round(lineIndex * full.length / 6);
      const end = Math.round((lineIndex+1) * full.length / 6);
      const clip = this.ctx.createBuffer(full.numberOfChannels,end-from,full.sampleRate);
      for(let channel=0;channel<full.numberOfChannels;channel++) clip.copyToChannel(full.getChannelData(channel).subarray(from,end),channel);
      return clip;
    }
    if (songId === 'abc' && lineIndex === 1) {
      return this._loadAudioBuffer('/assets/audio/karaoke/abc/2-v87.wav', { timeoutMs: 7000, silent: true });
    }
    const version = songId === 'happy' ? 'v90'
      : ['twinkle', 'happy_birthday', 'old_macdonald'].includes(songId) ? 'v88' : 'v85';
    const url = VOCAL_FRAMES[songId]?.[lineIndex]
      ? `/assets/audio/karaoke/${version}/${songId}-${lineIndex + 1}.wav`
      : `/assets/audio/karaoke/${songId}/${lineIndex + 1}.mp3?v=60`;
    return this._loadAudioBuffer(url, { timeoutMs: 7000, silent: true });
  }

  prefetchJapanese(texts = []) {
    this._jaUpcoming = [...new Set(texts.filter(Boolean).map(text => text.trim()))].slice(0,5);
    if (this._jaIdle || this._jaLoading) return;
    const start = async () => {
      this._jaIdle = null;
      if (document.hidden || navigator.onLine === false || navigator.connection?.saveData) return;
      this._jaLoading = true;
      try {
        while (this._jaUpcoming.length && !document.hidden && navigator.onLine !== false) {
          const text = this._jaUpcoming.shift();
          await this._loadAudioBuffer('/api/tts-ja?v=95&text=' + encodeURIComponent(text),
            {timeoutMs:14000, silent:true});
        }
      } finally { this._jaLoading = false; }
    };
    this._jaIdle = window.requestIdleCallback
      ? window.requestIdleCallback(start, {timeout:2000}) : setTimeout(start, 700);
  }

  // Background preloader for upcoming lesson words / talk phrases (English or Chinese)
  async prefetchEnglish(texts = [], personaId = null, { allowCloud = false, lang = null } = {}) {
    await this._staticIndexLoaded;
    const persona = getVoicePersona(personaId || this.voicePersona);
    const japanese = texts.filter(text => lang === 'ja' || /[ぁ-ヿ]/u.test(text));
    if (japanese.length) this.prefetchJapanese(japanese);
    const unique = [...new Set(texts.filter(Boolean))].slice(0, 6);
    for (const raw of unique) {
      const clean = String(raw)
        .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (!clean || /[ぁ-ヿ]/u.test(clean)) continue;
      const isZh = lang === 'zh' || (lang !== 'en' && /[\u4e00-\u9fff]/.test(clean));
      const url = isZh
        ? this._resolveChineseAudioUrl(clean, persona)
        : this._resolveEnglishAudioUrl(clean, persona);
      if (url.startsWith('/assets/audio/') || allowCloud || isZh) {
        this._loadAudioBuffer(url, { timeoutMs: 5500, silent: true });
      }
    }
  }

  // Background preloader for Vietnamese story sentences so "Đọc Tiếng Việt" plays instantly!
  async prefetchVietnamese(texts = [], personaId = null) {
    await this._staticIndexLoaded;
    const persona = getVoicePersona(personaId || this.voicePersona);
    const unique = [...new Set(texts.filter(Boolean))].slice(0, 6);
    for (const raw of unique) {
      const cleanVi = String(raw)
        .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, ' ')
        .replace(/["""''()\[\]{}]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (!cleanVi) continue;
      const viSlug = slugifyVi(cleanVi);
      const url = this._staticViSlugs.has(viSlug)
        ? `/assets/audio/${persona.viStaticPack || 'vi_nam'}/${viSlug}.m4a`
        : this._resolveViAudioUrl(cleanVi, persona);
      this._loadAudioBuffer(url, { timeoutMs: 7000, silent: true });
    }
  }

  // Phát giọng Tiếng Trung chuẩn Phổ Thông (Edge Neural XiaoyiNeural/XiaoxiaoNeural -> Cache API -> Verified ZH fallback)
  async speakZh(text, { slow = false, rate = null, personaId = null, onEnd = null } = {}) {
    const cleanZh = String(text || '')
      .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleanZh) {
      if (onEnd) onEnd();
      return;
    }

    this.stopSpeech();
    const myToken = this._speechToken;
    const persona = getVoicePersona(personaId || this.voicePersona);
    const desiredRate = typeof rate === 'number' ? rate : slow ? 0.62 : this.voiceRate;
    const isSlow = slow || desiredRate <= 0.68;
    const finalPlaybackRate = isSlow ? 0.84 : 1.0;

    const url = this._resolveChineseAudioUrl(cleanZh, persona);
    const audioBuffer = await this._loadAudioBuffer(url, { timeoutMs: 5500 });
    if (myToken !== this._speechToken) return;

    if (audioBuffer && await this.resumeAudio()) {
      if (myToken !== this._speechToken) return;
      this._playDecodedBuffer(audioBuffer, finalPlaybackRate, onEnd);
      return;
    }
    if (myToken !== this._speechToken) return;

    // Verified Mandarin Chinese browser fallback
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const voice = this._pickChineseVoice(persona);
        const utter = new SpeechSynthesisUtterance(cleanZh);
        if (voice) utter.voice = voice;
        utter.lang = 'zh-CN';
        utter.rate = Math.max(0.55, Math.min(1.05, Number(desiredRate.toFixed(2))));
        utter.pitch = persona.id === 'baby_girl' ? 1.18 : 1.0;
        utter.volume = 1;
        utter.onstart = () => this._emitSpeaking(true);
        const finish = () => {
          this._emitSpeaking(false);
          if (onEnd) onEnd();
        };
        utter.onend = finish;
        utter.onerror = finish;
        window.speechSynthesis.speak(utter);
        return;
      } catch {}
    }

    if (onEnd) onEnd();
  }

  // Phát giọng Tiếng Anh hoặc Tiếng Trung tự động (ưu tiên Static/Edge Neural -> Cache API -> Native fallback)
  async speak(text, { slow = false, rate = null, personaId = null, lang = null, onEnd = null } = {}) {
    if (lang === 'vi') {
      this.speakVi(text, { personaId, onEnd });
      return;
    }
    const rawStr = String(text || '');
    if (lang === 'ja' || /[ぁ-ヿ]/u.test(rawStr)) {
      this.stopSpeech();
      const token = this._speechToken;
      const finish = failed => {
        if (token !== this._speechToken) return;
        this._emitSpeaking(false);
        if (failed) window.dispatchEvent(new Event('kidigo:ja-unavailable'));
        onEnd?.();
      };
      const url = '/api/tts-ja?v=95&text=' + encodeURIComponent(rawStr.trim());
      let buffer = await this._loadAudioBuffer(url, { timeoutMs: 14000 });
      if (!buffer && token === this._speechToken && navigator.onLine !== false) {
        buffer = await this._loadAudioBuffer(url, {timeoutMs:14000});
      }
      if (token !== this._speechToken) return;
      if (buffer && await this.resumeAudio()) {
        if (token !== this._speechToken) return;
        this._playDecodedBuffer(buffer, slow ? 0.82 : 1, () => finish(false));
      } else finish(true);
      return;
    }
    if (lang === 'zh' || (lang !== 'en' && /[\u4e00-\u9fff]/.test(rawStr))) {
      await this.speakZh(rawStr, { slow, rate, personaId, onEnd });
      return;
    }
    const cleanEn = String(text || '')
      .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, ' ')
      .replace(/Mình\s+Study/gi, 'MinhStudy')
      .replace(/\bB[eé]\s+Th[oỏ]\b/gi, 'Little Bunny')
      .replace(/\bB[eé]\s+Y[eê]u\b/gi, 'Sweetie')
      .replace(/\bB[eé]\s+B[oô]ng\b/gi, 'Fluffy')
      .replace(/\bB[eé]\s+G[aấ]u\b/gi, 'Little Bear')
      .replace(/\bTh[oỏ]\s+Tr[aắ]ng\b/gi, 'White Bunny')
      .replace(/\bC[uú]n\s+B[oô]ng\b/gi, 'Little Puppy')
      .replace(/\bM[eè]o\s+Kem\b/gi, 'Little Kitty')
      .replace(/\bR[oồ]ng\s+Nh[ií]\b/gi, 'Little Dragon')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleanEn) {
      if (onEnd) onEnd();
      return;
    }

    this.stopSpeech();
    const myToken = this._speechToken;
    await this._staticIndexLoaded;
    if (myToken !== this._speechToken) return;

    const persona = getVoicePersona(personaId || this.voicePersona);
    const desiredRate = typeof rate === 'number' ? rate : slow ? 0.58 : this.voiceRate;
    const isSlow = slow || desiredRate <= 0.65;
    const finalPlaybackRate = Number(
      ((persona.enPlaybackRate || 1.0) * (isSlow ? 0.84 : 1.0)).toFixed(2)
    );

    const url = this._resolveEnglishAudioUrl(cleanEn, persona);
    const isStatic = url.startsWith('/assets/audio/');

    // Generous 5.5s timeout for first-hit Edge Neural cloud TTS (instant <15ms once cached in Cache API / CDN!)
    const audioBuffer = await this._loadAudioBuffer(url, {
      timeoutMs: isStatic ? 4000 : 5500,
    });
    if (myToken !== this._speechToken) return;

    if (audioBuffer && await this.resumeAudio()) {
      if (myToken !== this._speechToken) return;
      this._playDecodedBuffer(audioBuffer, finalPlaybackRate, onEnd);
      return;
    }
    if (myToken !== this._speechToken) return;

    // Verified English-only browser fallback (NEVER allow Vietnamese voice to spell English words!)
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const voice = this._pickEnglishVoice(persona);
        if (voice && (voice.lang || '').toLowerCase().startsWith('en')) {
          const utter = new SpeechSynthesisUtterance(cleanEn);
          utter.voice = voice;
          utter.lang = 'en-US';
          utter.rate = Math.max(0.55, Math.min(1.1, Number((desiredRate * persona.enRateFactor).toFixed(2))));
          utter.pitch = persona.enPitch;
          utter.volume = 1;
          utter.onstart = () => this._emitSpeaking(true);
          const finish = () => {
            this._emitSpeaking(false);
            if (onEnd) onEnd();
          };
          utter.onend = finish;
          utter.onerror = finish;
          window.speechSynthesis.speak(utter);
          return;
        }
      } catch {}
    }

    if (onEnd) onEnd();
  }

  // Phát giọng Tiếng Việt chuẩn (Ưu tiên Static Apple Linh -> Cloud Neural / Server Linh -> Native Apple Linh pitch=1.05 không méo dấu!)
  async speakVi(text, { personaId = null, onEnd = null } = {}) {
    const cleanVi = String(text || '')
      .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, ' ')
      .replace(/["""''()\[\]{}]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleanVi) {
      if (onEnd) onEnd();
      return;
    }

    this.stopSpeech();
    const myToken = this._speechToken;
    await this._staticIndexLoaded;
    if (myToken !== this._speechToken) return;
    const persona = getVoicePersona(personaId || this.voicePersona);

    // 1. Static Pre-generated Apple Linh (Giọng Miền Nam Sài Gòn thật 100%, <15ms trên mọi máy!)
    const viSlug = slugifyVi(cleanVi);
    if (this._staticViSlugs.has(viSlug)) {
      const viDir = persona.viStaticPack || 'vi_nam';
      const staticUrl = `/assets/audio/${viDir}/${viSlug}.m4a`;
      const staticBuf = await this._loadAudioBuffer(staticUrl, { timeoutMs: 4000 });
      if (myToken !== this._speechToken) return;
      if (staticBuf && await this.resumeAudio()) {
        if (myToken !== this._speechToken) return;
        this._playDecodedBuffer(staticBuf, persona.viPlaybackRate || 1.0, onEnd);
        return;
      }
      if (myToken !== this._speechToken) return;
    }

    // 2. Server / Cloud Vietnamese TTS (macOS Apple Linh locally; clear Neural Vietnamese on Vercel — NEVER spells out syllables!)
    const url = this._resolveViAudioUrl(cleanVi, persona);
    const audioBuffer = await this._loadAudioBuffer(url, { timeoutMs: 8000 });
    if (myToken !== this._speechToken) return;
    if (audioBuffer && await this.resumeAudio()) {
      if (myToken !== this._speechToken) return;
      const rate = persona.id === 'baby_girl' ? 1.08 : 1.0;
      this._playDecodedBuffer(audioBuffer, rate, onEnd);
      return;
    }
    if (myToken !== this._speechToken) return;

    // 3. Native Apple Linh on iPhone/iPad/Mac with safe natural pitch (<= 1.08 so tones NEVER distort!)
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const southernVoice = this._pickSouthernViBrowserVoice();
      if (southernVoice) {
        try {
          const utter = new SpeechSynthesisUtterance(cleanVi);
          utter.voice = southernVoice;
          utter.lang = 'vi-VN';
          utter.rate = 0.94;
          utter.pitch = Math.min(1.08, persona.viFallbackPitch || 1.02);
          utter.onstart = () => this._emitSpeaking(true);
          const finish = () => {
            this._emitSpeaking(false);
            if (onEnd) onEnd();
          };
          utter.onend = finish;
          utter.onerror = finish;
          window.speechSynthesis.speak(utter);
          return;
        } catch {}
      }
    }

    if (onEnd) onEnd();
  }

  speakBilingual(viText, enText, { enRate = 0.74, personaId = null } = {}) {
    if (!this.viVoiceEnabled || !viText) {
      this.speak(enText, { rate: enRate, personaId, lang: 'en' });
      return;
    }
    this.speakVi(viText, {
      personaId,
      onEnd: () => {
        if (!enText) return;
        this._seqTimer = setTimeout(() => {
          this.speak(enText, { rate: enRate, personaId, lang: 'en' });
        }, 160);
      },
    });
  }

  previewPersona(personaId) {
    const persona = getVoicePersona(personaId);
    const enLine =
      persona.id === 'baby_girl'
        ? 'Hi! I am a cute little girl! Let us learn English!'
        : 'Hello! Let us learn English together slowly!';

    const viLine =
      persona.id === 'baby_girl'
        ? 'Xin chào! Mình là bé gái Bông nè!'
        : 'Chào bé yêu nha! Cô MinhStudy đọc chậm cho bé nghe nè!';

    this.speak(enLine, {
      rate: 0.78,
      personaId: persona.id,
      lang: 'en',
      onEnd: () => {
        this._seqTimer = setTimeout(() => {
          this.speakVi(viLine, { personaId: persona.id });
        }, 160);
      },
    });
  }

  // --- Synthesized Duolingo-like playful SFX ---
  _tone(freq, startTime, duration, type = 'sine', gainVal = 0.14) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(gainVal, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  playTap() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    this._tone(520, now, 0.06, 'sine', 0.08);
  }

  playCorrect() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    this._tone(523.25, now, 0.12, 'triangle', 0.15);
    this._tone(659.25, now + 0.09, 0.14, 'triangle', 0.16);
    this._tone(783.99, now + 0.18, 0.24, 'sine', 0.17);
  }

  playWrong() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    this._tone(310, now, 0.14, 'sine', 0.12);
    this._tone(245, now + 0.12, 0.22, 'sine', 0.12);
  }

  playMatch() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    this._tone(587.33, now, 0.1, 'sine', 0.12);
    this._tone(880, now + 0.08, 0.18, 'triangle', 0.14);
  }

  playCelebration() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.1, 0.2, 0.3, 0.46, 0.56];
    const durs = [0.12, 0.12, 0.12, 0.18, 0.12, 0.36];
    notes.forEach((n, i) => {
      this._tone(n, now + times[i], durs[i], 'triangle', 0.16);
    });
  }

  playChest() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [440, 554.37, 659.25, 880, 1108.73].forEach((n, i) => {
      this._tone(n, now + i * 0.08, 0.22, 'sine', 0.14);
    });
  }
}

export const sound = new SoundEngine();
