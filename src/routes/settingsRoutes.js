import { Router } from 'express';
import { getSettings, updateSettings } from '../controllers/settingsController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { settingsValidation } from '../validations/settingsValidation.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.get('/', authenticate, getSettings);
router.put('/', authenticate, settingsValidation, validateRequest, updateSettings);

export default router;
