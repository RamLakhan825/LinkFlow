import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email')),
  password: z.string().min(8, 'Password must be at least 8 characters').max(72),
});

export const registerSchema = loginSchema.extend({
  name: z.string().trim().min(2, 'Name is too short'),
});