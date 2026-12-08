const { verifyScavengerHuntWithGemini, buildFallbackHuntResult } = require('../lib/aiEngine');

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
        res.status(200).json(data);
        return;
      } catch (err) {
        if (headerKey) {
          res.status(400).json({ error: `Gemini AI lỗi: ${err.message}` });
          return;
        }
      }
    }

    const result = buildFallbackHuntResult({ targetEn, targetVi, kidName });
    res.status(200).json({ mode: 'smart_demo', result });
  } catch (err) {
    res.status(400).json({ error: err.message || 'Lỗi kiểm tra ảnh săn đồ vật.' });
  }
};
