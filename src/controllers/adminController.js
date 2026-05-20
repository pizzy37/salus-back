import { getAllUsers, getUserById, deleteUserById, getAdminStats } from '../services/adminService.js';
import { getAllAlerts } from '../services/alertService.js';
import { apiResponse } from '../utils/apiResponse.js';

export const getUsers = async (req, res, next) => {
  try {
    const users = await getAllUsers();
    return apiResponse.success(res, { users }, 'Liste des conducteurs récupérée');
  } catch (error) {
    return next(error);
  }
};

export const getUser = async (req, res, next) => {
  try {
    const user = await getUserById(req.params.id);
    if (!user) {
      return apiResponse.error(res, 'Utilisateur introuvable', 404);
    }
    return apiResponse.success(res, { user }, 'Utilisateur récupéré');
  } catch (error) {
    return next(error);
  }
};

export const removeUser = async (req, res, next) => {
  try {
    await deleteUserById(req.params.id);
    return apiResponse.success(res, {}, 'Compte supprimé');
  } catch (error) {
    return next(error);
  }
};

export const getAdminAlerts = async (req, res, next) => {
  try {
    const alerts = await getAllAlerts();
    return apiResponse.success(res, { alerts }, 'Toutes les alertes récupérées');
  } catch (error) {
    return next(error);
  }
};

export const getStats = async (req, res, next) => {
  try {
    const stats = await getAdminStats();
    return apiResponse.success(res, { stats }, 'Statistiques générales récupérées');
  } catch (error) {
    return next(error);
  }
};
