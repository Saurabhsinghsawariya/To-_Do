import { Schema, model } from 'mongoose';

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  resetToken: { type: String },
  resetTokenExpires: { type: Date },
}, { timestamps: true });

export const User = model('User', userSchema);