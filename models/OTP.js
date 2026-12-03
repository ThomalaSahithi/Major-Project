import mongoose from "mongoose";
import crypto from "crypto";

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    lowercase: true,
  },
  otp: {
    type: String,
    required: true,
  },
  purpose: {
    type: String,
    enum: ["password_reset", "email_verification", "login"],
    default: "password_reset",
  },
  expiresAt: {
    type: Date,
    required: true,
    default: () => new Date(Date.now() + 10 * 60 * 1000), // 10 minutes
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for automatic expiration
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const MongooseOTP = mongoose.model("OTP", otpSchema);

// ─── In-memory fallback store when MongoDB is offline ────────────────────────
// MOCKED — in-memory, data lost on container sleep
const memoryOTPs = new Map();

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

const OTP = {
  async create(data) {
    if (isDbConnected()) return MongooseOTP.create(data);
    const id = crypto.randomBytes(12).toString("hex");
    const record = {
      _id: id,
      email: String(data.email || "").toLowerCase().trim(),
      otp: String(data.otp || ""),
      purpose: data.purpose || "password_reset",
      expiresAt: data.expiresAt || new Date(Date.now() + 10 * 60 * 1000),
      createdAt: new Date(),
      async deleteOne() {
        memoryOTPs.delete(id);
      },
    };
    memoryOTPs.set(id, record);
    return record;
  },

  async findOne(filter = {}) {
    if (isDbConnected()) return MongooseOTP.findOne(filter);
    const targetEmail = filter.email ? String(filter.email).toLowerCase().trim() : null;
    const gtDate = filter.expiresAt && filter.expiresAt.$gt ? filter.expiresAt.$gt : null;

    for (const record of memoryOTPs.values()) {
      if (targetEmail && record.email !== targetEmail) continue;
      if (filter.otp && record.otp !== String(filter.otp)) continue;
      if (filter.purpose && record.purpose !== filter.purpose) continue;
      if (gtDate && !(record.expiresAt > gtDate)) continue;
      return record;
    }
    return null;
  },
};

export default OTP;