const { synthesizeSouthernVi } = require('../lib/cloudTts');

module.exports = async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    let text, rateWpm;
    if (req.method === 'GET') {
      const url = new URL(req.url, 'https://minhstudy.com');
      text = url.searchParams.get('text') || '';
      rateWpm = Number(url.searchParams.get('rateWpm')) || 164;
    } else {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
      text = body.text;
      rateWpm = body.rateWpm;
    }

    const apiKey = (req.headers['x-gemini-api-key'] || process.env.GEMINI_API_KEY || '').toString().trim();
    const { buffer, contentType } = await synthesizeSouthernVi({
      text,
      rateWpm,
      apiKey,
    });
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', String(buffer.length));
    res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, stale-while-revalidate=86400');
    res.status(200).send(buffer);
  } catch (err) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(503).json({ error: err.message || 'Southern Vietnamese TTS unavailable' });
  }
};
