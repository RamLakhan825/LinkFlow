import { ZodError } from 'zod';

export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) return res.status(400).json({ message: err.issues[0].message });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' });
  if (err.code === 11000) {
    const message = err.keyPattern?.email ? 'Email already registered' : 'Please try again';
    return res.status(409).json({ message });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
}