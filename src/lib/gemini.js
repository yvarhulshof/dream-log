import { GoogleGenerativeAI } from '@google/generative-ai';

const PROMPT_TEMPLATE = `You are a note-taking assistant. The following is a raw, unedited voice memo transcript.
Structure it into a clean, readable note with a title, brief summary, organized sections with bullet points, relevant tags, and any action items.
Return ONLY valid JSON — no markdown, no code fences, just raw JSON — matching this exact schema:
{
  "title": "string",
  "summary": "string",
  "sections": [{ "heading": "string", "points": ["string"] }],
  "tags": ["string"],
  "action_items": ["string"]
}
If there are no action items, return an empty array. Keep the language concise and clear.

Transcript:
`;

export async function structureMemo(rawText) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Missing VITE_GEMINI_API_KEY environment variable.');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const result = await model.generateContent(PROMPT_TEMPLATE + rawText);
  const text = result.response.text().trim();

  // Strip accidental markdown code fences if model adds them
  const cleaned = text.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();

  return JSON.parse(cleaned);
}
