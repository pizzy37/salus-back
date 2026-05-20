import prisma from '../config/prismaClient.js';

export const getMedicalByUserId = async (userId) => {
  return prisma.medicalData.findUnique({ where: { user_id: userId } });
};

const pickMedicalData = (input = {}) => {
  const src = input?.medicalData && typeof input.medicalData === 'object' ? input.medicalData : input;

  return {
    ...(src.groupe_sanguin !== undefined ? { groupe_sanguin: src.groupe_sanguin } : {}),
    ...(src.maladie_chronique !== undefined ? { maladie_chronique: src.maladie_chronique } : {}),
  };
};

export const upsertMedicalByUserId = async (userId, data) => {
  const payload = pickMedicalData(data);
  const existing = await getMedicalByUserId(userId);
  if (existing) {
    return prisma.medicalData.update({ where: { id: existing.id }, data: payload });
  }

  return prisma.medicalData.create({ data: { ...payload, user_id: userId } });
};
