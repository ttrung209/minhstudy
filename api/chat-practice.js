const { chatPracticeWithGemini, buildSmartLocalChatReply } = require('../lib/aiEngine');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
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
        res.status(200).json(result);
        return;
      } catch {
        // Fallback to local guided Teacher Kidi engine
      }
    }

    const reply = buildSmartLocalChatReply({
      topicId,
      userText: userText.trim(),
      turnIndex,
      kidName,
      lang,
    });
    res.status(200).json({ mode: 'teacher_local', reply });
  } catch (err) {
    res.status(400).json({ error: err.message || 'Lỗi xử lý hội thoại.' });
  }
};
