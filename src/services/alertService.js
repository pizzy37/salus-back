import prisma from '../config/prismaClient.js';

export const createAlert = async (userId, data) => {
  return prisma.alert.create({
    data: {
      user_id: userId,
      latitude: data.latitude,
      longitude: data.longitude,
      statut: 'pending',
    },
  });
};

export const cancelAlert = async (alertId, userId) => {
  const alert = await prisma.alert.findUnique({ where: { id: alertId } });
  if (!alert) {
    throw new Error('Alerte introuvable');
  }
  if (alert.user_id !== userId) {
    throw new Error('Accès refusé');
  }
  if (alert.statut !== 'pending') {
    throw new Error('Alerte non annulable');
  }

  return prisma.alert.update({
    where: { id: alertId },
    data: { statut: 'cancelled', cancelled_at: new Date() },
  });
};

export const getAllAlerts = async () => {
  return prisma.alert.findMany({ orderBy: { created_at: 'desc' }, include: { user: { select: { id: true, nom: true, prenom: true, email: true } } } });
};

export const getAlertById = async (alertId) => {
  return prisma.alert.findUnique({ where: { id: alertId }, include: { user: { select: { id: true, nom: true, prenom: true, email: true } } } });
};
