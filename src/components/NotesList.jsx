import { NoteCard } from './NoteCard';

export function NotesList({ notes, onDelete }) {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 px-6 text-center">
        <div className="text-5xl mb-4">🌙</div>
        <h2 className="text-xl font-semibold mb-2" style={{color: '#c4bfea'}}>No dreams recorded yet</h2>
        <p className="text-sm" style={{color: '#3d3a5c'}}>
          Record a dream while it's fresh and it will appear here, interpreted and preserved.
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
