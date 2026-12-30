import express from 'express';
import { getNotes, getNoteById, createNote, updateNote, deleteNote, getPurchasedNotes } from '../controllers/noteController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/adminMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getNotes)
  .post(protect, adminOnly, upload.single('file'), createNote);

router.get('/purchased', protect, getPurchasedNotes);

router.route('/:id')
  .get(getNoteById)
  .put(protect, adminOnly, upload.single('file'), updateNote)
  .delete(protect, adminOnly, deleteNote);

export default router;
