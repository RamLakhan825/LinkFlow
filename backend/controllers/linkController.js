import { isValidObjectId } from 'mongoose';
import { customAlphabet } from 'nanoid';
import {createSchema,updateSchema,listSchema} from '../validators/linkSchemas.js';
import Link from '../models/Link.js';
import DailyVisit from '../models/DailyVisit.js';

const generateCode = customAlphabet('abcdefghijklmnopqrstuvwxyz', 7);

async function createWithUniqueCode(data, attempts = 3) {
  try {
    return await Link.create({ ...data, code: generateCode() });
  } catch (err) {
    const isDuplicateCode = err.code === 11000 && err.keyPattern?.code;
    if (isDuplicateCode && attempts > 1) return createWithUniqueCode(data, attempts - 1);
    throw err;
  }
}

const ownLink = (req) =>
  isValidObjectId(req.params.id) ? { _id: req.params.id, user: req.userId } : null;

const notFound = (res) => res.status(404).json({ message: 'Link not found' });

export async function createLink(req, res) {
  const data = createSchema.parse(req.body);
  const link = await createWithUniqueCode({ ...data, user: req.userId });
  res.status(201).json(link);
}

export async function listLinks(req, res) {
  const { page, search, status } = listSchema.parse(req.query);
  const limit = 10;
  const now = new Date();
  const conditions = [{ user: req.userId }];

  if (status === 'active') conditions.push({ $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }] });
  if (status === 'expired') conditions.push({ expiresAt: { $lte: now } });
  if (search) {
    const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    conditions.push({ $or: [{ originalUrl: regex }, { code: regex }] });
  }

  const filter = { $and: conditions };
  const [links, total] = await Promise.all([
    Link.find(filter).sort({ createdAt: -1, _id: -1 }).skip((page - 1) * limit).limit(limit),
    Link.countDocuments(filter),
  ]);

  res.json({ links, total, pages: Math.max(1, Math.ceil(total / limit)) });
}

export async function updateLink(req, res) {
  const data = updateSchema.parse(req.body);
  const filter = ownLink(req);
  const link = filter && (await Link.findOneAndUpdate(filter, data, { returnDocument: 'after' }));
  if (!link) return notFound(res);
  res.json(link);
}

export async function deleteLink(req, res) {
  const filter = ownLink(req);
  const link = filter && (await Link.findOneAndDelete(filter));
  if (!link) return notFound(res);
  await DailyVisit.deleteMany({ link: link._id });
  res.status(204).end();
}

export async function redirect(req, res) {
  const { code } = req.params;
  const link = await Link.findOneAndUpdate(
    { code, $or: [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }] },
    { $inc: { visitCount: 1 } }
  );

  if (!link) {
    const exists = await Link.exists({ code });
    return res.status(exists ? 410 : 404).send(exists ? 'This link has expired' : 'Link not found');
  }

  
  DailyVisit.updateOne(
    { link: link._id, date: new Date().toISOString().slice(0, 10) },
    { $inc: { count: 1 }, $setOnInsert: { user: link.user } },
    { upsert: true }
  ).catch(console.error);

  res.redirect(302, link.originalUrl);
}