import prisma from '../config/prismaClient.js';

export const getSettingsByUserId = async (userId) => {
  return prisma.settings.findUnique({ where: { user_id: userId } });
};

const pickSettingsData = (input = {}) => {
  const src = input?.settings && typeof input.settings === 'object' ? input.settings : input;

  return {
    ...(src.dispositif_actif !== undefined ? { dispositif_actif: src.dispositif_actif } : {}),
    ...(src.delai_annulation !== undefined ? { delai_annulation: src.delai_annulation } : {}),
    ...(src.notifications !== undefined ? { notifications: src.notifications } : {}),
  };
};

export const upsertSettingsByUserId = async (userId, data) => {
  const payload = pickSettingsData(data);
  const existing = await getSettingsByUserId(userId);
  if (existing) {
    return prisma.settings.update({ where: { id: existing.id }, data: payload });
  }
  return prisma.settings.create({ data: { ...payload, user_id: userId } });
};
