import mongoose from 'mongoose';

const linkSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    originalUrl: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    expiresAt: { type: Date, default: null },
    visitCount: { type: Number, default: 0 },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

linkSchema.index({ user: 1, createdAt: -1 });
linkSchema.virtual('status').get(function () {
  return this.expiresAt && this.expiresAt <= new Date() ? 'Expired' : 'Active';
});

export default mongoose.model('Link', linkSchema);