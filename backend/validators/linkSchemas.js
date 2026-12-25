import { z } from 'zod';

const url = z.url({ protocol: /^https?$/, error: 'Enter a valid http or https URL' }).max(2048);
const expiry = z.coerce.date().refine((d) => d > new Date(), 'Expiry must be in the future');

export const createSchema = z.object({ originalUrl: url, expiresAt: expiry.optional() });
export const updateSchema = z.object({
  originalUrl: url.optional(),
  expiresAt: expiry.nullable().optional(), // null removes the expiry
});
export const listSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  search: z.string().trim().max(100).default(''),
  status: z.enum(['all', 'active', 'expired']).default('all'),
});