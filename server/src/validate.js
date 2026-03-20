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

module.exports = { validateResponse };