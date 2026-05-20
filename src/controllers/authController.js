import { registerUser, loginUser, logoutUser } from '../services/authService.js';
import { apiResponse } from '../utils/apiResponse.js';

export const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);
    return apiResponse.success(res, { user }, 'Utilisateur créé avec succès', 201);
  } catch (error) {
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await loginUser(req.body);
    return apiResponse.success(res, result, 'Connexion réussie');
  } catch (error) {
    return next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const result = await logoutUser();
    return apiResponse.success(res, { result }, 'Déconnexion réussie');
  } catch (error) {
    return next(error);
  }
};
