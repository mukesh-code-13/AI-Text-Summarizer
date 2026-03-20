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

module.exports = { buildPrompt };