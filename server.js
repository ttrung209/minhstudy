const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const {
  analyzeWithGemini,
  buildFallbackLesson,
  chatPracticeWithGemini,
  buildSmartLocalChatReply,
  verifyScavengerHuntWithGemini,
  buildFallbackHuntResult,
  generateBedtimeStoryWithGemini,
  buildFallbackBedtimeStory,
} = require('./lib/aiEngine');
const { synthesizeEnglish, synthesizeChinese, synthesizeSouthernVi } = require('./lib/cloudTts');

function loadDotEnv() {
  try {
    const envPath = path.join(__dirname, '.env');
    if (!fs.existsSync(envPath)) return;
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
      if (key && !process.env[key]) process.env[key] = val;
    }
  } catch {}
}
loadDotEnv();

const PORT = Number(process.env.PORT) || 3456;
const HOST = process.env.HOST || '0.0.0.0';
const ROOT = __dirname;
const MAX_BODY_BYTES = 12 * 1024 * 1024;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.m4a': 'audio/mp4',
  '.wav': 'audio/wav',
};

function getLocalIPs() {
  const interfaces = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push(iface.address);
      }
    }
  }
  return ips;
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error('Ảnh quá lớn (tối đa 12MB).'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Dữ liệu JSON không hợp lệ.'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  // --- API: AI Status ---
  if (req.method === 'GET' && urlPath === '/api/ai-status') {
    sendJson(res, 200, {
      serverKeyConfigured: Boolean(process.env.GEMINI_API_KEY),
      cloudTtsConfigured: Boolean(process.env.AZURE_SPEECH_KEY || process.env.GEMINI_API_KEY || process.platform === 'darwin'),
      environment: 'local',
    });
    return;
  }

  // --- API: Southern Vietnamese TTS (GET + POST) ---
  if ((req.method === 'GET' || req.method === 'POST') && urlPath === '/api/tts-vi') {
    try {
      let text, rateWpm;
      if (req.method === 'GET') {
        const u = new URL(req.url, 'http://localhost');
        text = u.searchParams.get('text') || '';
        rateWpm = Number(u.searchParams.get('rateWpm')) || 164;
      } else {
        const body = await readJsonBody(req);
        text = body.text;
        rateWpm = body.rateWpm;
      }
      const apiKey = (req.headers['x-gemini-api-key'] || process.env.GEMINI_API_KEY || '').toString().trim();
      const { buffer, contentType } = await synthesizeSouthernVi({ text, rateWpm, apiKey });
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': buffer.length,
        'Cache-Control': 'public, max-age=31536000',
      });
      res.end(buffer);
    } catch (err) {
      sendJson(res, 503, { error: err.message || 'Southern TTS unavailable' });
    }
    return;
  }

  // --- API: English Kid & Teacher TTS (GET + POST) ---
  if ((req.method === 'GET' || req.method === 'POST') && urlPath === '/api/tts-en') {
    try {
      let voice, text, rateWpm;
      if (req.method === 'GET') {
        const u = new URL(req.url, 'http://localhost');
        voice = u.searchParams.get('voice') || 'Junior';
        text = u.searchParams.get('text') || '';
        rateWpm = Number(u.searchParams.get('rateWpm')) || 145;
      } else {
        const body = await readJsonBody(req);
        voice = body.voice;
        text = body.text;
        rateWpm = body.rateWpm;
      }
      const apiKey = (req.headers['x-gemini-api-key'] || process.env.GEMINI_API_KEY || '').toString().trim();
      const { buffer, contentType } = await synthesizeEnglish({ voice, text, rateWpm, apiKey });
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': buffer.length,
        'Cache-Control': 'public, max-age=31536000',
      });
      res.end(buffer);
    } catch (err) {
      sendJson(res, 503, { error: err.message || 'English TTS unavailable' });
    }
    return;
  }

  if (urlPath === '/api/tts-ja') {
    const response = {
      setHeader: (key, value) => res.setHeader(key, value),
      status(code) { res.statusCode = code; return this; },
      send: buffer => res.end(buffer),
      json: value => { res.setHeader('Content-Type','application/json'); res.end(JSON.stringify(value)); },
    };
    await require('./api/tts-ja')(req, response);
    return;
  }

  // --- API: Mandarin Chinese Kid & Teacher TTS (GET + POST) ---
  if ((req.method === 'GET' || req.method === 'POST') && urlPath === '/api/tts-zh') {
    try {
      let voice, text, rateWpm;
      if (req.method === 'GET') {
        const u = new URL(req.url, 'http://localhost');
        voice = u.searchParams.get('voice') || 'Xiaoyi';
        text = u.searchParams.get('text') || '';
        rateWpm = Number(u.searchParams.get('rateWpm')) || 136;
      } else {
        const body = await readJsonBody(req);
        voice = body.voice;
        text = body.text;
        rateWpm = body.rateWpm;
      }
      const apiKey = (req.headers['x-gemini-api-key'] || process.env.GEMINI_API_KEY || '').toString().trim();
      const { buffer, contentType } = await synthesizeChinese({ voice, text, rateWpm, apiKey });
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': buffer.length,
        'Cache-Control': 'public, max-age=31536000',
      });
      res.end(buffer);
    } catch (err) {
      sendJson(res, 503, { error: err.message || 'Chinese TTS unavailable' });
    }
    return;
  }

  // --- API: Speaking Practice ---
  if (req.method === 'POST' && urlPath === '/api/chat-practice') {
    try {
      const body = await readJsonBody(req);
      const {
        topicId = 'greetings',
        userText = '',
        turnIndex = 0,
        history = [],
        kidName = 'Bé Yêu',
        lang = 'en',
      } = body;

      const apiKey = (req.headers['x-gemini-api-key'] || process.env.GEMINI_API_KEY || '').toString().trim();
      if (apiKey && userText.trim()) {
        try {
          const result = await chatPracticeWithGemini({
            topicId,
            userText: userText.trim(),
            history,
            kidName,
            lang,
            apiKey,
          });
          sendJson(res, 200, result);
          return;
        } catch {}
      }

      const reply = buildSmartLocalChatReply({
        topicId,
        userText: userText.trim(),
        turnIndex,
        kidName,
        lang,
      });
      sendJson(res, 200, { mode: 'teacher_local', reply });
    } catch (err) {
      sendJson(res, 400, { error: err.message || 'Lỗi xử lý hội thoại.' });
    }
    return;
  }

  // --- API: Analyze Photo & Generate Custom Lesson ---
  if (req.method === 'POST' && urlPath === '/api/analyze-photo') {
    try {
      const body = await readJsonBody(req);
      const {
        imageBase64 = '',
        mimeType = 'image/jpeg',
        level = 'easy',
        hint = '',
        fileName = '',
        sampleKey = '',
        kidName = 'Bé Yêu',
      } = body;

      const headerKey = (req.headers['x-gemini-api-key'] || '').toString().trim();
      const apiKey = headerKey || (process.env.GEMINI_API_KEY || '').trim();

      if (apiKey && imageBase64) {
        try {
          const result = await analyzeWithGemini({
            imageBase64,
            mimeType,
            level,
            hint,
            kidName,
            apiKey,
          });
          sendJson(res, 200, {
            mode: 'gemini',
            model: result.model,
            lesson: result.lesson,
          });
          return;
        } catch (aiErr) {
          if (headerKey) {
            sendJson(res, 400, { error: `Không thể gọi Gemini Vision AI: ${aiErr.message}` });
            return;
          }
        }
      }

      const fallbackLesson = buildFallbackLesson({ level, hint, fileName, sampleKey });
      sendJson(res, 200, { mode: 'smart_demo', lesson: fallbackLesson });
    } catch (err) {
      sendJson(res, 400, { error: err.message || 'Lỗi xử lý ảnh.' });
    }
    return;
  }

  // --- API: Camera Scavenger Hunt Verification ---
  if (req.method === 'POST' && urlPath === '/api/verify-hunt') {
    try {
      const body = await readJsonBody(req);
      const {
        imageBase64 = '',
        mimeType = 'image/jpeg',
        targetEn = 'Cup',
        targetVi = 'Cái ly',
        kidName = 'Bé Yêu',
      } = body;
      const headerKey = (req.headers['x-gemini-api-key'] || '').toString().trim();
      const apiKey = headerKey || (process.env.GEMINI_API_KEY || '').trim();

      if (apiKey && imageBase64) {
        try {
          const data = await verifyScavengerHuntWithGemini({
            imageBase64,
            mimeType,
            targetEn,
            targetVi,
            kidName,
            apiKey,
          });
          sendJson(res, 200, data);
          return;
        } catch {}
      }
      sendJson(res, 200, { mode: 'smart_demo', result: buildFallbackHuntResult({ targetEn, targetVi, kidName }) });
    } catch (err) {
      sendJson(res, 400, { error: err.message || 'Lỗi kiểm tra ảnh săn đồ vật.' });
    }
    return;
  }

  // --- API: Personalized AI Bedtime Story ---
  if (req.method === 'POST' && urlPath === '/api/bedtime-story') {
    try {
      const body = await readJsonBody(req);
      const {
        kidName = 'Bé Yêu',
        petName = 'Milo',
        theme = 'ocean',
        learnedWords = [],
      } = body;
      const headerKey = (req.headers['x-gemini-api-key'] || '').toString().trim();
      const apiKey = headerKey || (process.env.GEMINI_API_KEY || '').trim();

      if (apiKey) {
        try {
          const data = await generateBedtimeStoryWithGemini({
            kidName,
            petName,
            theme,
            learnedWords,
            apiKey,
          });
          sendJson(res, 200, data);
          return;
        } catch {}
      }
      sendJson(res, 200, { mode: 'curated_local', story: buildFallbackBedtimeStory({ kidName, petName, theme }) });
    } catch (err) {
      sendJson(res, 400, { error: err.message || 'Lỗi tạo truyện kể.' });
    }
    return;
  }

  // --- Static File Serving (block private folders) ---
  let safePath = decodeURIComponent(urlPath);
  if (safePath === '/') safePath = '/index.html';

  if (/^\/(\.env|api\/|lib\/|server\.js|vercel\.json|package\.json)/.test(safePath)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  const fullPath = path.normalize(path.join(ROOT, safePath));
  if (!fullPath.startsWith(ROOT)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(fullPath, (err, stats) => {
    const targetPath = !err && stats.isFile() ? fullPath : path.join(ROOT, 'index.html');
    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(targetPath, (readErr, data) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Internal Server Error');
        return;
      }

      const headers = {
        'Content-Type': contentType,
        'X-Content-Type-Options': 'nosniff',
      };

      if (ext === '.html' || ext === '.js' || ext === '.css' || ext === '.webmanifest') {
        headers['Cache-Control'] = 'no-cache';
      } else {
        headers['Cache-Control'] = 'public, max-age=86400';
      }

      if (path.basename(targetPath) === 'sw.js') {
        headers['Service-Worker-Allowed'] = '/';
      }

      const range = req.headers.range;
      if (range && ext === '.mp4') {
        const total = data.length;
        const m = range.match(/bytes=(\d*)-(\d*)/);
        const start = m && m[1] ? parseInt(m[1], 10) : 0;
        const end = m && m[2] ? Math.min(parseInt(m[2], 10), total - 1) : total - 1;
        if (start >= total || start > end) {
          res.writeHead(416, { 'Content-Range': `bytes */${total}` });
          res.end();
          return;
        }
        const chunk = data.subarray(start, end + 1);
        res.writeHead(206, {
          ...headers,
          'Accept-Ranges': 'bytes',
          'Content-Range': `bytes ${start}-${end}/${total}`,
          'Content-Length': String(chunk.length),
        });
        res.end(chunk);
        return;
      }

      if (ext === '.mp4') {
        headers['Accept-Ranges'] = 'bytes';
        headers['Content-Length'] = String(data.length);
      }

      res.writeHead(200, headers);
      res.end(data);
    });
  });
});

server.listen(PORT, HOST, () => {
  const ips = getLocalIPs();
  console.log('\n🐥 MinhStudy (minhstudy.com) PWA Server is running!\n');
  console.log(`   ➜  Local:   http://localhost:${PORT}`);
  for (const ip of ips) {
    console.log(`   ➜  Mobile:  http://${ip}:${PORT}  (mở trực tiếp trên điện thoại cùng Wi-Fi)`);
  }
  console.log(`   ➜  Gemini AI: ${process.env.GEMINI_API_KEY ? 'ENABLED (GEMINI_API_KEY)' : 'Smart Demo Mode (có thể gắn Gemini API Key ngay trên app)'}`);
  console.log('');
});
