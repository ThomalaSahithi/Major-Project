import crypto from "crypto";

const generateOTP = () => {
  // Generate 6-digit OTP
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const generateSecureOTP = () => {
  // Generate cryptographically secure OTP
  const buffer = crypto.randomBytes(3);
  const otp = parseInt(buffer.toString("hex"), 16) % 1000000;
  return otp.toString().padStart(6, "0");
};

export { generateOTP, generateSecureOTP };