import { body } from 'express-validator';

export const settingsValidation = [
  body('dispositif_actif').optional().isBoolean().withMessage('dispositif_actif doit être booléen'),
  body('delai_annulation').optional().isInt({ min: 0 }).withMessage('delai_annulation doit être un entier positif'),
  body('notifications').optional().isBoolean().withMessage('notifications doit être booléen'),
];
