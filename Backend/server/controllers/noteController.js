import Note from '../models/Note.js';

export const getNotes = async (req, res, next) => {
  try {
    const { subject, class: className, type, search } = req.query;
    const query = {};

    if (subject) query.subject = subject;
    if (className) query.class = className;
    if (type) query.type = type;
    if (search) query.title = { $regex: search, $options: 'i' };

    const notes = await Note.find(query).sort({ createdAt: -1 });
    res.json({ notes });
  } catch (error) {
    next(error);
  }
};

export const getNoteById = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json({ note });
  } catch (error) {
    next(error);
  }
};

export const createNote = async (req, res, next) => {
  try {
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : (req.body.fileUrl || '/uploads/sample_notes.pdf');
    const price = Number(req.body.price || 0);
    const type = req.body.type || (price > 0 ? 'paid' : 'free');
    const description = req.body.description || `Comprehensive notes for ${req.body.title || 'Subject'}`;

    const note = await Note.create({
      title: req.body.title,
      description,
      subject: req.body.subject,
      class: req.body.class,
      price,
      type,
      fileUrl,
      createdBy: req.user.id,
    });
    res.status(201).json({ note });
  } catch (error) {
    next(error);
  }
};

export const updateNote = async (req, res, next) => {
  try {
    const updateData = { ...req.body };
    if (req.file) {
      updateData.fileUrl = `/uploads/${req.file.filename}`;
    }
    if (req.body.price !== undefined) {
      updateData.price = Number(req.body.price);
      updateData.type = updateData.price > 0 ? 'paid' : 'free';
    }

    const note = await Note.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json({ note });
  } catch (error) {
    next(error);
  }
};

export const deleteNote = async (req, res, next) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: 'Note deleted' });
  } catch (error) {
    next(error);
  }
};

export const getPurchasedNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({});
    res.json({ notes });
  } catch (error) {
    next(error);
  }
};
