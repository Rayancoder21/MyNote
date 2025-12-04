import Note from '../models/Note.js';

// Get all notes (excluding permanently deleted)
export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ updatedAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single note
export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create note
export const createNote = async (req, res) => {
  try {
    const { title, content, color, tags, isPinned, isArchived, isFavorite } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }
    
    const note = new Note({ 
      title, 
      content, 
      color: color || 'default',
      tags: tags || [],
      isPinned: isPinned || false,
      isArchived: isArchived || false,
      isFavorite: isFavorite || false,
      isDeleted: false
    });
    const savedNote = await note.save();
    
    res.status(201).json(savedNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update note
export const updateNote = async (req, res) => {
  try {
    const { title, content, color, tags, isPinned, isArchived, isFavorite, isDeleted } = req.body;
    
    const note = await Note.findById(req.params.id);
    
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    
    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;
    if (color !== undefined) note.color = color;
    if (tags !== undefined) note.tags = tags;
    if (isPinned !== undefined) note.isPinned = isPinned;
    if (isArchived !== undefined) note.isArchived = isArchived;
    if (isFavorite !== undefined) note.isFavorite = isFavorite;
    if (isDeleted !== undefined) {
      note.isDeleted = isDeleted;
      note.deletedAt = isDeleted ? new Date() : null;
    }
    
    const updatedNote = await note.save();
    res.json(updatedNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Soft delete note (move to trash)
export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    
    // Soft delete
    note.isDeleted = true;
    note.deletedAt = new Date();
    await note.save();
    
    res.json({ message: 'Note moved to trash', note });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Permanently delete note
export const permanentlyDeleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    
    await note.deleteOne();
    res.json({ message: 'Note permanently deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Restore note from trash
export const restoreNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    
    note.isDeleted = false;
    note.deletedAt = null;
    await note.save();
    
    res.json({ message: 'Note restored', note });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

