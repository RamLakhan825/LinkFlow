import { customAlphabet  } from 'nanoid';
import { z } from 'zod';
import Link from '../models/Link.js';
import DailyVisit from '../models/DailyVisit.js';

const createSchema = z.object({
  originalUrl: z.url({ protocol: /^https?$/, error: 'Enter a valid http or https URL' }).max(2048),
  expiresAt: z.coerce.date()
    .refine((d) => d > new Date(), 'Expiry must be in the future')
    .optional(),
});

const generateCode = customAlphabet(
  'abcdefghijklmnopqrstuvwxyz',
  7
);

export async function createLink(req, res) {
  const data = createSchema.parse(req.body);
  const link = await Link.create({ ...data, user: req.userId, code: generateCode() });
  res.status(201).json(link);
}

export async function listLinks(req, res) {
  const links = await Link.find({ user: req.userId }).sort({ createdAt: -1 }).limit(50);
  res.json(links);
}

export async function redirect(req, res) {
  const { code } = req.params;
  // One atomic update: checks expiry and counts the visit
  const link = await Link.findOneAndUpdate(
    { code, $or: [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }] },
    { $inc: { visitCount: 1 } }
  );

  if (!link) {
    const exists = await Link.exists({ code });
    return res.status(exists ? 410 : 404).send(exists ? 'This link has expired' : 'Link not found');
  }

  // Not awaited, so analytics never slows the redirect
  DailyVisit.updateOne(
    { link: link._id, date: new Date().toISOString().slice(0, 10) },
    { $inc: { count: 1 }, $setOnInsert: { user: link.user } },
    { upsert: true }
  ).catch(console.error);

  res.redirect(302, link.originalUrl);
}