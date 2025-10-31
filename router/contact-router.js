import express from "express";
import contactForm from "../Controllers/contact-controller.js";

const router = express.Router();

router.route("/contact").post(contactForm);

export default router;