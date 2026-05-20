import { getEmergencyContactsByUserId, upsertEmergencyContactsByUserId } from '../services/emergencyService.js';
import { apiResponse } from '../utils/apiResponse.js';

export const getEmergencyContact = async (req, res, next) => {
  try {
    const contacts = await getEmergencyContactsByUserId(req.user.id);
    return apiResponse.success(res, contacts, 'Contacts d\'urgence recuperes');
  } catch (error) {
    return next(error);
  }
};

export const updateEmergencyContact = async (req, res, next) => {
  try {
    const updated = await upsertEmergencyContactsByUserId(req.user.id, req.body);
    return apiResponse.success(res, updated, 'Contacts d\'urgence mis a jour');
  } catch (error) {
    return next(error);
  }
};
