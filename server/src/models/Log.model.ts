import { Schema, model } from 'mongoose';

const logSchema = new Schema({
  level: { type: String, enum: ['error', 'warn', 'info'], required: true },
  message: { type: String, required: true },
  stack: { type: String }, // For error logs
  route: { type: String },
  userId: { type: String }, // Can be string or ObjectId
  timestamp: { type: Date, default: Date.now },
});

export const Log = model('Log', logSchema);