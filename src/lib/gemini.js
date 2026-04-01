import { GoogleGenerativeAI } from '@google/generative-ai';

const PROMPT_TEMPLATE = `You are a dream analyst and journal assistant. The following is a raw spoken account of a dream.
Analyse the dream and structure it into a rich, thoughtful entry with a poetic title, a narrative summary, organised sections that explore key elements (people, places, emotions, symbols, recurring motifs), relevant tags, and psychological/symbolic reflections the dreamer might find meaningful.
Return ONLY valid JSON — no markdown, no code fences, just raw JSON — matching this exact schema:
{
  "title": "string",
  "summary": "string",
  "sections": [{ "heading": "string", "points": ["string"] }],
  "tags": ["string"],
  "action_items": ["string"]
}
Guidelines:
- "title": a short, evocative, poetic title for the dream (not literal)
- "summary": 2–3 sentences capturing the emotional tone and narrative arc of the dream
- "sections": break the dream into meaningful dimensions, for example: "Key Scenes", "People & Figures", "Emotions & Atmosphere", "Symbols & Motifs", "Setting"
- "tags": 3–6 single-word or short-phrase tags capturing recurring themes, emotions, or archetypes (e.g. "water", "chase", "transformation", "anxiety", "childhood")
- "action_items": 2–4 reflective prompts or observations for the dreamer to journal on or meditate about — e.g. what a symbol might mean, what unresolved feeling the dream surfaces, or a connection to waking life

Keep the language thoughtful, empathetic, and curious. Avoid clinical jargon.

Dream transcript:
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
