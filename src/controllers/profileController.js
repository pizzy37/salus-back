import { getProfileById, updateProfileById } from '../services/profileService.js';
import { apiResponse } from '../utils/apiResponse.js';

export const getProfile = async (req, res, next) => {
  try {
    const profile = await getProfileById(req.user.id);
    if (!profile) {
      return apiResponse.error(res, 'Profil non trouvé', 404);
    }
    return apiResponse.success(res, { profile }, 'Profil récupéré');
  } catch (error) {
    return next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const updated = await updateProfileById(req.user.id, req.body);
    return apiResponse.success(res, { profile: updated }, 'Profil mis à jour');
  } catch (error) {
    return next(error);
  }
};
