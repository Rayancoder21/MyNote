import '../styles/NoteCard.css';

const COLOR_MAP = {
  'default': '#f9fafb',
  'blue': '#dbeafe',
  'green': '#d1fae5',
  'yellow': '#fef3c7',
  'orange': '#fed7aa',
  'red': '#fecaca',
  'purple': '#e9d5ff',
  'pink': '#fce7f3'
};

const NoteCard = ({ note, onEdit, onDelete, onTogglePin, onToggleArchive, onToggleFavorite, onRestore, isTrashView }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const cardStyle = {
    borderLeft: `4px solid ${note.color && COLOR_MAP[note.color] ? COLOR_MAP[note.color] : COLOR_MAP['default']}`,
    backgroundColor: note.isArchived ? 'var(--bg-main)' : 'var(--bg-card)'
  };

  return (
    <div className={`note-card ${note.isPinned ? 'pinned' : ''} ${note.isArchived ? 'archived' : ''}`} style={cardStyle}>
      {note.isPinned && (
        <div className="pin-indicator" title="Pinned">
          📌
        </div>
      )}

      <div className="note-card-content">
        <h3 className="note-title">{note.title}</h3>
        <p className="note-content">{note.content}</p>
        
        {note.tags && note.tags.length > 0 && (
          <div className="note-tags">
            {note.tags.map(tag => (
              <span key={tag} className="note-tag">{tag}</span>
            ))}
          </div>
        )}
        
        <p className="note-date">{formatDate(note.updatedAt)}</p>
      </div>
      
      <div className="note-card-actions">
        {isTrashView ? (
          <>
            <button
              className="btn-icon btn-restore"
              onClick={() => onRestore(note._id)}
              aria-label="Restore note"
              title="Restore"
            >
              ↩️
            </button>
            <button
              className="btn-icon btn-delete"
              onClick={() => onDelete(note._id)}
              aria-label="Delete permanently"
              title="Delete permanently"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              className="btn-icon btn-favorite"
              onClick={() => onToggleFavorite(note._id, !note.isFavorite)}
              aria-label={note.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              title={note.isFavorite ? 'Unfavorite' : 'Favorite'}
            >
              {note.isFavorite ? '⭐' : '☆'}
            </button>
            <button
              className="btn-icon btn-pin"
              onClick={() => onTogglePin(note._id, !note.isPinned)}
              aria-label={note.isPinned ? 'Unpin note' : 'Pin note'}
              title={note.isPinned ? 'Unpin' : 'Pin'}
            >
              {note.isPinned ? '📌' : '📍'}
            </button>
            <button
              className="btn-icon btn-archive"
              onClick={() => onToggleArchive(note._id, !note.isArchived)}
              aria-label={note.isArchived ? 'Unarchive note' : 'Archive note'}
              title={note.isArchived ? 'Unarchive' : 'Archive'}
            >
              {note.isArchived ? '📂' : '🗃️'}
            </button>
            <button
              className="btn-icon btn-edit"
              onClick={() => onEdit(note)}
              aria-label="Edit note"
            >
              ✎
            </button>
            <button
              className="btn-icon btn-delete"
              onClick={() => onDelete(note._id)}
              aria-label="Move to trash"
              title="Move to trash"
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default NoteCard;

