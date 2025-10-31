import mongoose from "mongoose";

const donateMessageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    whatsappAvailable: {
      type: Boolean,
      default: false,
    },
    countryCode: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

export const DonateMessage = mongoose.model("DonateMessage", donateMessageSchema);
