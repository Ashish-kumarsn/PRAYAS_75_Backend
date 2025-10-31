// utils/sendEmail.js
import dotenv from "dotenv";
dotenv.config(); 

import SibApiV3Sdk from "sib-api-v3-sdk";


console.log("BREVO_API_KEY:", process.env.BREVO_API_KEY?.slice(0, 10));

const client = SibApiV3Sdk.ApiClient.instance;
client.authentications['api-key'].apiKey = process.env.BREVO_API_KEY;

const tranEmailApi = new SibApiV3Sdk.TransactionalEmailsApi();

export const sendVerificationEmail = async (toEmail, otp) => {
  try {
    const sender = { 
      name: "Prayas75",      // Updated sender name
      email: "kaumatchobey@gmail.com" // Keep the verified email
    }; 
    const receivers = [{ email: toEmail }];

    await tranEmailApi.sendTransacEmail({
      sender,
      to: receivers,
      subject: "Prayas75 Email Verification OTP",
      textContent: `Your OTP for Prayas75 verification is: ${otp}`,
    });

    console.log("✅ OTP sent successfully to", toEmail);
  } catch (error) {
    console.error("❌ Error sending email:", error.response?.body || error);
  }
};


export const sendPasswordResetEmail = async (toEmail, otp) => {
  try {
    const sender = { 
      name: "Prayas75",
      email: "kaumatchobey@gmail.com"
    }; 
    const receivers = [{ email: toEmail }];

    await tranEmailApi.sendTransacEmail({
      sender,
      to: receivers,
      subject: "Prayas75 Password Reset OTP",
      textContent: `Your OTP for password reset is: ${otp}. This OTP will expire in 5 minutes.`,
    });

    console.log("✅ Password reset OTP sent to", toEmail);
  } catch (error) {
    console.error("❌ Error sending password reset email:", error.response?.body || error);
  }
};