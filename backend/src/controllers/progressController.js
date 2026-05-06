import { Deck } from '../models/Deck.js';
import { Progress } from '../models/Progress.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const updateProgress = asyncHandler(async (req, res) => {
  const { deckId, completedCards, correctCards, totalStudied } = req.body;
  const deck = await Deck.findOne({ _id: deckId, user: req.user._id });

  if (!deck) {
    throw new AppError('Deck not found.', 404);
  }

  const progress = await Progress.findOneAndUpdate(
    { user: req.user._id, deck: deckId },
    {
      $set: {
        completedCards,
        correctCards,
        totalStudied,
        lastStudiedAt: new Date()
      }
    },
    { new: true, upsert: true, runValidators: true }
  );

  res.json({ progress });
});
