import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getTasks, createTask } from "../controllers/taskController.js";

const router = express.Router();
router.get("/", protect, getTasks);
router.post("/", protect, createTask);

export default router;
