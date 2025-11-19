import express from "express";
import { addTeam, getTeam } from "../controllers/teamController.js";

const router = express.Router();

router.post("/add", addTeam);
router.get("/", getTeam);

export default router;
