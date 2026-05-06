import { Router } from 'express';
import { body } from 'express-validator';
import { updateProgress } from '../controllers/progressController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/errorMiddleware.js';

const router = Router();

router.use(protect);

router.put(
  '/',
  [
    body('deckId').isMongoId().withMessage('Invalid deck id.'),
    body('completedCards').isInt({ min: 0 }).withMessage('Completed cards must be a positive number.'),
    body('correctCards').isInt({ min: 0 }).withMessage('Correct cards must be a positive number.'),
    body('totalStudied').isInt({ min: 0 }).withMessage('Total studied must be a positive number.')
  ],
  validateRequest,
  updateProgress
);

export default router;
