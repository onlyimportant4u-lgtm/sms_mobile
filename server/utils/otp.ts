import { OTP } from '../models/index.js';

export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const createOTP = async (
  email: string,
  phone: string | undefined,
  type: 'email' | 'sms'
): Promise<string> => {
  const code = generateOTP();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

  await OTP.create({
    email,
    phone,
    code,
    type,
    expiresAt,
    verified: false,
  });

  return code;
};

export const verifyOTP = async (
  email: string,
  code: string
): Promise<boolean> => {
  const otp = await OTP.findOne({
    email,
    code,
    verified: false,
    expiresAt: { $gt: new Date() },
  });

  if (!otp) {
    return false;
  }

  otp.verified = true;
  await otp.save();

  return true;
};

