import '../styles/Sidebar.css';

const Sidebar = ({ 
  isOpen,
  notes,
  currentView,
  onViewChange,
  selectedTag,
  onTagSelect,
  selectedColor,
  onColorSelect
}) => {
  // Calculate counts
  const allCount = notes.filter(n => !n.isDeleted).length;
  const favoritesCount = notes.filter(n => n.isFavorite && !n.isDeleted).length;
  const pinnedCount = notes.filter(n => n.isPinned && !n.isDeleted).length;
  const archivedCount = notes.filter(n => n.isArchived && !n.isDeleted).length;
  const trashCount = notes.filter(n => n.isDeleted).length;

  // Get unique tags
  const tagCounts = {};
  notes.filter(n => !n.isDeleted).forEach(note => {
    if (note.tags) {
      note.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    }
  });
  const sortedTags = Object.keys(tagCounts).sort();

  // Get color counts
  const colorCounts = {};
  notes.filter(n => !n.isDeleted).forEach(note => {
    const color = note.color || 'default';
    colorCounts[color] = (colorCounts[color] || 0) + 1;
  });

  // Calculate statistics
  const thisWeekCount = notes.filter(n => {
    if (n.isDeleted) return false;
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return new Date(n.createdAt) > weekAgo;
  }).length;

  const totalWords = notes
    .filter(n => !n.isDeleted)
    .reduce((sum, note) => {
      const text = `${note.title} ${note.content}`;
      return sum + (text.trim() ? text.trim().split(/\s+/).length : 0);
    }, 0);

  const colorOptions = [
    { name: 'All', value: null },
    { name: 'Default', value: 'default', hex: '#f9fafb' },
    { name: 'Blue', value: 'blue', hex: '#dbeafe' },
    { name: 'Green', value: 'green', hex: '#d1fae5' },
    { name: 'Yellow', value: 'yellow', hex: '#fef3c7' },
    { name: 'Orange', value: 'orange', hex: '#fed7aa' },
    { name: 'Red', value: 'red', hex: '#fecaca' },
    { name: 'Purple', value: 'purple', hex: '#e9d5ff' },
    { name: 'Pink', value: 'pink', hex: '#fce7f3' }
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-content">
        {/* Quick Views */}
        <nav className="sidebar-section">
          <button
            className={`sidebar-item ${currentView === 'all' ? 'active' : ''}`}
            onClick={() => onViewChange('all')}
          >
            <span className="sidebar-icon">📝</span>
            <span className="sidebar-label">All Notes</span>
            <span className="sidebar-count">{allCount}</span>
          </button>
          
          <button
            className={`sidebar-item ${currentView === 'favorites' ? 'active' : ''}`}
            onClick={() => onViewChange('favorites')}
          >
            <span className="sidebar-icon">⭐</span>
            <span className="sidebar-label">Favorites</span>
            <span className="sidebar-count">{favoritesCount}</span>
          </button>
          
          <button
            className={`sidebar-item ${currentView === 'pinned' ? 'active' : ''}`}
            onClick={() => onViewChange('pinned')}
          >
            <span className="sidebar-icon">📌</span>
            <span className="sidebar-label">Pinned</span>
            <span className="sidebar-count">{pinnedCount}</span>
          </button>
          
          <button
            className={`sidebar-item ${currentView === 'archived' ? 'active' : ''}`}
            onClick={() => onViewChange('archived')}
          >
            <span className="sidebar-icon">🗃️</span>
            <span className="sidebar-label">Archived</span>
            <span className="sidebar-count">{archivedCount}</span>
          </button>
          
          <button
            className={`sidebar-item ${currentView === 'trash' ? 'active' : ''}`}
            onClick={() => onViewChange('trash')}
          >
            <span className="sidebar-icon">🗑️</span>
            <span className="sidebar-label">Trash</span>
            <span className="sidebar-count">{trashCount}</span>
          </button>
        </nav>

        {/* Tags */}
        {sortedTags.length > 0 && (
          <div className="sidebar-section">
            <h3 className="sidebar-heading">🏷️ Tags</h3>
            <div className="sidebar-tags">
              {sortedTags.map(tag => (
                <button
                  key={tag}
                  className={`sidebar-tag ${selectedTag === tag ? 'active' : ''}`}
                  onClick={() => onTagSelect(selectedTag === tag ? null : tag)}
                >
                  <span className="tag-name">{tag}</span>
                  <span className="tag-count">{tagCounts[tag]}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Colors */}
        <div className="sidebar-section">
          <h3 className="sidebar-heading">🎨 Colors</h3>
          <div className="sidebar-colors">
            {colorOptions.map(color => {
              const count = color.value ? (colorCounts[color.value] || 0) : allCount;
              if (count === 0 && color.value) return null;
              
              return (
                <button
                  key={color.value || 'all'}
                  className={`sidebar-color ${selectedColor === color.value ? 'active' : ''}`}
                  onClick={() => onColorSelect(selectedColor === color.value ? null : color.value)}
                >
                  {color.hex && (
                    <span 
                      className="color-dot" 
                      style={{ backgroundColor: color.hex }}
                    />
                  )}
                  <span className="color-name">{color.name}</span>
                  <span className="color-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Statistics */}
        <div className="sidebar-section sidebar-stats">
          <h3 className="sidebar-heading">📊 Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">{allCount}</div>
              <div className="stat-label">Total notes</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{thisWeekCount}</div>
              <div className="stat-label">This week</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{totalWords.toLocaleString()}</div>
              <div className="stat-label">Total words</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

