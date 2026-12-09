// ============================================================
// KidiGo Universal TTS Engine (Local macOS + Vercel Cloud 24/7!)
// Thứ tự ưu tiên tự động:
// 1. Local macOS: Apple Linh (giọng Miền Nam), Junior (em bé trai EN), Samantha, Daniel
// 2. Cloud (Vercel/Linux):
//    - Azure Speech Neural (nếu có AZURE_SPEECH_KEY — có sẵn giọng em bé thật en-US-AnaNeural!)
//    - Gemini Native TTS (dùng chung GEMINI_API_KEY — nói giọng em bé EN & giọng Miền Nam!)
// ============================================================

const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { execFile } = require('node:child_process');
let MsEdgeTTS = null;
let OUTPUT_FORMAT = null;
try {
  ({ MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts'));
} catch {}

const ttsAudioCache = new Map();
const MAX_TTS_CACHE = 160;
const ALLOWED_EN_VOICES = new Set(['Ana', 'Jenny', 'Samantha', 'Superstar']);

function cleanTtsText(text) {
  return String(text || '')
    .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 260);
}

function getCache(key) {
  return ttsAudioCache.get(key) || null;
}

function setCache(key, entry) {
  if (ttsAudioCache.size >= MAX_TTS_CACHE) {
    const firstKey = ttsAudioCache.keys().next().value;
    ttsAudioCache.delete(firstKey);
  }
  ttsAudioCache.set(key, entry);
}

// Wrap raw 16-bit PCM (from Gemini TTS 24kHz mono) in a standard 44-byte WAV header
function pcmToWav(pcmBuffer, sampleRate = 24000, channels = 1, bitDepth = 16) {
  const byteRate = (sampleRate * channels * bitDepth) / 8;
  const blockAlign = (channels * bitDepth) / 8;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitDepth, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([header, pcmBuffer]);
}

// 1. macOS Native `say` (only available on local Mac)
function synthesizeMacSay(voiceName, cleanText, rateWpm = 155) {
  if (process.platform !== 'darwin' || process.env.VERCEL) {
    return Promise.reject(new Error('macOS say not available in cloud environment'));
  }
  const safeRate = Math.max(95, Math.min(215, Number(rateWpm) || 155));
  return new Promise((resolve, reject) => {
    const tmpFile = path.join(os.tmpdir(), `kidigo_tts_${crypto.randomBytes(6).toString('hex')}.wav`);
    execFile(
      'say',
      ['-v', voiceName, '-r', String(safeRate), '--file-format=WAVE', '--data-format=LEI16@22050', '-o', tmpFile, cleanText],
      { timeout: 10000 },
      (err) => {
        if (err) {
          fs.unlink(tmpFile, () => {});
          reject(err);
          return;
        }
        fs.readFile(tmpFile, (readErr, buf) => {
          fs.unlink(tmpFile, () => {});
          if (readErr || !buf || buf.length < 5000) {
            reject(readErr || new Error('Empty macOS WAV'));
            return;
          }
          resolve({ buffer: buf, contentType: 'audio/wav' });
        });
      }
    );
  });
}

// 2. Azure Neural Speech TTS (Free F0: 500,000 chars/month, real child voice en-US-AnaNeural!)
async function synthesizeAzureTts({ lang, voiceHint, cleanText, rateWpm }) {
  const key = (process.env.AZURE_SPEECH_KEY || '').trim();
  const region = (process.env.AZURE_SPEECH_REGION || 'southeastasia').trim();
  if (!key) throw new Error('No Azure key');

  const escapeXml = (s) =>
    s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

  const ratePct = rateWpm && rateWpm < 135 ? '-18%' : '-8%';
  let azureVoice = 'en-US-AnaNeural'; // Real American child voice!
  let pitch = '+0%';
  let xmlLang = 'en-US';

  if (lang === 'vi') {
    xmlLang = 'vi-VN';
    azureVoice = voiceHint === 'male' ? 'vi-VN-NamMinhNeural' : 'vi-VN-HoaiMyNeural';
    pitch = voiceHint === 'baby_girl' ? '+18%' : voiceHint === 'baby_boy' ? '+10%' : '+0%';
  } else if (lang === 'zh') {
    xmlLang = 'zh-CN';
    const isKidZh = voiceHint === 'Xiaoyi' || voiceHint === 'baby_girl' || voiceHint === 'Ana';
    azureVoice = isKidZh ? 'zh-CN-XiaoyiNeural' : 'zh-CN-XiaoxiaoNeural';
    pitch = isKidZh ? '+6%' : '+0%';
  } else {
    if (voiceHint === 'Junior') {
      azureVoice = 'en-US-AnaNeural';
      pitch = '-4%';
    } else if (voiceHint === 'Daniel') {
      azureVoice = 'en-GB-RyanNeural';
      xmlLang = 'en-GB';
    } else if (voiceHint === 'Samantha' && rateWpm <= 140) {
      azureVoice = 'en-US-AnaNeural';
      pitch = '+6%';
    } else {
      azureVoice = 'en-US-JennyNeural';
    }
  }

  const ssml = `<speak version='1.0' xml:lang='${xmlLang}'><voice name='${azureVoice}'><prosody rate='${ratePct}' pitch='${pitch}'>${escapeXml(cleanText)}</prosody></voice></speak>`;

  const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': key,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-16khz-64kbitrate-mono-mp3',
    },
    body: ssml,
  });

  if (!res.ok) throw new Error(`Azure TTS error ${res.status}`);
  const arr = await res.arrayBuffer();
  return { buffer: Buffer.from(arr), contentType: 'audio/mpeg' };
}

// 3. Gemini Native TTS (pure literal TTS — ONLY pass cleanText, NEVER prompt instructions!)
async function synthesizeGeminiTts({ lang, voiceHint, cleanText, apiKey }) {
  const key = (apiKey || process.env.GEMINI_API_KEY || '').trim();
  if (!key) throw new Error('No Gemini key for TTS');

  const prebuiltVoice =
    lang === 'vi'
      ? 'Leda'
      : voiceHint === 'Junior'
      ? 'Puck'
      : voiceHint === 'Daniel'
      ? 'Charon'
      : 'Leda';

  const ttsModels = ['gemini-3.8-flash-lite-tts', 'gemini-3.1-flash-tts-preview'];
  let lastErr = null;
  for (const model of ttsModels) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: cleanText }] }],
          generationConfig: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: prebuiltVoice },
              },
            },
          },
        }),
      });

      if (!res.ok) {
        lastErr = new Error(`Gemini TTS (${model}) error ${res.status}`);
        continue;
      }
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const inline = parts.find((p) => p.inlineData?.data)?.inlineData;
      if (!inline?.data) {
        lastErr = new Error(`Gemini TTS (${model}) returned no audio`);
        continue;
      }

      const rawBuf = Buffer.from(inline.data, 'base64');
      const mime = inline.mimeType || 'audio/L16;rate=24000';
      if (mime.includes('L16') || mime.includes('pcm')) {
        const rateMatch = mime.match(/rate=(\d+)/);
        const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
        return { buffer: pcmToWav(rawBuf, sampleRate), contentType: 'audio/wav' };
      }
      return { buffer: rawBuf, contentType: mime };
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('Gemini TTS failed');
}

// 0. Microsoft Edge Neural TTS (Real cute little girl en-US-AnaNeural & friendly teacher en-US-JennyNeural!)
async function synthesizeEdgeNeuralTts({ voiceHint, cleanText, rateWpm }) {
  if (!MsEdgeTTS || !OUTPUT_FORMAT) throw new Error('msedge-tts not installed');
  const isGirl = voiceHint === 'Ana' || voiceHint === 'baby_girl' || (voiceHint === 'Samantha' && rateWpm <= 140);
  const neuralVoice = isGirl ? 'en-US-AnaNeural' : 'en-US-JennyNeural';
  const rate = isGirl ? '-5%' : '-10%';
  const pitch = isGirl ? '+5%' : '+1%';

  let lastErr = null;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata(neuralVoice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(cleanText, { rate, pitch });
      const chunks = [];
      for await (const chunk of audioStream) chunks.push(chunk);
      const buf = Buffer.concat(chunks);
      if (!buf || buf.length < 400) throw new Error('Empty Edge Neural MP3');
      return { buffer: buf, contentType: 'audio/mpeg' };
    } catch (err) {
      lastErr = err;
      if (attempt < 2) await new Promise((r) => setTimeout(r, 250));
    }
  }
  throw lastErr || new Error('Edge Neural TTS failed');
}

async function synthesizeEnglish({ voice = 'Ana', text, rateWpm = 140, apiKey = '' }) {
  const cleanText = cleanTtsText(text);
  if (!cleanText) throw new Error('Empty text');
  const safeVoice = ALLOWED_EN_VOICES.has(voice) ? voice : 'Ana';
  const cacheKey = `en:${safeVoice}:${rateWpm}:${cleanText}`;
  const cached = getCache(cacheKey);
  if (cached) return cached;

  // Priority: 1. Edge Neural (AnaNeural Cute Girl / JennyNeural Teacher) -> 2. Azure Neural -> 3. Local macOS -> 4. Gemini TTS
  for (const fn of [
    () => synthesizeEdgeNeuralTts({ voiceHint: safeVoice, cleanText, rateWpm }),
    () => synthesizeAzureTts({ lang: 'en', voiceHint: safeVoice, cleanText, rateWpm }),
    () => synthesizeMacSay('Samantha', cleanText, rateWpm),
    () => synthesizeGeminiTts({ lang: 'en', voiceHint: safeVoice, cleanText, rateWpm, apiKey }),
  ]) {
    try {
      const result = await fn();
      setCache(cacheKey, result);
      return result;
    } catch {}
  }
  throw new Error('English cloud TTS unavailable (browser fallback will be used)');
}

async function synthesizeEdgeVietnameseTts({ cleanText }) {
  if (!MsEdgeTTS || !OUTPUT_FORMAT) throw new Error('msedge-tts not installed');
  let lastErr = null;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata('vi-VN-HoaiMyNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, {
        voiceLocale: 'vi-VN',
      });
      const { audioStream } = tts.toStream(cleanText, { rate: '-6%', pitch: '+3%' });
      const chunks = [];
      for await (const chunk of audioStream) chunks.push(chunk);
      const buf = Buffer.concat(chunks);
      if (!buf || buf.length < 400) throw new Error('Empty Edge VN MP3');
      return { buffer: buf, contentType: 'audio/mpeg' };
    } catch (err) {
      lastErr = err;
      if (attempt < 2) await new Promise((r) => setTimeout(r, 250));
    }
  }
  throw lastErr || new Error('Edge VN TTS failed');
}

async function synthesizeSouthernVi({ text, rateWpm = 164 }) {
  const cleanText = cleanTtsText(text);
  if (!cleanText) throw new Error('Empty text');
  const cacheKey = `vi:${rateWpm}:${cleanText}`;
  const cached = getCache(cacheKey);
  if (cached) return cached;

  // Priority: 1. Local macOS Apple Linh (authentic Southern VN) -> 2. Edge Neural VN (crystal-clear Vietnamese, never spells syllables!) -> 3. Azure VN
  for (const fn of [
    () => synthesizeMacSay('Linh', cleanText, rateWpm),
    () => synthesizeEdgeVietnameseTts({ cleanText }),
    () => synthesizeAzureTts({ lang: 'vi', voiceHint: 'baby_girl', cleanText, rateWpm }),
  ]) {
    try {
      const result = await fn();
      setCache(cacheKey, result);
      return result;
    } catch {}
  }
  throw new Error('Vietnamese TTS unavailable');
}

async function synthesizeEdgeChineseTts({ voiceHint, cleanText }) {
  if (!MsEdgeTTS || !OUTPUT_FORMAT) throw new Error('msedge-tts not installed');
  const isGirl = voiceHint === 'Xiaoyi' || voiceHint === 'Ana' || voiceHint === 'baby_girl';
  const neuralVoice = isGirl ? 'zh-CN-XiaoyiNeural' : 'zh-CN-XiaoxiaoNeural';
  const rate = isGirl ? '-8%' : '-12%';
  const pitch = isGirl ? '+5%' : '+0%';

  let lastErr = null;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata(neuralVoice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, {
        voiceLocale: 'zh-CN',
      });
      const { audioStream } = tts.toStream(cleanText, { rate, pitch });
      const chunks = [];
      for await (const chunk of audioStream) chunks.push(chunk);
      const buf = Buffer.concat(chunks);
      if (!buf || buf.length < 400) throw new Error('Empty Edge ZH MP3');
      return { buffer: buf, contentType: 'audio/mpeg' };
    } catch (err) {
      lastErr = err;
      if (attempt < 2) await new Promise((r) => setTimeout(r, 250));
    }
  }
  throw lastErr || new Error('Edge ZH TTS failed');
}

async function synthesizeChinese({ voice = 'Xiaoyi', text, rateWpm = 136, apiKey = '' }) {
  const cleanText = cleanTtsText(text);
  if (!cleanText) throw new Error('Empty text');
  const safeVoice = voice === 'Xiaoxiao' || voice === 'Jenny' ? 'Xiaoxiao' : 'Xiaoyi';
  const cacheKey = `zh:${safeVoice}:${rateWpm}:${cleanText}`;
  const cached = getCache(cacheKey);
  if (cached) return cached;

  // Priority: 1. Edge Neural ZH (XiaoyiNeural Cute Girl / XiaoxiaoNeural Teacher) -> 2. Azure Neural -> 3. Local macOS Tingting -> 4. Gemini TTS
  for (const fn of [
    () => synthesizeEdgeChineseTts({ voiceHint: safeVoice, cleanText }),
    () => synthesizeAzureTts({ lang: 'zh', voiceHint: safeVoice, cleanText, rateWpm }),
    () => synthesizeMacSay('Tingting', cleanText, rateWpm),
    () => synthesizeGeminiTts({ lang: 'zh', voiceHint: safeVoice, cleanText, rateWpm, apiKey }),
  ]) {
    try {
      const result = await fn();
      setCache(cacheKey, result);
      return result;
    } catch {}
  }
  throw new Error('Chinese cloud TTS unavailable (browser fallback will be used)');
}

module.exports = {
  synthesizeEnglish,
  synthesizeChinese,
  synthesizeSouthernVi,
};
