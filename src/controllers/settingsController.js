import { getSettingsByUserId, upsertSettingsByUserId } from '../services/settingsService.js';
import { apiResponse } from '../utils/apiResponse.js';

export const getSettings = async (req, res, next) => {
  try {
    const settings = await getSettingsByUserId(req.user.id);
    return apiResponse.success(res, { settings }, 'Paramètres récupérés');
  } catch (error) {
    return next(error);
  }
};

export const updateSettings = async (req, res, next) => {
  try {
    const settings = await upsertSettingsByUserId(req.user.id, req.body);
    return apiResponse.success(res, { settings }, 'Paramètres mis à jour');
  } catch (error) {
    return next(error);
  }
};
