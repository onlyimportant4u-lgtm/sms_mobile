import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  password: string;
  role: 'parent' | 'teacher' | 'admin';
  name: string;
  avatar?: string;
  phone?: string;
  language: string;
  darkMode: boolean;
  googleId?: string;
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: function(this: IUser) { return !this.googleId; } },
    role: { type: String, enum: ['parent', 'teacher', 'admin'], required: true },
    name: { type: String, required: true },
    avatar: { type: String },
    phone: { type: String },
    language: { type: String, default: 'en' },
    darkMode: { type: Boolean, default: false },
    googleId: { type: String, sparse: true },
    isEmailVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', UserSchema);

