import mongoose from "mongoose";
import bcrypt from "bcryptjs";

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

const User = mongoose.model("User", userSchema);

export default User;