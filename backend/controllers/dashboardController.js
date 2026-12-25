import { Types } from 'mongoose';
import Link from '../models/Link.js';
import DailyVisit from '../models/DailyVisit.js';

const DAY = 24 * 60 * 60 * 1000;
const day = (time) => new Date(time).toISOString().slice(0, 10);

export async function getDashboard(req, res) {
  const user = new Types.ObjectId(req.userId);
  const now = Date.now();
  const recent = { user, date: { $gte: day(now - 6 * DAY) } };

  const [total, expired, expiringSoon, neverOpened, top, visits, weekly, daily] = await Promise.all([
    Link.countDocuments({ user }),
    Link.countDocuments({ user, expiresAt: { $lte: new Date(now) } }),
    Link.countDocuments({ user, expiresAt: { $gt: new Date(now), $lte: new Date(now + 7 * DAY) } }),
    Link.countDocuments({ user, visitCount: 0 }),
    Link.findOne({ user }).sort({ visitCount: -1 }),
    Link.aggregate([{ $match: { user } }, { $group: { _id: null, sum: { $sum: '$visitCount' } } }]),
    DailyVisit.aggregate([{ $match: recent }, { $group: { _id: '$link', count: { $sum: '$count' } } }, { $sort: { count: -1 } }]),
    DailyVisit.aggregate([{ $match: recent }, { $group: { _id: '$date', count: { $sum: '$count' } } }]),
  ]);

  const sum = (items) => items.reduce((all, item) => all + item.count, 0);
  const weekTotal = sum(weekly);

  const insights = [`Links expiring within 7 days: ${expiringSoon}.`];
  if (weekTotal) insights.push(`Your top 3 links got ${Math.round((sum(weekly.slice(0, 3)) / weekTotal) * 100)}% of visits in the last 7 days.`);
  if (top?.visitCount) insights.push(`Your most visited link (/r/${top.code}) has ${top.visitCount} visits.`);
  if (total) insights.push(`${Math.round((neverOpened / total) * 100)}% of your links have never been opened.`);

  const chart = Array.from({ length: 7 }, (_, i) => {
    const date = day(now - (6 - i) * DAY);
    return { date, count: daily.find((item) => item._id === date)?.count || 0 };
  });

  res.json({
    overview: { total, active: total - expired, expired, visits: visits[0]?.sum || 0 },
    insights,
    chart,
  });
}