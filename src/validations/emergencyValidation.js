import { body } from 'express-validator';

const BLOOD_GROUPS = ['A_plus', 'A_minus', 'B_plus', 'B_minus', 'AB_plus', 'AB_minus', 'O_plus', 'O_minus'];

const normalizeContacts = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.emergencyContacts)) return payload.emergencyContacts;
  return [];
};

export const emergencyValidation = [
  body().custom((value) => {
    const contacts = normalizeContacts(value);

    if (contacts.length === 0) {
      throw new Error('Le payload doit etre un tableau de contacts d\'urgence');
    }

    if (contacts.length > 4) {
      throw new Error('Maximum 4 contacts d\'urgence');
    }

    const padded = [0, 1, 2, 3].map((i) => contacts[i] || {});
    const first = padded[0];

    if (!first.nom_proche || !String(first.nom_proche).trim()) {
      throw new Error('Le nom du contact principal (ordre 1) est obligatoire');
    }

    if (!first.telephone_proche || !String(first.telephone_proche).trim()) {
      throw new Error('Le telephone du contact principal (ordre 1) est obligatoire');
    }

    for (let i = 0; i < padded.length; i += 1) {
      const c = padded[i];
      if (c.groupe_sanguin != null && c.groupe_sanguin !== '' && !BLOOD_GROUPS.includes(c.groupe_sanguin)) {
        throw new Error(`Groupe sanguin invalide pour le contact ordre ${i + 1}`);
      }
    }

    return true;
  }),
];
