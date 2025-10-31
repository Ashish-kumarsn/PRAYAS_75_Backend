import { DonateMessage } from "../models/donateMessage.model.js";

// Create new donation message
export const createDonateMessage = async (req, res) => {
  try {
     console.log("Donation POST body:", req.body);
    const { name, email, phone, whatsappAvailable, countryCode, amount } = req.body;

    const newMessage = await DonateMessage.create({
      name,
      email,
      phone,
      whatsappAvailable,
      countryCode,
      amount,
    });

    res.status(201).json({
      success: true,
      message: "Donation message received successfully",
      data: newMessage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to store donation message",
      error: error.message,
    });
  }
};

// Fetch all donation messages (for admin)
export const getAllDonateMessages = async (req, res) => {
  try {
    const messages = await DonateMessage.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch messages",
      error: error.message,
    });
  }
};
