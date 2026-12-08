module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    serverKeyConfigured: Boolean(process.env.GEMINI_API_KEY),
    cloudTtsConfigured: Boolean(process.env.AZURE_SPEECH_KEY || process.env.GEMINI_API_KEY),
    environment: process.env.VERCEL ? 'vercel' : 'local',
  });
};
