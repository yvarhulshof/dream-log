import { NoteCard } from './NoteCard';

export function NotesList({ notes, onDelete }) {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 px-6 text-center">
        <div className="text-5xl mb-4">🎙️</div>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">No notes yet</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Record a voice memo and it will appear here, structured and organized.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
}
