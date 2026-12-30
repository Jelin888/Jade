import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: 'Comprehensive study notes.' },
    subject: { type: String, required: true },
    class: {
      type: String,
      required: true,
      enum: [
        '6','7','8','9','10','11','12',
        'BE Sem 1','BE Sem 2','BE Sem 3','BE Sem 4',
        'BE Sem 5','BE Sem 6','BE Sem 7','BE Sem 8',
        'ME Sem 1','ME Sem 2','ME Sem 3','ME Sem 4',
      ],
    },
    type: { type: String, enum: ['free', 'paid'], default: 'paid' },
    price: { type: Number, required: true, default: 0 },
    pages: { type: Number, default: 1 },
    fileUrl: { type: String, default: '/uploads/sample_notes.pdf' },
    thumbnail: { type: String, default: '' },
    downloads: { type: Number, default: 0 },
    topics: [{ type: String }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

const Note = mongoose.model('Note', noteSchema);
export default Note;
