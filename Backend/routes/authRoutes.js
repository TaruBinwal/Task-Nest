
import express from "express";
import {loginUserController , logoutUserController } from "../controllers/loginUserController.js";
import {registerUserController} from "../controllers/registerUserController.js";
import {getCurrentUserController} from "../controllers/getCurrentUserController.js";
import { protect } from"../middleware/protect.js";
import { adminDashboardController } from "../controllers/adminController.js";
import { userProfileController } from "../controllers/userController.js";


const router = express.Router();

router.post("/api/register", registerUserController);

router.post("/api/login",loginUserController);

router.get("/api/getUser", protect , getCurrentUserController);

router.get("/api/dashboard", protect, adminOnly, adminDashboardController);

router.get("/api/profile", protect, userProfileController);

router.post("/api/logout", logoutUserController);


export default router;
