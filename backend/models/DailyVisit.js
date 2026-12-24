import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true },
  link: { type: mongoose.Schema.Types.ObjectId, required: true },
  date: { type: String, required: true }, // YYYY-MM-DD (UTC)
  count: { type: Number, default: 0 },
});

schema.index({ link: 1, date: 1 }, { unique: true });
schema.index({ user: 1, date: 1 });

export default mongoose.model('DailyVisit', schema);