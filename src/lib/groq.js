export async function transcribeAudio(audioBlob) {
  const ext = audioBlob.type.includes('ogg') ? 'ogg' : audioBlob.type.includes('mp4') ? 'mp4' : 'webm';
  const formData = new FormData();
  formData.append('file', audioBlob, `audio.${ext}`);
  formData.append('model', 'whisper-large-v3-turbo');

  const res = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}` },
    body: formData,
  });
  if (!res.ok) throw new Error(`Groq error: ${res.status}`);
  return (await res.json()).text;
}
