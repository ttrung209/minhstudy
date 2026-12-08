const { generateBedtimeStoryWithGemini, buildFallbackBedtimeStory } = require('../lib/aiEngine');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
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
        res.status(200).json(data);
        return;
      } catch {}
    }

    const story = buildFallbackBedtimeStory({ kidName, petName, theme });
    res.status(200).json({ mode: 'curated_local', story });
  } catch (err) {
    res.status(400).json({ error: err.message || 'Lỗi tạo truyện kể.' });
  }
};
