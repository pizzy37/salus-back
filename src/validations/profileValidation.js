import { body } from 'express-validator';

export const updateProfileValidation = [
  body('nom').optional().trim().notEmpty().withMessage('Le nom ne peut pas etre vide'),
  body('prenom').optional().trim().notEmpty().withMessage('Le prenom ne peut pas etre vide'),
  body('email').optional().isEmail().withMessage('Email invalide'),
  body('telephone').optional().trim().notEmpty().withMessage('Telephone requis'),
  body('sexe').optional({ nullable: true, checkFalsy: true }).isIn(['homme', 'femme', 'autre']).withMessage('Sexe invalide'),
  body('age').optional({ nullable: true, checkFalsy: true }).isInt({ min: 0 }).withMessage('Age invalide'),
  body('adresse').optional({ nullable: true }).isString().withMessage('Adresse invalide'),
  body('type_permis').optional({ nullable: true, checkFalsy: true }).isIn(['A', 'B', 'C', 'D', 'EB', 'EC']).withMessage('Type de permis invalide'),
];
