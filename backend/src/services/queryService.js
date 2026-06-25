import OpenAI from 'openai';

export async function extractSearchQuery(prompt) {
  if (!process.env.OPENAI_API_KEY) {
    return prompt.trim().slice(0, 120);
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await client.chat.completions.create({
    model: 'gpt-4.1-mini',
    messages: [
      { role: 'system', content: 'Convert the user product description into a concise Amazon keyword search query. Return only the query.' },
      { role: 'user', content: prompt }
    ],
    temperature: 0.2
  });
  return response.choices[0].message.content.trim();
}
