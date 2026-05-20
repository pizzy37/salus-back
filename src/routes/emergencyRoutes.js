import { Router } from 'express';
import { getEmergencyContact, updateEmergencyContact } from '../controllers/emergencyController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { emergencyValidation } from '../validations/emergencyValidation.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.get('/', authenticate, getEmergencyContact);
router.put('/', authenticate, emergencyValidation, validateRequest, updateEmergencyContact);

export default router;
