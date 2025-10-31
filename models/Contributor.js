import mongoose from "mongoose";

const contributorSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    contributedAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    debitAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalAmount: {
      type: Number,
      default: 0,
      min: 0,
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

contributorSchema.pre("save", function (next) {
  if (!this.amountInBase) {
    this.amountInBase = this.contributedAmount * this.exchangeRate;
  }

  if (!this.totalAmount) {
    this.totalAmount = this.contributedAmount;
  }

  next();
});

// ✅ Correct (default export)
const Contributor = mongoose.model("Contributor", contributorSchema);
export default Contributor;