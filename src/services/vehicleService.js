import prisma from '../config/prismaClient.js';

export const getVehicleByUserId = async (userId) => {
  return prisma.vehicle.findUnique({ where: { user_id: userId } });
};

const pickVehicleData = (input = {}) => {
  const src = input?.vehicle && typeof input.vehicle === 'object' ? input.vehicle : input;

  return {
    ...(src.immatriculation !== undefined ? { immatriculation: src.immatriculation } : {}),
    ...(src.modele !== undefined ? { modele: src.modele || null } : {}),
    ...(src.couleur !== undefined ? { couleur: src.couleur } : {}),
    ...(src.type_vehicule !== undefined ? { type_vehicule: src.type_vehicule } : {}),
    ...(src.numero_permis !== undefined ? { numero_permis: src.numero_permis } : {}),
  };
};

export const upsertVehicleByUserId = async (userId, data) => {
  const payload = pickVehicleData(data);
  const existing = await getVehicleByUserId(userId);
  if (existing) {
    return prisma.vehicle.update({ where: { id: existing.id }, data: payload });
  }

  return prisma.vehicle.create({ data: { ...payload, user_id: userId } });
};
