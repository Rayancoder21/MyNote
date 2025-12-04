import { useState, useEffect, useMemo } from 'react';
import NotesList from './components/NotesList';
import NoteForm from './components/NoteForm';
import SearchBar from './components/SearchBar';
import Toolbar from './components/Toolbar';
import ThemeToggle from './components/ThemeToggle';
import Sidebar from './components/Sidebar';
import { getAllNotes, createNote, updateNote, deleteNote, permanentlyDeleteNote, restoreNote } from './services/api';
import './styles/App.css';

const App = () => {
  const [notes, setNotes] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('updated-desc');
  const [selectedTag, setSelectedTag] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [currentView, setCurrentView] = useState('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    fetchNotes();
    
    // Load sidebar state from localStorage
    const savedSidebarState = localStorage.getItem('sidebarOpen');
    if (savedSidebarState !== null) {
      setIsSidebarOpen(JSON.parse(savedSidebarState));
    }
  }, []);

  const fetchNotes = async () => {
    try {
      const data = await getAllNotes();
      setNotes(data);
    } catch (error) {
      console.error('Failed to fetch notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNote = async (noteData) => {
    try {
      const newNote = await createNote(noteData);
      setNotes([newNote, ...notes]);
      setIsFormOpen(false);
    } catch (error) {
      console.error('Failed to create note:', error);
    }
  };

  const handleUpdateNote = async (id, noteData) => {
    try {
      const updatedNote = await updateNote(id, noteData);
      setNotes(notes.map(note => note._id === id ? updatedNote : note));
      setIsFormOpen(false);
      setEditingNote(null);
    } catch (error) {
      console.error('Failed to update note:', error);
    }
  };

  const handleDeleteNote = async (id) => {
    if (currentView === 'trash') {
      // Permanent delete from trash
      if (window.confirm('Permanently delete this note? This cannot be undone.')) {
        try {
          await permanentlyDeleteNote(id);
          setNotes(notes.filter(note => note._id !== id));
        } catch (error) {
          console.error('Failed to permanently delete note:', error);
        }
      }
    } else {
      // Soft delete (move to trash)
      if (window.confirm('Move this note to trash?')) {
        try {
          const result = await deleteNote(id);
          setNotes(notes.map(note => note._id === id ? result.note : note));
        } catch (error) {
          console.error('Failed to delete note:', error);
        }
      }
    }
  };

  const handleRestoreNote = async (id) => {
    try {
      const result = await restoreNote(id);
      setNotes(notes.map(note => note._id === id ? result.note : note));
    } catch (error) {
      console.error('Failed to restore note:', error);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingNote(null);
  };

  const handleTogglePin = async (id, isPinned) => {
    try {
      const updatedNote = await updateNote(id, { isPinned });
      setNotes(notes.map(note => note._id === id ? updatedNote : note));
    } catch (error) {
      console.error('Failed to toggle pin:', error);
    }
  };

  const handleToggleArchive = async (id, isArchived) => {
    try {
      const updatedNote = await updateNote(id, { isArchived });
      setNotes(notes.map(note => note._id === id ? updatedNote : note));
    } catch (error) {
      console.error('Failed to toggle archive:', error);
    }
  };

  const handleToggleFavorite = async (id, isFavorite) => {
    try {
      const updatedNote = await updateNote(id, { isFavorite });
      setNotes(notes.map(note => note._id === id ? updatedNote : note));
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  };

  const toggleSidebar = () => {
    const newState = !isSidebarOpen;
    setIsSidebarOpen(newState);
    localStorage.setItem('sidebarOpen', JSON.stringify(newState));
  };

  // Get all unique tags
  const allTags = useMemo(() => {
    const tagSet = new Set();
    notes.forEach(note => {
      if (note.tags && !note.isDeleted) {
        note.tags.forEach(tag => tagSet.add(tag));
      }
    });
    return Array.from(tagSet).sort();
  }, [notes]);

  // Filter and sort notes
  const filteredNotes = useMemo(() => {
    let filtered = notes;

    // Filter by view
    switch (currentView) {
      case 'all':
        filtered = filtered.filter(note => !note.isDeleted);
        break;
      case 'favorites':
        filtered = filtered.filter(note => note.isFavorite && !note.isDeleted);
        break;
      case 'pinned':
        filtered = filtered.filter(note => note.isPinned && !note.isDeleted);
        break;
      case 'archived':
        filtered = filtered.filter(note => note.isArchived && !note.isDeleted);
        break;
      case 'trash':
        filtered = filtered.filter(note => note.isDeleted);
        break;
      default:
        filtered = filtered.filter(note => !note.isDeleted);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(note =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by tag
    if (selectedTag) {
      filtered = filtered.filter(note =>
        note.tags && note.tags.includes(selectedTag)
      );
    }

    // Filter by color
    if (selectedColor) {
      filtered = filtered.filter(note => 
        (note.color || 'default') === selectedColor
      );
    }

    // Sort notes
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'updated-desc':
          return new Date(b.updatedAt) - new Date(a.updatedAt);
        case 'updated-asc':
          return new Date(a.updatedAt) - new Date(b.updatedAt);
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        case 'pinned':
          if (a.isPinned && !b.isPinned) return -1;
          if (!a.isPinned && b.isPinned) return 1;
          return new Date(b.updatedAt) - new Date(a.updatedAt);
        default:
          return 0;
      }
    });

    return filtered;
  }, [notes, searchTerm, selectedTag, selectedColor, sortBy, currentView]);

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <button 
              className="hamburger-menu" 
              onClick={toggleSidebar}
              aria-label="Toggle sidebar"
            >
              ☰
            </button>
            <h1>My Notes</h1>
          </div>
          <div className="header-actions">
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="app-body">
        <Sidebar
          isOpen={isSidebarOpen}
          notes={notes}
          currentView={currentView}
          onViewChange={setCurrentView}
          selectedTag={selectedTag}
          onTagSelect={setSelectedTag}
          selectedColor={selectedColor}
          onColorSelect={setSelectedColor}
        />

        <main className={`main-content ${isSidebarOpen ? 'with-sidebar' : ''}`}>
          {loading ? (
            <div className="loading">Loading notes...</div>
          ) : (
            <>
              <Toolbar
                notesCount={filteredNotes.length}
                sortBy={sortBy}
                onSortChange={setSortBy}
                showArchived={false}
                onToggleArchived={() => {}}
                selectedTag={selectedTag}
                onTagSelect={setSelectedTag}
                allTags={allTags}
              />
              <NotesList
                notes={filteredNotes}
                onEdit={handleEdit}
                onDelete={handleDeleteNote}
                onTogglePin={handleTogglePin}
                onToggleArchive={handleToggleArchive}
                onToggleFavorite={handleToggleFavorite}
                onRestore={handleRestoreNote}
                isTrashView={currentView === 'trash'}
              />
            </>
          )}
        </main>
      </div>

      <button
        className="fab"
        onClick={() => setIsFormOpen(true)}
        aria-label="Add new note"
      >
        +
      </button>

      {isFormOpen && (
        <NoteForm
          note={editingNote}
          onSave={editingNote ? handleUpdateNote : handleCreateNote}
          onClose={handleCloseForm}
        />
      )}

      {isSidebarOpen && (
        <div 
          className="sidebar-overlay" 
          onClick={toggleSidebar}
        />
      )}
    </div>
  );
};

export default App;
