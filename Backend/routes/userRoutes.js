import express from "express";
import { userProfileController, updateProfileController ,changePasswordController } from "../controllers/userController.js";
import { protect } from "../middlewares/protect.js";

const router = express.Router();

router.get("/api/profile", protect, userProfileController);
router.put("/api/update", protect, updateProfileController);
router.put("/api/change-password", protect, changePasswordController);

export default router;
