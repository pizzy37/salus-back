import { Router } from 'express';
import { getMedicalData, updateMedicalData } from '../controllers/medicalController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { medicalValidation } from '../validations/medicalValidation.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.get('/', authenticate, getMedicalData);
router.put('/', authenticate, medicalValidation, validateRequest, updateMedicalData);

export default router;
