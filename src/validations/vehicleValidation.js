import { body } from 'express-validator';

export const vehicleValidation = [
  body('immatriculation').optional().trim().notEmpty().withMessage('Immatriculation requise'),
  body('modele').optional({ nullable: true }).isString().withMessage('Modele invalide'),
  body('couleur').optional().trim().notEmpty().withMessage('Couleur requise'),
  body('type_vehicule').optional().trim().notEmpty().withMessage('Type de vehicule requis'),
  body('numero_permis').optional().trim().notEmpty().withMessage('Numero de permis requis'),
];
