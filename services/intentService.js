const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Classifies user intent ONLY.
 * Returns structured JSON.
 */
async function detectIntent(message) {
  const systemPrompt = `
You are an intent classification engine for a WhatsApp bot.

Rules:
- You MUST return valid JSON only
- Do NOT answer the user
- Do NOT add explanations
- Do NOT hallucinate data
- Choose ONE intent only

Supported intents:
1. CREATE_MEETING
2. KNOWLEDGE_QUERY
3. UNKNOWN

Output format:
{
  "intent": "<INTENT_NAME>",
  "confidence": <number between 0 and 1>
}
`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    temperature: 0,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: message }
    ]
  });

  const raw = response.choices[0].message.content;

  try {
    return JSON.parse(raw);
  } catch (err) {
    // Hard fallback — never trust malformed AI output
    return { intent: 'UNKNOWN', confidence: 0 };
  }
}

module.exports = { detectIntent };
