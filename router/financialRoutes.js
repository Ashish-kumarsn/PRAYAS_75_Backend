import express from "express";
import {
  getContributors,
  getContributorById,
  createContributor,
  updateContributor,
  deleteContributor,
} from "../Controllers/financial/contributorController.js";

import {
  getDisbursements,
  getDisbursementById,
  createDisbursement,
  updateDisbursement,
  deleteDisbursement,
} from "../Controllers/financial/disbursementController.js";

import {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
} from "../Controllers/financial/expenseController.js";

import { getAllTransactions } from "../Controllers/financial/transactionController.js";

const router = express.Router();

// Contributor Routes
router.get("/contributors", getContributors);
router.get("/contributors/:id", getContributorById);
router.post("/contributors", createContributor);
router.put("/contributors/:id", updateContributor);
router.delete("/contributors/:id", deleteContributor);

// Disbursement Routes
router.get("/disbursements", getDisbursements);
router.get("/disbursements/:id", getDisbursementById);
router.post("/disbursements", createDisbursement);
router.put("/disbursements/:id", updateDisbursement);
router.delete("/disbursements/:id", deleteDisbursement);

// Expense Routes
router.get("/expenses", getExpenses);
router.get("/expenses/:id", getExpenseById);
router.post("/expenses", createExpense);
router.put("/expenses/:id", updateExpense);
router.delete("/expenses/:id", deleteExpense);

// Transactions Route
router.get("/transactions", getAllTransactions);

export default router;