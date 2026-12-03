import User from "../models/User.js";
import OTP from "../models/OTP.js";
import jwt from "jsonwebtoken";
import { generateOTP } from "../utils/otpGenerator.js";
import { sendOTPEmail, sendWelcomeEmail } from "../utils/emailService.js";

const JWT_SECRET = process.env.JWT_SECRET || "healthaware-dev-jwt-secret";

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

// @desc    Register user
// @route   POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, phone, password, securityQuestion, securityAnswer } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      phone,
      password,
      securityQuestion,
      securityAnswer,
    });

    // Send welcome email (don't fail registration if email fails)
    try {
      await sendWelcomeEmail(email, name);
    } catch (emailError) {
      console.warn("Welcome email failed (non-critical):", emailError.message);
    }

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        preferences: user.preferences,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    // Handle mongoose duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }
    res.status(500).json({
      success: false,
      message: "Server error during registration",
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for user
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check password
    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Update last login
    user.lastLogin = Date.now();
    await user.save();

    // Generate token
    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        preferences: user.preferences,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during login",
    });
  }
};

// @desc    Verify JWT token
// @route   GET /api/auth/verify
const verifyToken = async (req, res) => {
  try {
    res.json({
      success: true,
      valid: true,
      user: req.user,
    });
  } catch (error) {
    console.error("Token verification error:", error);
    res.status(401).json({
      success: false,
      valid: false,
    });
  }
};

// @desc    Send OTP for password reset
// @route   POST /api/auth/forgot-password/send-otp
const sendPasswordResetOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account found with this email",
      });
    }

    const otp = generateOTP();

    await OTP.create({ email, otp, purpose: "password_reset" });

    try {
      const emailResult = await sendOTPEmail(email, otp, user.name);
      if (!emailResult.success) {
        return res.status(500).json({ success: false, message: "Failed to send OTP email" });
      }
    } catch (emailError) {
      console.error("Email send error:", emailError);
      return res.status(500).json({ success: false, message: "Failed to send OTP email" });
    }

    res.json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    console.error("Send OTP error:", error);
    res.status(500).json({ success: false, message: "Server error while sending OTP" });
  }
};

// @desc    Verify OTP
// @route   POST /api/auth/forgot-password/verify-otp
const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const otpRecord = await OTP.findOne({
      email,
      otp,
      purpose: "password_reset",
      expiresAt: { $gt: new Date() },
    });

    if (!otpRecord) {
      return res.status(400).json({ success: false, message: "Invalid or expired OTP" });
    }

    await otpRecord.deleteOne();

    const resetToken = jwt.sign(
      { email, purpose: "password_reset" },
      JWT_SECRET,
      { expiresIn: "15m" }
    );

    res.json({ success: true, message: "OTP verified successfully", resetToken });
  } catch (error) {
    console.error("Verify OTP error:", error);
    res.status(500).json({ success: false, message: "Server error during OTP verification" });
  }
};

// @desc    Reset password
// @route   POST /api/auth/forgot-password/reset
const resetPassword = async (req, res) => {
  try {
    const { resetToken, newPassword } = req.body;

    const decoded = jwt.verify(resetToken, JWT_SECRET);

    if (decoded.purpose !== "password_reset") {
      return res.status(400).json({ success: false, message: "Invalid reset token" });
    }

    const user = await User.findOne({ email: decoded.email }).select("+password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: "Password reset successful" });
  } catch (error) {
    console.error("Reset password error:", error);
    if (error.name === "TokenExpiredError") {
      return res.status(400).json({ success: false, message: "Reset token has expired" });
    }
    res.status(500).json({ success: false, message: "Server error during password reset" });
  }
};

// @desc    Verify security question
// @route   POST /api/auth/forgot-password/verify-security
const verifySecurityQuestion = async (req, res) => {
  try {
    const { email, answer } = req.body;

    const user = await User.findOne({ email }).select("+securityAnswer");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const isCorrect = await user.compareSecurityAnswer(answer);
    if (!isCorrect) {
      return res.status(400).json({ success: false, message: "Incorrect security answer" });
    }

    const resetToken = jwt.sign(
      { email, purpose: "password_reset" },
      JWT_SECRET,
      { expiresIn: "15m" }
    );

    res.json({ success: true, message: "Security answer verified", resetToken });
  } catch (error) {
    console.error("Security question verification error:", error);
    res.status(500).json({ success: false, message: "Server error during verification" });
  }
};

export default {
  register,
  login,
  verifyToken,
  sendPasswordResetOTP,
  verifyOTP,
  resetPassword,
  verifySecurityQuestion,
};
