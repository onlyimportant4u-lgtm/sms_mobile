import mongoose, { Schema, Document } from 'mongoose';

export interface IOTP extends Document {
  email: string;
  phone?: string;
  code: string;
  type: 'email' | 'sms';
  expiresAt: Date;
  verified: boolean;
  createdAt: Date;
}

const OTPSchema = new Schema<IOTP>(
  {
    email: { type: String, required: true },
    phone: { type: String },
    code: { type: String, required: true },
    type: { type: String, enum: ['email', 'sms'], required: true },
    expiresAt: { type: Date, required: true, expires: 0 }, // TTL index
    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// TTL index to auto-delete expired OTPs
OTPSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const OTP = mongoose.model<IOTP>('OTP', OTPSchema);

