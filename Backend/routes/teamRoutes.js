import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getTeams } from "../controllers/teamController.js";

const router = express.Router();

router.get("/", protect, getTeams);

export default router;
