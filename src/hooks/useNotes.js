import { useState, useEffect } from 'react';

const STORAGE_KEY = 'voice-memo-notes';

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function useNotes() {
  const [notes, setNotes] = useState(loadNotes);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  function addNote(rawTranscript, structured) {
    const note = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      rawTranscript,
      structured,
    };
    setNotes((prev) => [note, ...prev]);
    return note;
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  return { notes, addNote, deleteNote };
}
