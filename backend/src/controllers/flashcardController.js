import { Flashcard } from '../models/Flashcard.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createFlashcard = asyncHandler(async (req, res) => {
  const card = await Flashcard.create({
    question: req.body.question,
    answer: req.body.answer,
    deck: req.deck._id
  });

  res.status(201).json({ card });
});

export const updateFlashcard = asyncHandler(async (req, res) => {
  req.flashcard.question = req.body.question ?? req.flashcard.question;
  req.flashcard.answer = req.body.answer ?? req.flashcard.answer;
  await req.flashcard.save();

  res.json({ card: req.flashcard });
});

export const deleteFlashcard = asyncHandler(async (req, res) => {
  await req.flashcard.deleteOne();
  res.status(204).send();
});
