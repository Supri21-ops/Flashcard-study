import { Router } from 'express';
import { body, param } from 'express-validator';
import { createFlashcard, deleteFlashcard, updateFlashcard } from '../controllers/flashcardController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/errorMiddleware.js';
import { loadOwnedDeck, loadOwnedFlashcard } from '../middleware/ownershipMiddleware.js';

const router = Router({ mergeParams: true });

router.use(protect);
router.use(param('deckId').isMongoId().withMessage('Invalid deck id.'), validateRequest, loadOwnedDeck);

router.post(
  '/',
  [
    body('question').trim().isLength({ min: 1, max: 1000 }).withMessage('Question is required.'),
    body('answer').trim().isLength({ min: 1, max: 1000 }).withMessage('Answer is required.')
  ],
  validateRequest,
  createFlashcard
);

router
  .route('/:cardId')
  .all(param('cardId').isMongoId().withMessage('Invalid flashcard id.'), validateRequest, loadOwnedFlashcard)
  .put(
    [
      body('question').optional().trim().isLength({ min: 1, max: 1000 }).withMessage('Question is required.'),
      body('answer').optional().trim().isLength({ min: 1, max: 1000 }).withMessage('Answer is required.')
    ],
    validateRequest,
    updateFlashcard
  )
  .delete(deleteFlashcard);

export default router;
