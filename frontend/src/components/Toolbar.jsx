import '../styles/Toolbar.css';

const Toolbar = ({ 
  notesCount, 
  sortBy, 
  onSortChange, 
  showArchived, 
  onToggleArchived,
  selectedTag,
  onTagSelect,
  allTags 
}) => {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <span className="notes-count">{notesCount} {notesCount === 1 ? 'note' : 'notes'}</span>
        
        {allTags.length > 0 && (
          <div className="tag-filter">
            <button
              className={`tag-chip ${!selectedTag ? 'active' : ''}`}
              onClick={() => onTagSelect(null)}
            >
              All
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                className={`tag-chip ${selectedTag === tag ? 'active' : ''}`}
                onClick={() => onTagSelect(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="toolbar-right">
        <label className="archive-toggle">
          <input
            type="checkbox"
            checked={showArchived}
            onChange={(e) => onToggleArchived(e.target.checked)}
          />
          <span>Show archived</span>
        </label>

        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="updated-desc">Newest first</option>
          <option value="updated-asc">Oldest first</option>
          <option value="title-asc">Title (A-Z)</option>
          <option value="title-desc">Title (Z-A)</option>
          <option value="pinned">Pinned first</option>
        </select>
      </div>
    </div>
  );
};

export default Toolbar;

