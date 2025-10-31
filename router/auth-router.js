import express from "express";
import authControllers from "../Controllers/auth-controller.js";
import { signupSchema, loginSchema } from "../validators/auth-validator.js";
import validate from "../middlewares/validate-middleware.js";
import authMiddleware from "../middlewares/auth-middleware.js";
import User from "../models/user-model.js";


import { sendVerificationEmail, sendPasswordResetEmail } from "../utils/sendEmail.js"; // for mail

const router = express.Router();

// ---------- OTP ROUTE ----------
router.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    // generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // check if user already exists
    let user = await User.findOne({ email });

    if (!user) {
      // create a temp user just to store OTP (will complete after verify)
      user = new User({ email, username: "temp", phone: "0000000000", password: "temp" });
    }

    // store otp + expiry (5 min)
    user.otp = otp;
    user.otpExpires = Date.now() + 5 * 60 * 1000;
    await user.save();

    // send email
    await sendVerificationEmail(email, otp);

    res.status(200).json({ success: true, message: "OTP sent successfully!" });
  } catch (error) {
    console.error("Error in /send-otp:", error);
    res.status(500).json({ success: false, message: "Failed to send OTP" });
  }
});


// Forgot passsword
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    console.log("📧 Forgot password request for:", email); // ADD THIS
    
    if (!email) return res.status(400).json({ message: "Email is required" });

    const user = await User.findOne({ email });
    console.log("👤 User found:", user ? "YES" : "NO"); // ADD THIS
    
    if (!user) return res.status(200).json({ message: "OTP sent if the email exists" }); 

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log("🔢 Generated OTP:", otp); // ADD THIS
    
    user.passwordResetOtp = otp;
    user.passwordResetExpires = Date.now() + 5 * 60 * 1000;
    await user.save();
    console.log("💾 OTP saved to DB"); // ADD THIS

    await sendPasswordResetEmail(email, otp);
    console.log("📨 Email function called"); // ADD THIS

    res.status(200).json({ message: "OTP sent if the email exists" });
  } catch (error) {
    console.error("❌ Error in /forgot-password:", error);
    res.status(500).json({ message: "Failed to send OTP" });
  }
});

// reset password

router.post("/reset-password", async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid request" });

    if (user.passwordResetOtp !== otp || Date.now() > user.passwordResetExpires) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.password = newPassword; // will hash if you already have bcrypt in pre-save
    user.passwordResetOtp = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    console.error("Error in /reset-password:", error);
    res.status(500).json({ message: "Password reset failed" });
  }
});




// verify otp route
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ success: false, message: "User not found" });
    }

    if (user.otp !== otp || Date.now() > user.otpExpires) {
      return res.status(400).json({ success: false, message: "Invalid or expired OTP" });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.status(200).json({ success: true, message: "Email verified successfully!" });
  } catch (error) {
    console.error("Error in /verify-otp:", error);
    res.status(500).json({ success: false, message: "OTP verification failed" });
  }
});



// Existing routes
router.route("/").get(authControllers.home);
router
  .route("/register")
  .post(validate(signupSchema), authControllers.register);
router.route("/login").post(validate(loginSchema), authControllers.login);

router.route("/user").get(authMiddleware, authControllers.user);

export default router;