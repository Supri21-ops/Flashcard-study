import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signToken } from '../utils/tokens.js';

function serializeUser(user) {
  return {
    id: user._id,
    username: user.username,
    email: user.email
  };
}

export const signup = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  const user = await User.create({ username, email, password });

  res.status(201).json({
    token: signToken(user._id),
    user: serializeUser(user)
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password.', 401);
  }

  res.json({
    token: signToken(user._id),
    user: serializeUser(user)
  });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: serializeUser(req.user) });
});
