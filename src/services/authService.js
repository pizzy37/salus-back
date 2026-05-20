import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../config/prismaClient.js';
import { appConfig } from '../config/appConfig.js';

const SALT_ROUNDS = 10;

export const registerUser = async ({ nom, prenom, email, password, telephone }) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new Error('Email déjà utilisé');
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await prisma.user.create({
    data: {
      nom,
      prenom,
      email,
      password: hashedPassword,
      telephone,
      role: 'conducteur',
      settings: {
        create: {},
      },
    },
  });

  return { id: user.id, email: user.email, role: user.role };
};

export const loginUser = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error('Identifiants invalides');
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    throw new Error('Identifiants invalides');
  }

  const token = jwt.sign({ sub: user.id, role: user.role }, appConfig.jwtSecret, {
    expiresIn: appConfig.jwtExpiresIn,
  });

  return { token, user: { id: user.id, nom: user.nom, prenom: user.prenom, email: user.email, role: user.role } };
};

export const logoutUser = async () => {
  return { message: 'Déconnexion réussie' };
};
