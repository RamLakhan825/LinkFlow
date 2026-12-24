import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import User from '../models/User.js';

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email')),
  password: z.string().min(8, 'Password must be at least 8 characters').max(72),
});
const registerSchema = loginSchema.extend({
  name: z.string().trim().min(2, 'Name is too short'),
});

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
};

function sendSession(res, user, status = 200) {
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.cookie('token', token, { ...cookieOptions, maxAge: 24 * 60 * 60 * 1000 });
  res.status(status).json({ id: user.id, name: user.name, email: user.email });
}

export async function register(req, res) {
  const { name, email, password } = registerSchema.parse(req.body);
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash });
  sendSession(res, user, 201);
}

export async function login(req, res) {
  const { email, password } = loginSchema.parse(req.body);
  const user = await User.findOne({ email });
  const valid = user && (await bcrypt.compare(password, user.passwordHash));
  if (!valid) return res.status(401).json({ message: 'Wrong email or password' });
  sendSession(res, user);
}

export function logout(req, res) {
  res.clearCookie('token', cookieOptions).status(204).end();
}

export async function me(req, res) {
  const user = await User.findById(req.userId).select('name email');
  if (!user) return res.status(401).json({ message: 'Please log in' });
  res.json({ id: user.id, name: user.name, email: user.email });
}