const OpenAI = require('openai');
const { buildPrompt } = require('./prompt');
const { validateResponse } = require('./validate');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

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

module.exports = { summarizeText };