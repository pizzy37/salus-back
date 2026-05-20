import { body } from 'express-validator';

export const medicalValidation = [
  body('groupe_sanguin')
    .isIn(['A_plus', 'A_minus', 'B_plus', 'B_minus', 'AB_plus', 'AB_minus', 'O_plus', 'O_minus'])
    .withMessage('Groupe sanguin invalide'),
  body('maladie_chronique').trim().notEmpty().withMessage('La maladie chronique est requise'),
];
