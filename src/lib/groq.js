export async function transcribeAudio(audioBlob) {
  const formData = new FormData();
  formData.append('file', audioBlob, 'audio.webm');
  formData.append('model', 'whisper-large-v3-turbo');

  const res = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}` },
    body: formData,
  });
  if (!res.ok) throw new Error(`Groq error: ${res.status}`);
  return (await res.json()).text;
}
