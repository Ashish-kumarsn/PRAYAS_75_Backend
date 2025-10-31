import express from "express";
import { generateReport } from "../Controllers/reportController.js";

const router = express.Router();

router.get("/", generateReport);

export default router;
