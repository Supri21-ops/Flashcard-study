import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    deck: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Deck',
      required: true,
      index: true
    },
    completedCards: {
      type: Number,
      default: 0,
      min: 0
    },
    correctCards: {
      type: Number,
      default: 0,
      min: 0
    },
    totalStudied: {
      type: Number,
      default: 0,
      min: 0
    },
    lastStudiedAt: Date
  },
  { timestamps: true }
);

progressSchema.index({ user: 1, deck: 1 }, { unique: true });

export const Progress = mongoose.model('Progress', progressSchema);
