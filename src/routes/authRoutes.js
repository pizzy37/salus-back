import { Router } from 'express';
import { register, login, logout } from '../controllers/authController.js';
import { registerValidation, loginValidation } from '../validations/authValidation.js';
import { validateRequest } from '../middlewares/validateRequest.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/register', registerValidation, validateRequest, register);
router.post('/login', loginValidation, validateRequest, login);
router.post('/logout', authenticate, logout);

export default router;
