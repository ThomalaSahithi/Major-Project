import express from "express";
import { body, validationResult } from "express-validator";
import authController from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Validation middleware helper
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg,
    });
  }
  next();
};

// Validation rules
const registerValidation = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Please provide a valid email"),
  body("phone")
    .matches(/^\d{10}$/)
    .withMessage("Please provide a valid 10-digit phone number"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("securityQuestion").notEmpty().withMessage("Security question is required"),
  body("securityAnswer").notEmpty().withMessage("Security answer is required"),
];

const loginValidation = [
  body("email").isEmail().withMessage("Please provide a valid email"),
  body("password").notEmpty().withMessage("Password is required"),
];

// Routes
router.post("/register", registerValidation, handleValidationErrors, authController.register);
router.post("/login", loginValidation, handleValidationErrors, authController.login);
router.get("/verify", authMiddleware, authController.verifyToken);
router.post("/forgot-password/send-otp", authController.sendPasswordResetOTP);
router.post("/forgot-password/verify-otp", authController.verifyOTP);
router.post("/forgot-password/reset", authController.resetPassword);
router.post("/forgot-password/verify-security", authController.verifySecurityQuestion);

export default router;
