import NoteCard from './NoteCard';
import '../styles/NotesList.css';

const NotesList = ({ notes, onEdit, onDelete, onTogglePin, onToggleArchive, onToggleFavorite, onRestore, isTrashView }) => {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <p>No notes found. Try adjusting your filters or create a new note!</p>
      </div>
    );
  }

  return (
    <div className="notes-grid">
      {notes.map(note => (
        <NoteCard
          key={note._id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onTogglePin={onTogglePin}
          onToggleArchive={onToggleArchive}
          onToggleFavorite={onToggleFavorite}
          onRestore={onRestore}
          isTrashView={isTrashView}
        />
      ))}
    </div>
  );
};

export default NotesList;

