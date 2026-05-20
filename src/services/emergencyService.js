import prisma from '../config/prismaClient.js';

const BLOOD_GROUPS = ['A_plus', 'A_minus', 'B_plus', 'B_minus', 'AB_plus', 'AB_minus', 'O_plus', 'O_minus'];

const normalizeContactsInput = (input = {}) => {
  if (Array.isArray(input)) return input;
  if (Array.isArray(input.emergencyContacts)) return input.emergencyContacts;
  if (input?.emergencyContact && typeof input.emergencyContact === 'object') {
    return [{ ordre: 1, ...input.emergencyContact }];
  }
  if (typeof input === 'object' && (input.nom_proche !== undefined || input.telephone_proche !== undefined)) {
    return [{ ordre: 1, ...input }];
  }
  return [];
};

const normalizeSingleContact = (raw = {}, index) => {
  const ordre = index + 1;
  const groupe = raw.groupe_sanguin || null;

  return {
    ordre,
    nom_proche: raw.nom_proche || '',
    telephone_proche: raw.telephone_proche || '',
    groupe_sanguin: BLOOD_GROUPS.includes(groupe) ? groupe : null,
    obligatoire: ordre === 1,
  };
};

const buildFourContacts = (input = []) => {
  const byOrdre = new Map();
  input.forEach((c, i) => {
    const parsedOrdre = Number(c?.ordre);
    const ordre = [1, 2, 3, 4].includes(parsedOrdre) ? parsedOrdre : i + 1;
    if ([1, 2, 3, 4].includes(ordre) && !byOrdre.has(ordre)) {
      byOrdre.set(ordre, normalizeSingleContact(c, ordre - 1));
    }
  });

  return [1, 2, 3, 4].map((ordre) => byOrdre.get(ordre) || normalizeSingleContact({}, ordre - 1));
};

export const getEmergencyContactsByUserId = async (userId) => {
  const contacts = await prisma.emergencyContact.findMany({
    where: { user_id: userId },
    orderBy: { ordre: 'asc' },
  });

  return buildFourContacts(contacts);
};

export const upsertEmergencyContactsByUserId = async (userId, data) => {
  const normalized = buildFourContacts(normalizeContactsInput(data));

  if (!normalized[0].nom_proche || !normalized[0].telephone_proche) {
    throw new Error('Le contact principal (ordre 1) est obligatoire');
  }

  await prisma.$transaction(
    normalized.map((contact) =>
      prisma.emergencyContact.upsert({
        where: {
          user_id_ordre: {
            user_id: userId,
            ordre: contact.ordre,
          },
        },
        update: {
          nom_proche: contact.nom_proche,
          telephone_proche: contact.telephone_proche,
          groupe_sanguin: contact.groupe_sanguin,
          obligatoire: contact.obligatoire,
        },
        create: {
          user_id: userId,
          ordre: contact.ordre,
          nom_proche: contact.nom_proche,
          telephone_proche: contact.telephone_proche,
          groupe_sanguin: contact.groupe_sanguin,
          obligatoire: contact.obligatoire,
        },
      })
    )
  );

  return getEmergencyContactsByUserId(userId);
};
