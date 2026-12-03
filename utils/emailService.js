import nodemailer from "nodemailer";

// Create transporter
const createTransporter = () => {
  // For Gmail
  if (process.env.EMAIL_SERVICE === "gmail") {
    return nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  // For custom SMTP
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Send OTP email
const sendOTPEmail = async (email, otp, name = "User") => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log(`[HealthAware+ Dev Email] Password reset OTP for ${email} (${name}): ${otp}`);
    return { success: true, messageId: "dev-console-otp" };
  }

  const transporter = createTransporter();

  const mailOptions = {
    from: `"HealthAware+" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Password Reset OTP - HealthAware+",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Poppins', Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 20px auto; background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #2E7D32, #0288D1); color: white; padding: 30px; text-align: center; }
          .content { padding: 40px 30px; text-align: center; }
          .otp-code { background: linear-gradient(135deg, #2E7D32, #0288D1); color: white; font-size: 42px; font-weight: bold; letter-spacing: 10px; padding: 20px; border-radius: 10px; margin: 30px 0; display: inline-block; font-family: monospace; }
          .warning { background: #FFF3E0; border-left: 4px solid #F57C00; padding: 15px; margin: 20px 0; text-align: left; border-radius: 5px; }
          .footer { background: #f8f8f8; padding: 20px; text-align: center; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔐 Password Reset Request</h1>
          </div>
          <div class="content">
            <h2>Hello ${name}!</h2>
            <p>Your OTP for password reset is:</p>
            <div class="otp-code">${otp}</div>
            <p>This OTP will expire in <strong>10 minutes</strong>.</p>
            <div class="warning">
              <strong>⚠️ Security Notice:</strong>
              <p>Never share this OTP with anyone.</p>
            </div>
          </div>
          <div class="footer">
            <p>&copy; 2026 HealthAware+. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Your OTP is ${otp}. It will expire in 10 minutes.`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Email sending failed:", error);
    return { success: false, error: error.message };
  }
};

// Send welcome email
const sendWelcomeEmail = async (email, name) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log(`[HealthAware+ Dev Email] Welcome email skipped for ${email} (${name}) — SMTP not configured`);
    return { success: true };
  }

  const transporter = createTransporter();

  const mailOptions = {
    from: `"HealthAware+" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Welcome to HealthAware+!",
    html: `
      <h2>Hello ${name}!</h2>
      <p>Welcome to HealthAware+. We’re happy to have you 🎉</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error("Welcome email failed:", error);
    return { success: false };
  }
};

// ✅ ES module exports
export { sendOTPEmail, sendWelcomeEmail };