import { Router } from 'express';
import { getVehicle, updateVehicle } from '../controllers/vehicleController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { vehicleValidation } from '../validations/vehicleValidation.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.get('/', authenticate, getVehicle);
router.put('/', authenticate, vehicleValidation, validateRequest, updateVehicle);

export default router;
