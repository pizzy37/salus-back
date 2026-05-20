import { getVehicleByUserId, upsertVehicleByUserId } from '../services/vehicleService.js';
import { apiResponse } from '../utils/apiResponse.js';

export const getVehicle = async (req, res, next) => {
  try {
    const vehicle = await getVehicleByUserId(req.user.id);
    return apiResponse.success(res, { vehicle }, 'Véhicule récupéré');
  } catch (error) {
    return next(error);
  }
};

export const updateVehicle = async (req, res, next) => {
  try {
    const updated = await upsertVehicleByUserId(req.user.id, req.body);
    return apiResponse.success(res, { vehicle: updated }, 'Véhicule mis à jour');
  } catch (error) {
    return next(error);
  }
};
