const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');

// One fixed adult female Japanese voice on all devices.
module.exports = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).json({error:'Method Not Allowed'});
  const text = new URL(req.url, 'https://minhstudy.com').searchParams.get('text')?.trim();
  if (!text || text.length > 500) return res.status(400).json({error:'Text must contain 1–500 characters'});
  const tts = new MsEdgeTTS();
  let timer;
  try {
    const result = (async () => {
      await tts.setMetadata('ja-JP-NanamiNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(text, {rate:'-12%', pitch:'+3%'});
      const chunks = [];
      for await (const chunk of audioStream) chunks.push(chunk);
      const buffer = Buffer.concat(chunks);
      if (buffer.length < 400) throw new Error('Empty audio');
      return buffer;
    })();
    const buffer = await Promise.race([result, new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('Speech timeout')), 12000);
    })]);
    res.setHeader('Content-Type','audio/mpeg');
    res.setHeader('Cache-Control','public, max-age=31536000, s-maxage=31536000');
    res.status(200).send(buffer);
  } catch {
    res.setHeader('Cache-Control','no-store');
    res.status(503).json({error:'Japanese voice temporarily unavailable'});
  } finally {
    clearTimeout(timer);
    tts.close();
  }
};
