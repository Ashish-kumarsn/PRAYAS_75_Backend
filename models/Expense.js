// models/expenses.js
import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Infrastructure",
        "Events",
        "Scholarships",
        "Maintenance",
        "Staff",
        "Miscellaneous",
      ],
    },
    description: {
      type: String,
      trim: true,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      enum: ["INR", "USD"],
      default: "INR",
      required: true,
    },
    paidTo: {
      type: String,
      trim: true,
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ["Bank Transfer", "UPI", "Cash", "Cheque", "Other"],
      default: "Bank Transfer",
    },
    remarks: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

const Expense = mongoose.model("Expense", expenseSchema);
export default Expense;