import express from "express";
import { adminDashboardController } from "../controllers/adminController.js";
import { protect } from "../middleware/protect.js";
import { adminOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/api/admin/dashboard", protect, adminOnly, adminDashboardController);

export default router;
