import express from "express";
import { createDonateMessage } from "../Controllers/donateMessage.controller.js";

const router = express.Router();

// Public route for website donation form
router.post("/", createDonateMessage);

export default router;
