const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

function buildPrompt(text) {
  const systemPrompt = `You are an assistant that converts unstructured text into a strict JSON summary.

Return only valid JSON with this exact shape:
{
  "summary": "one sentence summary here",
  "keyPoints": ["point 1", "point 2", "point 3"],
  "sentiment": "positive | neutral | negative"
}

Rules:
- summary must be exactly one sentence
- keyPoints must contain exactly 3 short, distinct bullet-style strings
- sentiment must be exactly one of: positive, neutral, or negative
- do not include markdown, code fences, or extra keys
- do not include any text outside the JSON object`;

  const userMessage = `Text to analyze:
${text}`;

  return [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userMessage },
  ];
}

function validateResponse(data) {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Response must be a JSON object.');
  }
  if (!data.summary || typeof data.summary !== 'string') {
    throw new Error('Summary must be a string.');
  }
  if (!Array.isArray(data.keyPoints) || data.keyPoints.length !== 3) {
    throw new Error('Key points must be an array of exactly 3 strings.');
  }
  for (const point of data.keyPoints) {
    if (typeof point !== 'string') {
      throw new Error('Each key point must be a string.');
    }
  }
  if (!['positive', 'neutral', 'negative'].includes(data.sentiment)) {
    throw new Error('Sentiment must be one of: positive, neutral, negative.');
  }
  return data;
}

async function summarizeText(text) {
  const messages = buildPrompt(text);
  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages,
    temperature: 0.3,
  });
  const content = response.choices[0].message.content;
  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch (e) {
    throw new Error('Failed to parse LLM response as JSON.');
  }
  const validated = validateResponse(parsed);
  return validated;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text } = req.body;
    if (!text || typeof text !== 'string' || text.trim().length < 10) {
      return res.status(400).json({ error: 'Text must be at least 10 characters long.' });
    }
    if (text.length > 10000) {
      return res.status(400).json({ error: 'Text must be less than 10,000 characters.' });
    }
    const result = await summarizeText(text);
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  }
}