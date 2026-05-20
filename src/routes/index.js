import { Router } from 'express';
import authRoutes from './authRoutes.js';
import profileRoutes from './profileRoutes.js';
import vehicleRoutes from './vehicleRoutes.js';
import medicalRoutes from './medicalRoutes.js';
import emergencyRoutes from './emergencyRoutes.js';
import alertsRoutes from './alertsRoutes.js';
import settingsRoutes from './settingsRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/profile', profileRoutes);
router.use('/vehicle', vehicleRoutes);
router.use('/medical', medicalRoutes);
router.use('/emergency-contact', emergencyRoutes);
router.use('/alerts', alertsRoutes);
router.use('/settings', settingsRoutes);
router.use('/admin', adminRoutes);

export default router;
