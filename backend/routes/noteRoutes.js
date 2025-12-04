import express from 'express';
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  permanentlyDeleteNote,
  restoreNote
} from '../controllers/noteController.js';

const router = express.Router();

router.get('/', getAllNotes);
router.get('/:id', getNoteById);
router.post('/', createNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);
router.delete('/:id/permanent', permanentlyDeleteNote);
router.post('/:id/restore', restoreNote);

export default router;

