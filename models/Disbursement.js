import mongoose from "mongoose";

const disbursementSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
      default: Date.now, // Date of disbursement entry
    },
    name: {
      type: String,
      required: true, // Name of beneficiary/student
      trim: true,
    },
    rollNo: {
      type: String,
      required: true, // Roll number of student
      trim: true,
    },
    branch: {
      type: String,
      required: true, // Branch (e.g., CSE, EEE)
      trim: true,
    },
    secondYearAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    thirdYearAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    fourthYearAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalAmount: {
      type: Number,
      default: 0, // computed automatically below
      min: 0,
    },
    batch: {
      type: String,
      required: true, // e.g. "2019-2023"
      trim: true,
    },
    currency: {
      type: String,
      enum: ["INR", "USD"],
      required: true,
      default: "INR",
    },
    remarks: {
      type: String,
      trim: true,
    },
    // 🔄 For currency conversion in the future
    exchangeRate: {
      type: Number,
      default: 1,
    },
    amountInBase: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// 🧮 Pre-save hook to compute totals automatically
disbursementSchema.pre("save", function (next) {
  // Calculate total disbursed amount for the student
  this.totalAmount =
    (this.secondYearAmount || 0) +
    (this.thirdYearAmount || 0) +
    (this.fourthYearAmount || 0);

  // Compute base amount (for currency conversion)
  this.amountInBase = this.totalAmount * this.exchangeRate;

  next();
});

// ✅ Correct (default export)
const Disbursement = mongoose.model("Disbursement", disbursementSchema);
export default Disbursement;
