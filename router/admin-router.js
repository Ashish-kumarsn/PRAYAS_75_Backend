import express from "express";
import adminController from "../Controllers/admin-controller.js";
import adminMiddleware from "../middlewares/admin-middleware.js";
import authMiddleware from "../middlewares/auth-middleware.js";

const router = express.Router();

router
  .route("/users")
  .get(authMiddleware, adminMiddleware, adminController.getAllUsers);
router
  .route("/users/delete/:id")
  .delete(authMiddleware, adminMiddleware, adminController.deleteUserById);
router
  .route("/users/:id")
  .get(authMiddleware, adminMiddleware, adminController.getUserById);
router
  .route("/users/update/:id")
  .patch(authMiddleware, adminMiddleware, adminController.updateUserById);
router
  .route("/contacts/delete/:id")
  .delete(authMiddleware, adminMiddleware, adminController.deleteContactById);
router
  .route("/contacts")
  .get(authMiddleware, adminMiddleware, adminController.getAllContacts);

  // ✅ New route to mark a contact as replied
router
  .route("/contacts/replied/:id")
  .patch(authMiddleware, adminMiddleware, adminController.markContactAsReplied);
  // ✅ New Donation Message Routes
router
  .route("/donations")
  .get(authMiddleware, adminMiddleware, adminController.getAllDonations);

router
  .route("/donations/delete/:id")
  .delete(authMiddleware, adminMiddleware, adminController.deleteDonationById);

export default router;