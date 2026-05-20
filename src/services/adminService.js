import prisma from '../config/prismaClient.js';

export const getAllUsers = async () => {
  return prisma.user.findMany({
    orderBy: { created_at: 'desc' },
    select: {
      id: true,
      nom: true,
      prenom: true,
      email: true,
      telephone: true,
      role: true,
      created_at: true,
      vehicle: true,
      medicalData: true,
      emergencyContact: true,
      settings: true,
    },
  });
};

export const getUserById = async (userId) => {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      nom: true,
      prenom: true,
      email: true,
      telephone: true,
      role: true,
      created_at: true,
      vehicle: true,
      medicalData: true,
      emergencyContact: true,
      settings: true,
    },
  });
};

export const deleteUserById = async (userId) => {
  await prisma.alert.deleteMany({ where: { user_id: userId } });
  await prisma.vehicle.deleteMany({ where: { user_id: userId } });
  await prisma.medicalData.deleteMany({ where: { user_id: userId } });
  await prisma.emergencyContact.deleteMany({ where: { user_id: userId } });
  await prisma.settings.deleteMany({ where: { user_id: userId } });
  return prisma.user.delete({ where: { id: userId } });
};

export const getAdminStats = async () => {
  const totalUsers = await prisma.user.count();
  const totalAlerts = await prisma.alert.count();
  const pendingAlerts = await prisma.alert.count({ where: { statut: 'pending' } });
  const cancelledAlerts = await prisma.alert.count({ where: { statut: 'cancelled' } });
  return { totalUsers, totalAlerts, pendingAlerts, cancelledAlerts };
};
