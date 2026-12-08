const { analyzeWithGemini, buildFallbackLesson } = require('../lib/aiEngine');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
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
        res.status(200).json({
          mode: 'gemini',
          model: result.model,
          lesson: result.lesson,
        });
        return;
      } catch (aiErr) {
        if (headerKey) {
          res.status(400).json({ error: `Không thể gọi Gemini Vision AI: ${aiErr.message}` });
          return;
        }
      }
    }

    const fallbackLesson = buildFallbackLesson({ level, hint, fileName, sampleKey });
    res.status(200).json({ mode: 'smart_demo', lesson: fallbackLesson });
  } catch (err) {
    res.status(400).json({ error: err.message || 'Lỗi xử lý ảnh.' });
  }
};
