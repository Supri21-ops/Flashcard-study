import { Router } from 'express';
import { body, param } from 'express-validator';
import { createDeck, deleteDeck, getDeck, getDecks, updateDeck } from '../controllers/deckController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/errorMiddleware.js';
import { loadOwnedDeck } from '../middleware/ownershipMiddleware.js';

const router = Router();

router.use(protect);

router
  .route('/')
  .get(getDecks)
  .post(
    [
      body('title').trim().isLength({ min: 1, max: 120 }).withMessage('Deck title is required.'),
      body('description').optional().trim().isLength({ max: 500 }).withMessage('Description is too long.')
    ],
    validateRequest,
    createDeck
  );

router
  .route('/:id')
  .all(param('id').isMongoId().withMessage('Invalid deck id.'), validateRequest, loadOwnedDeck)
  .get(getDeck)
  .put(
    [
      body('title').optional().trim().isLength({ min: 1, max: 120 }).withMessage('Deck title is required.'),
      body('description').optional().trim().isLength({ max: 500 }).withMessage('Description is too long.')
    ],
    validateRequest,
    updateDeck
  )
  .delete(deleteDeck);

export default router;
