import { Router } from 'express';
import { createNewAlert, cancelExistingAlert, getAlerts, getAlert } from '../controllers/alertController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { allowRoles } from '../middlewares/roleMiddleware.js';
import { alertValidation } from '../validations/alertValidation.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.post('/', authenticate, alertValidation, validateRequest, createNewAlert);
router.put('/:id/cancel', authenticate, cancelExistingAlert);
router.get('/', authenticate, allowRoles('admin'), getAlerts);
router.get('/:id', authenticate, allowRoles('admin'), getAlert);

export default router;
