import { useState, useEffect } from 'react';
import '../styles/NoteForm.css';

const COLORS = [
  { name: 'default', value: 'default', hex: '#f9fafb' },
  { name: 'blue', value: 'blue', hex: '#dbeafe' },
  { name: 'green', value: 'green', hex: '#d1fae5' },
  { name: 'yellow', value: 'yellow', hex: '#fef3c7' },
  { name: 'orange', value: 'orange', hex: '#fed7aa' },
  { name: 'red', value: 'red', hex: '#fecaca' },
  { name: 'purple', value: 'purple', hex: '#e9d5ff' },
  { name: 'pink', value: 'pink', hex: '#fce7f3' }
];

const NoteForm = ({ note, onSave, onClose }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('default');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setColor(note.color || 'default');
      setTags(note.tags || []);
    }
  }, [note]);

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim()) && tags.length < 10) {
        setTags([...tags, tagInput.trim()]);
        setTagInput('');
      }
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const getCharCount = () => {
    return title.length + content.length;
  };

  const getWordCount = () => {
    const text = (title + ' ' + content).trim();
    return text ? text.split(/\s+/).length : 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    const noteData = { title, content, color, tags };

    if (note) {
      onSave(note._id, noteData);
    } else {
      onSave(noteData);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{note ? 'Edit Note' : 'New Note'}</h2>
          <button className="btn-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="note-form">
          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              autoFocus
            />
          </div>

          <div className="form-group">
            <textarea
              className="form-textarea"
              placeholder="Take a note..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Color</label>
            <div className="color-picker">
              {COLORS.map(colorOption => (
                <button
                  key={colorOption.value}
                  type="button"
                  className={`color-swatch ${color === colorOption.value ? 'active' : ''}`}
                  style={{ backgroundColor: colorOption.hex }}
                  onClick={() => setColor(colorOption.value)}
                  aria-label={`Color ${colorOption.name}`}
                  title={colorOption.name}
                />
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Tags</label>
            <input
              type="text"
              className="form-input"
              placeholder="Type and press Enter to add tags"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              maxLength={20}
            />
            {tags.length > 0 && (
              <div className="tags-list">
                {tags.map(tag => (
                  <span key={tag} className="tag">
                    {tag}
                    <button
                      type="button"
                      className="tag-remove"
                      onClick={() => handleRemoveTag(tag)}
                      aria-label="Remove tag"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="note-stats">
            <span>{getWordCount()} words</span>
            <span>{getCharCount()} characters</span>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {note ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteForm;

