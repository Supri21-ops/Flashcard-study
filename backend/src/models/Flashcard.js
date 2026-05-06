import mongoose from 'mongoose';

const flashcardSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000
    },
    answer: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000
    },
    deck: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Deck',
      required: true,
      index: true
    }
  },
  { timestamps: true }
);

export const Flashcard = mongoose.model('Flashcard', flashcardSchema);
