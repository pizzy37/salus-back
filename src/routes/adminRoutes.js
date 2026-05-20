import { Router } from 'express';
import { getUsers, getUser, removeUser, getStats, getAdminAlerts } from '../controllers/adminController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { allowRoles } from '../middlewares/roleMiddleware.js';

const router = Router();

router.use(authenticate, allowRoles('admin'));
router.get('/users', getUsers);
router.get('/users/:id', getUser);
router.delete('/users/:id', removeUser);
router.get('/alerts', getAdminAlerts);
router.get('/stats', getStats);

export default router;
