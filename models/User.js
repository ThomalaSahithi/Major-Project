import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a name"],
      trim: true,
      maxlength: [50, "Name cannot be more than 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please provide a valid email",
      ],
    },
    phone: {
      type: String,
      required: [true, "Please provide a phone number"],
      match: [/^\d{10}$/, "Please provide a valid 10-digit phone number"],
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
      minlength: 6,
      select: false,
    },
    securityQuestion: {
      type: String,
      required: [true, "Please select a security question"],
      enum: ["pet", "school", "mother", "city", "movie"],
    },
    securityAnswer: {
      type: String,
      required: [true, "Please provide a security answer"],
      select: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    healthData: [
      {
        bloodPressure: String,
        heartRate: Number,
        temperature: Number,
        weight: Number,
        symptoms: String,
        recordedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    chatHistory: [
      {
        message: String,
        isUser: Boolean,
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    preferences: {
      language: {
        type: String,
        enum: ["en", "hi", "te", "mr", "or", "bn"],
        default: "en",
      },
      notifications: {
        type: Boolean,
        default: true,
      },
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    lastLogin: Date,
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Hash security answer before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("securityAnswer")) return next();

  const salt = await bcrypt.genSalt(10);
  this.securityAnswer = await bcrypt.hash(
    this.securityAnswer.toLowerCase(),
    salt
  );
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Compare security answer method
userSchema.methods.compareSecurityAnswer = async function (candidateAnswer) {
  return await bcrypt.compare(
    candidateAnswer.toLowerCase(),
    this.securityAnswer
  );
};

const MongooseUser = mongoose.model("User", userSchema);

// ─── In-memory fallback store when MongoDB is offline ────────────────────────
// MOCKED — in-memory, data lost on container sleep
const memoryUsers = new Map();

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

function wrapMemoryUser(record, selectFields = "") {
  if (!record) return null;
  const excludePassword = selectFields.includes("-password");
  const excludeSecAns = selectFields.includes("-securityAnswer");

  const doc = {
    _id: record._id,
    id: record._id,
    name: record.name,
    email: record.email,
    phone: record.phone,
    role: record.role,
    securityQuestion: record.securityQuestion,
    isEmailVerified: record.isEmailVerified,
    healthData: record.healthData,
    chatHistory: record.chatHistory,
    preferences: record.preferences,
    createdAt: record.createdAt,
    lastLogin: record.lastLogin,
    async comparePassword(candidatePassword) {
      return await bcrypt.compare(candidatePassword, record.password);
    },
    async compareSecurityAnswer(candidateAnswer) {
      return await bcrypt.compare(
        String(candidateAnswer || "").toLowerCase(),
        record.securityAnswer
      );
    },
    async save() {
      if (this.password && this.password !== record.password) {
        const salt = await bcrypt.genSalt(10);
        record.password = await bcrypt.hash(this.password, salt);
      }
      if (this.lastLogin) record.lastLogin = this.lastLogin;
      if (this.name) record.name = this.name;
      if (this.preferences) record.preferences = this.preferences;
      memoryUsers.set(record._id, record);
      return this;
    },
  };

  if (!excludePassword) {
    doc.password = record.password;
  }
  if (!excludeSecAns) {
    doc.securityAnswer = record.securityAnswer;
  }
  return doc;
}

function makeQuery(finder) {
  let selectFields = "";
  const query = {
    select(fields) {
      selectFields = fields || "";
      return query;
    },
    then(resolve, reject) {
      try {
        const result = finder();
        resolve(wrapMemoryUser(result, selectFields));
      } catch (err) {
        reject(err);
      }
    },
  };
  return query;
}

const User = {
  findOne(filter = {}) {
    if (isDbConnected()) return MongooseUser.findOne(filter);
    return makeQuery(() => {
      const targetEmail = filter.email ? String(filter.email).toLowerCase().trim() : null;
      for (const user of memoryUsers.values()) {
        if (targetEmail && user.email === targetEmail) return user;
      }
      return null;
    });
  },

  findById(id) {
    if (isDbConnected()) return MongooseUser.findById(id);
    return makeQuery(() => memoryUsers.get(String(id)) || null);
  },

  async create(data) {
    if (isDbConnected()) return MongooseUser.create(data);
    const email = String(data.email || "").toLowerCase().trim();
    for (const user of memoryUsers.values()) {
      if (user.email === email) {
        const err = new Error("Duplicate email");
        err.code = 11000;
        throw err;
      }
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.password, salt);
    const hashedSecAnswer = await bcrypt.hash(
      String(data.securityAnswer || "demo").toLowerCase(),
      salt
    );
    const record = {
      _id: crypto.randomBytes(12).toString("hex"),
      name: String(data.name || "").trim(),
      email,
      phone: String(data.phone || "").trim(),
      password: hashedPassword,
      securityQuestion: data.securityQuestion || "pet",
      securityAnswer: hashedSecAnswer,
      role: data.role || "user",
      isEmailVerified: false,
      healthData: [],
      chatHistory: [],
      preferences: { language: "en", notifications: true },
      createdAt: new Date(),
      lastLogin: null,
    };
    memoryUsers.set(record._id, record);
    return wrapMemoryUser(record);
  },
};

export default User;