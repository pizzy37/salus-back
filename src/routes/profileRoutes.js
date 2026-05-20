import { Router } from 'express';
import { getProfile, updateProfile } from '../controllers/profileController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { updateProfileValidation } from '../validations/profileValidation.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.get('/', authenticate, getProfile);
router.put('/', authenticate, updateProfileValidation, validateRequest, updateProfile);

export default router;
