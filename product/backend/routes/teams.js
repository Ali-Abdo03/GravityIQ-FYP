import express from "express";
import { fetchTeams } from "../controllers/teamsController.js";

const router = express.Router();
router.get("/", fetchTeams);

export default router;
