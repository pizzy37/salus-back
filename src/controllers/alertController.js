import { createAlert, cancelAlert, getAllAlerts, getAlertById } from '../services/alertService.js';
import { apiResponse } from '../utils/apiResponse.js';

export const createNewAlert = async (req, res, next) => {
  try {
    const alert = await createAlert(req.user.id, req.body);
    return apiResponse.success(res, { alert }, 'Alerte créée', 201);
  } catch (error) {
    return next(error);
  }
};

export const cancelExistingAlert = async (req, res, next) => {
  try {
    const alert = await cancelAlert(req.params.id, req.user.id);
    return apiResponse.success(res, { alert }, 'Alerte annulée');
  } catch (error) {
    return next(error);
  }
};

export const getAlerts = async (req, res, next) => {
  try {
    const alerts = await getAllAlerts();
    return apiResponse.success(res, { alerts }, 'Liste des alertes récupérée');
  } catch (error) {
    return next(error);
  }
};

export const getAlert = async (req, res, next) => {
  try {
    const alert = await getAlertById(req.params.id);
    if (!alert) {
      return apiResponse.error(res, 'Alerte non trouvée', 404);
    }
    return apiResponse.success(res, { alert }, 'Détail de l\'alerte récupéré');
  } catch (error) {
    return next(error);
  }
};
