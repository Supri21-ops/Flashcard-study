import { Deck } from '../models/Deck.js';
import { Flashcard } from '../models/Flashcard.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const loadOwnedDeck = asyncHandler(async (req, _res, next) => {
  const deckId = req.params.deckId || req.params.id;
  const deck = await Deck.findOne({ _id: deckId, user: req.user._id });

  if (!deck) {
    throw new AppError('Deck not found.', 404);
  }

  req.deck = deck;
  next();
});

export const loadOwnedFlashcard = asyncHandler(async (req, _res, next) => {
  const card = await Flashcard.findById(req.params.cardId).populate('deck');

  if (!card || String(card.deck.user) !== String(req.user._id)) {
    throw new AppError('Flashcard not found.', 404);
  }

  req.flashcard = card;
  next();
});
