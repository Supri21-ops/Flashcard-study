import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;

  if (!header?.startsWith('Bearer ')) {
    throw new AppError('Authentication token is required.', 401);
  }

  const token = header.split(' ')[1];
  const payload = jwt.verify(token, env.jwtSecret);
  const user = await User.findById(payload.userId).select('-password');

  if (!user) {
    throw new AppError('The user for this token no longer exists.', 401);
  }

  req.user = user;
  next();
});
