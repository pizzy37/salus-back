import { getMedicalByUserId, upsertMedicalByUserId } from '../services/medicalService.js';
import { apiResponse } from '../utils/apiResponse.js';

export const getMedicalData = async (req, res, next) => {
  try {
    const medicalData = await getMedicalByUserId(req.user.id);
    return apiResponse.success(res, { medicalData }, 'Données médicales récupérées');
  } catch (error) {
    return next(error);
  }
};

export const updateMedicalData = async (req, res, next) => {
  try {
    const updated = await upsertMedicalByUserId(req.user.id, req.body);
    return apiResponse.success(res, { medicalData: updated }, 'Données médicales mises à jour');
  } catch (error) {
    return next(error);
  }
};
