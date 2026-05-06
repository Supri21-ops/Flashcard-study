import { Deck } from '../models/Deck.js';
import { Flashcard } from '../models/Flashcard.js';
import { Progress } from '../models/Progress.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDecks = asyncHandler(async (req, res) => {
  const { search = '' } = req.query;
  const filter = { user: req.user._id };

  if (search.trim()) {
    filter.$text = { $search: search.trim() };
  }

  const decks = await Deck.find(filter).sort({ updatedAt: -1 }).lean();
  const deckIds = decks.map((deck) => deck._id);

  const [cardCounts, progressRows] = await Promise.all([
    Flashcard.aggregate([
      { $match: { deck: { $in: deckIds } } },
      { $group: { _id: '$deck', count: { $sum: 1 } } }
    ]),
    Progress.find({ user: req.user._id, deck: { $in: deckIds } }).lean()
  ]);

  const countMap = new Map(cardCounts.map((row) => [String(row._id), row.count]));
  const progressMap = new Map(progressRows.map((row) => [String(row.deck), row]));

  res.json({
    decks: decks.map((deck) => ({
      ...deck,
      cardCount: countMap.get(String(deck._id)) || 0,
      progress: progressMap.get(String(deck._id)) || null
    }))
  });
});

export const getDeck = asyncHandler(async (req, res) => {
  const [cards, progress] = await Promise.all([
    Flashcard.find({ deck: req.deck._id }).sort({ createdAt: 1 }),
    Progress.findOne({ deck: req.deck._id, user: req.user._id })
  ]);

  res.json({ deck: req.deck, cards, progress });
});

export const createDeck = asyncHandler(async (req, res) => {
  const deck = await Deck.create({
    title: req.body.title,
    description: req.body.description || '',
    user: req.user._id
  });

  res.status(201).json({ deck });
});

export const updateDeck = asyncHandler(async (req, res) => {
  req.deck.title = req.body.title ?? req.deck.title;
  req.deck.description = req.body.description ?? req.deck.description;
  await req.deck.save();

  res.json({ deck: req.deck });
});

export const deleteDeck = asyncHandler(async (req, res) => {
  await Promise.all([
    Flashcard.deleteMany({ deck: req.deck._id }),
    Progress.deleteMany({ deck: req.deck._id }),
    req.deck.deleteOne()
  ]);

  res.status(204).send();
});
