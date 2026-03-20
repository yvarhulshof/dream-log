import { useState } from 'react';
import { VoiceRecorder } from './components/VoiceRecorder';
import { NotesList } from './components/NotesList';
import { useNotes } from './hooks/useNotes';
import './index.css';

const TABS = [
  {
    id: 'record',
    label: 'Record',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 1a4 4 0 0 1 4 4v7a4 4 0 0 1-8 0V5a4 4 0 0 1 4-4zm-1 18.93V21h2v-1.07A8.001 8.001 0 0 0 20 12h-2a6 6 0 0 1-12 0H4a8.001 8.001 0 0 0 7 7.93z" />
      </svg>
    ),
  },
  {
    id: 'notes',
    label: 'Notes',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('record');
  const { notes, addNote, deleteNote } = useNotes();

  function handleNoteSaved(rawTranscript, structured) {
    addNote(rawTranscript, structured);
    setActiveTab('notes');
  }

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900 max-w-lg mx-auto">
      {/* Content area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {activeTab === 'record' ? (
          <VoiceRecorder onNoteSaved={handleNoteSaved} />
        ) : (
          <NotesList notes={notes} onDelete={deleteNote} />
        )}
      </div>

      {/* Bottom tab bar */}
      <nav className="flex border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shrink-0">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
                isActive
                  ? 'text-purple-600 dark:text-purple-400'
                  : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              {tab.icon}
              {tab.label}
              {tab.id === 'notes' && notes.length > 0 && (
                <span className="absolute top-2 right-6 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold bg-purple-600 text-white">
                  {notes.length > 9 ? '9+' : notes.length}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
