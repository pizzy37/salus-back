import prisma from '../config/prismaClient.js';

export const getProfileById = async (userId) => {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      nom: true,
      prenom: true,
      email: true,
      telephone: true,
      sexe: true,
      age: true,
      adresse: true,
      type_permis: true,
      role: true,
      created_at: true,
      vehicle: true,
      medicalData: true,
      emergencyContact: {
        orderBy: { ordre: 'asc' },
      },
      settings: true,
    },
  });
};

const pickProfileUpdateData = (input = {}) => {
  const src = input?.profile && typeof input.profile === 'object' ? input.profile : input;

  return {
    ...(src.nom !== undefined ? { nom: src.nom } : {}),
    ...(src.prenom !== undefined ? { prenom: src.prenom } : {}),
    ...(src.email !== undefined ? { email: src.email } : {}),
    ...(src.telephone !== undefined ? { telephone: src.telephone } : {}),
    ...(src.sexe !== undefined ? { sexe: src.sexe || null } : {}),
    ...(src.age !== undefined ? { age: src.age === '' || src.age === null ? null : Number(src.age) } : {}),
    ...(src.adresse !== undefined ? { adresse: src.adresse || null } : {}),
    ...(src.type_permis !== undefined ? { type_permis: src.type_permis || null } : {}),
  };
};

export const updateProfileById = async (userId, data) => {
  return prisma.user.update({
    where: { id: userId },
    data: pickProfileUpdateData(data),
    select: {
      id: true,
      nom: true,
      prenom: true,
      email: true,
      telephone: true,
      sexe: true,
      age: true,
      adresse: true,
      type_permis: true,
      role: true,
      created_at: true,
    },
  });
};
