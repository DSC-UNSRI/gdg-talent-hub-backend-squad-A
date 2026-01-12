import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export const generateToken = (payload: object) => {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: '1d', // Token hangus dalam 1 hari
  });
};